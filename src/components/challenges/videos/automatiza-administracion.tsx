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
import { GMAIL_QUERY, LOG_COLUMNS, WATCH_QUERY } from "@/lib/challenges/videos/automatiza-administracion";

// ══════════════════════════════════════════════════════════
//  Challenge 15 · Automatiza tu administración
//  Las 16 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/automatiza-administracion.ts: los instantes de aquí
//  van atados a esos subtítulos, así que si se mueve uno hay que mover el otro.
//
//  Gmail, Drive, la hoja de cálculo y Make son recreaciones simplificadas con
//  trazo propio: la distribución y los nombres que se buscan, sin logotipos.
// ══════════════════════════════════════════════════════════

const TEAL = "#0f9d8a";
const MAKE = "#7b3fe4";
const CORAL = "#e4462f";
const AMBER = "#f2a516";
const GREEN = "#1e8e3e";
const INK = "#161326";

type Tool = "make" | "gmail" | "drive" | "sheets" | "tools" | "clock" | "shield";

// ── Iconos de herramienta (trazo propio, no logotipos) ────
function Glyph({ tool, size = 40 }: { tool: Tool; size?: number }) {
  switch (tool) {
    case "make":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill={MAKE} />
          <path d="M11 27L20 13L29 27" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity=".6" />
          <circle cx="11" cy="27" r="4" fill="#fff" />
          <circle cx="20" cy="13" r="4" fill="#fff" />
          <circle cx="29" cy="27" r="4" fill="#fff" />
        </svg>
      );
    case "gmail":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect x="5" y="9" width="30" height="22" rx="4" fill="#fff" stroke="#e2dfe9" />
          <path d="M7 12l13 10 13-10" fill="none" stroke={CORAL} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="31" cy="11" r="4.5" fill={CORAL} />
        </svg>
      );
    case "drive":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <path d="M5 12a3 3 0 0 1 3-3h8l3 4h13a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill={AMBER} />
          <rect x="5" y="16" width="30" height="16" rx="3" fill="#ffc94d" />
          <path d="M13 24h14" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "sheets":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect x="8" y="5" width="24" height="30" rx="4" fill={GREEN} />
          <rect x="12" y="13" width="16" height="15" rx="1.5" fill="#fff" />
          <path d="M12 18h16M12 23h16M19 13v15" stroke={GREEN} strokeWidth="1.6" />
        </svg>
      );
    case "tools":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill="#5b5670" />
          <path d="M11 14h18M11 20h12M11 26h15" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case "clock":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <circle cx="20" cy="20" r="15" fill="#fff" stroke={MAKE} strokeWidth="3" />
          <path d="M20 11v9l6 4" stroke={MAKE} strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "shield":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <path d="M20 4l13 5v9c0 8-5.6 14.5-13 18-7.4-3.5-13-10-13-18V9z" fill={TEAL} />
          <path d="M14 20l4.5 4.5L27 16" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

// ── El caso: las facturas de «Lumen» (inventadas) ─────────
const INV = [
  { from: "Nubaria Hosting", slug: "nubaria-hosting", subject: "Factura NB-2291 de noviembre", file: "NB-2291.pdf", date: "2026-11-28", day: "28 nov" },
  { from: "Coral Coworking", slug: "coral-coworking", subject: "Tu recibo de diciembre", file: "recibo-diciembre.pdf", date: "2026-12-01", day: "1 dic" },
  { from: "Tilo Software", slug: "tilo-software", subject: "Invoice #4471", file: "invoice-4471.pdf", date: "2026-12-02", day: "2 dic" },
] as const;

const TEST = { from: "Lumen (prueba)", slug: "papeleria-ondas", subject: "Factura de prueba F-0012", file: "F-0012.pdf", date: "2026-12-02", day: "2 dic" };

const fileName = (i: { date: string; slug: string; file: string }) => `${i.date}_${i.slug}_${i.file}`;

type Mail = { from: string; subject: string; day: string; inv: boolean };
const INBOX: Mail[] = [
  { from: "Equipo Lumen", subject: "Notas de la reunión del lunes", day: "2 dic", inv: false },
  { from: INV[2].from, subject: INV[2].subject, day: INV[2].day, inv: true },
  { from: "Boletín Remoto", subject: "Cinco ideas para tu semana", day: "2 dic", inv: false },
  { from: INV[1].from, subject: INV[1].subject, day: INV[1].day, inv: true },
  { from: "Cliente Delta", subject: "Re: propuesta de enero", day: "30 nov", inv: false },
  { from: INV[0].from, subject: INV[0].subject, day: INV[0].day, inv: true },
];

// ── Gmail ─────────────────────────────────────────────────
function Chip({ label, tone = TEAL, style }: { label: string; tone?: string; style?: CSSProperties }) {
  return (
    <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 6, background: `${tone}1f`, color: tone, fontSize: 11, fontWeight: 700, ...style }}>
      {label}
    </span>
  );
}

function GmailShell({ children, side = "Recibidos", counts }: { children: ReactNode; side?: string; counts?: Record<string, number> }) {
  const items = ["Recibidos", "Destacados", "Enviados", "Borradores"];
  const labels = ["facturas", "procesada"];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f6f8fc", fontSize: 13, color: "#202124" }}>
      <aside style={{ width: 190, padding: "14px 10px", display: "grid", alignContent: "start", gap: 4 }}>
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
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "11px 18px",
        borderTop: "1px solid #f1f3f4",
        background: hl ? "#fff4dc" : undefined,
        boxShadow: hl ? "inset 3px 0 0 #ffb547" : undefined,
        opacity: dim ? 0.4 : 1,
        transition: "background .3s",
        ...style,
      }}
    >
      <b style={{ width: 150, flex: "none", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.from}</b>
      <span style={{ display: "flex", gap: 6, flex: "none" }}>{chips}</span>
      <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: "#3c4043" }}>{m.subject}</span>
      {m.inv && (
        <span style={{ padding: "2px 8px", borderRadius: 6, border: "1px solid #dadce0", fontSize: 11, color: CORAL, fontWeight: 700 }}>PDF</span>
      )}
      <small style={{ color: "#5f6368", width: 46, textAlign: "right" }}>{m.day}</small>
    </div>
  );
}

// ── Google Drive ──────────────────────────────────────────
type DriveItem = { name: string; kind: "folder" | "sheet" | "pdf"; at: number; hl?: boolean };

