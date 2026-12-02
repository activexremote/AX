"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Camera, Caret, Cursor, Spot, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, ToolGlyph, type SceneProps } from "@/components/challenges/videos/kit";
import { BRIO, PROJECT_INSTRUCTIONS, TASKS } from "@/lib/challenges/videos/precios-servicios";

// ══════════════════════════════════════════════════════════
//  Challenge 03 · Pon precio a tus servicios como un profesional (PRO)
//  Las 21 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/precios-servicios.ts: los instantes de aquí van
//  atados a esos subtítulos, así que si se mueve uno hay que mover el otro.
//
//  Google Sheets, ChatGPT, PandaDoc, Stripe y Netlify son recreaciones
//  propias (distribución, menús y textos que se van a buscar), sin logotipos
//  ni capturas. Las cifras son las del modelo descargable.
// ══════════════════════════════════════════════════════════

const VIOLET = "#5b4bf5";
const BRIO_C = "#e0702e";
const SHEET_BLUE = "#1a73e8";
const SHEET_GREEN = "#188038";
const OK = "#0f9d8a";
const BAD = "#d93025";
const INK = "#1d1a24";
const PANDA = "#248567";
const STRIPE = "#635bff";

const IN_BG = "#fff2cc";
const CALC_BG = "#f4f4f8";
const KEY_BG = "#fde9dc";
const SEC_BG = "#edebfd";

