"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, typed, typingDone, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { GMAIL_QUERY, LOG_COLUMNS, WATCH_QUERY } from "@/lib/challenges/videos/automatiza-administracion";

// ══════════════════════════════════════════════════════════
//  Challenge 15 · Automatiza tu administración · versión PRO
//  Las 22 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/automatiza-administracion.ts: los instantes de aquí
//  van atados a esos subtítulos.
//
//  Gmail, Drive, Hojas de cálculo, AI Studio y Make son recreaciones con
//  trazo propio: la distribución, los menús y los campos que el alumno va a
//  buscar, sin logotipos ni capturas. El caso (Lumen y sus proveedores) es
//  ficticio, igual que sus NIF e importes.
// ══════════════════════════════════════════════════════════

const TEAL = "#0f9d8a";
const MAKE = "#7b3fe4";
const CORAL = "#e4462f";
const AMBER = "#f2a516";
const GREEN = "#1e8e3e";
const BLUE = "#1a73e8";
const INK = "#161326";
const MUTED = "#6c6880";
const MONO = "var(--axr-code, ui-monospace, monospace)";

type Tool = "make" | "gmail" | "drive" | "sheets" | "tools" | "clock" | "shield" | "ai" | "json" | "router" | "flow" | "zap" | "node" | "ocr" | "table" | "doc";

