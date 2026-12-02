"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import {
  CONTENIDO_GUMROAD,
  DESCRIPCION_LINEAS,
  FORMULAS,
  PROMESA_CAMPOS,
  PROMESA_FRASE,
} from "@/lib/challenges/videos/producto-digital";

// ══════════════════════════════════════════════════════════
//  Challenge 04 · Crea tu primer producto digital en 45 minutos (PRO)
//  Las 21 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/producto-digital.ts: los instantes de aquí van
//  atados a esos subtítulos, así que si se mueve uno hay que mover el otro.
//
//  Notion, Canva, Gumroad, Kit, Excel y Word se dibujan con nuestro propio
//  trazo: la distribución y los nombres de menús y campos, nunca logotipos.
//  Las cifras salen de los descargables (precio-y-lanzamiento.xlsx y
//  semana-remota-bases-notion.zip) con sus valores por defecto.
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const TEAL = "#0f5c55";
const CREAM = "#fff7e6";
const AMBER = "#ffb547";
const PINK = "#ff90e8";
const VIOLET = "#5b4bf5";
const OK = "#0f9d8a";
const RED = "#b3261e";
const N_TEXT = "#37352f";
const N_GREY = "#787774";
const N_LINE = "#ededeb";
const CANVA_A = "#00c4cc";
const CANVA_B = "#7d2ae8";
const XL = "#1d6f42";
const KIT = "#fb6970";

// ── Datos del ejemplo (los mismos que el zip y la hoja) ───
const PROYECTOS = [
  { p: "Rediseño web", c: "Estudio Nube", pres: 30, usadas: 8.5, fact: "382,50 €" },
  { p: "Newsletter diciembre", c: "Ferro & Co", pres: 3.5, usadas: 3, fact: "180,00 €" },
  { p: "Campaña verano", c: "Kiosco Verde", pres: 12, usadas: 1, fact: "0,00 €" },
  { p: "Administración", c: "Interno", pres: 6, usadas: 3, fact: "0,00 €" },
] as const;
const HORAS = [
  { e: "Wireframes", p: "Rediseño web", f: "7 dic", h: 3, fa: true, imp: "135,00 €" },
  { e: "Reunión semanal", p: "Newsletter diciembre", f: "7 dic", h: 1, fa: true, imp: "60,00 €" },
  { e: "Maquetación home", p: "Rediseño web", f: "8 dic", h: 2.5, fa: true, imp: "112,50 €" },
  { e: "Borrador newsletter", p: "Newsletter diciembre", f: "8 dic", h: 1.5, fa: true, imp: "90,00 €" },
  { e: "Emails y facturas", p: "Administración", f: "9 dic", h: 1.5, fa: false, imp: "0,00 €" },
  { e: "Maquetación home", p: "Rediseño web", f: "9 dic", h: 2, fa: true, imp: "90,00 €" },
  { e: "Propuesta verano", p: "Campaña verano", f: "9 dic", h: 1, fa: false, imp: "0,00 €" },
  { e: "Revisión cliente", p: "Rediseño web", f: "10 dic", h: 1, fa: true, imp: "45,00 €" },
] as const;
const TAREAS = [
  { t: "Wireframes home y servicios", d: "Lun", s: "Hecho", h: 3 },
  { t: "Reunión semanal con Marta", d: "Lun", s: "Hecho", h: 1 },
  { t: "Maquetar home en Figma", d: "Mar", s: "En curso", h: 4 },
  { t: "Redactar newsletter", d: "Mar", s: "En curso", h: 2 },
  { t: "Facturas de noviembre", d: "Mié", s: "Pendiente", h: 1.5 },
  { t: "Propuesta campaña verano", d: "Mié", s: "Pendiente", h: 2 },
  { t: "Revisión con Estudio Nube", d: "Jue", s: "Pendiente", h: 1 },
  { t: "Programar newsletter", d: "Jue", s: "Pendiente", h: 0.5 },
  { t: "Métricas de la semana", d: "Vie", s: "Pendiente", h: 1 },
  { t: "Planificar la semana siguiente", d: "Vie", s: "Pendiente", h: 0.5 },
] as const;
const DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie"] as const;
const STATE_BG: Record<string, string> = { Hecho: "#dbeddb", "En curso": "#fdecc8", Pendiente: "#e3e2e0" };
const CLIENT_BG: Record<string, string> = { "Estudio Nube": "#d3e5ef", "Ferro & Co": "#e8deee", "Kiosco Verde": "#dbeddb", Interno: "#eee0da" };
const PROJ_BG: Record<string, string> = { "Rediseño web": "#d3e5ef", "Newsletter diciembre": "#e8deee", "Campaña verano": "#dbeddb", "Administración": "#eee0da" };

const fmtH = (h: number) => `${h.toLocaleString("es-ES", { maximumFractionDigits: 1 })} h`;
const pct = (x: number) => `${Math.round(x * 100)} %`;
const semaforo = (x: number) => (x >= 1 ? "Pasado de horas" : x >= 0.8 ? "Atención" : "En plazo");
const SEM_BG: Record<string, string> = { "Pasado de horas": "#ffe2dd", Atención: "#fdecc8", "En plazo": "#dbeddb" };

// ══════════════════════════════════════════════════════════
//  Piezas comunes
// ══════════════════════════════════════════════════════════
type Tool = "notion" | "canva" | "gumroad" | "kit" | "excel" | "word" | "airtable" | "sheets" | "figma" | "express" | "payhip" | "polar" | "mailerlite" | "beehiiv";

function Glyph({ tool, size = 32 }: { tool: Tool; size?: number }) {
  const box = (bg: string, inner: ReactNode, rx = 9) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="2" y="2" width="36" height="36" rx={rx} fill={bg} />
      {inner}
    </svg>
  );
  switch (tool) {
    case "notion":
      return box("#fff", <path d="M13 12h3l9 12V12h3v16h-3l-9-12v12h-3z" fill="#2f2f2f" />, 7);
    case "canva":
      return box(CANVA_B, <path d="M27 15c-2-3-11-2-12 6s9 9 12 4" stroke="#fff" strokeWidth="3.2" fill="none" strokeLinecap="round" />, 18);
    case "gumroad":
      return box(PINK, <circle cx="20" cy="20" r="8" fill="none" stroke={INK} strokeWidth="3" />, 18);
    case "kit":
      return box(KIT, <path d="M14 12v16M14 20l10-8M17 18l8 10" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />);
    case "excel":
      return box(XL, <path d="M13 13l14 14M27 13L13 27" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />, 6);
    case "word":
      return box("#2b579a", <path d="M11 13l4 14 5-11 5 11 4-14" stroke="#fff" strokeWidth="2.8" fill="none" strokeLinejoin="round" />, 6);
    case "airtable":
      return box("#fcb400", <path d="M10 16l10-5 10 5-10 5zM10 20v8l8 4v-8zM30 20v8l-8 4v-8z" fill="#fff" />);
    case "sheets":
      return box("#0f9d58", <path d="M13 11h14v18H13zM13 17h14M13 23h14M20 17v12" stroke="#fff" strokeWidth="2.2" fill="none" />, 6);
    case "figma":
      return box("#1e1e1e", <><circle cx="17" cy="13" r="4" fill="#f24e1e" /><circle cx="23" cy="13" r="4" fill="#ff7262" /><circle cx="17" cy="20" r="4" fill="#a259ff" /><circle cx="23" cy="20" r="4" fill="#1abcfe" /><circle cx="17" cy="27" r="4" fill="#0acf83" /></>);
    case "express":
      return box("#eb1000", <path d="M14 28l6-16 6 16M16.5 22h7" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />);
    case "payhip":
      return box("#1d4ed8", <path d="M15 28V12h6a5 5 0 0 1 0 10h-6" stroke="#fff" strokeWidth="3" fill="none" />);
    case "polar":
      return box("#0b0b0f", <circle cx="20" cy="20" r="9" fill="none" stroke="#fff" strokeWidth="2.6" strokeDasharray="4 3" />, 18);
    case "mailerlite":
      return box("#09c269", <path d="M12 14h16v12H12zM12 15l8 6 8-6" stroke="#fff" strokeWidth="2.4" fill="none" />);
    case "beehiiv":
      return box("#f9d24a", <path d="M20 11l8 5v8l-8 5-8-5v-8z" fill="none" stroke={INK} strokeWidth="2.6" />);
  }
}

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={{ zIndex: 30, ...pop(inn(t, at, 500)) }}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

/** Etiqueta del paso, arriba a la izquierda. */
function Kicker({ t, n, label, tool }: { t: number; n: string; label: string; tool: Tool }) {
  return (
    <div style={{ position: "absolute", left: 40, top: 16, zIndex: 25, display: "flex", alignItems: "center", gap: 10, ...rise(inn(t, 0, 500), -8) }}>
      <Glyph tool={tool} size={26} />
      <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.12em", color: VIOLET }}>{n}</span>
      <span style={{ fontSize: 15, fontWeight: 700, color: INK }}>{label}</span>
    </div>
  );
}

/** Nota de experto: la caja ámbar que explica el porqué. */
function Rule({ t, at, until, title, children, x = 40, y = 470, w = 330 }: { t: number; at: number; until?: number; title: string; children: ReactNode; x?: number; y?: number; w?: number }) {
  const o = until ? window_(t, at, until) : inn(t, at);
  if (o <= 0) return null;
  return (
    <div className="axr-vs__rule" style={{ left: x, top: y, bottom: "auto", maxWidth: w, ...rise(o, 12) }}>
      <b>{title}</b>
      {children}
    </div>
  );
}

function Pill({ bg, children, color = N_TEXT }: { bg: string; children: ReactNode; color?: string }) {
  return <span style={{ display: "inline-block", padding: "1px 7px", borderRadius: 4, background: bg, color, fontSize: 12, whiteSpace: "nowrap" }}>{children}</span>;
}

// ── Notion ────────────────────────────────────────────────
const sideItem: CSSProperties = { padding: "4px 8px", borderRadius: 5, color: "#5f5e5b", fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" };

function NotionShell({ pages, active, crumb, share, children }: { pages: readonly string[]; active?: string; crumb: string; share?: boolean; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: N_TEXT, fontSize: 14 }}>
      <aside style={{ width: 210, background: "#f7f7f5", borderRight: `1px solid ${N_LINE}`, padding: "12px 8px", display: "grid", alignContent: "start", gap: 2 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 8px", fontWeight: 600, marginBottom: 6 }}>
          <span style={{ width: 20, height: 20, borderRadius: 5, background: "#e3e2de", display: "grid", placeItems: "center", fontSize: 11 }}>A</span>
          Espacio de Alex
        </div>
        <div style={sideItem}>Buscar</div>
        <div style={sideItem}>Inicio</div>
        <div style={{ ...sideItem, fontSize: 11, fontWeight: 600, color: "#91918e", marginTop: 8 }}>Privado</div>
        {pages.map((p) => {
          const sub = p.startsWith("  ");
          const name = p.trim();
          return (
            <div key={p} style={{ ...sideItem, paddingLeft: sub ? 26 : 8, background: name === active ? "#ebebea" : undefined, color: name === active ? N_TEXT : sideItem.color, fontWeight: name === active ? 600 : 400 }}>
              {sub ? "▪ " : "› "}
              {name}
            </div>
          );
        })}
        <div style={{ ...sideItem, marginTop: 10 }}>Ajustes</div>
        <div style={sideItem}>Plantillas</div>
        <div style={sideItem}>Importar</div>
      </aside>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <div style={{ height: 40, display: "flex", alignItems: "center", padding: "0 16px", fontSize: 13, color: N_GREY, gap: 14 }}>
          <span>{crumb}</span>
          <span style={{ marginLeft: "auto", padding: "4px 10px", borderRadius: 5, background: share ? "#e8e8e6" : undefined, color: N_TEXT }}>Compartir</span>
          <span>☆</span>
          <span>···</span>
        </div>
        <div style={{ position: "relative", padding: "8px 48px" }}>{children}</div>
      </div>
    </div>
  );
}

type Col = { name: string; w: number; kind?: "text" | "num" | "rel" | "fx" | "sel" | "date" | "check" };
const KIND_ICON: Record<NonNullable<Col["kind"]>, string> = { text: "≡", num: "#", rel: "↗", fx: "Σ", sel: "◉", date: "▦", check: "☑" };

function NTable({ cols, rows, hlCol, hlRow, rowO }: { cols: Col[]; rows: ReactNode[][]; hlCol?: number; hlRow?: number; rowO?: (i: number) => number }) {
  return (
    <div style={{ fontSize: 13, borderTop: `1px solid ${N_LINE}` }}>
      <div style={{ display: "flex", borderBottom: `1px solid ${N_LINE}`, color: N_GREY }}>
        {cols.map((c, i) => (
          <div key={c.name} style={{ width: c.w, padding: "7px 8px", borderRight: `1px solid ${N_LINE}`, whiteSpace: "nowrap", overflow: "hidden", background: i === hlCol ? "#fff4dc" : undefined, color: i === hlCol ? INK : undefined, fontWeight: i === hlCol ? 600 : 400 }}>
            <span style={{ marginRight: 6, opacity: 0.7 }}>{KIND_ICON[c.kind ?? "text"]}</span>
            {c.name}
          </div>
        ))}
      </div>
      {rows.map((r, ri) => (
        <div key={ri} style={{ display: "flex", borderBottom: `1px solid ${N_LINE}`, opacity: rowO ? rowO(ri) : 1, background: ri === hlRow ? "#fff8e6" : undefined }}>
          {r.map((cell, ci) => (
            <div key={ci} style={{ width: cols[ci].w, minHeight: 32, padding: "6px 8px", borderRight: `1px solid ${N_LINE}`, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textAlign: cols[ci].kind === "num" || cols[ci].kind === "fx" ? "right" : "left", background: ci === hlCol ? "rgba(255,181,71,.08)" : undefined, fontWeight: ci === 0 ? 600 : 400 }}>
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Pop({ x, y, w, o, children, z = 20 }: { x: number; y: number; w: number; o: number; children: ReactNode; z?: number }) {
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, padding: 6, borderRadius: 8, background: "#fff", boxShadow: "0 10px 34px rgba(15,15,15,.2), 0 0 0 1px rgba(15,15,15,.06)", opacity: o, transform: `translateY(${(1 - o) * 6}px)`, zIndex: z, fontSize: 13, color: N_TEXT }}>
      {children}
    </div>
  );
}

function MenuRow({ on, icon, children, right }: { on?: boolean; icon?: string; children: ReactNode; right?: ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "6px 8px", borderRadius: 5, background: on ? "#efefed" : undefined, fontWeight: on ? 600 : 400 }}>
      {icon !== undefined && <span style={{ width: 18, textAlign: "center", color: N_GREY }}>{icon}</span>}
      <span style={{ flex: 1 }}>{children}</span>
      {right}
    </div>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span style={{ width: 30, height: 18, borderRadius: 9, background: on ? "#2383e2" : "#d3d1cb", position: "relative", display: "inline-block", transition: "background .2s" }}>
      <i style={{ position: "absolute", top: 2, left: on ? 14 : 2, width: 14, height: 14, borderRadius: "50%", background: "#fff", transition: "left .2s" }} />
    </span>
  );
}

function Bar({ v, color = "#2383e2" }: { v: number; color?: string }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, width: "100%" }}>
      <span style={{ flex: 1, height: 6, borderRadius: 3, background: "#ececea", overflow: "hidden" }}>
        <i style={{ display: "block", height: "100%", width: `${Math.min(1, v) * 100}%`, background: color, borderRadius: 3 }} />
      </span>
      <span style={{ fontSize: 12, width: 34, textAlign: "right" }}>{pct(v)}</span>
    </span>
  );
}

/** Editor de fórmulas de Notion: la fórmula se teclea y abajo sale el resultado. */
function FormulaBox({ x, y, w, o, name, text, t, at, result }: { x: number; y: number; w: number; o: number; name: string; text: string; t: number; at: number; result?: string }) {
  if (o <= 0) return null;
  const s = typed(text, t, at, 45);
  const done = s.length === text.length;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, borderRadius: 10, background: "#fff", boxShadow: "0 16px 50px rgba(15,15,15,.25), 0 0 0 1px rgba(15,15,15,.08)", opacity: o, zIndex: 22, overflow: "hidden" }}>
      <div style={{ padding: "10px 14px", borderBottom: `1px solid ${N_LINE}`, fontSize: 13, fontWeight: 600, display: "flex", justifyContent: "space-between" }}>
        <span>Editar fórmula · {name}</span>
        <span style={{ color: "#2383e2" }}>Listo</span>
      </div>
      <pre style={{ margin: 0, padding: "12px 14px", minHeight: 58, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12.5, lineHeight: 1.55, whiteSpace: "pre-wrap", wordBreak: "break-word", color: "#1f6feb", background: "#fbfbfa" }}>
        {s}
        {!done && <Caret t={t} color={N_TEXT} />}
      </pre>
      <div style={{ padding: "8px 14px", fontSize: 12, color: N_GREY, display: "flex", gap: 8, borderTop: `1px solid ${N_LINE}` }}>
        <span>Resultado de la primera fila:</span>
        <b style={{ color: done ? OK : "#bbb" }}>{done ? result : "…"}</b>
      </div>
    </div>
  );
}