// ── Formato español: 3.500,00 € · 44,7 % ──────────────────
function eur(n: number, dec = false): string {
  const fixed = dec ? n.toFixed(2) : Math.round(n).toString();
  const [i, d] = fixed.split(".");
  const ip = i.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${ip}${d ? `,${d}` : ""} €`;
}
function pct(n: number, dec = 1): string {
  return `${(n * 100).toFixed(dec).replace(".", ",")} %`;
}
function hrs(n: number): string {
  return `${n.toFixed(1).replace(".", ",")} h`;
}

const T = BRIO.tiers;

// ── Iconos propios (no logotipos) ─────────────────────────
function SheetGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <path d="M9 3h16l8 8v24a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill={SHEET_GREEN} />
      <path d="M25 3v8h8" fill="#7fc39a" />
      <rect x="12" y="17" width="16" height="13" rx="1" fill="#fff" />
      <path d="M12 21.5h16M12 25.8h16M18 17v13" stroke={SHEET_GREEN} strokeWidth="1.4" />
    </svg>
  );
}

function ChatGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <path d="M8 6h24a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H17l-7 6v-6H8a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4z" fill="#202123" />
      <path d="M20 10.5l1.7 4.6 4.6 1.7-4.6 1.7-1.7 4.6-1.7-4.6-4.6-1.7 4.6-1.7z" fill="#fff" />
    </svg>
  );
}

function SignGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="7" y="4" width="24" height="32" rx="3" fill="#fff" stroke={PANDA} strokeWidth="2.2" />
      <path d="M12 12h14M12 17h14M12 22h8" stroke="#9ccbb9" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 30c3-4 5 1 7-2s3 1 6-1" fill="none" stroke={PANDA} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function CardGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="9" width="34" height="23" rx="4" fill={STRIPE} />
      <rect x="3" y="14" width="34" height="4.5" fill="#3d35c9" />
      <rect x="8" y="23" width="12" height="3" rx="1.5" fill="#cfccff" />
    </svg>
  );
}

function FileBadge({ ext, size = 46 }: { ext: string; size?: number }) {
  const colors: Record<string, string> = { XLSX: SHEET_GREEN, DOCX: "#2b579a", PDF: BAD, MD: INK, ZIP: "#b26b00" };
  return (
    <span
      style={{
        display: "grid",
        placeItems: "center",
        width: size,
        height: size * 1.2,
        borderRadius: 7,
        background: colors[ext] ?? INK,
        color: "#fff",
        fontSize: size * 0.26,
        fontWeight: 800,
        letterSpacing: "0.02em",
        flex: "none",
      }}
    >
      {ext}
    </span>
  );
}

function BrioMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 22 22" aria-hidden>
      <rect width="22" height="22" rx="6" fill={BRIO_C} />
      <path d="M7 5.5v11h4.6a3 3 0 0 0 0-6H7m4.2 0a2.6 2.6 0 0 0 0-5H7" fill="none" stroke="#fff" strokeWidth="1.9" />
    </svg>
  );
}

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

function Card({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ position: "absolute", padding: "18px 20px", borderRadius: 18, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.22)", color: INK, display: "grid", gap: 10, ...style }}>
      {children}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Hoja de cálculo
// ══════════════════════════════════════════════════════════
type CellSpec = { v?: ReactNode; b?: boolean; bg?: string; color?: string; right?: boolean; i?: boolean; small?: boolean };

type Entry = {
  ref: string;
  at: number;
  /** Lo que se teclea (y lo que enseña la barra de fórmulas). */
  text: string;
  /** Lo que muestra la celda al pulsar Intro. Sin valor: el propio texto. */
  value?: ReactNode;
  cps?: number;
  /** Rellenada al arrastrar: aparece de golpe, sin teclear. */
  fill?: boolean;
  b?: boolean;
  bg?: string;
  color?: string;
};

/** Las celdas que hay escritas en `t`, la seleccionada y la barra de fórmulas. */
function play(t: number, entries: readonly Entry[]) {
  const cells: Record<string, CellSpec> = {};
  let sel: string | undefined;
  let fbar = "";
  let lastAt = -Infinity;
  for (const e of entries) {
    if (t < e.at) continue;
    const cps = e.cps ?? 18;
    const end = e.fill ? e.at : e.at + (e.text.length / cps) * 1000;
    const typing = !e.fill && t < end + 250;
    const shown = typing ? typed(e.text, t, e.at, cps) : e.text;
    cells[e.ref] = {
      v: typing ? (
        <>
          {shown}
          <Caret t={t} color={SHEET_BLUE} />
        </>
      ) : (
        e.value ?? e.text
      ),
      b: e.b,
      bg: e.bg,
      color: e.color,
      right: !typing && e.value !== undefined,
    };
    if (e.at >= lastAt) {
      lastAt = e.at;
      sel = e.ref;
      fbar = shown;
    }
  }
  return { cells, sel, fbar };
}

/** Celdas fijas (las que ya estaban en el modelo). */
function S(list: readonly (readonly [string, ReactNode, CellSpec?])[]): Record<string, CellSpec> {
  const out: Record<string, CellSpec> = {};
  for (const [ref, v, o] of list) out[ref] = { v, ...o };
  return out;
}

const ROW_H = 28;
const NUM_W = 40;
const HEAD_H = 26;
/** Altura de las barras de arriba: título, herramientas y fórmula. */
const TOP_H = 48 + 34 + 32;
/** La ventana de la hoja siempre en el mismo sitio, para poder apuntar. */
const WIN = { x: 60, y: 30, w: 1160, h: 600 } as const;
const VISIBLE = 13;

function parseRef(ref: string): [number, number] {
  const m = /^([A-Z])(\d+)$/.exec(ref);
  if (!m) return [0, 1];
  return [m[1].charCodeAt(0) - 65, Number(m[2])];
}

function rectOf(cols: readonly number[], ref: string, start = 1) {
  const [c, r] = parseRef(ref);
  const x = NUM_W + cols.slice(0, c).reduce((a, b) => a + b, 0);
  const y = TOP_H + HEAD_H + (r - start) * ROW_H;
  return { x, y, w: cols[c] ?? 100, h: ROW_H };
}

/** Centro de una celda en coordenadas del escenario. */
function at(cols: readonly number[], ref: string, start = 1): [number, number] {
  const r = rectOf(cols, ref, start);
  return [WIN.x + r.x + r.w / 2, WIN.y + 40 + r.y + r.h / 2];
}

/** Rectángulo de una celda en coordenadas del escenario (para Spot). */
function box(cols: readonly number[], a: string, b: string, start = 1) {
  const r1 = rectOf(cols, a, start);
  const r2 = rectOf(cols, b, start);
  return { x: WIN.x + r1.x, y: WIN.y + 40 + r1.y, w: r2.x + r2.w - r1.x, h: r2.y + r2.h - r1.y };
}

const TABS = ["Instrucciones", "Supuestos", "Coste", "Niveles", "Escenarios", "Dashboard"];

function SheetsApp({
  cols,
  start = 1,
  cells,
  sel,
  fbar,
  range,
  fillRange,
  active,
}: {
  cols: readonly number[];
  start?: number;
  cells: Record<string, CellSpec>;
  sel?: string;
  fbar: string;
  range?: [string, string];
  fillRange?: [string, string];
  active: string;
}) {
  const letters = cols.map((_, i) => String.fromCharCode(65 + i));
  const rel = (a: string, b: string) => {
    const r1 = rectOf(cols, a, start);
    const r2 = rectOf(cols, b, start);
    return { left: r1.x, top: r1.y, width: r2.x + r2.w - r1.x, height: r2.y + r2.h - r1.y };
  };
  const totalW = cols.reduce((a, b) => a + b, 0);
  const visible = (ref: string) => {
    const r = parseRef(ref)[1];
    return r >= start && r < start + VISIBLE;
  };
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", fontSize: 13, color: "#202124", overflow: "hidden" }}>
      <div style={{ height: 48, display: "flex", alignItems: "center", gap: 12, padding: "0 14px", borderBottom: "1px solid #eceff1" }}>
        <SheetGlyph size={28} />
        <div style={{ display: "grid", gap: 2 }}>
          <span style={{ fontSize: 16 }}>modelo-precios-estudio-brio</span>
          <span style={{ display: "flex", gap: 12, fontSize: 12, color: "#444746" }}>
            {["Archivo", "Editar", "Ver", "Insertar", "Formato", "Datos", "Herramientas", "Extensiones", "Ayuda"].map((m) => (
              <span key={m}>{m}</span>
            ))}
          </span>
        </div>
        <span style={{ marginLeft: "auto", padding: "8px 18px", borderRadius: 999, background: "#c2e7ff", fontWeight: 600, fontSize: 13 }}>Compartir</span>
      </div>
      <div style={{ height: 34, display: "flex", alignItems: "center", gap: 14, padding: "0 16px", background: "#f0f4f9", color: "#444746", fontSize: 12 }}>
        <span>100 %</span>
        <span style={{ width: 1, height: 18, background: "#c7c7c7" }} />
        <b>€</b>
        <b>%</b>
        <span>.0</span>
        <span>.00</span>
        <span>123</span>
        <span style={{ width: 1, height: 18, background: "#c7c7c7" }} />
        <span>Calibri</span>
        <span>11</span>
        <b>B</b>
        <i>I</i>
      </div>
      <div style={{ height: 32, display: "flex", alignItems: "center", borderBottom: "1px solid #e1e3e1" }}>
        <span style={{ width: 80, padding: "0 10px", color: "#444746", borderRight: "1px solid #e1e3e1", height: "100%", display: "grid", alignItems: "center" }}>{sel ?? ""}</span>
        <i style={{ padding: "0 10px", color: "#9aa0a6", fontFamily: "Georgia, serif" }}>fx</i>
        <span style={{ fontFamily: "var(--axr-code, ui-monospace, monospace)", fontSize: 13, whiteSpace: "nowrap" }}>{fbar}</span>
      </div>
      <div style={{ position: "absolute", left: 0, top: TOP_H, height: HEAD_H, right: 0, background: "#f8f9fa", borderBottom: "1px solid #e1e3e1" }}>
        {letters.map((l) => {
          const r = rectOf(cols, `${l}1`, 1);
          const on = sel?.[0] === l;
          return (
            <span
              key={l}
              style={{ position: "absolute", left: r.x, width: r.w, top: 0, height: HEAD_H, display: "grid", placeItems: "center", fontSize: 11, color: on ? "#0b57d0" : "#5f6368", background: on ? "#d3e3fd" : undefined, borderRight: "1px solid #e1e3e1", fontWeight: on ? 700 : 400 }}
            >
              {l}
            </span>
          );
        })}
      </div>
      {Array.from({ length: VISIBLE }).map((_, i) => {
        const r = start + i;
        const on = sel !== undefined && parseRef(sel)[1] === r;
        const y = TOP_H + HEAD_H + i * ROW_H;
        return (
          <div key={r}>
            <span style={{ position: "absolute", left: 0, top: y, width: NUM_W, height: ROW_H, display: "grid", placeItems: "center", fontSize: 11, color: on ? "#0b57d0" : "#5f6368", background: on ? "#d3e3fd" : "#f8f9fa", borderBottom: "1px solid #e1e3e1", borderRight: "1px solid #e1e3e1" }}>
              {r}
            </span>
            <span style={{ position: "absolute", left: NUM_W, top: y, width: totalW, height: ROW_H, borderBottom: "1px solid #eceff1" }} />
          </div>
        );
      })}
      {cols.map((_, i) => {
        const r = rectOf(cols, `${letters[i]}1`, 1);
        return <span key={i} style={{ position: "absolute", left: r.x + r.w - 1, top: TOP_H + HEAD_H, width: 1, height: VISIBLE * ROW_H, background: "#eceff1" }} />;
      })}
      {Object.entries(cells)
        .filter(([ref]) => visible(ref))
        .map(([ref, c]) => {
          const r = rectOf(cols, ref, start);
          return (
            <span
              key={ref}
              style={{
                position: "absolute",
                left: r.x,
                top: r.y,
                width: r.w,
                height: r.h - 1,
                padding: "0 8px",
                display: "flex",
                alignItems: "center",
                justifyContent: c.right ? "flex-end" : "flex-start",
                whiteSpace: "nowrap",
                overflow: "hidden",
                fontWeight: c.b ? 700 : 400,
                fontStyle: c.i ? "italic" : undefined,
                fontSize: c.small ? 11.5 : 13,
                background: c.bg,
                color: c.color,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {c.v}
            </span>
          );
        })}
      {range && visible(range[0]) && <span style={{ position: "absolute", ...rel(range[0], range[1]), border: "2px solid #e8710a", background: "rgba(232,113,10,.08)", pointerEvents: "none" }} />}
      {fillRange && visible(fillRange[0]) && <span style={{ position: "absolute", ...rel(fillRange[0], fillRange[1]), border: "2px dashed #1a73e8", pointerEvents: "none" }} />}
      {sel && visible(sel) && (
        <span style={{ position: "absolute", ...rel(sel, sel), border: `2px solid ${SHEET_BLUE}`, pointerEvents: "none" }}>
          <i style={{ position: "absolute", right: -5, bottom: -5, width: 8, height: 8, background: SHEET_BLUE, border: "1px solid #fff" }} />
        </span>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 32, display: "flex", alignItems: "center", gap: 4, padding: "0 10px", background: "#f8f9fa", borderTop: "1px solid #e1e3e1" }}>
        <span style={{ padding: "0 10px", fontSize: 18, color: "#444746" }}>+</span>
        <span style={{ padding: "0 10px", color: "#444746" }}>≡</span>
        {TABS.map((tb) => {
          const on = tb === active;
          const yellow = tb === "Supuestos" || tb === "Niveles";
          return (
            <span
              key={tb}
              style={{
                padding: "6px 14px",
                borderRadius: 6,
                background: on ? "#e1e9f7" : undefined,
                color: on ? "#0b57d0" : "#444746",
                fontWeight: on ? 700 : 500,
                borderBottom: `3px solid ${yellow ? "#f2c94c" : tb === "Dashboard" ? BRIO_C : "transparent"}`,
              }}
            >
              {tb}
            </span>
          );
        })}
      </div>
    </div>
  );
}

const sec = (ref: string, text: string): readonly [string, ReactNode, CellSpec] => [ref, text, { b: true, color: VIOLET, bg: SEC_BG }];
const head = (ref: string, text: string): readonly [string, ReactNode, CellSpec] => [ref, text, { b: true, color: "#fff", bg: INK, right: ref[0] !== "A" }];

// ── Supuestos ─────────────────────────────────────────────
const SUP_COLS = [380, 130, 560] as const;
const SUP_STATIC = S([
  ["A1", "Supuestos · Estudio Brío (ejemplo)", { b: true }],
  ["A2", "Celdas amarillas = tus datos. El resto se calcula solo.", { i: true, color: "#6c6880", small: true }],
  sec("A4", "GASTOS FIJOS AL MES (media de 3 meses)"),
  ["B4", "", { bg: SEC_BG }],
  ["C4", "", { bg: SEC_BG }],
  ...BRIO.costs.map(([l], i) => [`A${5 + i}`, l] as const),
  ["C5", "Suscripciones; las anuales, entre 12", { color: "#6c6880", small: true }],
  ["C8", "Depende de tus rendimientos: tabla de la Seguridad Social", { color: "#6c6880", small: true }],
  ["C11", "Portátil y pantalla de 2.400 € en 36 meses", { color: "#6c6880", small: true }],
  ["A13", "Total gastos fijos", { b: true }],
  sec("A15", "SUELDO E IMPUESTOS"),
  ["B15", "", { bg: SEC_BG }],
  ["C15", "", { bg: SEC_BG }],
  ["A16", "Sueldo neto que quieres cobrar al mes"],
  ["A17", "Tipo efectivo de IRPF estimado"],
  ["A18", "Sueldo bruto necesario (antes de IRPF)"],
  ["A19", "Colchón para meses flojos e imprevistos"],
  ["C17", "Ilustrativo: tu tipo medio, pídelo a tu gestoría", { color: "#6c6880", small: true }],
  ["C18", "Neto / (1 − IRPF). No es neto × 1,22", { color: "#6c6880", small: true }],
  sec("A21", "TIEMPO"),
  ["B21", "", { bg: SEC_BG }],
  ["C21", "", { bg: SEC_BG }],
  ["A22", "Semanas de trabajo al año"],
  ["A23", "Días de trabajo por semana"],
  ["A24", "Horas de trabajo por día"],
  ["A25", "% de horas que se pueden facturar"],
  ["A26", "Horas facturables al mes", { b: true }],
  ["C25", "Ventas, emails y facturas no se facturan", { color: "#6c6880", small: true }],
  ["C26", "No son 160", { color: "#6c6880", small: true }],
]);

const COST_TIMES = [5500, 6600, 7700, 8800, 9800, 10600, 11500, 14000];
const SUP_COSTS: Entry[] = BRIO.costs.map(([, n], i) =>
  i === 6
    ? { ref: "B11", at: COST_TIMES[i], text: "=2400/36", value: eur(n, true), cps: 12, bg: IN_BG }
    : { ref: `B${5 + i}`, at: COST_TIMES[i], text: String(n), value: eur(n, true), cps: 10, bg: IN_BG },
);
const SUP_SUM: Entry = { ref: "B13", at: 17000, text: "=SUMA(B5:B12)", value: eur(BRIO.fixed, true), cps: 10, b: true, bg: CALC_BG };

const SUP_SALARY: Entry[] = [
  { ref: "B16", at: 1500, text: "2400", value: eur(BRIO.net, true), cps: 9, bg: IN_BG },
  { ref: "B17", at: 5000, text: "22%", value: pct(BRIO.irpf), cps: 8, bg: IN_BG },
  { ref: "B18", at: 6500, text: "=B16/(1-B17)", value: eur(BRIO.gross, true), cps: 9, bg: CALC_BG, b: true },
  { ref: "B19", at: 13000, text: "10%", value: pct(BRIO.cushion), cps: 8, bg: IN_BG },
  { ref: "B22", at: 15500, text: "46", value: "46", cps: 8, bg: IN_BG },
  { ref: "B23", at: 16500, text: "5", value: "5", cps: 8, bg: IN_BG },
  { ref: "B24", at: 17300, text: "7", value: "7,0", cps: 8, bg: IN_BG },
  { ref: "B25", at: 18100, text: "60%", value: pct(BRIO.billable), cps: 8, bg: IN_BG },
  { ref: "B26", at: 19200, text: "=B22*B23*B24*B25/12", value: hrs(BRIO.hours), cps: 14, bg: KEY_BG, b: true },
];

// ── Coste ─────────────────────────────────────────────────
const COSTE_COLS = [380, 160, 560] as const;
const COSTE_ROWS = [
  { r: 4, label: "Gastos fijos", f: "=Supuestos!B13", v: eur(BRIO.fixed, true), how: "Supuestos!B13", at: 4000 },
  { r: 5, label: "Sueldo bruto necesario", f: "=Supuestos!B18", v: eur(BRIO.gross, true), how: "Supuestos!B18", at: 4500 },
  { r: 6, label: "Subtotal", f: "=B4+B5", v: eur(BRIO.fixed + BRIO.gross, true), how: "Gastos + sueldo bruto", at: 5200 },
  { r: 7, label: "Colchón para meses flojos", f: "=B6*Supuestos!B19", v: eur(BRIO.cushionEur, true), how: "Subtotal × colchón (10 %)", at: 6000 },
  { r: 8, label: "Total a cubrir al mes", f: "=B6+B7", v: eur(BRIO.total, true), how: "Lo mínimo que tiene que entrar cada mes", at: 9000, key: true },
  { r: 9, label: "Horas facturables al mes", f: "=Supuestos!B26", v: hrs(BRIO.hours), how: "Supuestos!B26", at: 13500 },
  { r: 10, label: "Coste por hora (tu suelo)", f: "=B8/B9", v: eur(BRIO.hourly, true), how: "Total / horas. Por debajo, pierdes dinero", at: 14500, key: true },
  { r: 11, label: "Precio por hora mínimo con margen", f: "=B10/(1-Supuestos!B29)", v: eur(81.85, true), how: "Solo para ti: no se enseña al cliente", at: 18500 },
  { r: 12, label: "Ingresos anuales necesarios", f: "=B8*12", v: eur(BRIO.total * 12), how: "Total al mes × 12", at: 19000 },
  { r: 13, label: "Facturación mensual objetivo", f: "=B8/(1-Supuestos!B29)", v: eur(6589), how: "Para cumplir el margen del 35 %", at: 19500 },
] as const;

// ── Niveles ───────────────────────────────────────────────
const NIV_COLS = [300, 140, 140, 140, 380] as const;
const NIV_HEAD = S([
  ["A1", "Niveles · horas, coste, precio y margen", { b: true }],
  head("A3", "Tarea"),
  head("B3", "Esencial"),
  head("C3", "Profesional"),
  head("D3", "Completo"),
  head("E3", "Qué entrega"),
]);
const TASK_NOTES = ["Llamada de arranque y cuestionario", "Competencia y referencias", "Principal, horizontal, icono", "Colores y tipografías con licencia", "1, 6 o 12 páginas", "Inicio, servicios, sobre, contacto…", "Revisión de los textos del cliente", "10 plantillas en Canva", "Sesión grabada", "Hasta 3 h al mes", "Presupuestadas, no regaladas"];
function taskCells(t: number, from = -Infinity): Record<string, CellSpec> {
  const out: Record<string, CellSpec> = {};
  TASKS.forEach(([name, e, p, c], i) => {
    const a = 1000 + i * 850;
    if (t < a && from === -Infinity) return;
    const r = 4 + i;
    out[`A${r}`] = { v: name };
    [e, p, c].forEach((h, j) => {
      out[`${"BCD"[j]}${r}`] = { v: h.toFixed(1).replace(".", ","), bg: IN_BG, right: true };
    });
    out[`E${r}`] = { v: TASK_NOTES[i], color: "#6c6880", small: true };
  });
  return out;
}
const NIV_LABELS: Record<number, string> = {
  15: "Subtotal horas de tarea",
  16: "Gestión y coordinación (15 %)",
  17: "Horas totales",
  18: "Coste",
  19: "Precio mínimo con margen",
  20: "Precio sugerido (redondeado)",
  21: "PRECIO FINAL (sin IVA)",
  22: "Margen real",
  23: "Control",
};
function nivLabels(rows: number[]): Record<string, CellSpec> {
  const out: Record<string, CellSpec> = {};
  for (const r of rows) out[`A${r}`] = { v: NIV_LABELS[r], b: r === 17 || r === 21 || r === 22 };
  return out;
}
const tierVals = {
  15: T.map((x) => hrs(x.sub)),
  16: T.map((x) => hrs(x.sub * 0.15)),
  17: T.map((x) => hrs(x.hours)),
  18: T.map((x) => eur(x.cost, true)),
  19: T.map((x) => eur(x.min, true)),
  20: T.map((x) => eur(x.suggested)),
  21: T.map((x) => eur(x.price)),
  22: T.map((x) => pct(x.margin)),
};
function rowCells(r: keyof typeof tierVals, bg = CALC_BG, b = false): Record<string, CellSpec> {
  const out: Record<string, CellSpec> = {};
  tierVals[r].forEach((v, j) => (out[`${"BCD"[j]}${r}`] = { v, bg, right: true, b }));
  return out;
}

// ══════════════════════════════════════════════════════════
//  Chat (ChatGPT con Proyectos)
// ══════════════════════════════════════════════════════════
function ChatApp({ children, input, focus, project, sideHl }: { children: ReactNode; input: ReactNode; focus?: boolean; project?: string; sideHl?: number }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: "#0d0d0d" }}>
      <aside style={{ width: 240, padding: "16px 12px", background: "#f9f9f9", display: "grid", alignContent: "start", gap: 9, fontSize: 13 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
          <ChatGlyph size={22} /> Nuevo chat
        </span>
        <span style={{ color: "#5d5d5d" }}>Buscar chats</span>
        <small style={{ marginTop: 10, color: "#8f8f8f", fontSize: 11 }}>Proyectos</small>
        <span style={{ padding: "6px 8px", borderRadius: 8, background: sideHl ? `rgba(91,75,245,${0.15 * sideHl})` : undefined, fontWeight: sideHl ? 700 : 400 }}>＋ Nuevo proyecto</span>
        {project && <span style={{ padding: "6px 8px", borderRadius: 8, background: "#ececec", fontWeight: 600 }}>▣ {project}</span>}
        <small style={{ marginTop: 10, color: "#8f8f8f", fontSize: 11 }}>Chats</small>
        {[80, 64, 72].map((w, i) => (
          <i key={i} style={{ display: "block", height: 10, width: `${w}%`, borderRadius: 6, background: "#e6e6e6" }} />
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ padding: "14px 22px", fontSize: 16, fontWeight: 600, color: "#333" }}>{project ? `${project} ›` : "ChatGPT ▾"}</div>
        <div style={{ flex: 1, overflow: "hidden", padding: "4px 60px 0", display: "flex", flexDirection: "column", gap: 12 }}>{children}</div>
        <div
          style={{
            margin: "0 60px 18px",
            minHeight: 50,
            padding: "12px 20px",
            borderRadius: 26,
            border: `1px solid ${focus ? "#b4b4b4" : "#e3e3e3"}`,
            boxShadow: "0 4px 18px rgba(0,0,0,.06)",
            fontSize: 14,
            lineHeight: 1.45,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span style={{ color: "#8f8f8f", fontSize: 18 }}>+</span>
          <span style={{ flex: 1, whiteSpace: "pre-wrap", overflow: "hidden", maxHeight: 42 }}>{input}</span>
          <span style={{ display: "grid", placeItems: "center", width: 30, height: 30, borderRadius: "50%", background: "#0d0d0d", color: "#fff", fontSize: 14 }}>↑</span>
        </div>
      </div>
    </div>
  );
}

const userBubble: CSSProperties = {
  alignSelf: "flex-end",
  maxWidth: "78%",
  padding: "10px 16px",
  borderRadius: 18,
  background: "#f1f1f1",
  fontSize: 13,
  lineHeight: 1.45,
  whiteSpace: "pre-wrap",
};

const PH = <span style={{ color: "#8f8f8f" }}>Pregunta lo que quieras</span>;

// ══════════════════════════════════════════════════════════
//  La oferta de Brío
// ══════════════════════════════════════════════════════════
const OFFER = [
  { name: "Esencial", who: "Si solo necesitas verte profesional ya.", inc: ["Logotipo y variantes", "Paleta y tipografías", "Guía de marca de 1 página"], no: "No incluye web", plazo: "2 semanas" },
  { name: "Profesional", who: "Si quieres empezar a recibir encargos online.", inc: ["Todo lo del Esencial", "Web de 5 páginas publicada", "Textos de la web revisados", "Formación para editarla"], no: "No incluye soporte mensual", plazo: "5 semanas" },
  { name: "Completo", who: "Si quieres olvidarte durante tres meses.", inc: ["Todo lo del Profesional", "10 plantillas para redes", "3 meses de soporte", "Guía de 12 páginas"], no: "No incluye fotografía", plazo: "6 semanas + 3 meses" },
] as const;

function OfferPage({ reveal = 1, t = 0, glow }: { reveal?: number; t?: number; glow?: number }) {
  const s = (i: number) => inn(reveal * 1000, i * 160, 260);
  return (
    <div style={{ position: "absolute", inset: 0, padding: "24px 28px", background: "#fffdf9", color: INK, display: "grid", alignContent: "start", gap: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, ...rise(s(0), 8) }}>
        <BrioMark size={26} />
        <b style={{ fontSize: 15 }}>Estudio Brío</b>
        <span style={{ fontSize: 12, color: "#7a7486" }}>Propuesta para Horno Lumbre</span>
        <span style={{ marginLeft: "auto", fontSize: 11, color: "#9a95a6" }}>Ref. BRIO-2026-014 · válida 15 días</span>
      </div>
      <h3 style={{ margin: 0, fontSize: 25, letterSpacing: "-0.03em", lineHeight: 1.1, ...rise(s(1), 10) }}>Tu marca lista para vender encargos online, en tres formas de trabajar</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, alignItems: "start", marginTop: 6 }}>
        {OFFER.map((o, i) => {
          const mid = i === 1;
          const g = mid ? glow ?? 0 : 0;
          return (
            <div
              key={o.name}
              style={{
                position: "relative",
                padding: "16px 14px 14px",
                borderRadius: 14,
                background: "#fff",
                border: `2px solid ${mid ? BRIO_C : "#ece7e1"}`,
                boxShadow: mid ? `0 ${10 + g * 10}px ${24 + g * 20}px rgba(224,112,46,${0.18 + g * 0.2})` : "0 6px 16px rgba(0,0,0,.05)",
                transform: `translateY(${mid ? -8 : 0}px)`,
                display: "grid",
                gap: 6,
                ...rise(s(2 + i), 14),
              }}
            >
              {mid && (
                <span style={{ position: "absolute", top: -11, left: 14, padding: "3px 10px", borderRadius: 999, background: BRIO_C, color: "#fff", fontSize: 10.5, fontWeight: 700, letterSpacing: "0.04em" }}>
                  RECOMENDADO
                </span>
              )}
              <b style={{ fontSize: 17 }}>{o.name}</b>
              <span style={{ fontSize: 11.5, color: "#6c6677", lineHeight: 1.35 }}>{o.who}</span>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 3, fontSize: 11.5 }}>
                {o.inc.map((x) => (
                  <li key={x}>
                    <span style={{ color: OK, fontWeight: 800 }}>✓</span> {x}
                  </li>
                ))}
              </ul>
              <span style={{ fontSize: 10.5, color: "#9a95a6" }}>
                {o.no} · {o.plazo}
              </span>
              <b style={{ fontSize: 22, letterSpacing: "-0.03em", color: mid ? BRIO_C : INK }}>{eur(T[i].price)}</b>
              <small style={{ fontSize: 10, color: "#9a95a6", marginTop: -4 }}>+ IVA · {eur(T[i].iva, true)} con IVA</small>
            </div>
          );
        })}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, fontSize: 11.5, lineHeight: 1.45, ...rise(s(5), 10) }}>
        <div style={{ padding: "10px 12px", borderRadius: 10, background: "#f6f1ea" }}>
          <b style={{ display: "block", marginBottom: 3 }}>Cómo seguimos</b>1 Firmas online · 2 Pagas la señal del 50 % · 3 Empezamos en 7 días
        </div>
        <div style={{ padding: "10px 12px", borderRadius: 10, background: "#f6f1ea" }}>
          <b style={{ display: "block", marginBottom: 3 }}>Condiciones</b>2 rondas de revisión · ronda extra {eur(BRIO.extraRound)} · 50 % / 50 %
        </div>
      </div>
      <span style={{ justifySelf: "center", padding: "9px 18px", borderRadius: 999, background: INK, color: "#fff", fontSize: 12, fontWeight: 700, opacity: s(6), transform: `scale(${1 + Math.sin(t / 500) * 0.01})` }}>
        Elegir nivel y firmar →
      </span>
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
  const words = "Pon precio a tus servicios como un profesional".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#ps-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="ps-ring" x1="0" x2="1">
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
          {["Costes", "Margen", "Prueba de estrés"].map((p, i) => (
            <span key={p} style={pop(inn(t, 3800 + i * 420, 500))}>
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
  const card = inn(t, 4800, 700);
  const tabs = [
    ["Supuestos", "Gastos, sueldo, tiempo"],
    ["Coste", `${eur(BRIO.hourly, true)} / hora`],
    ["Niveles", "3 precios con margen"],
    ["Escenarios", "+15 % horas · −10 %"],
    ["Dashboard", "Resumen y gráficos"],
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [1200, [640, 360, 1]],
          [2600, [450, 330, 1.3]],
          [4400, [450, 330, 1.3]],
          [5400, [640, 360, 1]],
        ]}
      >
        <div style={{ position: "absolute", left: 50, top: 50, width: 760, height: 560, borderRadius: 18, overflow: "hidden", boxShadow: "0 34px 90px rgba(0,0,0,.45)", ...rise(inn(t, 0, 700), 40) }}>
          <OfferPage reveal={prog(t, 300, 2600)} t={t} glow={window_(t, 2600, 5000)} />
        </div>
        <Card style={{ left: 850, top: 50, width: 380, opacity: card, transform: `translateX(${(1 - card) * 40}px)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <SheetGlyph size={26} />
            <b style={{ fontSize: 15 }}>modelo-precios-estudio-brio.xlsx</b>
          </div>
          {tabs.map(([k, v], i) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 10px", borderRadius: 10, background: i === 1 ? "#fff7e0" : "#f6f5fb", fontSize: 13, ...rise(inn(t, 5400 + i * 350, 400), 8) }}>
              <b>{k}</b>
              <span style={{ color: "#6c6880" }}>{v}</span>
            </div>
          ))}
        </Card>
        <Card style={{ left: 850, top: 375, width: 380, padding: "12px 16px", gap: 8, ...rise(inn(t, 10500, 500), 16) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
            <SignGlyph size={28} />
            <span style={{ flex: 1 }}>
              <b>Propuesta firmada</b>
              <br />
              <small style={{ color: "#6c6880" }}>Marta Ibáñez · Profesional</small>
            </span>
            <b style={{ color: OK }}>✓</b>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, opacity: inn(t, 11800, 500) }}>
            <CardGlyph size={28} />
            <span style={{ flex: 1 }}>
              <b>Señal cobrada</b>
              <br />
              <small style={{ color: "#6c6880" }}>{eur(BRIO.deposit, true)} · IVA incluido</small>
            </span>
            <b style={{ color: OK }}>✓</b>
          </div>
        </Card>
        <div className="axr-vs__badge" style={{ left: 850, top: 530, width: 380, ...pop(inn(t, 15500, 520)) }}>
          <BrioMark size={30} />
          <span>
            <b>Estudio Brío · caso inventado</b>
            <small>marca y web para pequeños negocios, en remoto</small>
          </span>
        </div>
      </Camera>
    </div>
  );
}