function DriveShell({ path, items, t, empty }: { path: string[]; items: DriveItem[]; t: number; empty?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f8fafd", fontSize: 13, color: "#202124" }}>
      <aside style={{ width: 170, padding: "14px 12px", display: "grid", alignContent: "start", gap: 6 }}>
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
        <small style={{ marginTop: 14, color: "#5f6368" }}>Almacenamiento</small>
        <i style={{ display: "block", height: 4, borderRadius: 4, background: "#dfe3eb" }}>
          <i style={{ display: "block", width: "18%", height: "100%", borderRadius: 4, background: "#1a73e8" }} />
        </i>
        <small style={{ color: "#5f6368" }}>2,7 GB de 15 GB</small>
      </aside>
      <div style={{ flex: 1, margin: "10px 12px 12px 0", borderRadius: 16, background: "#fff", padding: "14px 20px", overflow: "hidden" }}>
        <div style={{ fontSize: 18, display: "flex", gap: 8, alignItems: "center" }}>
          {path.map((p, i) => (
            <span key={p + i} style={{ color: i === path.length - 1 ? "#202124" : "#5f6368" }}>
              {p}
              {i < path.length - 1 ? "  ›" : ""}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", padding: "14px 6px 8px", color: "#5f6368", fontSize: 12, borderBottom: "1px solid #e3e3e3" }}>
          <span style={{ flex: 1 }}>Nombre</span>
          <span style={{ width: 110 }}>Propietario</span>
          <span style={{ width: 90 }}>Modificado</span>
        </div>
        {items.every((it) => t < it.at) && empty ? <p style={{ color: "#80868b", padding: "30px 6px" }}>{empty}</p> : null}
        {items.map((it) => {
          const p = inn(t, it.at, 450);
          if (p <= 0) return null;
          return (
            <div
              key={it.name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "9px 6px",
                borderBottom: "1px solid #f1f3f4",
                background: it.hl ? "#e8f0fe" : undefined,
                ...rise(p, 10),
              }}
            >
              {it.kind === "folder" ? (
                <Glyph tool="drive" size={20} />
              ) : it.kind === "sheet" ? (
                <Glyph tool="sheets" size={20} />
              ) : (
                <span style={{ width: 20, height: 20, borderRadius: 4, background: CORAL, color: "#fff", fontSize: 7, fontWeight: 800, display: "grid", placeItems: "center" }}>PDF</span>
              )}
              <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontFamily: it.kind === "pdf" ? "var(--axr-code, ui-monospace, monospace)" : undefined, fontSize: it.kind === "pdf" ? 12 : 13 }}>
                {it.name}
              </span>
              <span style={{ width: 110, color: "#5f6368" }}>yo</span>
              <span style={{ width: 90, color: "#5f6368" }}>hoy</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── La hoja de cálculo del registro ───────────────────────
function Sheet({ rows, t, rowAt, hlCols = [], headAt = -1, small }: { rows: string[][]; t: number; rowAt: number[]; hlCols?: number[]; headAt?: number; small?: boolean }) {
  const widths = small ? [78, 104, 120, 120, 54, 54, 54] : [96, 130, 170, 180, 70, 76, 80];
  const fs = small ? 10.5 : 12.5;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", fontSize: fs, color: "#202124" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, height: 40, padding: "0 14px", borderBottom: "1px solid #e0e0e0" }}>
        <Glyph tool="sheets" size={22} />
        <b style={{ fontWeight: 500, fontSize: 15 }}>Registro de facturas</b>
        <small style={{ color: "#5f6368" }}>Archivo · Editar · Ver · Insertar</small>
      </div>
      <div style={{ display: "flex", background: "#f8f9fa", borderBottom: "1px solid #e0e0e0", color: "#5f6368" }}>
        <span style={{ width: 30 }} />
        {widths.map((w, i) => (
          <span key={i} style={{ width: w, textAlign: "center", borderLeft: "1px solid #e0e0e0", padding: "2px 0" }}>
            {String.fromCharCode(65 + i)}
          </span>
        ))}
      </div>
      {[0, ...rows.map((_, i) => i + 1), rows.length + 1, rows.length + 2].map((r) => {
        const isHead = r === 0;
        const data = isHead ? [...LOG_COLUMNS] : rows[r - 1];
        const p = isHead ? 1 : data ? inn(t, rowAt[r - 1] ?? 0, 450) : 0;
        return (
          <div key={r} style={{ display: "flex", borderBottom: "1px solid #ececec", background: !isHead && data && p > 0 && p < 1 ? "#e6f4ea" : undefined }}>
            <span style={{ width: 30, textAlign: "center", color: "#5f6368", background: "#f8f9fa", padding: "6px 0" }}>{r + 1}</span>
            {widths.map((w, i) => {
              const hl = hlCols.includes(i);
              const txt = isHead ? (headAt < 0 ? data[i] : typed(data[i], t, headAt + i * 520, 20)) : data && p > 0 ? data[i] : "";
              return (
                <span
                  key={i}
                  style={{
                    width: w,
                    padding: "6px 6px",
                    borderLeft: "1px solid #ececec",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    fontWeight: isHead ? 700 : 400,
                    background: hl ? "#fff4dc" : isHead ? "#f1f8f3" : undefined,
                    color: i === 4 && !isHead ? "#1a73e8" : undefined,
                    opacity: isHead ? 1 : p,
                  }}
                >
                  {txt}
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

const logRow = (i: { date: string; from: string; subject: string; slug: string; file: string }): string[] => [i.date, i.from, i.subject, fileName(i), "Abrir", "", ""];

// ── Make ──────────────────────────────────────────────────
type Mod = { key: string; tool: Tool; title: string; sub: string; x: number; at: number; color: string };

const M_WATCH: Mod = { key: "watch", tool: "gmail", title: "Gmail", sub: "Watch emails", x: 120, at: 0, color: CORAL };
const M_ITER: Mod = { key: "iter", tool: "gmail", title: "Gmail", sub: "Iterate attachments", x: 300, at: 0, color: CORAL };
const M_DRIVE: Mod = { key: "drive", tool: "drive", title: "Google Drive", sub: "Upload a file", x: 480, at: 0, color: AMBER };
const M_SHEET: Mod = { key: "sheet", tool: "sheets", title: "Google Sheets", sub: "Add a row", x: 660, at: 0, color: GREEN };
const M_LABEL: Mod = { key: "label", tool: "gmail", title: "Gmail", sub: "Añadir etiqueta", x: 840, at: 0, color: CORAL };

function MakeShell({ name, children, panel, running }: { name: string; children: ReactNode; panel?: ReactNode; running?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#f4f2f9", fontSize: 13, color: INK }}>
      <div style={{ flex: "none", display: "flex", alignItems: "center", gap: 14, height: 46, padding: "0 16px", background: "#fff", borderBottom: "1px solid #e6e3ef" }}>
        <Glyph tool="make" size={24} />
        <span style={{ color: "#8a8597" }}>Escenarios ›</span>
        <b>{name}</b>
        <span style={{ marginLeft: "auto", color: "#8a8597" }}>Historial</span>
        <span style={{ padding: "6px 12px", borderRadius: 8, border: "1px solid #e6e3ef" }}>Guardar</span>
      </div>
      <div style={{ position: "relative", flex: 1, display: "flex" }}>
        <div
          style={{
            position: "relative",
            flex: 1,
            backgroundImage: "radial-gradient(#dcd7ea 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          {children}
          <div style={{ position: "absolute", left: 18, bottom: 16, display: "flex", gap: 10, alignItems: "center" }}>
            <span
              style={{
                padding: "10px 18px",
                borderRadius: 999,
                background: running ? TEAL : MAKE,
                color: "#fff",
                fontWeight: 800,
                boxShadow: "0 8px 20px rgba(123,63,228,.35)",
                transform: `scale(${running ? 0.95 : 1})`,
              }}
            >
              {running ? "Ejecutando…" : "▶ Run once"}
            </span>
            <span style={{ padding: "8px 12px", borderRadius: 999, background: "#fff", border: "1px solid #e6e3ef", color: "#5b5670" }}>◷ Programación</span>
          </div>
        </div>
        {panel}
      </div>
    </div>
  );
}

function ModuleNode({ m, t, y = 190, state, count, pulse }: { m: Mod; t: number; y?: number; state?: "ok" | "run" | "stop"; count?: number; pulse?: boolean }) {
  const p = inn(t, m.at, 500);
  if (p <= 0) return null;
  const ring = state === "ok" ? TEAL : state === "stop" ? CORAL : m.color;
  return (
    <div style={{ position: "absolute", left: m.x - 50, top: y - 46, width: 100, display: "grid", justifyItems: "center", gap: 6, ...pop(p) }}>
      <div
        style={{
          position: "relative",
          width: 92,
          height: 92,
          borderRadius: "50%",
          background: "#fff",
          display: "grid",
          placeItems: "center",
          boxShadow: `0 0 0 ${pulse ? 6 + Math.sin(t / 160) * 2 : 4}px ${ring}${pulse ? "55" : "33"}, 0 12px 26px rgba(41,29,112,.18)`,
          border: `3px solid ${ring}`,
        }}
      >
        <Glyph tool={m.tool} size={44} />
        {count !== undefined && (
          <span style={{ position: "absolute", right: -6, top: -6, minWidth: 26, height: 26, borderRadius: 13, padding: "0 6px", display: "grid", placeItems: "center", background: state === "stop" ? CORAL : TEAL, color: "#fff", fontWeight: 800, fontSize: 13 }}>
            {count}
          </span>
        )}
      </div>
      <b style={{ fontSize: 13 }}>{m.title}</b>
      <small style={{ fontSize: 11, color: "#6c6880", textAlign: "center", lineHeight: 1.2 }}>{m.sub}</small>
    </div>
  );
}

function ModLink({ a, b, t, at, y = 190, filter, flow }: { a: number; b: number; t: number; at: number; y?: number; filter?: boolean; flow?: boolean }) {
  const p = inn(t, at, 500);
  if (p <= 0) return null;
  const x1 = a + 48;
  const x2 = b - 48;
  const w = (x2 - x1) * p;
  return (
    <>
      <div style={{ position: "absolute", left: x1, top: y - 2, width: w, height: 4, borderRadius: 2, backgroundImage: `repeating-linear-gradient(90deg, #b9b0d6 0 8px, transparent 8px 14px)`, backgroundPosition: flow ? `${t / 20}px 0` : undefined }} />
      {filter && p > 0.6 && (
        <span style={{ position: "absolute", left: (x1 + x2) / 2 - 15, top: y - 15, width: 30, height: 30, borderRadius: "50%", background: "#fff", border: `2px solid ${MAKE}`, display: "grid", placeItems: "center", ...pop(prog(p, 0.6, 1)) }}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
            <path d="M1 2h12L8.5 7.5V12L5.5 10.5V7.5z" fill={MAKE} />
          </svg>
        </span>
      )}
    </>
  );
}

function Panel({ title, tool, color, children, p }: { title: string; tool: Tool; color: string; children: ReactNode; p: number }) {
  if (p <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        right: 16,
        top: 14,
        width: 400,
        padding: "16px 18px 18px",
        borderRadius: 14,
        background: "#fff",
        boxShadow: "0 20px 50px rgba(41,29,112,.22)",
        display: "grid",
        gap: 12,
        zIndex: 5,
        opacity: p,
        transform: `translateX(${(1 - p) * 30}px)`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, paddingBottom: 10, borderBottom: `3px solid ${color}` }}>
        <Glyph tool={tool} size={26} />
        <b style={{ fontSize: 16 }}>{title}</b>
      </div>
      {children}
    </div>
  );
}

function Field({ label, children, hl }: { label: string; children: ReactNode; hl?: boolean }) {
  return (
    <label style={{ display: "grid", gap: 5, fontSize: 12, fontWeight: 600, color: "#55516a" }}>
      {label}
      <span
        style={{
          minHeight: 34,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 4,
          padding: "7px 10px",
          borderRadius: 8,
          border: `1px solid ${hl ? MAKE : "#d8d5e6"}`,
          boxShadow: hl ? `0 0 0 3px ${MAKE}22` : undefined,
          fontSize: 13,
          fontWeight: 400,
          color: INK,
          fontFamily: "var(--axr-code, ui-monospace, monospace)",
        }}
      >
        {children}
      </span>
    </label>
  );
}

/** Un dato «mapeado» de otro módulo, como las pastillas de colores de Make. */
function Pill({ n, label, color, p = 1 }: { n: number; label: string; color: string; p?: number }) {
  if (p <= 0) return null;
  return (
    <span style={{ display: "inline-flex", gap: 4, padding: "2px 8px", borderRadius: 999, background: color, color: "#fff", fontSize: 11, fontWeight: 700, fontFamily: "var(--axr-sans, Inter, sans-serif)", ...pop(p) }}>
      <i style={{ fontStyle: "normal", opacity: 0.75 }}>{n}.</i>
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

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Automatiza tu administración: facturas, emails y documentos".split(" ");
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
          stroke="url(#aa-ring)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - ring)}
          transform="rotate(-90 150 150)"
        />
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
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · IA
        </span>
        <h1 style={{ fontSize: 54 }}>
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
  const marked = t > 5800;
  const sorted = t > 10500;
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={70} w={600} h={520} url="mail.google.com · Lumen" style={rise(inn(t, 0, 700), 40)}>
        <GmailShell counts={sorted ? { facturas: 3 } : undefined}>
          {INBOX.map((m, i) => {
            const hl = marked && m.inv;
            return (
              <MailRow
                key={m.subject}
                m={m}
                hl={hl && !sorted}
                dim={sorted && !m.inv}
                chips={hl ? <Chip label="facturas" /> : null}
                style={rise(inn(t, 300 + i * 160, 400), 8)}
              />
            );
          })}
        </GmailShell>
      </AppWindow>
      <AppWindow x={670} y={46} w={580} h={300} url="drive.google.com" style={{ ...rise(inn(t, 10000, 600), 30) }}>
        <DriveShell
          path={["Administración", "Facturas recibidas 2026"]}
          t={t}
          items={INV.map((x, i) => ({ name: fileName(x), kind: "pdf" as const, at: 11000 + i * 900 }))}
        />
      </AppWindow>
      <AppWindow x={670} y={372} w={580} h={250} url="docs.google.com/spreadsheets" style={{ ...rise(inn(t, 15200, 600), 30) }}>
        <Sheet small rows={INV.map(logRow)} t={t} rowAt={[16000, 16700, 17400]} />
      </AppWindow>
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden>
        <path
          d="M560 330 C 620 330, 620 200, 680 200"
          stroke="#3fd6c0"
          strokeWidth="3"
          fill="none"
          strokeDasharray="8 8"
          strokeDashoffset={-t / 30}
          opacity={window_(t, 10500, 22000)}
        />
      </svg>
      <div className="axr-vs__badge" style={{ left: 380, top: 610, width: 300, ...pop(inn(t, 18400, 520)) }}>
        <Glyph tool="gmail" size={30} />
        <span>
          <b>Borrador para la gestoría</b>
          <small>cada lunes a las 9:00 · lo envías tú</small>
        </span>
        <i>✓</i>
      </div>
    </div>
  );
}

// ── 03 · Las herramientas ─────────────────────────────────
function Herramientas({ t }: SceneProps) {
  const tools = [
    { tool: "gmail" as const, name: "Gmail", role: "Donde llegan las facturas", at: 3800, x: 230 },
    { tool: "drive" as const, name: "Google Drive", role: "Carpetas y hoja de registro", at: 7000, x: 560 },
    { tool: "make" as const, name: "Make", role: "Une las dos y trabaja por ti", at: 11000, x: 890 },
  ];
  const flow = prog(t, 4400, 12500);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 herramientas · <em>0 € para empezar</em>
      </h2>
      <svg className="axr-vs__flow" width="1280" height="720" aria-hidden>
        <path
          d="M310 380 C 400 300, 480 300, 640 380 S 880 460, 970 380"
          stroke="rgba(63,214,192,.55)"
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
          <small>{x.tool === "make" ? "Plan gratuito · con límites" : "Plan gratuito"}</small>
        </div>
      ))}
      <div className="axr-vs__rule" style={{ ...rise(inn(t, 12200)), left: 470, bottom: 90, maxWidth: 340 }}>
        <b>Sin IA de pago</b> Todo esto funciona con reglas. La IA, si la quieres, es un extra opcional.
      </div>
    </div>
  );
}

// ── 04 · Las cuentas ──────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { tool: "gmail" as const, title: "Cuenta de Google", detail: "Gmail + Drive · 15 GB gratis compartidos", at: 3500 },
    { tool: "make" as const, title: "Make (plan gratuito)", detail: "make.com · límite mensual de operaciones", at: 8000 },
    { tool: "shield" as const, title: "Verificación en dos pasos", detail: "En Google y en Make: aquí van datos fiscales", at: 13000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={rise(inn(t, 0, 600), 30)}>
        <span className="axr-vs__card-kicker" style={{ color: TEAL }}>
          Preparación · 1 de 2
        </span>
        <h3>Ten estas cuentas abiertas</h3>
        <ul>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={rise(inn(t, 500 + i * 300), 12)} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                <Glyph tool={it.tool} size={34} />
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
          [1500, [900, 620]],
          [3300, [392, 268]],
          [7700, [392, 268]],
          [8100, [392, 356]],
          [12700, [392, 356]],
          [13100, [392, 444]],
          [15500, [620, 580]],
        ]}
        clicks={[3500, 8300, 13200]}
      />
    </div>
  );
}

// ── 05 · La estructura en Drive ───────────────────────────
function Carpetas({ t }: SceneProps) {
  const inside = t > 5200;
  const sheetOpen = t > 11000;
  return (
    <div className="axr-vs axr-vs--soft">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [14000, [640, 360, 1]],
          [15000, [900, 230, 1.5]],
          [19000, [900, 230, 1.5]],
          [19800, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url={sheetOpen ? "docs.google.com/spreadsheets" : "drive.google.com/drive/my-drive"}>
          {!sheetOpen ? (
            <DriveShell
              path={inside ? ["Mi unidad", "Administración"] : ["Mi unidad"]}
              t={t}
              items={
                inside
                  ? [
                      { name: "Facturas recibidas 2026", kind: "folder", at: 6200 },
                      { name: "Facturas emitidas 2026", kind: "folder", at: 7200 },
                      { name: "Registro de facturas", kind: "sheet", at: 9800, hl: t > 9800 },
                    ]
                  : [
                      { name: "Clientes", kind: "folder", at: 0 },
                      { name: "Propuestas", kind: "folder", at: 0 },
                      { name: "Administración", kind: "folder", at: 2600, hl: true },
                    ]
              }
            />
          ) : (
            <Sheet rows={[]} t={t} rowAt={[]} headAt={11400} hlCols={t > 14500 ? [5, 6] : []} />
          )}
        </AppWindow>
        {t > 1200 && t < 3200 && (
          <div style={{ position: "absolute", left: 470, top: 240, width: 340, padding: 20, borderRadius: 12, background: "#fff", boxShadow: "0 20px 50px rgba(0,0,0,.2)", display: "grid", gap: 12, ...pop(inn(t, 1200, 300)), zIndex: 10 }}>
            <b style={{ fontSize: 17, fontWeight: 500 }}>Nueva carpeta</b>
            <span style={{ padding: "9px 10px", borderRadius: 6, border: "2px solid #1a73e8", fontSize: 14 }}>
              {typed("Administración", t, 1400, 14)}
              <Caret t={t} color="#1a73e8" />
            </span>
            <span style={{ justifySelf: "end", color: "#1a73e8", fontWeight: 700 }}>Crear</span>
          </div>
        )}
        <div className="axr-vs__badge" style={{ left: 960, top: 520, width: 250, ...pop(window_(t, 3000, 9000)) }}>
          <Glyph tool="shield" size={28} />
          <span>
            <b>Privada</b>
            <small>solo tú, y más tarde la gestoría</small>
          </span>
        </div>
        <Cursor
          t={t}
          path={[
            [400, [700, 600]],
            [1000, [282, 152]],
            [3000, [282, 152]],
            [4600, [400, 303]],
            [6000, [600, 500]],
            [9200, [282, 152]],
            [10600, [420, 340]],
            [12000, [700, 560]],
          ]}
          clicks={[1100, 4800, 9400, 10700]}
        />
      </Camera>
      <Toast t={t} at={15000} until={19000} x={430} y={640}>
        Importe y Revisado: los rellena una persona
      </Toast>
      <Turn t={t} at={19500} min={4} />
    </div>
  );
}

// ── 06 · El filtro de Gmail ───────────────────────────────
function GmailFiltro({ t }: SceneProps) {
  const dialog = window_(t, 3400, 16000, 300);
  const applied = t > 15600;
  const q = typed(GMAIL_QUERY, t, 7200, 24);
  const checks = ["Omitir Recibidos (archivar)", "Aplicar la etiqueta: facturas", "No enviarlo nunca a spam", "Aplicar el filtro a las conversaciones que coinciden"];
  const checkAt = [99999, 12800, 13600, 14400];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="mail.google.com/mail/#settings/filters">
        <GmailShell side={applied ? "facturas" : "Recibidos"} counts={applied ? { facturas: 3 } : undefined}>
          {(applied ? INBOX.filter((m) => m.inv) : INBOX).map((m, i) => (
            <MailRow key={m.subject} m={m} chips={applied && m.inv ? <Chip label="facturas" style={pop(inn(t, 15800 + i * 250, 400))} /> : null} />
          ))}
        </GmailShell>
      </AppWindow>
      {dialog > 0 && (
        <div
          style={{
            position: "absolute",
            left: 340,
            top: 120,
            width: 600,
            padding: "20px 24px",
            borderRadius: 14,
            background: "#fff",
            boxShadow: "0 24px 70px rgba(0,0,0,.28)",
            display: "grid",
            gap: 12,
            fontSize: 14,
            zIndex: 10,
            opacity: dialog,
            transform: `scale(${0.95 + dialog * 0.05})`,
          }}
        >
          <small style={{ color: "#5f6368" }}>Configuración › Filtros y direcciones bloqueadas › Crear un filtro</small>
          {t < 11800 ? (
            <>
              {["De", "Para", "Asunto"].map((l) => (
                <div key={l} style={{ display: "flex", gap: 12, alignItems: "center", borderBottom: "1px solid #e0e0e0", padding: "6px 0" }}>
                  <span style={{ width: 160, color: "#5f6368" }}>{l}</span>
                </div>
              ))}
              <div style={{ display: "flex", gap: 12, alignItems: "center", borderBottom: "2px solid #1a73e8", padding: "6px 0" }}>
                <span style={{ width: 160, color: "#5f6368", flex: "none" }}>Contiene las palabras</span>
                <span style={{ fontFamily: "var(--axr-code, ui-monospace, monospace)", fontSize: 13 }}>
                  {q}
                  {t > 7000 && !typingDone(GMAIL_QUERY, t, 7200, 24) && <Caret t={t} color="#1a73e8" />}
                </span>
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "center", padding: "6px 0" }}>
                <span style={{ width: 160, color: "#5f6368" }}>Tiene archivos adjuntos</span>
                <span style={{ width: 16, height: 16, borderRadius: 3, background: t > 10200 ? "#1a73e8" : "#fff", border: "2px solid #1a73e8", color: "#fff", fontSize: 11, display: "grid", placeItems: "center" }}>
                  {t > 10200 ? "✓" : ""}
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
                  <div key={c} style={{ display: "flex", gap: 10, alignItems: "center", fontWeight: on ? 700 : 400, ...rise(inn(t, 11800 + i * 120, 300), 6) }}>
                    <span style={{ width: 16, height: 16, borderRadius: 3, background: on ? "#1a73e8" : "#fff", border: "2px solid #1a73e8", color: "#fff", fontSize: 11, display: "grid", placeItems: "center" }}>{on ? "✓" : ""}</span>
                    {c}
                  </div>
                );
              })}
              <span style={{ justifySelf: "end", padding: "8px 18px", borderRadius: 999, background: "#0b57d0", color: "#fff", fontWeight: 700 }}>Crear filtro</span>
            </>
          )}
        </div>
      )}
      <Spot t={t} at={7000} until={11200} x={540} y={300} w={390} h={34} r={6} />
      <Toast t={t} at={15600} until={19000} x={620} y={600} tone="ok">
        ✓ Filtro creado · 3 conversaciones etiquetadas
      </Toast>
      <Cursor
        t={t}
        path={[
          [500, [900, 500]],
          [3000, [1160, 120]],
          [4200, [700, 310]],
          [9800, [700, 310]],
          [10200, [517, 352]],
          [11300, [860, 412]],
          [12600, [365, 268]],
          [14400, [365, 326]],
          [15200, [880, 380]],
          [17000, [900, 560]],
        ]}
        clicks={[3200, 4400, 10200, 11400, 12800, 13600, 14400, 15300]}
      />
      <Turn t={t} at={18000} min={3} />
    </div>
  );
}

// ── 07 · Nuevo escenario en Make ──────────────────────────
function MakeEscenario({ t }: SceneProps) {
  const picker = window_(t, 4000, 8600, 300);
  const placed = t > 7600;
  const conn = window_(t, 8600, 14800, 300);
  const cfg = inn(t, 14800, 400);
  const q = typed(WATCH_QUERY, t, 16000, 18);
  const watch = { ...M_WATCH, at: 7600 };
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="make.com · Facturas a Drive" style={rise(inn(t, 0, 600), 30)}>
        <MakeShell
          name="Facturas a Drive"
          panel={
            <Panel title="Gmail · Watch emails" tool="gmail" color={CORAL} p={cfg}>
              <Field label="Conexión">Google · lumen.admin@…</Field>
              <Field label="Tipo de filtro">Búsqueda de Gmail</Field>
              <Field label="Criterio de búsqueda" hl={t > 16000}>
                {q}
                {t > 16000 && !typingDone(WATCH_QUERY, t, 16000, 18) && <Caret t={t} color={MAKE} />}
              </Field>
              <Field label="Número máximo de resultados">5</Field>
            </Panel>
          }
        >
          {!placed && (
            <div style={{ position: "absolute", left: 120 - 46, top: 190 - 46, width: 92, height: 92, borderRadius: "50%", border: `3px dashed ${MAKE}`, display: "grid", placeItems: "center", color: MAKE, fontSize: 42, fontWeight: 300, ...pop(inn(t, 600, 500)) }}>
              ＋
            </div>
          )}
          <ModuleNode m={watch} t={t} pulse={t > 14800} />
          {picker > 0 && (
            <div style={{ position: "absolute", left: 210, top: 70, width: 300, padding: 14, borderRadius: 12, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.25)", display: "grid", gap: 6, opacity: picker, zIndex: 6 }}>
              <span style={{ padding: "8px 10px", borderRadius: 8, background: "#f4f2f9", color: "#6c6880" }}>{typed("Gmail", t, 4300, 10) || "Buscar app"}</span>
              {t > 5300 ? (
                ["Watch emails", "Iterate attachments", "Send an email", "Create a draft"].map((x, i) => (
                  <span key={x} style={{ padding: "8px 10px", borderRadius: 8, background: i === 0 && t > 6600 ? `${MAKE}1a` : undefined, fontWeight: i === 0 ? 700 : 400, ...rise(inn(t, 5300 + i * 100, 300), 6) }}>
                    <Glyph tool="gmail" size={16} /> {x}
                    {i === 0 && <small style={{ marginLeft: 6, color: MAKE }}>disparador</small>}
                  </span>
                ))
              ) : null}
            </div>
          )}
          {conn > 0 && (
            <div style={{ position: "absolute", left: 230, top: 110, width: 380, padding: 20, borderRadius: 12, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.25)", display: "grid", gap: 12, opacity: conn, zIndex: 6 }}>
              <b style={{ fontSize: 16 }}>Crear una conexión</b>
              <span style={{ fontSize: 12, color: "#6c6880" }}>Make te llevará a Google para que des permiso. Según tu tipo de cuenta pueden pedirse pasos extra: sigue la guía de Make.</span>
              <span style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, border: "1px solid #d8d5e6" }}>
                <Glyph tool="gmail" size={20} /> {t > 11800 ? "Conectado ✓" : "Iniciar sesión con Google"}
              </span>
              <span style={{ justifySelf: "end", padding: "8px 16px", borderRadius: 8, background: t > 11800 ? TEAL : MAKE, color: "#fff", fontWeight: 700 }}>{t > 11800 ? "Guardado" : "Guardar"}</span>
            </div>
          )}
        </MakeShell>
      </AppWindow>
      <Spot t={t} at={16000} until={21500} x={824} y={268} w={376} h={36} r={8} />
      <Cursor
        t={t}
        path={[
          [400, [800, 560]],
          [2000, [180, 290]],
          [3800, [180, 290]],
          [4400, [400, 120]],
          [6400, [400, 200]],
          [8800, [400, 200]],
          [10600, [520, 300]],
          [12400, [690, 362]],
          [14400, [180, 290]],
          [15600, [980, 286]],
          [21000, [1000, 330]],
        ]}
        clicks={[3900, 6600, 10800, 12600, 14600, 15800]}
      />
    </div>
  );
}

// ── 08 · Iterador y filtro de PDF ─────────────────────────
function MakeAdjuntos({ t }: SceneProps) {
  const watch = { ...M_WATCH, at: -1 };
  const iter = { ...M_ITER, at: 3600 };
  const att = [
    { name: "invoice-4471.pdf", pdf: true },
    { name: "logo-firma.png", pdf: false },
    { name: "banner.png", pdf: false },
  ];
  const cfg = window_(t, 9200, 14400, 300);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="make.com · Facturas a Drive">
        <MakeShell
          name="Facturas a Drive"
          panel={
            <Panel title="Configurar un filtro" tool="tools" color={MAKE} p={cfg}>
              <Field label="Etiqueta">Solo PDF</Field>
              <Field label="Condición">
                <Pill n={2} label="File name" color={CORAL} p={inn(t, 10400, 300)} />
              </Field>
              <Field label="Operador">Texto · Contiene (sin distinguir mayúsculas)</Field>
              <Field label="Valor" hl>
                {typed(".pdf", t, 11800, 8)}
              </Field>
            </Panel>
          }
        >
          <ModuleNode m={watch} t={t} />
          <ModLink a={M_WATCH.x} b={M_ITER.x} t={t} at={3200} />
          <ModuleNode m={iter} t={t} count={t > 6000 ? 3 : undefined} />
          <ModLink a={M_ITER.x} b={M_DRIVE.x} t={t} at={8400} filter flow={t > 14500} />
          {/* Los paquetes: uno por adjunto */}
          {att.map((a, i) => {
            const p = inn(t, 5000 + i * 500, 500);
            if (p <= 0) return null;
            const go = prog(t, 14500 + i * 600, 16200 + i * 600);
            const stop = !a.pdf && go > 0.5;
            const x = 270 + go * (a.pdf ? 180 : 90);
            const y = 300 + i * 52;
            return (
              <div
                key={a.name}
                style={{
                  position: "absolute",
                  left: x,
                  top: y,
                  padding: "6px 12px",
                  borderRadius: 8,
                  background: "#fff",
                  border: `2px solid ${stop ? CORAL : a.pdf && go > 0.9 ? TEAL : "#d8d5e6"}`,
                  fontSize: 12,
                  fontFamily: "var(--axr-code, ui-monospace, monospace)",
                  boxShadow: "0 6px 16px rgba(41,29,112,.12)",
                  opacity: stop ? 0.55 : 1,
                  ...rise(p, 10),
                }}
              >
                {a.name} {stop ? <b style={{ color: CORAL }}>✕</b> : a.pdf && go > 0.9 ? <b style={{ color: TEAL }}>✓</b> : null}
              </div>
            );
          })}
          <div style={{ position: "absolute", left: 250, top: 264, fontSize: 11, color: "#6c6880", fontWeight: 700, opacity: inn(t, 5000, 400) }}>1 paquete por adjunto</div>
        </MakeShell>
      </AppWindow>
      <Toast t={t} at={16600} until={20600} x={380} y={600} tone="ok">
        ✓ Solo pasa el PDF · firmas y logos se quedan fuera
      </Toast>
      <Cursor
        t={t}
        path={[
          [400, [700, 560]],
          [2600, [360, 290]],
          [3500, [360, 290]],
          [8600, [450, 290]],
          [9000, [450, 290]],
          [10200, [960, 300]],
          [11600, [960, 402]],
          [14000, [700, 520]],
        ]}
        clicks={[3600, 9000, 10300, 11700]}
      />
    </div>
  );
}