// ── Iconos de herramienta (trazo propio, no logotipos) ────
function Glyph({ tool, size = 40 }: { tool: Tool; size?: number }) {
  const s = { width: size, height: size, viewBox: "0 0 40 40", "aria-hidden": true } as const;
  switch (tool) {
    case "make":
      return (
        <svg {...s}>
          <rect width="40" height="40" rx="11" fill={MAKE} />
          <path d="M11 27L20 13L29 27" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity=".6" />
          <circle cx="11" cy="27" r="4" fill="#fff" />
          <circle cx="20" cy="13" r="4" fill="#fff" />
          <circle cx="29" cy="27" r="4" fill="#fff" />
        </svg>
      );
    case "gmail":
      return (
        <svg {...s}>
          <rect x="5" y="9" width="30" height="22" rx="4" fill="#fff" stroke="#e2dfe9" />
          <path d="M7 12l13 10 13-10" fill="none" stroke={CORAL} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "drive":
      return (
        <svg {...s}>
          <path d="M5 12a3 3 0 0 1 3-3h8l3 4h13a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill={AMBER} />
          <rect x="5" y="16" width="30" height="16" rx="3" fill="#ffc94d" />
        </svg>
      );
    case "sheets":
      return (
        <svg {...s}>
          <rect x="8" y="5" width="24" height="30" rx="4" fill={GREEN} />
          <rect x="12" y="13" width="16" height="15" rx="1.5" fill="#fff" />
          <path d="M12 18h16M12 23h16M19 13v15" stroke={GREEN} strokeWidth="1.6" />
        </svg>
      );
    case "tools":
      return (
        <svg {...s}>
          <rect width="40" height="40" rx="11" fill="#5b5670" />
          <path d="M11 14h18M11 20h12M11 26h15" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case "clock":
      return (
        <svg {...s}>
          <circle cx="20" cy="20" r="15" fill="#fff" stroke={MAKE} strokeWidth="3" />
          <path d="M20 11v9l6 4" stroke={MAKE} strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "shield":
      return (
        <svg {...s}>
          <path d="M20 4l13 5v9c0 8-5.6 14.5-13 18-7.4-3.5-13-10-13-18V9z" fill={TEAL} />
          <path d="M14 20l4.5 4.5L27 16" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "ai":
      return (
        <svg {...s}>
          <rect width="40" height="40" rx="11" fill="#2f3fbf" />
          <path d="M20 8l2.6 7.4L30 18l-7.4 2.6L20 28l-2.6-7.4L10 18l7.4-2.6z" fill="#fff" />
          <circle cx="29.5" cy="29.5" r="3" fill="#9fb4ff" />
        </svg>
      );
    case "json":
      return (
        <svg {...s}>
          <rect width="40" height="40" rx="11" fill="#3b3550" />
          <text x="20" y="26" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily="ui-monospace, monospace">
            {"{ }"}
          </text>
        </svg>
      );
    case "router":
      return (
        <svg {...s}>
          <rect width="40" height="40" rx="20" fill="#8bc34a" />
          <path d="M9 20h9M18 20l9-8M18 20l9 8" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "flow":
      return (
        <svg {...s}>
          <rect width="40" height="40" rx="11" fill="#a3a0b5" />
          <path d="M10 13h20M10 20h20M10 27h20" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="4 3" />
        </svg>
      );
    case "zap":
      return (
        <svg {...s}>
          <rect width="40" height="40" rx="11" fill="#ff6a3d" />
          <path d="M22 7L12 22h7l-2 11 11-16h-7z" fill="#fff" />
        </svg>
      );
    case "node":
      return (
        <svg {...s}>
          <rect width="40" height="40" rx="11" fill="#e05a7a" />
          <circle cx="12" cy="20" r="4" fill="#fff" />
          <circle cx="28" cy="13" r="4" fill="#fff" />
          <circle cx="28" cy="27" r="4" fill="#fff" />
          <path d="M16 20l8-6M16 20l8 6" stroke="#fff" strokeWidth="2" />
        </svg>
      );
    case "ocr":
      return (
        <svg {...s}>
          <rect width="40" height="40" rx="11" fill="#14324d" />
          <path d="M10 14V10h4M26 10h4v4M30 26v4h-4M14 30h-4v-4" stroke="#7fd1ff" strokeWidth="2.4" fill="none" />
          <path d="M14 17h12M14 21h12M14 25h8" stroke="#fff" strokeWidth="2" />
        </svg>
      );
    case "table":
      return (
        <svg {...s}>
          <rect width="40" height="40" rx="11" fill="#ffb400" />
          <path d="M9 13h22v16H9zM9 19h22M17 13v16" stroke="#fff" strokeWidth="2.2" fill="none" />
        </svg>
      );
    case "doc":
      return (
        <svg {...s}>
          <rect width="40" height="40" rx="11" fill="#111" />
          <path d="M12 10h12l5 5v15H12z" fill="#fff" />
          <path d="M15 18h10M15 22h10M15 26h6" stroke="#111" strokeWidth="1.8" />
        </svg>
      );
  }
}

/** Icono de archivo con su extensión (xlsx, pdf…). */
function FileIcon({ ext, size = 40 }: { ext: string; size?: number }) {
  const c = ext === "xlsx" ? GREEN : ext === "pdf" ? CORAL : ext === "zip" ? "#8a6d3b" : ext === "docx" ? "#2b5fd9" : "#5b5670";
  return (
    <span style={{ width: size * 0.82, height: size, borderRadius: 6, background: c, color: "#fff", fontSize: size * 0.24, fontWeight: 800, display: "grid", placeItems: "end center", paddingBottom: size * 0.12, flex: "none", boxShadow: "inset -8px 8px 0 -4px rgba(255,255,255,.25)" }}>
      {ext.toUpperCase()}
    </span>
  );
}

// ── El caso: las facturas de «Lumen» (ficticias) ───────────
type Inv = { from: string; alias: string; nif: string; num: string; date: string; base: number; tipo: number; cuota: number; ret: number; total: number; isp?: boolean; route: "Lista" | "REVISAR"; why?: string };

const TESTS: Inv[] = [
  { from: "Papelería Ondas, S.L.", alias: "papeleria-ondas", nif: "B00000033", num: "PO-5602", date: "2026-12-02", base: 52, tipo: 21, cuota: 10.92, ret: 0, total: 62.92, route: "Lista" },
  { from: "Marina Costa Ruiz", alias: "marina-costa", nif: "00000000T", num: "2026-041", date: "2026-12-02", base: 400, tipo: 21, cuota: 84, ret: 60, total: 424, route: "Lista" },
  { from: "Tilo Software Ltd", alias: "tilo-software", nif: "IE0000000AA", num: "INV-4730", date: "2026-12-02", base: 120, tipo: 0, cuota: 0, ret: 0, total: 120, isp: true, route: "Lista" },
  { from: "Vía Rápida Viajes, S.L.", alias: "via-rapida-viajes", nif: "B00000058", num: "VR-78040", date: "2026-12-02", base: 100, tipo: 0, cuota: 12.2, ret: 0, total: 112.2, route: "REVISAR", why: "2 tipos de IVA" },
  { from: "Coral Coworking, S.L.", alias: "coral-coworking", nif: "B00000025", num: "PF-2027-001", date: "2026-12-02", base: 150, tipo: 21, cuota: 31.5, ret: 0, total: 181.5, route: "REVISAR", why: "es una proforma" },
];

/** 2280 → «2.280,00 €» (es-ES no agrupa los miles de 4 cifras). */
const eur = (n: number) => {
  const [i, d] = n.toFixed(2).split(".");
  return `${i.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${d} €`;
};
const fileName = (i: Inv) => `${i.date}_${i.alias}_${i.num}_${i.total.toFixed(2)}EUR.pdf`;

type Mail = { from: string; subject: string; day: string; inv: boolean };
const INBOX: Mail[] = [
  { from: "Nerea Soler", subject: "Notas de la reunión con Delta", day: "2 dic", inv: false },
  { from: "Tilo Software Ltd", subject: "Your invoice INV-4729", day: "2 dic", inv: true },
  { from: "Boletín Remoto", subject: "Cinco ideas para tu semana", day: "2 dic", inv: false },
  { from: "Nubaria Hosting", subject: "Factura NB-2026-2511", day: "2 dic", inv: true },
  { from: "Cliente Delta", subject: "Re: propuesta de enero", day: "1 dic", inv: false },
  { from: "Coral Coworking", subject: "Tu factura de diciembre (CC-1176)", day: "1 dic", inv: true },
  { from: "Red profesional", subject: "Tienes 3 invitaciones", day: "30 nov", inv: false },
];

// ── Piezas comunes ────────────────────────────────────────
function Chip({ label, tone = TEAL, style }: { label: string; tone?: string; style?: CSSProperties }) {
  return (
    <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 6, background: `${tone}1f`, color: tone, fontSize: 11, fontWeight: 700, whiteSpace: "nowrap", ...style }}>
      {label}
    </span>
  );
}

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

function Example({ x, y, t, at = 0 }: { x: number; y: number; t: number; at?: number }) {
  return (
    <span style={{ position: "absolute", left: x, top: y, padding: "4px 10px", borderRadius: 999, background: "#fff4dc", color: "#8a5a00", fontSize: 12, fontWeight: 800, letterSpacing: ".04em", zIndex: 20, ...pop(inn(t, at, 400)) }}>
      EJEMPLO FICTICIO
    </span>
  );
}

function H({ t, children, at = 0 }: { t: number; children: ReactNode; at?: number }) {
  return (
    <h2 className="axr-vs__h" style={rise(inn(t, at))}>
      {children}
    </h2>
  );
}

// ── Gmail ─────────────────────────────────────────────────
function GmailShell({ children, side = "Recibidos", counts }: { children: ReactNode; side?: string; counts?: Record<string, number> }) {
  const items = ["Recibidos", "Destacados", "Enviados", "Borradores"];
  const labels = ["facturas", "procesada"];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f6f8fc", fontSize: 13, color: "#202124" }}>
      <aside style={{ width: 180, padding: "14px 10px", display: "grid", alignContent: "start", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 8px 12px" }}>
          <Glyph tool="gmail" size={26} />
          <b style={{ fontSize: 17, fontWeight: 500 }}>Correo</b>
        </div>
        <span style={{ justifySelf: "start", padding: "10px 16px", borderRadius: 14, background: "#c2e7ff", fontWeight: 600, marginBottom: 8 }}>Redactar</span>
        {items.map((x) => (
          <span key={x} style={{ padding: "6px 12px", borderRadius: 999, background: side === x ? "#d3e3fd" : undefined, fontWeight: side === x ? 700 : 400 }}>
            {x}
          </span>
        ))}
        <small style={{ margin: "12px 12px 2px", color: "#5f6368" }}>Etiquetas</small>
        {labels.map((x) => (
          <span key={x} style={{ display: "flex", justifyContent: "space-between", padding: "6px 12px", borderRadius: 999, background: side === x ? "#d3e3fd" : undefined, fontWeight: side === x ? 700 : 400 }}>
            <span>
              <i style={{ display: "inline-block", width: 9, height: 9, borderRadius: 2, marginRight: 8, background: x === "facturas" ? TEAL : MAKE }} />
              {x}
            </span>
            {counts?.[x] ? <b>{counts[x]}</b> : null}
          </span>
        ))}
      </aside>
      <div style={{ flex: 1, margin: "10px 12px 12px 0", borderRadius: 16, background: "#fff", overflow: "hidden", position: "relative" }}>
        <div style={{ margin: "10px 14px", padding: "10px 16px", borderRadius: 999, background: "#eef2f9", color: "#5f6368" }}>Buscar en el correo</div>
        {children}
      </div>
    </div>
  );
}

function MailRow({ m, chips, hl, dim, style }: { m: Mail; chips?: ReactNode; hl?: boolean; dim?: boolean; style?: CSSProperties }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 18px", borderTop: "1px solid #f1f3f4", background: hl ? "#fff4dc" : undefined, boxShadow: hl ? "inset 3px 0 0 #ffb547" : undefined, opacity: dim ? 0.4 : 1, ...style }}>
      <b style={{ width: 150, flex: "none", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.from}</b>
      <span style={{ display: "flex", gap: 6, flex: "none" }}>{chips}</span>
      <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: "#3c4043" }}>{m.subject}</span>
      {m.inv && <span style={{ padding: "2px 8px", borderRadius: 6, border: "1px solid #dadce0", fontSize: 11, color: CORAL, fontWeight: 700 }}>PDF</span>}
      <small style={{ color: "#5f6368", width: 46, textAlign: "right" }}>{m.day}</small>
    </div>
  );
}

// ── Google Drive ──────────────────────────────────────────
type DriveItem = { name: string; kind: "folder" | "sheet" | "pdf" | "xlsx"; at: number; hl?: boolean; meta?: string };

function DriveShell({ path, items, t, empty }: { path: string[]; items: DriveItem[]; t: number; empty?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f8fafd", fontSize: 13, color: "#202124" }}>
      <aside style={{ width: 160, padding: "14px 12px", display: "grid", alignContent: "start", gap: 6 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, paddingBottom: 10 }}>
          <Glyph tool="drive" size={26} />
          <b style={{ fontSize: 17, fontWeight: 500 }}>Drive</b>
        </div>
        <span style={{ justifySelf: "start", padding: "10px 16px", borderRadius: 14, background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,.2)", fontWeight: 600 }}>＋ Nuevo</span>
        {["Mi unidad", "Compartido conmigo", "Recientes", "Papelera"].map((x, i) => (
          <span key={x} style={{ padding: "6px 10px", borderRadius: 999, background: i === 0 ? "#c2e7ff" : undefined }}>
            {x}
          </span>
        ))}
      </aside>
      <div style={{ flex: 1, margin: "10px 12px 12px 0", borderRadius: 16, background: "#fff", padding: "14px 20px", overflow: "hidden" }}>
        <div style={{ fontSize: 17, display: "flex", gap: 8, alignItems: "center", whiteSpace: "nowrap" }}>
          {path.map((p, i) => (
            <span key={p + i} style={{ color: i === path.length - 1 ? "#202124" : "#5f6368" }}>
              {p}
              {i < path.length - 1 ? "  ›" : ""}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", padding: "12px 6px 8px", color: "#5f6368", fontSize: 12, borderBottom: "1px solid #e3e3e3" }}>
          <span style={{ flex: 1 }}>Nombre</span>
          <span style={{ width: 100 }}>Propietario</span>
          <span style={{ width: 90 }}>Modificado</span>
        </div>
        {items.every((it) => t < it.at) && empty ? <p style={{ color: "#80868b", padding: "30px 6px" }}>{empty}</p> : null}
        {items.map((it) => {
          const p = inn(t, it.at, 450);
          if (p <= 0) return null;
          return (
            <div key={it.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 6px", borderBottom: "1px solid #f1f3f4", background: it.hl ? "#e8f0fe" : undefined, ...rise(p, 10) }}>
              {it.kind === "folder" ? <Glyph tool="drive" size={20} /> : it.kind === "sheet" ? <Glyph tool="sheets" size={20} /> : <FileIcon ext={it.kind} size={22} />}
              <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontFamily: it.kind === "pdf" ? MONO : undefined, fontSize: it.kind === "pdf" ? 12 : 13 }}>{it.name}</span>
              <span style={{ width: 100, color: "#5f6368" }}>{it.meta ?? "yo"}</span>
              <span style={{ width: 90, color: "#5f6368" }}>hoy</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Hoja de cálculo genérica ──────────────────────────────
type Col = { h: string; w: number; tone?: "make" | "human" | "calc" };

function SheetShell({ title, cols, rows, t, rowAt = [], tabs, tab, formula, hlCol, fs = 11.5 }: { title: string; cols: Col[]; rows: ReactNode[][]; t: number; rowAt?: number[]; tabs?: string[]; tab?: string; formula?: string; hlCol?: number; fs?: number }) {
  const toneBg = (c?: Col["tone"]) => (c === "make" ? "#e8f0fe" : c === "human" ? "#fff4cc" : c === "calc" ? "#f1f3f4" : "#f1f8f3");
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", fontSize: fs, color: "#202124", display: "flex", flexDirection: "column" }}>
      <div style={{ flex: "none", display: "flex", alignItems: "center", gap: 10, height: 38, padding: "0 14px", borderBottom: "1px solid #e0e0e0" }}>
        <Glyph tool="sheets" size={22} />
        <b style={{ fontWeight: 500, fontSize: 15 }}>{title}</b>
        <small style={{ color: "#5f6368" }}>Archivo · Editar · Ver · Insertar · Formato · Datos</small>
      </div>
      {formula !== undefined && (
        <div style={{ flex: "none", display: "flex", alignItems: "center", gap: 10, height: 28, padding: "0 12px", borderBottom: "1px solid #e0e0e0", fontFamily: MONO, fontSize: 12, overflow: "hidden" }}>
          <i style={{ fontStyle: "italic", color: "#5f6368", fontFamily: "serif" }}>fx</i>
          <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{formula}</span>
        </div>
      )}
      <div style={{ flex: 1, overflow: "hidden" }}>
        <div style={{ display: "flex", background: "#f8f9fa", borderBottom: "1px solid #e0e0e0", color: "#5f6368" }}>
          <span style={{ width: 30, flex: "none" }} />
          {cols.map((c, i) => (
            <span key={i} style={{ width: c.w, flex: "none", textAlign: "center", borderLeft: "1px solid #e0e0e0", padding: "2px 0", background: hlCol === i ? "#d3e3fd" : undefined }}>
              {String.fromCharCode(65 + i)}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", borderBottom: "1px solid #ececec" }}>
          <span style={{ width: 30, flex: "none", textAlign: "center", color: "#5f6368", background: "#f8f9fa", padding: "6px 0" }}>1</span>
          {cols.map((c, i) => (
            <span key={i} style={{ width: c.w, flex: "none", padding: "6px 6px", borderLeft: "1px solid #ececec", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontWeight: 700, background: toneBg(c.tone) }}>
              {c.h}
            </span>
          ))}
        </div>
        {rows.map((r, ri) => {
          const p = inn(t, rowAt[ri] ?? 0, 450);
          if (p <= 0) return null;
          return (
            <div key={ri} style={{ display: "flex", borderBottom: "1px solid #ececec", background: p < 1 ? "#e6f4ea" : undefined, opacity: p }}>
              <span style={{ width: 30, flex: "none", textAlign: "center", color: "#5f6368", background: "#f8f9fa", padding: "6px 0" }}>{ri + 2}</span>
              {cols.map((c, i) => (
                <span key={i} style={{ width: c.w, flex: "none", padding: "6px 6px", borderLeft: "1px solid #ececec", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", background: hlCol === i ? "#fff4dc" : undefined }}>
                  {r[i]}
                </span>
              ))}
            </div>
          );
        })}
      </div>
      {tabs && (
        <div style={{ flex: "none", display: "flex", gap: 2, height: 32, alignItems: "end", padding: "0 10px", background: "#f8f9fa", borderTop: "1px solid #e0e0e0", fontSize: 11.5, overflow: "hidden" }}>
          {tabs.map((x) => (
            <span key={x} style={{ padding: "6px 12px", borderRadius: "6px 6px 0 0", background: x === tab ? "#fff" : undefined, color: x === tab ? GREEN : "#5f6368", fontWeight: x === tab ? 700 : 400, borderBottom: x === tab ? `3px solid ${GREEN}` : undefined, whiteSpace: "nowrap" }}>
              {x}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

const TABS = ["Instrucciones", "Dashboard", "Supuestos", "Registro", "Control", "Resumen trimestral", "Por categoría", "Ahorro y escenarios"];

function State({ s }: { s: "Lista" | "REVISAR" }) {
  return <Chip label={s} tone={s === "Lista" ? TEAL : CORAL} />;
}

// ── Make ──────────────────────────────────────────────────
type Mod = { key: string; tool: Tool; title: string; sub: string; x: number; y: number; color: string };
const Y0 = 200;
const M: Record<string, Mod> = {
  watch: { key: "watch", tool: "gmail", title: "Gmail", sub: "Watch emails", x: 90, y: Y0, color: CORAL },
  list: { key: "list", tool: "gmail", title: "Gmail", sub: "List email attachments", x: 220, y: Y0, color: CORAL },
  iter: { key: "iter", tool: "flow", title: "Flow Control", sub: "Iterator", x: 350, y: Y0, color: "#a3a0b5" },
  ai: { key: "ai", tool: "ai", title: "Google Gemini AI", sub: "Make an API call", x: 480, y: Y0, color: "#2f3fbf" },
  parse: { key: "parse", tool: "json", title: "JSON", sub: "Parse JSON", x: 610, y: Y0, color: "#3b3550" },
  router: { key: "router", tool: "router", title: "Router", sub: "2 rutas", x: 720, y: Y0, color: "#8bc34a" },
  driveA: { key: "driveA", tool: "drive", title: "Google Drive", sub: "Upload a file", x: 830, y: 110, color: AMBER },
  sheetA: { key: "sheetA", tool: "sheets", title: "Google Sheets", sub: "Add a row", x: 940, y: 110, color: GREEN },
  labelA: { key: "labelA", tool: "gmail", title: "Gmail", sub: "Update labels", x: 1050, y: 110, color: CORAL },
  driveB: { key: "driveB", tool: "drive", title: "Drive · _Revisar", sub: "Upload a file", x: 830, y: 300, color: AMBER },
  sheetB: { key: "sheetB", tool: "sheets", title: "Sheets", sub: "Add a row", x: 940, y: 300, color: GREEN },
  labelB: { key: "labelB", tool: "gmail", title: "Gmail", sub: "Update labels", x: 1050, y: 300, color: CORAL },
};
const at = (m: Mod, x: number, y = m.y): Mod => ({ ...m, x, y });

function MakeShell({ name, children, panel, running, ops }: { name: string; children: ReactNode; panel?: ReactNode; running?: boolean; ops?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#f4f2f9", fontSize: 13, color: INK }}>
      <div style={{ flex: "none", display: "flex", alignItems: "center", gap: 14, height: 44, padding: "0 16px", background: "#fff", borderBottom: "1px solid #e6e3ef" }}>
        <Glyph tool="make" size={24} />
        <span style={{ color: "#8a8597" }}>Scenarios ›</span>
        <b>{name}</b>
        {ops && <Chip label={ops} tone={MAKE} />}
        <span style={{ marginLeft: "auto", color: "#8a8597" }}>History</span>
        <span style={{ padding: "6px 12px", borderRadius: 8, border: "1px solid #e6e3ef" }}>Save</span>
      </div>
      <div style={{ position: "relative", flex: 1, display: "flex" }}>
        <div style={{ position: "relative", flex: 1, backgroundImage: "radial-gradient(#dcd7ea 1px, transparent 1px)", backgroundSize: "18px 18px" }}>
          {children}
          <div style={{ position: "absolute", left: 18, bottom: 14, display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ padding: "10px 18px", borderRadius: 999, background: running ? TEAL : MAKE, color: "#fff", fontWeight: 800, boxShadow: "0 8px 20px rgba(123,63,228,.35)" }}>{running ? "Running…" : "▶ Run once"}</span>
            <span style={{ padding: "8px 12px", borderRadius: 999, background: "#fff", border: "1px solid #e6e3ef", color: "#5b5670" }}>◷ Schedule</span>
          </div>
        </div>
        {panel}
      </div>
    </div>
  );
}

function ModuleNode({ m, t, from = -1, state, count, pulse, small }: { m: Mod; t: number; from?: number; state?: "ok" | "stop"; count?: number; pulse?: boolean; small?: boolean }) {
  const p = from < 0 ? 1 : inn(t, from, 500);
  if (p <= 0) return null;
  const ring = state === "ok" ? TEAL : state === "stop" ? CORAL : m.color;
  const d = small ? 58 : 72;
  return (
    <div style={{ position: "absolute", left: m.x - 50, top: m.y - d / 2, width: 100, display: "grid", justifyItems: "center", gap: 4, ...pop(p) }}>
      <div style={{ position: "relative", width: d, height: d, borderRadius: "50%", background: "#fff", display: "grid", placeItems: "center", boxShadow: `0 0 0 ${pulse ? 6 + Math.sin(t / 160) * 2 : 3}px ${ring}${pulse ? "55" : "33"}, 0 10px 22px rgba(41,29,112,.16)`, border: `3px solid ${ring}` }}>
        <Glyph tool={m.tool} size={small ? 30 : 38} />
        {count !== undefined && (
          <span style={{ position: "absolute", right: -8, top: -8, minWidth: 24, height: 24, borderRadius: 12, padding: "0 6px", display: "grid", placeItems: "center", background: state === "stop" ? CORAL : TEAL, color: "#fff", fontWeight: 800, fontSize: 12 }}>{count}</span>
        )}
      </div>
      <b style={{ fontSize: 11.5, whiteSpace: "nowrap" }}>{m.title}</b>
      <small style={{ fontSize: 10.5, color: "#6c6880", textAlign: "center", lineHeight: 1.15 }}>{m.sub}</small>
    </div>
  );
}

/** Una conexión entre dos módulos (curva si cambian de altura). */
function Link({ a, b, t, from = -1, filter, flow, label }: { a: Mod; b: Mod; t: number; from?: number; filter?: boolean; flow?: boolean; label?: string }) {
  const p = from < 0 ? 1 : inn(t, from, 500);
  if (p <= 0) return null;
  const x1 = a.x + 38;
  const x2 = b.x - 38;
  const xe = x1 + (x2 - x1) * p;
  const ye = a.y + (b.y - a.y) * p;
  const d = `M${x1} ${a.y} C ${x1 + 30} ${a.y}, ${xe - 30} ${ye}, ${xe} ${ye}`;
  const mx = (x1 + x2) / 2;
  const my = (a.y + b.y) / 2;
  return (
    <>
      <svg width="1200" height="560" style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none", overflow: "visible" }} aria-hidden>
        <path d={d} stroke="#b9b0d6" strokeWidth="4" fill="none" strokeDasharray="7 6" strokeDashoffset={flow ? -t / 25 : 0} />
      </svg>
      {filter && p > 0.6 && (
        <span style={{ position: "absolute", left: mx - 13, top: my - 13, width: 26, height: 26, borderRadius: "50%", background: "#fff", border: `2px solid ${MAKE}`, display: "grid", placeItems: "center", ...pop(prog(p, 0.6, 1)) }}>
          <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden>
            <path d="M1 2h12L8.5 7.5V12L5.5 10.5V7.5z" fill={MAKE} />
          </svg>
        </span>
      )}
      {label && p > 0.8 && <span style={{ position: "absolute", left: mx - 40, top: my + (b.y < a.y ? -34 : 16), width: 80, textAlign: "center", fontSize: 10.5, fontWeight: 800, color: MAKE }}>{label}</span>}
    </>
  );
}

function Panel({ title, tool, color, children, p, w = 420 }: { title: string; tool: Tool; color: string; children: ReactNode; p: number; w?: number }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", right: 14, top: 12, width: w, padding: "14px 16px 16px", borderRadius: 14, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.22)", display: "grid", gap: 10, zIndex: 5, opacity: p, transform: `translateX(${(1 - p) * 30}px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, paddingBottom: 8, borderBottom: `3px solid ${color}` }}>
        <Glyph tool={tool} size={24} />
        <b style={{ fontSize: 15 }}>{title}</b>
      </div>
      {children}
    </div>
  );
}

function Field({ label, children, hl, mono = true }: { label: string; children: ReactNode; hl?: boolean; mono?: boolean }) {
  return (
    <label style={{ display: "grid", gap: 4, fontSize: 11.5, fontWeight: 600, color: "#55516a" }}>
      {label}
      <span style={{ minHeight: 30, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 4, padding: "5px 9px", borderRadius: 8, border: `1px solid ${hl ? MAKE : "#d8d5e6"}`, boxShadow: hl ? `0 0 0 3px ${MAKE}22` : undefined, fontSize: 12, fontWeight: 400, color: INK, fontFamily: mono ? MONO : undefined, lineHeight: 1.35, wordBreak: "break-all" }}>
        {children}
      </span>
    </label>
  );
}

/** Un dato «mapeado» de otro módulo, como las pastillas de colores de Make. */
function Pill({ n, label, color, p = 1 }: { n?: number; label: string; color: string; p?: number }) {
  if (p <= 0) return null;
  return (
    <span style={{ display: "inline-flex", gap: 4, padding: "1px 7px", borderRadius: 999, background: color, color: "#fff", fontSize: 10.5, fontWeight: 700, fontFamily: "var(--axr-sans, Inter, sans-serif)", wordBreak: "normal", whiteSpace: "nowrap", ...pop(p) }}>
      {n !== undefined && <i style={{ fontStyle: "normal", opacity: 0.75 }}>{n}.</i>}
      {label}
    </span>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span style={{ width: 34, height: 20, borderRadius: 10, background: on ? TEAL : "#cfcbe0", position: "relative", flex: "none" }}>
      <i style={{ position: "absolute", top: 2, left: on ? 16 : 2, width: 16, height: 16, borderRadius: "50%", background: "#fff", transition: "left .2s" }} />
    </span>
  );
}

/** Bloque de JSON que aparece línea a línea. */
function Json({ lines, t, from, every = 110, fs = 12, hl = [] }: { lines: string[]; t: number; from: number; every?: number; fs?: number; hl?: number[] }) {
  return (
    <pre style={{ margin: 0, padding: "10px 12px", borderRadius: 10, background: "#14121f", color: "#d8d4ff", fontFamily: MONO, fontSize: fs, lineHeight: 1.5, overflow: "hidden" }}>
      {lines.map((l, i) => {
        const p = inn(t, from + i * every, 220);
        if (p <= 0) return null;
        return (
          <div key={i} style={{ opacity: p, background: hl.includes(i) ? "rgba(63,214,192,.18)" : undefined, whiteSpace: "pre" }}>
            {l || " "}
          </div>
        );
      })}
    </pre>
  );
}

const JSON_RET = [
  "{",
  '  "es_factura": true,',
  '  "tipo_documento": "factura",',
  '  "proveedor_nombre": "Marina Costa Ruiz",',
  '  "proveedor_nif": "00000000T",',
  '  "numero_factura": "2026-041",',
  '  "fecha_factura": "2026-12-02",',
  '  "categoria": "Diseño y freelance",',
  '  "base_imponible": 400.00,',
  '  "tipo_iva": 21,  "cuota_iva": 84.00,',
  '  "retencion_porcentaje": 15,',
  '  "retencion_importe": 60.00,',
  '  "total": 424.00,',
  '  "inversion_sujeto_pasivo": false,',
  '  "alias_archivo": "marina-costa",',
  '  "confianza": 0.94,  "avisos": []',
  "}",
];

// ══════════════════════════════════════════════════════════
//  01 · Intro
// ══════════════════════════════════════════════════════════
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Automatiza tu administración con IA: facturas que se leen solas".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#aa-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="aa-ring" x1="0" x2="1">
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
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · PRO · IA
        </span>
        <h1 style={{ fontSize: 50 }}>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 120, 520), 26), marginRight: "0.24em" }}>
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

// ══════════════════════════════════════════════════════════
//  02 · El resultado: de un email a una fila comprobada
// ══════════════════════════════════════════════════════════
function Resultado({ t }: SceneProps) {
  const inv = TESTS[1];
  const fields: [string, string, number][] = [
    ["Proveedor", inv.from, 5000],
    ["NIF", inv.nif, 5600],
    ["Nº factura", inv.num, 6200],
    ["Base", eur(inv.base), 6800],
    ["IVA 21 %", eur(inv.cuota), 7400],
    ["Retención 15 %", "−" + eur(inv.ret), 8000],
    ["Total", eur(inv.total), 8600],
  ];
  const card: CSSProperties = { position: "absolute", borderRadius: 16, background: "#fff", boxShadow: "0 24px 60px rgba(0,0,0,.3)", padding: "16px 18px", color: INK, display: "grid", gap: 8, alignContent: "start" };
  const arrow = (x: number, from: number) => (
    <svg width="60" height="30" style={{ position: "absolute", left: x, top: 230, opacity: inn(t, from, 400) }} aria-hidden>
      <path d="M2 15h48M40 5l12 10-12 10" stroke="#3fd6c0" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ ...card, left: 40, top: 110, width: 250, ...rise(inn(t, 0, 600), 30) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>1 · LLEGA POR EMAIL</small>
        <b style={{ fontSize: 15 }}>{inv.from}</b>
        <span style={{ fontSize: 13, color: "#3c4043" }}>Factura 2026-041 · diseño de plantillas</span>
        <span style={{ display: "flex", alignItems: "center", gap: 8, padding: 8, borderRadius: 8, border: "1px solid #eee" }}>
          <FileIcon ext="pdf" size={30} />
          <small style={{ fontFamily: MONO, fontSize: 11.5 }}>factura-2026-041.pdf</small>
        </span>
        <Chip label="facturas" style={{ justifySelf: "start", ...pop(inn(t, 2200, 400)) }} />
      </div>
      {arrow(300, 3800)}
      <div style={{ ...card, left: 370, top: 70, width: 300, ...rise(inn(t, 4200, 600), 30) }}>
        <small style={{ color: MUTED, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
          <Glyph tool="ai" size={18} /> 2 · LA IA LA LEE
        </small>
        {fields.map(([k, v, a]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: 13, borderBottom: "1px dashed #eee", paddingBottom: 4, ...rise(inn(t, a, 300), 6) }}>
            <span style={{ color: MUTED }}>{k}</span>
            <b style={{ fontFamily: MONO, fontSize: 12.5 }}>{v}</b>
          </div>
        ))}
        <small style={{ color: TEAL, fontWeight: 700, opacity: inn(t, 9200, 300) }}>Confianza 94 % · base + IVA − retención = total ✓</small>
      </div>
      {arrow(680, 9800)}
      <div style={{ ...card, left: 750, top: 70, width: 490, ...rise(inn(t, 10000, 600), 30) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>3 · SE ARCHIVA</small>
        <span style={{ fontSize: 13, color: "#5f6368" }}>
          Administración › Facturas recibidas 2026 › <b style={{ color: INK }}>2026-T4</b>
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 8, background: "#e8f0fe", minHeight: 40 }}>
          <FileIcon ext="pdf" size={24} />
          <small style={{ fontFamily: MONO, fontSize: 11.5 }}>{typed(fileName(inv), t, 11000, 28)}</small>
        </span>
      </div>
      <div style={{ ...card, left: 750, top: 250, width: 490, ...rise(inn(t, 15500, 600), 30) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>4 · SE REGISTRA Y SE COMPRUEBA</small>
        {[
          { d: "2026-12-02", p: "Papelería Ondas", tot: "62,92 €", s: "Lista" as const, a: 16200 },
          { d: "2026-12-02", p: "Marina Costa Ruiz", tot: "424,00 €", s: "Lista" as const, a: 16800 },
          { d: "2026-12-02", p: "Vía Rápida Viajes", tot: "112,20 €", s: "REVISAR" as const, a: 17600 },
        ].map((r) => (
          <div key={r.p} style={{ display: "grid", gridTemplateColumns: "96px 1fr 84px 80px", alignItems: "center", fontSize: 12.5, padding: "6px 8px", borderRadius: 6, background: r.s === "REVISAR" ? "#fdecea" : "#f1f8f3", ...rise(inn(t, r.a, 400), 6) }}>
            <span style={{ fontFamily: MONO, fontSize: 11.5 }}>{r.d}</span>
            <b>{r.p}</b>
            <span style={{ fontFamily: MONO, textAlign: "right" }}>{r.tot}</span>
            <span style={{ textAlign: "right" }}>
              <State s={r.s} />
            </span>
          </div>
        ))}
        <small style={{ color: CORAL, fontWeight: 700, opacity: inn(t, 18400, 300) }}>Dos tipos de IVA: no se registra como si estuviera bien.</small>
      </div>
      <div className="axr-vs__badge" style={{ left: 40, top: 470, width: 400, ...pop(inn(t, 20500, 520)) }}>
        <Glyph tool="shield" size={30} />
        <span>
          <b>Tú das el visto bueno</b>
          <small>10 minutos los lunes · nada se paga ni se envía solo</small>
        </span>
        <i>✓</i>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  03 · El caso
// ══════════════════════════════════════════════════════════
function Caso({ t }: SceneProps) {
  const provs = [
    { n: "Coral Coworking", c: "Alquiler · 21 %", tag: "" },
    { n: "Nubaria Hosting", c: "Hosting · 21 %", tag: "" },
    { n: "Tilo Software (Irlanda)", c: "SaaS · sin IVA", tag: "ISP" },
    { n: "Teleco Brisa", c: "Telefonía · 21 %", tag: "" },
    { n: "Marina Costa (autónoma)", c: "Diseño · 21 %", tag: "IRPF 15 %" },
    { n: "Asesoría Albera", c: "Gestoría · 21 %", tag: "" },
    { n: "Papelería Ondas", c: "Material · 21 %", tag: "Ticket escaneado" },
    { n: "Vía Rápida Viajes", c: "Viajes · 10 % y 21 %", tag: "2 tipos" },
  ];
  const bar = (label: string, h: number, max: number, color: string, from: number, sub: string) => (
    <div style={{ display: "grid", gap: 6, ...rise(inn(t, from, 500), 10) }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
        <b>{label}</b>
        <b style={{ color }}>{sub}</b>
      </div>
      <i style={{ display: "block", height: 22, borderRadius: 6, background: "#eceaf6" }}>
        <i style={{ display: "block", height: "100%", borderRadius: 6, width: `${(h / max) * 100 * inn(t, from + 300, 900)}%`, background: color }} />
      </i>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <Example x={60} y={34} t={t} />
      <div className="axr-vs__card" style={{ left: 60, top: 76, width: 470, ...rise(inn(t, 0, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: TEAL }}>
          El caso
        </span>
        <h3 style={{ margin: "6px 0 10px" }}>Lumen Consultoría Remota, S.L.</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 14 }}>
          {[
            ["Equipo", "2 socias · València"],
            ["Facturas recibidas", "≈ 45 al mes"],
            ["Proveedores", "8 habituales"],
            ["Gestoría", "externa, trimestral"],
          ].map(([k, v], i) => (
            <div key={k} style={{ padding: "10px 12px", borderRadius: 10, background: "#f4f2f9", ...rise(inn(t, 1200 + i * 250, 400), 8) }}>
              <small style={{ color: MUTED }}>{k}</small>
              <b style={{ display: "block", fontSize: 16 }}>{v}</b>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gap: 14, marginTop: 18 }}>
          {bar("Hoy, a mano", 270, 270, CORAL, 15500, "4 h 30 min/mes")}
          {bar("Con el sistema", 45, 270, TEAL, 17500, "≈ 45 min/mes")}
        </div>
      </div>
      <div className="axr-vs__card" style={{ left: 570, top: 76, width: 650, ...rise(inn(t, 5000, 600), 24) }}>
        <span className="axr-vs__card-kicker">Sus proveedores</span>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 10 }}>
          {provs.map((p, i) => {
            const lit = p.tag !== "" && t > 10800 + i * 250;
            return (
              <div key={p.n} style={{ display: "grid", gap: 2, padding: "9px 12px", borderRadius: 10, border: `1px solid ${lit ? AMBER : "#e6e3ef"}`, background: lit ? "#fff8e6" : "#fff", ...rise(inn(t, 5800 + i * 220, 400), 8) }}>
                <b style={{ fontSize: 14 }}>{p.n}</b>
                <span style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: MUTED }}>
                  {p.c}
                  {lit && <Chip label={p.tag} tone="#b26a00" style={pop(inn(t, 10800 + i * 250, 300))} />}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  04 · Comparativa: 3 herramientas por trabajo
// ══════════════════════════════════════════════════════════
function Comparativa({ t }: SceneProps) {
  const rows: { job: string; from: number; tools: { g: Tool; n: string; s: string }[]; why: string }[] = [
    { job: "Orquestar", from: 4500, tools: [{ g: "make", n: "Make", s: "Free · 1.000 créditos/mes" }, { g: "zap", n: "Zapier", s: "Free · zaps de 2 pasos" }, { g: "node", n: "n8n", s: "Cloud desde 20 €/mes" }], why: "Router + iteradores + reintentos en el plan gratuito" },
    { job: "Leer la factura", from: 12000, tools: [{ g: "ai", n: "API de Gemini", s: "PDF directo + esquema JSON" }, { g: "json", n: "API de OpenAI", s: "Pago por uso" }, { g: "ocr", n: "Mindee", s: "OCR de facturas · desde 44/mes" }], why: "Lee el PDF sin OCR previo y aplica tus reglas: retención, ISP" },
    { job: "Archivar y registrar", from: 20000, tools: [{ g: "sheets", n: "Drive + Hojas", s: "Gratis · 15 GB" }, { g: "table", n: "Airtable", s: "Free con límites" }, { g: "doc", n: "Notion", s: "Free · archivos de 5 MB" }], why: "Módulos nativos en Make y tu gestoría ya los abre" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        3 opciones por trabajo · <em>elegimos una</em>
      </H>
      {rows.map((r, i) => {
        const p = inn(t, r.from, 600);
        const picked = t > r.from + 1800;
        return (
          <div key={r.job} style={{ position: "absolute", left: 60, top: 150 + i * 165, width: 1160, display: "grid", gridTemplateColumns: "170px repeat(3, 1fr)", gap: 14, alignItems: "stretch", ...rise(p, 20) }}>
            <div style={{ display: "grid", alignContent: "center", color: "#fff" }}>
              <small style={{ color: "#9fe8dc", fontWeight: 700, letterSpacing: ".08em" }}>TRABAJO {i + 1}</small>
              <b style={{ fontSize: 20 }}>{r.job}</b>
            </div>
            {r.tools.map((x, j) => {
              const win = j === 0 && picked;
              return (
                <div key={x.n} style={{ position: "relative", padding: "14px 16px", borderRadius: 14, background: win ? "#fff" : "rgba(255,255,255,.08)", border: `2px solid ${win ? "#3fd6c0" : "rgba(255,255,255,.14)"}`, color: win ? INK : "#e9e7f5", display: "grid", gap: 6, opacity: j > 0 && picked ? 0.55 : 1 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Glyph tool={x.g} size={30} />
                    <b style={{ fontSize: 16 }}>{x.n}</b>
                  </span>
                  <small style={{ fontSize: 12.5, color: win ? MUTED : "#bdb8d8" }}>{x.s}</small>
                  {win && (
                    <>
                      <span style={{ position: "absolute", right: 10, top: 10, padding: "3px 8px", borderRadius: 999, background: TEAL, color: "#fff", fontSize: 11, fontWeight: 800, ...pop(inn(t, r.from + 1800, 400)) }}>✓ Elegida</span>
                      <small style={{ fontSize: 12, color: "#0b7a6b", fontWeight: 700, ...rise(inn(t, r.from + 2300, 400), 6) }}>{r.why}</small>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  05 · Enlaces y cuentas
// ══════════════════════════════════════════════════════════
function Cuentas({ t }: SceneProps) {
  const items: { g: Tool; title: string; url: string; from: number }[] = [
    { g: "shield", title: "Cuenta de Google + verificación en dos pasos", url: "accounts.google.com/signup · myaccount.google.com/signinoptions/twosv", from: 4500 },
    { g: "make", title: "Make · plan Free", url: "make.com/en/register", from: 9000 },
    { g: "ai", title: "Google AI Studio · clave de API", url: "aistudio.google.com/apikey", from: 13500 },
  ];
  const billing = t > 16500;
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={{ left: 60, top: 60, width: 640, ...rise(inn(t, 0, 600), 30) }}>
        <span className="axr-vs__card-kicker" style={{ color: TEAL }}>
          Enlaces y cuentas
        </span>
        <h3>Abre estas páginas</h3>
        <ul>
          {items.map((it, i) => {
            const done = t > it.from + 900;
            return (
              <li key={it.title} style={rise(inn(t, 500 + i * 300), 12)} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                <Glyph tool={it.g} size={34} />
                <span>
                  <b>{it.title}</b>
                  <small style={{ fontFamily: MONO, color: BLUE }}>{it.url}</small>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <AppWindow x={740} y={60} w={480} h={420} url="aistudio.google.com/apikey" style={rise(inn(t, 13000, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#0f1115", color: "#e8eaed", padding: 18, display: "grid", gap: 12, alignContent: "start", fontSize: 13 }}>
          <b style={{ fontSize: 17 }}>API keys</b>
          <span style={{ justifySelf: "start", padding: "8px 14px", borderRadius: 8, background: "#8ab4f8", color: "#0f1115", fontWeight: 700, transform: `scale(${t > 14200 && t < 14500 ? 0.94 : 1})` }}>＋ Create API key</span>
          {t > 14600 && (
            <div style={{ display: "grid", gap: 6, padding: 12, borderRadius: 10, background: "#1b1e24", ...rise(inn(t, 14600, 400), 8) }}>
              <small style={{ color: "#9aa0a6" }}>Proyecto: lumen-administracion</small>
              <span style={{ fontFamily: MONO }}>AIza••••••••••••••••7Qx</span>
            </div>
          )}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: 12, borderRadius: 10, background: billing ? "#10372f" : "#3a1f1c", border: `1px solid ${billing ? "#3fd6c0" : "#f28b82"}`, ...rise(inn(t, 15500, 400), 8) }}>
            <span style={{ display: "grid" }}>
              <b>{billing ? "Nivel de pago · facturación activa" : "Nivel gratuito"}</b>
              <small style={{ color: "#9aa0a6" }}>{billing ? "El contenido no se usa para mejorar productos" : "El contenido puede usarse para mejorar productos"}</small>
            </span>
            <Toggle on={billing} />
          </div>
          <small style={{ color: "#9aa0a6", opacity: inn(t, 19500, 400) }}>Pon también un límite de gasto en el proyecto de Google Cloud.</small>
        </div>
      </AppWindow>
      <div className="axr-vs__badge" style={{ left: 740, top: 510, width: 480, ...pop(inn(t, 19000, 520)) }}>
        <Glyph tool="shield" size={30} />
        <span>
          <b>Facturas reales = nivel de pago</b>
          <small>Con 45 facturas al mes, céntimos (estimado)</small>
        </span>
        <i>!</i>
      </div>
      <Cursor t={t} path={[[1200, [900, 620]], [4300, [130, 236]], [8800, [130, 318]], [13300, [130, 400]], [14100, [880, 172]], [16200, [1180, 300]], [18000, [1100, 420]]]} clicks={[4500, 9000, 13500, 14300, 16400]} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  06 · Los descargables
// ══════════════════════════════════════════════════════════
function Descargas({ t }: SceneProps) {
  const files = [
    { ext: "xlsx", n: "registro-facturas-lumen-2026.xlsx", d: "8 pestañas · 160 fórmulas · 30 facturas de ejemplo", from: 4000 },
    { ext: "zip", n: "facturas-de-prueba.zip", d: "5 PDF: normal, retención, ISP, 2 tipos de IVA, proforma", from: 8500 },
    { ext: "md", n: "prompt-extraccion-facturas.md", d: "Prompt de 13 reglas + esquema JSON + cuerpo de la llamada", from: 10500 },
    { ext: "pdf", n: "sop-administracion-automatica.pdf", d: "Los dos escenarios de Make, módulo a módulo", from: 12500 },
    { ext: "docx", n: "kit-gestoria.docx", d: "Emails, requisitos de factura y calendario orientativo", from: 15000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card" style={{ left: 60, top: 50, width: 760, ...rise(inn(t, 0, 600), 24) }}>
        <span className="axr-vs__card-kicker">Descargas del challenge</span>
        <h3 style={{ margin: "6px 0 12px" }}>El kit: 5 archivos</h3>
        <div style={{ display: "grid", gap: 10 }}>
          {files.map((f) => (
            <div key={f.n} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 12px", borderRadius: 12, border: "1px solid #e6e3ef", background: "#fff", ...rise(inn(t, f.from, 450), 10) }}>
              <FileIcon ext={f.ext} size={38} />
              <span style={{ display: "grid", flex: 1 }}>
                <b style={{ fontFamily: MONO, fontSize: 13.5 }}>{f.n}</b>
                <small style={{ color: MUTED, fontSize: 12.5 }}>{f.d}</small>
              </span>
              <span style={{ color: TEAL, fontWeight: 800, opacity: inn(t, f.from + 700, 300) }}>↓</span>
            </div>
          ))}
        </div>
      </div>
      <AppWindow x={850} y={90} w={380} h={400} url="facturas-de-prueba/" style={rise(inn(t, 9000, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: 14, display: "grid", gap: 6, alignContent: "start", fontSize: 12.5 }}>
          {["LEEME.txt", "prueba-01-factura-normal.pdf", "prueba-02-factura-con-retencion.pdf", "prueba-03-factura-intracomunitaria.pdf", "prueba-04-dos-tipos-iva.pdf", "prueba-05-proforma.pdf"].map((n, i) => (
            <span key={n} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 8px", borderRadius: 8, background: i % 2 ? "#faf9fd" : undefined, ...rise(inn(t, 9400 + i * 200, 300), 6) }}>
              <FileIcon ext={n.endsWith(".pdf") ? "pdf" : "txt"} size={20} />
              <span style={{ fontFamily: MONO, fontSize: 11.5 }}>{n}</span>
            </span>
          ))}
        </div>
      </AppWindow>
      <div className="axr-vs__badge" style={{ left: 850, top: 520, width: 380, ...pop(inn(t, 19000, 520)) }}>
        <Glyph tool="shield" size={30} />
        <span>
          <b>Datos ficticios</b>
          <small>prueba con ellos antes que con facturas reales</small>
        </span>
        <i>✓</i>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  07 · Estructura en Drive + registro importado
// ══════════════════════════════════════════════════════════
function Estructura({ t }: SceneProps) {
  const sheet = t > 10200;
  const quarters = ["2026-T1", "2026-T2", "2026-T3", "2026-T4", "_Revisar"];
  const cols: Col[] = [
    ...LOG_COLUMNS.slice(0, 7).map((h, i) => ({ h, w: [90, 150, 96, 96, 170, 130, 96][i], tone: "make" as const })),
    { h: "…", w: 40, tone: "make" },
    { h: "Estado", w: 74, tone: "make" },
    { h: "Revisado", w: 82, tone: "human" },
    { h: "Notas", w: 150, tone: "human" },
  ];
  const rows: ReactNode[][] = [
    ["2026-12-01", "Coral Coworking, S.L.", "B00000025", "CC-1176", "Puesto fijo coworking · dic.", "Alquiler y coworking", "380,00 €", "", <State key="s" s="Lista" />, "No", ""],
    ["2026-12-02", "Nubaria Hosting, S.L.", "B00000017", "NB-2026-2511", "Hosting gestionado + dominio", "Hosting y dominios", "49,00 €", "", <State key="s" s="Lista" />, "No", ""],
    ["2026-12-02", "Tilo Software Ltd", "IE0000000AA", "INV-4729", "Licencia Tilo Teams · 6 usuarios", "Software y SaaS", "120,00 €", "", <State key="s" s="Lista" />, "No", "Reverse charge."],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={600} url={sheet ? "docs.google.com/spreadsheets · registro-facturas-lumen-2026" : "drive.google.com/drive/my-drive"}>
        {!sheet ? (
          <DriveShell
            path={t > 4500 ? ["Mi unidad", "Administración", "Facturas recibidas 2026"] : ["Mi unidad", "Administración"]}
            t={t}
            items={
              t > 4500
                ? quarters.map((q, i) => ({ name: q, kind: "folder" as const, at: 5200 + i * 500, hl: q === "2026-T4" }))
                : [
                    { name: "Facturas recibidas 2026", kind: "folder", at: 1500 },
                    { name: "Facturas emitidas 2026", kind: "folder", at: 2000 },
                    { name: "registro-facturas-lumen-2026.xlsx", kind: "xlsx", at: 2600 },
                  ]
            }
          />
        ) : (
          <SheetShell title="registro-facturas-lumen-2026" cols={cols} rows={rows} t={t} rowAt={[11200, 11500, 11800]} tabs={TABS} tab="Registro" hlCol={t > 15500 && t < 18500 ? 9 : undefined} />
        )}
      </AppWindow>
      {!sheet && (
        <div className="axr-vs__badge" style={{ left: 880, top: 520, width: 330, ...pop(window_(t, 2400, 10000)) }}>
          <Glyph tool="shield" size={28} />
          <span>
            <b>Acceso: restringido</b>
            <small>solo tú y, después, la gestoría (Lector)</small>
          </span>
        </div>
      )}
      {sheet && (
        <div style={{ position: "absolute", left: 640, top: 340, display: "grid", gap: 8, zIndex: 10, ...rise(inn(t, 15500, 500), 12) }}>
          {[
            ["#e8f0fe", "Azul · lo escribe Make (A–U)"],
            ["#fff4cc", "Amarillo · lo escribes tú (Revisado, Notas)"],
            ["#f1f3f4", "Gris · fórmulas de Control y Resumen"],
          ].map(([c, l]) => (
            <span key={l} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 10, background: "#fff", boxShadow: "0 10px 30px rgba(41,29,112,.18)", fontSize: 13, fontWeight: 700 }}>
              <i style={{ width: 18, height: 18, borderRadius: 4, background: c, border: "1px solid #d8d5e6" }} />
              {l}
            </span>
          ))}
        </div>
      )}
      <Toast t={t} at={12000} until={15200} x={360} y={600}>
        Archivo › Guardar como Hojas de cálculo de Google · regional: España
      </Toast>
      <Cursor t={t} path={[[400, [700, 600]], [1200, [420, 168]], [4200, [420, 168]], [7400, [420, 320]], [9800, [420, 248]], [12500, [700, 460]], [16000, [990, 116]]]} clicks={[1400, 4400, 9900]} />
      <Turn t={t} at={21500} min={5} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  08 · Filtro de Gmail
// ══════════════════════════════════════════════════════════
function GmailFiltro({ t }: SceneProps) {
  const dialog = window_(t, 3400, 18000, 300);
  const applied = t > 17600;
  const q = typed(GMAIL_QUERY, t, 7200, 26);
  const checks = ["Omitir Recibidos (archivar)", "Marcar como leído", "Aplicar la etiqueta: facturas", "No enviarlo nunca a Spam", "Aplicar el filtro a las conversaciones que coinciden"];
  const checkAt = [99999, 99999, 13600, 14600, 15600];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={600} url="mail.google.com/mail/u/0/#settings/filters">
        <GmailShell side={applied ? "facturas" : "Recibidos"} counts={applied ? { facturas: 3 } : undefined}>
          {(applied ? INBOX.filter((m) => m.inv) : INBOX).map((m, i) => (
            <MailRow key={m.subject} m={m} chips={applied && m.inv ? <Chip label="facturas" style={pop(inn(t, 17800 + i * 250, 400))} /> : null} />
          ))}
        </GmailShell>
      </AppWindow>
      {dialog > 0 && (
        <div style={{ position: "absolute", left: 300, top: 110, width: 680, padding: "20px 24px", borderRadius: 14, background: "#fff", boxShadow: "0 24px 70px rgba(0,0,0,.28)", display: "grid", gap: 12, fontSize: 14, zIndex: 10, opacity: dialog, transform: `scale(${0.95 + dialog * 0.05})` }}>
          <small style={{ color: "#5f6368" }}>Configuración › Filtros y direcciones bloqueadas › Crear un filtro</small>
          {t < 12800 ? (
            <>
              {["De", "Para", "Asunto"].map((l) => (
                <div key={l} style={{ display: "flex", gap: 12, alignItems: "center", borderBottom: "1px solid #e0e0e0", padding: "6px 0" }}>
                  <span style={{ width: 170, color: "#5f6368" }}>{l}</span>
                </div>
              ))}
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start", borderBottom: "2px solid #1a73e8", padding: "6px 0", minHeight: 44 }}>
                <span style={{ width: 170, color: "#5f6368", flex: "none" }}>Contiene las palabras</span>
                <span style={{ fontFamily: MONO, fontSize: 12.5, lineHeight: 1.45 }}>
                  {q}
                  {t > 7000 && !typingDone(GMAIL_QUERY, t, 7200, 26) && <Caret t={t} color="#1a73e8" />}
                </span>
              </div>
              <span style={{ justifySelf: "end", padding: "8px 18px", borderRadius: 999, background: "#0b57d0", color: "#fff", fontWeight: 700 }}>Crear filtro</span>
            </>
          ) : (
            <>
              <b style={{ fontSize: 15 }}>Cuando llegue un mensaje que coincida con esta búsqueda:</b>
              {checks.map((c, i) => {
                const on = t > checkAt[i];
                return (
                  <div key={c} style={{ display: "flex", gap: 10, alignItems: "center", fontWeight: on ? 700 : 400, ...rise(inn(t, 12800 + i * 120, 300), 6) }}>
                    <span style={{ width: 16, height: 16, borderRadius: 3, background: on ? "#1a73e8" : "#fff", border: "2px solid #1a73e8", color: "#fff", fontSize: 11, display: "grid", placeItems: "center" }}>{on ? "✓" : ""}</span>
                    {c}
                    {i === 2 && on && <Chip label="facturas" />}
                  </div>
                );
              })}
              <span style={{ justifySelf: "end", padding: "8px 18px", borderRadius: 999, background: "#0b57d0", color: "#fff", fontWeight: 700 }}>Crear filtro</span>
            </>
          )}
        </div>
      )}
      <Spot t={t} at={7000} until={12400} x={490} y={286} w={470} h={46} r={6} />
      <Toast t={t} at={17600} until={21000} x={560} y={600} tone="ok">
        ✓ Filtro creado · 3 conversaciones etiquetadas
      </Toast>
      <Cursor t={t} path={[[500, [900, 500]], [3000, [1180, 110]], [4200, [700, 300]], [10800, [700, 300]], [11800, [920, 372]], [13400, [330, 330]], [15600, [330, 410]], [16800, [920, 460]], [19000, [900, 560]]]} clicks={[3200, 4400, 12000, 13600, 14600, 15600, 17000]} />
      <Turn t={t} at={19500} min={3} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  09 · AI Studio: probar el prompt a mano
// ══════════════════════════════════════════════════════════
function AiStudio({ t }: SceneProps) {
  const rules = ["1. Nunca inventes: usa null.", "4. Proforma, presupuesto… → es_factura = false.", "6. Varios tipos de IVA → lineas_iva.", "7. Retención de IRPF: % e importe.", "8. Reverse charge → inversion_sujeto_pasivo.", "12. Confianza < 0.85 si es un escaneo."];
  const structured = t > 11400;
  const temp = t > 13000 ? 0 : 1;
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={30} w={1200} h={600} url="aistudio.google.com/prompts/new_chat" dark>
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "#0f1115", color: "#e8eaed", fontSize: 13 }}>
          <div style={{ flex: 1, padding: "14px 18px", display: "grid", gap: 10, alignContent: "start", overflow: "hidden" }}>
            <div style={{ padding: 12, borderRadius: 10, background: "#1b1e24", border: `1px solid ${t > 4500 && t < 10500 ? "#8ab4f8" : "#2a2d33"}`, display: "grid", gap: 4 }}>
              <small style={{ color: "#9aa0a6", fontWeight: 700 }}>System instructions</small>
              <span style={{ fontSize: 12.5 }}>{typed("Eres el asistente de administración de Lumen Consultoría Remota, S.L.…", t, 4800, 50)}</span>
              {t < 15500 &&
                rules.map((r, i) => (
                  <span key={r} style={{ fontFamily: MONO, fontSize: 11.5, color: "#c4c7c5", ...rise(inn(t, 6400 + i * 450, 300), 4) }}>
                    {r}
                  </span>
                ))}
              {t >= 15500 && <small style={{ color: "#9aa0a6" }}>13 reglas · 2.140 caracteres</small>}
            </div>
            {t > 15500 && (
              <div style={{ justifySelf: "end", display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 14, background: "#283142", ...rise(inn(t, 15500, 400), 10) }}>
                <FileIcon ext="pdf" size={26} />
                <span style={{ display: "grid" }}>
                  <small style={{ fontFamily: MONO }}>prueba-02-factura-con-retencion.pdf</small>
                  <span>Extrae los datos de esta factura.</span>
                </span>
              </div>
            )}
            {t > 17200 && (
              <div style={{ width: 560 }}>
                <Json lines={JSON_RET.slice(4, 16)} t={t} from={17400} every={250} fs={11.5} hl={t > 21500 ? [4, 5, 7, 8] : []} />
              </div>
            )}
          </div>
          <aside style={{ width: 300, padding: "14px 16px", background: "#16181d", borderLeft: "1px solid #2a2d33", display: "grid", gap: 12, alignContent: "start" }}>
            <b>Run settings</b>
            <div style={{ display: "grid", gap: 4 }}>
              <small style={{ color: "#9aa0a6" }}>Model</small>
              <span style={{ padding: "7px 10px", borderRadius: 8, background: "#1f2228", fontFamily: MONO, fontSize: 12 }}>gemini-4-hydrogen</span>
            </div>
            <div style={{ display: "grid", gap: 6 }}>
              <span style={{ display: "flex", justifyContent: "space-between" }}>
                <small style={{ color: "#9aa0a6" }}>Temperature</small>
                <b style={{ fontFamily: MONO, color: temp === 0 ? "#3fd6c0" : undefined }}>{temp}</b>
              </span>
              <i style={{ display: "block", height: 4, borderRadius: 4, background: "#2a2d33", position: "relative" }}>
                <i style={{ position: "absolute", top: -5, left: `${temp === 0 ? 0 : 50}%`, width: 14, height: 14, borderRadius: "50%", background: "#8ab4f8", transition: "left .4s" }} />
              </i>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 10, borderRadius: 10, background: structured ? "#10372f" : "#1f2228" }}>
              <span>Structured output</span>
              <Toggle on={structured} />
            </div>
            {structured && (
              <div style={{ ...rise(inn(t, 11600, 400), 8) }}>
                <small style={{ color: "#9aa0a6" }}>Schema · 20 campos</small>
                <pre style={{ margin: "4px 0 0", padding: 8, borderRadius: 8, background: "#1f2228", fontFamily: MONO, fontSize: 10.5, color: "#c4c7c5", lineHeight: 1.4 }}>
                  {`{ "type": "object",\n  "properties": {\n    "es_factura": …,\n    "base_imponible": …,\n    "retencion_importe": …,\n    "inversion_sujeto_pasivo": …\n  } }`}
                </pre>
              </div>
            )}
          </aside>
        </div>
      </AppWindow>
      <Toast t={t} at={21800} until={25800} x={560} y={600} tone="ok">
        ✓ 400,00 + 84,00 − 60,00 = 424,00 € · cuadra
      </Toast>
      <Cursor t={t} path={[[800, [600, 600]], [4400, [400, 110]], [10800, [1190, 380]], [12600, [1000, 312]], [13400, [960, 312]], [15000, [700, 560]], [16000, [800, 300]]]} clicks={[4600, 11200, 13000]} />
      <Turn t={t} at={23000} min={5} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  10 · Make: el disparador
// ══════════════════════════════════════════════════════════
function MakeTrigger({ t }: SceneProps) {
  const picker = window_(t, 3600, 7200, 300);
  const placed = t > 6800;
  const cfg = inn(t, 7400, 400);
  const q = typed(WATCH_QUERY, t, 9000, 18);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={30} w={1200} h={600} url="eu1.make.com · Scenarios · Facturas · leer y archivar" style={rise(inn(t, 0, 600), 30)}>
        <MakeShell
          name="Facturas · leer y archivar"
          panel={
            <Panel title="Gmail · Watch emails" tool="gmail" color={CORAL} p={cfg}>
              <Field label="Connection" mono={false}>
                Google · admin@lumen.example
              </Field>
              <Field label="Filter type" mono={false} hl={t > 7800 && t < 9000}>
                Gmail filter
              </Field>
              <Field label="Query" hl={t > 9000 && t < 13000}>
                {q}
                {t > 9000 && !typingDone(WATCH_QUERY, t, 9000, 18) && <Caret t={t} color={MAKE} />}
              </Field>
              <Field label="Limit" hl={t > 13000 && t < 15500}>
                {t > 13400 ? "10" : "2"}
              </Field>
              <Field label="Mark email message(s) as read when fetched" mono={false} hl={t > 14800 && t < 17000}>
                {t > 15200 ? "No" : "Yes"}
              </Field>
              <Field label="Content format" mono={false}>
                Full content
              </Field>
            </Panel>
          }
        >
          {!placed && <div style={{ position: "absolute", left: M.watch.x - 36, top: M.watch.y - 36, width: 72, height: 72, borderRadius: "50%", border: `3px dashed ${MAKE}`, display: "grid", placeItems: "center", color: MAKE, fontSize: 36, fontWeight: 300, ...pop(inn(t, 600, 500)) }}>＋</div>}
          <ModuleNode m={M.watch} t={t} from={6800} pulse={t > 7400} />
          {picker > 0 && (
            <div style={{ position: "absolute", left: 150, top: 60, width: 320, padding: 14, borderRadius: 12, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.25)", display: "grid", gap: 6, opacity: picker, zIndex: 6 }}>
              <span style={{ padding: "8px 10px", borderRadius: 8, background: "#f4f2f9", color: "#6c6880" }}>{typed("Gmail", t, 3900, 10) || "Search apps"}</span>
              {t > 4800 &&
                ["Watch emails", "Search emails", "List email attachments and media", "Create a draft email", "Update email labels"].map((x, i) => (
                  <span key={x} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 10px", borderRadius: 8, background: i === 0 && t > 6000 ? `${MAKE}1a` : undefined, fontWeight: i === 0 ? 700 : 400, ...rise(inn(t, 4800 + i * 100, 300), 6) }}>
                    <Glyph tool="gmail" size={16} /> {x}
                    {i === 0 && <small style={{ marginLeft: "auto", color: MAKE }}>trigger</small>}
                  </span>
                ))}
            </div>
          )}
        </MakeShell>
      </AppWindow>
      <div className="axr-vs__badge" style={{ left: 60, top: 470, width: 520, ...pop(inn(t, 17500, 520)) }}>
        <Glyph tool="clock" size={30} />
        <span>
          <b>Cuenta @gmail.com personal</b>
          <small>Make › Connections › Reauthorize, cada 6 meses (límite de Google)</small>
        </span>
        <i>!</i>
      </div>
      <Cursor t={t} path={[[400, [800, 560]], [2000, [130, 270]], [3600, [130, 270]], [4400, [300, 110]], [5800, [300, 160]], [7000, [300, 160]], [8200, [1000, 210]], [9200, [1000, 268]], [13200, [1000, 326]], [15000, [1000, 384]], [17000, [900, 560]]]} clicks={[3700, 6000, 8300, 13300, 15100]} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  11 · Adjuntos, iterador y filtro
// ══════════════════════════════════════════════════════════
function MakeAdjuntos({ t }: SceneProps) {
  const att = [
    { name: "factura-2026-041.pdf", mime: "application/pdf", pdf: true, ext: "pdf" },
    { name: "logo-firma.png", mime: "image/png", pdf: false, ext: "png" },
    { name: "banner-navidad.jpg", mime: "image/jpeg", pdf: false, ext: "jpg" },
  ];
  const cfg = window_(t, 1200, 4800, 300);
  const fcfg = inn(t, 10000, 300);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={30} w={1200} h={600} url="eu1.make.com · Scenarios · Facturas · leer y archivar">
        <MakeShell
          name="Facturas · leer y archivar"
          panel={
            <>
              <Panel title="Gmail · List email attachments and media" tool="gmail" color={CORAL} p={cfg} w={400}>
                <Field label="Message ID">
                  <Pill n={1} label="ID" color={CORAL} p={inn(t, 1800, 300)} />
                </Field>
                <Field label="Include" mono={false}>
                  Attachments
                </Field>
                <Field label="Return media or attachment file data" mono={false} hl>
                  Yes
                </Field>
              </Panel>
              <Panel title="Set up a filter · Solo PDF" tool="tools" color={MAKE} p={fcfg} w={400}>
                <Field label="Label" mono={false}>
                  Solo PDF
                </Field>
                <Field label="Condition">
                  <Pill n={3} label="MIME type" color="#8f8aa6" p={inn(t, 10800, 300)} />
                </Field>
                <Field label="Operator" mono={false}>
                  Text operators: Equal to
                </Field>
                <Field label="Value" hl>
                  {typed("application/pdf", t, 11600, 18)}
                </Field>
              </Panel>
            </>
          }
        >
          <ModuleNode m={M.watch} t={t} />
          <Link a={M.watch} b={M.list} t={t} from={600} />
          <ModuleNode m={M.list} t={t} from={800} count={t > 4000 ? 3 : undefined} />
          <Link a={M.list} b={M.iter} t={t} from={4800} />
          <ModuleNode m={M.iter} t={t} from={5000} count={t > 7000 ? 3 : undefined} />
          <Link a={M.iter} b={M.ai} t={t} from={9200} filter flow={t > 15000} />
          <ModuleNode m={M.ai} t={t} from={9400} count={t > 16000 ? 1 : undefined} state={t > 16000 ? "ok" : undefined} />
          {att.map((a, i) => {
            const p = inn(t, 6000 + i * 500, 500);
            if (p <= 0) return null;
            const go = prog(t, 15000 + i * 350, 16200 + i * 350);
            const x = 260 + go * (a.pdf ? 140 : 60);
            const blocked = !a.pdf && go >= 1;
            return (
              <div key={a.name} style={{ position: "absolute", left: x, top: 290 + i * 56, display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", borderRadius: 10, background: "#fff", border: `2px solid ${blocked ? CORAL : a.pdf && go >= 1 ? TEAL : "#e6e3ef"}`, opacity: blocked ? 0.55 : 1, boxShadow: "0 8px 20px rgba(41,29,112,.12)", ...rise(p, 10) }}>
                <FileIcon ext={a.ext} size={22} />
                <span style={{ display: "grid" }}>
                  <b style={{ fontFamily: MONO, fontSize: 11.5 }}>{a.name}</b>
                  <small style={{ fontFamily: MONO, fontSize: 10.5, color: MUTED }}>{a.mime}</small>
                </span>
                {go >= 1 && <b style={{ color: blocked ? CORAL : TEAL }}>{blocked ? "✕" : "✓"}</b>}
              </div>
            );
          })}
        </MakeShell>
      </AppWindow>
      <Toast t={t} at={6200} until={9600} x={420} y={600}>
        Iterator · 1 paquete por adjunto
      </Toast>
      <Toast t={t} at={17000} until={21600} x={320} y={600} tone="ok">
        ✓ Solo el PDF pasa a la IA · el logo y el banner se quedan fuera
      </Toast>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  12 · Gemini: la llamada a la API
// ══════════════════════════════════════════════════════════
function MakeGemini({ t }: SceneProps) {
  const cfg = inn(t, 1200, 400);
  const body = [
    "{",
    '  "systemInstruction": { "parts": [{ "text": "Eres el asistente…" }] },',
    '  "contents": [{ "role": "user", "parts": [',
    '    { "inlineData": { "mimeType": "application/pdf",',
    '                    "data": "{{base64(3.data)}}" } },',
    '    { "text": "Extrae los datos de esta factura…" } ] }],',
    '  "generationConfig": {',
    '    "temperature": 0,',
    '    "responseMimeType": "application/json",',
    '    "responseJsonSchema": { … 20 campos … } }',
    "}",
  ];
  const out = t > 22000;
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={30} w={1200} h={600} url="eu1.make.com · Scenarios · Facturas · leer y archivar">
        <MakeShell
          name="Facturas · leer y archivar"
          running={t > 22000 && t < 23600}
          panel={
            <Panel title="Google Gemini AI · Make an API call" tool="ai" color="#2f3fbf" p={cfg} w={560}>
              <Field label="Connection" mono={false}>
                Gemini · lumen-administracion (clave de AI Studio)
              </Field>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 90px", gap: 8 }}>
                <Field label="URL" hl={t > 5000 && t < 10000}>
                  {typed("/v1beta/models/gemini-4-hydrogen:generateContent", t, 5400, 30)}
                </Field>
                <Field label="Method" mono={false} hl={t > 8000 && t < 10000}>
                  POST
                </Field>
              </div>
              <label style={{ display: "grid", gap: 4, fontSize: 11.5, fontWeight: 600, color: "#55516a" }}>
                Body
                <Json lines={body} t={t} from={10200} every={360} fs={10.8} hl={t > 17000 ? [7] : t > 12500 ? [4] : []} />
              </label>
            </Panel>
          }
        >
          {(["watch", "list", "iter"] as const).map((k) => (
            <ModuleNode key={k} m={M[k]} t={t} state={out ? "ok" : undefined} count={out ? 1 : undefined} />
          ))}
          <Link a={M.watch} b={M.list} t={t} />
          <Link a={M.list} b={M.iter} t={t} />
          <Link a={M.iter} b={M.ai} t={t} filter />
          <ModuleNode m={M.ai} t={t} pulse={t < 22000} state={out ? "ok" : undefined} count={out ? 1 : undefined} />
          {out && (
            <div style={{ position: "absolute", left: 30, top: 290, width: 560, zIndex: 6, ...rise(inn(t, 22600, 400), 10) }}>
              <small style={{ color: MUTED, fontWeight: 700 }}>OUTPUT · Bundle 1 · body</small>
              <Json lines={["candidates", "  [1]", "    content", "      parts", '        [1]  text: "{ \\"es_factura\\": true, \\"total\\": 424.00 … }"', "usageMetadata · promptTokenCount: 1.512 · candidatesTokenCount: 286"]} t={t} from={22800} every={220} fs={10.8} hl={[4]} />
            </div>
          )}
        </MakeShell>
      </AppWindow>
      <Toast t={t} at={17200} until={21600} x={60} y={600}>
        temperature: 0 → misma factura, misma respuesta
      </Toast>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  13 · Parse JSON + router
// ══════════════════════════════════════════════════════════
function MakeRouter({ t }: SceneProps) {
  const parse = window_(t, 400, 9400, 300);
  const filt = inn(t, 13000, 400);
  const conds: [string, string, string][] = [
    ["5. es_factura", "Equal to", "true"],
    ["5. confianza", "≥", "0.85"],
    ["length(5. lineas_iva)", "≤", "1"],
    ["abs(base + cuota − retención − total)", "≤", "0.02"],
    ["5. proveedor_nif", "Not equal to", "B00000000"],
  ];
  const sh = (k: string, x: number, y?: number) => at(M[k], x, y);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={30} w={1200} h={600} url="eu1.make.com · Scenarios · Facturas · leer y archivar">
        <MakeShell
          name="Facturas · leer y archivar"
          panel={
            <>
              <Panel title="JSON · Parse JSON" tool="json" color="#3b3550" p={parse} w={460}>
                <Field label="JSON string" hl={t > 1500 && t < 9000}>
                  {typed("{{4.body.candidates[1].content.parts[1].text}}", t, 1600, 30)}
                </Field>
                <Field label="Data structure" mono={false}>
                  Factura (Generate › pegar una respuesta de ejemplo)
                </Field>
                <div style={{ padding: "8px 10px", borderRadius: 8, background: "#fff4dc", color: "#8a5a00", fontSize: 12, fontWeight: 700, ...pop(inn(t, 5200, 400)) }}>En Make las listas empiezan en [1], no en [0]</div>
              </Panel>
              <Panel title="Filtro · ruta «Lista»" tool="tools" color={MAKE} p={filt} w={400}>
                {conds.map(([a, op, v], i) => (
                  <div key={a} style={{ display: "grid", gridTemplateColumns: "1fr 80px 74px", gap: 6, alignItems: "center", fontSize: 11.5, ...rise(inn(t, 13400 + i * 700, 300), 6) }}>
                    <span style={{ padding: "5px 8px", borderRadius: 6, border: "1px solid #d8d5e6", fontFamily: MONO, fontSize: 10.8, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{a}</span>
                    <span style={{ color: MUTED }}>{op}</span>
                    <b style={{ fontFamily: MONO }}>{v}</b>
                    {i < conds.length - 1 && <small style={{ gridColumn: "1 / -1", color: MAKE, fontWeight: 800 }}>AND</small>}
                  </div>
                ))}
                <small style={{ color: CORAL, fontWeight: 700, opacity: inn(t, 19000, 300) }}>Ruta «REVISAR»: marcada como fallback</small>
              </Panel>
            </>
          }
        >
          {(["watch", "list", "iter", "ai"] as const).map((k) => (
            <ModuleNode key={k} m={sh(k, M[k].x - 40)} t={t} small />
          ))}
          <Link a={sh("watch", 50)} b={sh("list", 180)} t={t} />
          <Link a={sh("list", 180)} b={sh("iter", 310)} t={t} />
          <Link a={sh("iter", 310)} b={sh("ai", 440)} t={t} filter />
          <Link a={sh("ai", 440)} b={sh("parse", 560)} t={t} from={400} />
          <ModuleNode m={sh("parse", 560)} t={t} from={600} pulse={t < 9400} small />
          <Link a={sh("parse", 560)} b={sh("router", 660)} t={t} from={9600} />
          <ModuleNode m={sh("router", 660)} t={t} from={9800} pulse={t > 9800 && t < 13000} />
          <Link a={sh("router", 660)} b={sh("driveA", 760, 110)} t={t} from={11000} filter label="Lista" />
          <Link a={sh("router", 660)} b={sh("driveB", 760, 320)} t={t} from={11400} label="REVISAR" />
          <div style={{ position: "absolute", left: 724, top: 80, width: 70, height: 60, borderRadius: 12, border: `2px dashed ${TEAL}`, opacity: inn(t, 11600, 300) }} />
          <div style={{ position: "absolute", left: 724, top: 290, width: 70, height: 60, borderRadius: 12, border: `2px dashed ${CORAL}`, opacity: inn(t, 11800, 300) }} />
        </MakeShell>
      </AppWindow>
      <Turn t={t} at={22500} min={9} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  14 · Drive: carpeta por trimestre y nombre
// ══════════════════════════════════════════════════════════
function MakeDrive({ t }: SceneProps) {
  const cfg = inn(t, 600, 400);
  const inv = TESTS[1];
  const nameAt = 9800;
  const done = t > 15500;
  const P = (label: string, from: number) => <Pill n={5} label={label} color="#3b3550" p={inn(t, from, 300)} />;
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={30} w={1200} h={600} url="eu1.make.com · Scenarios · Facturas · leer y archivar">
        <MakeShell
          name="Facturas · leer y archivar"
          panel={
            <Panel title="Google Drive · Upload a file" tool="drive" color={AMBER} p={cfg} w={600}>
              <Field label="Enter a Folder ID" mono={false}>
                Map
              </Field>
              <Field label="Folder ID" hl={t > 4000 && t < 9500}>
                {t > 4400 && (
                  <>
                    switch(formatDate(parseDate({P("fecha_factura", 4800)}; &quot;YYYY-MM-DD&quot;); &quot;Q&quot;); 1; &quot;1Ab…T1&quot;; 2; &quot;1Cd…T2&quot;; 3; &quot;1Ef…T3&quot;; &quot;1Gh…T4&quot;)
                  </>
                )}
              </Field>
              <Field label="File name" hl={t > nameAt && t < 15500}>
                {P("fecha_factura", nameAt)}_{P("alias_archivo", nameAt + 900)}_
                {t > nameAt + 1800 && <>replace({P("numero_factura", nameAt + 1800)}; …)_</>}
                {t > nameAt + 2900 && <>formatNumber({P("total", nameAt + 2900)}; 2; &quot;.&quot;; &quot;&quot;)EUR.pdf</>}
              </Field>
              <Field label="Data">
                <Pill n={3} label="Data" color="#8f8aa6" p={inn(t, 13600, 300)} />
              </Field>
            </Panel>
          }
        >
          <ModuleNode m={at(M.parse, 90)} t={t} small />
          <Link a={at(M.parse, 90)} b={at(M.router, 200)} t={t} />
          <ModuleNode m={at(M.router, 200)} t={t} small />
          <Link a={at(M.router, 200)} b={at(M.driveA, 330, 110)} t={t} filter label="Lista" />
          <ModuleNode m={at(M.driveA, 330, 110)} t={t} pulse={!done} state={done ? "ok" : undefined} count={done ? 1 : undefined} />
          <Link a={at(M.router, 200)} b={at(M.driveB, 330, 320)} t={t} label="REVISAR" />
          <ModuleNode m={at(M.driveB, 330, 320)} t={t} small />
          {done && (
            <div style={{ position: "absolute", left: 590, top: 345, width: 590, padding: 12, borderRadius: 12, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.18)", display: "grid", gap: 6, zIndex: 6, ...rise(inn(t, 15600, 400), 10) }}>
              <small style={{ color: "#5f6368" }}>
                Administración › Facturas recibidas 2026 › <b style={{ color: INK }}>2026-T4</b>
              </small>
              {["2026-12-01_coral-coworking_CC-1176_459.80EUR.pdf", "2026-12-02_nubaria-hosting_NB-2026-2511_59.29EUR.pdf", fileName(inv)].map((n, i) => (
                <span key={n} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 8px", borderRadius: 6, background: i === 2 ? "#e8f0fe" : undefined, ...rise(inn(t, 15800 + i * 250, 300), 4) }}>
                  <FileIcon ext="pdf" size={18} />
                  <span style={{ fontFamily: MONO, fontSize: 11 }}>{n}</span>
                </span>
              ))}
            </div>
          )}
        </MakeShell>
      </AppWindow>
      <Toast t={t} at={5600} until={9400} x={60} y={600}>
        Fecha del 2 de diciembre → trimestre 4 → carpeta 2026-T4
      </Toast>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  15 · Sheets: añadir la fila + etiqueta procesada
// ══════════════════════════════════════════════════════════
function MakeSheet({ t }: SceneProps) {
  const cfg = window_(t, 400, 16200, 300);
  const lab = inn(t, 16400, 400);
  const map: [string, string, number, string, number | undefined][] = [
    ["A Fecha factura", "fecha_factura", 4200, "#3b3550", 5],
    ["B Proveedor", "proveedor_nombre", 4900, "#3b3550", 5],
    ["C NIF proveedor", "proveedor_nif", 5600, "#3b3550", 5],
    ["D Nº factura", "numero_factura", 6300, "#3b3550", 5],
    ["G Base imponible", "base_imponible", 7000, "#3b3550", 5],
    ["I Cuota IVA", "cuota_iva", 7700, "#3b3550", 5],
    ["K Retención importe", "retencion_importe", 8400, "#3b3550", 5],
    ["L Total", "total", 9100, "#3b3550", 5],
    ["N Trimestre", "2026-T{{Q}}", 11600, MAKE, undefined],
    ["O Descuadre", "base+cuota−ret−total", 12400, MAKE, undefined],
    ["S Enlace", "webViewLink", 13200, AMBER, 7],
  ];
  const done = t > 19500;
  const ok = done ? ("ok" as const) : undefined;
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={30} w={1200} h={600} url="eu1.make.com · Scenarios · Facturas · leer y archivar">
        <MakeShell
          name="Facturas · leer y archivar"
          ops={done ? "≈ 8 créditos por factura" : undefined}
          panel={
            <>
              <Panel title="Google Sheets · Add a row" tool="sheets" color={GREEN} p={cfg} w={520}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  <Field label="Spreadsheet" mono={false}>
                    registro-facturas-lumen-2026
                  </Field>
                  <Field label="Sheet name" mono={false}>
                    Registro
                  </Field>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5px 10px" }}>
                  {map.map(([col, v, a, c, n]) => (
                    <div key={col} style={{ display: "grid", gap: 2, fontSize: 11, ...rise(inn(t, a - 300, 300), 4) }}>
                      <small style={{ color: "#55516a", fontWeight: 600 }}>{col}</small>
                      <span style={{ minHeight: 24, display: "flex", alignItems: "center", padding: "2px 6px", borderRadius: 6, border: "1px solid #d8d5e6" }}>
                        <Pill n={n} label={v} color={c} p={inn(t, a, 300)} />
                      </span>
                    </div>
                  ))}
                </div>
              </Panel>
              <Panel title="Gmail · Update email labels" tool="gmail" color={CORAL} p={lab} w={420}>
                <Field label="Message ID">
                  <Pill n={1} label="ID" color={CORAL} />
                </Field>
                <Field label="Labels to add" mono={false} hl>
                  <Chip label="procesada" tone={MAKE} />
                </Field>
              </Panel>
            </>
          }
        >
          <ModuleNode m={at(M.router, 90)} t={t} small />
          <Link a={at(M.router, 90)} b={at(M.driveA, 210, 110)} t={t} filter label="Lista" />
          <ModuleNode m={at(M.driveA, 210, 110)} t={t} small state={ok} />
          <Link a={at(M.driveA, 210, 110)} b={at(M.sheetA, 330, 110)} t={t} from={200} />
          <ModuleNode m={at(M.sheetA, 330, 110)} t={t} from={300} pulse={t < 16000} small state={ok} />
          <Link a={at(M.sheetA, 330, 110)} b={at(M.labelA, 450, 110)} t={t} from={16400} />
          <ModuleNode m={at(M.labelA, 450, 110)} t={t} from={16600} small state={ok} />
          <Link a={at(M.router, 90)} b={at(M.driveB, 210, 320)} t={t} label="REVISAR" />
          <ModuleNode m={at(M.driveB, 210, 320)} t={t} small />
          <Link a={at(M.driveB, 210, 320)} b={at(M.sheetB, 330, 320)} t={t} from={18000} />
          <ModuleNode m={at(M.sheetB, 330, 320)} t={t} from={18200} small />
          <Link a={at(M.sheetB, 330, 320)} b={at(M.labelB, 450, 320)} t={t} from={18600} />
          <ModuleNode m={at(M.labelB, 450, 320)} t={t} from={18800} small />
          <small style={{ position: "absolute", left: 120, top: 400, width: 420, color: MUTED, fontSize: 12, opacity: inn(t, 18800, 300) }}>Ruta REVISAR: clic derecho › Clone · carpeta _Revisar · Estado «REVISAR» · Notas = join(avisos)</small>
        </MakeShell>
      </AppWindow>
      <Toast t={t} at={19800} until={25500} x={330} y={600} tone="ok">
        ✓ Fila añadida · etiqueta «procesada» · la próxima vuelta no la repite
      </Toast>
      <Turn t={t} at={22000} min={7} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  16 · Escenario B: el resumen de los lunes
// ══════════════════════════════════════════════════════════
function Resumen({ t }: SceneProps) {
  const mods: Mod[] = [
    { key: "s", tool: "sheets", title: "Google Sheets", sub: "Search rows", x: 90, y: 110, color: GREEN },
    { key: "a", tool: "tools", title: "Tools", sub: "Text aggregator", x: 210, y: 110, color: "#5b5670" },
    { key: "n", tool: "tools", title: "Tools", sub: "Numeric aggregator", x: 330, y: 110, color: "#5b5670" },
    { key: "d", tool: "gmail", title: "Gmail", sub: "Create a draft email", x: 450, y: 110, color: CORAL },
  ];
  const ats = [600, 4800, 10000, 13500];
  const lines = [
    "2026-12-01 · Coral Coworking · CC-1176 · 459,80 € · Lista",
    "2026-12-02 · Nubaria Hosting · NB-2026-2511 · 59,29 € · Lista",
    "2026-12-02 · Tilo Software · INV-4729 · 120,00 € · Lista",
    "2026-12-02 · Marina Costa · 2026-041 · 424,00 € · Lista",
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={30} w={1200} h={600} url="eu1.make.com · Scenarios · Resumen para la gestoría">
        <MakeShell name="Resumen para la gestoría">
          {mods.map((m, i) => (
            <div key={m.key}>
              {i > 0 && <Link a={mods[i - 1]} b={m} t={t} from={ats[i] - 200} />}
              <ModuleNode m={m} t={t} from={ats[i]} pulse={t > ats[i] && t < (ats[i + 1] ?? 22000)} small />
            </div>
          ))}
          <div style={{ position: "absolute", left: 30, top: 200, width: 540, padding: 12, borderRadius: 12, background: "#fff", boxShadow: "0 10px 24px rgba(41,29,112,.14)", display: "grid", gap: 6, ...rise(inn(t, 4600, 400), 10) }}>
            <small style={{ color: MUTED, fontWeight: 700, fontFamily: MONO }}>Filtro: Recibida ≥ {'{{formatDate(addDays(now; -7); "YYYY-MM-DD")}}'}</small>
            {lines.map((l, i) => (
              <span key={l} style={{ fontFamily: MONO, fontSize: 11, padding: "4px 6px", borderRadius: 4, background: "#f4f2f9", ...rise(inn(t, 6000 + i * 400, 300), 4) }}>
                {l}
              </span>
            ))}
            <b style={{ fontSize: 13, color: TEAL, opacity: inn(t, 10400, 300) }}>SUM(Total) = 1.063,09 €</b>
          </div>
          <div style={{ position: "absolute", right: 16, top: 16, width: 560, borderRadius: 14, background: "#fff", boxShadow: "0 30px 70px rgba(41,29,112,.3)", overflow: "hidden", fontSize: 12.5, ...rise(inn(t, 13600, 500), 20) }}>
            <div style={{ padding: "10px 16px", background: "#f2f6fc", fontWeight: 700, display: "flex", justifyContent: "space-between" }}>
              Borrador
              <Chip label="no se envía solo" tone={CORAL} />
            </div>
            <div style={{ padding: "7px 16px", borderBottom: "1px solid #eee" }}>Para: facturas@albera.example</div>
            <div style={{ padding: "7px 16px", borderBottom: "1px solid #eee" }}>Asunto: Facturas recibidas · semana 49 · Lumen</div>
            <div style={{ padding: "10px 16px", display: "grid", gap: 4, lineHeight: 1.45 }}>
              <span>Hola,</span>
              <span>Estas son las facturas de proveedor recibidas esta semana. Están en la carpeta compartida, en la subcarpeta del trimestre.</span>
              {lines.map((l) => (
                <span key={l} style={{ fontFamily: MONO, fontSize: 10.5 }}>
                  · {l}
                </span>
              ))}
              <b>Total de la semana: 1.063,09 €</b>
              <span>Gracias, Nerea · Lumen Consultoría Remota</span>
            </div>
          </div>
        </MakeShell>
      </AppWindow>
      <Toast t={t} at={15500} until={19500} x={60} y={600}>
        Schedule: Weekly · Monday · 09:00
      </Toast>
      <Turn t={t} at={18500} min={5} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  17 · Programar y proteger
// ══════════════════════════════════════════════════════════
function Programar({ t }: SceneProps) {
  const opts = ["At regular intervals", "Once", "Daily", "Weekdays (Mon-Fri)", "Weekly", "Monthly", "Specified dates", "On demand"];
  const sel = t > 10000 ? 3 : 0;
  const bars = [
    { l: "Cada 15 min", v: 3240, s: "3.240", c: CORAL, from: 3800 },
    { l: "Cada 60 min", v: 1080, s: "1.080", c: AMBER, from: 6200 },
    { l: "Weekdays · 13:00", v: 382, s: "382", c: TEAL, from: 10200 },
  ];
  const max = 3400;
  const barW = 470;
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card" style={{ left: 50, top: 50, width: 330, ...rise(inn(t, 0, 500), 20) }}>
        <span className="axr-vs__card-kicker">Schedule settings</span>
        <div style={{ display: "grid", gap: 4, marginTop: 10, fontSize: 13 }}>
          <small style={{ color: MUTED }}>Run scenario</small>
          {opts.map((o, i) => (
            <span key={o} style={{ padding: "6px 10px", borderRadius: 8, background: i === sel ? `${MAKE}1a` : undefined, fontWeight: i === sel ? 800 : 400, color: i === sel ? MAKE : INK }}>
              {i === sel ? "● " : "○ "}
              {o}
            </span>
          ))}
          <small style={{ color: MUTED, marginTop: 6 }}>Time</small>
          <b style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid #d8d5e6", fontFamily: MONO }}>{t > 10600 ? "13:00" : "—"}</b>
        </div>
      </div>
      <div className="axr-vs__card" style={{ left: 410, top: 50, width: 820, ...rise(inn(t, 3000, 500), 20) }}>
        <span className="axr-vs__card-kicker">Créditos al mes · 45 facturas × 8 + comprobaciones</span>
        <div style={{ position: "relative", display: "grid", gap: 16, marginTop: 26 }}>
          {bars.map((b) => (
            <div key={b.l} style={{ display: "grid", gridTemplateColumns: `150px ${barW}px 90px`, alignItems: "center", gap: 12, ...rise(inn(t, b.from, 400), 8) }}>
              <b style={{ fontSize: 14 }}>{b.l}</b>
              <i style={{ display: "block", height: 26, borderRadius: 6, background: "#eceaf6" }}>
                <i style={{ display: "block", height: "100%", borderRadius: 6, width: `${(b.v / max) * 100 * inn(t, b.from + 200, 900)}%`, background: b.c }} />
              </i>
              <b style={{ fontFamily: MONO, color: b.c, textAlign: "right" }}>{b.s}</b>
            </div>
          ))}
          <div style={{ position: "absolute", left: 162 + (1000 / max) * barW, top: -6, bottom: -6, width: 2, background: INK, opacity: inn(t, 4600, 300) }} />
          <small style={{ position: "absolute", left: 168 + (1000 / max) * barW, top: -24, fontWeight: 800, opacity: inn(t, 4600, 300) }}>Free: 1.000</small>
        </div>
        <small style={{ display: "block", marginTop: 14, color: MUTED }}>Estimación: cada comprobación programada cuenta una vez, aunque no haya correo. Mídelo en Organización › Uso.</small>
      </div>
      <div className="axr-vs__card" style={{ left: 410, top: 340, width: 820, ...rise(inn(t, 15000, 500), 20) }}>
        <span className="axr-vs__card-kicker" style={{ color: CORAL }}>
          Si la API falla
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 10 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Glyph tool="ai" size={34} />
            <b>Gemini</b>
          </span>
          <span style={{ color: CORAL, fontWeight: 800 }}>✕ 503</span>
          <span style={{ padding: "8px 12px", borderRadius: 10, background: "#fdecea", fontWeight: 800, ...pop(inn(t, 16200, 400)) }}>Error handler · Break</span>
          <span style={{ fontSize: 13, ...rise(inn(t, 17000, 400), 6) }}>3 intentos · cada 15 min · queda en Incomplete executions</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 12, fontSize: 13, ...rise(inn(t, 18200, 400), 6) }}>
          <Toggle on={t > 18600} />
          Scenario settings › Allow storing of incomplete executions
        </div>
      </div>
      <Cursor t={t} path={[[600, [500, 620]], [9600, [160, 214]], [10300, [160, 214]], [10700, [200, 400]], [18400, [440, 532]], [20000, [700, 620]]]} clicks={[9900, 10800, 18600]} />
      <Turn t={t} at={20000} min={3} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  18 · Errores típicos
// ══════════════════════════════════════════════════════════
function Errores({ t }: SceneProps) {
  const cards = [
    { from: 3500, title: "Nivel gratuito con datos reales", bad: "Free tier · el contenido puede mejorar productos", fix: "Facturación activa + límite de gasto" },
    { from: 9000, title: "Facturas duplicadas", bad: "Una ruta sin «procesada»: se repite cada día", fix: "«procesada» al final de las dos rutas" },
    { from: 14500, title: "IVA 0 % tratado como error", bad: "Tilo Software (IE) · 120,00 € · IVA 0", fix: "ISP = Sí · se autoliquida" },
    { from: 20000, title: "Carpeta pública", bad: "Cualquier persona con el enlace", fix: "Restringida · gestoría como Lector" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        4 errores que vemos <em>siempre</em>
      </H>
      {cards.map((c, i) => {
        const p = inn(t, c.from, 600);
        const ok = t > c.from + 2800;
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 50 + i * 297, width: 280, ...pop(p) }}>
            <span className="axr-vs__err-n" style={{ color: TEAL }}>
              0{i + 1}
            </span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock" style={{ minHeight: 110 }}>
              <p style={{ margin: 0, fontSize: 13, fontFamily: MONO, color: ok ? "#0b7a6b" : "#b3261e", textAlign: "center", lineHeight: 1.4 }}>{ok ? c.fix : c.bad}</p>
            </div>
            <span className={`axr-vs__err-tag${ok ? " is-ok" : ""}`}>{ok ? "✓ Arreglado" : "✕ Error"}</span>
          </div>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  19 · La pestaña Control + Verifactu
// ══════════════════════════════════════════════════════════
function Control({ t }: SceneProps) {
  const checks: [string, number, string][] = [
    ["Facturas en el registro", 30, ""],
    ["Pendientes de visto bueno (Revisado ≠ Sí)", 3, "Abre el PDF desde «Enlace» y marca Sí"],
    ["En estado REVISAR", 1, "Corrige a mano y anótalo en Notas"],
    ["Con descuadre mayor que la tolerancia", 0, ""],
    ["Confianza de la IA por debajo del umbral", 1, "Escaneos y tickets: uno a uno"],
    ["Posibles duplicados (NIF + nº)", 0, ""],
    ["Proveedores que no están en Supuestos", 0, ""],
    ["Facturas sin NIF del proveedor", 0, ""],
    ["Categorías fuera de la lista", 0, ""],
  ];
  const fixed = t > 10500;
  const rows: ReactNode[][] = checks.map(([l, v, fix], i) => {
    const n = i === 0 || !fixed ? v : 0;
    return [
      l,
      <b key="v" style={{ display: "inline-block", minWidth: 40, textAlign: "center", padding: "1px 8px", borderRadius: 6, background: i === 0 ? "#f1f3f4" : n > 0 ? "#fdecea" : "#e7f6f3", color: i === 0 ? INK : n > 0 ? "#b3261e" : "#0b7a6b" }}>
        {n}
      </b>,
      fix,
    ];
  });
  const listo = t > 11000;
  rows.push(["Semáforo general", <b key="s" style={{ padding: "2px 10px", borderRadius: 6, background: listo ? "#e7f6f3" : "#fdecea", color: listo ? "#0b7a6b" : "#b3261e" }}>{listo ? "LISTO" : "REVISAR"}</b>, ""]);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={760} h={600} url="docs.google.com/spreadsheets · Control">
        <SheetShell
          title="registro-facturas-lumen-2026"
          cols={[
            { h: "Comprobación", w: 330, tone: "calc" },
            { h: "Resultado", w: 90, tone: "calc" },
            { h: "Qué hacer si no es 0", w: 270, tone: "calc" },
          ]}
          rows={rows}
          t={t}
          rowAt={checks.map((_, i) => 4000 + i * 300).concat([7000])}
          formula={t < 6000 ? '=COUNTIFS(Registro!$A$2:$A$1000,"<>",Registro!$V$2:$V$1000,"<>Sí")' : '=SUMPRODUCT((Registro!$D$2:$D$1000<>"")*(COUNTIFS(Registro!$C$2:$C$1000,Registro!$C$2:$C$1000,Registro!$D$2:$D$1000,Registro!$D$2:$D$1000)>1))'}
          tabs={TABS.slice(2, 6)}
          tab="Control"
          fs={12}
        />
      </AppWindow>
      <div className="axr-vs__card" style={{ left: 830, top: 60, width: 400, ...rise(inn(t, 15000, 500), 20) }}>
        <span className="axr-vs__card-kicker" style={{ color: CORAL }}>
          Facturas que emites
        </span>
        <h3 style={{ margin: "6px 0 8px", fontSize: 20 }}>Software adaptado a VERI*FACTU</h3>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45 }}>Este sistema organiza las que recibes. Las que emites deben salir de un programa de facturación que cumpla el reglamento.</p>
        <p style={{ margin: "10px 0 0", fontSize: 13, color: MUTED, lineHeight: 1.45, ...rise(inn(t, 20000, 400), 6) }}>
          La fecha de obligatoriedad se ha aplazado varias veces: consúltala en <b style={{ color: BLUE }}>sede.agenciatributaria.gob.es</b> y confírmala con tu gestoría.
        </p>
      </div>
      <Toast t={t} at={11000} until={14600} x={240} y={600} tone="ok">
        ✓ Todo a cero · ya puedes enviar el borrador
      </Toast>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  20 · Prueba final con las 5 facturas
// ══════════════════════════════════════════════════════════
function Prueba({ t }: SceneProps) {
  const run = prog(t, 6000, 20000);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={560} h={600} url="mail.google.com · facturas">
        <GmailShell side="facturas" counts={{ facturas: 5, procesada: t > 22500 ? 5 : 0 }}>
          {TESTS.map((x, i) => (
            <div key={x.num} style={{ padding: "8px 14px", borderTop: "1px solid #f1f3f4", display: "grid", gap: 4, fontSize: 12, ...rise(inn(t, 600 + i * 600, 400), -10) }}>
              <span style={{ display: "flex", justifyContent: "space-between" }}>
                <b>{x.from}</b>
                <small style={{ color: "#5f6368" }}>ahora</small>
              </span>
              <span style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <Chip label="facturas" style={pop(inn(t, 5200 + i * 200, 300))} />
                {t > 22500 && <Chip label="procesada" tone={MAKE} style={pop(inn(t, 22600 + i * 150, 300))} />}
                <span style={{ color: "#3c4043" }}>Factura {x.num}</span>
                <span style={{ marginLeft: "auto", padding: "1px 6px", borderRadius: 5, border: "1px solid #dadce0", fontSize: 10.5, color: CORAL, fontWeight: 700 }}>PDF</span>
              </span>
            </div>
          ))}
        </GmailShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 630, top: 30, width: 610, padding: "14px 16px", borderRadius: 16, background: "#fff", boxShadow: "0 20px 60px rgba(41,29,112,.2)", display: "grid", gap: 8, ...rise(inn(t, 5600, 400), 14) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph tool="make" size={24} />
          <b>Facturas · leer y archivar</b>
          <small style={{ marginLeft: "auto", color: run >= 1 ? TEAL : MUTED, fontWeight: 700 }}>{run >= 1 ? "✓ Ejecución correcta · ≈ 40 créditos" : "Running…"}</small>
        </div>
        {TESTS.map((x, i) => {
          const p = inn(t, 9500 + i * 1500 + (i > 2 ? 2500 : 0), 400);
          return (
            <div key={x.num} style={{ display: "grid", gridTemplateColumns: "1fr 92px 100px", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 10, border: `2px solid ${p > 0 ? (x.route === "Lista" ? "#bfe8df" : "#f5c6c0") : "#eee"}`, fontSize: 12.5, opacity: 0.35 + p * 0.65 }}>
              <span style={{ display: "grid", minWidth: 0 }}>
                <b>{x.from}</b>
                <small style={{ fontFamily: MONO, fontSize: 10.5, lineHeight: 1.6, color: MUTED, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{x.route === "Lista" ? fileName(x) : `_Revisar · ${x.why}`}</small>
              </span>
              <b style={{ fontFamily: MONO, textAlign: "right" }}>{eur(x.total)}</b>
              <span style={{ textAlign: "right" }}>{p > 0 ? <State s={x.route} /> : null}</span>
            </div>
          );
        })}
        <div style={{ display: "flex", gap: 10, fontSize: 13, fontWeight: 700, opacity: inn(t, 22500, 400) }}>
          <Chip label="3 · Lista" tone={TEAL} />
          <Chip label="2 · REVISAR" tone={CORAL} />
          <Chip label="0 duplicados" tone={MAKE} />
        </div>
      </div>
      <Keys t={t} at={5600} label="Run once" x={900} y={560} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  21 · El trimestre de un vistazo
// ══════════════════════════════════════════════════════════
function Dashboard({ t }: SceneProps) {
  const kpis = [
    { k: "Base imponible T4", v: "3.510,46 €", from: 4000 },
    { k: "IVA soportado T4", v: "652,09 €", from: 5200 },
    { k: "Retenciones (111) T4", v: "225,00 €", from: 6400 },
    { k: "Base ISP (UE, sin IVA) T4", v: "360,00 €", from: 7600 },
  ];
  const q = [
    { l: "T3", base: 2683.35, iva: 487.89 },
    { l: "T4", base: 3510.46, iva: 652.09 },
  ];
  const cats: [string, number][] = [
    ["Alquiler y coworking", 2280],
    ["Diseño y freelance", 2250],
    ["Software y SaaS", 720],
    ["Servicios profesionales", 300],
    ["Hosting y dominios", 294],
    ["Telefonía e internet", 227.25],
    ["Viajes y desplazamientos", 86.36],
    ["Material de oficina", 36.2],
  ];
  const maxQ = 3600;
  return (
    <div className="axr-vs axr-vs--soft">
      <Example x={60} y={22} t={t} />
      <div style={{ position: "absolute", left: 60, top: 60, width: 1160, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {kpis.map((x) => (
          <div key={x.k} style={{ padding: "14px 16px", borderRadius: 14, background: "#fff", boxShadow: "0 10px 30px rgba(41,29,112,.1)", ...rise(inn(t, x.from, 400), 10) }}>
            <small style={{ color: MUTED, fontWeight: 700 }}>{x.k}</small>
            <b style={{ display: "block", fontSize: 26, letterSpacing: "-.02em", fontVariantNumeric: "tabular-nums" }}>{x.v}</b>
          </div>
        ))}
      </div>
      <div className="axr-vs__card" style={{ left: 60, top: 170, width: 470, height: 380, ...rise(inn(t, 1000, 500), 20) }}>
        <span className="axr-vs__card-kicker">Por trimestre · 2026</span>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-around", height: 250, marginTop: 14, borderBottom: "2px solid #e6e3ef" }}>
          {q.map((x, i) => (
            <div key={x.l} style={{ display: "grid", justifyItems: "center", gap: 6 }}>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 220 }}>
                <i style={{ width: 54, height: `${(x.base / maxQ) * 100 * inn(t, 1600 + i * 400, 900)}%`, borderRadius: "6px 6px 0 0", background: MAKE }} />
                <i style={{ width: 54, height: `${(x.iva / maxQ) * 100 * inn(t, 1800 + i * 400, 900)}%`, borderRadius: "6px 6px 0 0", background: TEAL }} />
              </div>
              <b>{x.l}</b>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 14, marginTop: 10, fontSize: 12.5 }}>
          <span>
            <i style={{ display: "inline-block", width: 10, height: 10, borderRadius: 2, background: MAKE, marginRight: 6 }} />
            Base imponible
          </span>
          <span>
            <i style={{ display: "inline-block", width: 10, height: 10, borderRadius: 2, background: TEAL, marginRight: 6 }} />
            IVA soportado
          </span>
        </div>
      </div>
      <div className="axr-vs__card" style={{ left: 560, top: 170, width: 660, height: 380, ...rise(inn(t, 11000, 500), 20) }}>
        <span className="axr-vs__card-kicker">Gasto del año por categoría (base)</span>
        <div style={{ display: "grid", gap: 9, marginTop: 14 }}>
          {cats.map(([c, v], i) => (
            <div key={c} style={{ display: "grid", gridTemplateColumns: "190px 1fr 92px", alignItems: "center", gap: 10, fontSize: 13 }}>
              <span>{c}</span>
              <i style={{ display: "block", height: 16, borderRadius: 4, background: "#eceaf6" }}>
                <i style={{ display: "block", height: "100%", borderRadius: 4, width: `${(v / 2280) * 100 * inn(t, 11400 + i * 150, 700)}%`, background: i < 2 ? MAKE : "#a99ee6" }} />
              </i>
              <b style={{ fontFamily: MONO, fontSize: 12, textAlign: "right" }}>{eur(v)}</b>
            </div>
          ))}
        </div>
      </div>
      <div className="axr-vs__badge" style={{ left: 380, top: 570, width: 520, ...pop(inn(t, 16000, 520)) }}>
        <Glyph tool="shield" size={30} />
        <span>
          <b>Cifras orientativas</b>
          <small>El IVA deducible, el 111, el 349 y el ISP los confirma tu gestoría</small>
        </span>
        <i>!</i>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  22 · Cierre
// ══════════════════════════════════════════════════════════
function Cierre({ t }: SceneProps) {
  const items: { k: string; v: string; tool: Tool }[] = [
    { k: "Resultado", v: "Facturas leídas por IA, archivadas por trimestre y registradas con control", tool: "make" },
    { k: "Descargas", v: "Registro .xlsx, 5 PDF de prueba, prompt + esquema, SOP y kit de gestoría", tool: "sheets" },
    { k: "Checklist", v: "Diez comprobaciones, de las cuentas al resumen semanal", tool: "shield" },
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
              <Glyph tool={it.tool} size={40} />
            </span>
            <b>{it.k}</b>
            <small>{it.v}</small>
            <i style={{ opacity: inn(t, 5600 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>Crea el sistema de gestión de tu empresa remota →</b>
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
  caso: Caso,
  comparativa: Comparativa,
  cuentas: Cuentas,
  descargas: Descargas,
  estructura: Estructura,
  "gmail-filtro": GmailFiltro,
  "ai-studio": AiStudio,
  "make-trigger": MakeTrigger,
  "make-adjuntos": MakeAdjuntos,
  "make-gemini": MakeGemini,
  "make-router": MakeRouter,
  "make-drive": MakeDrive,
  "make-sheet": MakeSheet,
  resumen: Resumen,
  programar: Programar,
  errores: Errores,
  control: Control,
  prueba: Prueba,
  dashboard: Dashboard,
  cierre: Cierre,
};