// ── 03 · La comparativa ───────────────────────────────────
const COMPARE = [
  { job: "Números", at: 4500, pick: ["Google Sheets", "Gratis · se comparte con la gestoría"], glyph: <SheetGlyph size={30} />, alts: [["Microsoft Excel", "Web gratis · 365 desde 99 €/año"], ["Zoho Sheet", "Gratis · compatible .xlsx"]] },
  { job: "Textos", at: 10000, pick: ["ChatGPT · Proyectos", "Proyectos en el plan gratuito"], glyph: <ChatGlyph size={30} />, alts: [["Claude", "Gratis · Pro 17 $/mes anual"], ["Gemini", "Gratis · AI Plus 4,99 €/mes"]] },
  { job: "Propuesta", at: 15500, pick: ["PandaDoc", "Free: 5 documentos/mes con firma"], glyph: <SignGlyph size={30} />, alts: [["Qwilr", "Desde 35 $/mes · sin plan gratis"], ["Better Proposals", "Desde 13 $/mes · sin plan gratis"]] },
  { job: "Señal", at: 21000, pick: ["Stripe Payment Links", "1,5 % + 0,25 € · sin cuota"], glyph: <CardGlyph size={30} />, alts: [["Mollie", "1,80 % + 0,25 € · con Bizum"], ["Holded", "Factura + cobro · Light gratis"]] },
] as const;