// ── 09 · Subir a Drive con nombre ordenado ────────────────
function MakeDrive({ t }: SceneProps) {
  const drive = { ...M_DRIVE, at: 600 };
  const cfg = window_(t, 2600, 13600, 300);
  const list = inn(t, 13800, 500);
  const preview = fileName(INV[2]);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="make.com · Facturas a Drive">
        <MakeShell
          name="Facturas a Drive"
          panel={
            <Panel title="Google Drive · Upload a file" tool="drive" color={AMBER} p={cfg}>
              <Field label="Conexión">Google · lumen.admin@…</Field>
              <Field label="Carpeta" hl={t > 4000 && t < 8000}>
                {t > 4400 ? "/Administración/Facturas recibidas 2026" : ""}
              </Field>
              <Field label="Nombre del archivo" hl={t > 8000}>
                <Pill n={1} label="Date · YYYY-MM-DD" color={CORAL} p={inn(t, 8600, 300)} />
                {t > 9200 ? "_" : ""}
                <Pill n={1} label="From: name" color={CORAL} p={inn(t, 9600, 300)} />
                {t > 10200 ? "_" : ""}
                <Pill n={2} label="File name" color={CORAL} p={inn(t, 10600, 300)} />
              </Field>
              <Field label="Datos">
                <Pill n={2} label="Data" color={CORAL} p={inn(t, 11600, 300)} />
              </Field>
              <small style={{ color: "#6c6880", fontSize: 11, opacity: inn(t, 11800, 400) }}>
                Vista previa: <b style={{ color: INK }}>{preview}</b>
              </small>
            </Panel>
          }
        >
          <ModuleNode m={{ ...M_WATCH, at: -1 }} t={t} />
          <ModLink a={M_WATCH.x} b={M_ITER.x} t={t} at={-1000} />
          <ModuleNode m={{ ...M_ITER, at: -1 }} t={t} />
          <ModLink a={M_ITER.x} b={M_DRIVE.x} t={t} at={-1000} filter />
          <ModuleNode m={drive} t={t} pulse={t > 2600 && t < 13600} />
        </MakeShell>
      </AppWindow>
      {list > 0 && (
        <AppWindow x={640} y={170} w={600} h={400} url="drive.google.com" style={{ ...rise(list, 30), zIndex: 12 }}>
          <DriveShell
            path={["Administración", "Facturas recibidas 2026"]}
            t={t}
            items={[
              { name: "2026-10-03_nubaria-hosting_NB-2104.pdf", kind: "pdf", at: 14000 },
              { name: "2026-10-31_coral-coworking_recibo-octubre.pdf", kind: "pdf", at: 14200 },
              { name: "2026-11-02_tilo-software_invoice-4390.pdf", kind: "pdf", at: 14400 },
              { name: fileName(INV[0]), kind: "pdf", at: 14600 },
              { name: fileName(INV[1]), kind: "pdf", at: 14800 },
              { name: fileName(INV[2]), kind: "pdf", at: 15000, hl: true },
            ]}
          />
        </AppWindow>
      )}
      <div className="axr-vs__rule" style={{ ...rise(inn(t, 15400)), opacity: window_(t, 15400, 20500) }}>
        <b>La regla</b> Fecha delante, en formato AAAA-MM-DD. Así se ordena sola.
      </div>
      <Cursor
        t={t}
        path={[
          [300, [700, 560]],
          [1800, [540, 290]],
          [2600, [540, 290]],
          [4000, [1000, 330]],
          [8000, [1000, 330]],
          [8400, [960, 400]],
          [11000, [1060, 400]],
          [13000, [700, 560]],
        ]}
        clicks={[2400, 4200, 8600, 9600, 10600, 11600]}
        hidden={t > 13600}
      />
      <Turn t={t} at={19000} min={10} />
    </div>
  );
}