// ── Excel (la hoja descargable) ───────────────────────────
type Cell = string | { v: string; in?: boolean; b?: boolean; tot?: boolean; calc?: boolean; hl?: boolean; c?: string };

function Sheet({ title, tab, cols, rows, r0 = 1, sel, fx, colW }: { title: string; tab: string; cols: string[]; rows: Cell[][]; r0?: number; sel?: string; fx?: string; colW: number[] }) {
  const tabs = ["Instrucciones", "Supuestos", "Plataformas", "Lanzamiento", "Dashboard", "Calendario"];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#fff", color: "#222", fontSize: 13 }}>
      <div style={{ height: 34, background: XL, color: "#fff", display: "flex", alignItems: "center", gap: 18, padding: "0 14px", fontSize: 12.5 }}>
        <b>{title}</b>
        <span>Archivo</span>
        <span>Inicio</span>
        <span>Insertar</span>
        <span>Fórmulas</span>
        <span>Datos</span>
      </div>
      <div style={{ height: 32, display: "flex", alignItems: "center", gap: 10, padding: "0 10px", borderBottom: "1px solid #ddd", fontSize: 12.5 }}>
        <span style={{ width: 60, padding: "3px 6px", border: "1px solid #ccc", borderRadius: 3, textAlign: "center" }}>{sel ?? "A1"}</span>
        <i style={{ fontStyle: "italic", color: "#888" }}>fx</i>
        <span style={{ flex: 1, padding: "3px 8px", border: "1px solid #ccc", borderRadius: 3, fontFamily: "ui-monospace, Menlo, monospace", color: XL, whiteSpace: "nowrap", overflow: "hidden" }}>{fx ?? ""}</span>
      </div>
      <div style={{ flex: 1, overflow: "hidden" }}>
        <div style={{ display: "flex", background: "#f3f3f3", borderBottom: "1px solid #ddd", fontSize: 11.5, color: "#666" }}>
          <div style={{ width: 34 }} />
          {cols.map((c, i) => (
            <div key={c} style={{ width: colW[i], textAlign: "center", padding: "3px 0", borderLeft: "1px solid #ddd", background: sel?.replace(/\d+/, "") === c ? "#d7eadf" : undefined }}>
              {c}
            </div>
          ))}
        </div>
        {rows.map((r, ri) => (
          <div key={ri} style={{ display: "flex", borderBottom: "1px solid #eee" }}>
            <div style={{ width: 34, textAlign: "center", fontSize: 11.5, color: "#666", background: sel?.replace(/[A-Z]+/, "") === String(r0 + ri) ? "#d7eadf" : "#f3f3f3", padding: "5px 0" }}>{r0 + ri}</div>
            {r.map((cell, ci) => {
              const o = typeof cell === "string" ? { v: cell } : cell;
              const ref = `${cols[ci]}${r0 + ri}`;
              const isSel = sel === ref;
              return (
                <div
                  key={ci}
                  style={{
                    width: colW[ci],
                    padding: "5px 7px",
                    borderLeft: "1px solid #eee",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    background: o.hl ? "#fff4dc" : o.in ? "#fff2cc" : o.tot ? "#e7f6f3" : o.calc ? "#f1efff" : undefined,
                    fontWeight: o.b || o.tot ? 700 : 400,
                    color: o.c,
                    textAlign: ci > 0 && /^[-\d.,\s€%$]+$/.test(o.v) ? "right" : "left",
                    outline: isSel ? `2px solid ${XL}` : undefined,
                    outlineOffset: -2,
                  }}
                >
                  {o.v}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div style={{ height: 30, display: "flex", alignItems: "stretch", borderTop: "1px solid #ccc", background: "#f3f3f3", fontSize: 12 }}>
        {tabs.map((x) => (
          <span key={x} style={{ padding: "6px 12px", background: x === tab ? "#fff" : undefined, color: x === tab ? XL : "#555", fontWeight: x === tab ? 700 : 400, borderBottom: x === tab ? `3px solid ${XL}` : undefined }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Canva ─────────────────────────────────────────────────
function CanvaShell({ panel, panelTitle, children, title = "Semana Remota · Portada · 1280 × 720 px", share }: { panel?: ReactNode; panelTitle?: string; children: ReactNode; title?: string; share?: boolean }) {
  const rail = ["Diseño", "Elementos", "Texto", "Marca", "Subidos", "Aplicaciones"];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#ebecf0", color: INK }}>
      <div style={{ height: 46, display: "flex", alignItems: "center", gap: 16, padding: "0 16px", background: `linear-gradient(90deg, ${CANVA_A}, ${CANVA_B})`, color: "#fff", fontSize: 13, fontWeight: 600 }}>
        <span>Inicio</span>
        <span>Archivo</span>
        <span>Redimensionar</span>
        <span style={{ margin: "0 auto", opacity: 0.92 }}>{title}</span>
        <span style={{ padding: "7px 14px", borderRadius: 8, background: share ? "#fff" : "rgba(255,255,255,.22)", color: share ? CANVA_B : "#fff" }}>Compartir</span>
      </div>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <div style={{ width: 70, background: "#18191b", display: "grid", alignContent: "start", gap: 13, paddingTop: 12 }}>
          {rail.map((r) => (
            <div key={r} style={{ display: "grid", justifyItems: "center", gap: 4, color: r === panelTitle ? "#fff" : "#a6a8ad", fontSize: 10 }}>
              <span style={{ width: 26, height: 26, borderRadius: 7, background: r === panelTitle ? CANVA_B : "#2a2b2f" }} />
              {r}
            </div>
          ))}
        </div>
        {panel !== undefined && (
          <div style={{ width: 230, background: "#fff", borderRight: "1px solid #e3e4e8", padding: 14, display: "grid", alignContent: "start", gap: 10, fontSize: 13 }}>
            <b style={{ fontSize: 14 }}>{panelTitle}</b>
            {panel}
          </div>
        )}
        <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>{children}</div>
      </div>
    </div>
  );
}

/** Mini tablero de Notion para las imágenes (la «captura» del producto). */
function BoardShot({ w, h, done = true }: { w: number; h: number; done?: boolean }) {
  const cw = (w - 16) / 5;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden style={{ display: "block" }}>
      <rect width={w} height={h} rx="6" fill="#fff" />
      <rect width={w} height="14" rx="6" fill="#f1f1ef" />
      {DAYS.map((d, i) => (
        <g key={d} transform={`translate(${8 + i * cw} 22)`}>
          <text x="2" y="8" fontSize="8" fontWeight="700" fill={N_GREY}>
            {d}
          </text>
          {TAREAS.filter((x) => x.d === d && (done || x.s !== "Hecho")).map((x, k) => (
            <rect key={x.t} x="0" y={14 + k * ((h - 40) / 3)} width={cw - 5} height={(h - 40) / 3 - 4} rx="3" fill={STATE_BG[x.s]} />
          ))}
        </g>
      ))}
    </svg>
  );
}

type CoverKind = "portada" | "semana" | "horas" | "semaforo" | "pasos" | "mini";

function Cover({ kind, w, mock = 1, text = 1 }: { kind: CoverKind; w: number; mock?: number; text?: number }) {
  const sq = kind === "mini";
  const h = sq ? w : (w * 9) / 16;
  const k = w / 640;
  const T = (props: { x: number; y: number; s: number; c?: string; wgt?: number; children: ReactNode; anchor?: "middle" }) => (
    <text x={props.x} y={props.y} fontSize={props.s} fill={props.c ?? "#fff"} fontWeight={props.wgt ?? 800} textAnchor={props.anchor} opacity={text} letterSpacing={props.s > 30 ? -1 : 0}>
      {props.children}
    </text>
  );
  return (
    <svg width={w} height={h} viewBox={sq ? "0 0 360 360" : "0 0 640 360"} aria-hidden style={{ display: "block", borderRadius: 6 * k }}>
      <rect width={sq ? 360 : 640} height="360" fill={TEAL} />
      {kind === "portada" && (
        <>
          <circle cx="600" cy="10" r="120" fill={AMBER} opacity=".16" />
          <T x={34} y={86} s={13} c={AMBER}>PLANTILLA DE NOTION</T>
          <T x={34} y={140} s={40}>Semana Remota</T>
          <T x={34} y={176} s={18} c={CREAM} wgt={500}>Planifica tu semana de freelance</T>
          <T x={34} y={200} s={18} c={CREAM} wgt={500}>en 15 minutos.</T>
          <g opacity={text}>
            <rect x="34" y="236" width="196" height="32" rx="16" fill={AMBER} />
            <text x="132" y="257" textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>
              Funciona con Notion gratis
            </text>
          </g>
          <g opacity={mock} transform={`translate(${(1 - mock) * 60} 0)`}>
            <rect x="352" y="96" width="262" height="170" rx="10" fill="#1d1b2e" />
            <foreignObject x="362" y="106" width="242" height="150">
              <BoardShot w={242} h={150} />
            </foreignObject>
            <path d="M336 270h296l-18 14H354z" fill="#2c2a40" />
          </g>
        </>
      )}
      {kind === "semana" && (
        <>
          <T x={34} y={58} s={28}>Tu semana, de un vistazo</T>
          <foreignObject x="34" y="82" width="572" height="250">
            <BoardShot w={572} h={250} />
          </foreignObject>
        </>
      )}
      {kind === "horas" && (
        <>
          <T x={34} y={58} s={28}>Sabe qué facturas el viernes</T>
          {PROYECTOS.map((p, i) => (
            <g key={p.p} transform={`translate(34 ${96 + i * 56})`}>
              <text y="22" fontSize="16" fontWeight="600" fill={CREAM}>
                {p.p}
              </text>
              <rect x="190" y="4" width={(p.usadas / 8.5) * 300} height="26" rx="6" fill={AMBER} />
              <text x={200 + (p.usadas / 8.5) * 300} y="23" fontSize="14" fontWeight="800" fill="#fff">
                {fmtH(p.usadas)}
              </text>
            </g>
          ))}
        </>
      )}
      {kind === "semaforo" && (
        <>
          <T x={34} y={58} s={28}>Avisa antes de pasarte</T>
          {PROYECTOS.map((p, i) => {
            const v = p.usadas / p.pres;
            return (
              <g key={p.p} transform={`translate(34 ${96 + i * 56})`}>
                <rect width="572" height="44" rx="8" fill="#fff" opacity={i === 1 ? 1 : 0.88} />
                <text x="14" y="28" fontSize="15" fontWeight="700" fill={INK}>
                  {p.p}
                </text>
                <rect x="250" y="18" width="180" height="8" rx="4" fill="#e6e6e3" />
                <rect x="250" y="18" width={180 * Math.min(1, v)} height="8" rx="4" fill={i === 1 ? "#e9a23b" : "#2383e2"} />
                <text x="440" y="27" fontSize="13" fill={INK}>
                  {pct(v)}
                </text>
                <rect x="480" y="11" width="82" height="22" rx="5" fill={SEM_BG[semaforo(v)]} />
                <text x="521" y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={INK}>
                  {semaforo(v)}
                </text>
              </g>
            );
          })}
        </>
      )}
      {kind === "pasos" && (
        <>
          <T x={34} y={58} s={28}>Lista en 3 pasos</T>
          {["Duplica", "Borra el ejemplo", "Planifica el lunes"].map((s, i) => (
            <g key={s} transform={`translate(${34 + i * 196} 100)`}>
              <rect width="178" height="200" rx="16" fill="#fff" opacity=".1" />
              <circle cx="42" cy="50" r="24" fill={AMBER} />
              <text x="42" y="59" textAnchor="middle" fontSize="24" fontWeight="800" fill={INK}>
                {i + 1}
              </text>
              <text x="18" y="124" fontSize="18" fontWeight="700" fill="#fff">
                {s}
              </text>
            </g>
          ))}
        </>
      )}
      {kind === "mini" && (
        <>
          <T x={180} y={90} s={13} c={AMBER} anchor="middle">PLANTILLA DE NOTION</T>
          <T x={180} y={146} s={48} anchor="middle">Semana</T>
          <T x={180} y={196} s={48} anchor="middle">Remota</T>
          <foreignObject x="70" y="224" width="220" height="110">
            <BoardShot w={220} h={110} />
          </foreignObject>
        </>
      )}
    </svg>
  );
}

// ── Gumroad (panel) ───────────────────────────────────────
function GumShell({ active, children }: { active: string; children: ReactNode }) {
  const nav = ["Home", "Products", "Collaborators", "Checkout", "Emails", "Workflows", "Sales", "Analytics", "Payouts", "Settings"];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f4f4f0", color: INK }}>
      <aside style={{ width: 168, background: "#000", color: "#fff", display: "grid", alignContent: "start", fontSize: 13 }}>
        <div style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid #333" }}>
          <Glyph tool="gumroad" size={22} />
          <b>alexferrer</b>
        </div>
        {nav.map((n) => (
          <div key={n} style={{ padding: "9px 16px", borderBottom: "1px solid #222", color: n === active ? PINK : "#fff", fontWeight: n === active ? 700 : 400 }}>
            {n}
          </div>
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

const gField: CSSProperties = { display: "grid", gap: 5, fontSize: 13, fontWeight: 700 };
const gInput: CSSProperties = { minHeight: 36, padding: "8px 10px", border: `2px solid ${INK}`, borderRadius: 6, background: "#fff", fontWeight: 400, fontSize: 13.5, whiteSpace: "nowrap", overflow: "hidden" };
const gBtn = (press?: boolean, pink = true): CSSProperties => ({
  display: "inline-block",
  padding: "8px 14px",
  border: `2px solid ${INK}`,
  borderRadius: 6,
  background: pink ? PINK : "#fff",
  fontWeight: 700,
  fontSize: 13,
  transform: press ? "scale(.93)" : undefined,
  boxShadow: press ? "none" : `3px 3px 0 ${INK}`,
});

function GumTabs({ on, compact }: { on: string; compact?: boolean }) {
  return (
    <div style={{ display: "flex", gap: 6, padding: "0 26px", borderBottom: "1px solid #d6d6cf", height: 42, alignItems: "end", background: "#fff" }}>
      {!compact && <b style={{ alignSelf: "center", marginRight: 18, fontSize: 15 }}>Semana Remota</b>}
      {["Product", "Content", "Receipt", "Share"].map((x) => (
        <span key={x} style={{ padding: "7px 13px", borderRadius: "6px 6px 0 0", fontSize: 13, fontWeight: 700, background: x === on ? "#f4f4f0" : undefined, border: x === on ? `2px solid ${INK}` : "2px solid transparent", borderBottom: 0 }}>
          {x}
        </span>
      ))}
      <span style={{ marginLeft: "auto", alignSelf: "center", ...gBtn(false), whiteSpace: "nowrap" }}>{compact ? "Save" : "Save and continue"}</span>
    </div>
  );
}

// ── Kit ───────────────────────────────────────────────────
function KitShell({ active, children }: { active: string; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#f7f7f8", color: INK }}>
      <div style={{ height: 48, display: "flex", alignItems: "center", gap: 22, padding: "0 20px", background: "#fff", borderBottom: "1px solid #e6e6ea", fontSize: 13.5, fontWeight: 600 }}>
        <Glyph tool="kit" size={24} />
        {["Grow", "Send", "Automate", "Earn", "Learn"].map((n) => (
          <span key={n} style={{ color: n === active ? KIT : "#444", borderBottom: n === active ? `2px solid ${KIT}` : "2px solid transparent", padding: "14px 0" }}>
            {n}
          </span>
        ))}
        <span style={{ marginLeft: "auto", fontSize: 12, color: "#777" }}>Plan Newsletter · gratis</span>
      </div>
      <div style={{ flex: 1, position: "relative" }}>{children}</div>
    </div>
  );
}

// ── Word (la ficha de producto) ───────────────────────────
function DocShell({ children, scroll = 0, pageW = 720 }: { children: ReactNode; scroll?: number; pageW?: number }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#e9e9ee" }}>
      <div style={{ height: 34, background: "#2b579a", color: "#fff", display: "flex", alignItems: "center", gap: 18, padding: "0 14px", fontSize: 12.5 }}>
        <b>ficha-de-producto.docx</b>
        <span>Archivo</span>
        <span>Inicio</span>
        <span>Insertar</span>
        <span>Revisar</span>
      </div>
      <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
        <div style={{ position: "absolute", left: "50%", top: 18 - scroll, width: pageW, marginLeft: -pageW / 2, minHeight: 900, background: "#fff", boxShadow: "0 2px 10px rgba(0,0,0,.12)", padding: pageW < 500 ? "24px 26px" : "34px 48px", color: "#222", fontSize: 13 }}>{children}</div>
      </div>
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
  const words = "Crea tu primer producto digital en 45 minutos".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#pd-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="pd-ring" x1="0" x2="1">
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
          {["Notion", "Canva", "Gumroad", "Kit"].map((p, i) => (
            <span key={p} style={pop(inn(t, 3600 + i * 320, 500))}>
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── 02 · Resultado ────────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const a = inn(t, 4500, 700);
  const b = inn(t, 10500, 700);
  const c = inn(t, 16500, 700);
  const card: CSSProperties = { position: "absolute", top: 150, width: 370, height: 380, borderRadius: 18, background: "#fff", boxShadow: "0 30px 80px rgba(0,0,0,.4)", overflow: "hidden", color: INK };
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 50 }}>
        Semana Remota · <em>el resultado</em>
      </h2>
      <p style={{ position: "absolute", top: 108, width: "100%", textAlign: "center", margin: 0, color: "#b9b2ff", fontSize: 15, opacity: inn(t, 600) }}>Caso de ejemplo ficticio · Alex Ferrer, freelance de diseño</p>

      <div style={{ ...card, left: 40, ...rise(a, 30) }}>
        <div style={{ padding: "12px 16px", fontSize: 12, color: N_GREY, borderBottom: `1px solid ${N_LINE}`, display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph tool="notion" size={18} /> Semana Remota / Proyectos
        </div>
        <div style={{ padding: "12px 14px", display: "grid", gap: 8 }}>
          {["Clientes", "Proyectos", "Tareas", "Registro de horas"].map((n, i) => (
            <div key={n} style={{ display: "flex", justifyContent: "space-between", padding: "7px 10px", borderRadius: 6, background: "#f7f7f5", fontSize: 13, opacity: inn(t, 5200 + i * 400) }}>
              <b>{n}</b>
              <span style={{ color: N_GREY }}>{["4 clientes", "4 proyectos", "10 tareas", "10 entradas"][i]}</span>
            </div>
          ))}
          <div style={{ marginTop: 6, fontSize: 12, color: N_GREY }}>Proyectos · % consumido</div>
          {PROYECTOS.slice(0, 3).map((p, i) => {
            const v = p.usadas / p.pres;
            return (
              <div key={p.p} style={{ display: "grid", gridTemplateColumns: "130px 1fr 76px", gap: 8, alignItems: "center", fontSize: 12, opacity: inn(t, 7000 + i * 300) }}>
                <span>{p.p}</span>
                <Bar v={v} color={i === 1 ? "#e9a23b" : "#2383e2"} />
                <Pill bg={SEM_BG[semaforo(v)]}>{semaforo(v)}</Pill>
              </div>
            );
          })}
          <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between", padding: "9px 10px", borderRadius: 6, background: "#e7f6f3", fontSize: 13, opacity: inn(t, 8200) }}>
            <span>Facturable esta semana</span>
            <b>562,50 € · 11,5 h</b>
          </div>
        </div>
      </div>

      <div style={{ ...card, left: 455, ...rise(b, 30), background: "#f4f4f0" }}>
        <Cover kind="portada" w={370} />
        <div style={{ padding: 14 }}>
          <b style={{ fontSize: 19 }}>Semana Remota</b>
          <div style={{ display: "flex", gap: 8, margin: "10px 0" }}>
            {[
              ["Básica", "19 €"],
              ["Pro", "39 €"],
            ].map(([n, p], i) => (
              <span key={n} style={{ flex: 1, padding: "8px 10px", border: `2px solid ${INK}`, borderRadius: 6, background: i === 1 && t > 13500 ? "#fff" : "#fff", fontSize: 13, display: "flex", justifyContent: "space-between", boxShadow: i === 1 && t > 13500 ? `3px 3px 0 ${INK}` : undefined }}>
                <span>{n}</span>
                <b>{p}</b>
              </span>
            ))}
          </div>
          <div style={{ ...gBtn(false), display: "block", textAlign: "center" }}>Lo quiero</div>
        </div>
      </div>

      <div style={{ ...card, left: 870, ...rise(c, 30) }}>
        <div style={{ padding: "12px 16px", fontSize: 12, color: "#666", borderBottom: "1px solid #eee" }}>Bandeja de entrada</div>
        <div style={{ padding: 18, display: "grid", gap: 10 }}>
          <small style={{ color: "#666" }}>De: Gumroad · Para: cliente@ejemplo.com</small>
          <b style={{ fontSize: 17 }}>Has comprado Semana Remota (Pro)</b>
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.45, color: "#444" }}>{CONTENIDO_GUMROAD}</p>
          <span style={{ ...gBtn(t > 19000 && t < 19300), textAlign: "center" }}>Abrir Semana Remota</span>
          <div style={{ marginTop: 4, padding: 10, borderRadius: 8, background: "#f7f7f5", fontSize: 12.5, display: "flex", gap: 8, alignItems: "center", opacity: inn(t, 19600) }}>
            <Glyph tool="notion" size={18} />
            <span>Duplicado en tu espacio de Notion</span>
            <b style={{ marginLeft: "auto", color: OK }}>✓</b>
          </div>
        </div>
      </div>
      <Toast t={t} at={17800} until={22000} x={980} y={548} tone="ok">
        Nueva venta · Pro · 39 €
      </Toast>
    </div>
  );
}

// ── 03 · Herramientas: comparativa ────────────────────────
const COMPARE: { job: string; at: number; pick: [Tool, string, string]; alts: [Tool, string, string][] }[] = [
  { job: "Construir", at: 5500, pick: ["notion", "Notion", "Duplicar como plantilla · Marketplace propio"], alts: [["airtable", "Airtable", "Quien compra necesita Airtable"], ["sheets", "Google Sheets", "Sin relaciones ni tablero"]] },
  { job: "Visuales", at: 12500, pick: ["canva", "Canva", "Tamaño libre + Mockups gratis"], alts: [["figma", "Figma", "Pide oficio de diseño"], ["express", "Adobe Express", "Menos plantillas de producto"]] },
  { job: "Vender", at: 18000, pick: ["gumroad", "Gumroad", "MoR mundial · versiones · workflows"], alts: [["payhip", "Payhip", "5 % · solo IVA UE/UK"], ["polar", "Polar", "5 % + 0,50 $ · pensado para software"]] },
  { job: "Lista", at: 24000, pick: ["kit", "Kit", "Gratis hasta 10.000 suscriptores"], alts: [["mailerlite", "MailerLite", "Gratis hasta 250"], ["beehiiv", "beehiiv", "Gratis hasta 2.500"]] },
];

function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 34, fontSize: 38 }}>
        Tres opciones por trabajo · <em>elegimos una</em>
      </h2>
      <div style={{ position: "absolute", left: 60, right: 60, top: 120, display: "grid", gridTemplateColumns: "120px 1.25fr 1fr 1fr", columnGap: 10, rowGap: 22, color: "#fff" }}>
        {["Trabajo", "La elegida", "Alternativa", "Alternativa"].map((h, i) => (
          <div key={i} style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#b9b2ff", opacity: inn(t, 2000) }}>
            {h}
          </div>
        ))}
        {COMPARE.map((r) => {
          const o = inn(t, r.at, 600);
          return [
            <div key={r.job + "j"} style={{ alignSelf: "center", fontSize: 20, fontWeight: 800, opacity: 0.3 + o * 0.7 }}>
              {r.job}
            </div>,
            <div key={r.job + "p"} style={{ display: "flex", gap: 12, alignItems: "center", padding: "16px 14px", borderRadius: 14, background: "#fff", color: INK, boxShadow: o > 0.5 ? `0 0 0 3px ${AMBER}` : undefined, ...rise(o, 14) }}>
              <Glyph tool={r.pick[0]} size={34} />
              <span style={{ display: "grid", gap: 2, flex: 1 }}>
                <b style={{ fontSize: 16 }}>{r.pick[1]}</b>
                <small style={{ fontSize: 12, color: "#555" }}>{r.pick[2]}</small>
              </span>
              <i style={{ fontStyle: "normal", width: 24, height: 24, borderRadius: "50%", background: OK, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>✓</i>
            </div>,
            ...r.alts.map((a, k) => (
              <div key={r.job + a[1]} style={{ display: "flex", gap: 10, alignItems: "center", padding: "16px 14px", borderRadius: 14, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.14)", ...rise(inn(t, r.at + 500 + k * 250, 500), 14) }}>
                <Glyph tool={a[0]} size={28} />
                <span style={{ display: "grid", gap: 2 }}>
                  <b style={{ fontSize: 14.5 }}>{a[1]}</b>
                  <small style={{ fontSize: 11.5, color: "#d4cffa" }}>{a[2]}</small>
                </span>
              </div>
            )),
          ];
        })}
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 548, textAlign: "center", fontSize: 13, color: "#b9b2ff", opacity: inn(t, 25000) }}>
        MoR = merchant of record: la plataforma vende en tu nombre y liquida el IVA. Comisiones comprobadas el 02/12/2026.
      </div>
    </div>
  );
}

// ── 04 · Enlaces y cuentas ────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const links: { tool: Tool; name: string; url: string; what: string; at: number }[] = [
    { tool: "notion", name: "Notion", url: "notion.com/signup", what: "Plan Free · crea el espacio «Alex»", at: 3500 },
    { tool: "canva", name: "Canva", url: "canva.com/signup", what: "Plan gratuito · cuenta personal", at: 8500 },
    { tool: "gumroad", name: "Gumroad", url: "gumroad.com/signup", what: "Settings → Payouts hoy mismo", at: 10000 },
    { tool: "kit", name: "Kit", url: "app.kit.com/users/signup", what: "Plan Newsletter gratuito", at: 18000 },
  ];
  const pay = inn(t, 13000, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <Kicker t={t} n="ENLACES Y CUENTAS" label="Abre estas cuatro pestañas" tool="notion" />
      <div style={{ position: "absolute", left: 40, top: 64, width: 470, display: "grid", gap: 12 }}>
        {links.map((l) => {
          const o = inn(t, l.at, 500);
          return (
            <div key={l.name} style={{ display: "flex", gap: 14, alignItems: "center", padding: "14px 16px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...rise(o, 14), opacity: 0.25 + o * 0.75 }}>
              <Glyph tool={l.tool} size={38} />
              <span style={{ display: "grid", gap: 3, flex: 1 }}>
                <b style={{ fontSize: 16 }}>{l.name}</b>
                <code style={{ fontSize: 13, color: VIOLET }}>https://{l.url}</code>
                <small style={{ fontSize: 12.5, color: "#6c6880" }}>{l.what}</small>
              </span>
              <span style={{ fontSize: 12, fontWeight: 700, color: o > 0.9 ? OK : "#aaa" }}>{o > 0.9 ? "Abierta ✓" : "…"}</span>
            </div>
          );
        })}
      </div>
      <AppWindow x={540} y={64} w={700} h={470} url="gumroad.com/settings/payments" style={{ opacity: 0.2 + pay * 0.8 }}>
        <GumShell active="Settings">
          <div style={{ padding: "18px 26px", display: "grid", gap: 12 }}>
            <div style={{ display: "flex", gap: 16, fontSize: 13, fontWeight: 700, borderBottom: "1px solid #d6d6cf", paddingBottom: 8 }}>
              {["Settings", "Profile", "Team", "Payments", "Password", "Advanced"].map((x) => (
                <span key={x} style={{ color: x === "Payments" ? INK : "#777", borderBottom: x === "Payments" ? `3px solid ${PINK}` : undefined, paddingBottom: 6 }}>
                  {x}
                </span>
              ))}
            </div>
            <b style={{ fontSize: 16 }}>Payout method</b>
            <div style={{ display: "flex", gap: 10 }}>
              <span style={{ ...gInput, borderColor: INK, flex: 1, background: "#fff4fb" }}>● Bank account</span>
              <span style={{ ...gInput, flex: 1, borderColor: "#bbb" }}>○ PayPal</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <label style={gField}>
                Country
                <span style={gInput}>Spain</span>
              </label>
              <label style={gField}>
                IBAN
                <span style={gInput}>{typed("ES00 0000 0000 0000 0000 0000", t, 14500, 30) || " "}</span>
              </label>
              <label style={gField}>
                Legal name
                <span style={gInput}>Alex Ferrer</span>
              </label>
              <label style={gField}>
                Tax ID (NIF)
                <span style={gInput}>{t > 16500 ? "00000000T (ejemplo)" : " "}</span>
              </label>
            </div>
            <div style={{ fontSize: 12, color: "#555", padding: "8px 10px", background: "#fff", border: "1px dashed #bbb", borderRadius: 6 }}>Datos ficticios. Gumroad revisa la identidad antes del primer pago: hazlo hoy, no el día del lanzamiento.</div>
          </div>
        </GumShell>
      </AppWindow>
      <Spot t={t} at={13300} until={17800} x={710} y={238} w={500} h={160} />
    </div>
  );
}

// ── 05 · Promesa (ficha de producto) ──────────────────────
function Promesa({ t }: SceneProps) {
  const frase = typed(PROMESA_FRASE, t, 18400, 46);
  return (
    <div className="axr-vs axr-vs--soft">
      <Kicker t={t} n="DESCARGABLE" label="ficha-de-producto.docx · sección 1" tool="word" />
      <AppWindow x={140} y={56} w={1000} h={566} url="Word · ficha-de-producto.docx">
        <DocShell scroll={track2(t)}>
          <div style={{ fontSize: 24, fontWeight: 800, color: INK }}>Ficha de producto digital</div>
          <div style={{ fontSize: 11, color: "#6c6880", fontStyle: "italic", marginBottom: 14 }}>Caso de ejemplo ficticio: «Semana Remota», de Alex Ferrer</div>
          <div style={{ fontSize: 17, fontWeight: 700, color: "#2b579a", margin: "6px 0 8px" }}>1 · La promesa</div>
          <div style={{ display: "grid", gridTemplateColumns: "120px 1fr 150px", border: "1px solid #bbb", fontSize: 12.5 }}>
            {["Campo", "Ejemplo", "Tu producto"].map((h) => (
              <div key={h} style={{ background: INK, color: "#fff", padding: "6px 8px", fontWeight: 700 }}>
                {h}
              </div>
            ))}
            {PROMESA_CAMPOS.map((c, i) => {
              const at = 5000 + i * 1100;
              return [
                <div key={c.k + "k"} style={{ padding: "6px 8px", borderTop: "1px solid #ddd", background: "#f4f3fb", fontWeight: 700 }}>
                  {c.k}
                </div>,
                <div key={c.k + "v"} style={{ padding: "6px 8px", borderTop: "1px solid #ddd", borderLeft: "1px solid #ddd", background: t > at && t < at + 1100 ? "#fff4dc" : undefined }}>
                  {typed(c.v, t, at, 70)}
                </div>,
                <div key={c.k + "y"} style={{ borderTop: "1px solid #ddd", borderLeft: "1px solid #ddd" }} />,
              ];
            })}
          </div>
          <div style={{ marginTop: 14, padding: "10px 12px", background: "#fff4dc", border: "1px solid #f0d9a6", fontSize: 12.5, lineHeight: 1.5 }}>
            <b>Fórmula:</b> [Nombre]: [resultado] en [tiempo], para [quién], con [formato].
            <div style={{ marginTop: 6, minHeight: 38 }}>
              <b>Ejemplo:</b> {frase}
              {t > 18400 && frase.length < PROMESA_FRASE.length && <Caret t={t} />}
            </div>
          </div>
          <div style={{ fontSize: 17, fontWeight: 700, color: "#2b579a", margin: "18px 0 8px" }}>4 · Escalera de versiones</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, fontSize: 12.5 }}>
            {[
              ["Gratis (imán)", "0 €", "Solo el tablero semanal"],
              ["Básica", "19 €", "4 bases, vistas, guía y ejemplo"],
              ["Pro", "39 €", "+ facturación, vídeo y propuesta"],
            ].map(([n, p, d], i) => (
              <div key={n} style={{ padding: 10, border: "1px solid #ccc", borderRadius: 6, ...rise(inn(t, 20500 + i * 300), 8) }}>
                <b>{n}</b> · {p}
                <div style={{ color: "#555", marginTop: 4 }}>{d}</div>
              </div>
            ))}
          </div>
        </DocShell>
      </AppWindow>
      <Rule t={t} at={11800} until={18000} title="El listón" x={930} y={430} w={300}>
        Si tu «para quién» sirve para cualquiera, no sirve para nadie. Profesión + situación + número.
      </Rule>
      <Turn t={t} at={22500} min={4} />
    </div>
  );
}
function track2(t: number) {
  return ease.inOut(prog(t, 19800, 21500)) * 120;
}

// ── 06 · Precio (hoja de cálculo) ─────────────────────────
function Precio({ t }: SceneProps) {
  const plat = t >= 16500;
  const sel = !plat ? (t < 11500 ? (t < 5500 ? "B5" : "B19") : "B20") : "H5";
  const fx = !plat ? (t < 5500 ? "19" : t < 11500 ? "=B5*(1-B7)+B6*B7" : "=B19*(1-B8*B9)") : "=Supuestos!$B$20*(B5+D5)+C5*Supuestos!$B$11+E5";
  const inp = (v: string): Cell => ({ v, in: true });
  const sup: Cell[][] = [
    [{ v: "Concepto", b: true }, { v: "Valor", b: true }, { v: "Nota", b: true }],
    ["Precio versión Básica", inp("19,00 €"), "Plantilla + guía + ejemplo"],
    ["Precio versión Pro", inp("39,00 €"), "+ facturación, vídeo, propuesta"],
    ["% de ventas que eligen Pro", inp("35,0%"), "Supuesto: mídelo"],
    ["Descuento de lanzamiento", inp("30,0%"), "Código LANZAMIENTO, 72 h"],
    ["% de ventas con descuento", inp("55,0%"), "Ventas a la lista"],
    ["% de reembolsos", inp("3,0%"), "Reserva"],
    ["Tipo de cambio (EUR por 1 USD)", inp("0,8600"), "Ilustrativo: ponlo al día"],
    ["Cuota mensual de herramientas", inp("0,00 €"), "Todo en plan gratuito"],
    ["", "", ""],
    [{ v: "Precio medio por venta", b: true }, { v: t >= 6500 ? "26,00 €" : "", calc: true, hl: t >= 6500 && t < 11500 }, ""],
    [{ v: "Precio medio efectivo", b: true }, { v: t >= 12500 ? "21,71 €" : "", calc: true, hl: t >= 12500 }, ""],
  ];
  const P = [
    ["Gumroad", "10,0%", "0,50 $", "2,9%", "3,49 €", "18,22 €", "83,9%", "5"],
    ["Payhip Free", "5,0%", "0,00 $", "1,5%", "1,66 €", "20,05 €", "92,4%", "1"],
    ["Payhip Plus", "2,0%", "0,00 $", "1,5%", "1,01 €", "20,70 €", "95,3%", "4"],
    ["Polar Starter", "6,5%", "0,50 $", "0,0%", "1,84 €", "19,87 €", "91,5%", "2"],
    ["Notion Marketplace", "8,0%", "0,40 $", "0,0%", "2,08 €", "19,63 €", "90,4%", "3"],
  ];
  const plRows: Cell[][] = [
    ["Plataforma", "% plataforma", "Fijo (USD)", "% proceso", "Comisión", "Neto/venta", "% te queda", "Ranking"].map((v) => ({ v, b: true })) as Cell[],
    ...P.map((r, i) => {
      const o = t > 17200 + i * 350;
      return [
        { v: r[0], b: true },
        { v: r[1], in: true },
        { v: r[2], in: true },
        { v: r[3], in: true },
        { v: o ? r[4] : "", calc: true },
        { v: o ? r[5] : "", calc: true, hl: o && (i === 0 || i === 1) && t > 19500 },
        { v: o ? r[6] : "", calc: true },
        { v: o ? r[7] : "", tot: r[7] === "1" },
      ] as Cell[];
    }),
    ["", "", "", "", "", "", "", ""],
    [{ v: "Mejor neto en el escenario activo", b: true }, "", "", "", { v: t > 19000 ? "Payhip Free" : "", tot: true }, "", "", ""],
    [{ v: "Ventas/mes para que Payhip Plus compense", b: true }, "", "", "", { v: t > 19300 ? "39" : "", tot: true }, "", "", ""],
    [{ v: "Gumroad vs. la más barata, por venta", b: true }, "", "", "", { v: t > 19600 ? "2,48 €" : "", tot: true }, "", "", ""],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Kicker t={t} n="DESCARGABLE" label="precio-y-lanzamiento.xlsx" tool="excel" />
      <AppWindow x={40} y={56} w={1200} h={560} url="Excel · precio-y-lanzamiento.xlsx">
        {!plat ? (
          <Sheet title="precio-y-lanzamiento.xlsx" tab="Supuestos" cols={["A", "B", "C"]} colW={[330, 150, 640]} rows={sup} r0={4} sel={sel} fx={fx} />
        ) : (
          <Sheet title="precio-y-lanzamiento.xlsx" tab="Plataformas" cols={["A", "B", "C", "D", "H", "I", "J", "L"]} colW={[300, 120, 110, 110, 130, 130, 120, 100]} rows={plRows} r0={4} sel={sel} fx={fx} />
        )}
      </AppWindow>
      <Rule t={t} at={6200} until={16400} title="Ancla de precio" x={880} y={300} w={330}>
        Con dos versiones, la Pro hace que la Básica parezca la compra fácil. El 35 % es un supuesto: mídelo en tus primeras ventas.
      </Rule>
      <Rule t={t} at={20000} title="Lectura" x={820} y={420} w={390}>
        Gumroad deja 1,83 € menos por venta que Payhip Free, pero liquida impuestos en todo el mundo y no necesitas montar nada más.
      </Rule>
      <Turn t={t} at={23000} min={4} />
    </div>
  );
}

// ── 07 · Notion: importar los CSV ─────────────────────────
function NotionImportar({ t }: SceneProps) {
  const title = typed("Semana Remota", t, 5400, 22);
  const imp = window_(t, 9300, 15200);
  const files = ["1-Clientes.csv", "2-Proyectos.csv", "3-Tareas.csv", "4-Horas.csv"];
  const created = t >= 15500;
  const typeMenu = window_(t, 20400, 24600);
  const euro = t >= 23600;
  const pages = created ? ["Semana Remota", "  Clientes", "  Proyectos", "  Tareas", "  Registro de horas"] : t > 5000 ? ["Semana Remota"] : [];
  return (
    <div className="axr-vs axr-vs--soft">
      <Kicker t={t} n="PASO 1 · NOTION" label="Importar las 4 bases (zip)" tool="notion" />
      <AppWindow x={40} y={56} w={1200} h={560} url="notion.so/alex/Semana-Remota">
        <NotionShell pages={pages} active={created ? "Clientes" : "Semana Remota"} crumb={created ? "Semana Remota / Clientes" : "Semana Remota"}>
          {!created ? (
            <>
              <div style={{ fontSize: 34, fontWeight: 700, margin: "20px 0 10px", minHeight: 44 }}>
                {title || <span style={{ color: "#d3d1cb" }}>Sin título</span>}
                {t > 5000 && t < 9000 && <Caret t={t} color={N_TEXT} />}
              </div>
              <div style={{ color: "#b4b3ad", fontSize: 14 }}>Pulsa «/» para comandos, o arrastra archivos aquí</div>
            </>
          ) : (
            <>
              <div style={{ fontSize: 30, fontWeight: 700, margin: "10px 0 12px" }}>Clientes</div>
              <NTable
                hlCol={typeMenu > 0 || euro ? 1 : undefined}
                cols={[
                  { name: "Nombre", w: 160 },
                  { name: "Tarifa €/h", w: 120, kind: euro ? "num" : "text" },
                  { name: "Estado", w: 100 },
                  { name: "Contacto", w: 230 },
                  { name: "Notas", w: 260 },
                ]}
                rows={[
                  ["Estudio Nube", euro ? "45,00 €" : "45", "Activo", "hola@estudionube.example", "Retainer mensual de diseño web"],
                  ["Ferro & Co", euro ? "60,00 €" : "60", "Activo", "marta@ferroco.example", "Newsletter y piezas LinkedIn"],
                  ["Kiosco Verde", euro ? "40,00 €" : "40", "Activo", "pedidos@kioscoverde.example", "Campaña puntual de verano"],
                  ["Interno", euro ? "0,00 €" : "0", "Activo", "", "Administración y ventas"],
                ]}
                rowO={(i) => inn(t, 15600 + i * 250, 300)}
              />
            </>
          )}
          <Pop x={250} y={20} w={360} o={imp}>
            <div style={{ padding: "6px 8px", fontWeight: 700 }}>Importar</div>
            {["Evernote", "Trello", "Asana", "Confluence", "Texto y Markdown", "CSV", "HTML", "Word"].map((x) => (
              <MenuRow key={x} on={x === "CSV" && t > 10600} icon="▤">
                {x}
              </MenuRow>
            ))}
          </Pop>
          <Pop x={630} y={60} w={290} o={window_(t, 11600, 15200)}>
            <div style={{ padding: "6px 8px", fontWeight: 700 }}>semana-remota-bases-notion</div>
            {files.map((f, i) => (
              <MenuRow key={f} on={t > 12400 + i * 650} icon="▦" right={t > 12400 + i * 650 ? <b style={{ color: OK }}>✓</b> : undefined}>
                {f}
              </MenuRow>
            ))}
          </Pop>
          <Pop x={330} y={92} w={260} o={typeMenu}>
            <div style={{ padding: "6px 8px", fontWeight: 700 }}>Editar propiedad · Tarifa €/h</div>
            <MenuRow icon="≡" right={<span style={{ color: N_GREY }}>{t > 21800 ? "Número" : "Texto"} ›</span>}>
              Tipo
            </MenuRow>
            <MenuRow icon="#" on={t > 21800}>
              Número
            </MenuRow>
            <MenuRow icon="€" on={t > 22800} right={t > 22800 ? <b style={{ color: OK }}>✓</b> : undefined}>
              Formato: Euro
            </MenuRow>
          </Pop>
        </NotionShell>
      </AppWindow>
      <Rule t={t} at={16200} until={20200} title="Por qué en orden" x={880} y={440} w={330}>
        Proyectos nombra a Clientes y Horas nombra a Proyectos: si importas primero las bases de las que dependen, la relación encuentra cada fila.
      </Rule>
      <div style={{ position: "absolute", left: 880, top: 440, width: 340, padding: 14, borderRadius: 14, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.18)", fontSize: 13, display: "grid", gap: 6, ...rise(inn(t, 20800), 12), zIndex: 21 }}>
        <b>Tipos que cambias (LEEME)</b>
        {[
          ["Tarifa €/h", "Número · Euro"],
          ["Fecha / Entrega", "Fecha"],
          ["Facturable", "Casilla"],
          ["Proyecto / Cliente", "Relación"],
        ].map(([a, b]) => (
          <div key={a} style={{ display: "flex", justifyContent: "space-between" }}>
            <span>{a}</span>
            <code style={{ color: VIOLET }}>{b}</code>
          </div>
        ))}
      </div>
      <Cursor
        t={t}
        path={[
          [4500, [700, 300]],
          [5200, [470, 175]],
          [8600, [470, 175]],
          [9100, [84, 308]],
          [10200, [600, 300]],
          [10600, [560, 324]],
          [11800, [1000, 232]],
          [14600, [1000, 322]],
          [20000, [515, 210]],
          [21600, [700, 296]],
          [22700, [700, 321]],
          [24500, [600, 400]],
        ]}
        clicks={[5200, 9100, 10600, 12400, 13050, 13700, 14350, 20300, 21700, 22800]}
      />
    </div>
  );
}

// ── 08 · Notion: relaciones y fórmulas ────────────────────
function NotionRelaciones({ t }: SceneProps) {
  const proj = t >= 18000;
  const rel = window_(t, 4400, 10600);
  const fx1 = window_(t, 11200, 17600);
  const showImp = t >= 16600;
  const fx2 = window_(t, 18600, 23400);
  const pages = ["Semana Remota", "  Clientes", "  Proyectos", "  Tareas", "  Registro de horas"];
  return (
    <div className="axr-vs axr-vs--soft">
      <Kicker t={t} n="PASO 2 · NOTION" label="Relaciones y fórmulas 2.0" tool="notion" />
      <AppWindow x={40} y={56} w={1200} h={560} url={proj ? "notion.so/alex/Proyectos" : "notion.so/alex/Registro-de-horas"}>
        <NotionShell pages={pages} active={proj ? "Proyectos" : "Registro de horas"} crumb={proj ? "Semana Remota / Proyectos" : "Semana Remota / Registro de horas"}>
          {!proj ? (
            <>
              <div style={{ fontSize: 28, fontWeight: 700, margin: "6px 0 10px" }}>Registro de horas</div>
              <NTable
                hlCol={t < 11000 ? 1 : showImp ? 5 : undefined}
                cols={[
                  { name: "Entrada", w: 170 },
                  { name: "Proyecto", w: 190, kind: t > 8000 ? "rel" : "text" },
                  { name: "Fecha", w: 80, kind: "date" },
                  { name: "Horas", w: 70, kind: "num" },
                  { name: "Facturable", w: 90, kind: "check" },
                  { name: "Importe", w: 110, kind: "fx" },
                ]}
                rows={HORAS.map((h, i) => [
                  h.e,
                  t > 8000 ? <Pill bg={PROJ_BG[h.p]}>↗ {h.p}</Pill> : h.p,
                  h.f,
                  fmtH(h.h),
                  h.fa ? "☑" : "☐",
                  showImp ? <span style={{ opacity: inn(t, 16600 + i * 120, 200) }}>{h.imp}</span> : "",
                ])}
              />
            </>
          ) : (
            <>
              <div style={{ fontSize: 28, fontWeight: 700, margin: "6px 0 10px" }}>Proyectos</div>
              <NTable
                hlRow={t > 24000 ? 1 : undefined}
                hlCol={t < 24000 ? (t < 21000 ? 3 : 4) : 5}
                cols={[
                  { name: "Proyecto", w: 160 },
                  { name: "Cliente", w: 120, kind: "rel" },
                  { name: "Presupuesto h", w: 120, kind: "num" },
                  { name: "Horas usadas", w: 105, kind: "fx" },
                  { name: "% consumido", w: 150, kind: "fx" },
                  { name: "Semáforo", w: 130, kind: "fx" },
                  { name: "Facturado", w: 100, kind: "fx" },
                ]}
                rows={PROYECTOS.map((p, i) => {
                  const v = p.usadas / p.pres;
                  return [
                    p.p,
                    <Pill key="c" bg={CLIENT_BG[p.c]}>↗ {p.c}</Pill>,
                    fmtH(p.pres),
                    t > 19800 ? fmtH(p.usadas) : "",
                    t > 21800 ? <Bar v={v} color={i === 1 ? "#e9a23b" : "#2383e2"} /> : "",
                    t > 23000 ? <Pill bg={SEM_BG[semaforo(v)]}>{semaforo(v)}</Pill> : "",
                    t > 23000 ? p.fact : "",
                  ];
                })}
              />
            </>
          )}
          <Pop x={250} y={90} w={300} o={rel}>
            <div style={{ padding: "6px 8px", fontWeight: 700 }}>Editar propiedad · Proyecto</div>
            <MenuRow icon="≡" right={<span style={{ color: N_GREY }}>{t > 6200 ? "Relación" : "Texto"} ›</span>}>
              Tipo
            </MenuRow>
            <MenuRow icon="↗" on={t > 6200 && t < 7600}>
              Relación
            </MenuRow>
            <MenuRow icon="▦" on={t > 7600} right={t > 7600 ? <b style={{ color: OK }}>✓</b> : undefined}>
              Base relacionada: Proyectos
            </MenuRow>
            <MenuRow icon="⇄" right={<Toggle on={t > 8800} />}>
              Mostrar en Proyectos
            </MenuRow>
            <div style={{ padding: "4px 8px 6px 35px", fontSize: 12, color: N_GREY }}>Nombre en Proyectos: «Registro de horas»</div>
          </Pop>
          <FormulaBox x={210} y={110} w={640} o={fx1} name="Importe" text={FORMULAS.importe} t={t} at={11800} result="135,00 €  (3 h × 45 €/h)" />
          <FormulaBox x={210} y={70} w={640} o={fx2} name={t < 20800 ? "Horas usadas" : "% consumido"} text={t < 20800 ? FORMULAS.horasUsadas : FORMULAS.consumido} t={t} at={t < 20800 ? 18800 : 20900} result={t < 20800 ? "8,5 h" : "28 %  (8,5 ÷ 30)"} />
        </NotionShell>
      </AppWindow>
      <Rule t={t} at={24300} title="El semáforo" x={850} y={420} w={360}>
        Newsletter diciembre: 3 h de 3,5 presupuestadas = 86 %. A partir del 80 %, «Atención»: hablas con el cliente antes de pasarte.
      </Rule>
      <Spot t={t} at={24200} until={28000} x={300} y={249} w={890} h={30} r={6} />
    </div>
  );
}

// ── 09 · Notion: vistas y plantilla repetida ──────────────
function NotionVistas({ t }: SceneProps) {
  const phase = t < 11500 ? "board" : t < 17000 ? "chart" : "tpl";
  const viewMenu = window_(t, 600, 4200);
  const filtered = t >= 7600;
  const pages = ["Semana Remota", "  Clientes", "  Proyectos", "  Tareas", "  Registro de horas"];
  const tabs = phase === "chart" ? ["Tabla", "Gráfico"] : ["Tabla", "Esta semana", "Calendario"];
  const activeTab = phase === "chart" ? "Gráfico" : "Esta semana";
  return (
    <div className="axr-vs axr-vs--soft">
      <Kicker t={t} n="PASO 3 · NOTION" label="Vistas y plantilla que se repite" tool="notion" />
      <AppWindow x={40} y={56} w={1200} h={560} url={phase === "chart" ? "notion.so/alex/Registro-de-horas?v=grafico" : "notion.so/alex/Tareas?v=esta-semana"}>
        <NotionShell pages={pages} active={phase === "chart" ? "Registro de horas" : "Tareas"} crumb={phase === "chart" ? "Semana Remota / Registro de horas" : "Semana Remota / Tareas"}>
          <div style={{ fontSize: 26, fontWeight: 700, margin: "4px 0 8px" }}>{phase === "chart" ? "Registro de horas" : "Tareas"}</div>
          <div style={{ display: "flex", gap: 14, alignItems: "center", fontSize: 13, color: N_GREY, borderBottom: `1px solid ${N_LINE}`, paddingBottom: 6, marginBottom: 10 }}>
            {tabs.map((x) => (
              <span key={x} style={{ color: x === activeTab && t > 3600 ? N_TEXT : undefined, fontWeight: x === activeTab && t > 3600 ? 600 : 400, borderBottom: x === activeTab && t > 3600 ? `2px solid ${N_TEXT}` : undefined, paddingBottom: 4 }}>
                {x}
              </span>
            ))}
            <span>+</span>
            <span style={{ marginLeft: "auto" }}>Filtro</span>
            <span>Ordenar</span>
            <span style={{ padding: "4px 10px", borderRadius: 5, background: "#2383e2", color: "#fff", fontWeight: 600 }}>Nuevo ▾</span>
          </div>
          {filtered && phase === "board" && (
            <div style={{ display: "flex", gap: 8, marginBottom: 10, ...rise(inn(t, 7600), 6) }}>
              <Pill bg="#e7f0fb" color="#2383e2">Estado: no es Hecho</Pill>
              <Pill bg="#f1f1ef">Agrupar: Día</Pill>
              <Pill bg="#f1f1ef">Ordenar: Prioridad</Pill>
            </div>
          )}
          {phase !== "chart" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10, opacity: inn(t, 4000, 500) }}>
              {DAYS.map((d) => {
                const items = TAREAS.filter((x) => x.d === d);
                const h = items.filter((x) => !filtered || x.s !== "Hecho").reduce((a, x) => a + x.h, 0);
                return (
                  <div key={d} style={{ background: "#f7f7f5", borderRadius: 8, padding: 8, display: "grid", gap: 6, alignContent: "start", minHeight: 250 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, fontWeight: 600 }}>
                      <span>{d}</span>
                      <span style={{ color: N_GREY }}>{fmtH(h)}</span>
                    </div>
                    {items.map((x) => {
                      const gone = filtered && x.s === "Hecho" ? 1 - prog(t, 7600, 8600) : 1;
                      if (gone <= 0) return null;
                      return (
                        <div key={x.t} style={{ background: "#fff", borderRadius: 6, padding: "7px 8px", boxShadow: "0 1px 2px rgba(15,15,15,.12)", fontSize: 12, display: "grid", gap: 5, opacity: gone }}>
                          <b style={{ fontWeight: 600 }}>{x.t}</b>
                          <span style={{ display: "flex", gap: 5 }}>
                            <Pill bg={STATE_BG[x.s]}>{x.s}</Pill>
                            <span style={{ color: N_GREY }}>{fmtH(x.h)}</span>
                          </span>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          )}
          {phase === "chart" && (
            <div style={{ display: "flex", gap: 28, alignItems: "flex-end", height: 280, padding: "10px 30px", borderBottom: `1px solid ${N_LINE}` }}>
              {PROYECTOS.map((p, i) => {
                const g = ease.out(prog(t, 12000 + i * 250, 13200 + i * 250));
                return (
                  <div key={p.p} style={{ flex: 1, display: "grid", justifyItems: "center", gap: 6 }}>
                    <b style={{ fontSize: 13 }}>{fmtH(p.usadas * g)}</b>
                    <div style={{ width: "70%", height: (p.usadas / 8.5) * 210 * g, background: "#2383e2", borderRadius: "6px 6px 0 0" }} />
                    <span style={{ fontSize: 12, color: N_GREY, textAlign: "center" }}>{p.p}</span>
                  </div>
                );
              })}
            </div>
          )}
          <Pop x={300} y={60} w={240} o={viewMenu}>
            <div style={{ padding: "6px 8px", fontWeight: 700 }}>Nueva vista</div>
            {["Tabla", "Tablero", "Calendario", "Lista", "Galería", "Cronograma", "Gráfico"].map((x) => (
              <MenuRow key={x} on={x === "Tablero" && t > 2000} icon="▦">
                {x}
              </MenuRow>
            ))}
          </Pop>
          <Pop x={620} y={48} w={300} o={window_(t, 17200, 19800)}>
            <MenuRow icon="+">Nueva página</MenuRow>
            <div style={{ padding: "4px 8px", fontSize: 11.5, color: N_GREY }}>Plantillas de Tareas</div>
            <MenuRow icon="▢">Tarea estándar</MenuRow>
            <MenuRow icon="+" on={t > 18600}>
              Nueva plantilla
            </MenuRow>
          </Pop>
          <Pop x={330} y={90} w={560} o={inn(t, 19800, 500)} z={23}>
            <div style={{ padding: "8px 10px", display: "grid", gap: 8 }}>
              <div style={{ fontSize: 12, color: N_GREY }}>Editando una plantilla de Tareas</div>
              <div style={{ fontSize: 22, fontWeight: 700 }}>{typed("Planificar la semana", t, 20000, 30)}</div>
              <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 6, fontSize: 13 }}>
                <span style={{ color: N_GREY }}>Día</span>
                <span>Lun</span>
                <span style={{ color: N_GREY }}>Estimado h</span>
                <span>0,25</span>
                <span style={{ color: N_GREY }}>Repetir</span>
                <span style={{ padding: "3px 8px", borderRadius: 5, background: t > 21800 ? "#e7f0fb" : "#f1f1ef", color: t > 21800 ? "#2383e2" : N_GREY, fontWeight: 600, justifySelf: "start" }}>
                  {t > 21800 ? "Cada semana · lunes · 8:00" : "Desactivado"}
                </span>
              </div>
              <div style={{ fontSize: 12.5, color: N_TEXT, background: "#f7f7f5", borderRadius: 6, padding: 8 }}>☐ Revisar el semáforo de Proyectos · ☐ Arrastrar pendientes · ☐ Máx. 6 h por día</div>
            </div>
          </Pop>
        </NotionShell>
      </AppWindow>
      <Rule t={t} at={22600} title="Truco PRO" x={880} y={448} w={330}>
        La tarea aparece sola cada lunes. Es lo que convierte una tabla bonita en un sistema que la gente usa.
      </Rule>
      <Cursor
        t={t}
        path={[
          [300, [620, 160]],
          [1600, [380, 200]],
          [2100, [380, 160]],
          [6200, [1030, 160]],
          [7400, [1000, 200]],
          [16800, [1085, 160]],
          [17400, [1085, 160]],
          [18500, [760, 205]],
          [21300, [700, 302]],
          [23500, [700, 400]],
        ]}
        clicks={[2100, 7400, 17400, 18600, 21700]}
      />
    </div>
  );
}

// ── 10 · Notion: Empieza aquí ─────────────────────────────
function NotionEmpieza({ t }: SceneProps) {
  const pages = t >= 6500 ? ["Semana Remota", "  Empieza aquí", "  Cómo usarla", "  Clientes", "  Proyectos", "  Tareas", "  Registro de horas", "  Soporte y novedades"] : ["Semana Remota", "  Clientes", "  Proyectos", "  Tareas", "  Registro de horas"];
  const steps = [
    ["1 · Duplica y renombra", "Ya la tienes en tu Notion. Cambia el icono y escribe tu nombre en el título."],
    ["2 · Borra el ejemplo", "Mira la semana de ejemplo, entiende cómo queda y bórrala: selecciona filas → Suprimir."],
    ["3 · Planifica tu primer lunes", "Crea tus clientes con su tarifa, un proyecto por encargo y las tareas en el tablero."],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Kicker t={t} n="PASO 4 · NOTION" label="Las páginas que evitan soporte" tool="notion" />
      <AppWindow x={40} y={56} w={1200} h={560} url="notion.so/alex/Empieza-aqui">
        <NotionShell pages={pages} active={t >= 6500 ? "Empieza aquí" : "Semana Remota"} crumb="Semana Remota / Empieza aquí">
          {t < 6500 ? (
            <div style={{ display: "grid", gap: 10, marginTop: 20, width: 420 }}>
              <div style={{ fontWeight: 700 }}>Importar · Texto y Markdown</div>
              {["Empieza aqui.md", "Como usarla.md", "Soporte.md"].map((f, i) => (
                <div key={f} style={{ display: "flex", justifyContent: "space-between", padding: "9px 12px", borderRadius: 6, background: "#f7f7f5", opacity: inn(t, 4600 + i * 400) }}>
                  <span>▤ {f}</span>
                  {t > 5200 + i * 400 && <b style={{ color: OK }}>✓</b>}
                </div>
              ))}
            </div>
          ) : (
            <div style={{ maxWidth: 720 }}>
              <div style={{ fontSize: 32, fontWeight: 700, margin: "8px 0 6px" }}>Empieza aquí</div>
              <p style={{ margin: "0 0 12px", color: N_TEXT }}>Te damos la bienvenida a Semana Remota. En 15 minutos tendrás tu semana planificada.</p>
              {steps.map(([h, p], i) => (
                <div key={h} style={{ marginBottom: 16, ...rise(inn(t, 7200 + i * 900), 10) }}>
                  <div style={{ fontSize: 19, fontWeight: 700 }}>{h}</div>
                  <div style={{ color: N_TEXT, fontSize: 14 }}>{p}</div>
                </div>
              ))}
              <div style={{ display: "flex", gap: 10, padding: "12px 14px", borderRadius: 6, background: "#fbf3db", ...rise(inn(t, 11500), 8) }}>
                <span style={{ fontWeight: 800 }}>i</span>
                <span style={{ fontSize: 14 }}>¿Dudas? Mira «Cómo usarla» o escribe a la dirección de «Soporte y novedades». Respuesta en 48 h laborables.</span>
              </div>
            </div>
          )}
        </NotionShell>
      </AppWindow>
      <Rule t={t} at={12500} title="Regla de oro" x={880} y={440} w={330}>
        Escribe para alguien que no te puede preguntar nada. Si una persona necesita escribirte para empezar, falta una línea aquí.
      </Rule>
      <Turn t={t} at={17000} min={9} />
    </div>
  );
}

// ── 11 · Notion: publicar como plantilla ──────────────────
function NotionPublicar({ t }: SceneProps) {
  const pop1 = window_(t, 800, 10800);
  const dup = t > 5200;
  const incog = inn(t, 10600, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <Kicker t={t} n="PASO 5 · NOTION" label="Publicar y probar el duplicado" tool="notion" />
      <AppWindow x={40} y={56} w={1200} h={560} url="notion.so/alex/Semana-Remota">
        <NotionShell pages={["Semana Remota", "  Empieza aquí", "  Cómo usarla", "  Clientes", "  Proyectos", "  Tareas", "  Registro de horas", "  Soporte y novedades"]} active="Semana Remota" crumb="Semana Remota" share={pop1 > 0}>
          <div style={{ fontSize: 32, fontWeight: 700, margin: "10px 0 8px" }}>Semana Remota</div>
          <div style={{ display: "grid", gap: 6, color: N_TEXT, width: 360 }}>
            {["Empieza aquí", "Cómo usarla", "Clientes", "Proyectos", "Tareas", "Registro de horas", "Soporte y novedades"].map((x) => (
              <div key={x} style={{ padding: "6px 8px", borderRadius: 5, background: "#f7f7f5" }}>
                ▤ {x}
              </div>
            ))}
          </div>
          <Pop x={530} y={0} w={410} o={pop1}>
            <div style={{ display: "flex", gap: 14, padding: "6px 8px 8px", borderBottom: `1px solid ${N_LINE}`, fontWeight: 600 }}>
              <span style={{ color: N_GREY }}>Compartir</span>
              <span style={{ borderBottom: `2px solid ${N_TEXT}` }}>Publicar</span>
            </div>
            <div style={{ padding: "10px 8px", display: "grid", gap: 10 }}>
              <div style={{ padding: "8px 10px", borderRadius: 6, border: `1px solid ${N_LINE}`, fontSize: 12.5, display: "flex", justifyContent: "space-between" }}>
                <span>alexferrer.notion.site/semana-remota</span>
                <b style={{ color: "#2383e2" }}>{t > 9600 ? "Copiado ✓" : "Copiar"}</b>
              </div>
              <MenuRow icon="⧉" right={<Toggle on={dup} />}>
                <b>Duplicar como plantilla</b>
              </MenuRow>
              <MenuRow icon="⌕" right={<Toggle on={false} />}>
                Indexación en buscadores
              </MenuRow>
              <MenuRow icon="◷" right={<span style={{ color: N_GREY }}>Nunca</span>}>
                Caducidad del enlace
              </MenuRow>
              <div style={{ fontSize: 12, color: N_GREY }}>Con el plan gratuito publicas en notion.site; el dominio propio es de pago.</div>
            </div>
          </Pop>
        </NotionShell>
      </AppWindow>
      {incog > 0 && (
        <AppWindow x={200} y={110} w={880} h={470} url="alexferrer.notion.site/semana-remota · ventana privada" dark style={{ ...rise(incog, 20), zIndex: 20 }}>
          <div style={{ position: "absolute", inset: 0, background: "#fff", color: N_TEXT, padding: "18px 40px" }}>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginBottom: 10 }}>
              <span style={{ padding: "6px 14px", borderRadius: 6, background: "#2383e2", color: "#fff", fontWeight: 600, fontSize: 13, transform: t > 12800 && t < 13100 ? "scale(.94)" : undefined }}>Duplicar</span>
            </div>
            <div style={{ fontSize: 30, fontWeight: 700 }}>Semana Remota</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 14, fontSize: 14 }}>
              {["Clientes · 4 filas", "Proyectos · 4 filas", "Tareas · 10 filas", "Registro de horas · 10 filas", "Empieza aquí", "Cómo usarla", "Soporte y novedades"].map((x, i) => (
                <div key={x} style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", borderRadius: 6, background: "#f7f7f5" }}>
                  <span>{x}</span>
                  {t > 14200 + i * 300 && <b style={{ color: OK }}>✓</b>}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 18, padding: "12px 14px", borderRadius: 8, background: "#e7f6f3", color: "#0b7a6b", fontWeight: 600, fontSize: 14, ...rise(inn(t, 16600), 8) }}>
              Copia completa en una cuenta gratuita de prueba: 4 bases, 3 páginas y fórmulas sin errores. Lista para vender.
            </div>
          </div>
        </AppWindow>
      )}
      <Spot t={t} at={4800} until={9000} x={760} y={212} w={390} h={34} r={6} />
      <Cursor
        t={t}
        path={[
          [200, [700, 300]],
          [700, [935, 98]],
          [3000, [1000, 145]],
          [4800, [1110, 229]],
          [8800, [1110, 229]],
          [9400, [1110, 192]],
          [12200, [1010, 178]],
          [12800, [1010, 178]],
          [15000, [800, 420]],
        ]}
        clicks={[800, 3000, 5100, 9500, 12900]}
      />
    </div>
  );
}

// ── 12 · Canva: portada ───────────────────────────────────
function CanvaPortada({ t }: SceneProps) {
  const modal = window_(t, 300, 6400);
  const editor = t >= 6000;
  const apps = t >= 10500;
  const mock = inn(t, 13200, 900);
  const txt = inn(t, 17200, 900);
  return (
    <div className="axr-vs axr-vs--soft">
      <Kicker t={t} n="PASO 6 · CANVA" label="Portada 1280 × 720" tool="canva" />
      <AppWindow x={40} y={56} w={1200} h={560} url="canva.com/design/semana-remota-portada">
        <CanvaShell
          panelTitle={apps ? "Aplicaciones" : editor ? "Subidos" : undefined}
          panel={
            editor ? (
              apps ? (
                <>
                  <span style={{ ...gInput, border: "1px solid #ccc", borderRadius: 8 }}>{typed("Mockups", t, 10800, 14)}</span>
                  {["Mockups · dispositivos", "Mockups · ropa", "Marcos"].map((x, i) => (
                    <div key={x} style={{ padding: 10, borderRadius: 8, background: i === 0 && t > 12000 ? "#f1e9fe" : "#f5f5f7", fontSize: 12.5, fontWeight: i === 0 ? 700 : 400 }}>
                      {x}
                    </div>
                  ))}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, opacity: inn(t, 12300) }}>
                    {["Portátil", "Móvil", "Tableta", "Monitor"].map((x, i) => (
                      <div key={x} style={{ height: 56, borderRadius: 8, background: i === 0 ? "#e9e4ff" : "#f0f0f3", display: "grid", placeItems: "center", fontSize: 11.5, outline: i === 0 && t > 12800 ? `2px solid ${CANVA_B}` : undefined }}>
                        {x}
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  {["tablero-semana.png", "grafico-horas.png", "proyectos-semaforo.png", "empieza-aqui.png"].map((x) => (
                    <div key={x} style={{ padding: 8, borderRadius: 8, background: "#f5f5f7", fontSize: 12 }}>
                      ▣ {x}
                    </div>
                  ))}
                  <small style={{ color: "#777" }}>Capturas a zoom 100 % de la copia de ejemplo.</small>
                </>
              )
            ) : undefined
          }
        >
          {editor ? (
            <div style={{ position: "absolute", left: "50%", top: 30, marginLeft: -320, boxShadow: "0 10px 30px rgba(0,0,0,.15)", opacity: inn(t, 6000, 500) }}>
              <Cover kind="portada" w={640} mock={mock} text={txt} />
            </div>
          ) : (
            <div style={{ padding: 30, color: "#555" }}>Inicio · Crear un diseño</div>
          )}
          {editor && <div style={{ position: "absolute", left: 0, right: 0, bottom: 16, textAlign: "center", fontSize: 12, color: "#666" }}>Página 1 de 1 · 1280 × 720 px · 46 %</div>}
        </CanvaShell>
      </AppWindow>
      {modal > 0 && (
        <div style={{ position: "absolute", left: 420, top: 180, width: 440, padding: 22, borderRadius: 14, background: "#fff", boxShadow: "0 30px 80px rgba(0,0,0,.25)", zIndex: 20, opacity: modal, display: "grid", gap: 12, color: INK }}>
          <b style={{ fontSize: 17 }}>Crear un diseño · Tamaño personalizado</b>
          <div style={{ display: "flex", gap: 10, alignItems: "end" }}>
            <label style={{ ...gField, flex: 1 }}>
              Ancho
              <span style={{ ...gInput, border: "1px solid #bbb" }}>{typed("1280", t, 1600, 8) || " "}</span>
            </label>
            <label style={{ ...gField, flex: 1 }}>
              Alto
              <span style={{ ...gInput, border: "1px solid #bbb" }}>{typed("720", t, 2600, 8) || " "}</span>
            </label>
            <span style={{ ...gInput, border: "1px solid #bbb", width: 50 }}>px</span>
          </div>
          <span style={{ padding: "10px 0", borderRadius: 8, background: CANVA_B, color: "#fff", textAlign: "center", fontWeight: 700, transform: t > 4600 && t < 4900 ? "scale(.96)" : undefined }}>Crear nuevo diseño</span>
        </div>
      )}
      <Rule t={t} at={18200} title="Una portada, un mensaje" x={930} y={470} w={290}>
        Antetítulo, nombre, promesa y una etiqueta que quita la objeción («Funciona con Notion gratis»). Lo demás va a la galería.
      </Rule>
      <Cursor
        t={t}
        path={[
          [1200, [560, 300]],
          [2400, [740, 300]],
          [4400, [640, 380]],
          [9800, [75, 436]],
          [10400, [75, 436]],
          [12600, [200, 420]],
          [13300, [600, 280]],
          [17000, [520, 250]],
        ]}
        clicks={[1300, 2500, 4700, 10400, 12800, 13300]}
      />
    </div>
  );
}

// ── 13 · Canva: galería, miniatura y descarga ─────────────
function CanvaGaleria({ t }: SceneProps) {
  const pages: CoverKind[] = ["portada", "semana", "horas", "semaforo", "pasos"];
  const mini = inn(t, 11200, 700);
  const dl = window_(t, 15600, 22000);
  return (
    <div className="axr-vs axr-vs--soft">
      <Kicker t={t} n="PASO 7 · CANVA" label="Galería, miniatura y descarga" tool="canva" />
      <AppWindow x={40} y={56} w={1200} h={560} url="canva.com/design/semana-remota-portada?view=grid">
        <CanvaShell title="Semana Remota · 5 páginas · 1280 × 720 px" share={dl > 0}>
          <div style={{ position: "absolute", left: 30, top: 24, display: "grid", gridTemplateColumns: "repeat(3, 300px)", gap: 20 }}>
            {pages.map((k, i) => (
              <div key={k} style={{ ...pop(inn(t, i === 0 ? 0 : 1200 + i * 900, 500)) }}>
                <Cover kind={k} w={300} />
                <div style={{ fontSize: 12, color: "#555", marginTop: 4 }}>
                  {i + 1} · {["Portada", "La semana", "Las horas", "El semáforo", "Los 3 pasos"][i]}
                </div>
              </div>
            ))}
            <div style={{ ...pop(mini), display: "grid", justifyItems: "start" }}>
              <Cover kind="mini" w={168} />
              <div style={{ fontSize: 12, color: "#555", marginTop: 4 }}>Miniatura · 600 × 600 (diseño aparte)</div>
            </div>
          </div>
          {dl > 0 && (
            <div style={{ position: "absolute", right: 16, top: 8, width: 300, padding: 16, borderRadius: 12, background: "#fff", boxShadow: "0 16px 50px rgba(0,0,0,.25)", display: "grid", gap: 10, opacity: dl, zIndex: 5, fontSize: 13 }}>
              <b>Descargar</b>
              <label style={gField}>
                Tipo de archivo
                <span style={{ ...gInput, border: "1px solid #ccc" }}>PNG · Recomendado</span>
              </label>
              <label style={gField}>
                Tamaño
                <span style={{ ...gInput, border: "1px solid #ccc" }}>× 1 · 1280 × 720 px</span>
              </label>
              <label style={gField}>
                Seleccionar páginas
                <span style={{ ...gInput, border: "1px solid #ccc" }}>Todas las páginas (1–5)</span>
              </label>
              <span style={{ padding: "10px 0", borderRadius: 8, background: CANVA_B, color: "#fff", textAlign: "center", fontWeight: 700 }}>Descargar</span>
            </div>
          )}
        </CanvaShell>
      </AppWindow>
      <Toast t={t} at={17800} until={21500} x={520} y={560} tone="ok">
        semana-remota.zip · 5 PNG descargados
      </Toast>
      <Turn t={t} at={18500} min={5} />
    </div>
  );
}

// ── 14 · Gumroad: producto, URL y versiones ───────────────
function GumroadProducto({ t }: SceneProps) {
  const ed = t >= 10500;
  const name = typed("Semana Remota · Sistema de Notion para freelance", t, 5400, 30);
  const slug = typed("semana-remota", t, 12200, 14);
  const v1 = inn(t, 17000, 400);
  const v2 = inn(t, 18600, 400);
  const covers = inn(t, 22200, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <Kicker t={t} n="PASO 8 · GUMROAD" label="Producto, URL y versiones" tool="gumroad" />
      <AppWindow x={40} y={56} w={1200} h={560} url={ed ? "gumroad.com/products/semana-remota/edit" : "gumroad.com/products/new"}>
        <GumShell active="Products">
          {!ed ? (
            <div style={{ padding: "20px 30px", display: "grid", gap: 14 }}>
              <b style={{ fontSize: 22 }}>What are you creating?</b>
              <label style={gField}>
                Name
                <span style={gInput}>
                  {name}
                  {t > 5400 && t < 10400 && name.length < 48 && <Caret t={t} />}
                </span>
              </label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
                {["Digital product", "Course or tutorial", "E-book", "Membership", "Bundle", "Call", "Coffee", "Physical good"].map((x, i) => (
                  <div key={x} style={{ padding: "10px 12px", border: `2px solid ${i === 0 && t > 2600 ? INK : "#ccc"}`, borderRadius: 8, background: i === 0 && t > 2600 ? PINK : "#fff", fontSize: 13, fontWeight: 700, boxShadow: i === 0 && t > 2600 ? `3px 3px 0 ${INK}` : undefined }}>
                    {x}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "end" }}>
                <label style={{ ...gField, width: 160 }}>
                  Currency
                  <span style={gInput}>€ EUR</span>
                </label>
                <label style={{ ...gField, width: 160 }}>
                  Price
                  <span style={gInput}>{t > 8200 ? "19" : " "}</span>
                </label>
                <span style={{ ...gBtn(t > 9800 && t < 10100), marginLeft: "auto" }}>Next: Customize</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 6, opacity: inn(t, 6500) }}>
                {[
                  ["Por qué «Digital product»", "Entrega un enlace o archivos al momento. Una plantilla de Notion no necesita lecciones ni membresía."],
                  ["Nombre = nombre + qué es", "Se lee en el email de compra y en la biblioteca: «Semana Remota · Sistema de Notion para freelance»."],
                ].map(([k, v]) => (
                  <div key={k} style={{ padding: 14, borderRadius: 8, background: "#fff", border: "1px solid #d6d6cf", fontSize: 13, display: "grid", gap: 4 }}>
                    <b>{k}</b>
                    <span style={{ color: "#555", lineHeight: 1.4 }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <GumTabs on="Product" />
              <div style={{ padding: "14px 26px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
                <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
                  <label style={gField}>
                    URL
                    <span style={{ ...gInput, display: "flex" }}>
                      <span style={{ color: "#777" }}>alexferrer.gumroad.com/l/</span>
                      <span style={{ background: t > 12000 && t < 16000 ? "#fff4dc" : undefined }}>{t < 12200 ? "xkqzv" : slug}</span>
                    </span>
                  </label>
                  <div style={gField}>
                    Versions
                    {[
                      ["Básica", "19", v1],
                      ["Pro", "39", v2],
                    ].map(([n, p, o]) => (
                      <div key={String(n)} style={{ display: "flex", gap: 8, opacity: Number(o), transform: `translateY(${(1 - Number(o)) * 8}px)` }}>
                        <span style={{ ...gInput, flex: 1 }}>{String(n)}</span>
                        <span style={{ ...gInput, width: 90 }}>€ {String(p)}</span>
                      </div>
                    ))}
                    <span style={{ ...gBtn(false, false), justifySelf: "start", fontSize: 12 }}>+ Add version</span>
                  </div>
                </div>
                <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
                  <div style={gField}>
                    Cover
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", minHeight: 90, padding: 8, border: "2px dashed #999", borderRadius: 6, background: "#fff" }}>
                      {(["portada", "semana", "horas", "semaforo", "pasos"] as CoverKind[]).map((k, i) => (
                        <span key={k} style={{ opacity: prog(covers, i * 0.15, i * 0.15 + 0.3) }}>
                          <Cover kind={k} w={i === 0 ? 150 : 72} />
                        </span>
                      ))}
                    </div>
                    <small style={{ fontWeight: 400, color: "#555" }}>Recomendado: 1280 × 720 px. La primera es la que se ve al compartir.</small>
                  </div>
                  <div style={gField}>
                    Thumbnail
                    <span style={{ opacity: covers }}>
                      <Cover kind="mini" w={80} />
                    </span>
                    <small style={{ fontWeight: 400, color: "#555" }}>Cuadrada, al menos 600 × 600 px.</small>
                  </div>
                </div>
              </div>
            </>
          )}
        </GumShell>
      </AppWindow>
      <Rule t={t} at={12600} until={16400} title="Antes del primer enlace" x={880} y={448} w={330}>
        La URL por defecto es un código aleatorio. Cámbiala ahora: después rompes posts y emails.
      </Rule>
      <Rule t={t} at={19400} title="Ancla de precio" x={880} y={448} w={330}>
        Con la Pro a 39 €, la Básica a 19 € parece la decisión fácil. Y quien quiere más, paga más.
      </Rule>
    </div>
  );
}

// ── 15 · Gumroad: descripción y política ──────────────────
function GumroadDescripcion({ t }: SceneProps) {
  const lines = DESCRIPCION_LINEAS;
  const faq = inn(t, 11800, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <Kicker t={t} n="PASO 9 · GUMROAD" label="Descripción, FAQ y reembolsos" tool="gumroad" />
      <AppWindow x={40} y={56} w={440} h={560} url="Word · ficha-de-producto.docx">
        <DocShell pageW={400}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#2b579a", marginBottom: 8 }}>5 · Descripción de venta</div>
            {lines.map((l, i) => (
              <p key={l} style={{ margin: "0 0 7px", fontSize: 12, background: t > 3000 && t < 5200 ? "#cfe0fb" : undefined, fontWeight: i === 0 ? 700 : 400 }}>
                {l}
              </p>
            ))}
            <div style={{ fontSize: 14, fontWeight: 700, color: "#2b579a", margin: "12px 0 6px" }}>7 · Reembolso y desistimiento</div>
            <p style={{ margin: 0, fontSize: 11.5, lineHeight: 1.45 }}>Al completar la compra aceptas el inicio inmediato de la entrega y reconoces que pierdes el derecho de desistimiento. Aun así, si en 14 días no te sirve, te devuelvo el importe.</p>
          </div>
        </DocShell>
      </AppWindow>
      <AppWindow x={500} y={56} w={740} h={560} url="gumroad.com/products/semana-remota/edit">
        <GumShell active="Products">
          <GumTabs on="Product" compact />
          <div style={{ padding: "14px 22px", display: "grid", gap: 10 }}>
            <div style={gField}>
              Description
              <div style={{ ...gInput, whiteSpace: "normal", minHeight: 200, display: "grid", alignContent: "start", gap: 6, lineHeight: 1.4 }}>
                {lines.map((l, i) => (
                  <p key={l} style={{ margin: 0, fontWeight: i === 0 ? 700 : 400, opacity: inn(t, 5400 + i * 900, 300) }}>
                    {l}
                  </p>
                ))}
                <div style={{ opacity: faq, display: "grid", gap: 4, marginTop: 4 }}>
                  <b>Preguntas frecuentes</b>
                  <span>¿Necesito pagar Notion? No, funciona en el plan gratuito.</span>
                  <span>¿Hay actualizaciones? Sí, por email y gratis.</span>
                  <span>¿Y si no me sirve? Lee la política de reembolso.</span>
                </div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, opacity: inn(t, 13800) }}>
              <label style={gField}>
                Summary
                <span style={gInput}>Planifica tu semana en 15 min</span>
              </label>
              <label style={gField}>
                Additional details
                <span style={gInput}>Formato: Notion · Plan: gratuito</span>
              </label>
            </div>
          </div>
        </GumShell>
      </AppWindow>
      <Keys t={t} at={5000} label="⌘ V" x={870} y={300} />
      <div style={{ position: "absolute", left: 60, top: 450, width: 400, padding: "12px 16px", borderRadius: 12, background: "#fdecea", color: RED, fontSize: 14, fontWeight: 600, zIndex: 22, boxShadow: "0 12px 30px rgba(0,0,0,.12)", ...rise(inn(t, 18000), 10) }}>
        Texto orientativo, no es asesoramiento jurídico. El consentimiento expreso para perder el desistimiento en contenido digital (art. 103.m TRLGDCU) debe revisarlo un profesional.
      </div>
      <Spot t={t} at={2800} until={5200} x={52} y={142} w={410} h={128} />
    </div>
  );
}

// ── 16 · Gumroad: contenido, recibo y workflow ────────────
function GumroadContenido({ t }: SceneProps) {
  const tab = t < 11000 ? "Content" : "Receipt";
  const wf = t >= 15500;
  return (
    <div className="axr-vs axr-vs--soft">
      <Kicker t={t} n="PASO 10 · GUMROAD" label="Entrega automática" tool="gumroad" />
      <AppWindow x={40} y={56} w={1200} h={560} url={wf ? "gumroad.com/workflows/new" : `gumroad.com/products/semana-remota/edit/${tab.toLowerCase()}`}>
        <GumShell active={wf ? "Workflows" : "Products"}>
          {!wf ? (
            <>
              <GumTabs on={tab} />
              {tab === "Content" ? (
                <div style={{ padding: "18px 26px", display: "grid", gap: 12, maxWidth: 680 }}>
                  <div style={{ ...gInput, whiteSpace: "normal", lineHeight: 1.45, minHeight: 70 }}>{typed(CONTENIDO_GUMROAD, t, 900, 60)}</div>
                  <div style={{ display: "grid", gap: 8, padding: 14, border: `2px solid ${INK}`, borderRadius: 8, background: "#fff", ...rise(inn(t, 4800), 10) }}>
                    <b style={{ fontSize: 13 }}>Button</b>
                    <label style={gField}>
                      Label
                      <span style={gInput}>Abrir Semana Remota</span>
                    </label>
                    <label style={gField}>
                      URL
                      <span style={gInput}>{typed("https://alexferrer.notion.site/semana-remota", t, 6400, 30) || " "}</span>
                    </label>
                    <span style={{ ...gBtn(false), justifySelf: "start" }}>Abrir Semana Remota</span>
                  </div>
                </div>
              ) : (
                <div style={{ padding: "18px 26px", display: "grid", gap: 12, maxWidth: 680 }}>
                  <label style={gField}>
                    Custom message
                    <span style={{ ...gInput, whiteSpace: "normal", minHeight: 70 }}>{typed("Empieza por la página «Empieza aquí»: en 15 minutos tendrás tu primera semana planificada. ¿Dudas? Responde a este email.", t, 11600, 50)}</span>
                  </label>
                  <label style={gField}>
                    Button text
                    <span style={gInput}>Abrir Semana Remota</span>
                  </label>
                </div>
              )}
            </>
          ) : (
            <div style={{ padding: "20px 28px", display: "grid", gap: 14 }}>
              <b style={{ fontSize: 20 }}>New workflow · Postventa Semana Remota</b>
              <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                {[
                  ["Trigger", "Purchase · Semana Remota (todas las versiones)"],
                  ["Wait", "1 day"],
                  ["Email", "Tus primeros 15 minutos con Semana Remota"],
                ].map(([k, v], i) => (
                  <div key={k} style={{ display: "flex", alignItems: "center", gap: 12, ...rise(inn(t, 15900 + i * 800), 10) }}>
                    <div style={{ padding: "12px 14px", border: `2px solid ${INK}`, borderRadius: 8, background: i === 0 ? PINK : "#fff", boxShadow: `3px 3px 0 ${INK}`, display: "grid", gap: 3, maxWidth: 290 }}>
                      <small style={{ fontWeight: 800, letterSpacing: "0.08em" }}>{k.toUpperCase()}</small>
                      <span style={{ fontSize: 13 }}>{v}</span>
                    </div>
                    {i < 2 && <span style={{ fontSize: 22 }}>→</span>}
                  </div>
                ))}
              </div>
              <div style={{ ...gInput, whiteSpace: "normal", minHeight: 110, lineHeight: 1.45, opacity: inn(t, 18400) }}>
                Gracias por tu compra. Tres pasos: 1) abre «Empieza aquí» y duplica la plantilla; 2) borra la semana de ejemplo; 3) crea tus clientes y planifica el lunes. Si algo no funciona, responde a este email.
              </div>
              <span style={{ ...gBtn(false), justifySelf: "start", opacity: inn(t, 19200) }}>Publish workflow</span>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, opacity: inn(t, 19800) }}>
                {[
                  ["Se activa", "Con cada compra, de cualquier versión"],
                  ["Actualizaciones", "Emails → nuevo email a quienes compraron Semana Remota"],
                  ["Por qué", "Quien la usa el primer día la aprovecha más y escribe menos a soporte"],
                ].map(([k, v]) => (
                  <div key={k} style={{ padding: 12, borderRadius: 8, background: "#fff", border: "1px solid #d6d6cf", fontSize: 12.5, display: "grid", gap: 4 }}>
                    <b>{k}</b>
                    <span style={{ color: "#555" }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </GumShell>
      </AppWindow>
      <Rule t={t} at={5600} until={10800} title="Botón, no PDF" x={880} y={440} w={330}>
        Un PDF con un enlace dentro es un clic más y un archivo que se pierde. El botón lleva directo a «Duplicar».
      </Rule>
      <Turn t={t} at={20500} min={7} />
    </div>
  );
}

// ── 17 · Kit: lista de espera y código ────────────────────
function KitLista({ t }: SceneProps) {
  const gum = t >= 16500 && t < 22000;
  const mail = t >= 22000;
  const settings = inn(t, 11000, 500);
  return (
    <div className="axr-vs axr-vs--soft">
      <Kicker t={t} n="OPTIMIZACIÓN" label="Lista de espera y código de lanzamiento" tool="kit" />
      <AppWindow x={40} y={56} w={1200} h={560} url={gum ? "gumroad.com/checkout/discounts" : mail ? "app.kit.com/campaigns/apertura" : "app.kit.com/forms/semana-remota/edit"}>
        {gum ? (
          <GumShell active="Checkout">
            <div style={{ padding: "18px 26px", display: "grid", gap: 12, maxWidth: 640 }}>
              <div style={{ display: "flex", gap: 16, fontSize: 13, fontWeight: 700 }}>
                {["Discounts", "Form", "Upsells"].map((x) => (
                  <span key={x} style={{ borderBottom: x === "Discounts" ? `3px solid ${PINK}` : undefined, paddingBottom: 4 }}>
                    {x}
                  </span>
                ))}
              </div>
              <b style={{ fontSize: 18 }}>New discount</b>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <label style={gField}>
                  Name
                  <span style={gInput}>Lanzamiento lista</span>
                </label>
                <label style={gField}>
                  Code
                  <span style={gInput}>{typed("LANZAMIENTO", t, 17200, 14)}</span>
                </label>
                <label style={gField}>
                  Products
                  <span style={gInput}>Semana Remota</span>
                </label>
                <label style={gField}>
                  Value
                  <span style={gInput}>{t > 18600 ? "30 %" : " "}</span>
                </label>
                <label style={gField}>
                  Valid from
                  <span style={gInput}>14/12/2026 09:00</span>
                </label>
                <label style={gField}>
                  Valid until
                  <span style={{ ...gInput, background: t > 19600 ? "#fff4dc" : "#fff" }}>{t > 19600 ? "17/12/2026 09:00" : " "}</span>
                </label>
              </div>
              <span style={{ ...gBtn(t > 20800 && t < 21100), justifySelf: "start" }}>Add discount</span>
            </div>
          </GumShell>
        ) : (
          <KitShell active={mail ? "Send" : "Grow"}>
            {mail ? (
              <div style={{ padding: "18px 30px", display: "grid", gridTemplateColumns: "1fr 300px", gap: 20 }}>
                <div style={{ background: "#fff", borderRadius: 10, padding: 20, boxShadow: "0 2px 10px rgba(0,0,0,.06)", fontSize: 13.5, lineHeight: 1.5 }}>
                  <small style={{ color: "#777" }}>Asunto</small>
                  <div style={{ fontWeight: 700, marginBottom: 10 }}>Ya está: tu semana planificada en 15 minutos</div>
                  <p style={{ margin: "0 0 8px" }}>Hoy abro Semana Remota, la plantilla de Notion con la que sé cada lunes qué toca y cada viernes cuánto voy a facturar.</p>
                  <p style={{ margin: "0 0 8px" }}>
                    Con el código <b style={{ background: "#fff4dc" }}>LANZAMIENTO</b> tienes un 30 % hasta el jueves a las 9:00.
                  </p>
                  <span style={{ display: "inline-block", padding: "8px 14px", borderRadius: 6, background: KIT, color: "#fff", fontWeight: 700 }}>Ver Semana Remota</span>
                  <div style={{ marginTop: 16, paddingTop: 12, borderTop: "1px solid #eee", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontSize: 12.5, opacity: inn(t, 23000) }}>
                    {["Remitente: Alex Ferrer, con tu nombre real", "Pie con dirección postal (Kit la pide)", "Enlace de baja automático", "Envío de prueba a tu correo antes"].map((x) => (
                      <span key={x} style={{ padding: "8px 10px", borderRadius: 6, background: "#f5f5f7" }}>
                        <b style={{ color: OK }}>✓</b> {x}
                      </span>
                    ))}
                  </div>
                </div>
                <div style={{ display: "grid", gap: 10, alignContent: "start", fontSize: 13 }}>
                  <div style={{ padding: 12, borderRadius: 10, background: "#fff" }}>
                    <small style={{ color: "#777" }}>Destinatarios</small>
                    <div>
                      <b>Tag: lista-semana-remota</b> · 220 confirmados (ejemplo)
                    </div>
                  </div>
                  <div style={{ padding: 12, borderRadius: 10, background: "#fff" }}>
                    <small style={{ color: "#777" }}>Envío</small>
                    <div>Lunes 14/12 · 09:00</div>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", height: "100%" }}>
                <div style={{ flex: 1, padding: 24, display: "grid", placeItems: "center" }}>
                  <div style={{ width: 460, padding: 28, borderRadius: 14, background: TEAL, color: "#fff", display: "grid", gap: 10, ...rise(inn(t, 6000), 14) }}>
                    <small style={{ color: AMBER, fontWeight: 800, letterSpacing: "0.12em" }}>LISTA DE ESPERA · −30 % EL DÍA DE APERTURA</small>
                    <b style={{ fontSize: 26, lineHeight: 1.15 }}>Semana Remota: tu semana de freelance en 15 minutos</b>
                    <span style={{ fontSize: 13.5, color: CREAM }}>Te aviso el 14 de diciembre. Sin spam: un email de apertura y un recordatorio.</span>
                    <div style={{ display: "flex", gap: 8 }}>
                      <span style={{ flex: 1, padding: "10px 12px", borderRadius: 8, background: "#fff", color: "#888", fontSize: 13 }}>Tu email</span>
                      <span style={{ padding: "10px 14px", borderRadius: 8, background: AMBER, color: INK, fontWeight: 800, fontSize: 13 }}>Avísame</span>
                    </div>
                    <small style={{ fontSize: 11, color: CREAM, opacity: 0.85 }}>Responsable: Alex Ferrer. Finalidad: avisarte del lanzamiento. Puedes darte de baja en cada email. Política de privacidad.</small>
                  </div>
                </div>
                <div style={{ width: 320, background: "#fff", borderLeft: "1px solid #e6e6ea", padding: 18, display: "grid", gap: 12, alignContent: "start", fontSize: 13, opacity: 0.35 + settings * 0.65 }}>
                  <b>Settings · Incentive</b>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 10, borderRadius: 8, background: t > 12400 ? "#e7f6f3" : "#f5f5f7" }}>
                    <span>Send incentive email</span>
                    <Toggle on={t > 12400} />
                  </div>
                  <div style={{ padding: 10, borderRadius: 8, background: "#f5f5f7" }}>
                    <small style={{ color: "#777" }}>Subject</small>
                    <div>Confirma y te aviso el día de apertura</div>
                  </div>
                  <div style={{ padding: 10, borderRadius: 8, background: "#f5f5f7" }}>
                    <small style={{ color: "#777" }}>Al confirmar</small>
                    <div>Añadir tag: lista-semana-remota</div>
                  </div>
                  <small style={{ color: "#555" }}>Solo quien confirma entra en la lista: doble opt-in.</small>
                </div>
              </div>
            )}
          </KitShell>
        )}
      </AppWindow>
      <Rule t={t} at={12800} until={16300} title="RGPD" x={60} y={440} w={360}>
        Doble confirmación, quién envía y para qué, y baja en cada email. Nada de importar contactos de LinkedIn.
      </Rule>
      <Rule t={t} at={20000} until={22000} title="Urgencia honesta" x={880} y={440} w={330}>
        El código caduca de verdad a las 72 h. Si lo alargas, la próxima vez nadie te creerá.
      </Rule>
    </div>
  );
}

// ── 18 · Lanzamiento: escenarios ──────────────────────────
function Lanzamiento({ t }: SceneProps) {
  const dash = t >= 17000;
  const base = (v: string, at: number): Cell => ({ v: t > at ? v : "", calc: true, hl: t > at });
  const rows: Cell[][] = [
    ["Paso del embudo", "Pesimista", "Base", "Optimista", "Activo"].map((v) => ({ v, b: true })) as Cell[],
    ["Suscriptores en la lista", { v: "120", in: true }, { v: "220", in: true, hl: t > 5200 && t < 11400 }, { v: "350", in: true }, { v: "220", calc: true }],
    ["Apertura del email", { v: "40,0%", in: true }, { v: "50,0%", in: true, hl: t > 6400 && t < 11400 }, { v: "60,0%", in: true }, { v: "50,0%", calc: true }],
    ["Clic al producto", { v: "20,0%", in: true }, { v: "28,0%", in: true, hl: t > 7600 && t < 11400 }, { v: "35,0%", in: true }, { v: "28,0%", calc: true }],
    ["Conversión (lista)", { v: "12,0%", in: true }, { v: "18,0%", in: true, hl: t > 8800 && t < 11400 }, { v: "25,0%", in: true }, { v: "18,0%", calc: true }],
    ["Visitas desde redes", { v: "300", in: true }, { v: "600", in: true }, { v: "1200", in: true }, { v: "600", calc: true }],
    ["Conversión (frío)", { v: "1,0%", in: true }, { v: "2,0%", in: true }, { v: "3,0%", in: true }, { v: "2,0%", calc: true }],
    ["Ventas desde la lista", { v: "1", calc: true }, base("6", 11800), { v: "18", calc: true }, { v: "6", calc: true }],
    [{ v: "Ventas totales", b: true }, { v: "4", tot: true }, { v: t > 13200 ? "18" : "", tot: true, hl: t > 13200 }, { v: "54", tot: true }, { v: "18", tot: true }],
    ["Ingreso bruto", { v: "86,84 €", calc: true }, { v: "390,78 €", calc: true }, { v: "1.172,34 €", calc: true }, { v: "390,78 €", calc: true }],
    ["Comisiones (Gumroad)", { v: "13,95 €", calc: true }, { v: "62,79 €", calc: true }, { v: "188,38 €", calc: true }, { v: "62,79 €", calc: true }],
    ["Reembolsos", { v: "2,61 €", calc: true }, { v: "11,72 €", calc: true }, { v: "35,17 €", calc: true }, { v: "11,72 €", calc: true }],
    ["Cuotas del mes", { v: "0,00 €", calc: true }, { v: "0,00 €", calc: true }, { v: "0,00 €", calc: true }, { v: "0,00 €", calc: true }],
    [{ v: "Ingreso neto", b: true }, { v: "70,28 €", tot: true }, { v: "316,26 €", tot: true, hl: t > 14800 }, { v: "948,79 €", tot: true }, { v: "316,26 €", tot: true }],
    ["Horas recuperadas (40 €/h)", { v: "1,8", calc: true }, { v: "7,9", calc: true }, { v: "23,7", calc: true }, { v: "7,9", calc: true }],
  ];
  const sel = t < 11800 ? "C5" : t < 13200 ? "C11" : "C12";
  const fx = t < 11800 ? "220" : t < 13200 ? "=ROUND(C5*C6*C7*C8,0)" : "=C11+ROUND(C9*C10,0)";
  const bars = [
    ["Pesimista", 70.28],
    ["Base", 316.26],
    ["Optimista", 948.79],
  ] as const;
  return (
    <div className="axr-vs axr-vs--soft">
      <Kicker t={t} n="DESCARGABLE" label="precio-y-lanzamiento.xlsx · Lanzamiento" tool="excel" />
      <AppWindow x={40} y={56} w={dash ? 760 : 1200} h={560} url="Excel · precio-y-lanzamiento.xlsx">
        <Sheet title="precio-y-lanzamiento.xlsx" tab="Lanzamiento" cols={["A", "B", "C", "D", "E"]} colW={dash ? [230, 110, 110, 120, 110] : [300, 160, 160, 170, 160]} rows={rows} r0={4} sel={sel} fx={fx} />
      </AppWindow>
      {dash && (
        <div style={{ position: "absolute", left: 820, top: 56, width: 420, height: 440, borderRadius: 14, background: "#fff", boxShadow: "0 20px 60px rgba(41,29,112,.2)", padding: 20, ...rise(inn(t, 17000), 16) }}>
          <b style={{ fontSize: 15 }}>Dashboard · Ingreso neto por escenario</b>
          <div style={{ display: "flex", gap: 26, alignItems: "flex-end", height: 270, marginTop: 20, borderBottom: "1px solid #ddd", padding: "0 20px" }}>
            {bars.map(([n, v], i) => {
              const g = ease.out(prog(t, 17400 + i * 300, 18600 + i * 300));
              return (
                <div key={n} style={{ flex: 1, display: "grid", justifyItems: "center", gap: 6 }}>
                  <b style={{ fontSize: 13 }}>{Math.round(v * g)} €</b>
                  <div style={{ width: "80%", height: (v / 948.79) * 210 * g, background: i === 1 ? XL : "#9fc9b0", borderRadius: "4px 4px 0 0" }} />
                  <span style={{ fontSize: 12.5 }}>{n}</span>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 14, fontSize: 13, display: "flex", justifyContent: "space-between" }}>
            <span>¿Recuperas las 30 h?</span>
            <b style={{ color: RED }}>Todavía no</b>
          </div>
        </div>
      )}
      <Rule t={t} at={18600} title="Lectura honesta" x={830} y={514} w={400}>
        El primer lanzamiento valida; el dinero llega con el tráfico constante, la versión gratis y las afiliaciones.
      </Rule>
      <Turn t={t} at={21000} min={5} />
    </div>
  );
}

// ── 19 · Errores típicos ──────────────────────────────────
function Errores({ t }: SceneProps) {
  const errs = [
    { at: 4000, n: "01", bad: "Enlaza a bases de fuera", fix: "Todo dentro de la página principal", mock: "Página vacía tras duplicar", how: "Duplica con una segunda cuenta: si falta una base, estaba fuera." },
    { at: 10500, n: "02", bad: "Datos reales en el ejemplo", fix: "Capturas de una copia ficticia", mock: "Nombre, email e importes de un cliente de verdad", how: "Busca @ y € en la plantilla antes de publicar." },
    { at: 15500, n: "03", bad: "Sin «Duplicar como plantilla»", fix: "Publicar → activar el interruptor", mock: "Solo lectura, sin botón", how: "Abre el enlace en ventana privada: debe salir «Duplicar»." },
    { at: 19500, n: "04", bad: "Abrir sin compra de prueba", fix: "Código del 100 % y comprar tú", mock: "Email sin botón de acceso", how: "Compra con PRUEBA100 y sigue el email hasta el final." },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 50 }}>
        Cuatro errores <em>y su arreglo</em>
      </h2>
      {errs.map((e, i) => {
        const o = inn(t, e.at, 600);
        const fixed = inn(t, e.at + 2600, 500);
        return (
          <div key={e.n} style={{ position: "absolute", left: 50 + i * 300, top: 150, width: 280, height: 380, padding: 20, borderRadius: 20, background: "#fff", color: INK, display: "grid", alignContent: "start", gap: 12, boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...rise(o, 20), opacity: 0.15 + o * 0.85 }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: VIOLET }}>{e.n}</span>
            <b style={{ fontSize: 20, letterSpacing: "-0.02em", lineHeight: 1.15 }}>{e.bad}</b>
            <div style={{ height: 120, borderRadius: 12, background: "#f4f3fb", display: "grid", placeItems: "center", padding: 12, textAlign: "center", fontSize: 14, color: "#6c6880", textDecoration: fixed > 0.5 ? "line-through" : undefined }}>{e.mock}</div>
            <div style={{ position: "relative", height: 58 }}>
              <span style={{ position: "absolute", left: 0, top: 0, padding: "6px 12px", borderRadius: 999, background: "#fdecea", color: RED, fontSize: 13, fontWeight: 700, opacity: 1 - fixed }}>Error</span>
              <div style={{ position: "absolute", inset: 0, padding: "10px 12px", borderRadius: 10, background: "#e7f6f3", color: "#0b7a6b", fontSize: 14, fontWeight: 700, ...rise(fixed, 8) }}>✓ {e.fix}</div>
            </div>
            <small style={{ fontSize: 12.5, color: "#6c6880", lineHeight: 1.4, opacity: fixed }}>{e.how}</small>
          </div>
        );
      })}
    </div>
  );
}

// ── 20 · Compra de prueba ─────────────────────────────────
function Prueba({ t }: SceneProps) {
  const mail = t >= 9800;
  const notion = t >= 14500;
  return (
    <div className="axr-vs axr-vs--soft">
      <Kicker t={t} n="RESULTADO" label="La compra de prueba" tool="gumroad" />
      {!mail && (
        <AppWindow x={240} y={56} w={800} h={540} url="alexferrer.gumroad.com/l/semana-remota · ventana privada" dark>
          <div style={{ position: "absolute", inset: 0, background: "#f4f4f0", color: INK, display: "grid", gridTemplateColumns: "1fr 300px" }}>
            <div style={{ padding: 18 }}>
              <Cover kind="portada" w={430} />
              <b style={{ display: "block", fontSize: 20, marginTop: 10 }}>Semana Remota</b>
              {DESCRIPCION_LINEAS.map((l, i) => (
                <p key={l} style={{ margin: "6px 0 0", fontSize: 13, color: i ? "#555" : INK, fontWeight: i ? 400 : 600 }}>
                  {l}
                </p>
              ))}
            </div>
            <div style={{ borderLeft: `2px solid ${INK}`, padding: 18, display: "grid", gap: 10, alignContent: "start", background: "#fff" }}>
              <b>Checkout</b>
              <span style={{ ...gInput, display: "flex", justifyContent: "space-between" }}>
                <span>Semana Remota · Pro</span>
                <b>39 €</b>
              </span>
              <label style={gField}>
                Email
                <span style={gInput}>alex+prueba@ejemplo.com</span>
              </label>
              <label style={gField}>
                Discount code
                <span style={gInput}>{typed("PRUEBA100", t, 4600, 12)}</span>
              </label>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span>Total</span>
                <b style={{ color: t > 6400 ? OK : INK }}>{t > 6400 ? "0 €" : "39 €"}</b>
              </div>
              <span style={{ ...gBtn(t > 8200 && t < 8500), textAlign: "center" }}>Get</span>
            </div>
          </div>
        </AppWindow>
      )}
      {mail && !notion && (
        <AppWindow x={240} y={56} w={800} h={540} url="mail · Bandeja de entrada">
          <div style={{ position: "absolute", inset: 0, background: "#fff", padding: 30, display: "grid", gap: 12, alignContent: "start", color: INK, ...rise(inn(t, 9800), 12) }}>
            <small style={{ color: "#666" }}>De: Gumroad · 10:42</small>
            <b style={{ fontSize: 22 }}>Has comprado Semana Remota (Pro)</b>
            <p style={{ margin: 0, fontSize: 14, color: "#444", maxWidth: 600 }}>Empieza por la página «Empieza aquí»: en 15 minutos tendrás tu primera semana planificada. ¿Dudas? Responde a este email.</p>
            <span style={{ ...gBtn(t > 12600 && t < 12900), justifySelf: "start" }}>Abrir Semana Remota</span>
            <small style={{ color: "#888" }}>Recibo · Total 0,00 € · Código PRUEBA100</small>
          </div>
        </AppWindow>
      )}
      {notion && (
        <AppWindow x={240} y={56} w={800} h={540} url="notion.so/prueba/Semana-Remota">
          <NotionShell pages={["Semana Remota", "  Empieza aquí", "  Cómo usarla", "  Clientes", "  Proyectos", "  Tareas", "  Registro de horas", "  Soporte y novedades"]} active="Semana Remota" crumb="Espacio de prueba / Semana Remota">
            <div style={{ fontSize: 28, fontWeight: 700, margin: "8px 0" }}>Semana Remota</div>
            <div style={{ display: "grid", gap: 6, width: 380 }}>
              {["Clientes · 4", "Proyectos · 4", "Tareas · 10", "Registro de horas · 10", "Empieza aquí", "Cómo usarla", "Soporte y novedades"].map((x, i) => (
                <div key={x} style={{ display: "flex", justifyContent: "space-between", padding: "7px 10px", borderRadius: 6, background: "#f7f7f5", opacity: inn(t, 15000 + i * 300) }}>
                  <span>{i < 4 ? "▦" : "▤"} {x}</span>
                  <b style={{ color: OK }}>✓</b>
                </div>
              ))}
            </div>
          </NotionShell>
        </AppWindow>
      )}
      <Toast t={t} at={14800} until={18800} x={480} y={540} tone="ok">
        Duplicado en «Espacio de prueba»
      </Toast>
      <Toast t={t} at={19200} until={24000} x={470} y={540} tone="dark">
        Código PRUEBA100 eliminado
      </Toast>
      <Turn t={t} at={19000} min={3} />
    </div>
  );
}

// ── 21 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items: [Tool, string, string][] = [
    ["notion", "Bases de Notion", "4 CSV + 3 páginas + fórmulas"],
    ["excel", "Hoja de precio", "Plataformas, escenarios y calendario"],
    ["word", "Ficha de producto", "Promesa, venta y reembolsos"],
    ["canva", "Guía visual", "Medidas y bocetos de galería"],
    ["kit", "Emails y prompts", "4 emails, 3 posts y 2 prompts"],
  ];
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 14600, 15400);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" />
      <div style={{ opacity: 1 - end, position: "absolute", inset: 0 }}>
        <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
          Lo que te llevas
        </h2>
        <div style={{ position: "absolute", left: 60, right: 60, top: 170, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14 }}>
          {items.map(([tool, k, v], i) => (
            <div key={k} style={{ padding: 18, borderRadius: 18, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.16)", display: "grid", gap: 8, ...pop(inn(t, 5600 + i * 350, 500)) }}>
              <Glyph tool={tool} size={36} />
              <b style={{ fontSize: 18 }}>{k}</b>
              <small style={{ color: "#d4cffa", fontSize: 13.5, lineHeight: 1.4 }}>{v}</small>
            </div>
          ))}
        </div>
        <div className="axr-vs__next" style={{ top: 420, ...rise(inn(t, 11000, 600), 24) }}>
          <small>Siguiente challenge</small>
          <b>Construye tu landing page en 45 minutos →</b>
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
  promesa: Promesa,
  precio: Precio,
  "notion-importar": NotionImportar,
  "notion-relaciones": NotionRelaciones,
  "notion-vistas": NotionVistas,
  "notion-empieza": NotionEmpieza,
  "notion-publicar": NotionPublicar,
  "canva-portada": CanvaPortada,
  "canva-galeria": CanvaGaleria,
  "gumroad-producto": GumroadProducto,
  "gumroad-descripcion": GumroadDescripcion,
  "gumroad-contenido": GumroadContenido,
  "kit-lista": KitLista,
  lanzamiento: Lanzamiento,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};