function Comparativa({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 34, fontSize: 36, ...rise(inn(t, 0)) }}>
        4 trabajos · 3 herramientas · <em>1 elegida</em>
      </h2>
      <div style={{ position: "absolute", left: 70, right: 70, top: 112, display: "grid", gridTemplateColumns: "150px 1.25fr 1fr 1fr", gap: 12, color: "#b9b2ff", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", ...rise(inn(t, 1200)) }}>
        <span>Trabajo</span>
        <span>La elegida</span>
        <span>Alternativa</span>
        <span>Alternativa</span>
      </div>
      {COMPARE.map((row, i) => {
        const p = inn(t, row.at, 600);
        const chosen = inn(t, row.at + 1600, 400);
        return (
          <div key={row.job} style={{ position: "absolute", left: 70, right: 70, top: 142 + i * 112, height: 98, display: "grid", gridTemplateColumns: "150px 1.25fr 1fr 1fr", gap: 12, ...rise(p, 20) }}>
            <span style={{ display: "grid", alignContent: "center", color: "#fff", fontSize: 21, fontWeight: 800 }}>{row.job}</span>
            <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 12, padding: "0 16px", borderRadius: 16, background: "#fff", color: INK, boxShadow: `0 0 0 ${3 * chosen}px #7be0c9` }}>
              {row.glyph}
              <span style={{ display: "grid" }}>
                <b style={{ fontSize: 17 }}>{row.pick[0]}</b>
                <small style={{ fontSize: 13, color: "#6c6880" }}>{row.pick[1]}</small>
              </span>
              <span style={{ position: "absolute", right: 12, top: 10, padding: "3px 9px", borderRadius: 999, background: OK, color: "#fff", fontSize: 11, fontWeight: 800, opacity: chosen }}>✓ ELEGIDA</span>
            </div>
            {row.alts.map(([n, d], j) => (
              <div key={n} style={{ display: "grid", alignContent: "center", padding: "0 16px", borderRadius: 16, background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.15)", color: "#fff", opacity: 0.4 + 0.6 * inn(t, row.at + 500 + j * 300, 400) }}>
                <b style={{ fontSize: 16 }}>{n}</b>
                <small style={{ fontSize: 13, color: "#d4cffa" }}>{d}</small>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

// ── 04 · Enlaces y cuentas ────────────────────────────────
function MiniTab({ x, y, url, at: a, t, children }: { x: number; y: number; url: string; at: number; t: number; children: ReactNode }) {
  const p = inn(t, a, 600);
  const done = t > a + 2400;
  return (
    <div style={{ position: "absolute", left: x, top: y, ...rise(p, 24) }}>
      <AppWindow x={0} y={0} w={560} h={240} url={url}>
        {children}
      </AppWindow>
      <span style={{ position: "absolute", right: -12, top: -12, display: "grid", placeItems: "center", width: 34, height: 34, borderRadius: "50%", background: done ? OK : "#cfcbe3", color: "#fff", fontWeight: 800, boxShadow: "0 6px 16px rgba(0,0,0,.2)" }}>{done ? "✓" : ""}</span>
    </div>
  );
}

function Enlaces({ t }: SceneProps) {
  const fieldRow = (label: string, v: string, at0: number) => (
    <div style={{ display: "grid", gap: 3 }}>
      <small style={{ fontSize: 11, color: "#6c6880" }}>{label}</small>
      <span style={{ height: 28, borderRadius: 6, border: "1px solid #d6d6e0", padding: "0 10px", display: "flex", alignItems: "center", fontSize: 12.5 }}>{typed(v, t, at0, 30)}</span>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 60, top: 20, fontSize: 24, fontWeight: 800, color: INK, letterSpacing: "-0.02em", ...rise(inn(t, 0)) }}>
        Abre estas 4 pestañas <small style={{ fontSize: 15, color: "#6c6880", fontWeight: 600 }}>· enlaces exactos debajo del vídeo</small>
      </div>
      <MiniTab x={60} y={74} url="sheets.new" at={5000} t={t}>
        <div style={{ position: "absolute", inset: 0, background: "#fff" }}>
          <div style={{ height: 34, display: "flex", alignItems: "center", gap: 8, padding: "0 10px", borderBottom: "1px solid #eee", fontSize: 13 }}>
            <SheetGlyph size={20} /> Hoja de cálculo sin título
          </div>
          {Array.from({ length: 6 }).map((_, r) => (
            <div key={r} style={{ display: "flex", height: 26, borderBottom: "1px solid #f0f0f0" }}>
              {Array.from({ length: 6 }).map((__, c) => (
                <span key={c} style={{ width: c === 0 ? 30 : 88, borderRight: "1px solid #f0f0f0", background: c === 0 ? "#f8f9fa" : undefined }} />
              ))}
            </div>
          ))}
        </div>
      </MiniTab>
      <MiniTab x={660} y={74} url="chatgpt.com" at={9000} t={t}>
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", fontSize: 12.5 }}>
          <aside style={{ width: 180, padding: 12, background: "#f9f9f9", display: "grid", alignContent: "start", gap: 8 }}>
            <span>Nuevo chat</span>
            <span>Buscar chats</span>
            <small style={{ color: "#8f8f8f", marginTop: 6 }}>Proyectos</small>
            <span style={{ padding: "5px 8px", borderRadius: 8, background: `rgba(91,75,245,${0.18 * window_(t, 10500, 13500)})`, fontWeight: 700 }}>＋ Nuevo proyecto</span>
          </aside>
          <div style={{ flex: 1, display: "grid", placeItems: "center", color: "#8f8f8f", fontSize: 18 }}>¿En qué puedo ayudarte?</div>
        </div>
      </MiniTab>
      <MiniTab x={60} y={354} url="signup.pandadoc.com/free" at={13500} t={t}>
        <div style={{ position: "absolute", inset: 0, padding: "14px 18px", background: "#fff", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div style={{ display: "grid", alignContent: "start", gap: 8 }}>
            <b style={{ fontSize: 16 }}>Free plan</b>
            <span style={{ fontSize: 12, color: "#555" }}>5 documentos al mes · firma electrónica</span>
            <span style={{ fontSize: 12, color: PANDA, fontWeight: 700 }}>Sin tarjeta</span>
          </div>
          <div style={{ display: "grid", gap: 8 }}>
            {fieldRow("Work email", "hola@estudiobrio.example", 14300)}
            <span style={{ height: 30, borderRadius: 6, background: PANDA, color: "#fff", display: "grid", placeItems: "center", fontSize: 12.5, fontWeight: 700 }}>Get started for free</span>
          </div>
        </div>
      </MiniTab>
      <MiniTab x={660} y={354} url="dashboard.stripe.com/register" at={17500} t={t}>
        <div style={{ position: "absolute", inset: 0, padding: "14px 18px", background: "#fff", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div style={{ display: "grid", gap: 8 }}>
            {fieldRow("Email", "hola@estudiobrio.example", 18200)}
            {fieldRow("País", "España", 19400)}
          </div>
          <div style={{ display: "grid", alignContent: "center", gap: 10, justifyItems: "start" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, fontWeight: 700 }}>
              <i style={{ width: 34, height: 20, borderRadius: 10, background: t > 20500 ? "#f5a623" : "#ccc", position: "relative" }}>
                <i style={{ position: "absolute", top: 2, left: t > 20500 ? 16 : 2, width: 16, height: 16, borderRadius: "50%", background: "#fff" }} />
              </i>
              Modo de prueba
            </span>
            <small style={{ fontSize: 11.5, color: "#6c6880" }}>Pruébalo todo antes de activar pagos reales</small>
          </div>
        </div>
      </MiniTab>
    </div>
  );
}

// ── 05 · Los descargables ─────────────────────────────────
const FILES = [
  ["XLSX", "modelo-precios-estudio-brio.xlsx", "6 pestañas · fórmulas · gráficos", 4500],
  ["DOCX", "propuesta-tres-niveles-estudio-brio.docx", "Propuesta + condiciones orientativas", 6000],
  ["PDF", "guion-llamada-y-objeciones.pdf", "Llamada de 30 min + 8 objeciones", 7500],
  ["MD", "prompts-consultor-precios.md", "Instrucciones del Proyecto + 6 prompts", 10000],
  ["ZIP", "pagina-precios-estudio-brio.zip", "HTML + CSS + JS para Netlify Drop", 11500],
] as const;

function Descargables({ t }: SceneProps) {
  const dlg = inn(t, 14500, 400);
  const step2 = t > 16600;
  const choose = t > 17600;
  const done = t > 18600;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 60, top: 40, fontSize: 26, fontWeight: 800, color: INK, letterSpacing: "-0.02em", ...rise(inn(t, 0)) }}>
        5 archivos de verdad
      </div>
      {FILES.map(([ext, name, d, a], i) => (
        <div key={name} style={{ position: "absolute", left: 60, top: 96 + i * 96, width: 540, height: 82, display: "flex", alignItems: "center", gap: 14, padding: "0 16px", borderRadius: 16, background: "#fff", boxShadow: "0 14px 34px rgba(41,29,112,.12)", ...rise(inn(t, a, 500), 16) }}>
          <FileBadge ext={ext} size={42} />
          <span style={{ display: "grid", minWidth: 0 }}>
            <b style={{ fontSize: 15, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{name}</b>
            <small style={{ fontSize: 13, color: "#6c6880" }}>{d}</small>
          </span>
          <span style={{ marginLeft: "auto", fontSize: 12, fontWeight: 700, color: VIOLET }}>Descargar ↓</span>
        </div>
      ))}
      {dlg > 0 && (
        <AppWindow x={640} y={70} w={590} h={500} url="docs.google.com/spreadsheets" style={{ opacity: dlg }}>
          <div style={{ position: "absolute", inset: 0, background: "#f0f4f9" }}>
            <div style={{ height: 40, display: "flex", alignItems: "center", gap: 10, padding: "0 12px", background: "#fff", fontSize: 12.5 }}>
              <SheetGlyph size={22} />
              <b style={{ fontWeight: 500 }}>{done ? "modelo-precios-estudio-brio" : "Hoja de cálculo sin título"}</b>
              <span style={{ marginLeft: 8, color: "#0b57d0", fontWeight: 700 }}>Archivo</span>
              <span>Editar</span>
              <span>Ver</span>
            </div>
            {!done ? (
              <div style={{ position: "absolute", left: 40, top: 60, right: 40, padding: "18px 20px", borderRadius: 12, background: "#fff", boxShadow: "0 12px 40px rgba(0,0,0,.25)", display: "grid", gap: 12, fontSize: 13 }}>
                <b style={{ fontSize: 17, fontWeight: 500 }}>Importar archivo</b>
                {!step2 ? (
                  <>
                    <span style={{ display: "flex", gap: 18, borderBottom: "1px solid #e0e0e0", paddingBottom: 6, color: "#5f6368" }}>
                      <span>Mi unidad</span>
                      <span>Compartido conmigo</span>
                      <span style={{ color: SHEET_BLUE, fontWeight: 700, borderBottom: `3px solid ${SHEET_BLUE}`, paddingBottom: 4 }}>Subir</span>
                    </span>
                    <div style={{ height: 180, border: "2px dashed #c4c7c5", borderRadius: 10, display: "grid", placeItems: "center", color: "#5f6368", background: t > 15500 ? "#e8f0fe" : undefined }}>
                      {t > 15500 ? (
                        <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <FileBadge ext="XLSX" size={28} /> modelo-precios-estudio-brio.xlsx
                        </span>
                      ) : (
                        "Arrastra un archivo aquí"
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <span style={{ color: "#5f6368" }}>modelo-precios-estudio-brio.xlsx</span>
                    <small style={{ color: "#5f6368" }}>Ubicación de importación</small>
                    {["Crear hoja de cálculo", "Insertar hojas nuevas", "Reemplazar hoja de cálculo"].map((o, i) => {
                      const on = choose ? i === 2 : i === 0;
                      return (
                        <span key={o} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 8px", borderRadius: 8, background: on && choose ? "#e8f0fe" : undefined, fontWeight: on && choose ? 700 : 400 }}>
                          <i style={{ width: 16, height: 16, borderRadius: "50%", border: `2px solid ${on ? SHEET_BLUE : "#80868b"}`, boxShadow: on ? `inset 0 0 0 3px #fff, inset 0 0 0 8px ${SHEET_BLUE}` : undefined }} />
                          {o}
                        </span>
                      );
                    })}
                    <span style={{ justifySelf: "end", padding: "8px 16px", borderRadius: 999, background: SHEET_BLUE, color: "#fff", fontWeight: 700 }}>Importar datos</span>
                  </>
                )}
              </div>
            ) : (
              <div style={{ position: "absolute", left: 20, top: 60, right: 20, bottom: 20, background: "#fff", borderRadius: 6, padding: 14, display: "grid", alignContent: "start", gap: 8, fontSize: 12.5 }}>
                {[
                  ["Software de diseño y web", "95,00 €", IN_BG],
                  ["Coworking e internet", "140,00 €", IN_BG],
                  ["Total gastos fijos", "816,67 €", CALC_BG],
                  ["Coste por hora", "53,20 €", KEY_BG],
                ].map(([a, b, bg]) => (
                  <span key={a} style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #eceff1" }}>
                    <span>{a}</span>
                    <b style={{ background: bg, padding: "0 8px" }}>{b}</b>
                  </span>
                ))}
                <span style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
                  {TABS.map((x) => (
                    <i key={x} style={{ fontStyle: "normal", padding: "3px 8px", borderRadius: 6, background: "#f1f3f4", fontSize: 11 }}>
                      {x}
                    </i>
                  ))}
                </span>
              </div>
            )}
          </div>
        </AppWindow>
      )}
      {t > 19000 && (
        <Card style={{ left: 700, top: 470, width: 470, padding: "12px 16px", gap: 6, ...rise(inn(t, 19000, 400), 10) }}>
          <div style={{ display: "flex", gap: 14, fontSize: 13.5 }}>
            {[
              [IN_BG, "Tus datos"],
              [CALC_BG, "Cálculo"],
              [KEY_BG, "Resultado clave"],
            ].map(([c, l]) => (
              <span key={l} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <i style={{ width: 18, height: 18, borderRadius: 4, background: c, border: "1px solid #e0dcc8" }} />
                {l}
              </span>
            ))}
          </div>
        </Card>
      )}
      <Cursor
        t={t}
        path={[
          [14600, [900, 560]],
          [15200, [930, 300]],
          [16300, [930, 300]],
          [17400, [800, 310]],
          [18200, [1110, 360]],
          [19500, [1000, 540]],
        ]}
        clicks={[15300, 17500, 18300]}
        hidden={t < 14600}
      />
    </div>
  );
}

// ── 06 · Supuestos ────────────────────────────────────────
function Supuestos({ t }: SceneProps) {
  const { cells, sel, fbar } = play(t, [...SUP_COSTS, SUP_SUM]);
  const typingSum = t > 17000 && t < 18400;
  const b8 = box(SUP_COLS, "B8", "C8");
  return (
    <div className="axr-vs axr-vs--soft">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [4500, [640, 360, 1]],
          [5600, [440, 370, 1.35]],
          [20000, [440, 370, 1.35]],
          [21200, [640, 360, 1]],
        ]}
      >
        <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url="docs.google.com/spreadsheets" style={rise(inn(t, 0, 600), 30)}>
          <SheetsApp cols={SUP_COLS} cells={{ ...SUP_STATIC, ...cells }} sel={sel ?? "B5"} fbar={fbar} range={typingSum ? ["B5", "B12"] : undefined} active="Supuestos" />
        </AppWindow>
        <Spot t={t} at={22000} until={25500} x={b8.x} y={b8.y} w={b8.w} h={b8.h} r={4} />
        <Cursor
          t={t}
          path={[
            [600, [700, 520]],
            [5200, at(SUP_COLS, "B5")],
            [14000, at(SUP_COLS, "B12")],
            [16800, at(SUP_COLS, "B13")],
            [19000, [620, 520]],
          ]}
          clicks={[5300, 16900]}
          hidden={t > 5600 && t < 16500}
        />
      </Camera>
      <Toast t={t} at={22000} until={28000} x={660} y={590} tone="dark">
        Cuota ilustrativa · depende de tus rendimientos · confírmala con tu gestoría
      </Toast>
      <Toast t={t} at={18400} until={21600} x={720} y={560} tone="ok">
        Gastos fijos de Brío: {eur(BRIO.fixed, true)} al mes
      </Toast>
      <Turn t={t} at={25500} min={5} />
    </div>
  );
}

// ── 07 · Sueldo y horas ───────────────────────────────────
function SueldoHoras({ t }: SceneProps) {
  const { cells, sel, fbar } = play(t, SUP_SALARY);
  const range: [string, string] | undefined = t > 6900 && t < 7800 ? ["B16", "B17"] : t > 19500 && t < 20900 ? ["B22", "B25"] : undefined;
  const cmp = window_(t, 9500, 15200, 400);
  const bar = inn(t, 21500, 700);
  const split = ease.inOut(prog(t, 22300, 24000));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url="docs.google.com/spreadsheets">
        <SheetsApp cols={SUP_COLS} start={14} cells={{ ...SUP_STATIC, ...cells }} sel={sel ?? "B16"} fbar={fbar} range={range} active="Supuestos" />
      </AppWindow>
      {cmp > 0 && (
        <Card style={{ left: 760, top: 200, width: 420, opacity: cmp, transform: `translateY(${(1 - cmp) * 16}px)` }}>
          <small style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.1em", color: VIOLET }}>SUELDO BRUTO NECESARIO</small>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", borderRadius: 10, background: "#fdecea", fontSize: 15 }}>
            <span>2.400 × 1,22</span>
            <b style={{ color: BAD }}>2.928,00 € ✕</b>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", borderRadius: 10, background: "#e7f6f3", fontSize: 15 }}>
            <span>2.400 / (1 − 0,22)</span>
            <b style={{ color: OK }}>3.076,92 € ✓</b>
          </div>
          <small style={{ color: "#6c6880", fontSize: 13 }}>Multiplicar se queda corto: 149 € al mes menos.</small>
        </Card>
      )}
      {bar > 0 && (
        <Card style={{ left: 760, top: 120, width: 420, ...rise(bar, 20) }}>
          <b style={{ fontSize: 17 }}>Horas al mes</b>
          <div style={{ display: "flex", height: 42, borderRadius: 10, overflow: "hidden", background: "#eceaf4" }}>
            <span style={{ width: `${100 - split * 49.7}%`, background: VIOLET, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 15 }}>{split > 0.6 ? "80,5 h" : "160 h"}</span>
            <span style={{ flex: 1, background: "#c9c5dc", color: "#3d3a4d", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13, opacity: split, whiteSpace: "nowrap" }}>79,5 h no facturables</span>
          </div>
          <small style={{ color: "#6c6880", fontSize: 13 }}>46 sem × 5 días × 7 h × 60 % / 12 = 80,5 h</small>
        </Card>
      )}
      <Cursor
        t={t}
        path={[
          [0, [700, 560]],
          [1200, at(SUP_COLS, "B16", 14)],
          [6300, at(SUP_COLS, "B18", 14)],
          [12800, at(SUP_COLS, "B19", 14)],
          [15300, at(SUP_COLS, "B22", 14)],
          [19000, at(SUP_COLS, "B26", 14)],
          [21000, [600, 600]],
        ]}
        clicks={[1300, 6400, 13000, 15400, 19100]}
      />
    </div>
  );
}

// ── 08 · El coste por hora ────────────────────────────────
function CosteHora({ t }: SceneProps) {
  const cells: Record<string, CellSpec> = {
    ...S([
      ["A1", "Coste · lo que tienes que cubrir cada mes", { b: true }],
      ["A2", "No hay nada que escribir aquí: todo sale de Supuestos.", { i: true, color: "#6c6880", small: true }],
      head("A3", "Concepto"),
      head("B3", "€ al mes"),
      head("C3", "Cómo se calcula"),
    ]),
  };
  let sel = "B4";
  let fbar = "";
  for (const r of COSTE_ROWS) {
    const key = "key" in r && r.key;
    cells[`A${r.r}`] = { v: r.label, b: key };
    cells[`C${r.r}`] = { v: r.how, color: "#6c6880", small: true };
    if (t >= r.at) {
      cells[`B${r.r}`] = { v: r.v, right: true, bg: key ? KEY_BG : CALC_BG, b: key };
      if (r.at <= 14500) {
        sel = `B${r.r}`;
        fbar = r.f;
      }
    }
  }
  const call = inn(t, 15500, 600);
  const notPrice = inn(t, 18500, 500);
  const b10 = box(COSTE_COLS, "A10", "B10");
  return (
    <div className="axr-vs axr-vs--soft">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [3600, [640, 360, 1]],
          [4600, [430, 330, 1.35]],
          [17000, [430, 330, 1.35]],
          [18200, [640, 360, 1]],
        ]}
      >
        <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url="docs.google.com/spreadsheets">
          <SheetsApp cols={COSTE_COLS} cells={cells} sel={sel} fbar={fbar} active="Coste" />
        </AppWindow>
        <Spot t={t} at={14600} until={18000} x={b10.x} y={b10.y} w={b10.w} h={b10.h} r={4} />
      </Camera>
      <Card style={{ left: 800, top: 380, width: 360, background: "#ffb547", ...pop(call) }}>
        <small style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em" }}>TU SUELO · COSTE!B10</small>
        <b style={{ fontSize: 36, letterSpacing: "-0.03em" }}>{eur(BRIO.hourly, true)} / hora</b>
        <span style={{ fontSize: 14, opacity: 0.4 + 0.6 * notPrice }}>No es tu precio: por debajo, Brío pierde dinero.</span>
      </Card>
      <Turn t={t} at={21500} min={4} />
    </div>
  );
}

// ── 09 · Desglose de tareas ───────────────────────────────
function Desglose({ t }: SceneProps) {
  const start = t < 15600 ? 3 : 5;
  const cells: Record<string, CellSpec> = { ...NIV_HEAD, ...taskCells(t) };
  let sel = "A4";
  let fbar = "";
  const idx = Math.min(10, Math.max(0, Math.floor((t - 1000) / 850)));
  if (t > 1000) {
    sel = `D${4 + idx}`;
    fbar = String(TASKS[idx][3]).replace(".", ",");
  }
  if (t >= 16000) Object.assign(cells, nivLabels([15]), rowCells(15));
  if (t >= 17200) {
    Object.assign(cells, nivLabels([16]), rowCells(16));
    sel = "B16";
    fbar = "=B15*Supuestos!$B$33";
  }
  if (t >= 19000) {
    Object.assign(cells, nivLabels([17]), rowCells(17, KEY_BG, true));
    sel = "B17";
    fbar = "=B15+B16";
  }
  const rev = box(NIV_COLS, "A14", "E14", 3);
  const tot = box(NIV_COLS, "C17", "D17", 5);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url="docs.google.com/spreadsheets" style={rise(inn(t, 0, 500), 20)}>
        <SheetsApp cols={NIV_COLS} start={start} cells={cells} sel={sel} fbar={fbar} active="Niveles" fillRange={t > 17200 && t < 18400 ? ["B16", "D16"] : undefined} />
      </AppWindow>
      <Spot t={t} at={11000} until={15400} x={rev.x} y={rev.y} w={rev.w} h={rev.h} r={4} />
      <Spot t={t} at={21000} until={26000} x={tot.x} y={tot.y} w={tot.w} h={tot.h} r={4} />
      <div className="axr-vs__rule" style={{ left: 760, top: 440, bottom: "auto", maxWidth: 400, opacity: window_(t, 11300, 15400) }}>
        <b>Revisiones</b>
        Dos rondas incluidas = 2, 4 y 6 horas presupuestadas. La tercera se cobra aparte.
      </div>
      <Toast t={t} at={21600} until={26000} x={690} y={600} tone="ok">
        Profesional: {hrs(T[1].hours)} · Completo: {hrs(T[2].hours)}
      </Toast>
    </div>
  );
}

// ── 10 · Precio mínimo, precio final y margen ─────────────
function PrecioMinimo({ t }: SceneProps) {
  const entries: Entry[] = [
    { ref: "B18", at: 600, text: "=B17*Coste!$B$10", value: eur(T[0].cost, true), cps: 12, bg: CALC_BG },
    { ref: "C18", at: 4300, text: "=C17*Coste!$B$10", value: eur(T[1].cost, true), fill: true, bg: CALC_BG },
    { ref: "D18", at: 4500, text: "=D17*Coste!$B$10", value: eur(T[2].cost, true), fill: true, bg: CALC_BG },
    { ref: "B19", at: 5900, text: "=B18/(1-Supuestos!$B$29)", value: eur(T[0].min, true), cps: 14, bg: CALC_BG },
    { ref: "C19", at: 9800, text: "=C18/(1-Supuestos!$B$29)", value: eur(T[1].min, true), fill: true, bg: CALC_BG },
    { ref: "D19", at: 10000, text: "=D18/(1-Supuestos!$B$29)", value: eur(T[2].min, true), fill: true, bg: CALC_BG },
    { ref: "B20", at: 11600, text: "=MULTIPLO.SUPERIOR(B19;Supuestos!$B$30)", value: eur(T[0].suggested), cps: 16, bg: CALC_BG },
    { ref: "C20", at: 14700, text: "=MULTIPLO.SUPERIOR(C19;Supuestos!$B$30)", value: eur(T[1].suggested), fill: true, bg: CALC_BG },
    { ref: "D20", at: 14900, text: "=MULTIPLO.SUPERIOR(D19;Supuestos!$B$30)", value: eur(T[2].suggested), fill: true, bg: CALC_BG },
    ...T.map((x, i) => ({ ref: `${"BCD"[i]}21`, at: 16200 + i * 1300, text: String(x.price), value: eur(x.price), cps: 9, bg: IN_BG, b: true })),
  ];
  const { cells, sel, fbar } = play(t, entries);
  const base: Record<string, CellSpec> = { ...NIV_HEAD, ...taskCells(0, 0), ...nivLabels([15, 16, 17, 18, 19, 20, 21, 22, 23]), ...rowCells(15), ...rowCells(16), ...rowCells(17, CALC_BG, true) };
  if (t >= 20200) Object.assign(base, rowCells(22, KEY_BG, true));
  if (t >= 21000) T.forEach((_, j) => (base[`${"BCD"[j]}23`] = { v: "OK", color: SHEET_GREEN, b: true, bg: "#e6f4ea" }));
  const dollar = window_(t, 2400, 4200, 300);
  const fillRange: [string, string] | undefined = t > 4000 && t < 4900 ? ["B18", "D18"] : t > 9500 && t < 10400 ? ["B19", "D19"] : t > 14400 && t < 15300 ? ["B20", "D20"] : undefined;
  const d18 = box(NIV_COLS, "B18", "B18", 13);
  const r23 = box(NIV_COLS, "B22", "D23", 13);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url="docs.google.com/spreadsheets">
        <SheetsApp cols={NIV_COLS} start={13} cells={{ ...base, ...cells }} sel={t > 20200 ? "D22" : sel ?? "B18"} fbar={t > 20200 ? "=(D21-D18)/D21" : fbar} active="Niveles" fillRange={fillRange} range={t > 1300 && t < 2300 ? ["B17", "B17"] : undefined} />
        {dollar > 0 && <span style={{ position: "absolute", left: 270, top: 92, width: 60, height: 22, borderRadius: 6, border: "2px solid #ffb547", boxShadow: "0 0 18px rgba(255,181,71,.7)", opacity: dollar }} />}
      </AppWindow>
      <Spot t={t} at={600} until={2300} x={d18.x} y={d18.y} w={d18.w} h={d18.h} r={4} />
      <Spot t={t} at={21000} until={26000} x={r23.x} y={r23.y} w={r23.w} h={r23.h} r={4} />
      <div className="axr-vs__rule" style={{ left: 760, top: 110, bottom: "auto", maxWidth: 400, opacity: window_(t, 6000, 11200) }}>
        <b>Precio mínimo con 35 % de margen</b>
        Coste / (1 − 0,35). Para el Esencial: 948,37 / 0,65 = 1.459,03 €.
      </div>
      <div className="axr-vs__rule" style={{ left: 760, top: 110, bottom: "auto", maxWidth: 400, opacity: window_(t, 16000, 20000) }}>
        <b>Precio final: lo decides tú</b>
        Igual o por encima del sugerido. 1.490 € parece calculado; 1.500 €, redondeado a ojo.
      </div>
      <Turn t={t} at={23000} min={7} />
    </div>
  );
}

// ── 11 · El ancla ─────────────────────────────────────────
function Ancla({ t }: SceneProps) {
  const order = [
    { i: 2, x: 850, at: 4500 },
    { i: 1, x: 470, at: 10500 },
    { i: 0, x: 90, at: 15000 },
  ];
  const strike = prog(t, 19200, 20200);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 40, fontSize: 36, ...rise(inn(t, 0)) }}>
        La gente no elige en el vacío: <em>compara</em>
      </h2>
      {order.map(({ i, x, at: a }) => {
        const o = OFFER[i];
        const mid = i === 1;
        const p = inn(t, a, 700);
        return (
          <div
            key={o.name}
            style={{
              position: "absolute",
              left: x,
              top: mid ? 130 : 160,
              width: 340,
              padding: "24px 24px 22px",
              borderRadius: 22,
              background: "#fff",
              color: INK,
              border: `3px solid ${mid ? BRIO_C : "transparent"}`,
              boxShadow: mid ? "0 30px 70px rgba(224,112,46,.4)" : "0 24px 60px rgba(0,0,0,.35)",
              display: "grid",
              gap: 8,
              ...pop(p),
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.1em", color: mid ? BRIO_C : "#9a95a6" }}>{mid ? "RECOMENDADO · VA AL FINAL" : i === 2 ? "ANCLA · SE PRESENTA EL PRIMERO" : "ENTRADA"}</span>
            <b style={{ fontSize: 26 }}>{o.name}</b>
            <span style={{ fontSize: 14, color: "#6c6677" }}>{o.who}</span>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 4, fontSize: 14 }}>
              {o.inc.map((x2) => (
                <li key={x2}>
                  <span style={{ color: OK, fontWeight: 800 }}>✓</span> {x2}
                </li>
              ))}
            </ul>
            <b style={{ fontSize: 38, letterSpacing: "-0.03em", color: mid ? BRIO_C : INK }}>{eur(T[i].price)}</b>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", gap: 16, alignItems: "center", ...rise(inn(t, 18500, 500), 14) }}>
        <span style={{ position: "relative", padding: "10px 18px", borderRadius: 12, background: "rgba(255,255,255,.1)", color: "#fff", fontSize: 20, fontWeight: 700 }}>
          47,7 h · 82,81 €/h
          <i style={{ position: "absolute", left: 10, right: 10, top: "50%", height: 3, background: "#ff6a4d", transformOrigin: "left", transform: `scaleX(${strike})` }} />
        </span>
        <span style={{ color: "#ffb547", fontSize: 18, fontWeight: 700, opacity: strike }}>nunca en la oferta</span>
      </div>
    </div>
  );
}

// ── 12 · El Proyecto de ChatGPT ───────────────────────────
function ProyectoChatgpt({ t }: SceneProps) {
  const name = "Precios · Estudio Brío";
  const modal = window_(t, 5600, 8600, 250);
  const created = t > 8600;
  const instr = window_(t, 10200, 14300, 250);
  const instrText = typed(PROJECT_INSTRUCTIONS, t, 10800, 260);
  const up = prog(t, 15000, 17500);
  const call = inn(t, 19000, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url={created ? "chatgpt.com/g/proyecto" : "chatgpt.com"} style={rise(inn(t, 0, 500), 20)}>
        <ChatApp input={created ? <span style={{ color: "#8f8f8f" }}>Nuevo chat en {name}</span> : PH} project={created ? name : undefined} sideHl={window_(t, 5000, 6400)}>
          {!created ? (
            <div style={{ margin: "120px auto 0", fontSize: 26, color: "#333" }}>¿En qué puedo ayudarte?</div>
          ) : (
            <div style={{ display: "grid", gap: 14, marginTop: 10 }}>
              <b style={{ fontSize: 26 }}>▣ {name}</b>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div style={{ padding: "14px 16px", borderRadius: 14, border: `2px solid ${t > 14800 ? VIOLET : "#e5e5e5"}`, display: "grid", gap: 8 }}>
                  <b>Archivos del proyecto</b>
                  {t > 15000 ? (
                    <span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
                      <FileBadge ext="XLSX" size={26} />
                      <span style={{ display: "grid", flex: 1 }}>
                        modelo-precios-estudio-brio.xlsx
                        <i style={{ display: "block", height: 4, borderRadius: 2, background: "#eee", marginTop: 4 }}>
                          <i style={{ display: "block", height: 4, width: `${up * 100}%`, borderRadius: 2, background: up >= 1 ? OK : VIOLET }} />
                        </i>
                      </span>
                      {up >= 1 && <b style={{ color: OK }}>✓</b>}
                    </span>
                  ) : (
                    <small style={{ color: "#8f8f8f" }}>Añadir archivos</small>
                  )}
                </div>
                <div style={{ padding: "14px 16px", borderRadius: 14, border: `2px solid ${t > 10000 && t < 14800 ? VIOLET : "#e5e5e5"}`, display: "grid", gap: 6 }}>
                  <b>Instrucciones</b>
                  <small style={{ color: t > 14300 ? INK : "#8f8f8f", fontSize: 12, lineHeight: 1.4 }}>{t > 14300 ? "Eres consultor/a de precios para profesionales y estudios pequeños…" : "Añade instrucciones"}</small>
                </div>
              </div>
            </div>
          )}
        </ChatApp>
        {modal > 0 && (
          <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${0.35 * modal})`, display: "grid", placeItems: "center" }}>
            <div style={{ width: 460, padding: "22px 24px", borderRadius: 18, background: "#fff", display: "grid", gap: 14, ...pop(modal) }}>
              <b style={{ fontSize: 18 }}>Nombre del proyecto</b>
              <span style={{ height: 40, borderRadius: 10, border: "1px solid #b4b4b4", padding: "0 12px", display: "flex", alignItems: "center", fontSize: 14 }}>
                {typed(name, t, 6200, 18)}
                <Caret t={t} />
              </span>
              <span style={{ justifySelf: "end", padding: "8px 16px", borderRadius: 999, background: "#0d0d0d", color: "#fff", fontWeight: 700, fontSize: 13 }}>Crear proyecto</span>
            </div>
          </div>
        )}
        {instr > 0 && (
          <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${0.35 * instr})`, display: "grid", placeItems: "center" }}>
            <div style={{ width: 720, padding: "20px 24px", borderRadius: 18, background: "#fff", display: "grid", gap: 12, ...pop(instr) }}>
              <b style={{ fontSize: 18 }}>Instrucciones</b>
              <small style={{ color: "#6c6880" }}>¿Cómo puede ChatGPT ayudarte mejor con este proyecto?</small>
              <div style={{ height: 270, borderRadius: 10, border: "1px solid #b4b4b4", padding: "10px 12px", fontSize: 12, lineHeight: 1.45, whiteSpace: "pre-wrap", overflow: "hidden" }}>
                {instrText}
                <Caret t={t} />
              </div>
              <span style={{ justifySelf: "end", padding: "8px 16px", borderRadius: 999, background: "#0d0d0d", color: "#fff", fontWeight: 700, fontSize: 13 }}>Guardar</span>
            </div>
          </div>
        )}
      </AppWindow>
      <Keys t={t} at={10700} label="⌘ V" x={640} y={600} />
      {call > 0 && (
        <Card style={{ left: 800, top: 390, width: 380, ...rise(call, 16) }}>
          <b style={{ fontSize: 16 }}>Cada chat del proyecto…</b>
          <span style={{ fontSize: 14 }}>✓ lee tu hoja de precios</span>
          <span style={{ fontSize: 14 }}>✓ respeta tu suelo de {eur(BRIO.hourly, true)}/h</span>
          <span style={{ fontSize: 14 }}>✓ escribe sin horas y en tu tono</span>
        </Card>
      )}
      <Cursor
        t={t}
        path={[
          [4200, [700, 500]],
          [5100, [190, 236]],
          [6000, [190, 236]],
          [7600, [790, 382]],
          [9800, [1020, 260]],
          [13600, [1020, 260]],
          [14000, [940, 498]],
          [14700, [580, 260]],
          [18000, [600, 420]],
        ]}
        clicks={[5200, 7700, 9900, 14100, 14800]}
        hidden={t < 4200 || t > 18500}
      />
    </div>
  );
}

