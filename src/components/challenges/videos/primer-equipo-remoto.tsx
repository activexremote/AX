"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, typed, typingDone } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { JOB_AD, OUT_OF_BAND_REPLY } from "@/lib/challenges/videos/primer-equipo-remoto";

// ══════════════════════════════════════════════════════════
//  Challenge 18 · Construye tu primer equipo remoto (PRO)
//  Las 20 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/primer-equipo-remoto.ts; las cifras son las que
//  calcula modelo-primer-equipo-remoto.xlsx (scripts/challenges/…/build.py).
//
//  Miro, Google Sheets, el procesador de texto, la calculadora salarial y la
//  calculadora de costes de empleo se dibujan con trazo propio y genérico:
//  sin logotipos, sin capturas y sin los colores de marca de nadie. Deel, en
//  particular, no lleva logotipo ni badge. «Tilde» y sus cifras son inventadas.
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const MUTED = "#6c6880";
const BLUE = "#1a73e8";
const BOARD = "#4262ff";
const AMBER = "#d97706";
const GREEN = "#0f9d8a";
const RED = "#b3261e";
const YELLOW_IN = "#fff4c2";
const PHASE = { 1: "#22a06b", 2: "#f2b705", 3: "#a5a3b5" } as const;
type Phase = keyof typeof PHASE;

function n0(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
const eur = (n: number) => `${n0(n)} €`;
const dec = (n: number, d = 2) => n.toFixed(d).replace(".", ",");
const pct = (n: number, d = 1) => `${dec(n * 100, d)} %`;

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

function Example({ x, y, t, at = 0, children = "Caso de ejemplo inventado · cifras ilustrativas" }: { x: number; y: number; t: number; at?: number; children?: ReactNode }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: 30, padding: "6px 12px", borderRadius: 999, background: "#fff4dc", color: "#8a5300", fontSize: 13, fontWeight: 700, boxShadow: "0 6px 16px rgba(0,0,0,.12)", ...pop(inn(t, at, 400)) }}>
      {children}
    </div>
  );
}

// ── Iconos propios (no son logotipos) ─────────────────────
function BoardGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill="#ffe58a" />
      <rect x="9" y="10" width="9" height="9" rx="2" fill="#fff" stroke={INK} strokeWidth="1.6" />
      <rect x="22" y="21" width="9" height="9" rx="2" fill="#fff" stroke={INK} strokeWidth="1.6" />
      <path d="M18 14.5h4v6.5" stroke={INK} strokeWidth="1.6" fill="none" />
    </svg>
  );
}

function SheetsGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <path d="M9 3h16l8 8v24a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#23a566" />
      <path d="M25 3v8h8" fill="#8ed1ae" />
      <rect x="12" y="17" width="16" height="13" rx="1" fill="none" stroke="#fff" strokeWidth="2" />
      <path d="M12 22h16M12 26h16M19 17v13" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

function SalaryGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill="#e8f0ff" stroke="#3056d3" strokeWidth="2" />
      <path d="M11 29V21M17 29V15M23 29V18M29 29V11" stroke="#3056d3" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

function CalcGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="7" y="3" width="26" height="34" rx="6" fill="#eef0ff" stroke="#3f4ab8" strokeWidth="2" />
      <rect x="11" y="8" width="18" height="7" rx="2" fill="#3f4ab8" />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={11 + c * 6.5} y={19 + r * 5.5} width="4.5" height="3.6" rx="1" fill="#3f4ab8" opacity=".55" />))}
    </svg>
  );
}

function FileGlyph({ ext, size = 44 }: { ext: string; size?: number }) {
  const color = ({ xlsx: "#1f8f55", csv: "#0f9d8a", docx: "#2f62d8", md: "#55546a" } as Record<string, string>)[ext] ?? INK;
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 40 48" aria-hidden>
      <path d="M6 2h20l10 10v32a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fff" stroke={color} strokeWidth="2" />
      <path d="M26 2v10h10" fill="none" stroke={color} strokeWidth="2" />
      <rect x="2" y="26" width="30" height="13" rx="3" fill={color} />
      <text x="17" y="35.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff">
        {ext.toUpperCase()}
      </text>
    </svg>
  );
}

// ══════════════════════════════════════════════════════════
//  El caso (mismas cifras que el .xlsx del kit)
// ══════════════════════════════════════════════════════════
type Role = {
  id: string;
  k: string;
  phase: Phase;
  country: string;
  mod: "Empleo" | "EOR" | "Contractor";
  ref: number;
  factor: number;
  mid: number;
  lo: number;
  hi: number;
  offer: number;
  variable: number;
  employer: number;
  eorYear: number;
  total: number;
  monthly: number;
  start: number;
};

const ROLES: Role[] = [
  { id: "R1", k: "Operaciones y proyectos", phase: 1, country: "España", mod: "Empleo", ref: 34500, factor: 1, mid: 34500, lo: 29300, hi: 39700, offer: 34000, variable: 0, employer: 0.32, eorYear: 0, total: 46620, monthly: 3885, start: 1 },
  { id: "R2", k: "Lead de calidad lingüística", phase: 1, country: "Portugal", mod: "EOR", ref: 40500, factor: 0.8, mid: 32400, lo: 27500, hi: 37300, offer: 32000, variable: 0, employer: 0.26, eorYear: 7200, total: 49260, monthly: 4105, start: 2 },
  { id: "R3", k: "Ventas y cuentas", phase: 2, country: "España", mod: "Empleo", ref: 36000, factor: 1, mid: 36000, lo: 30600, hi: 41400, offer: 36000, variable: 7200, employer: 0.32, eorYear: 0, total: 58764, monthly: 4897, start: 4 },
  { id: "R4", k: "Atención al cliente", phase: 3, country: "Colombia", mod: "Contractor", ref: 24000, factor: 0.55, mid: 13200, lo: 11200, hi: 15200, offer: 13200, variable: 0, employer: 0, eorYear: 0, total: 14940, monthly: 1245, start: 7 },
  { id: "R5", k: "Marketing de contenidos", phase: 3, country: "España", mod: "Empleo", ref: 32000, factor: 1, mid: 32000, lo: 27200, hi: 36800, offer: 31000, variable: 0, employer: 0.32, eorYear: 0, total: 42660, monthly: 3555, start: 9 },
];
const MONTH_TOTAL = Array.from({ length: 12 }, (_, m) => ROLES.reduce((a, r) => a + (m + 1 >= r.start ? r.monthly : 0), 0));
const HEADCOUNT = Array.from({ length: 12 }, (_, m) => ROLES.filter((r) => m + 1 >= r.start).length + 1);
const YEAR1 = MONTH_TOTAL.reduce((a, b) => a + b, 0); // 157.538
const RUNRATE = MONTH_TOTAL[11] * 12; // 212.244
const PAYROLL = ROLES.reduce((a, r) => a + r.offer, 0); // 146.200
const REVENUE = 420000;
const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

const TASKS: [string, string, number][] = [
  ["Presupuestar encargos entrantes", "Diaria", 5],
  ["Asignar traductores a cada encargo", "Diaria", 4],
  ["Controlar plazos y avisar de retrasos", "Diaria", 3],
  ["Preparar archivos en el TMS", "Diaria", 3],
  ["Facturar y perseguir cobros", "Semanal", 3],
  ["Pagar a freelancers", "Mensual", 1],
  ["Revisar calidad (LQA) de entregas", "Diaria", 6],
  ["Glosarios y guías de estilo", "Semanal", 2],
  ["Probar traductores nuevos", "Mensual", 1.5],
  ["Traducir urgencias ES-EN", "Semanal", 8],
  ["Formar a freelancers en el TMS", "Mensual", 1],
  ["Prospectar SaaS y e-commerce", "Semanal", 4],
  ["Llamadas de descubrimiento", "Semanal", 4],
  ["Renovar cuentas clave", "Mensual", 2],
  ["Mantener el CRM al día", "Semanal", 1.5],
  ["Responder dudas de clientes", "Diaria", 6.5],
  ["Reclamaciones y reentregas", "Semanal", 1.5],
  ["Encuesta tras entrega", "Mensual", 0.5],
  ["Publicar en LinkedIn", "Semanal", 2],
  ["Newsletter mensual", "Mensual", 1],
  ["Casos de éxito y web", "Mensual", 1],
  ["Contabilidad con la gestoría", "Mensual", 1],
  ["Estrategia, precios y alianzas", "Semanal", 2],
];
// Área de cada tarea (índice en AREAS); -1 = Dirección (se queda con la fundadora).
const TASK_AREA = [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 4, 4, 4, -1, -1];
const AREAS = [
  { k: "Operaciones", h: 19 },
  { k: "Traducción y calidad", h: 18.5 },
  { k: "Ventas", h: 11.5 },
  { k: "Atención", h: 8.5 },
  { k: "Marketing", h: 4 },
];

// ══════════════════════════════════════════════════════════
//  Pantallas genéricas
// ══════════════════════════════════════════════════════════

// ── Pizarra (recreación genérica) ─────────────────────────
function BoardShell({ title, children, tool = -1, panel }: { title: string; children: ReactNode; tool?: number; panel?: ReactNode }) {
  const tools = ["↖", "▤", "T", "▢", "↗", "▣"];
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f6f6f9", color: INK, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(#d9d8e4 1.1px, transparent 1.1px)", backgroundSize: "20px 20px" }} />
      <div style={{ position: "absolute", left: 12, top: 10, zIndex: 4, display: "flex", alignItems: "center", gap: 10, padding: "6px 12px", borderRadius: 10, background: "#fff", boxShadow: "0 4px 14px rgba(0,0,0,.08)" }}>
        <BoardGlyph size={22} />
        <b style={{ fontSize: 13 }}>{title}</b>
        <span style={{ color: MUTED, fontSize: 12 }}>· Tablero</span>
      </div>
      <div style={{ position: "absolute", right: 12, top: 10, zIndex: 4, display: "flex", gap: 8, alignItems: "center" }}>
        <span style={{ width: 26, height: 26, borderRadius: "50%", background: "#7b5cff", color: "#fff", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 800 }}>TI</span>
        <span style={{ padding: "6px 14px", borderRadius: 8, background: BOARD, color: "#fff", fontSize: 12, fontWeight: 700 }}>Compartir</span>
      </div>
      <div style={{ position: "absolute", left: 12, top: 64, zIndex: 4, width: 40, padding: "8px 0", borderRadius: 12, background: "#fff", boxShadow: "0 6px 20px rgba(0,0,0,.1)", display: "grid", justifyItems: "center", gap: 8 }}>
        {tools.map((g, i) => (
          <span key={g} style={{ width: 28, height: 28, display: "grid", placeItems: "center", borderRadius: 8, background: tool === i ? "#e8ecff" : undefined, color: tool === i ? BOARD : "#55546a", fontSize: 14, fontWeight: 700 }}>
            {i === 1 ? <i style={{ width: 14, height: 14, background: "#ffe58a", borderRadius: 2, display: "block" }} /> : g}
          </span>
        ))}
      </div>
      <div style={{ position: "absolute", right: 12, bottom: 10, zIndex: 4, padding: "5px 10px", borderRadius: 8, background: "#fff", fontSize: 12, color: MUTED, boxShadow: "0 4px 12px rgba(0,0,0,.08)" }}>− 64 % +</div>
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
      {panel}
    </div>
  );
}

function Sticky({ x, y, w = 112, h = 62, text, o = 1, color = "#ffe58a", style, fs = 12 }: { x: number; y: number; w?: number; h?: number; text: ReactNode; o?: number; color?: string; style?: CSSProperties; fs?: number }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, padding: "7px 8px", background: color, borderRadius: 3, boxShadow: "0 4px 10px rgba(0,0,0,.12)", fontSize: fs, fontWeight: 600, lineHeight: 1.2, opacity: o, overflow: "hidden", ...style }}>
      {text}
    </div>
  );
}