// ── 10 · Una fila en el registro ──────────────────────────
function MakeSheet({ t }: SceneProps) {
  const sheet = { ...M_SHEET, at: 500 };
  const cfg = inn(t, 2400, 400);
  const maps: { col: string; n: number; label: string; color: string; at: number }[] = [
    { col: "Fecha (A)", n: 1, label: "Date", color: CORAL, at: 4200 },
    { col: "Proveedor (B)", n: 1, label: "From: name", color: CORAL, at: 5800 },
    { col: "Asunto (C)", n: 1, label: "Subject", color: CORAL, at: 7400 },
    { col: "Archivo (D)", n: 3, label: "Name", color: AMBER, at: 8800 },
    { col: "Enlace (E)", n: 3, label: "Web view link", color: AMBER, at: 10400 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [3200, [640, 360, 1]],
          [4200, [960, 380, 1.35]],
          [13600, [960, 380, 1.35]],
          [14600, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url="make.com · Facturas a Drive">
          <MakeShell
            name="Facturas a Drive"
            panel={
              <Panel title="Google Sheets · Add a row" tool="sheets" color={GREEN} p={cfg}>
                <Field label="Hoja">Registro de facturas · Hoja 1</Field>
                {maps.map((m) => (
                  <Field key={m.col} label={m.col} hl={t > m.at - 400 && t < m.at + 900}>
                    <Pill n={m.n} label={m.label} color={m.color} p={inn(t, m.at, 300)} />
                  </Field>
                ))}
                <Field label="Importe (F)" hl={t > 14500 && t < 19500}>
                  <span style={{ color: "#a7a3b8" }}>vacío · lo rellena una persona</span>
                </Field>
                <Field label="Revisado (G)" hl={t > 14500 && t < 19500}>
                  <span style={{ color: "#a7a3b8" }}>vacío</span>
                </Field>
              </Panel>
            }
          >
            <ModuleNode m={{ ...M_WATCH, at: -1 }} t={t} />
            <ModLink a={M_WATCH.x} b={M_ITER.x} t={t} at={-1000} />
            <ModuleNode m={{ ...M_ITER, at: -1 }} t={t} />
            <ModLink a={M_ITER.x} b={M_DRIVE.x} t={t} at={-1000} filter />
            <ModuleNode m={{ ...M_DRIVE, at: -1 }} t={t} />
            <ModLink a={M_DRIVE.x} b={M_SHEET.x} t={t} at={200} />
            <ModuleNode m={sheet} t={t} pulse={t > 2400} />
          </MakeShell>
        </AppWindow>
        <Cursor
          t={t}
          path={[
            [300, [600, 560]],
            [1800, [720, 290]],
            [2600, [720, 290]],
            [4000, [1000, 470]],
            [5600, [1000, 532]],
            [7200, [1000, 594]],
            [8600, [1000, 640]],
            [10200, [1000, 680]],
            [13000, [900, 640]],
          ]}
          clicks={[2200, 4200, 5800, 7400, 8800, 10400]}
        />
      </Camera>
      <Toast t={t} at={11000} until={14000} x={120} y={600}>
        El enlace sale del módulo de Drive: abre el PDF recién subido
      </Toast>
    </div>
  );
}

// ── 11 · Etiqueta «procesada» y primera prueba ────────────
function MakeEtiqueta({ t }: SceneProps) {
  const label = { ...M_LABEL, at: 500 };
  const cfg = window_(t, 2600, 8800, 300);
  const running = t > 9300 && t < 12500;
  const mods = [M_WATCH, M_ITER, M_DRIVE, M_SHEET, M_LABEL];
  const counts = [1, 1, 1, 1, 1];
  const okAt = (i: number) => 9800 + i * 550;
  const out = inn(t, 13200, 500);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="make.com · Facturas a Drive">
        <MakeShell
          name="Facturas a Drive"
          running={running}
          panel={
            <Panel title="Gmail · Añadir etiqueta" tool="gmail" color={CORAL} p={cfg}>
              <Field label="Email">
                <Pill n={1} label="Message ID" color={CORAL} p={inn(t, 3400, 300)} />
              </Field>
              <Field label="Etiquetas que añadir" hl={t > 4000}>
                <Chip label={typed("procesada", t, 4400, 14)} tone={MAKE} />
              </Field>
            </Panel>
          }
        >
          {mods.slice(0, 4).map((m, i) => (
            <ModuleNode key={m.key} m={{ ...m, at: -1 }} t={t} state={t > okAt(i) ? "ok" : undefined} count={t > okAt(i) ? counts[i] : undefined} />
          ))}
          <ModLink a={M_WATCH.x} b={M_ITER.x} t={t} at={-1000} flow={running} />
          <ModLink a={M_ITER.x} b={M_DRIVE.x} t={t} at={-1000} filter flow={running} />
          <ModLink a={M_DRIVE.x} b={M_SHEET.x} t={t} at={-1000} flow={running} />
          <ModLink a={M_SHEET.x} b={M_LABEL.x} t={t} at={200} flow={running} />
          <ModuleNode m={label} t={t} pulse={t > 2600 && t < 8800} state={t > okAt(4) ? "ok" : undefined} count={t > okAt(4) ? 1 : undefined} />
          {out > 0 && (
            <div style={{ position: "absolute", left: 430, top: 300, width: 300, padding: "12px 14px", borderRadius: 12, background: "#fff", boxShadow: "0 14px 34px rgba(41,29,112,.2)", display: "grid", gap: 6, fontSize: 12, zIndex: 4, ...rise(out, 12) }}>
              <b style={{ fontSize: 13 }}>Google Drive · Salida</b>
              <span>Name: <b style={{ fontFamily: "var(--axr-code, ui-monospace, monospace)" }}>{fileName(INV[2])}</b></span>
              <span>Web view link: <b style={{ color: "#1a73e8" }}>drive.google.com/file/…</b></span>
            </div>
          )}
        </MakeShell>
      </AppWindow>
      <Toast t={t} at={13800} until={17800} x={760} y={600} tone="ok">
        ✓ 1 factura guardada, apuntada y etiquetada
      </Toast>
      <Cursor
        t={t}
        path={[
          [300, [700, 560]],
          [2000, [900, 290]],
          [2700, [900, 290]],
          [4000, [1000, 400]],
          [7800, [1000, 400]],
          [8800, [140, 625]],
          [10500, [140, 625]],
          [12500, [600, 520]],
        ]}
        clicks={[2400, 4200, 9100]}
      />
      <Turn t={t} at={18000} min={5} />
    </div>
  );
}

// ── 12 · El resumen de los lunes ──────────────────────────
function Resumen({ t }: SceneProps) {
  const sched: Mod = { key: "sched", tool: "clock", title: "Programación", sub: "Lunes · 9:00", x: 120, at: 1800, color: MAKE };
  const search: Mod = { key: "search", tool: "sheets", title: "Google Sheets", sub: "Search rows", x: 320, at: 4400, color: GREEN };
  const agg: Mod = { key: "agg", tool: "tools", title: "Text aggregator", sub: "Una línea por factura", x: 520, at: 9600, color: "#5b5670" };
  const draft: Mod = { key: "draft", tool: "gmail", title: "Gmail", sub: "Create a draft", x: 720, at: 14600, color: CORAL };
  const lines = INV.map((x) => `${x.date} · ${x.from} · ${fileName(x).slice(0, 26)}… · enlace`);
  const mailP = inn(t, 15200, 500);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="make.com · Resumen para la gestoría">
        <MakeShell name="Resumen para la gestoría">
          <ModuleNode m={sched} t={t} pulse={t > 1800 && t < 4400} />
          <ModLink a={sched.x} b={search.x} t={t} at={4000} />
          <ModuleNode m={search} t={t} pulse={t > 4400 && t < 9500} count={t > 7200 ? 3 : undefined} />
          <ModLink a={search.x} b={agg.x} t={t} at={9200} />
          <ModuleNode m={agg} t={t} pulse={t > 9600 && t < 14500} count={t > 12000 ? 1 : undefined} />
          <ModLink a={agg.x} b={draft.x} t={t} at={14200} />
          <ModuleNode m={draft} t={t} />
          <div style={{ position: "absolute", left: 220, top: 320, padding: "8px 12px", borderRadius: 10, background: "#fff", fontSize: 12, boxShadow: "0 10px 24px rgba(41,29,112,.15)", ...rise(window_(t, 5400, 9400), 10) }}>
            Filtro: <b>Fecha</b> en los <b>últimos 7 días</b>
          </div>
          {t > 10200 && t < 15000 && (
            <div style={{ position: "absolute", left: 380, top: 300, width: 400, padding: "10px 12px", borderRadius: 10, background: "#fff", fontSize: 11.5, boxShadow: "0 10px 24px rgba(41,29,112,.15)", display: "grid", gap: 4, fontFamily: "var(--axr-code, ui-monospace, monospace)" }}>
              {lines.map((l, i) => (
                <span key={l} style={rise(inn(t, 10400 + i * 500, 300), 6)}>
                  {l}
                </span>
              ))}
            </div>
          )}
        </MakeShell>
      </AppWindow>
      {mailP > 0 && (
        <div style={{ position: "absolute", left: 640, top: 150, width: 560, borderRadius: 14, background: "#fff", boxShadow: "0 30px 70px rgba(0,0,0,.4)", overflow: "hidden", fontSize: 13, zIndex: 12, ...rise(mailP, 30) }}>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 16px", background: "#f2f6fc", fontWeight: 700 }}>
            <span>Borrador</span>
            <Chip label="no se envía solo" tone={CORAL} />
          </div>
          <div style={{ padding: "10px 16px", borderBottom: "1px solid #eee", color: "#5f6368" }}>Para: gestoria@ejemplo.com</div>
          <div style={{ padding: "10px 16px", borderBottom: "1px solid #eee" }}>Facturas de la semana · Lumen</div>
          <div style={{ padding: "12px 16px", display: "grid", gap: 5, lineHeight: 1.4 }}>
            <span>Hola,</span>
            <span>Estas son las facturas recibidas en Lumen durante la última semana.</span>
            {lines.map((l, i) => (
              <span key={l} style={{ fontFamily: "var(--axr-code, ui-monospace, monospace)", fontSize: 11.5, color: "#3c4043", ...rise(inn(t, 16000 + i * 300, 300), 6) }}>
                · {l}
              </span>
            ))}
            <span>Si falta alguna o hay algo que no cuadra, dínoslo.</span>
          </div>
          <div style={{ padding: "10px 16px 14px" }}>
            <span style={{ padding: "8px 18px", borderRadius: 999, background: "#0b57d0", color: "#fff", fontWeight: 700 }}>Enviar (lo pulsas tú)</span>
          </div>
        </div>
      )}
      <Turn t={t} at={20000} min={5} />
    </div>
  );
}