// ── 13 · La oferta con ChatGPT ────────────────────────────
function OfertaChatgpt({ t }: SceneProps) {
  const p1 = "Lee la hoja del proyecto. Dime en una tabla: coste por hora, total a cubrir al mes y, para cada nivel, horas, coste, precio y margen…";
  const p2 = "Para cada nivel dame: nombre, para quién es, qué incluye (4 puntos), qué NO incluye y plazo. Nada de horas.";
  const sent1 = t > 1800;
  const sent2 = t > 10600;
  const typing2 = t > 9300 && !sent2;
  const fade = inn(t, 10600, 500);
  const checks = inn(t, 15000, 500);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url="chatgpt.com/g/proyecto">
        <ChatApp
          project="Precios · Estudio Brío"
          focus={!sent1 || typing2}
          input={
            !sent1 ? (
              <>
                {typed(p1, t, 300, 90)}
                <Caret t={t} />
              </>
            ) : typing2 ? (
              <>
                {typed(p2, t, 9400, 110)}
                <Caret t={t} />
              </>
            ) : (
              PH
            )
          }
        >
          {sent1 && (
            <div style={{ display: "grid", gap: 10, opacity: 1 - fade * 0.7, transform: `scale(${1 - fade * 0.12})`, transformOrigin: "top center", maxHeight: sent2 ? 150 : undefined, overflow: "hidden" }}>
              <div style={{ ...userBubble, ...rise(inn(t, 1900, 300)) }}>{p1}</div>
              <div style={{ display: "flex", gap: 10, ...rise(inn(t, 2500, 400)) }}>
                <ChatGlyph size={22} />
                <div style={{ flex: 1, display: "grid", gap: 8, fontSize: 13 }}>
                  <span>
                    Coste por hora: <b>{eur(BRIO.hourly, true)}</b> · total a cubrir: <b>{eur(BRIO.total, true)}</b> al mes.
                  </span>
                  <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr 1fr 1fr", border: "1px solid #e5e5e5", borderRadius: 8, overflow: "hidden" }}>
                    {["Nivel", "Horas", "Coste", "Precio", "Margen"].map((h) => (
                      <b key={h} style={{ padding: "6px 8px", background: "#f6f6f6", fontSize: 12 }}>
                        {h}
                      </b>
                    ))}
                    {T.map((x, i) => {
                      const s = inn(t, 3000 + i * 500, 300);
                      return [x.name, hrs(x.hours), eur(x.cost), eur(x.price), `${pct(x.margin)} ✓`].map((v, j) => (
                        <span key={`${i}-${j}`} style={{ padding: "6px 8px", borderTop: "1px solid #eee", opacity: s, color: j === 4 ? SHEET_GREEN : undefined, fontWeight: j === 4 ? 700 : 400 }}>
                          {v}
                        </span>
                      ));
                    })}
                  </div>
                  <span style={{ padding: "6px 10px", borderRadius: 8, background: `rgba(255,181,71,${0.45 * inn(t, 4600, 500)})`, opacity: inn(t, 4600, 500) }}>
                    Ningún nivel por debajo del 35 %. Revisa «Formación» con 0 h en el Esencial: es correcto si no incluye web.
                  </span>
                </div>
              </div>
            </div>
          )}
          {sent2 && (
            <>
              <div style={{ ...userBubble, ...rise(inn(t, 10700, 300)) }}>{p2}</div>
              <div style={{ display: "flex", gap: 10, ...rise(inn(t, 11300, 400)) }}>
                <ChatGlyph size={22} />
                <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, fontSize: 12 }}>
                  {OFFER.map((o, i) => (
                    <div key={o.name} style={{ padding: "10px 12px", borderRadius: 10, border: `1.5px solid ${i === 1 ? BRIO_C : "#e5e5e5"}`, display: "grid", gap: 4, opacity: inn(t, 11800 + i * 700, 400) }}>
                      <b style={{ fontSize: 14 }}>
                        {o.name}
                        {i === 1 ? " · recomendado" : ""}
                      </b>
                      <span style={{ color: "#555" }}>{o.who}</span>
                      {o.inc.slice(0, 3).map((x) => (
                        <span key={x}>• {x}</span>
                      ))}
                      <span style={{ color: "#999" }}>
                        {o.no} · {o.plazo}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </ChatApp>
      </AppWindow>
      <div style={{ position: "absolute", left: 400, top: 514, display: "flex", gap: 12, opacity: checks }}>
        {["✓ Sin horas ni precio por hora", "✓ El Profesional es la opción evidente", "✓ Dice qué NO incluye"].map((c) => (
          <span key={c} style={{ padding: "7px 12px", borderRadius: 999, background: OK, color: "#fff", fontSize: 13, fontWeight: 700 }}>
            {c}
          </span>
        ))}
      </div>
      <Turn t={t} at={20000} min={5} />
    </div>
  );
}

// ── 14 · Objeciones ───────────────────────────────────────
function Objeciones({ t }: SceneProps) {
  const rows = [
    ["0-3", "Contexto y permiso"],
    ["3-12", "Diagnóstico con sus palabras"],
    ["12-15", "Coste de no hacer nada"],
    ["15-22", "Niveles: Completo → Profesional"],
    ["22-27", "Objeciones"],
    ["27-30", "Siguiente paso y fecha"],
  ];
  const objs = [
    { at: 9500, q: "«Es caro»", a: "«¿Caro comparado con qué? Si recuperas 5 encargos por semana, el Profesional se paga en unos 6 meses.»", fix: "Ajuste: Esencial ahora, web en un segundo proyecto." },
    { at: 14500, q: "«¿Me haces un descuento?»", a: "«El precio está calculado para que el proyecto salga bien. Lo que sí puedo es ajustar el alcance.»", fix: "Ajuste: pago en 3 plazos o quitar la guía extendida." },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={640} h={600} url="guion-llamada-y-objeciones.pdf" dark style={rise(inn(t, 0, 500), 20)}>
        <div style={{ position: "absolute", inset: 0, background: "#3a3a3d", display: "grid", placeItems: "center" }}>
          <div style={{ width: 470, height: 520, background: "#fff", padding: "22px 24px", display: "grid", alignContent: "start", gap: 8, color: INK, boxShadow: "0 6px 20px rgba(0,0,0,.4)" }}>
            <small style={{ fontSize: 9, color: "#6c6880" }}>ActiveXRemote · 45 MIN CHALLENGE</small>
            <b style={{ fontSize: 19, lineHeight: 1.15 }}>Guion de la llamada de propuesta y respuestas a objeciones</b>
            <small style={{ fontSize: 10.5, color: "#555" }}>Regla de oro: nunca bajes el precio sin quitar alcance.</small>
            <b style={{ fontSize: 12, color: VIOLET, marginTop: 6 }}>1. La llamada de 30 minutos</b>
            <div style={{ display: "grid", gridTemplateColumns: "60px 1fr", fontSize: 11, border: "1px solid #ddd" }}>
              {rows.map(([m, d], i) => (
                <span key={m} style={{ display: "contents" }}>
                  <span style={{ padding: "5px 7px", borderTop: i ? "1px solid #eee" : undefined, background: t > 3500 + i * 500 && t < 9000 ? "#fff4dc" : "#fafafa", fontWeight: 700 }}>{m}</span>
                  <span style={{ padding: "5px 7px", borderTop: i ? "1px solid #eee" : undefined, background: i === 4 && t > 9000 ? "#fff4dc" : undefined }}>{d}</span>
                </span>
              ))}
            </div>
            <b style={{ fontSize: 12, color: BRIO_C, marginTop: 6 }}>3. Objeciones y respuestas</b>
            {["«Es caro»", "«Me lo pienso»", "«Otra persona lo hace por la mitad»", "«¿Me haces un descuento?»"].map((q, i) => (
              <span key={q} style={{ fontSize: 11, padding: "4px 7px", borderRadius: 4, background: (i === 0 && t > 9500) || (i === 3 && t > 14500) ? "#fde9dc" : "#f6f5fb" }}>
                {q}
              </span>
            ))}
          </div>
        </div>
      </AppWindow>
      {objs.map((o, i) => {
        const p = inn(t, o.at, 500);
        if (p <= 0) return null;
        return (
          <Card key={o.q} style={{ left: 740, top: 60 + i * 250, width: 470, ...rise(p, 18) }}>
            <b style={{ fontSize: 22, color: BRIO_C }}>{o.q}</b>
            <span style={{ fontSize: 15, lineHeight: 1.45 }}>{typed(o.a, t, o.at + 400, 60)}</span>
            <small style={{ fontSize: 13, color: OK, fontWeight: 700, opacity: inn(t, o.at + 2800, 400) }}>{o.fix}</small>
          </Card>
        );
      })}
      <div className="axr-vs__rule" style={{ left: 760, top: 560, bottom: "auto", maxWidth: 430, padding: "10px 14px", fontSize: 15, opacity: inn(t, 19000, 500) }}>
        Ensáyalo una vez en voz alta antes de la llamada.
      </div>
    </div>
  );
}

// ── 15 · PandaDoc ─────────────────────────────────────────
/** Posiciones dentro del editor (origen: esquina del editor, a la derecha del menú). */
const PD = {
  sigSrc: [764, 112] as const,
  dateSrc: [764, 200] as const,
  sigDst: [112, 232] as const,
  dateDst: [330, 232] as const,
  /** Del editor al escenario: ventana (60, 30) + barra (40) + menú lateral (170). */
  off: [WIN.x + 170, WIN.y + 40] as const,
};
const onStage = (p: readonly [number, number], dx = 0, dy = 0): [number, number] => [p[0] + PD.off[0] + dx, p[1] + PD.off[1] + dy];
const FIELD_DRAG: [number, number][] = [onStage(PD.sigSrc, 40, 18), onStage(PD.sigDst, 60, 22), onStage(PD.dateSrc, 40, 18), onStage(PD.dateDst, 40, 22)];

function PandaApp({ t }: { t: number }) {
  const menu = window_(t, 1400, 2700, 200);
  const upload = window_(t, 2600, 5600, 250);
  const editor = t > 5600;
  const recip = t > 6200;
  const sig = prog(t, 12000, 13800);
  const date = prog(t, 14600, 16200);
  const sendModal = window_(t, 17800, 21600, 250);
  const lerp = (a: readonly [number, number], b: readonly [number, number], p: number): [number, number] => [a[0] + (b[0] - a[0]) * ease.inOut(p), a[1] + (b[1] - a[1]) * ease.inOut(p)];
  const nav = ["Home", "Documents", "Templates", "Content library", "Forms", "Contacts", "Reports"];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: "#242424", fontSize: 13 }}>
      <aside style={{ width: 170, background: "#f5f6f5", padding: "14px 10px", display: "grid", alignContent: "start", gap: 4, borderRight: "1px solid #e6e6e6" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, marginBottom: 8 }}>
          <SignGlyph size={22} /> Brío
        </span>
        <span style={{ padding: "8px 10px", borderRadius: 8, background: PANDA, color: "#fff", fontWeight: 700, textAlign: "center" }}>+ New</span>
        {nav.map((n) => (
          <span key={n} style={{ padding: "7px 10px", borderRadius: 8, background: n === "Documents" ? "#e3efe9" : undefined, fontWeight: n === "Documents" ? 700 : 400 }}>
            {n}
          </span>
        ))}
      </aside>
      {!editor ? (
        <div style={{ flex: 1, padding: "18px 22px", display: "grid", alignContent: "start", gap: 10 }}>
          <b style={{ fontSize: 20 }}>Documents</b>
          {["Propuesta · Clínica Dental Ruzafa", "Propuesta · Café Tercio"].map((d, i) => (
            <span key={d} style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", border: "1px solid #eee", borderRadius: 8 }}>
              {d}
              <small style={{ color: i ? "#999" : PANDA, fontWeight: 700 }}>{i ? "Draft" : "Completed"}</small>
            </span>
          ))}
          {menu > 0 && (
            <div style={{ position: "absolute", left: 180, top: 60, width: 220, padding: "6px 0", borderRadius: 10, background: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,.2)", opacity: menu }}>
              {["Document", "Upload", "From template", "Form"].map((x) => (
                <div key={x} style={{ padding: "8px 14px", background: x === "Upload" && t > 2100 ? "#e3efe9" : undefined, fontWeight: x === "Upload" ? 700 : 400 }}>
                  {x}
                </div>
              ))}
            </div>
          )}
          {upload > 0 && (
            <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${0.3 * upload})`, display: "grid", placeItems: "center" }}>
              <div style={{ width: 520, padding: 22, borderRadius: 14, background: "#fff", display: "grid", gap: 14, ...pop(upload) }}>
                <b style={{ fontSize: 17 }}>Upload a document</b>
                <div style={{ height: 160, borderRadius: 10, border: `2px dashed ${t > 3600 ? PANDA : "#ccc"}`, display: "grid", placeItems: "center", background: t > 3600 ? "#eef6f2" : undefined }}>
                  {t > 3600 ? (
                    <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <FileBadge ext="DOCX" size={30} /> propuesta-tres-niveles-estudio-brio.docx
                      {t > 4800 && <b style={{ color: PANDA }}>✓</b>}
                    </span>
                  ) : (
                    <span style={{ color: "#888" }}>Drag & drop .docx, .pdf…</span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div style={{ flex: 1, position: "relative", background: "#eef0ef" }}>
          <div style={{ height: 48, display: "flex", alignItems: "center", gap: 12, padding: "0 14px", background: "#fff", borderBottom: "1px solid #e6e6e6" }}>
            <b>Propuesta · Horno Lumbre</b>
            <small style={{ padding: "2px 8px", borderRadius: 6, background: "#f0f0f0" }}>Draft</small>
            <span style={{ marginLeft: 20, display: "flex", alignItems: "center", gap: 8, padding: "4px 10px", borderRadius: 999, border: "1px solid #ddd", background: recip ? "#fff" : "#fafafa" }}>
              {recip ? (
                <>
                  <i style={{ width: 20, height: 20, borderRadius: "50%", background: "#f2b134", display: "grid", placeItems: "center", fontStyle: "normal", fontSize: 10, fontWeight: 800, color: "#fff" }}>MI</i>
                  {typed("Marta Ibáñez · marta@hornolumbre.example", t, 6400, 40)}
                  {t > 8600 && <b style={{ padding: "1px 8px", borderRadius: 6, background: "#fdf0d6", color: "#a86b00", fontSize: 11 }}>Client</b>}
                </>
              ) : (
                <span style={{ color: "#888" }}>+ Add recipient</span>
              )}
            </span>
            <span style={{ marginLeft: "auto", padding: "7px 16px", borderRadius: 8, background: PANDA, color: "#fff", fontWeight: 700 }}>Send</span>
          </div>
          <div style={{ position: "absolute", left: 40, top: 66, width: 600, height: 470, background: "#fff", boxShadow: "0 4px 16px rgba(0,0,0,.12)", padding: "22px 26px", display: "grid", alignContent: "start", gap: 8 }}>
            <small style={{ color: BRIO_C, fontWeight: 800 }}>ESTUDIO BRÍO · 7. Aceptación</small>
            <b style={{ fontSize: 18 }}>Nivel elegido</b>
            <span>☐ Esencial — {eur(T[0].price)} &nbsp; ☑ Profesional — {eur(T[1].price)} &nbsp; ☐ Completo — {eur(T[2].price)}</span>
            <span style={{ color: "#666", fontSize: 12 }}>Precios sin IVA. Señal del 50 % con el enlace de pago al firmar.</span>
            <span style={{ marginTop: 20, color: "#666" }}>Nombre y cargo: Marta Ibáñez, gerente</span>
            <span style={{ marginTop: 30, display: "flex", gap: 40, color: "#999" }}>
              <span>Firma ______________________</span>
              <span>Fecha __________</span>
            </span>
            <small style={{ marginTop: 40, color: "#aaa" }}>Condiciones generales orientativas en el anexo.</small>
          </div>
          {sig >= 1 && (
            <span style={{ position: "absolute", left: PD.sigDst[0], top: PD.sigDst[1], width: 180, height: 44, borderRadius: 6, border: "2px solid #f2b134", background: "#fdf0d6", display: "grid", placeItems: "center", fontWeight: 700, color: "#a86b00" }}>
              ✍ Signature · Client
            </span>
          )}
          {date >= 1 && (
            <span style={{ position: "absolute", left: PD.dateDst[0], top: PD.dateDst[1], width: 130, height: 44, borderRadius: 6, border: "2px solid #f2b134", background: "#fdf0d6", display: "grid", placeItems: "center", fontWeight: 700, color: "#a86b00" }}>
              ▦ Date · Client
            </span>
          )}
          <aside style={{ position: "absolute", right: 0, top: 48, bottom: 0, width: 240, background: "#fff", borderLeft: "1px solid #e6e6e6", padding: "12px 14px", display: "grid", alignContent: "start", gap: 8 }}>
            <span style={{ display: "flex", gap: 12, fontSize: 12, borderBottom: "1px solid #eee", paddingBottom: 6 }}>
              <span style={{ color: "#888" }}>Content</span>
              <b style={{ color: PANDA, borderBottom: `2px solid ${PANDA}` }}>Fillable fields</b>
              <span style={{ color: "#888" }}>Pricing</span>
            </span>
            <small style={{ color: "#888" }}>Asignar a: Client</small>
            {["Signature", "Initials", "Date", "Text field", "Checkbox", "Dropdown"].map((f) => (
              <span key={f} style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #e6e6e6", background: (f === "Signature" && t > 11500 && t < 13800) || (f === "Date" && t > 14200 && t < 16200) ? "#fdf0d6" : "#fafafa" }}>
                {f === "Signature" ? "✍ " : f === "Date" ? "▦ " : "▢ "}
                {f}
              </span>
            ))}
          </aside>
          {sig > 0 && sig < 1 && (
            <span style={{ position: "absolute", left: lerp(PD.sigSrc, PD.sigDst, sig)[0], top: lerp(PD.sigSrc, PD.sigDst, sig)[1], padding: "8px 14px", borderRadius: 6, background: "#fdf0d6", border: "2px solid #f2b134", fontWeight: 700, boxShadow: "0 8px 20px rgba(0,0,0,.2)" }}>✍ Signature</span>
          )}
          {date > 0 && date < 1 && (
            <span style={{ position: "absolute", left: lerp(PD.dateSrc, PD.dateDst, date)[0], top: lerp(PD.dateSrc, PD.dateDst, date)[1], padding: "8px 14px", borderRadius: 6, background: "#fdf0d6", border: "2px solid #f2b134", fontWeight: 700, boxShadow: "0 8px 20px rgba(0,0,0,.2)" }}>▦ Date</span>
          )}
          {sendModal > 0 && (
            <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${0.3 * sendModal})`, display: "grid", placeItems: "center" }}>
              <div style={{ width: 480, padding: 20, borderRadius: 14, background: "#fff", display: "grid", gap: 10, ...pop(sendModal) }}>
                <b style={{ fontSize: 17 }}>Send document</b>
                <span style={{ padding: "8px 10px", borderRadius: 8, background: "#f6f6f6" }}>Para: hola@estudiobrio.example (prueba)</span>
                <span style={{ padding: "8px 10px", borderRadius: 8, background: "#f6f6f6" }}>Asunto: Tu propuesta de marca y web · Horno Lumbre</span>
                <span style={{ justifySelf: "end", padding: "7px 16px", borderRadius: 8, background: PANDA, color: "#fff", fontWeight: 700 }}>Send</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Pandadoc({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url="app.pandadoc.com/a/#/documents" style={rise(inn(t, 0, 500), 20)}>
        <PandaApp t={t} />
      </AppWindow>
      <Toast t={t} at={22200} until={28000} x={640} y={560} tone="ok">
        Horno Lumbre ha abierto la propuesta · 3 min en «Tres formas de trabajar»
      </Toast>
      <Cursor
        t={t}
        path={[
          [600, [600, 400]],
          [1300, [160, 128]],
          [2000, [300, 160]],
          [3300, [640, 350]],
          [5800, [640, 350]],
          [6200, [420, 94]],
          [11300, [420, 94]],
          [11900, FIELD_DRAG[0]],
          [13800, FIELD_DRAG[1]],
          [14400, FIELD_DRAG[2]],
          [16200, FIELD_DRAG[3]],
          [17600, [1170, 94]],
          [19800, [940, 440]],
          [21600, [700, 560]],
        ]}
        clicks={[1400, 2100, 6300, 12000, 14600, 17700, 19900]}
      />
      <Turn t={t} at={23500} min={6} />
    </div>
  );
}

// ── 16 · Stripe Payment Links ─────────────────────────────
function Stripe({ t }: SceneProps) {
  const form = t > 6000;
  const nameT = "Señal 50 % · Profesional";
  const amountT = "2.389,75";
  const tax = t > 15800;
  const created = t > 19400;
  const nav = ["Inicio", "Saldos", "Transacciones", "Clientes", "Catálogo de productos"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url={form ? "dashboard.stripe.com/test/payment-links/create" : "dashboard.stripe.com/test/payment-links"} style={rise(inn(t, 0, 500), 20)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#30313d", fontSize: 13 }}>
          <div style={{ height: 24, background: "#f5a623", color: "#3d2800", fontSize: 11, fontWeight: 800, display: "grid", placeItems: "center", letterSpacing: "0.06em" }}>MODO DE PRUEBA</div>
          <div style={{ position: "absolute", top: 24, left: 0, bottom: 0, width: 200, background: "#f7f8fa", padding: "14px 12px", display: "grid", alignContent: "start", gap: 4, borderRight: "1px solid #ebeef1" }}>
            <b style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
              <BrioMark size={20} /> Estudio Brío
            </b>
            {nav.map((n) => (
              <span key={n} style={{ padding: "6px 8px" }}>
                {n}
              </span>
            ))}
            <span style={{ padding: "6px 8px", fontWeight: 700 }}>Pagos ▾</span>
            <span style={{ padding: "6px 8px 6px 20px", borderRadius: 6, background: t > 4500 ? "#ecebff" : undefined, color: t > 4500 ? STRIPE : undefined, fontWeight: t > 4500 ? 700 : 400 }}>Enlaces de pago</span>
            <span style={{ padding: "6px 8px 6px 20px" }}>Facturas</span>
          </div>
          {!form ? (
            <div style={{ position: "absolute", left: 220, top: 44, right: 20, display: "grid", gap: 14 }}>
              <span style={{ display: "flex", alignItems: "center" }}>
                <b style={{ fontSize: 22 }}>Enlaces de pago</b>
                <span style={{ marginLeft: "auto", padding: "7px 14px", borderRadius: 6, background: STRIPE, color: "#fff", fontWeight: 700 }}>+ Nuevo</span>
              </span>
              <div style={{ height: 200, borderRadius: 8, border: "1px dashed #d5dbe1", display: "grid", placeItems: "center", color: "#687385" }}>Vende sin web: crea un enlace y compártelo.</div>
            </div>
          ) : (
            <div style={{ position: "absolute", left: 220, top: 40, right: 0, bottom: 0, display: "grid", gridTemplateColumns: "1fr 400px" }}>
              <div style={{ padding: "8px 20px", display: "grid", alignContent: "start", gap: 10 }}>
                <b style={{ fontSize: 18 }}>Crear un enlace de pago</b>
                <span style={{ display: "flex", gap: 10, fontSize: 12 }}>
                  <b style={{ padding: "5px 10px", borderRadius: 6, background: "#ecebff", color: STRIPE }}>Productos o suscripciones</b>
                  <span style={{ padding: "5px 10px", color: "#687385" }}>Los clientes eligen el importe</span>
                </span>
                <small style={{ color: "#687385" }}>Producto nuevo</small>
                <span style={{ height: 32, borderRadius: 6, border: `1px solid ${t > 6800 && t < 9800 ? STRIPE : "#d5dbe1"}`, padding: "0 10px", display: "flex", alignItems: "center" }}>
                  {typed(nameT, t, 7000, 16)}
                  {t > 6800 && t < 9800 && <Caret t={t} color={STRIPE} />}
                </span>
                <span style={{ display: "grid", gridTemplateColumns: "1fr 90px 1fr", gap: 8 }}>
                  <span style={{ height: 32, borderRadius: 6, border: `1px solid ${t > 10000 && t < 12500 ? STRIPE : "#d5dbe1"}`, padding: "0 10px", display: "flex", alignItems: "center" }}>{typed(amountT, t, 10400, 10)}</span>
                  <span style={{ height: 32, borderRadius: 6, border: "1px solid #d5dbe1", display: "grid", placeItems: "center" }}>EUR</span>
                  <span style={{ height: 32, borderRadius: 6, border: "1px solid #d5dbe1", display: "flex", alignItems: "center", padding: "0 10px", background: t > 12800 ? "#ecebff" : undefined, fontWeight: t > 12800 ? 700 : 400 }}>Pago único</span>
                </span>
                <small style={{ color: "#687385", marginTop: 6 }}>Opciones</small>
                {[
                  ["Recopilar las direcciones de los clientes", false],
                  ["Permitir que los clientes añadan su número de identificación fiscal", tax],
                  ["Requerir número de teléfono", false],
                  ["Limitar el número de pagos", false],
                ].map(([l, on]) => (
                  <span key={String(l)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 6px", borderRadius: 6, background: l === "Permitir que los clientes añadan su número de identificación fiscal" && t > 15000 && t < 19000 ? "#fff4dc" : undefined }}>
                    <i style={{ width: 16, height: 16, borderRadius: 4, border: `1.5px solid ${on ? STRIPE : "#a3acb9"}`, background: on ? STRIPE : "#fff", color: "#fff", fontSize: 11, fontStyle: "normal", display: "grid", placeItems: "center" }}>{on ? "✓" : ""}</i>
                    {l}
                  </span>
                ))}
                <span style={{ justifySelf: "end", padding: "8px 16px", borderRadius: 6, background: STRIPE, color: "#fff", fontWeight: 700, marginTop: 6 }}>Crear enlace</span>
              </div>
              <div style={{ background: "#f7f8fa", borderLeft: "1px solid #ebeef1", display: "grid", placeItems: "center" }}>
                <div style={{ width: 320, padding: 20, borderRadius: 12, background: "#fff", boxShadow: "0 8px 24px rgba(0,0,0,.08)", display: "grid", gap: 8 }}>
                  <small style={{ color: "#687385" }}>Vista previa</small>
                  <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <BrioMark size={18} /> Estudio Brío
                  </span>
                  <span style={{ color: "#687385" }}>{t > 7000 ? typed(nameT, t, 7000, 16) : "Producto"}</span>
                  <b style={{ fontSize: 28 }}>{t > 10400 ? `${typed(amountT, t, 10400, 10)} €` : "0,00 €"}</b>
                  <span style={{ height: 28, borderRadius: 6, border: "1px solid #e3e8ee", padding: "0 8px", display: "flex", alignItems: "center", color: "#687385", fontSize: 12 }}>Correo electrónico</span>
                  {tax && <span style={{ height: 28, borderRadius: 6, border: "1px solid #e3e8ee", padding: "0 8px", display: "flex", alignItems: "center", color: "#687385", fontSize: 12 }}>NIF / CIF (opcional)</span>}
                  <span style={{ height: 34, borderRadius: 6, background: STRIPE, color: "#fff", display: "grid", placeItems: "center", fontWeight: 700 }}>Pagar</span>
                </div>
              </div>
            </div>
          )}
          {created && (
            <div style={{ position: "absolute", left: 240, right: 440, top: 470, padding: "12px 14px", borderRadius: 10, background: "#ecfdf3", border: "1px solid #b7ebc9", display: "flex", alignItems: "center", gap: 10, ...rise(inn(t, 19400, 400), 10) }}>
              <b style={{ color: "#0a7d3b" }}>✓</b>
              <span style={{ fontFamily: "var(--axr-code, ui-monospace, monospace)", fontSize: 12.5 }}>buy.stripe.com/test_9AQ3cX0bR4eM</span>
              <span style={{ marginLeft: "auto", padding: "4px 10px", borderRadius: 6, background: "#fff", border: "1px solid #ccc", fontSize: 12 }}>Copiar</span>
            </div>
          )}
        </div>
      </AppWindow>
      <Card style={{ left: 820, top: 560, width: 400, padding: "10px 14px", gap: 2, ...rise(inn(t, 20500, 400), 10) }}>
        <small style={{ color: "#6c6880", fontSize: 12 }}>Comisión Stripe (tarjeta estándar del EEE)</small>
        <b style={{ fontSize: 16 }}>
          1,5 % + 0,25 € = {eur(BRIO.stripeFee, true)} sobre {eur(BRIO.deposit, true)}
        </b>
      </Card>
      <Cursor
        t={t}
        path={[
          [3800, [600, 420]],
          [4500, [160, 300]],
          [5200, [1130, 120]],
          [6600, [500, 200]],
          [10000, [400, 238]],
          [12500, [680, 238]],
          [15200, [300, 340]],
          [18800, [690, 430]],
          [20200, [1060, 504]],
        ]}
        clicks={[4600, 5300, 6700, 10100, 12600, 15300, 18900, 20300]}
        hidden={t < 3800}
      />
      <Toast t={t} at={20400} until={24000} x={250} y={600} tone="ok">
        Enlace copiado: pégalo en «Cómo seguimos»
      </Toast>
    </div>
  );
}

// ── 17 · Escenarios ───────────────────────────────────────
const ESC_COLS = [330, 130, 130, 130, 130, 180, 80] as const;
function Escenarios({ t }: SceneProps) {
  const start = t < 21000 ? 1 : 9;
  const red = (v: number): CellSpec => ({ v: pct(v), right: true, bg: v < BRIO.margin ? "#f8d7da" : CALC_BG, color: v < BRIO.margin ? "#b3261e" : undefined, b: v < BRIO.margin });
  const cells: Record<string, CellSpec> = S([
    ["A1", "Escenarios · ¿aguanta tu margen?", { b: true }],
    head("A3", "Margen por escenario"),
    head("B3", "Esencial"),
    head("C3", "Profesional"),
    head("D3", "Completo"),
    ["F4", "Horas de más (revisiones)", { small: true }],
    ["G4", "15,0 %", { bg: IN_BG, right: true }],
    ["F5", "Descuento que te piden", { small: true }],
    ["G5", "10,0 %", { bg: IN_BG, right: true }],
    ["A4", "Base"],
    ["A5", "Con horas de más"],
    ["A6", "Con descuento"],
    ["A7", "Con horas de más y descuento"],
    ["A8", "Precio para mantener el margen con horas de más", { b: true, small: true }],
    sec("A10", "MES TIPO: ¿cuántos proyectos necesitas?"),
    head("A11", "Concepto"),
    head("B11", "Esencial"),
    head("C11", "Profesional"),
    head("D11", "Completo"),
    head("E11", "Total"),
    ["A12", "Proyectos al mes"],
    ["B12", "1,0", { bg: IN_BG, right: true }],
    ["C12", "1,0", { bg: IN_BG, right: true }],
    ["D12", "0,0", { bg: IN_BG, right: true }],
    ["A13", "Ingresos (sin IVA)"],
    ["A14", "Horas usadas"],
    ["A15", "Capacidad (horas facturables)"],
    ["A16", "Ocupación"],
    ["A17", "Total a cubrir al mes"],
    ["A18", "Resultado del mes", { b: true }],
    ["A19", "Estado", { b: true }],
  ]);
  const steps: [number, string, readonly number[]][] = [
    [1000, "4", T.map((x) => x.margin)],
    [4500, "5", BRIO.scen.extra],
    [11000, "6", BRIO.scen.discount],
    [13500, "7", BRIO.scen.both],
  ];
  let sel = "C4";
  let fbar = "=Niveles!C22";
  for (const [a, r, vals] of steps) {
    if (t < a) continue;
    vals.forEach((v, j) => (cells[`${"BCD"[j]}${r}`] = red(v)));
    sel = `C${r}`;
    fbar = r === "5" ? "=(Niveles!C21-Niveles!C18*(1+$G$4))/Niveles!C21" : r === "6" ? "=(Niveles!C21*(1-$G$5)-Niveles!C18)/(Niveles!C21*(1-$G$5))" : r === "7" ? "=(Niveles!C21*(1-$G$5)-Niveles!C18*(1+$G$4))/(Niveles!C21*(1-$G$5))" : fbar;
  }
  if (t >= 16500) {
    BRIO.scen.keep.forEach((v, j) => (cells[`${"BCD"[j]}8`] = { v: eur(v), right: true, bg: KEY_BG, b: true }));
    sel = "C8";
    fbar = "=MULTIPLO.SUPERIOR(Niveles!C18*(1+$G$4)/(1-Supuestos!$B$29);Supuestos!$B$30)";
  }
  if (t >= 21000) {
    Object.assign(
      cells,
      S([
        ["B13", eur(1490), { right: true, bg: CALC_BG }],
        ["C13", eur(3950), { right: true, bg: CALC_BG }],
        ["D13", eur(0), { right: true, bg: CALC_BG }],
        ["E13", eur(5440), { right: true, bg: CALC_BG, b: true }],
        ["B14", hrs(17.8), { right: true, bg: CALC_BG }],
        ["C14", hrs(47.7), { right: true, bg: CALC_BG }],
        ["D14", hrs(0), { right: true, bg: CALC_BG }],
        ["E14", hrs(65.5), { right: true, bg: CALC_BG, b: true }],
        ["E15", hrs(80.5), { right: true, bg: CALC_BG }],
        ["E16", pct(0.8143), { right: true, bg: CALC_BG }],
        ["E17", eur(BRIO.total), { right: true, bg: CALC_BG }],
        ["E18", eur(1157), { right: true, bg: KEY_BG, b: true }],
        ["E19", "Cubres el mes", { bg: "#e6f4ea", color: SHEET_GREEN, b: true }],
      ]),
    );
    sel = "E19";
    fbar = '=SI(E16>1;"No cabe…";SI(E18>=0;"Cubres el mes";"No cubres el mes"))';
  }
  const chart = window_(t, 5000, 20500, 400);
  const bars = [
    ["Base", T[1].margin],
    ["+15 % h", BRIO.scen.extra[1]],
    ["−10 %", BRIO.scen.discount[1]],
    ["Las dos", BRIO.scen.both[1]],
  ] as const;
  const r5 = box(ESC_COLS, "B5", "D5");
  const r8 = box(ESC_COLS, "C8", "C8");
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url="docs.google.com/spreadsheets" style={rise(inn(t, 0, 500), 20)}>
        <SheetsApp cols={ESC_COLS} start={start} cells={cells} sel={sel} fbar={fbar} active="Escenarios" />
      </AppWindow>
      {start === 1 && <Spot t={t} at={4500} until={10500} x={r5.x} y={r5.y} w={r5.w} h={r5.h} r={4} />}
      {start === 1 && <Spot t={t} at={16800} until={20500} x={r8.x} y={r8.y} w={r8.w} h={r8.h} r={4} />}
      {chart > 0 && (
        <Card style={{ left: 760, top: 384, width: 450, height: 230, padding: "12px 16px", opacity: chart }}>
          <b style={{ fontSize: 14 }}>Profesional · margen por escenario</b>
          <svg width="418" height="170" viewBox="0 0 418 170" aria-hidden>
            <line x1="0" x2="418" y1={150 - BRIO.margin * 300} y2={150 - BRIO.margin * 300} stroke={VIOLET} strokeDasharray="5 4" />
            <text x="414" y={150 - BRIO.margin * 300 - 5} textAnchor="end" fontSize="11" fill={VIOLET}>
              objetivo 35 %
            </text>
            {bars.map(([l, v], i) => {
              const appear = [5000, 5000, 11000, 13500][i];
              const h = v * 300 * inn(t, appear, 600);
              return (
                <g key={l}>
                  <rect x={20 + i * 100} y={150 - h} width="60" height={h} rx="4" fill={v < BRIO.margin ? BAD : OK} />
                  <text x={50 + i * 100} y="166" textAnchor="middle" fontSize="11" fill="#6c6880">
                    {l}
                  </text>
                  {h > 0 && (
                    <text x={50 + i * 100} y={145 - h} textAnchor="middle" fontSize="11" fontWeight="700" fill={INK}>
                      {pct(v, 0)}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </Card>
      )}
      <Toast t={t} at={21800} until={26000} x={690} y={590} tone="ok">
        1 Profesional + 1 Esencial = 5.440 € · 81 % de ocupación
      </Toast>
    </div>
  );
}

// ── 18 · Errores típicos ──────────────────────────────────
function Errores({ t }: SceneProps) {
  const errs = [
    { at: 3000, n: "01", title: "Sueldo neto", bad: ["Sueldo en el cálculo", "2.400 €"], good: ["Sueldo bruto (B18)", "3.076,92 €"], how: "Neto / (1 − IRPF), con el tipo medio que te dé tu gestoría." },
    { at: 8500, n: "02", title: "160 horas al mes", bad: ["Coste por hora", "26,77 €"], good: ["Con 80,5 h reales", "53,20 €"], how: "Usa Supuestos!B26: semanas, días, horas y % facturable." },
    { at: 14000, n: "03", title: "Revisiones sin límite", bad: ["Margen con +15 % h y −10 %", "18 %"], good: ["2 rondas + extra", "250 €"], how: "Rondas incluidas por escrito en la propuesta; la extra, con precio." },
    { at: 19500, n: "04", title: "Bajar el precio", bad: ["Profesional con −10 %", "28,6 %"], good: ["Quitar alcance", "35,7 %"], how: "Cambia el nivel o el calendario de pagos, no el total." },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 50, fontSize: 38, ...rise(inn(t, 0)) }}>
        4 errores típicos · <em>y su arreglo</em>
      </h2>
      {errs.map((e, i) => {
        const p = inn(t, e.at, 600);
        const fixed = t > e.at + 2600;
        const row = fixed ? e.good : e.bad;
        return (
          <div key={e.n} style={{ position: "absolute", left: 60 + i * 295, top: 170, width: 275, height: 370, padding: 20, borderRadius: 22, background: "#fff", color: INK, display: "grid", alignContent: "start", gap: 12, boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(p) }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: VIOLET }}>{e.n}</span>
            <b style={{ fontSize: 22, letterSpacing: "-0.02em" }}>{e.title}</b>
            <div style={{ height: 140, borderRadius: 14, background: fixed ? "#e7f6f3" : "#fdecea", display: "grid", placeItems: "center", textAlign: "center", padding: 12, transition: "background .3s" }}>
              <span style={{ display: "grid", gap: 6 }}>
                <small style={{ fontSize: 14, color: "#6c6880" }}>{row[0]}</small>
                <b style={{ fontSize: 32, color: fixed ? OK : BAD, letterSpacing: "-0.03em" }}>{row[1]}</b>
              </span>
            </div>
            <span className={`axr-vs__err-tag${fixed ? " is-ok" : ""}`}>{fixed ? "✓ Arreglado" : "✕ Error"}</span>
            <small style={{ fontSize: 14, lineHeight: 1.4, color: "#4b4860", opacity: fixed ? 1 : 0 }}>{e.how}</small>
          </div>
        );
      })}
      <Turn t={t} at={23500} min={3} />
    </div>
  );
}

// ── 19 · La página de precios ─────────────────────────────
function PricingPreview({ vat, mobile }: { vat: boolean; mobile?: boolean }) {
  const order = mobile ? [1] : [0, 1, 2];
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fffdf9", color: INK, padding: mobile ? "14px 12px" : "18px 20px", display: "grid", alignContent: "start", gap: 10, textAlign: "center" }}>
      <small style={{ color: BRIO_C, fontWeight: 800, fontSize: mobile ? 9 : 10, letterSpacing: "0.06em" }}>MARCA Y WEB PARA PEQUEÑOS NEGOCIOS</small>
      <b style={{ fontSize: mobile ? 15 : 20, lineHeight: 1.1 }}>Tu marca lista para vender, en tres formas de trabajar</b>
      <span style={{ justifySelf: "center", display: "inline-flex", padding: 3, borderRadius: 999, background: "#f2ece5", fontSize: 10.5 }}>
        <span style={{ padding: "3px 10px", borderRadius: 999, background: vat ? undefined : "#fff", fontWeight: 700 }}>Sin IVA</span>
        <span style={{ padding: "3px 10px", borderRadius: 999, background: vat ? "#fff" : undefined, fontWeight: 700 }}>Con IVA</span>
      </span>
      <div style={{ display: "grid", gridTemplateColumns: mobile ? "1fr" : "repeat(3, 1fr)", gap: 8, alignItems: "start" }}>
        {order.map((i) => (
          <div key={i} style={{ position: "relative", padding: "12px 10px", borderRadius: 12, background: "#fff", border: `2px solid ${i === 1 ? BRIO_C : "#ece7e1"}`, display: "grid", gap: 4, textAlign: "left", transform: i === 1 && !mobile ? "translateY(-6px)" : undefined }}>
            {i === 1 && <small style={{ position: "absolute", top: -9, left: 10, padding: "1px 8px", borderRadius: 999, background: BRIO_C, color: "#fff", fontSize: 8.5, fontWeight: 800 }}>RECOMENDADO</small>}
            <b style={{ fontSize: 13 }}>{OFFER[i].name}</b>
            <b style={{ fontSize: 18, color: i === 1 ? BRIO_C : INK }}>{vat ? eur(T[i].iva, true) : eur(T[i].price)}</b>
            <small style={{ fontSize: 9, color: "#9a95a6" }}>{vat ? "IVA incluido" : "sin IVA"}</small>
            {OFFER[i].inc.slice(0, 3).map((x) => (
              <small key={x} style={{ fontSize: 9.5 }}>
                ✓ {x}
              </small>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function PaginaPrecios({ t }: SceneProps) {
  const drag = prog(t, 9500, 11000);
  const deploying = t > 11000 && t < 13200;
  const live = t >= 13200;
  const preview = inn(t, 14500, 600);
  const vat = t > 16300;
  const phone = inn(t, 17200, 600);
  const fx = 240 + (330 - 240) * ease.inOut(drag);
  const fy = 470 + (260 - 470) * ease.inOut(drag);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={600} h={600} url="app.netlify.com/drop" style={rise(inn(t, 0, 500), 20)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "22px 26px", display: "grid", alignContent: "start", gap: 14, color: "#1f2933" }}>
          <b style={{ fontSize: 20 }}>Drop</b>
          <div style={{ height: 210, borderRadius: 12, border: `2px dashed ${drag > 0.8 || live ? "#32a68f" : "#c5ccd3"}`, background: drag > 0.8 && !live ? "#e8f7f3" : "#fafbfc", display: "grid", placeItems: "center", textAlign: "center", padding: 16 }}>
            {live ? (
              <span style={{ display: "grid", gap: 8 }}>
                <b style={{ color: "#0a7d6b", fontSize: 16 }}>✓ Published</b>
                <span style={{ fontFamily: "var(--axr-code, ui-monospace, monospace)", fontSize: 14 }}>brio-precios.netlify.app</span>
              </span>
            ) : deploying ? (
              <span style={{ display: "grid", gap: 8, width: 300 }}>
                <span>Uploading 4 files… Deploying</span>
                <i style={{ display: "block", height: 6, borderRadius: 3, background: "#eee" }}>
                  <i style={{ display: "block", height: 6, borderRadius: 3, width: `${prog(t, 11000, 13200) * 100}%`, background: "#32a68f" }} />
                </i>
              </span>
            ) : (
              <span style={{ color: "#52606d" }}>Drag and drop your site output folder here</span>
            )}
          </div>
          <div style={{ display: "grid", gap: 6, opacity: inn(t, 3500, 500) }}>
            <small style={{ color: "#52606d" }}>pagina-precios-estudio-brio/index.html</small>
            <pre className="axr-vk-code" style={{ margin: 0, fontSize: 11.5, padding: "10px 12px", borderRadius: 8, background: INK, color: "#e8e6f5", whiteSpace: "pre-wrap" }}>
              {`<!-- CAMBIA: titular (resultado para tu cliente) -->
<h1>Tu marca lista para vender…</h1>
<!-- CAMBIA: data-price = Niveles fila 21 -->
<span data-price="3950">3.950 €</span>`}
            </pre>
          </div>
        </div>
      </AppWindow>
      {t > 4500 && drag < 1 && (
        <div style={{ position: "absolute", left: fx, top: fy, display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 10, background: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,.2)", fontSize: 13, ...pop(inn(t, 4500, 400)) }}>
          <svg width="28" height="22" viewBox="0 0 28 22" aria-hidden>
            <path d="M1 3h9l3 3h14v15H1z" fill="#f2c94c" />
          </svg>
          pagina-precios-estudio-brio
        </div>
      )}
      {preview > 0 && (
        <AppWindow x={680} y={60} w={550} h={430} url="brio-precios.netlify.app" style={{ ...rise(preview, 20) }}>
          <PricingPreview vat={vat} />
        </AppWindow>
      )}
      {phone > 0 && (
        <div style={{ position: "absolute", left: 1040, top: 300, width: 190, height: 330, padding: 8, borderRadius: 28, background: "#0d0b1c", boxShadow: "0 30px 70px rgba(0,0,0,.45)", ...rise(phone, 30) }}>
          <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 22 }}>
            <PricingPreview vat={vat} mobile />
          </div>
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [4400, [600, 560]],
          [4800, [260, 482]],
          [9500, [260, 482]],
          [11000, [350, 272]],
          [15800, [900, 160]],
          [16800, [915, 160]],
        ]}
        clicks={[4900, 16300]}
        hidden={t < 4400 || t > 18500}
      />
    </div>
  );
}

// ── 20 · La oferta final ──────────────────────────────────
function OfertaFinal({ t }: SceneProps) {
  const steps = [
    { at: 0, icon: <FileBadge ext="DOCX" size={30} />, k: "Propuesta", v: "«Cómo seguimos» con el enlace de la señal", d: "buy.stripe.com/…" },
    { at: 5000, icon: <ToolGlyph tool="mail" size={34} />, k: "Enviada", v: "Asunto: Tu propuesta de marca y web", d: "desde PandaDoc · válida 15 días" },
    { at: 10000, icon: <SignGlyph size={34} />, k: "Firmada", v: "Marta Ibáñez elige el Profesional", d: `${eur(T[1].price)} + IVA` },
    { at: 14000, icon: <CardGlyph size={34} />, k: "Señal cobrada", v: eur(BRIO.deposit, true), d: "50 % · IVA incluido" },
    { at: 16000, icon: (
        <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
          <rect x="3" y="6" width="28" height="25" rx="4" fill="#fff" stroke={VIOLET} strokeWidth="2.2" />
          <path d="M3 13h28M10 3v6M24 3v6" stroke={VIOLET} strokeWidth="2.2" strokeLinecap="round" />
          <text x="17" y="27" textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>14</text>
        </svg>
      ), k: "Arranque", v: "Lunes 14 · 10:00", d: "Llamada de 45 min" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 60, fontSize: 38, ...rise(inn(t, 0)) }}>
        De la propuesta al <em>primer pago</em>
      </h2>
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }} aria-hidden>
        {steps.slice(1).map((s, i) => (
          <path key={i} d={`M${54 + (i + 1) * 238 - 16} 340 h16`} stroke="#b9b2ff" strokeWidth="3" opacity={inn(t, s.at, 400)} />
        ))}
      </svg>
      {steps.map((s, i) => {
        const p = inn(t, s.at, 600);
        const done = t > s.at + 1500;
        return (
          <div key={s.k} style={{ position: "absolute", left: 54 + i * 238, top: 230, width: 222, height: 220, padding: 18, borderRadius: 20, background: "#fff", color: INK, display: "grid", alignContent: "start", gap: 10, boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(p) }}>
            <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              {s.icon}
              <i style={{ display: "grid", placeItems: "center", width: 28, height: 28, borderRadius: "50%", background: done ? OK : "#e4e1f0", color: "#fff", fontStyle: "normal", fontWeight: 800 }}>{done ? "✓" : i + 1}</i>
            </span>
            <small style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.1em", color: VIOLET, textTransform: "uppercase" }}>{s.k}</small>
            <b style={{ fontSize: 19, lineHeight: 1.25 }}>{s.v}</b>
            <small style={{ fontSize: 13, color: "#6c6880" }}>{s.d}</small>
          </div>
        );
      })}
      <Turn t={t} at={18500} min={4} />
    </div>
  );
}

// ── 21 · Cierre ───────────────────────────────────────────
function TakeIcon({ kind }: { kind: "offer" | "sheet" | "list" }) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden>
      {kind === "offer" && (
        <>
          <rect x="4" y="8" width="9" height="24" rx="2" fill="#b9b2ff" />
          <rect x="15.5" y="4" width="9" height="28" rx="2" fill="#ff8a6a" />
          <rect x="27" y="8" width="9" height="24" rx="2" fill="#b9b2ff" />
        </>
      )}
      {kind === "sheet" && (
        <>
          <rect x="5" y="6" width="30" height="28" rx="4" fill="none" stroke="#b9b2ff" strokeWidth="2.4" />
          <path d="M5 15h30M5 24h30M17 6v28" stroke="#b9b2ff" strokeWidth="2" />
        </>
      )}
      {kind === "list" && (
        <>
          <path d="M6 11l3 3 5-6M6 21l3 3 5-6M6 31l3 3 5-6" fill="none" stroke="#7be0c9" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19 12h15M19 22h15M19 32h11" stroke="#b9b2ff" strokeWidth="2.6" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

function Cierre({ t }: SceneProps) {
  const items = [
    { k: "Resultado", v: "Coste por hora, tres niveles con margen probado y propuesta firmable", icon: "offer" as const },
    { k: "5 archivos", v: "Modelo .xlsx, propuesta .docx, guion .pdf, prompts .md y página .zip", icon: "sheet" as const },
    { k: "Checklist", v: "Bruto, horas reales, margen, estrés, oferta sin horas, señal y envío", icon: "list" as const },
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
              <TakeIcon kind={it.icon} />
            </span>
            <b>{it.k}</b>
            <small>{it.v}</small>
            <i style={{ opacity: inn(t, 6000 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>Crea tu primer producto digital en 45 minutos →</b>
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
  enlaces: Enlaces,
  descargables: Descargables,
  supuestos: Supuestos,
  "sueldo-horas": SueldoHoras,
  "coste-hora": CosteHora,
  desglose: Desglose,
  "precio-minimo": PrecioMinimo,
  ancla: Ancla,
  "proyecto-chatgpt": ProyectoChatgpt,
  "oferta-chatgpt": OfertaChatgpt,
  objeciones: Objeciones,
  pandadoc: Pandadoc,
  stripe: Stripe,
  escenarios: Escenarios,
  errores: Errores,
  "pagina-precios": PaginaPrecios,
  "oferta-final": OfertaFinal,
  cierre: Cierre,
};