// ── Organigrama de Tilde ──────────────────────────────────
type Box = { k: string; sub: string; x: number; y: number; phase?: Phase; parent?: number; dashed?: boolean };
const ORG: Box[] = [
  { k: "Dirección", sub: "persona fundadora", x: 410, y: 10 },
  { k: "Operaciones y proyectos", sub: "España · empleo · mes 1", x: 60, y: 150, phase: 1, parent: 0 },
  { k: "Lead de calidad lingüística", sub: "Portugal · EOR · mes 2", x: 410, y: 150, phase: 1, parent: 0 },
  { k: "Ventas y cuentas", sub: "España · empleo · mes 4", x: 760, y: 150, phase: 2, parent: 0 },
  { k: "Atención al cliente", sub: "Colombia · contractor · mes 7", x: 60, y: 300, phase: 3, parent: 1 },
  { k: "Red de traductores", sub: "9 freelance · proveedores", x: 410, y: 300, parent: 2, dashed: true },
  { k: "Marketing de contenidos", sub: "España · empleo · mes 9", x: 760, y: 300, phase: 3, parent: 3 },
];
const BW = 230;
const BH = 64;

function OrgChart({ t, names = -1, lines = -1, free = -1, colors = -1, hl, owners = -1, scale = 1 }: { t: number; names?: number; lines?: number; free?: number; colors?: number; hl?: number; owners?: number; scale?: number }) {
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1060, height: 380, transform: `scale(${scale})`, transformOrigin: "0 0" }}>
      <svg width="1060" height="380" style={{ position: "absolute", inset: 0 }} aria-hidden>
        <defs>
          <marker id="per-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0L10 5L0 10z" fill="#55546a" />
          </marker>
        </defs>
        {ORG.map((b, i) => {
          if (b.parent === undefined) return null;
          const p = ORG[b.parent];
          const start = b.dashed ? free : lines < 0 ? -1 : lines + (i - 1) * 450;
          const k = start < 0 ? 1 : ease.inOut(prog(t, start, start + 700));
          const x1 = p.x + BW / 2;
          const y1 = p.y + BH;
          const x2 = b.x + BW / 2;
          const y2 = b.y;
          const my = (y1 + y2) / 2;
          const d = `M${x1} ${y1} V ${my} H ${x2} V ${y2 - 2}`;
          return <path key={i} d={d} stroke="#55546a" strokeWidth="2" fill="none" strokeDasharray={b.dashed ? "6 6" : "700"} strokeDashoffset={b.dashed ? 0 : 700 * (1 - k)} opacity={b.dashed ? k : 1} markerEnd={k > 0.95 ? "url(#per-arrow)" : undefined} />;
        })}
      </svg>
      {ORG.map((b, i) => {
        const nAt = b.dashed ? free : names < 0 ? -1 : i === 0 ? names - 1200 : names + (i - 1) * 1100;
        const appear = nAt < 0 ? 1 : inn(t, nAt - 200, 400);
        const c = colors < 0 || !b.phase ? 0 : inn(t, colors + i * 250, 400);
        const ph = b.phase ? PHASE[b.phase] : "#cfcbe3";
        const top = i === 0;
        const label = nAt < 0 || b.dashed ? b.k : typed(b.k, t, nAt, 34);
        return (
          <div
            key={b.k}
            style={{
              position: "absolute",
              left: b.x,
              top: b.y,
              width: BW,
              height: BH,
              padding: "0 14px",
              borderRadius: 12,
              background: top ? INK : c > 0 ? `color-mix(in srgb, ${ph} ${Math.round(c * 22)}%, #fff)` : "#fff",
              color: top ? "#fff" : INK,
              border: b.dashed ? "2px dashed #9a98ad" : `2px solid ${hl === i ? BOARD : c > 0.5 ? ph : top ? INK : "#cfcbe3"}`,
              boxShadow: hl === i ? `0 0 0 5px ${BOARD}33` : b.dashed ? "none" : "0 8px 20px rgba(41,29,112,.1)",
              display: "flex",
              alignItems: "center",
              gap: 10,
              ...pop(appear),
            }}
          >
            {c > 0 && <i style={{ width: 10, height: 10, borderRadius: "50%", background: ph, flex: "none", opacity: c }} />}
            <span style={{ display: "grid", minWidth: 0 }}>
              <b style={{ fontSize: 14.5, whiteSpace: "nowrap" }}>
                {label}
                {nAt >= 0 && !b.dashed && t > nAt && !typingDone(b.k, t, nAt, 34) && <Caret t={t} color={BOARD} />}
              </b>
              <small style={{ fontSize: 11.5, color: top ? "#b9b2ff" : MUTED, whiteSpace: "nowrap" }}>{b.sub}</small>
            </span>
            {owners >= 0 && b.phase && t > owners + i * 300 && (
              <span style={{ position: "absolute", right: -8, top: -12, padding: "3px 8px", borderRadius: 999, background: GREEN, color: "#fff", fontSize: 11, fontWeight: 800, ...pop(inn(t, owners + i * 300, 400)) }}>✓ 1 responsable</span>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Hoja de cálculo genérica ──────────────────────────────
type SRow = { cells: ReactNode[]; hl?: string; bold?: boolean; o?: number };
const G = { tb: 44, fx: 30, ch: 22, hr: 34, rh: 30, rn: 34, tabs: 30 } as const;

function Sheet({
  title,
  widths,
  letters,
  head,
  rows,
  sel,
  fxRef,
  fx,
  num = [],
  startRow = 1,
  tabs,
  active,
  input = [],
  fs = 12.5,
}: {
  title: string;
  widths: number[];
  letters: string[];
  head: string[];
  rows: SRow[];
  sel?: [number, number];
  fxRef?: string;
  fx?: ReactNode;
  num?: number[];
  startRow?: number;
  tabs?: string[];
  active?: string;
  input?: number[];
  fs?: number;
}) {
  const xAt = (c: number) => G.rn + widths.slice(0, c).reduce((a, b) => a + b, 0);
  const yAt = (r: number) => G.ch + (r === 0 ? 0 : G.hr + (r - 1) * G.rh);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", fontSize: fs }}>
      <div style={{ height: G.tb, display: "flex", alignItems: "center", gap: 10, padding: "0 12px", borderBottom: "1px solid #e2e3e3" }}>
        <SheetsGlyph size={24} />
        <div style={{ display: "grid" }}>
          <b style={{ fontSize: 14, fontWeight: 500 }}>{title}</b>
          <span style={{ fontSize: 10.5, color: "#5f6368" }}>Archivo · Editar · Ver · Insertar · Formato · Datos · Herramientas</span>
        </div>
      </div>
      <div style={{ height: G.fx, display: "flex", alignItems: "center", gap: 10, padding: "0 10px", borderBottom: "1px solid #e2e3e3" }}>
        <span style={{ width: 46, padding: "2px 6px", border: "1px solid #dadce0", borderRadius: 4, fontSize: 11.5 }}>{fxRef ?? ""}</span>
        <i style={{ color: "#80868b" }}>fx</i>
        <span style={{ fontFamily: "var(--axr-code, ui-monospace, monospace)", fontSize: 12.5, whiteSpace: "nowrap", overflow: "hidden" }}>{fx}</span>
      </div>
      <div style={{ position: "relative" }}>
        <div style={{ display: "flex", height: G.ch, background: "#f8f9fa", borderBottom: "1px solid #e2e3e3", color: "#5f6368", fontSize: 10.5 }}>
          <div style={{ width: G.rn, flex: "none", borderRight: "1px solid #e2e3e3" }} />
          {widths.map((w, c) => (
            <div key={c} style={{ width: w, flex: "none", textAlign: "center", lineHeight: `${G.ch}px`, borderRight: "1px solid #e2e3e3" }}>
              {letters[c]}
            </div>
          ))}
        </div>
        {[{ cells: head as ReactNode[], bold: true } as SRow, ...rows].map((row, r) => (
          <div key={r} style={{ display: "flex", height: r === 0 ? G.hr : G.rh, borderBottom: "1px solid #e2e3e3", background: r === 0 ? "#2b2464" : row.hl ?? "#fff", color: r === 0 ? "#fff" : undefined, fontWeight: row.bold ? 700 : 400, opacity: row.o ?? 1 }}>
            <div style={{ width: G.rn, flex: "none", textAlign: "center", alignSelf: "center", color: r === 0 ? "#cfcaf5" : "#5f6368", fontSize: 10.5, fontWeight: 400 }}>{startRow + r}</div>
            {widths.map((w, c) => (
              <div
                key={c}
                style={{
                  width: w,
                  flex: "none",
                  padding: "0 7px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: num.includes(c) && r > 0 ? "flex-end" : "flex-start",
                  borderRight: "1px solid #e2e3e3",
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                  fontVariantNumeric: "tabular-nums",
                  fontSize: r === 0 ? fs - 1.5 : fs,
                  background: r > 0 && !row.hl && input.includes(c) ? YELLOW_IN : undefined,
                }}
              >
                {row.cells[c] ?? ""}
              </div>
            ))}
          </div>
        ))}
        {sel && (
          <div style={{ position: "absolute", left: xAt(sel[1]) - 1, top: yAt(sel[0]) - 1, width: widths[sel[1]] + 2, height: (sel[0] === 0 ? G.hr : G.rh) + 2, border: `2px solid ${BLUE}`, pointerEvents: "none" }}>
            <i style={{ position: "absolute", right: -4, bottom: -4, width: 7, height: 7, background: BLUE, border: "1px solid #fff" }} />
          </div>
        )}
      </div>
      {tabs && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: G.tabs, display: "flex", alignItems: "stretch", gap: 2, padding: "0 8px", background: "#f8f9fa", borderTop: "1px solid #e2e3e3", fontSize: 11.5 }}>
          <span style={{ alignSelf: "center", color: "#5f6368", padding: "0 8px" }}>＋ ☰</span>
          {tabs.map((tb) => (
            <span key={tb} style={{ display: "grid", placeItems: "center", padding: "0 12px", background: tb === active ? "#e8f0fe" : undefined, color: tb === active ? "#174ea6" : "#3c4043", fontWeight: tb === active ? 700 : 500, borderBottom: tb === active ? `3px solid ${BLUE}` : "3px solid transparent" }}>
              {tb}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
const TABS = ["Instrucciones", "Dashboard", "Supuestos", "Benchmark", "Roles", "Coste", "Plan 12 meses", "Escenarios"];

// ── Documento (procesador de texto genérico) ──────────────
function DocShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#eef0f4", color: INK }}>
      <div style={{ height: 40, display: "flex", alignItems: "center", gap: 10, padding: "0 14px", background: "#fff", borderBottom: "1px solid #e2e3e3" }}>
        <FileGlyph ext="docx" size={20} />
        <b style={{ fontSize: 13 }}>{title}</b>
        <span style={{ marginLeft: 16, color: MUTED, fontSize: 11.5 }}>Archivo · Inicio · Insertar · Diseño · Revisar</span>
      </div>
      <div style={{ position: "absolute", left: "50%", top: 54, transform: "translateX(-50%)", width: "88%", bottom: -20, background: "#fff", boxShadow: "0 6px 20px rgba(0,0,0,.1)", padding: "22px 30px" }}>{children}</div>
    </div>
  );
}

// ── Campo de formulario genérico (calculadoras) ───────────
function Field({ label, value, t, at, cps = 30, w = 240 }: { label: string; value: string; t: number; at: number; cps?: number; w?: number }) {
  const v = typed(value, t, at, cps);
  const focus = t >= at && !typingDone(value, t, at, cps);
  return (
    <label style={{ display: "grid", gap: 5, width: w }}>
      <small style={{ fontSize: 11.5, color: MUTED, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</small>
      <span style={{ height: 38, display: "flex", alignItems: "center", padding: "0 12px", borderRadius: 8, border: `1.5px solid ${focus ? "#3056d3" : "#d6d4e2"}`, background: "#fff", fontSize: 14.5, fontWeight: 600, boxShadow: focus ? "0 0 0 3px #3056d322" : undefined, overflow: "hidden", whiteSpace: "nowrap" }}>
        {v}
        {focus && <Caret t={t} color="#3056d3" />}
        <span style={{ marginLeft: "auto", color: "#9a98ad", fontSize: 11 }}>▾</span>
      </span>
    </label>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Construye tu primer equipo remoto: roles, salarios y estructura".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#per-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="per-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#ffb547" />
            <stop offset="1" stopColor="#ff6a4d" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#ffcf7a" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · PRO
        </span>
        <h1 style={{ fontSize: 52 }}>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 140, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills">
          {["Organigrama", "Bandas", "Coste", "Plan 12 meses"].map((p, i) => (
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
  const kpis = [
    { k: "Personas a fin de año", v: "6" },
    { k: "Masa salarial (ofertas)", v: eur(PAYROLL) },
    { k: "Coste del equipo año 1", v: eur(YEAR1) },
    { k: "Coste / ingresos base", v: pct(YEAR1 / REVENUE) },
    { k: "Ofertas fuera de banda", v: "0" },
  ];
  const max = Math.max(...MONTH_TOTAL);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={30} y={40} w={640} h={470} url="miro.com/app/board · Tilde" style={rise(inn(t, 0, 700), 40)}>
        <BoardShell title="Tilde · primer equipo">
          <div style={{ position: "absolute", left: 66, top: 70 }}>
            <OrgChart t={t} colors={1200} scale={0.535} />
          </div>
          <div style={{ position: "absolute", left: 66, bottom: 22, display: "flex", gap: 12, fontSize: 12, fontWeight: 700 }}>
            {([1, 2, 3] as const).map((p) => (
              <span key={p} style={{ display: "flex", alignItems: "center", gap: 5, padding: "4px 10px", borderRadius: 999, background: "#fff" }}>
                <i style={{ width: 10, height: 10, borderRadius: "50%", background: PHASE[p] }} /> Fase {p}
              </span>
            ))}
          </div>
        </BoardShell>
      </AppWindow>
      <AppWindow x={690} y={40} w={560} h={470} url="docs.google.com/spreadsheets · modelo" style={rise(inn(t, 600, 700), 40)}>
        <Sheet
          title="modelo-primer-equipo-remoto"
          widths={[270, 220]}
          letters={["A", "B"]}
          head={["Indicador", "Valor"]}
          startRow={4}
          rows={kpis.map((x, i) => ({ cells: [x.k, <b key="v">{t > 18500 + i * 250 ? x.v : ""}</b>], hl: t > 18500 + i * 250 && t < 19300 + i * 250 ? "#e7f6f3" : undefined }))}
          num={[1]}
          tabs={TABS.slice(0, 6)}
          active="Dashboard"
        />
        <div style={{ position: "absolute", left: 40, right: 30, top: 290, height: 92, display: "flex", alignItems: "flex-end", gap: 8, ...rise(inn(t, 13500, 600)) }}>
          {MONTH_TOTAL.map((v, i) => (
            <div key={i} style={{ flex: 1, display: "grid", justifyItems: "center", gap: 3 }}>
              <i style={{ display: "block", width: "100%", height: (v / max) * 70 * ease.out(prog(t, 13800 + i * 80, 14600 + i * 80)), background: "#5b4bf5", borderRadius: "4px 4px 0 0" }} />
              <small style={{ fontSize: 9.5, color: MUTED }}>{MONTHS[i]}</small>
            </div>
          ))}
        </div>
      </AppWindow>
      <Spot t={t} at={6500} until={12500} x={30} y={80} w={640} h={430} r={16} />
      <Spot t={t} at={13000} until={18000} x={690} y={80} w={560} h={430} r={16} />
      <Example x={30} y={540} t={t} at={800} />
      <div className="axr-vs__rule" style={{ left: 760, bottom: 70, maxWidth: 440, ...rise(inn(t, 19500, 500)) }}>
        <b>Con criterio</b>
        Cada oferta sale de una banda y cada contratación, de un plan con su coste real.
      </div>
    </div>
  );
}

// ── 03 · Las herramientas: 3 opciones, 1 elegida ──────────
function Herramientas({ t }: SceneProps) {
  const rows = [
    { at: 5000, job: "Inventario y organigrama", pick: "Miro", alts: ["Lucidchart", "Whimsical"], why: "Pega celdas como notas · plantilla de organigrama", icon: <BoardGlyph size={26} /> },
    { at: 12000, job: "Benchmark salarial", pick: "Calculadora Guía Hays 2026", alts: ["Pave Market Data Lite", "Guía LHH 2026"], why: "Gratis · puesto, ciudad y experiencia", icon: <SalaryGlyph size={26} /> },
    { at: 18000, job: "Modelo de bandas y coste", pick: "Google Sheets", alts: ["Excel (Microsoft 365)", "Rows"], why: "Abre el .xlsx con fórmulas · se comparte", icon: <SheetsGlyph size={26} /> },
    { at: 20500, job: "Coste empleador por país", pick: "Calculadora de costes · Deel", alts: ["Remote", "Oyster"], why: "Cargas de empresa por país en una pantalla", icon: <CalcGlyph size={26} /> },
  ];
  const cols = "230px 310px 330px 1fr";
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 44, ...rise(inn(t, 0)) }}>
        4 trabajos · 3 opciones · <em>1 elegida</em>
      </h2>
      <div style={{ position: "absolute", left: 50, right: 50, top: 140, borderRadius: 18, background: "#fff", color: INK, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,.35)", ...rise(inn(t, 600, 600), 30) }}>
        <div style={{ display: "grid", gridTemplateColumns: cols, padding: "12px 20px", background: "#f4f3fb", fontSize: 12, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", color: MUTED }}>
          <span>Trabajo</span>
          <span>La elegida</span>
          <span>Alternativas serias</span>
          <span>Por qué gana</span>
        </div>
        {rows.map((r) => {
          const p = inn(t, r.at, 500);
          const picked = t > r.at + 1400;
          return (
            <div key={r.job} style={{ display: "grid", gridTemplateColumns: cols, alignItems: "center", padding: "16px 20px", borderTop: "1px solid #ecebf3", opacity: 0.25 + p * 0.75 }}>
              <b style={{ fontSize: 16 }}>{r.job}</b>
              <span style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", marginRight: 16, borderRadius: 12, border: `2px solid ${picked ? GREEN : "#e1e0ea"}`, background: picked ? "#e7f6f3" : "#fff" }}>
                {r.icon}
                <b style={{ fontSize: 14, flex: 1 }}>{r.pick}</b>
                {picked && <span style={{ color: GREEN, fontWeight: 800, ...pop(inn(t, r.at + 1400, 400)) }}>✓</span>}
              </span>
              <span style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {r.alts.map((a, i) => (
                  <span key={a} style={{ padding: "6px 10px", borderRadius: 999, background: "#f4f3fb", color: "#55546a", fontSize: 13, fontWeight: 600, ...rise(inn(t, r.at + 400 + i * 250, 400), 6) }}>
                    {a}
                  </span>
                ))}
              </span>
              <span style={{ color: "#55546a", fontSize: 14, ...rise(inn(t, r.at + 1000, 400), 6) }}>{r.why}</span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 50, top: 560, color: "#d4cffa", fontSize: 15, fontWeight: 600, ...rise(inn(t, 24000, 500)) }}>
        Enlaces de alta, planes y alternativas: en la ficha del challenge · revisado el 2 dic. 2026
      </div>
    </div>
  );
}

// ── 04 · Enlaces y cuentas ────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { icon: <BoardGlyph size={32} />, title: "Miro · plan Free", detail: "miro.com/signup · 3 tableros editables", at: 3500 },
    { icon: <SalaryGlyph size={32} />, title: "Calculadora salarial · Guía Hays 2026", detail: "guiasalarial.hays.es/empresa/calculadora-salarial", at: 8000 },
    { icon: <SheetsGlyph size={32} />, title: "Google Sheets", detail: "sheets.new · con tu cuenta de Google", at: 12500 },
    { icon: <CalcGlyph size={32} />, title: "Calculadora de costes de empleo · Deel", detail: "deel.com/es/employee-cost-calculator", at: 14000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={{ left: 50, top: 50, width: 840, padding: "28px 34px", ...rise(inn(t, 0, 600), 30) }}>
        <span className="axr-vs__card-kicker">Preparación · enlaces y cuentas</span>
        <h3 style={{ marginBottom: 16 }}>Abre estas cuatro pestañas</h3>
        <ul>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={{ ...rise(inn(t, 500 + i * 250), 12), padding: "11px 14px" }} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                {it.icon}
                <span>
                  <b style={{ fontSize: 17 }}>{it.title}</b>
                  <small style={{ fontFamily: "var(--axr-code, ui-monospace, monospace)", fontSize: 13 }}>{it.detail}</small>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <div style={{ position: "absolute", left: 920, top: 90, width: 320, padding: "18px 20px", borderRadius: 18, background: INK, color: "#fff", display: "grid", gap: 8, ...pop(inn(t, 16500, 500)) }}>
        <small style={{ color: "#ffcf7a", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 12 }}>Descuento real</small>
        <b style={{ fontSize: 18 }}>Miro para startups</b>
        <span style={{ fontSize: 14, color: "#d4cffa", lineHeight: 1.4 }}>500 $ en créditos (1.000 $ vía aceleradora o inversor partner). Requiere financiación verificada y no tener ya un plan de pago.</span>
        <code style={{ fontSize: 12.5, color: "#b9b2ff" }}>miro.com/startups</code>
      </div>
      <div style={{ position: "absolute", left: 920, top: 400, width: 320, padding: "14px 18px", borderRadius: 14, background: "#fff", fontSize: 14, color: "#55546a", boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...rise(inn(t, 17500, 500)) }}>
        <b style={{ color: INK }}>Sin tarjeta</b> en ninguna de las cuatro para hacer este challenge.
      </div>
      <Cursor
        t={t}
        path={[
          [1500, [1000, 640]],
          [3300, [200, 234]],
          [7700, [200, 234]],
          [8100, [200, 302]],
          [12200, [200, 302]],
          [12600, [200, 370]],
          [13800, [200, 370]],
          [14200, [200, 438]],
          [16800, [1060, 200]],
        ]}
        clicks={[3500, 8200, 12700, 14300]}
      />
    </div>
  );
}

// ── 05 · El kit de descargables ───────────────────────────
function Descargables({ t }: SceneProps) {
  const files = [
    { ext: "csv", name: "inventario-tareas-tilde.csv", use: "Inventario → Miro", at: 4000 },
    { ext: "xlsx", name: "modelo-primer-equipo-remoto.xlsx", use: "Bandas, coste, plan y dashboard", at: 4800 },
    { ext: "csv", name: "organigrama-roles.csv", use: "Organigrama en datos", at: 9000 },
    { ext: "docx", name: "fichas-de-rol.docx", use: "5 fichas + plantilla", at: 9600 },
    { ext: "docx", name: "politica-retributiva-y-oferta.docx", use: "Bandas, zonas y anuncio", at: 10200 },
    { ext: "md", name: "prompts-primer-equipo.md", use: "Prompt de sistema + 6", at: 14000 },
  ];
  const tabsOpen = inn(t, 6200, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ color: INK, top: 36, fontSize: 38, ...rise(inn(t, 0)) }}>
        El kit: <em>6 archivos</em>, en este orden
      </h2>
      <div style={{ position: "absolute", left: 60, top: 120, display: "grid", gridTemplateColumns: "repeat(3, 370px)", gap: 18 }}>
        {files.map((f, i) => (
          <div key={f.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 18px", borderRadius: 16, background: "#fff", boxShadow: "0 14px 34px rgba(41,29,112,.12)", ...pop(inn(t, f.at, 500)) }}>
            <span style={{ display: "grid", placeItems: "center", width: 30, height: 30, borderRadius: "50%", background: "#eeecfb", color: "#5b4bf5", fontWeight: 800, fontSize: 14, flex: "none" }}>{i + 1}</span>
            <FileGlyph ext={f.ext} size={38} />
            <span style={{ display: "grid", minWidth: 0 }}>
              <b style={{ fontSize: 13.5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{f.name}</b>
              <small style={{ color: MUTED, fontSize: 13 }}>{f.use}</small>
            </span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 60, top: 360, width: 1150, padding: "18px 22px", borderRadius: 18, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.14)", opacity: tabsOpen, transform: `translateY(${(1 - tabsOpen) * 20}px)` }}>
        <small style={{ color: "#1f8f55", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 12 }}>modelo-primer-equipo-remoto.xlsx · 8 pestañas</small>
        <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
          {TABS.map((tb, i) => (
            <span key={tb} style={{ padding: "8px 14px", borderRadius: 10, background: "#f4f3fb", fontWeight: 700, fontSize: 14, ...pop(inn(t, 6600 + i * 220, 400)) }}>
              {tb}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", gap: 22, marginTop: 14, fontSize: 14, color: "#55546a", ...rise(inn(t, 14600, 500)) }}>
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <i style={{ width: 22, height: 16, background: YELLOW_IN, border: "1px solid #e4d27a", display: "block" }} /> celda de entrada: la única que se toca
          </span>
          <span>Listas desplegables · formato condicional · gráficos</span>
          <span>Fórmulas en inglés: Sheets las traduce al abrir</span>
        </div>
      </div>
      <Example x={60} y={560} t={t} at={15500}>
        Caso Tilde: inventado, con cifras ilustrativas
      </Example>
    </div>
  );
}

// ── 06 · Inventario: de la hoja a las notas ───────────────
function Inventario({ t }: SceneProps) {
  const selOn = t > 10000 && t < 16000;
  const menu = t > 11500 && t < 12900;
  const pasted = t > 12900;
  const sumF = '=SUMAR.SI(D:D;"Fundadora";C:C)';
  const rows: SRow[] = TASKS.slice(0, 11).map(([k, f, h], i) => ({
    cells: [k, f, String(h).replace(".", ","), "Fundadora"],
    o: inn(t, 3800 + i * 120, 300),
  }));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={36} w={560} h={520} url="docs.google.com/spreadsheets · inventario" style={rise(inn(t, 0, 600), 30)}>
        <Sheet
          title="inventario-tareas-tilde.csv"
          widths={[214, 72, 84, 104]}
          letters={["A", "B", "C", "D"]}
          head={["tarea", "frecuencia", "horas_semana", "quien_lo_hace_hoy"]}
          rows={rows}
          num={[2]}
          fxRef={t > 16000 ? "F2" : selOn ? "A2:A24" : "A2"}
          fx={t > 16000 ? typed(sumF, t, 16200, 30) : selOn ? "Presupuestar encargos entrantes" : ""}
          fs={12}
        />
        {selOn && <div style={{ position: "absolute", left: 33, top: G.tb + G.fx + G.ch + G.hr - 1, width: 216, height: 11 * G.rh + 2, border: `2px solid ${BLUE}`, background: "rgba(26,115,232,.08)", pointerEvents: "none" }} />}
        {t > 17500 && (
          <div style={{ position: "absolute", right: 14, bottom: 14, padding: "10px 14px", borderRadius: 12, background: "#fdecea", color: RED, fontWeight: 800, fontSize: 15, ...pop(inn(t, 17500, 500)) }}>
            Fundadora: 62 h / semana
          </div>
        )}
      </AppWindow>
      <AppWindow x={610} y={36} w={640} h={520} url="miro.com/app/board · Tilde" style={rise(inn(t, 400, 600), 30)}>
        <BoardShell title="Tilde · inventario de trabajo" tool={pasted ? 1 : 0}>
          {pasted &&
            TASKS.map(([k], i) => {
              const p = inn(t, 12900 + i * 40, 350);
              const col = i % 5;
              const row = Math.floor(i / 5);
              return <Sticky key={k} x={70 + col * 112} y={60 + row * 78} w={104} h={68} fs={11} text={k} o={p} style={{ transform: `scale(${0.7 + p * 0.3}) rotate(${((i * 37) % 5) - 2}deg)` }} />;
            })}
          {menu && (
            <div style={{ position: "absolute", left: 230, top: 150, width: 220, padding: 8, borderRadius: 12, background: "#fff", boxShadow: "0 16px 40px rgba(0,0,0,.2)", zIndex: 6, display: "grid", gap: 4, fontSize: 14, ...pop(inn(t, 11500, 300)) }}>
              <small style={{ color: MUTED, padding: "4px 8px" }}>Pegar como…</small>
              {["Sticky notes", "Tabla", "Texto"].map((o, i) => (
                <span key={o} style={{ padding: "8px 10px", borderRadius: 8, background: i === 0 && t > 12200 ? "#e8ecff" : undefined, color: i === 0 && t > 12200 ? BOARD : INK, fontWeight: i === 0 ? 700 : 500 }}>
                  {o}
                </span>
              ))}
            </div>
          )}
        </BoardShell>
      </AppWindow>
      <Keys t={t} at={10300} label="⌘ C" x={250} y={590} />
      <Keys t={t} at={11000} label="⌘ V" x={880} y={590} />
      <Toast t={t} at={13400} until={16000} x={760} y={480} tone="ok">
        23 notas creadas · una por celda
      </Toast>
      <Cursor
        t={t}
        path={[
          [9200, [400, 640]],
          [9800, [120, 165]],
          [10400, [120, 460]],
          [11000, [900, 300]],
          [12100, [900, 210]],
          [14000, [1000, 400]],
        ]}
        clicks={[9900, 12200]}
        hidden={t > 15000}
      />
      <Turn t={t} at={22000} min={6} />
    </div>
  );
}

// ── 07 · Áreas ────────────────────────────────────────────
function Areas({ t }: SceneProps) {
  const areaAt = [4500, 5600, 6700, 7800, 8900];
  const frameX = (a: number) => 66 + a * 222;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={36} w={1220} h={540} url="miro.com/app/board · Tilde">
        <BoardShell title="Tilde · inventario de trabajo" tool={t < 4500 ? 5 : 0}>
          {AREAS.map((a, i) => {
            const p = inn(t, areaAt[i] - 800, 500);
            return (
              <div key={a.k} style={{ position: "absolute", left: frameX(i), top: 70, width: 210, height: 400, borderRadius: 6, border: `2px solid ${p > 0 ? "#bdbccc" : "transparent"}`, background: `rgba(255,255,255,${0.7 * p})`, opacity: p }}>
                <b style={{ position: "absolute", left: 0, top: -20, color: "#55546a", fontSize: 12.5 }}>{a.k}</b>
                <span style={{ position: "absolute", right: 6, top: 6, padding: "3px 8px", borderRadius: 999, background: INK, color: "#fff", fontSize: 11.5, fontWeight: 800, ...pop(inn(t, 10000 + i * 300, 400)) }}>{dec(a.h, a.h % 1 ? 1 : 0)} h/sem</span>
              </div>
            );
          })}
          {TASKS.map(([k], i) => {
            const a = TASK_AREA[i];
            const idx = TASK_AREA.slice(0, i).filter((x) => x === a).length;
            const sx = 70 + (i % 5) * 112;
            const sy = 60 + Math.floor(i / 5) * 78;
            if (a < 0) {
              // Dirección: se quedan con la fundadora; salen del tablero de áreas.
              return <Sticky key={k} x={sx} y={sy} w={94} h={64} fs={10.5} text={k} color="#e6e5ee" o={1 - prog(t, 3000, 4200)} />;
            }
            const at = areaAt[a] + idx * 120;
            const kk = ease.inOut(prog(t, at, at + 900));
            const cx = frameX(a) + 8 + (idx % 2) * 100;
            const cy = 104 + Math.floor(idx / 2) * 74;
            return <Sticky key={k} x={sx + (cx - sx) * kk} y={sy + (cy - sy) * kk} w={94} h={64} fs={10.5} text={k} />;
          })}
        </BoardShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 60, top: 596, display: "flex", gap: 12, alignItems: "center", ...rise(inn(t, 10000, 500)) }}>
        <code style={{ padding: "8px 14px", borderRadius: 10, background: "#fff", fontSize: 15, boxShadow: "0 6px 16px rgba(0,0,0,.08)" }}>=SUMAR.SI(E:E;&quot;Operaciones&quot;;C:C)</code>
        <span style={{ fontWeight: 700 }}>→ 19 h a la semana</span>
      </div>
      <div className="axr-vs__rule" style={{ left: 820, bottom: 40, maxWidth: 420, ...rise(inn(t, 16000, 500)) }}>
        <b>La regla</b>
        Una persona puede cubrir dos áreas al principio. Un área no puede quedarse sin dueño.
      </div>
    </div>
  );
}

// ── 08 · Organigrama ──────────────────────────────────────
function Organigrama({ t }: SceneProps) {
  const panel = t < 4800 && (
    <div style={{ position: "absolute", left: 66, top: 60, width: 360, padding: 14, borderRadius: 14, background: "#fff", boxShadow: "0 16px 40px rgba(0,0,0,.16)", zIndex: 6, display: "grid", gap: 10, ...rise(inn(t, 500, 400), 10) }}>
      <b style={{ fontSize: 15 }}>Plantillas</b>
      <span style={{ height: 34, display: "flex", alignItems: "center", gap: 6, padding: "0 10px", borderRadius: 8, border: `1.5px solid ${BOARD}`, fontSize: 14 }}>
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
          <circle cx="6" cy="6" r="4.5" stroke={MUTED} strokeWidth="1.6" fill="none" />
          <path d="M9.5 9.5L13 13" stroke={MUTED} strokeWidth="1.6" />
        </svg>
        {typed("Org chart", t, 1400, 12)}
        {t < 2400 && <Caret t={t} color={BOARD} />}
      </span>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, ...rise(inn(t, 2600, 400), 8) }}>
        {["Org chart", "Team structure"].map((x, i) => (
          <span key={x} style={{ display: "grid", gap: 6, padding: 8, borderRadius: 10, border: `2px solid ${i === 0 && t > 3600 ? BOARD : "#e6e5ee"}` }}>
            <svg width="140" height="62" viewBox="0 0 140 62" aria-hidden>
              <rect x="55" y="4" width="30" height="14" rx="3" fill="#cfd6ff" />
              <rect x="10" y="40" width="30" height="14" rx="3" fill="#e6e5ee" />
              <rect x="55" y="40" width="30" height="14" rx="3" fill="#e6e5ee" />
              <rect x="100" y="40" width="30" height="14" rx="3" fill="#e6e5ee" />
              <path d="M70 18v11M25 29h90M25 29v11M70 29v11M115 29v11" stroke="#9a98ad" strokeWidth="1.5" fill="none" />
            </svg>
            <small style={{ fontWeight: 700 }}>{x}</small>
          </span>
        ))}
      </div>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={36} w={1220} h={540} url="miro.com/app/board · Tilde" style={rise(inn(t, 0, 600), 30)}>
        <BoardShell title="Tilde · organigrama" tool={t > 11500 && t < 17000 ? 4 : t > 5000 ? 3 : 0} panel={panel}>
          {t > 4800 && (
            <div style={{ position: "absolute", left: 90, top: 70 }}>
              <OrgChart t={t} names={6200} lines={11700} free={17200} colors={21600} />
            </div>
          )}
        </BoardShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 60, top: 596, display: "flex", gap: 14, fontSize: 14, fontWeight: 700, ...rise(inn(t, 21600, 500)) }}>
        {([
          [1, "ahora (meses 1–2)"],
          [2, "mes 4"],
          [3, "segundo semestre"],
        ] as const).map(([p, k]) => (
          <span key={p} style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 999, background: "#fff", boxShadow: "0 6px 16px rgba(0,0,0,.08)" }}>
            <i style={{ width: 12, height: 12, borderRadius: "50%", background: PHASE[p] }} /> Fase {p} · {k}
          </span>
        ))}
      </div>
      <Toast t={t} at={12500} until={16500} x={820} y={596}>
        Máx. 3 reportes directos · tecla L para conectar
      </Toast>
      <Cursor
        t={t}
        path={[
          [800, [300, 300]],
          [1300, [240, 150]],
          [3500, [200, 230]],
          [4600, [600, 300]],
          [6000, [300, 260]],
          [11500, [300, 290]],
          [13000, [300, 420]],
          [14500, [1000, 290]],
          [16000, [1000, 420]],
          [17500, [640, 420]],
          [20000, [700, 560]],
        ]}
        clicks={[1400, 3600, 11800, 14600]}
      />
    </div>
  );
}

// ── 09 · Fichas de rol ────────────────────────────────────
function Fichas({ t }: SceneProps) {
  const lines: [string, string, number][] = [
    ["Rol", "Operaciones y proyectos", 1200],
    ["Misión", "Que cada encargo llegue a tiempo, con calidad y con margen.", 4200],
    ["Resultados 30 · 60 · 90", "Todo en el TMS (30) · entregas a tiempo ≥ 95 % (60) · margen semanal visible (90)", 6400],
    ["Decide sin pedir permiso", "Asignación de encargos, plazos internos y descuentos ≤ 5 %", 10200],
    ["Se mide por", "% entregas a tiempo · margen bruto por proyecto · días de cobro", 12800],
    ["Horas de solape", "10:00–14:00 CET con todo el equipo · 15:00–17:00 CET con Atención", 15700],
    ["Banda (ilustrativa)", "29.300 € · 34.500 € · 39.700 €", 18600],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 30, top: 90, width: 420, height: 200, padding: 10, borderRadius: 16, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.12)", overflow: "hidden", ...rise(inn(t, 0, 600), 20) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>Organigrama · caja seleccionada</small>
        <div style={{ position: "relative", marginTop: 6 }}>
          <OrgChart t={t} scale={0.375} hl={1} />
        </div>
      </div>
      <AppWindow x={470} y={30} w={780} h={560} url="fichas-de-rol.docx" style={rise(inn(t, 300, 600), 30)}>
        <DocShell title="fichas-de-rol.docx">
          <b style={{ fontSize: 20 }}>Fichas de rol · primer equipo remoto</b>
          <div style={{ marginTop: 12, border: "1px solid #d9d6ea", borderRadius: 4, overflow: "hidden" }}>
            {lines.map(([k, v, at], i) => {
              const on = t >= at;
              const txt = i === 0 ? v : typed(v, t, at, 55);
              const active = on && i > 0 && !typingDone(v, t, at, 55);
              return (
                <div key={k} style={{ display: "grid", gridTemplateColumns: "170px 1fr", borderTop: i ? "1px solid #e6e4f0" : undefined, fontSize: 13.5, opacity: on ? 1 : 0.35, background: (i === 3 && t > 10200 && t < 15500) || (i === 5 && t > 15700) ? "#fff4dc" : undefined }}>
                  <b style={{ padding: "9px 10px", background: "#eeecfb", fontSize: 12.5 }}>{k}</b>
                  <span style={{ padding: "9px 10px", lineHeight: 1.35 }}>
                    {on ? txt : ""}
                    {active && <Caret t={t} color={BOARD} />}
                  </span>
                </div>
              );
            })}
          </div>
        </DocShell>
      </AppWindow>
      <div className="axr-vs__rule" style={{ left: 40, top: 330, bottom: "auto", maxWidth: 380, ...rise(inn(t, 10500, 500)) }}>
        <b>En remoto</b>
        Qué decide cada rol sin pedir permiso evita la mitad de las reuniones.
      </div>
      <Turn t={t} at={21500} min={9} />
    </div>
  );
}

// ── 10 · Benchmark ────────────────────────────────────────
function Benchmark({ t }: SceneProps) {
  const bench = [
    ["Operaciones y proyectos", 33000, 35000, 34500],
    ["Lead de calidad lingüística", 39000, 41000, 40500],
    ["Ventas y cuentas", 35000, 37500, 36000],
    ["Atención al cliente", 23000, 24500, 24000],
    ["Marketing de contenidos", 31000, 32500, 32000],
  ] as const;
  const showSheet = t > 9600;
  const med = (r: readonly number[]) => [...r].sort((a, b) => a - b)[1];
  const result = t > 8400;
  const fw = showSheet ? 410 : 330;
  const rows: SRow[] = bench.map(([k, a, b, c], i) => {
    const m = med([a, b, c]);
    return {
      cells: [k, t > 10600 + i * 250 ? eur(a) : "", t > 11800 + i * 250 ? eur(b) : "", t > 13000 + i * 250 ? eur(c) : "", t > 15200 + i * 200 ? <b key="m">{eur(m)}</b> : "", t > 17200 + i * 200 ? pct((Math.max(a, b, c) - Math.min(a, b, c)) / m) : ""],
    };
  });
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={36} w={showSheet ? 470 : 760} h={540} url="guiasalarial.hays.es/empresa/calculadora-salarial" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f7f8fb", padding: "22px 26px", color: INK }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <SalaryGlyph size={28} />
            <b style={{ fontSize: 18 }}>Calculadora salarial · Guía 2026</b>
          </div>
          <small style={{ color: MUTED }}>Recreación genérica · los nombres de campos pueden cambiar</small>
          <div style={{ display: "grid", gridTemplateColumns: showSheet ? "1fr" : "1fr 1fr", gap: 12, marginTop: 16 }}>
            <Field label="Puesto" value="Project manager" t={t} at={4600} w={fw} />
            <Field label="Sector" value="Atención al cliente y administración" t={t} at={5600} w={fw} cps={50} />
            <Field label="Ciudad" value="Sevilla" t={t} at={6800} w={fw} />
            <Field label="Experiencia" value="3 a 5 años" t={t} at={7500} w={fw} />
          </div>
          {result && (
            <div style={{ marginTop: 18, padding: "14px 16px", borderRadius: 12, background: "#fff", border: "1px solid #dfe3ef", ...pop(inn(t, 8400, 500)) }}>
              <small style={{ color: MUTED, fontWeight: 700 }}>Rango salarial bruto anual</small>
              <div style={{ fontSize: 26, fontWeight: 800 }}>33.000 € – 36.000 €</div>
              <small style={{ color: "#8a5300", fontWeight: 700 }}>Cifra de ejemplo del caso, no un dato de la guía</small>
            </div>
          )}
        </div>
      </AppWindow>
      {showSheet && (
        <AppWindow x={520} y={36} w={730} h={540} url="docs.google.com/spreadsheets · modelo" style={{ opacity: inn(t, 9600, 500), transform: `translateX(${(1 - inn(t, 9600, 500)) * 50}px)` }}>
          <Sheet
            title="modelo-primer-equipo-remoto"
            widths={[184, 92, 92, 96, 104, 86]}
            letters={["A", "B", "C", "D", "E", "F"]}
            head={["Rol", "Fuente 1", "Fuente 2", "5 ofertas", "Punto medio", "Dispersión"]}
            startRow={4}
            rows={rows}
            num={[1, 2, 3, 4, 5]}
            input={[1, 2, 3]}
            sel={t > 17000 ? [1, 5] : t > 14800 ? [1, 4] : [1, 1]}
            fxRef={t > 17000 ? "F5" : t > 14800 ? "E5" : "B5"}
            fx={t > 17000 ? typed("=(MAX(B5:D5)-MIN(B5:D5))/E5", t, 17000, 28) : t > 14800 ? typed("=ROUND(MEDIAN(B5:D5),-2)", t, 14800, 28) : t > 10600 ? "33000" : ""}
            tabs={TABS.slice(1, 6)}
            active="Benchmark"
          />
        </AppWindow>
      )}
      <Toast t={t} at={18500} until={22300} x={600} y={460}>
        Dispersión &gt; 20 % → las fuentes no miden el mismo puesto
      </Toast>
      <Example x={30} y={596} t={t} at={22500} />
      <Cursor
        t={t}
        path={[
          [4000, [600, 640]],
          [4500, [200, 168]],
          [5500, [540, 168]],
          [6700, [200, 236]],
          [7400, [540, 236]],
          [9000, [400, 420]],
        ]}
        clicks={[4600, 5600, 6800, 7500]}
        hidden={t > 9500}
      />
    </div>
  );
}

// ── 11 · Bandas ───────────────────────────────────────────
function Bandas({ t }: SceneProps) {
  const steps = [
    { at: 0, ref: "I5", f: "=VLOOKUP(B5,Benchmark!$A$5:$E$9,5,FALSE)", col: 2 },
    { at: 5500, ref: "K5", f: "=VLOOKUP(J5,Supuestos!$A$16:$C$18,3,FALSE)", col: 3 },
    { at: 12000, ref: "L5", f: "=ROUND(I5*K5,-2)", col: 4 },
    { at: 17000, ref: "N5", f: "=ROUND(L5*(1+Supuestos!$B$12),-2)", col: 6 },
    { at: 22500, ref: "P5", f: "=O5/L5", col: 8 },
  ];
  const cur = [...steps].reverse().find((s) => t >= s.at) ?? steps[0];
  const fill = (col: number, i: number) => {
    const s = col === 5 ? steps[3] : steps.find((x) => x.col === col);
    if (!s) return true;
    return t > s.at + 1500 + i * 160;
  };
  const rows: SRow[] = ROLES.map((r, i) => ({
    cells: [
      r.k,
      r.country,
      fill(2, i) ? eur(r.ref) : "",
      fill(3, i) ? dec(r.factor) : "",
      fill(4, i) ? <b key="l">{eur(r.mid)}</b> : "",
      fill(5, i) ? eur(r.lo) : "",
      fill(6, i) ? eur(r.hi) : "",
      eur(r.offer),
      fill(8, i) ? <span key="p" style={{ color: GREEN, fontWeight: 700 }}>{dec(r.offer / r.mid)}</span> : "",
    ],
  }));
  const offerX = 20 + ((34000 - 29300) / (39700 - 29300)) * 480;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={36} w={1220} h={400} url="docs.google.com/spreadsheets · modelo" style={rise(inn(t, 0, 600), 30)}>
        <Sheet
          title="modelo-primer-equipo-remoto"
          widths={[220, 90, 130, 90, 140, 120, 120, 140, 100]}
          letters={["B", "F", "I", "K", "L", "M", "N", "O", "P"]}
          head={["Rol", "País", "Medio ref.", "Factor zona", "Medio ajustado", "Mínimo", "Máximo", "Salario ofertado", "Compa-ratio"]}
          startRow={4}
          rows={rows}
          num={[2, 3, 4, 5, 6, 7, 8]}
          input={[1, 7]}
          sel={[1, cur.col]}
          fxRef={cur.ref}
          fx={
            <>
              {typed(cur.f, t, cur.at + 300, 26)}
              {!typingDone(cur.f, t, cur.at + 300, 26) && <Caret t={t} color={BLUE} />}
            </>
          }
          tabs={TABS.slice(1, 7)}
          active="Roles"
        />
      </AppWindow>
      <div style={{ position: "absolute", left: 30, top: 456, width: 560, padding: "14px 20px", borderRadius: 18, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.14)", ...rise(inn(t, 12000, 600), 20) }}>
        <small style={{ color: AMBER, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 12 }}>Una banda · Operaciones</small>
        <svg width="520" height="80" viewBox="0 0 520 80" aria-hidden>
          <rect x="20" y="30" width="480" height="20" rx="10" fill="#eceaf6" />
          <rect x="20" y="30" width={480 * ease.out(prog(t, 17200, 19800))} height="20" rx="10" fill="#ffcf7a" />
          <line x1="260" y1="20" x2="260" y2="60" stroke={INK} strokeWidth="3" opacity={inn(t, 12600, 400)} />
          <text x="20" y="74" fontSize="12" fill={MUTED}>29.300 € (−15 %)</text>
          <text x="260" y="14" fontSize="12" fill={INK} fontWeight="700" textAnchor="middle">medio 34.500 €</text>
          <text x="500" y="74" fontSize="12" fill={MUTED} textAnchor="end">39.700 € (+15 %)</text>
          <g opacity={inn(t, 22800, 400)}>
            <path d={`M${offerX} 28 l-6 -10 h12 z`} fill={GREEN} />
          </g>
        </svg>
      </div>
      <div style={{ position: "absolute", left: 620, top: 456, width: 630, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {[
          { at: 5800, k: "Zonas (Supuestos)", v: "A España 1,00 · B Portugal 0,80 · C Latam 0,55" },
          { at: 12400, k: "Redondeo", v: "ROUND(…,-2): a la centena, ofertas limpias" },
          { at: 17400, k: "Ancho de banda", v: "Supuestos!B12 = 15 %, una sola celda para todo" },
          { at: 22800, k: "Compa-ratio", v: "Oferta / medio ajustado · sano entre 0,95 y 1,05" },
        ].map((c) => (
          <div key={c.k} style={{ padding: "12px 14px", borderRadius: 14, background: "#fff", boxShadow: "0 10px 26px rgba(41,29,112,.1)", ...rise(inn(t, c.at, 500), 12) }}>
            <b style={{ fontSize: 14 }}>{c.k}</b>
            <div style={{ fontSize: 13, color: "#55546a", marginTop: 2 }}>{c.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 12 · Global o por zona ────────────────────────────────
function Zonas({ t }: SceneProps) {
  const global = t > 17000;
  const pt = ROLES[1];
  const midPT = global ? pt.ref : pt.mid;
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ color: INK, top: 36, fontSize: 38, ...rise(inn(t, 0)) }}>
        ¿Pagas igual en todas partes <em>o por zona</em>?
      </h2>
      {[
        { k: "Global", at: 5500, pro: ["Simple de explicar", "Atrae talento en cualquier país"], con: ["Encarece los mercados con salarios más bajos"], on: global, tag: "Alternativa" },
        { k: "Por zona", at: 8000, pro: ["Ajusta al mercado local", "Más presupuesto para contratar antes"], con: ["Hay que revisar factores cada año"], on: !global && t > 11500, tag: "Tilde" },
      ].map((c, i) => (
        <div key={c.k} style={{ position: "absolute", left: 60 + i * 380, top: 120, width: 350, padding: "16px 20px", borderRadius: 18, background: "#fff", border: `3px solid ${c.on ? AMBER : "#e1e0ea"}`, boxShadow: "0 16px 40px rgba(41,29,112,.12)", ...rise(inn(t, c.at, 500), 16) }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <b style={{ fontSize: 22 }}>{c.k}</b>
            {c.on && <span style={{ padding: "4px 10px", borderRadius: 999, background: AMBER, color: "#fff", fontSize: 12, fontWeight: 800 }}>{c.tag}</span>}
          </div>
          {c.pro.map((p) => (
            <div key={p} style={{ fontSize: 15, marginTop: 8, color: "#0b7a6b" }}>
              ✓ {p}
            </div>
          ))}
          {c.con.map((p) => (
            <div key={p} style={{ fontSize: 15, marginTop: 8, color: RED }}>
              ✕ {p}
            </div>
          ))}
        </div>
      ))}
      <div style={{ position: "absolute", left: 60, top: 360, width: 730, padding: "16px 22px", borderRadius: 18, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.12)", ...rise(inn(t, 11500, 600), 16) }}>
        <small style={{ color: AMBER, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 12 }}>Con suelo: nunca por debajo del mínimo legal ni del convenio</small>
        <svg width="690" height="100" viewBox="0 0 690 100" aria-hidden>
          <rect x="10" y="48" width="670" height="16" rx="8" fill="#eceaf6" />
          <rect x="60" y="42" width="36" height="28" fill="none" stroke={RED} strokeWidth="2" strokeDasharray="4 3" opacity={inn(t, 12500, 400)} />
          <text x="78" y="90" textAnchor="middle" fontSize="12" fill={RED} fontWeight="700" opacity={inn(t, 12500, 400)}>
            suelo legal / convenio
          </text>
          {[
            { k: "Colombia", v: global ? 24000 : 13200, c: GREEN, y: 22 },
            { k: "Portugal", v: midPT, c: "#3f4ab8", y: 22 },
            { k: "España", v: 34500, c: INK, y: 36 },
          ].map((p) => {
            const x = 10 + (p.v / 45000) * 670;
            return (
              <g key={p.k} opacity={inn(t, 13200, 400)}>
                <circle cx={x} cy="56" r="9" fill={p.c} />
                <text x={x} y={p.y} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={p.c}>
                  {p.k} · {eur(p.v)}
                </text>
              </g>
            );
          })}
        </svg>
        <small style={{ color: MUTED }}>Punto medio de cada rol según la política elegida. Cifras de ejemplo.</small>
      </div>
      <AppWindow x={830} y={120} w={420} h={260} url="pestaña Supuestos" style={rise(inn(t, 9000, 600), 20)}>
        <Sheet
          title="Supuestos · zonas"
          widths={[60, 200, 90]}
          letters={["A", "B", "C"]}
          head={["Zona", "Descripción", "Factor"]}
          startRow={15}
          rows={[
            { cells: ["A", "España (referencia)", "1,00"] },
            { cells: ["B", "Portugal y UE sur", global ? "1,00" : "0,80"], hl: global && t < 18500 ? "#fff4dc" : undefined },
            { cells: ["C", "Latinoamérica", global ? "1,00" : "0,55"], hl: global && t < 18500 ? "#fff4dc" : undefined },
          ]}
          num={[2]}
          input={[2]}
          sel={global ? [2, 2] : undefined}
          fxRef={global ? "C17" : "C16"}
          fx="1"
        />
      </AppWindow>
      <Toast t={t} at={17400} until={20300} x={830} y={400}>
        Política global: factor 1 en todas las zonas
      </Toast>
      <Turn t={t} at={20500} min={9} />
    </div>
  );
}

// ── 13 · Coste real ───────────────────────────────────────
function Coste({ t }: SceneProps) {
  const rows: SRow[] = ROLES.map((r, i) => ({
    cells: [
      r.k,
      r.mod,
      eur(r.offer + r.variable),
      t > 3800 + i * 200 ? pct(r.employer, 0) : "",
      t > 4800 + i * 200 ? eur((r.offer + r.variable) * r.employer) : "",
      t > 16800 ? (r.eorYear ? <span key="e" style={{ color: "#8a5300", fontWeight: 700 }}>{eur(r.eorYear)}*</span> : "0 €") : "",
      t > 22400 + i * 150 ? <b key="t">{eur(r.total)}</b> : "",
      t > 22400 + i * 150 ? eur(r.monthly) : "",
    ],
    hl: (i === 1 && t > 16500 && t < 21500) || (i === 3 && t > 22000 && t < 25000) ? "#fff4dc" : undefined,
  }));
  const breakdown: [string, string][] = [
    ["Contingencias comunes", "23,60 %"],
    ["Desempleo (indefinido)", "5,50 %"],
    ["Formación profesional", "0,60 %"],
    ["FOGASA", "0,20 %"],
    ["MEI 2026", "0,75 %"],
    ["AT y EP (según actividad)", "≈ 1,50 %"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={36} w={420} h={300} url="deel.com/es/employee-cost-calculator" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fafaff", padding: "16px 22px", color: INK }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <CalcGlyph size={26} />
            <b style={{ fontSize: 16 }}>Calculadora de costes de empleo</b>
          </div>
          <small style={{ color: MUTED }}>Recreación genérica, sin marca</small>
          <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
            <Field label="País" value="España" t={t} at={10800} w={370} />
            <Field label="Salario bruto anual" value="34.000 EUR" t={t} at={11700} w={370} />
          </div>
          {t > 13400 && (
            <div style={{ marginTop: 10, padding: "8px 12px", borderRadius: 10, background: "#fff", border: "1px solid #e1e0ea", fontSize: 13, ...pop(inn(t, 13400, 400)) }}>
              <b>Coste total estimado</b> = salario + cargas de empresa
              <div style={{ color: MUTED, fontSize: 12 }}>Compara su % con el de tu hoja</div>
            </div>
          )}
        </div>
      </AppWindow>
      <div style={{ position: "absolute", left: 30, top: 350, width: 420, padding: "12px 16px", borderRadius: 16, background: "#fff", boxShadow: "0 14px 34px rgba(41,29,112,.12)", ...rise(inn(t, 3600, 500), 14) }}>
        <small style={{ color: AMBER, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", fontSize: 11.5 }}>España · cuota empresa ilustrativa · seg-social.es</small>
        {breakdown.map(([k, v], i) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "3px 0", borderTop: i ? "1px dashed #e6e4f0" : undefined, ...rise(inn(t, 4000 + i * 250, 300), 6) }}>
            <span>{k}</span>
            <b>{v}</b>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, paddingTop: 5, borderTop: `2px solid ${INK}`, fontWeight: 800 }}>
          <span>Total aprox.</span>
          <span>≈ 32 %</span>
        </div>
      </div>
      <AppWindow x={470} y={36} w={780} h={400} url="docs.google.com/spreadsheets · modelo" style={rise(inn(t, 300, 600), 30)}>
        <Sheet
          title="modelo-primer-equipo-remoto"
          widths={[166, 84, 92, 60, 90, 86, 96, 66]}
          letters={["A", "C", "D", "E", "F", "G", "J", "K"]}
          head={["Rol", "Modalidad", "Salario+var.", "% emp.", "Cotización", "Cuota EOR", "Coste anual", "Mes"]}
          startRow={4}
          rows={rows}
          num={[2, 3, 4, 5, 6, 7]}
          sel={t > 22000 ? [1, 6] : t > 16500 ? [2, 5] : [1, 3]}
          fxRef={t > 22000 ? "J5" : t > 16500 ? "G6" : "E5"}
          fx={t > 22000 ? "=D5+F5+G5+H5+I5" : t > 16500 ? '=IF(C6="EOR",Supuestos!$B$11*12,0)' : '=IF(C5="Contractor",0,VLOOKUP(B5,Supuestos!$A$23:$C$25,3,FALSE))'}
          tabs={TABS.slice(2, 8)}
          active="Coste"
          fs={12}
        />
      </AppWindow>
      <div style={{ position: "absolute", left: 470, top: 450, width: 780, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={{ padding: "12px 16px", borderRadius: 14, background: "#fff", boxShadow: "0 10px 26px rgba(41,29,112,.1)", fontSize: 14, ...rise(inn(t, 16500, 500), 12) }}>
          <b>* Portugal por EOR</b>: Tilde no tiene sociedad allí. La cuota de 600 €/mes es <b style={{ color: RED }}>ficticia</b>: pide la tuya.
        </div>
        <div style={{ padding: "12px 16px", borderRadius: 14, background: "#fff", boxShadow: "0 10px 26px rgba(41,29,112,.1)", fontSize: 14, ...rise(inn(t, 22000, 500), 12) }}>
          <b>Colombia, contractor</b>: factura sin cotización de empresa. A todos: herramientas 95 €/mes y equipo amortizado.
        </div>
      </div>
      <Example x={470} y={590} t={t} at={10500}>
        % ilustrativos: confírmalos con la fuente oficial y una asesoría
      </Example>
    </div>
  );
}

// ── 14 · Plan de 12 meses ─────────────────────────────────
function Plan({ t }: SceneProps) {
  const sweep = (r: number, m: number) => t > 4800 + (m + r * 0.6) * 450;
  const rows: SRow[] = [
    ...ROLES.map((r, ri) => ({
      cells: [r.k, ...MONTHS.map((_, m) => (sweep(ri, m) ? (m + 1 >= r.start ? n0(r.monthly) : <span key={m} style={{ color: "#c3c1d0" }}>0</span>) : "")), t > 11200 ? <b key="y">{n0(r.monthly * (13 - r.start))}</b> : ""],
    })),
    { cells: ["Total mes", ...MONTH_TOTAL.map((v, m) => (t > 11400 + m * 60 ? n0(v) : "")), t > 12200 ? n0(YEAR1) : ""], bold: true, hl: "#e7f6f3" },
    { cells: ["Personas", ...HEADCOUNT.map((v, m) => (t > 12600 + m * 60 ? String(v) : "")), ""], bold: true, hl: "#e7f6f3" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={20} y={24} w={1240} h={412} url="docs.google.com/spreadsheets · modelo" style={rise(inn(t, 0, 600), 30)}>
        <Sheet
          title="modelo-primer-equipo-remoto"
          widths={[200, ...MONTHS.map(() => 70), 96]}
          letters={["A", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O"]}
          head={["Rol", ...MONTHS.map((m, i) => `${i + 1} · ${m}`), "Año 1"]}
          startRow={4}
          rows={rows}
          num={Array.from({ length: 13 }, (_, i) => i + 1)}
          sel={t > 12400 ? [7, 1] : t > 11000 ? [6, 1] : [1, 1]}
          fxRef={t > 12400 ? "C12" : t > 11000 ? "C10" : "C5"}
          fx={t > 12400 ? '=COUNTIF(Roles!$S$5:$S$9,"<="&C$4)+1' : t > 11000 ? "=SUM(C5:C9)" : typed("=IF(C$4>=Roles!$S5,Coste!$K5,0)", t, 4600, 22)}
          tabs={TABS.slice(2, 8)}
          active="Plan 12 meses"
          fs={11.5}
        />
      </AppWindow>
      <div style={{ position: "absolute", left: 20, top: 452, width: 760, height: 186, padding: "14px 18px", borderRadius: 18, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.12)", ...rise(inn(t, 13000, 600), 16) }}>
        <small style={{ color: MUTED, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", fontSize: 11.5 }}>Coste del equipo por mes (gráfico de la hoja)</small>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 136, marginTop: 6 }}>
          {MONTH_TOTAL.map((v, i) => (
            <div key={i} style={{ flex: 1, display: "grid", justifyItems: "center", gap: 3 }}>
              <small style={{ fontSize: 9.5, color: MUTED, opacity: inn(t, 14500 + i * 80, 300) }}>{dec(v / 1000, 1)}k</small>
              <i style={{ display: "block", width: "100%", height: (v / MONTH_TOTAL[11]) * 92 * ease.out(prog(t, 13600 + i * 80, 14600 + i * 80)), background: "#5b4bf5", borderRadius: "4px 4px 0 0" }} />
              <small style={{ fontSize: 10, color: MUTED }}>{MONTHS[i]}</small>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 800, top: 452, width: 460, display: "grid", gap: 8 }}>
        {[
          { m: "ene", k: "Operaciones (España)", p: 1 as Phase },
          { m: "feb", k: "Calidad (Portugal · EOR)", p: 1 as Phase },
          { m: "abr", k: "Ventas (España)", p: 2 as Phase },
          { m: "jul", k: "Atención (Colombia · contractor)", p: 3 as Phase },
          { m: "sep", k: "Marketing (España)", p: 3 as Phase },
        ].map((x, i) => (
          <div key={x.k} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 12px", borderRadius: 12, background: "#fff", borderLeft: `6px solid ${PHASE[x.p]}`, fontSize: 14, fontWeight: 600, ...rise(inn(t, 16600 + i * 600, 400), 8) }}>
            <b style={{ width: 36, color: MUTED }}>{x.m}</b>
            {x.k}
          </div>
        ))}
      </div>
      <Turn t={t} at={21500} min={7} />
    </div>
  );
}

// ── 15 · Escenarios ───────────────────────────────────────
function Escenarios({ t }: SceneProps) {
  const sc = [
    { k: "Conservador", rev: 360000, at: 10000 },
    { k: "Base", rev: REVENUE, at: 4000 },
    { k: "Optimista", rev: 480000, at: 7000 },
  ];
  const target = 0.4;
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ color: INK, top: 30, fontSize: 36, ...rise(inn(t, 0)) }}>
        ¿Y si el año <em>va peor</em>?
      </h2>
      {sc.map((s, i) => {
        const r = YEAR1 / s.rev;
        const ok = r <= target;
        const p = inn(t, s.at, 500);
        const R = 62;
        const C = 2 * Math.PI * R;
        const fillK = ease.out(prog(t, s.at + 300, s.at + 1800));
        return (
          <div key={s.k} style={{ position: "absolute", left: 60 + i * 395, top: 100, width: 370, padding: "16px 20px", borderRadius: 20, background: "#fff", border: `3px solid ${t > s.at + 1800 ? (ok ? GREEN : RED) : "#e6e5ee"}`, boxShadow: "0 16px 40px rgba(41,29,112,.12)", display: "grid", justifyItems: "center", gap: 6, ...pop(p) }}>
            <b style={{ fontSize: 20 }}>{s.k}</b>
            <small style={{ color: MUTED, fontSize: 14 }}>Ingresos {eur(s.rev)}</small>
            <svg width="150" height="150" viewBox="0 0 150 150" aria-hidden>
              <circle cx="75" cy="75" r={R} stroke="#eceaf6" strokeWidth="16" fill="none" />
              <circle cx="75" cy="75" r={R} stroke={ok ? GREEN : RED} strokeWidth="16" fill="none" strokeDasharray={C} strokeDashoffset={C * (1 - r * fillK)} transform="rotate(-90 75 75)" strokeLinecap="round" />
              <line x1="75" y1="5" x2="75" y2="25" stroke={INK} strokeWidth="3" transform={`rotate(${target * 360} 75 75)`} />
              <text x="75" y="82" textAnchor="middle" fontSize="24" fontWeight="800" fill={INK}>
                {pct(r * fillK)}
              </text>
            </svg>
            <span style={{ padding: "5px 14px", borderRadius: 999, background: ok ? "#e7f6f3" : "#fdecea", color: ok ? "#0b7a6b" : RED, fontWeight: 800, opacity: inn(t, s.at + 1800, 300) }}>{ok ? "OK" : "Revisar"}</span>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 60, top: 432, width: 760, padding: "16px 20px", borderRadius: 18, background: INK, color: "#fff", ...rise(inn(t, 15500, 600), 16) }}>
        <small style={{ color: "#ffcf7a", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 12 }}>El ritmo · diciembre × 12</small>
        <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginTop: 4 }}>
          <b style={{ fontSize: 34 }}>{eur(RUNRATE)}</b>
          <span style={{ fontSize: 20, color: "#ffb4a6", fontWeight: 800 }}>{pct(RUNRATE / REVENUE)} de los ingresos base</span>
        </div>
        <code style={{ color: "#b9b2ff", fontSize: 13 }}>Escenarios!C9 = &apos;Plan 12 meses&apos;!N10*12</code>
      </div>
      <div style={{ position: "absolute", left: 850, top: 432, width: 370, padding: "16px 18px", borderRadius: 18, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.12)", fontSize: 15, lineHeight: 1.4, ...rise(inn(t, 20500, 500), 16) }}>
        <b>Si no cuadra</b>: retrasa la fase 3 (Roles, columna S) o empieza ese rol a media jornada. La hoja se recalcula sola.
      </div>
      <div style={{ position: "absolute", left: 60, top: 600, fontSize: 13, color: MUTED, fontWeight: 600, ...rise(inn(t, 4500, 400)) }}>Objetivo de la hoja Supuestos: coste del equipo ≤ 40 % de los ingresos · coste del año 1: {eur(YEAR1)}</div>
    </div>
  );
}

// ── 16 · La oferta transparente ───────────────────────────
function Oferta({ t }: SceneProps) {
  const reqs = [
    { k: "Retribución inicial del puesto en la oferta", at: 9500, line: 2 },
    { k: "Convenio colectivo aplicable", at: 11500, line: 3 },
    { k: "Sin preguntas sobre el historial retributivo", at: 13500, line: 6 },
  ];
  const adLines = JOB_AD.split("\n").reduce<string[]>((acc, l) => (/^[a-zé]/.test(l) && acc.length ? [...acc.slice(0, -1), `${acc[acc.length - 1]} ${l}`] : [...acc, l]), []);
  const checked = (line: number) => reqs.some((r, i) => r.line === line && t > 16000 + i * 500);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 40, top: 50, width: 480, padding: "20px 24px", borderRadius: 20, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.14)", ...rise(inn(t, 0, 600), 20) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 12 }}>España · novedad</small>
        <h3 style={{ margin: "6px 0 4px", fontSize: 24, letterSpacing: "-0.02em" }}>Transparencia retributiva previa al empleo</h3>
        <div style={{ fontSize: 14, color: "#55546a", lineHeight: 1.45, ...rise(inn(t, 4000, 500), 8) }}>
          Ley 3/2023 de Empleo, art. 5 g), en la redacción del <b>Real Decreto-ley 39/2026</b>. En vigor desde el <b>19/11/2026</b>.
          <div style={{ fontFamily: "var(--axr-code, ui-monospace, monospace)", fontSize: 12.5, color: "#3f4ab8", marginTop: 4 }}>boe.es · BOE-A-2026-24121</div>
        </div>
        <div style={{ display: "grid", gap: 8, marginTop: 14 }}>
          {reqs.map((r) => (
            <div key={r.k} style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 12px", borderRadius: 12, background: "#f4f3fb", fontSize: 14.5, fontWeight: 600, ...rise(inn(t, r.at, 400), 8) }}>
              <span style={{ display: "grid", placeItems: "center", width: 24, height: 24, borderRadius: 6, background: "#5b4bf5", color: "#fff", fontSize: 13, flex: "none" }}>§</span>
              {r.k}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 12, background: "#fff4dc", color: "#8a5300", fontSize: 13, fontWeight: 700, ...rise(inn(t, 16500, 400), 8) }}>
          Resumen orientativo. Confírmalo con tu asesoría; en Portugal y otros países, con su norma.
        </div>
      </div>
      <AppWindow x={550} y={50} w={700} h={520} url="politica-retributiva-y-oferta.docx" style={rise(inn(t, 2000, 600), 30)}>
        <DocShell title="politica-retributiva-y-oferta.docx">
          <small style={{ color: MUTED, fontWeight: 700 }}>3. Anuncio de ejemplo</small>
          <div style={{ display: "grid", gap: 6, marginTop: 8 }}>
            {adLines.map((l, i) => {
              const c = checked(i);
              return (
                <div key={i} style={{ display: "flex", gap: 8, fontSize: 13, lineHeight: 1.4, padding: "4px 6px", borderRadius: 6, background: c ? "#e7f6f3" : undefined, opacity: inn(t, 2600 + i * 250, 300) }}>
                  <span style={{ width: 16, flex: "none", color: GREEN, fontWeight: 800 }}>{c ? "✓" : ""}</span>
                  <span>{l}</span>
                </div>
              );
            })}
          </div>
        </DocShell>
      </AppWindow>
      <Turn t={t} at={21500} min={4} />
    </div>
  );
}

// ── 17 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "Personas, no roles", bad: "«Lucas» · «Marta»", good: "Operaciones · Ventas", fix: "Una caja por rol" },
    { at: 8000, title: "Presupuesto = salarios", bad: "146.200 €", good: "157.538 € año 1", fix: "Cotización + EOR + equipo" },
    { at: 12500, title: "Contractor con jefe y horario", bad: "Horario fijo · exclusiva", good: "Entregables y autonomía", fix: "Revisa la modalidad" },
    { at: 17500, title: "Regatear cada sueldo", bad: "Cada oferta, a ojo", good: "Banda + compa-ratio", fix: "Misma respuesta a todos" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 50, ...rise(inn(t, 0)) }}>
        4 errores que vemos <em>siempre</em>
      </h2>
      {cards.map((c, i) => {
        const p = inn(t, c.at, 600);
        const fixed = prog(t, c.at + 2300, c.at + 3000);
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 40 + i * 302, width: 282, height: 290, top: 170, ...pop(p) }}>
            <span className="axr-vs__err-n">0{i + 1}</span>
            <b style={{ fontSize: 19 }}>{c.title}</b>
            <div className="axr-vs__err-mock" style={{ height: 140 }}>
              <p style={{ color: fixed > 0.5 ? INK : "#8a8597", fontSize: 18 }}>{fixed > 0.5 ? c.good : c.bad}</p>
            </div>
            <span className={`axr-vs__err-tag${fixed > 0.5 ? " is-ok" : ""}`}>{fixed > 0.5 ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 40, top: 490, color: "#d4cffa", fontSize: 14, fontWeight: 600, ...rise(inn(t, 15000, 400)) }}>
        La modalidad depende de la ley de cada país: no es asesoramiento legal, confírmala con una asesoría.
      </div>
    </div>
  );
}

// ── 18 · Prueba con una candidatura ───────────────────────
function Prueba({ t }: SceneProps) {
  const r = ROLES[0];
  const ask = 41000;
  const askTxt = typed("41000", t, 3800, 8);
  const flag = t > 8000;
  const scaleX = (v: number) => 30 + ((v - 26000) / (44000 - 26000)) * 520;
  const m = ease.out(prog(t, 5200, 7200));
  const reply = OUT_OF_BAND_REPLY.replace(/\n/g, " ");
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={30} w={1220} h={236} url="docs.google.com/spreadsheets · modelo" style={rise(inn(t, 0, 600), 30)}>
        <Sheet
          title="modelo-primer-equipo-remoto"
          widths={[230, 120, 120, 120, 140, 120, 300]}
          letters={["B", "L", "M", "N", "O", "T", "U"]}
          head={["Rol", "Medio ajustado", "Mínimo", "Máximo", "Salario ofertado", "Petición", "Petición vs banda"]}
          startRow={4}
          rows={[
            {
              cells: [r.k, eur(r.mid), eur(r.lo), eur(r.hi), eur(r.offer), t > 3800 ? askTxt.replace(/\B(?=(\d{3})+(?!\d))/g, ".") : "", flag ? <b key="f" style={{ color: RED }}>Fuera de banda: +1.300 €</b> : t > 6000 ? "…" : ""],
              hl: flag ? "#fdecea" : undefined,
            },
          ]}
          num={[1, 2, 3, 4, 5]}
          input={[4, 5]}
          sel={flag ? [1, 6] : [1, 5]}
          fxRef={flag ? "U5" : "T5"}
          fx={flag ? '=IF(T5="","",IF(T5>N5,"Fuera de banda: +"&TEXT(T5-N5,"#,##0")&" €","En banda"))' : askTxt}
          tabs={TABS.slice(2, 7)}
          active="Roles"
        />
      </AppWindow>
      <div style={{ position: "absolute", left: 30, top: 290, width: 600, padding: "16px 20px", borderRadius: 20, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.14)", ...rise(inn(t, 5000, 600), 20) }}>
        <small style={{ color: AMBER, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 12 }}>Candidatura de ejemplo · Operaciones</small>
        <svg width="560" height="120" viewBox="0 0 560 120" aria-hidden>
          <rect x="30" y="56" width="520" height="12" rx="6" fill="#eceaf6" />
          <rect x={scaleX(r.lo)} y="50" width={scaleX(r.hi) - scaleX(r.lo)} height="24" rx="12" fill="#ffcf7a" />
          <line x1={scaleX(r.mid)} y1="40" x2={scaleX(r.mid)} y2="84" stroke={INK} strokeWidth="3" />
          <text x={scaleX(r.lo)} y="102" fontSize="12" fill={MUTED} textAnchor="middle">
            {eur(r.lo)}
          </text>
          <text x={scaleX(r.mid)} y="102" fontSize="12" fill={INK} textAnchor="middle" fontWeight="700">
            {eur(r.mid)}
          </text>
          <text x={scaleX(r.hi)} y="102" fontSize="12" fill={MUTED} textAnchor="middle">
            {eur(r.hi)}
          </text>
          <g transform={`translate(${scaleX(26000 + (ask - 26000) * m)} 0)`} opacity={inn(t, 5200, 300)}>
            <path d="M0 48 L-8 32 H8 Z" fill={flag ? "#e4462f" : INK} />
            <text x="0" y="24" fontSize="13" fontWeight="800" textAnchor="middle" fill={flag ? RED : INK}>
              pide {eur(ask)}
            </text>
          </g>
          <g transform={`translate(${scaleX(36500)} 0)`} opacity={inn(t, 19000, 400)}>
            <path d="M0 48 L-8 32 H8 Z" fill={GREEN} />
            <text x="0" y="24" fontSize="13" fontWeight="800" textAnchor="middle" fill={GREEN}>
              oferta 36.500 €
            </text>
          </g>
        </svg>
        <div style={{ display: "flex", gap: 10, ...rise(inn(t, 19000, 500), 8) }}>
          <span style={{ padding: "6px 12px", borderRadius: 999, background: "#fff4dc", color: "#8a5300", fontWeight: 800, fontSize: 14 }}>Compa-ratio 1,06 · aprobado por escrito</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 650, top: 290, width: 600, padding: "16px 20px", borderRadius: 20, background: "#fffdf5", border: "1px solid #f0e9cf", boxShadow: "0 20px 50px rgba(41,29,112,.14)", ...rise(inn(t, 12800, 600), 20) }}>
        <small style={{ color: MUTED, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", fontSize: 12 }}>Respuesta · plantilla del kit</small>
        <p style={{ margin: "8px 0 0", fontSize: 14.5, lineHeight: 1.5 }}>
          {typed(reply, t, 13200, 70)}
          {t > 13200 && !typingDone(reply, t, 13200, 70) && <Caret t={t} color={INK} />}
        </p>
      </div>
      <Example x={30} y={600} t={t} at={1000} />
    </div>
  );
}

// ── 19 · Dashboard ────────────────────────────────────────
function Dashboard({ t }: SceneProps) {
  const count = (v: number, at: number) => v * ease.out(prog(t, at, at + 1400));
  const kpis = [
    { k: "Personas al final del año", v: n0(count(6, 3500)) },
    { k: "Roles nuevos", v: n0(count(5, 3700)) },
    { k: "Masa salarial anual (ofertas)", v: eur(count(PAYROLL, 4500)) },
    { k: "Coste del equipo en el año 1", v: eur(count(YEAR1, 8500)) },
    { k: "Coste anualizado (diciembre × 12)", v: eur(count(RUNRATE, 9200)) },
    { k: "Coste año 1 / ingresos base", v: pct(count(YEAR1 / REVENUE, 9800)) },
    { k: "Objetivo", v: "40,0 %" },
    { k: "Roles con oferta fuera de banda", v: "0" },
    { k: "Escenario conservador", v: "Revisar" },
  ];
  let cum = 0;
  const cumul = MONTH_TOTAL.map((v) => (cum += v));
  const pts = cumul.map((v, i) => `${20 + i * 40},${170 - (v / YEAR1) * 150}`).join(" ");
  const draw = ease.inOut(prog(t, 9000, 12500));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={36} w={1220} h={540} url="docs.google.com/spreadsheets · modelo" style={rise(inn(t, 0, 600), 30)}>
        <Sheet
          title="modelo-primer-equipo-remoto"
          widths={[300, 170]}
          letters={["A", "B"]}
          head={["Indicador", "Valor"]}
          startRow={4}
          rows={kpis.map((x, i) => ({ cells: [x.k, <b key="v" style={{ color: x.v === "Revisar" ? RED : undefined }}>{x.v}</b>], hl: i === 5 && t > 9800 && t < 13500 ? "#e7f6f3" : undefined }))}
          num={[1]}
          sel={[6, 1]}
          fxRef="B10"
          fx="=Escenarios!D6"
          tabs={TABS}
          active="Dashboard"
          fs={13}
        />
        <div style={{ position: "absolute", left: 560, top: 110, width: 610, height: 300, padding: "14px 18px", borderRadius: 8, border: "1px solid #e2e3e3", background: "#fff" }}>
          <b style={{ fontSize: 14 }}>Coste acumulado del equipo (ejemplo)</b>
          <svg width="570" height="228" viewBox="0 0 500 200" style={{ marginTop: 10 }} aria-hidden>
            {[0, 1, 2, 3].map((g) => (
              <line key={g} x1="20" x2="470" y1={20 + g * 50} y2={20 + g * 50} stroke="#eceaf6" />
            ))}
            <polyline points={pts} fill="none" stroke="#5b4bf5" strokeWidth="3.5" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
            {MONTHS.map((mm, i) => (
              <text key={mm} x={20 + i * 40} y="195" fontSize="11" fill={MUTED} textAnchor="middle">
                {mm}
              </text>
            ))}
            <text x="460" y="14" fontSize="12" fill={INK} fontWeight="700" textAnchor="end" opacity={inn(t, 12500, 400)}>
              {eur(YEAR1)}
            </text>
          </svg>
        </div>
      </AppWindow>
      <Toast t={t} at={14200} until={17800} x={600} y={480} tone="ok">
        Cambia una celda amarilla → todo se recalcula
      </Toast>
      <Spot t={t} at={8600} until={13400} x={64} y={36 + 40 + G.tb + G.fx + G.ch + G.hr + G.rh * 3} w={470} h={G.rh * 3} r={4} />
      <Turn t={t} at={18000} min={3} />
    </div>
  );
}

// ── 20 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { n: "01", k: "Resultado", v: "Organigrama por roles, bandas por zona, coste real y plan de 12 meses" },
    { n: "02", k: "Kit", v: "Modelo .xlsx de 8 pestañas, 2 CSV, fichas, política retributiva y prompts" },
    { n: "03", k: "Checklist", v: "Inventario, fichas, benchmark, compa-ratio, escenarios y oferta transparente" },
  ];
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 14400, 15200);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" />
      <div style={{ opacity: 1 - end }}>
        <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
          Lo que te llevas
        </h2>
        {items.map((it, i) => (
          <div key={it.k} className="axr-vs__take" style={{ left: 110 + i * 360, ...pop(inn(t, 600 + i * 500, 600)) }}>
            <span style={{ fontSize: 30, fontWeight: 800, color: "#ffcf7a" }}>{it.n}</span>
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
          <span key={w} style={rise(inn(t, 15000 + i * 500, 600), 30)}>
            {w}
          </span>
        ))}
        <em style={{ opacity: inn(t, 16600, 600) }}>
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
  descargables: Descargables,
  inventario: Inventario,
  areas: Areas,
  organigrama: Organigrama,
  fichas: Fichas,
  benchmark: Benchmark,
  bandas: Bandas,
  zonas: Zonas,
  coste: Coste,
  plan: Plan,
  escenarios: Escenarios,
  oferta: Oferta,
  errores: Errores,
  prueba: Prueba,
  dashboard: Dashboard,
  cierre: Cierre,
};