// ── 13 · Programar y avisos ───────────────────────────────
function Programar({ t }: SceneProps) {
  const on = t > 3600;
  const hourly = t > 10400;
  const ops = Math.round(track(t, [
    [7500, 2900],
    [10400, 2900],
    [11600, 720],
  ]));
  const notify = t > 14600;
  const toggle = (v: boolean) => (
    <span style={{ position: "relative", width: 46, height: 26, borderRadius: 13, background: v ? TEAL : "#cfcbe3", transition: "background .3s", flex: "none" }}>
      <i style={{ position: "absolute", top: 3, left: v ? 23 : 3, width: 20, height: 20, borderRadius: "50%", background: "#fff", transition: "left .3s" }} />
    </span>
  );
  const row: CSSProperties = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, padding: "14px 16px", borderRadius: 12, border: "1px solid #ebe9f4" };
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card" style={{ ...rise(inn(t, 0, 600), 30), left: 240, top: 80, width: 800 }}>
        <span className="axr-vs__card-kicker" style={{ color: MAKE }}>
          Make · Facturas a Drive
        </span>
        <h3>Que funcione sin ti</h3>
        <div style={{ display: "grid", gap: 12 }}>
          <div style={{ ...row, ...rise(inn(t, 2800), 10) }}>
            <span style={{ display: "grid" }}>
              <b>Escenario activo</b>
              <small style={{ color: "#6c6880" }}>{on ? "Encendido: vigila el correo por ti" : "Apagado"}</small>
            </span>
            {toggle(on)}
          </div>
          <div style={{ ...row, ...rise(inn(t, 6400), 10) }}>
            <span style={{ display: "grid" }}>
              <b>Cada cuánto mira el correo</b>
              <small style={{ color: "#6c6880" }}>Plan gratuito: como mínimo cada 15 minutos</small>
            </span>
            <span style={{ display: "flex", gap: 8 }}>
              {["Cada 15 min", "Cada hora"].map((x, i) => {
                const sel = hourly ? i === 1 : i === 0;
                return (
                  <span key={x} style={{ padding: "8px 14px", borderRadius: 999, border: `2px solid ${sel ? MAKE : "#e6e3ef"}`, background: sel ? `${MAKE}14` : "#fff", fontWeight: sel ? 800 : 500 }}>
                    {x}
                  </span>
                );
              })}
            </span>
          </div>
          <div style={{ ...row, background: "#faf9fe", ...rise(inn(t, 7800), 10) }}>
            <span style={{ display: "grid" }}>
              <b>Comprobaciones al mes (aprox.)</b>
              <small style={{ color: "#6c6880" }}>Cada vuelta gasta al menos una operación, aunque no haya facturas</small>
            </span>
            <b style={{ fontSize: 30, color: hourly ? TEAL : CORAL, fontVariantNumeric: "tabular-nums" }}>{ops.toLocaleString("es-ES")}</b>
          </div>
          <div style={{ ...row, ...rise(inn(t, 13000), 10), boxShadow: notify ? `0 0 0 2px ${TEAL}` : undefined }}>
            <span style={{ display: "grid" }}>
              <b>Avisos de error por email</b>
              <small style={{ color: "#6c6880" }}>Si un módulo falla, Make te escribe y guarda lo pendiente</small>
            </span>
            {toggle(notify)}
          </div>
        </div>
      </div>
      <Cursor
        t={t}
        path={[
          [600, [700, 640]],
          [3200, [990, 250]],
          [9800, [990, 250]],
          [10200, [975, 330]],
          [14000, [975, 330]],
          [14400, [990, 498]],
          [17000, [800, 620]],
        ]}
        clicks={[3500, 10300, 14500]}
      />
    </div>
  );
}

// ── 14 · Errores habituales ───────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "Vigilar toda la bandeja", fix: "Solo la etiqueta «facturas»" },
    { at: 8500, title: "Nombres sin fecha", fix: "AAAA-MM-DD delante" },
    { at: 13000, title: "Carpeta abierta a todos", fix: "Compartida solo con la gestoría" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 errores que vemos <em>siempre</em>
      </h2>
      {cards.map((c, i) => {
        const p = inn(t, c.at, 600);
        const fixed = prog(t, c.at + 2600, c.at + 3400);
        const ok = fixed > 0.5;
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 90 + i * 380, ...pop(p) }}>
            <span className="axr-vs__err-n" style={{ color: TEAL }}>
              0{i + 1}
            </span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock">
              {i === 0 && (
                <div style={{ display: "grid", gap: 6, width: "100%" }}>
                  {[0, 1, 2, 3, 4].map((k) => {
                    const inv = k === 1 || k === 3;
                    return <i key={k} style={{ display: "block", height: 18, borderRadius: 5, background: ok ? (inv ? TEAL : "#e3e1ec") : CORAL, opacity: ok && !inv ? 0.5 : 1, transition: "all .3s" }} />;
                  })}
                </div>
              )}
              {i === 1 && (
                <p style={{ fontSize: 14, fontFamily: "var(--axr-code, ui-monospace, monospace)", color: ok ? INK : "#8a8597" }}>
                  {ok ? "2026-12-02_tilo-software_invoice-4471.pdf" : "invoice.pdf"}
                </p>
              )}
              {i === 2 && (
                <div style={{ display: "grid", gap: 8, justifyItems: "center", fontSize: 14, fontWeight: 700 }}>
                  <Glyph tool={ok ? "shield" : "drive"} size={48} />
                  <span style={{ color: ok ? "#0b7a6b" : "#b3261e" }}>{ok ? "Restringido · gestoría" : "Cualquiera con el enlace"}</span>
                </div>
              )}
            </div>
            <span className={`axr-vs__err-tag${ok ? " is-ok" : ""}`}>{ok ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
    </div>
  );
}

// ── 15 · La prueba final ──────────────────────────────────
function Prueba({ t }: SceneProps) {
  const arrived = t > 5000;
  const processed = t > 19000;
  const split = inn(t, 12600, 700);
  const testMail: Mail = { from: TEST.from, subject: TEST.subject, day: "ahora", inv: true };
  const progress = prog(t, 9500, 12500);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={split > 0 ? 600 : 1200} h={split > 0 ? 340 : 600} url="mail.google.com" style={{ transition: "none" }}>
        <GmailShell side="Recibidos" counts={arrived ? { facturas: 4 } : undefined}>
          {arrived && (
            <MailRow
              m={testMail}
              hl={!processed}
              chips={
                <>
                  <Chip label="facturas" style={pop(inn(t, 6200, 400))} />
                  {processed && <Chip label="procesada" tone={MAKE} style={pop(inn(t, 19200, 400))} />}
                </>
              }
              style={rise(inn(t, 5000, 400), -12)}
            />
          )}
          {INBOX.slice(0, 4).map((m) => (
            <MailRow key={m.subject} m={m} />
          ))}
        </GmailShell>
      </AppWindow>
      {t < 5000 && (
        <div style={{ position: "absolute", right: 70, bottom: 60, width: 440, borderRadius: 14, background: "#fff", boxShadow: "0 30px 70px rgba(41,29,112,.3)", overflow: "hidden", fontSize: 13, zIndex: 10, ...rise(inn(t, 300, 500), 30) }}>
          <div style={{ padding: "10px 16px", background: "#f2f6fc", fontWeight: 700 }}>Mensaje nuevo</div>
          <div style={{ padding: "8px 16px", borderBottom: "1px solid #eee" }}>Para: {typed("lumen.admin@…", t, 800, 20)}</div>
          <div style={{ padding: "8px 16px", borderBottom: "1px solid #eee" }}>{typed(TEST.subject, t, 1800, 24)}</div>
          <div style={{ padding: "10px 16px", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ padding: "4px 10px", borderRadius: 6, border: "1px solid #dadce0", color: CORAL, fontWeight: 700, opacity: inn(t, 3000, 300) }}>PDF · {TEST.file}</span>
          </div>
          <div style={{ padding: "8px 16px 14px" }}>
            <span style={{ padding: "8px 18px", borderRadius: 999, background: "#0b57d0", color: "#fff", fontWeight: 700, display: "inline-block", transform: `scale(${t > 4200 && t < 4500 ? 0.92 : 1})` }}>Enviar</span>
          </div>
        </div>
      )}
      {t > 9300 && (
        <div style={{ position: "absolute", left: split > 0 ? 40 : 420, top: split > 0 ? 400 : 300, width: 600, padding: "16px 18px", borderRadius: 16, background: "#fff", boxShadow: "0 20px 60px rgba(41,29,112,.2)", display: "grid", gap: 10, zIndex: 11, ...rise(inn(t, 9300, 400), 14) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Glyph tool="make" size={26} />
            <b>Facturas a Drive</b>
            <small style={{ marginLeft: "auto", color: progress >= 1 ? TEAL : "#6c6880", fontWeight: 700 }}>{progress >= 1 ? "✓ Ejecución correcta" : "Ejecutando…"}</small>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {[M_WATCH, M_ITER, M_DRIVE, M_SHEET, M_LABEL].map((m, i) => {
              const ok = progress > (i + 1) / 5 - 0.01;
              return (
                <span key={m.key} style={{ flex: 1, display: "flex", alignItems: "center", gap: 6, padding: "6px 8px", borderRadius: 8, border: `2px solid ${ok ? TEAL : "#e6e3ef"}`, fontSize: 11 }}>
                  <Glyph tool={m.tool} size={16} />
                  {m.sub}
                </span>
              );
            })}
          </div>
        </div>
      )}
      {split > 0 && (
        <>
          <AppWindow x={670} y={30} w={570} h={320} url="drive.google.com" style={{ opacity: split, transform: `translateX(${(1 - split) * 60}px)` }}>
            <DriveShell
              path={["Administración", "Facturas recibidas 2026"]}
              t={t}
              items={[...INV.map((x) => ({ name: fileName(x), kind: "pdf" as const, at: 12800 })), { name: fileName(TEST), kind: "pdf", at: 13600, hl: true }]}
            />
          </AppWindow>
          <AppWindow x={670} y={380} w={570} h={260} url="docs.google.com/spreadsheets" style={{ opacity: split, transform: `translateX(${(1 - split) * 60}px)` }}>
            <Sheet small rows={[...INV.map(logRow), logRow(TEST)]} t={t} rowAt={[0, 0, 0, 15200]} />
          </AppWindow>
        </>
      )}
      <Keys t={t} at={4100} label="⌘ ↵" x={1000} y={360} />
      <Toast t={t} at={19400} until={24600} x={100} y={640} tone="ok">
        ✓ Etiquetado, guardado, apuntado y marcado como procesado
      </Toast>
    </div>
  );
}

// ── 16 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { k: "Resultado", v: "Facturas que se guardan, se nombran y se apuntan solas", tool: "make" as const },
    { k: "Plantilla", v: "Estructura de Drive, filtro de Gmail y los dos escenarios", tool: "drive" as const },
    { k: "Checklist", v: "Ocho comprobaciones, de la estructura a la privacidad", tool: "shield" as const },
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
          <b>Crea tu sistema de gestión de una empresa remota →</b>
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
  carpetas: Carpetas,
  "gmail-filtro": GmailFiltro,
  "make-escenario": MakeEscenario,
  "make-adjuntos": MakeAdjuntos,
  "make-drive": MakeDrive,
  "make-sheet": MakeSheet,
  "make-etiqueta": MakeEtiqueta,
  resumen: Resumen,
  programar: Programar,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};
