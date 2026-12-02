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
import { AppWindow, Keys, Toast, ToolGlyph, type SceneProps } from "@/components/challenges/videos/kit";
import { BRIO, PROMPT_PAGINA } from "@/lib/challenges/videos/precios-servicios";

// ══════════════════════════════════════════════════════════
//  Challenge 03 · Pon precio a tus servicios como un profesional
//  Las 15 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/precios-servicios.ts: los instantes de aquí van
//  atados a esos subtítulos, así que si se mueve uno hay que mover el otro.
//
//  La hoja de cálculo y el chat son recreaciones propias y simplificadas
//  (distribución, menús y textos que se van a buscar), sin logotipos.
// ══════════════════════════════════════════════════════════

const VIOLET = "#5b4bf5";
const BRIO_C = "#e0702e";
const SHEET_BLUE = "#1a73e8";
const SHEET_GREEN = "#188038";
const OK = "#0f9d8a";
const BAD = "#d93025";

// ── Formato español: 3.500,00 € · 44,74 % ─────────────────
function eur(n: number, dec = false): string {
  const fixed = dec ? n.toFixed(2) : Math.round(n).toString();
  const [i, d] = fixed.split(".");
  const ip = i.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${ip}${d ? `,${d}` : ""} €`;
}
function pct(n: number, dec = 2): string {
  return `${(n * 100).toFixed(dec).replace(".", ",")} %`;
}
function num(n: number, dec = 1): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(dec).replace(".", ",");
}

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

function ReceiptGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <path d="M10 4h20v32l-3.3-2.4-3.4 2.4-3.3-2.4-3.4 2.4-3.3-2.4L10 36z" fill="#fff" stroke="#c9c5dc" strokeWidth="1.6" />
      <path d="M14 12h12M14 17h12M14 22h7" stroke="#8a8597" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 27h4" stroke={BRIO_C} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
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

// ══════════════════════════════════════════════════════════
//  Hoja de cálculo
// ══════════════════════════════════════════════════════════
type CellSpec = { v?: ReactNode; b?: boolean; bg?: string; color?: string; right?: boolean };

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

/** Pasa un bloque de entradas al pasado: ya estaban escritas al empezar la escena. */
function before(es: readonly Entry[]): Entry[] {
  return es.map((e, i) => ({ ...e, at: -1_000_000 + i }));
}

const ROW_H = 28;
const NUM_W = 40;
const HEAD_H = 26;
/** Altura de las barras de arriba: título, herramientas y fórmula. */
const TOP_H = 48 + 34 + 32;
/** La ventana de la hoja siempre en el mismo sitio, para poder apuntar. */
const WIN = { x: 60, y: 30, w: 1160, h: 600 } as const;

function parseRef(ref: string): [number, number] {
  const m = /^([A-Z])(\d+)$/.exec(ref);
  if (!m) return [0, 1];
  return [m[1].charCodeAt(0) - 65, Number(m[2])];
}

function rectOf(cols: readonly number[], ref: string) {
  const [c, r] = parseRef(ref);
  const x = NUM_W + cols.slice(0, c).reduce((a, b) => a + b, 0);
  const y = TOP_H + HEAD_H + (r - 1) * ROW_H;
  return { x, y, w: cols[c] ?? 100, h: ROW_H };
}

/** Centro de una celda en coordenadas del escenario. */
function at(cols: readonly number[], ref: string): [number, number] {
  const r = rectOf(cols, ref);
  return [WIN.x + r.x + r.w / 2, WIN.y + 40 + r.y + r.h / 2];
}

function SheetsApp({
  title,
  tabs,
  active,
  cols,
  rows = 13,
  cells,
  sel,
  fbar,
  range,
  fillRange,
  rowHl,
}: {
  title: ReactNode;
  tabs: string[];
  active: number;
  cols: readonly number[];
  rows?: number;
  cells: Record<string, CellSpec>;
  sel?: string;
  fbar: string;
  /** Rango al que apunta la fórmula que se escribe (se colorea, como en Sheets). */
  range?: [string, string];
  /** Rango que se rellena al arrastrar (borde discontinuo). */
  fillRange?: [string, string];
  rowHl?: { row: number; color: string; o: number };
}) {
  const letters = cols.map((_, i) => String.fromCharCode(65 + i));
  const box = (a: string, b: string) => {
    const r1 = rectOf(cols, a);
    const r2 = rectOf(cols, b);
    return { left: r1.x, top: r1.y, width: r2.x + r2.w - r1.x, height: r2.y + r2.h - r1.y };
  };
  const totalW = cols.reduce((a, b) => a + b, 0);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", fontSize: 13, color: "#202124" }}>
      {/* Título y menús */}
      <div style={{ height: 48, display: "flex", alignItems: "center", gap: 12, padding: "0 14px", borderBottom: "1px solid #eceff1" }}>
        <SheetGlyph size={28} />
        <div style={{ display: "grid", gap: 2 }}>
          <span style={{ fontSize: 16 }}>{title}</span>
          <span style={{ display: "flex", gap: 12, fontSize: 12, color: "#444746" }}>
            {["Archivo", "Editar", "Ver", "Insertar", "Formato", "Datos", "Herramientas", "Ayuda"].map((m) => (
              <span key={m}>{m}</span>
            ))}
          </span>
        </div>
        <span style={{ marginLeft: "auto", padding: "8px 18px", borderRadius: 999, background: "#c2e7ff", fontWeight: 600, fontSize: 13 }}>Compartir</span>
      </div>
      {/* Barra de herramientas */}
      <div style={{ height: 34, display: "flex", alignItems: "center", gap: 14, padding: "0 16px", background: "#f0f4f9", color: "#444746", fontSize: 12 }}>
        <span>100 %</span>
        <span style={{ width: 1, height: 18, background: "#c7c7c7" }} />
        <b>€</b>
        <b>%</b>
        <span>.0</span>
        <span>.00</span>
        <span>123</span>
        <span style={{ width: 1, height: 18, background: "#c7c7c7" }} />
        <span>Predeterminada</span>
        <span>10</span>
        <b>B</b>
        <i>I</i>
      </div>
      {/* Barra de fórmulas */}
      <div style={{ height: 32, display: "flex", alignItems: "center", borderBottom: "1px solid #e1e3e1" }}>
        <span style={{ width: 80, padding: "0 10px", color: "#444746", borderRight: "1px solid #e1e3e1", height: "100%", display: "grid", alignItems: "center" }}>{sel ?? ""}</span>
        <i style={{ padding: "0 10px", color: "#9aa0a6", fontFamily: "Georgia, serif" }}>fx</i>
        <span style={{ fontFamily: "var(--axr-code, ui-monospace, monospace)", fontSize: 13 }}>{fbar}</span>
      </div>
      {/* Cabeceras de columna */}
      <div style={{ position: "absolute", left: 0, top: TOP_H, height: HEAD_H, right: 0, background: "#f8f9fa", borderBottom: "1px solid #e1e3e1" }}>
        {letters.map((l, i) => {
          const r = rectOf(cols, `${l}1`);
          const on = sel?.[0] === l;
          return (
            <span
              key={l}
              style={{ position: "absolute", left: r.x, width: r.w, top: 0, height: HEAD_H, display: "grid", placeItems: "center", fontSize: 11, color: on ? "#0b57d0" : "#5f6368", background: on ? "#d3e3fd" : undefined, borderRight: "1px solid #e1e3e1", fontWeight: on ? 700 : 400 }}
            >
              {letters[i]}
            </span>
          );
        })}
      </div>
      {/* Filas */}
      {Array.from({ length: rows }).map((_, i) => {
        const r = i + 1;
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
      {/* Líneas verticales */}
      {cols.map((_, i) => {
        const r = rectOf(cols, `${letters[i]}1`);
        return <span key={i} style={{ position: "absolute", left: r.x + r.w - 1, top: TOP_H + HEAD_H, width: 1, height: rows * ROW_H, background: "#eceff1" }} />;
      })}
      {rowHl && rowHl.o > 0 && (
        <span style={{ position: "absolute", left: NUM_W, top: TOP_H + HEAD_H + (rowHl.row - 1) * ROW_H, width: totalW, height: ROW_H, background: rowHl.color, opacity: rowHl.o }} />
      )}
      {/* Celdas */}
      {Object.entries(cells).map(([ref, c]) => {
        const r = rectOf(cols, ref);
        return (
          <span
            key={ref}
            style={{
              position: "absolute",
              left: r.x,
              top: r.y,
              width: r.w,
              height: r.h,
              padding: "0 8px",
              display: "flex",
              alignItems: "center",
              justifyContent: c.right ? "flex-end" : "flex-start",
              whiteSpace: "nowrap",
              overflow: "hidden",
              fontWeight: c.b ? 700 : 400,
              background: c.bg,
              color: c.color,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {c.v}
          </span>
        );
      })}
      {range && (
        <span style={{ position: "absolute", ...box(range[0], range[1]), border: "2px solid #e8710a", background: "rgba(232,113,10,.08)", pointerEvents: "none" }} />
      )}
      {fillRange && (
        <span style={{ position: "absolute", ...box(fillRange[0], fillRange[1]), border: "2px dashed #1a73e8", pointerEvents: "none" }} />
      )}
      {sel && (
        <span style={{ position: "absolute", ...box(sel, sel), border: `2px solid ${SHEET_BLUE}`, pointerEvents: "none" }}>
          <i style={{ position: "absolute", right: -5, bottom: -5, width: 8, height: 8, background: SHEET_BLUE, border: "1px solid #fff" }} />
        </span>
      )}
      {/* Pestañas */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 32, display: "flex", alignItems: "center", gap: 4, padding: "0 10px", background: "#f8f9fa", borderTop: "1px solid #e1e3e1" }}>
        <span style={{ padding: "0 10px", fontSize: 18, color: "#444746" }}>+</span>
        <span style={{ padding: "0 10px", color: "#444746" }}>≡</span>
        {tabs.map((tb, i) => (
          <span
            key={i}
            style={{
              padding: "6px 16px",
              borderRadius: 6,
              background: i === active ? "#e1e9f7" : undefined,
              color: i === active ? "#0b57d0" : "#444746",
              fontWeight: i === active ? 700 : 500,
            }}
          >
            {tb}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Las dos pestañas del ejemplo ──────────────────────────
const COSTES_COLS = [280, 150, 120, 120, 120, 120] as const;
const NIVELES_COLS = [170, 90, 130, 160, 140, 120] as const;

const LABEL_CPS = 40;
const COSTES_HEAD: Entry[] = [
  { ref: "A1", at: 5600, text: "Concepto", b: true, cps: LABEL_CPS },
  { ref: "B1", at: 6300, text: "€ al mes", b: true, cps: LABEL_CPS },
];
const COSTES_ROWS: Entry[] = BRIO.costs.flatMap(([label, n], i) => [
  { ref: `A${i + 2}`, at: 7000 + i * 2000, text: label, cps: LABEL_CPS },
  { ref: `B${i + 2}`, at: 7000 + i * 2000 + 1100, text: String(n), value: eur(n, true), cps: 14 },
]);
const COSTES_SUM: Entry[] = [
  { ref: "A7", at: 17800, text: "Costes fijos", b: true, cps: LABEL_CPS },
  { ref: "B7", at: 18300, text: "=SUMA(B2:B6)", value: eur(BRIO.fixed, true), cps: 10, b: true },
];
const COSTES_HORA: Entry[] = [
  { ref: "A8", at: 700, text: "Sueldo objetivo (neto)", cps: LABEL_CPS },
  { ref: "B8", at: 2000, text: "2400", value: eur(BRIO.salary, true), cps: 10 },
  { ref: "A9", at: 5200, text: "Reserva impuestos (20 %)", cps: LABEL_CPS },
  { ref: "B9", at: 6600, text: "=B8*0,2", value: eur(BRIO.reserve, true), cps: 8 },
  { ref: "A10", at: 10600, text: "Total al mes", b: true, cps: LABEL_CPS },
  { ref: "B10", at: 11200, text: "=B7+B8+B9", value: eur(BRIO.total, true), cps: 10, b: true },
  { ref: "A11", at: 14600, text: "Horas facturables al mes", cps: LABEL_CPS },
  { ref: "B11", at: 15700, text: "100", value: "100", cps: 8 },
  { ref: "A12", at: 17000, text: "Coste por hora", b: true, cps: LABEL_CPS },
  { ref: "B12", at: 17500, text: "=B10/B11", value: eur(BRIO.hourly, true), cps: 9, b: true },
];

const T = BRIO.tiers;
const NIV_HEAD: Entry[] = ["Nivel", "Horas", "Coste", "Precio mínimo", "Precio final", "Margen"].map((h, i) => ({
  ref: `${String.fromCharCode(65 + i)}1`,
  at: 2600 + i * 300,
  text: h,
  b: true,
  cps: 60,
}));
const NIV_ROWS: Entry[] = T.flatMap((tr, i) => [
  { ref: `A${i + 2}`, at: 4800 + i * 1700, text: tr.name, cps: LABEL_CPS },
  { ref: `B${i + 2}`, at: 4800 + i * 1700 + 900, text: String(tr.hours), value: String(tr.hours), cps: 10 },
]);
const NIV_COST: Entry[] = [
  { ref: "C2", at: 11000, text: "=B2*Costes!$B$12", value: eur(T[0].cost, true), cps: 12 },
  { ref: "C3", at: 18000, text: "=B3*Costes!$B$12", value: eur(T[1].cost, true), fill: true },
  { ref: "C4", at: 18400, text: "=B4*Costes!$B$12", value: eur(T[2].cost, true), fill: true },
];
const NIV_MIN: Entry[] = [
  { ref: "D2", at: 1400, text: "=C2/(1-0,4)", value: eur(T[0].min, true), cps: 10 },
  { ref: "D3", at: 4600, text: "=C3/(1-0,4)", value: eur(T[1].min, true), fill: true },
  { ref: "D4", at: 5000, text: "=C4/(1-0,4)", value: eur(T[2].min, true), fill: true },
];
const NIV_PRICE: Entry[] = T.map((tr, i) => ({
  ref: `E${i + 2}`,
  at: 7300 + i * 1100,
  text: String(tr.price),
  value: eur(tr.price, true),
  cps: 10,
  b: true,
}));
const margin = (i: number) => (T[i].price - T[i].cost) / T[i].price;
const NIV_MARGIN: Entry[] = [
  { ref: "F2", at: 11200, text: "=(E2-C2)/E2", value: pct(margin(0)), cps: 9, bg: "#e6f4ea", color: SHEET_GREEN },
  { ref: "F3", at: 13900, text: "=(E3-C3)/E3", value: pct(margin(1)), fill: true, bg: "#e6f4ea", color: SHEET_GREEN },
  { ref: "F4", at: 14300, text: "=(E4-C4)/E4", value: pct(margin(2)), fill: true, bg: "#e6f4ea", color: SHEET_GREEN },
];

// ══════════════════════════════════════════════════════════
//  Chat
// ══════════════════════════════════════════════════════════
function ChatApp({ children, input, focus }: { children: ReactNode; input: ReactNode; focus?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: "#0d0d0d" }}>
      <aside style={{ width: 230, padding: "16px 12px", background: "#f9f9f9", display: "grid", alignContent: "start", gap: 10, fontSize: 13 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
          <ChatGlyph size={22} /> Nuevo chat
        </span>
        <span style={{ color: "#5d5d5d" }}>Buscar chats</span>
        <small style={{ marginTop: 14, color: "#8f8f8f", fontSize: 11 }}>Chats</small>
        {[80, 64, 72, 50].map((w, i) => (
          <i key={i} style={{ display: "block", height: 10, width: `${w}%`, borderRadius: 6, background: "#e6e6e6" }} />
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "14px 22px", fontSize: 17, fontWeight: 600, color: "#333" }}>ChatGPT ▾</div>
        <div style={{ flex: 1, overflow: "hidden", padding: "4px 90px 0", display: "flex", flexDirection: "column", gap: 14 }}>{children}</div>
        <div
          style={{
            margin: "0 90px 22px",
            minHeight: 52,
            padding: "14px 20px",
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
          <span style={{ flex: 1, whiteSpace: "pre-wrap" }}>{input}</span>
          <span style={{ display: "grid", placeItems: "center", width: 30, height: 30, borderRadius: "50%", background: "#0d0d0d", color: "#fff", fontSize: 14 }}>↑</span>
        </div>
      </div>
    </div>
  );
}

const userBubble: CSSProperties = {
  alignSelf: "flex-end",
  maxWidth: "74%",
  padding: "12px 18px",
  borderRadius: 20,
  background: "#f1f1f1",
  fontSize: 14,
  lineHeight: 1.5,
  whiteSpace: "pre-wrap",
};

function Hl({ children, o }: { children: ReactNode; o: number }) {
  return <mark style={{ background: `rgba(255,181,71,${0.55 * o})`, color: "inherit", borderRadius: 4, padding: "0 2px" }}>{children}</mark>;
}

const PH = <span style={{ color: "#8f8f8f" }}>Pregunta lo que quieras</span>;

// ══════════════════════════════════════════════════════════
//  La oferta de Brío en una página
// ══════════════════════════════════════════════════════════
const OFFER = [
  {
    name: "Esencial",
    who: "Para quien empieza y necesita verse profesional.",
    inc: ["Logotipo y sus versiones", "Paleta y tipografías", "Guía de marca de una página"],
    no: "No incluye web",
  },
  {
    name: "Profesional",
    who: "Para negocios que quieren vender online ya.",
    inc: ["Todo lo del Esencial", "Web de 5 páginas lista para publicar", "Textos de la web revisados", "1 hora de formación para editarla"],
    no: "No incluye soporte mensual",
  },
  {
    name: "Completo",
    who: "Para quien quiere olvidarse durante tres meses.",
    inc: ["Todo lo del Profesional", "Plantillas para redes", "3 meses de cambios y soporte", "Informe mensual de visitas"],
    no: "",
  },
] as const;

function OfferPage({ reveal = 1, t = 0, glow }: { reveal?: number; t?: number; glow?: number }) {
  const s = (i: number) => inn(reveal * 1000, i * 160, 260);
  return (
    <div style={{ position: "absolute", inset: 0, padding: "26px 30px", background: "#fffdf9", color: "#1d1a24", display: "grid", alignContent: "start", gap: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, ...rise(s(0), 8) }}>
        <BrioMark size={26} />
        <b style={{ fontSize: 15 }}>Estudio Brío</b>
        <span style={{ fontSize: 12, color: "#7a7486" }}>Marca y web para pequeños negocios</span>
        <span style={{ marginLeft: "auto", fontSize: 11, color: "#9a95a6" }}>Oferta · válida 15 días</span>
      </div>
      <h3 style={{ margin: 0, fontSize: 27, letterSpacing: "-0.03em", lineHeight: 1.1, ...rise(s(1), 10) }}>Tu marca lista para vender, en tres formas de trabajar</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, alignItems: "start" }}>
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
                gap: 7,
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
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 4, fontSize: 11.5 }}>
                {o.inc.map((x) => (
                  <li key={x}>
                    <span style={{ color: OK, fontWeight: 800 }}>✓</span> {x}
                  </li>
                ))}
              </ul>
              {o.no && <span style={{ fontSize: 10.5, color: "#9a95a6" }}>{o.no}</span>}
              <b style={{ fontSize: 22, letterSpacing: "-0.03em", color: mid ? BRIO_C : "#1d1a24" }}>{eur(T[i].price)}</b>
            </div>
          );
        })}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, fontSize: 11.5, lineHeight: 1.45, ...rise(s(5), 10) }}>
        <div style={{ padding: "10px 12px", borderRadius: 10, background: "#f6f1ea" }}>
          <b style={{ display: "block", marginBottom: 3 }}>Cómo seguimos</b>
          1 Eliges nivel · 2 Llamada de 30 min · 3 Empezamos en 7 días
        </div>
        <div style={{ padding: "10px 12px", borderRadius: 10, background: "#f6f1ea" }}>
          <b style={{ display: "block", marginBottom: 3 }}>Condiciones</b>2 rondas de revisión · ronda extra 140 € · 50 % al empezar y 50 % al entregar
        </div>
      </div>
      <span style={{ justifySelf: "center", padding: "9px 18px", borderRadius: 999, background: "#1d1a24", color: "#fff", fontSize: 12, fontWeight: 700, opacity: s(6), transform: `scale(${1 + Math.sin(t / 500) * 0.01})` }}>
        Reserva tu llamada de 30 minutos →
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
        <circle
          cx="150"
          cy="150"
          r="120"
          stroke="url(#ps-ring)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - ring)}
          transform="rotate(-90 150 150)"
        />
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
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE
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
  const card = inn(t, 5500, 700);
  const hourly = Math.round(track(t, [
    [6200, 0],
    [8600, BRIO.hourly],
  ]));
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [1200, [640, 360, 1]],
          [2800, [470, 330, 1.35]],
          [5000, [470, 330, 1.35]],
          [6200, [640, 360, 1]],
        ]}
      >
        <div
          style={{
            position: "absolute",
            left: 70,
            top: 60,
            width: 760,
            height: 560,
            borderRadius: 18,
            overflow: "hidden",
            boxShadow: "0 34px 90px rgba(0,0,0,.45)",
            ...rise(inn(t, 0, 700), 40),
          }}
        >
          <OfferPage reveal={prog(t, 300, 2600)} t={t} glow={window_(t, 2600, 5600)} />
        </div>
        <div
          style={{
            position: "absolute",
            left: 870,
            top: 90,
            width: 350,
            padding: "18px 20px",
            borderRadius: 18,
            background: "#fff",
            boxShadow: "0 24px 60px rgba(0,0,0,.4)",
            display: "grid",
            gap: 12,
            opacity: card,
            transform: `translateX(${(1 - card) * 40}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <SheetGlyph size={26} />
            <b style={{ fontSize: 15 }}>Precios · Estudio Brío</b>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "12px 14px", borderRadius: 12, background: "#fff7e0" }}>
            <span style={{ fontSize: 13, color: "#6c6880" }}>Coste por hora</span>
            <b style={{ fontSize: 30, letterSpacing: "-0.03em" }}>{hourly} €</b>
          </div>
          {T.map((tr, i) => {
            const p = inn(t, 10500 + i * 700, 700);
            const m = margin(i);
            return (
              <div key={tr.name} style={{ display: "grid", gap: 4, opacity: 0.25 + p * 0.75 }}>
                <span style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                  <b>{tr.name}</b>
                  <span style={{ color: SHEET_GREEN, fontWeight: 700 }}>{p > 0.05 ? `margen ${pct(m * p, 0)}` : "margen …"}</span>
                </span>
                <span style={{ height: 8, borderRadius: 6, background: "#eceaf4", overflow: "hidden" }}>
                  <i style={{ display: "block", height: "100%", width: `${(m / 0.6) * 100 * p}%`, background: i === 1 ? BRIO_C : OK, borderRadius: 6 }} />
                </span>
              </div>
            );
          })}
        </div>
        <div className="axr-vs__badge" style={{ left: 930, top: 470, width: 270, ...pop(inn(t, 15000, 520)) }}>
          <BrioMark size={30} />
          <span>
            <b>Estudio Brío</b>
            <small>caso inventado · marca y web en remoto</small>
          </span>
        </div>
      </Camera>
    </div>
  );
}

// ── 03 · Las herramientas ─────────────────────────────────
function Herramientas({ t }: SceneProps) {
  const tools = [
    { glyph: <SheetGlyph size={64} />, name: "Google Sheets", role: "Costes, coste por hora y márgenes", at: 4000, x: 400 },
    { glyph: <ChatGlyph size={64} />, name: "ChatGPT", role: "Niveles, alcance y la oferta", at: 8500, x: 720 },
  ];
  const flow = prog(t, 4800, 9200);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        2 herramientas · <em>0 € para empezar</em>
      </h2>
      <svg className="axr-vs__flow" width="1280" height="720" aria-hidden>
        <path
          d="M560 380 C 610 320, 680 320, 730 380"
          stroke="rgba(185,178,255,.5)"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 10"
          strokeDashoffset={-t / 30}
          style={{ clipPath: `inset(0 ${(1 - flow) * 100}% 0 0)` }}
        />
      </svg>
      {tools.map((x) => (
        <div key={x.name} className="axr-vs__tool" style={{ left: x.x, ...pop(inn(t, x.at, 600)) }}>
          {x.glyph}
          <b>{x.name}</b>
          <span>{x.role}</span>
          <small>Plan gratuito</small>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 540, textAlign: "center", color: "#d4cffa", fontSize: 20, ...rise(inn(t, 10500, 600)) }}>
        Primero los números. Después, las palabras.
      </div>
    </div>
  );
}

// ── 04 · Las cuentas ──────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { glyph: <ToolGlyph tool="google" size={34} />, title: "Cuenta de Google", detail: "Para abrir una hoja nueva: sheets.new", at: 3000 },
    { glyph: <ChatGlyph size={34} />, title: "ChatGPT (plan gratuito)", detail: "chatgpt.com → Registrarse", at: 6500 },
    { glyph: <ReceiptGlyph size={34} />, title: "Tus gastos de 3 meses", detail: "El extracto del banco o tus facturas", at: 9500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={rise(inn(t, 0, 600), 30)}>
        <span className="axr-vs__card-kicker">Preparación · 1 de 2</span>
        <h3>Ten esto a mano</h3>
        <ul>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={rise(inn(t, 500 + i * 300), 12)} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                {it.glyph}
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
          [1200, [900, 620]],
          [2800, [392, 268]],
          [6200, [392, 268]],
          [6600, [392, 356]],
          [9200, [392, 356]],
          [9600, [392, 444]],
          [12000, [620, 560]],
        ]}
        clicks={[3000, 6600, 9600]}
      />
    </div>
  );
}

// ── 05 · Tus números ──────────────────────────────────────
function Numeros({ t }: SceneProps) {
  const lines = [
    { k: "Gastos fijos al mes", v: "620 € (herramientas, coworking, gestoría, cuota, formación)", at: 5200 },
    { k: "Sueldo neto objetivo", v: "2.400 € al mes", at: 10100 },
    { k: "Reserva impuestos", v: "20 % del sueldo (lo confirma la gestoría)", at: 11900 },
    { k: "Horas facturables", v: "100 al mes", at: 14700 },
  ];
  const bar = inn(t, 14800, 700);
  const split = ease.inOut(prog(t, 15800, 17600));
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__note" style={{ left: 80, top: 110, width: 720, ...rise(inn(t, 0, 600), 30) }}>
        <div className="axr-vs__note-head">
          <span>Mis números · Estudio Brío</span>
          <small>4 líneas · 4 minutos</small>
        </div>
        {lines.map((l) => {
          const txt = typed(l.v, t, l.at, 46);
          const active = t >= l.at && !typingDone(l.v, t, l.at, 46);
          return (
            <div key={l.k} className={`axr-vs__note-row${t >= l.at ? " is-on" : ""}`}>
              <b>{l.k}</b>
              <span>
                {txt}
                {active && <Caret t={t} color={VIOLET} />}
              </span>
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          left: 840,
          top: 150,
          width: 370,
          padding: "22px 24px",
          borderRadius: 20,
          background: "#fff",
          boxShadow: "0 30px 80px rgba(41,29,112,.18)",
          display: "grid",
          gap: 14,
          ...rise(bar, 24),
        }}
      >
        <b style={{ fontSize: 18 }}>Un mes tiene unas 160 horas de trabajo</b>
        <div style={{ display: "flex", height: 44, borderRadius: 10, overflow: "hidden", background: "#eceaf4" }}>
          <span style={{ width: `${100 - split * 37.5}%`, background: VIOLET, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 15 }}>
            {split > 0.6 ? "100 h" : "160 h"}
          </span>
          <span style={{ flex: 1, background: "#c9c5dc", color: "#3d3a4d", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 14, opacity: split }}>
            60 h
          </span>
        </div>
        <span style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#6c6880", opacity: split }}>
          <span>
            <i style={{ display: "inline-block", width: 10, height: 10, borderRadius: 3, background: VIOLET, marginRight: 6 }} />
            Se facturan
          </span>
          <span>
            <i style={{ display: "inline-block", width: 10, height: 10, borderRadius: 3, background: "#c9c5dc", marginRight: 6 }} />
            Ventas, emails, facturas…
          </span>
        </span>
      </div>
      <div className="axr-vs__turn" style={pop(inn(t, 19000, 500))}>
        Tu turno <span>4 min</span>
      </div>
    </div>
  );
}

// ── 06 · La hoja de costes ────────────────────────────────
function HojaCostes({ t }: SceneProps) {
  const title = t < 1600 ? "Hoja de cálculo sin título" : typed("Precios · Estudio Brío", t, 1700, 20) || " ";
  const tab = t < 4200 ? "Hoja 1" : "Costes";
  const { cells, sel, fbar } = play(t, [...COSTES_HEAD, ...COSTES_ROWS, ...COSTES_SUM]);
  const typingSum = t > 18800 && t < 19750;
  return (
    <div className="axr-vs axr-vs--soft">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [5000, [640, 360, 1]],
          [6400, [420, 330, 1.45]],
          [17000, [420, 330, 1.45]],
          [18200, [430, 400, 1.6]],
          [22000, [430, 400, 1.6]],
          [23500, [640, 360, 1]],
        ]}
      >
        <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url="docs.google.com/spreadsheets" style={rise(inn(t, 0, 600), 30)}>
          <SheetsApp
            title={
              <>
                {title}
                {t > 1500 && t < 3200 && <Caret t={t} color={SHEET_BLUE} />}
              </>
            }
            tabs={[tab]}
            active={0}
            cols={COSTES_COLS}
            cells={cells}
            sel={t > 5400 ? sel : "A1"}
            fbar={fbar}
            range={typingSum ? ["B2", "B6"] : undefined}
          />
          {t > 3800 && t < 5000 && (
            <div style={{ position: "absolute", left: 70, bottom: 36, padding: "8px 12px", borderRadius: 8, background: "#fff", boxShadow: "0 6px 20px rgba(0,0,0,.18)", fontSize: 13, ...pop(inn(t, 3800, 300)) }}>
              Cambiar nombre → <b>Costes</b>
            </div>
          )}
        </AppWindow>
        <Spot t={t} at={22500} until={26000} x={WIN.x + rectOf(COSTES_COLS, "A7").x} y={WIN.y + 40 + rectOf(COSTES_COLS, "A7").y} w={430} h={ROW_H} r={4} />
        <Cursor
          t={t}
          path={[
            [800, [700, 500]],
            [1400, [170, 84]],
            [3300, [170, 84]],
            [3800, [170, 654]],
            [5000, [170, 654]],
            [5500, at(COSTES_COLS, "A1")],
            [16800, at(COSTES_COLS, "A1")],
            [17600, at(COSTES_COLS, "A7")],
            [18100, at(COSTES_COLS, "B7")],
            [21000, [560, 470]],
          ]}
          clicks={[1500, 3900, 5500, 17700, 18200]}
          hidden={t > 6400 && t < 17000}
        />
      </Camera>
      <Toast t={t} at={22800} until={26000} x={760} y={560} tone="ok">
        Costes fijos de Brío: 620 € al mes
      </Toast>
    </div>
  );
}

// ── 07 · El coste por hora ────────────────────────────────
function CosteHora({ t }: SceneProps) {
  const { cells, sel, fbar } = play(t, [...before([...COSTES_HEAD, ...COSTES_ROWS, ...COSTES_SUM]), ...COSTES_HORA]);
  const range: [string, string] | undefined =
    t > 7000 && t < 7700 ? ["B8", "B8"] : t > 11500 && t < 12400 ? ["B7", "B9"] : t > 17700 && t < 18600 ? ["B10", "B11"] : undefined;
  const call = inn(t, 18700, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <Camera
        t={t}
        keys={[
          [0, [440, 470, 1.5]],
          [16000, [440, 470, 1.5]],
          [17200, [500, 500, 1.6]],
          [21800, [500, 500, 1.6]],
          [23000, [640, 380, 1.1]],
        ]}
      >
        <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url="docs.google.com/spreadsheets">
          <SheetsApp
            title="Precios · Estudio Brío"
            tabs={["Costes"]}
            active={0}
            cols={COSTES_COLS}
            cells={cells}
            sel={sel}
            fbar={fbar}
            range={range}
            rowHl={{ row: 12, color: "#fff4c2", o: inn(t, 18600, 500) }}
          />
        </AppWindow>
        <div
          style={{
            position: "absolute",
            left: 640,
            top: 470,
            padding: "14px 20px",
            borderRadius: 16,
            background: "#ffb547",
            color: "#161326",
            boxShadow: "0 16px 40px rgba(0,0,0,.3)",
            display: "grid",
            ...pop(call),
          }}
        >
          <small style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em" }}>TU SUELO</small>
          <b style={{ fontSize: 30, letterSpacing: "-0.03em" }}>35 € / hora</b>
          <span style={{ fontSize: 13 }}>Por debajo, Brío pierde dinero.</span>
        </div>
        <Cursor
          t={t}
          path={[
            [0, at(COSTES_COLS, "A8")],
            [400, at(COSTES_COLS, "A8")],
            [4800, at(COSTES_COLS, "A8")],
            [5100, at(COSTES_COLS, "A9")],
            [10200, at(COSTES_COLS, "A9")],
            [10500, at(COSTES_COLS, "A10")],
            [14200, at(COSTES_COLS, "A10")],
            [14500, at(COSTES_COLS, "A11")],
            [16600, at(COSTES_COLS, "A11")],
            [16900, at(COSTES_COLS, "A12")],
            [18400, [700, 560]],
          ]}
          clicks={[500, 5100, 10500, 14500, 16900]}
        />
      </Camera>
      <div className="axr-vs__turn" style={pop(inn(t, 22500, 500))}>
        Tu turno <span>6 min</span>
      </div>
    </div>
  );
}

// ── 08 · Los niveles ──────────────────────────────────────
function Niveles({ t }: SceneProps) {
  const tabs = t < 1300 ? ["Costes"] : t < 2000 ? ["Costes", "Hoja 2"] : ["Costes", "Niveles"];
  const { cells, sel, fbar } = play(t, [...NIV_HEAD, ...NIV_ROWS, ...NIV_COST]);
  const dollar = window_(t, 12800, 16800, 300);
  const filling = t > 17200 && t < 18600;
  return (
    <div className="axr-vs axr-vs--soft">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [2400, [640, 360, 1]],
          [3600, [470, 290, 1.45]],
          [12400, [470, 290, 1.45]],
          [13200, [420, 230, 1.7]],
          [16600, [420, 230, 1.7]],
          [17400, [470, 290, 1.45]],
          [21500, [470, 290, 1.45]],
          [22600, [560, 260, 1.4]],
        ]}
      >
        <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url="docs.google.com/spreadsheets">
          <SheetsApp
            title="Precios · Estudio Brío"
            tabs={tabs}
            active={tabs.length - 1}
            cols={NIVELES_COLS}
            cells={cells}
            sel={t > 2500 ? sel : undefined}
            fbar={fbar}
            range={t > 11400 && t < 12600 ? ["B2", "B2"] : undefined}
            fillRange={filling ? ["C2", "C4"] : undefined}
          />
          {dollar > 0 && (
            <span
              style={{
                position: "absolute",
                left: 194,
                top: 87,
                width: 48,
                height: 22,
                borderRadius: 6,
                border: "2px solid #ffb547",
                boxShadow: "0 0 18px rgba(255,181,71,.7)",
                opacity: dollar,
              }}
            />
          )}
        </AppWindow>
        <Cursor
          t={t}
          path={[
            [300, [800, 500]],
            [1100, [86, 654]],
            [1500, [190, 654]],
            [2400, [190, 654]],
            [2600, at(NIVELES_COLS, "A1")],
            [4500, at(NIVELES_COLS, "A2")],
            [10600, at(NIVELES_COLS, "A4")],
            [10900, at(NIVELES_COLS, "C2")],
            [17200, [at(NIVELES_COLS, "C2")[0] + 62, at(NIVELES_COLS, "C2")[1] + 12]],
            [18500, [at(NIVELES_COLS, "C4")[0] + 62, at(NIVELES_COLS, "C4")[1] + 12]],
            [22200, at(NIVELES_COLS, "D1")],
          ]}
          clicks={[1150, 1600, 2600, 10950, 17250]}
          hidden={t > 12800 && t < 16800}
        />
        <Spot t={t} at={22200} until={26000} x={490} y={184} w={160} h={26} r={4} />
      </Camera>
      <div
        className="axr-vs__rule"
        style={{ left: 820, top: 430, bottom: "auto", maxWidth: 380, opacity: dollar, transform: `translateY(${(1 - dollar) * 10}px)` }}
      >
        <b>Los dólares</b>
        $B$12 no se mueve al arrastrar: todas las filas usan el mismo coste por hora.
      </div>
    </div>
  );
}

// ── 09 · Precio y margen ──────────────────────────────────
function Margen({ t }: SceneProps) {
  const { cells, sel, fbar } = play(t, [...before([...NIV_HEAD, ...NIV_ROWS, ...NIV_COST]), ...NIV_MIN, ...NIV_PRICE, ...NIV_MARGIN]);
  const anchor = inn(t, 20000, 700);
  const tag = inn(t, 16600, 500);
  return (
    <div className="axr-vs axr-vs--soft">
      <Camera
        t={t}
        keys={[
          [0, [560, 290, 1.45]],
          [10500, [560, 290, 1.45]],
          [11300, [700, 290, 1.45]],
          [16000, [700, 290, 1.45]],
          [17000, [640, 360, 1]],
        ]}
      >
        <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url="docs.google.com/spreadsheets">
          <SheetsApp
            title="Precios · Estudio Brío"
            tabs={["Costes", "Niveles"]}
            active={1}
            cols={NIVELES_COLS}
            cells={cells}
            sel={sel}
            fbar={fbar}
            range={t > 2000 && t < 2900 ? ["C2", "C2"] : t > 12000 && t < 12700 ? ["C2", "E2"] : undefined}
            fillRange={t > 4300 && t < 5500 ? ["D2", "D4"] : t > 13600 && t < 14800 ? ["F2", "F4"] : undefined}
            rowHl={{ row: 3, color: "#fde7d8", o: tag }}
          />
          {tag > 0 && (
            <span
              style={{
                position: "absolute",
                left: NUM_W + NIVELES_COLS.reduce((a, b) => a + b, 0) + 14,
                top: rectOf(NIVELES_COLS, "A3").y + 2,
                padding: "4px 12px",
                borderRadius: 999,
                background: BRIO_C,
                color: "#fff",
                fontSize: 12,
                fontWeight: 700,
                ...pop(tag),
              }}
            >
              El que Brío quiere vender
            </span>
          )}
        </AppWindow>
        {anchor > 0 && (
          <div
            style={{
              position: "absolute",
              left: 640,
              top: 330,
              width: 520,
              padding: "20px 24px",
              borderRadius: 18,
              background: "#fff",
              boxShadow: "0 24px 60px rgba(41,29,112,.25)",
              opacity: anchor,
              transform: `translateY(${(1 - anchor) * 20}px)`,
            }}
          >
            <b style={{ fontSize: 16 }}>Así lo ve tu cliente</b>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 26, height: 150, marginTop: 14, paddingLeft: 10 }}>
              {T.map((tr, i) => {
                const h = (tr.price / 3400) * 120 * inn(t, 20300 + i * 250, 600);
                const mid = i === 1;
                return (
                  <div key={tr.name} style={{ display: "grid", justifyItems: "center", gap: 6 }}>
                    <small style={{ fontSize: 12, fontWeight: 700, color: mid ? BRIO_C : "#6c6880" }}>{eur(tr.price)}</small>
                    <span style={{ width: 90, height: h, borderRadius: "10px 10px 0 0", background: mid ? BRIO_C : i === 2 ? "#c9c5dc" : "#e3e0ef" }} />
                    <small style={{ fontSize: 12 }}>{tr.name}</small>
                  </div>
                );
              })}
              <div style={{ alignSelf: "center", fontSize: 13, lineHeight: 1.4, color: "#3d3a4d", maxWidth: 130, opacity: inn(t, 21200, 500) }}>
                <b style={{ display: "block", color: "#161326" }}>El ancla</b>
                Junto a 3.400 €, el Profesional parece la opción sensata.
              </div>
            </div>
          </div>
        )}
        <Cursor
          t={t}
          path={[
            [0, at(NIVELES_COLS, "D2")],
            [1200, at(NIVELES_COLS, "D2")],
            [4200, [at(NIVELES_COLS, "D2")[0] + 76, at(NIVELES_COLS, "D2")[1] + 12]],
            [5200, [at(NIVELES_COLS, "D4")[0] + 76, at(NIVELES_COLS, "D4")[1] + 12]],
            [7100, at(NIVELES_COLS, "E2")],
            [9400, at(NIVELES_COLS, "E4")],
            [11000, at(NIVELES_COLS, "F2")],
            [13500, [at(NIVELES_COLS, "F2")[0] + 56, at(NIVELES_COLS, "F2")[1] + 12]],
            [14400, [at(NIVELES_COLS, "F4")[0] + 56, at(NIVELES_COLS, "F4")[1] + 12]],
            [16000, [760, 520]],
          ]}
          clicks={[1300, 4250, 7200, 8300, 9400, 11100, 13550]}
          hidden={t > 17000}
        />
      </Camera>
      <div className="axr-vs__turn" style={pop(inn(t, 23500, 500))}>
        Tu turno <span>7 min</span>
      </div>
    </div>
  );
}

// ── 10 · ChatGPT: la oferta ───────────────────────────────
const ASK_OFERTA =
  "Actúa como consultor de precios para profesionales independientes. Vendo: identidad de marca y web para pequeños negocios. Tres niveles: Esencial 12 h · 750 €, Profesional 30 h · 1.900 € (el que más quiero vender), Completo 52 h · 3.400 €…";

function ChatgptOferta({ t }: SceneProps) {
  const sent = t > 9800;
  const txt = typed(ASK_OFERTA, t, 1800, 40);
  const hl1 = window_(t, 10600, 15600);
  const hl2 = window_(t, 16000, 20500);
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [3000, [640, 360, 1]],
          [4200, [660, 560, 1.4]],
          [9400, [660, 560, 1.4]],
          [10400, [700, 250, 1.3]],
          [16400, [700, 250, 1.3]],
          [17400, [640, 360, 1]],
        ]}
      >
        <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url="chatgpt.com" style={rise(inn(t, 0, 600), 30)}>
          <ChatApp
            focus={t > 1500 && !sent}
            input={
              sent || !txt ? (
                PH
              ) : (
                <>
                  {txt.length > 150 ? `…${txt.slice(-150)}` : txt}
                  <Caret t={t} />
                </>
              )
            }
          >
            {!sent && (
              <div style={{ marginTop: 130, textAlign: "center", fontSize: 28, fontWeight: 500, opacity: 1 - prog(t, 1500, 2100) }}>
                ¿En qué puedo ayudarte?
              </div>
            )}
            {sent && (
              <>
                <div style={{ ...userBubble, ...rise(inn(t, 9900, 400)) }}>
                  Actúa como consultor de precios… Tres niveles: Esencial 750 €, Profesional 1.900 € (el que más quiero vender), Completo 3.400 €.
                  {"\n"}Para cada nivel dame un nombre corto, <Hl o={hl1}>para quién es, qué incluye y qué no incluye</Hl>.{" "}
                  <Hl o={hl2}>No menciones horas ni precio por hora.</Hl>
                </div>
                <div style={{ display: "flex", gap: 12, ...rise(inn(t, 16600, 400)) }}>
                  <ChatGlyph size={24} />
                  <div style={{ flex: 1, display: "grid", gap: 8, fontSize: 13.5, lineHeight: 1.45 }}>
                    <span>{typed("Aquí tienes tus tres niveles, pensados para que el Profesional sea la opción evidente:", t, 16800, 70)}</span>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                      {OFFER.map((o, i) => {
                        const a = 17900 + i * 1200;
                        if (t < a) return <span key={o.name} />;
                        return (
                          <div
                            key={o.name}
                            style={{ padding: "10px 12px", borderRadius: 12, border: `1px solid ${i === 1 ? BRIO_C : "#e3e3e3"}`, background: i === 1 ? "#fff6ef" : "#fff", ...rise(inn(t, a, 350), 8) }}
                          >
                            <b>
                              {o.name} · {eur(T[i].price)}
                            </b>
                            <div style={{ color: "#5d5d5d", fontSize: 12 }}>{typed(o.who, t, a + 200, 80)}</div>
                            <div style={{ fontSize: 12, marginTop: 4 }}>{typed(o.inc.join(" · "), t, a + 600, 90)}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </>
            )}
          </ChatApp>
        </AppWindow>
      </Camera>
      <div className="axr-vs__rule" style={{ opacity: window_(t, 16000, 21300) }}>
        <b>La regla</b> Tu cliente compra resultados, no horas.
      </div>
      <Cursor
        t={t}
        path={[
          [600, [1000, 650]],
          [1500, [640, 590]],
          [9300, [640, 590]],
          [9700, [1108, 590]],
          [12000, [1180, 650]],
        ]}
        clicks={[1500, 9700]}
        hidden={t > 4000 && t < 9200}
      />
    </div>
  );
}

// ── 11 · ChatGPT: objeciones ──────────────────────────────
const OBJ = [
  { q: "«Es caro»", a: "Lo entiendo. Si ahora prefieres empezar por la marca, el Esencial cuesta 750 € y la web la sumamos cuando quieras." },
  { q: "«Me lo pienso»", a: "Claro. ¿Qué te falta para decidir? La oferta es válida 15 días y te guardo el hueco hasta entonces." },
  { q: "«Otra persona lo hace más barato»", a: "Puede ser. Compara lo que incluye: aquí van dos rondas de revisión, los textos y una hora de formación." },
];

function ChatgptObjeciones({ t }: SceneProps) {
  const ask = "Ahora escribe las 3 objeciones más probables y una respuesta breve y honesta para cada una, sin bajar el precio.";
  const sent = t > 3900;
  const hl = window_(t, 9500, 13300);
  const swap = inn(t, 13800, 700);
  const strike = prog(t, 14600, 15600);
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [4200, [640, 360, 1]],
          [5200, [640, 400, 1.2]],
          [13000, [640, 400, 1.2]],
          [13800, [640, 360, 1]],
        ]}
      >
        <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url="chatgpt.com">
          <ChatApp
            focus={!sent}
            input={
              !sent && t > 600 ? (
                <>
                  {typed(ask, t, 700, 38)}
                  <Caret t={t} />
                </>
              ) : (
                PH
              )
            }
          >
            <div style={{ ...userBubble, fontSize: 12, opacity: 0.55 }}>Actúa como consultor de precios… Tres niveles: Esencial, Profesional, Completo…</div>
            <div style={{ display: "flex", gap: 10, fontSize: 12, opacity: 0.55 }}>
              <ChatGlyph size={20} />
              <span>Aquí tienes tus tres niveles: Esencial · 750 €, Profesional · 1.900 €, Completo · 3.400 €…</span>
            </div>
            {sent && (
              <>
                <div style={{ ...userBubble, ...rise(inn(t, 4000, 400)) }}>
                  Ahora escribe las 3 objeciones más probables y una respuesta breve y honesta para cada una, <Hl o={hl}>sin bajar el precio</Hl>.
                </div>
                <div style={{ display: "flex", gap: 12, ...rise(inn(t, 4500, 400)) }}>
                  <ChatGlyph size={24} />
                  <div style={{ flex: 1, display: "grid", gap: 8 }}>
                    {OBJ.map((o, i) => {
                      const a = 4800 + i * 1700;
                      if (t < a) return null;
                      return (
                        <div key={o.q} style={{ display: "grid", gridTemplateColumns: "230px 1fr", gap: 12, padding: "10px 14px", borderRadius: 12, background: "#f7f7f8", fontSize: 13.5, lineHeight: 1.45, ...rise(inn(t, a, 350), 8) }}>
                          <b>{o.q}</b>
                          <span>{typed(o.a, t, a + 250, 85)}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </ChatApp>
        </AppWindow>
      </Camera>
      {swap > 0 && (
        <div
          style={{
            position: "absolute",
            left: 330,
            top: 470,
            width: 620,
            padding: "18px 22px",
            borderRadius: 18,
            background: "#fff",
            boxShadow: "0 24px 60px rgba(0,0,0,.45)",
            display: "grid",
            gridTemplateColumns: "1fr 40px 1fr",
            alignItems: "center",
            gap: 10,
            ...rise(swap, 20),
          }}
        >
          <div style={{ display: "grid", gap: 4, opacity: 1 - strike * 0.55 }}>
            <small style={{ color: "#6c6880", fontSize: 12 }}>Descuento</small>
            <b style={{ fontSize: 20, position: "relative" }}>
              Profesional −20 %
              <i style={{ position: "absolute", left: 0, top: "52%", height: 3, width: `${strike * 100}%`, background: BAD, borderRadius: 2 }} />
            </b>
            <small style={{ color: BAD, fontSize: 12, opacity: strike }}>regala margen</small>
          </div>
          <b style={{ fontSize: 24, textAlign: "center", color: VIOLET }}>→</b>
          <div style={{ display: "grid", gap: 4, opacity: inn(t, 15600, 500) }}>
            <small style={{ color: "#6c6880", fontSize: 12 }}>Menos alcance</small>
            <b style={{ fontSize: 20 }}>Esencial · 750 €</b>
            <small style={{ color: OK, fontSize: 12, fontWeight: 700 }}>✓ el margen se queda</small>
          </div>
        </div>
      )}
      <div className="axr-vs__turn" style={pop(inn(t, 18500, 500))}>
        Tu turno <span>6 min</span>
      </div>
    </div>
  );
}

// ── 12 · Las revisiones ───────────────────────────────────
function Revisiones({ t }: SceneProps) {
  const pro = T[1];
  const hours = track(t, [
    [4800, pro.hours],
    [7800, pro.hours * 1.15],
  ]);
  const cost = hours * BRIO.hourly;
  const m = track(t, [
    [9600, (pro.price - pro.cost) / pro.price],
    [12000, (pro.price - pro.hours * 1.15 * BRIO.hourly) / pro.price],
  ]);
  const under = m < 0.4;
  const choose = inn(t, 18600, 500);
  const opts = [
    { k: "A", title: "Súmalo al precio", body: "34,5 h × 35 € = 1.207,50 € de coste → precio mínimo 2.012,50 €.", at: 14000 },
    { k: "B", title: "Limita las rondas por escrito", body: "2 rondas incluidas. Una tercera: 4 h × 35 € = 140 €, aparte.", at: 15200 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 50, ...rise(inn(t, 0)) }}>
        Las revisiones se comen <em>el margen</em>
      </h2>
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 170,
          width: 520,
          padding: "26px 28px",
          borderRadius: 22,
          background: "#fff",
          boxShadow: "0 24px 60px rgba(0,0,0,.35)",
          display: "grid",
          gap: 14,
          ...rise(inn(t, 400, 600), 24),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <SheetGlyph size={26} />
          <b style={{ fontSize: 18 }}>Profesional · {eur(pro.price)}</b>
        </div>
        {[
          ["Horas", `${num(hours)} h`, t > 4800 && t < 8200],
          ["Coste", eur(cost, true), t > 4800 && t < 8200],
          ["Margen", pct(m), t > 9600 && t < 12400],
        ].map(([k, v, live]) => (
          <div
            key={k as string}
            style={{ display: "flex", justifyContent: "space-between", padding: "10px 14px", borderRadius: 10, background: live ? "#fff4dc" : "#f7f6fb", fontSize: 17, boxShadow: live ? "inset 0 0 0 2px #ffb547" : undefined }}
          >
            <span style={{ color: "#6c6880" }}>{k}</span>
            <b style={{ fontVariantNumeric: "tabular-nums", color: k === "Margen" ? (under ? BAD : SHEET_GREEN) : undefined }}>{v}</b>
          </div>
        ))}
        <div style={{ position: "relative", height: 26, marginTop: 6, borderRadius: 8, background: "#eceaf4", overflow: "visible" }}>
          <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(m / 0.6) * 100}%`, borderRadius: 8, background: under ? BAD : OK }} />
          <span style={{ position: "absolute", left: `${(0.4 / 0.6) * 100}%`, top: -8, bottom: -8, width: 2, background: "#161326" }} />
          <small style={{ position: "absolute", left: `${(0.4 / 0.6) * 100}%`, top: 30, transform: "translateX(-50%)", fontSize: 12, fontWeight: 700 }}>40 % mínimo</small>
        </div>
        <span style={{ marginTop: 14, fontSize: 13, color: "#6c6880", opacity: inn(t, 4800, 400) }}>+15 % de horas por cambios y vueltas atrás</span>
      </div>
      {opts.map((o, i) => {
        const p = inn(t, o.at, 600);
        const picked = i === 1 && choose > 0;
        return (
          <div
            key={o.k}
            style={{
              position: "absolute",
              left: 670,
              top: 170 + i * 180,
              width: 520,
              padding: "20px 24px",
              borderRadius: 20,
              background: "#fff",
              boxShadow: picked ? `0 0 0 3px ${OK}, 0 24px 60px rgba(0,0,0,.35)` : "0 24px 60px rgba(0,0,0,.35)",
              display: "grid",
              gridTemplateColumns: "48px 1fr",
              gap: 14,
              alignItems: "center",
              opacity: p * (i === 0 && choose > 0 ? 1 - choose * 0.4 : 1),
              transform: `translateX(${(1 - p) * 40}px)`,
            }}
          >
            <span style={{ display: "grid", placeItems: "center", width: 48, height: 48, borderRadius: 14, background: picked ? OK : "#eceaf4", color: picked ? "#fff" : VIOLET, fontWeight: 800, fontSize: 20 }}>
              {picked ? "✓" : o.k}
            </span>
            <span style={{ display: "grid", gap: 4 }}>
              <b style={{ fontSize: 19 }}>{o.title}</b>
              <span style={{ fontSize: 14, color: "#3d3a4d", lineHeight: 1.4 }}>{o.body}</span>
              {picked && <small style={{ color: OK, fontWeight: 700, fontSize: 12, opacity: choose }}>Lo que hace Brío</small>}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ── 13 · Errores habituales ───────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "Vender horas", fix: "Vende resultados" },
    { at: 8000, title: "Cinco niveles", fix: "Tres, con uno recomendado" },
    { at: 12500, title: "Copiar el precio", fix: "Parte de tu coste" },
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
            <span className="axr-vs__err-n">0{i + 1}</span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock">
              {i === 0 && (
                <p style={{ color: ok ? "#161326" : "#8a8597", fontSize: ok ? 19 : 34 }}>{ok ? "Web lista para vender · 1.900 €" : "35 € / hora"}</p>
              )}
              {i === 1 && (
                <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
                  {[0, 1, 2, 3, 4].map((k) => {
                    const keep = k >= 1 && k <= 3;
                    const mid = k === 2;
                    const s = keep ? 1 : 1 - fixed;
                    return (
                      <i
                        key={k}
                        style={{
                          display: "block",
                          width: 40 * s + (ok && keep ? 12 : 0),
                          height: (mid && ok ? 92 : 70) * (keep ? 1 : s),
                          borderRadius: 8,
                          background: mid && ok ? BRIO_C : "#cfcbe3",
                          opacity: keep ? 1 : 1 - fixed,
                        }}
                      />
                    );
                  })}
                </div>
              )}
              {i === 2 && (
                <div style={{ display: "grid", gap: 8, width: "100%", fontSize: 15 }}>
                  <span style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", borderRadius: 8, background: "#fff" }}>
                    <span>{ok ? "Tu coste" : "Lo que cobra otra persona"}</span>
                    <b>{ok ? "1.050 €" : "900 €"}</b>
                  </span>
                  <span style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", borderRadius: 8, background: "#fff" }}>
                    <span>{ok ? "Tu precio (40 %+)" : "Tu coste real"}</span>
                    <b style={{ color: ok ? SHEET_GREEN : BAD }}>{ok ? "1.900 €" : "1.050 €"}</b>
                  </span>
                </div>
              )}
            </div>
            <span className={`axr-vs__err-tag${ok ? " is-ok" : ""}`}>{ok ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
      <div className="axr-vs__turn" style={pop(inn(t, 17000, 500))}>
        Tu turno <span>3 min</span>
      </div>
    </div>
  );
}

// ── 14 · La oferta final ──────────────────────────────────
function OfertaFinal({ t }: SceneProps) {
  const ask = PROMPT_PAGINA.split("\n")[0];
  const sent = t > 3300;
  const inDoc = t > 9300;
  const menu = window_(t, 11000, 13100, 200);
  const msg = inn(t, 14200, 700);
  const lines = [
    "Estudio Brío · Tu marca lista para vender, en tres formas de trabajar",
    "Esencial 750 € · Profesional 1.900 € (recomendado) · Completo 3.400 €",
    "Cómo seguimos: 1 Eliges nivel · 2 Llamada de 30 min · 3 Empezamos en 7 días",
    "Condiciones: 2 rondas de revisión · ronda extra 140 € · 50 % / 50 % · válida 15 días",
    "¿Hablamos? Reserva tu llamada de 30 minutos.",
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      {!inDoc ? (
        <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url="chatgpt.com" style={rise(inn(t, 0, 500), 20)}>
          <ChatApp
            focus={!sent}
            input={
              !sent && t > 500 ? (
                <>
                  {typed(ask, t, 600, 32)}
                  <Caret t={t} />
                </>
              ) : (
                PH
              )
            }
          >
            <div style={{ ...userBubble, fontSize: 12, opacity: 0.55 }}>Ahora escribe las 3 objeciones más probables…</div>
            {sent && (
              <>
                <div style={{ ...userBubble, ...rise(inn(t, 3400, 400)) }}>{PROMPT_PAGINA.replace(/\n/g, " ")}</div>
                <div style={{ display: "flex", gap: 12, ...rise(inn(t, 4000, 400)) }}>
                  <ChatGlyph size={24} />
                  <div style={{ flex: 1, display: "grid", gap: 6, fontSize: 13.5, lineHeight: 1.45 }}>
                    {lines.map((l, i) => {
                      const a = 4200 + i * 900;
                      if (t < a) return null;
                      return (
                        <span key={i} style={{ fontWeight: i === 0 ? 700 : 400 }}>
                          {typed(l, t, a, 110)}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </ChatApp>
        </AppWindow>
      ) : (
        <AppWindow x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} url="docs.google.com/document" style={{ opacity: 1 - msg * 0.45 }}>
          <div style={{ position: "absolute", inset: 0, background: "#f0f4f9" }}>
            <div style={{ height: 48, display: "flex", alignItems: "center", gap: 14, padding: "0 16px", background: "#fff", fontSize: 13, color: "#444746" }}>
              <svg width="22" height="26" viewBox="0 0 22 26" aria-hidden>
                <path d="M2 1h12l6 6v17a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z" fill={SHEET_BLUE} />
                <path d="M5 12h12M5 16h12M5 20h8" stroke="#fff" strokeWidth="1.6" />
              </svg>
              <b style={{ color: "#202124", fontWeight: 500 }}>Oferta · Estudio Brío</b>
              <span style={{ fontWeight: menu > 0 ? 700 : 400, color: menu > 0 ? "#0b57d0" : undefined }}>Archivo</span>
              <span>Editar</span>
              <span>Ver</span>
              <span>Insertar</span>
              <span>Formato</span>
            </div>
            <div style={{ position: "absolute", left: 250, top: 62, width: 660, height: 520, borderRadius: 4, overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,.15)" }}>
              <div style={{ position: "absolute", left: 0, top: 0, width: 760, height: 600, transform: "scale(0.868)", transformOrigin: "0 0" }}>
                <OfferPage reveal={prog(t, 9800, 11000)} t={t} />
              </div>
            </div>
            {menu > 0 && (
              <div style={{ position: "absolute", left: 190, top: 44, width: 230, padding: "8px 0", borderRadius: 8, background: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,.2)", fontSize: 13, opacity: menu }}>
                {["Nuevo", "Abrir", "Hacer una copia", "Compartir", "Descargar  ›"].map((x) => (
                  <div key={x} style={{ padding: "7px 16px", background: x.startsWith("Descargar") && t > 11600 ? "#e8f0fe" : undefined }}>
                    {x}
                  </div>
                ))}
                {t > 11800 && (
                  <div style={{ position: "absolute", left: 230, top: 136, width: 220, padding: "8px 0", borderRadius: 8, background: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,.2)" }}>
                    {["Microsoft Word (.docx)", "Documento PDF (.pdf)", "Texto sin formato (.txt)"].map((x) => (
                      <div key={x} style={{ padding: "7px 16px", background: x.includes("PDF") && t > 12300 ? "#e8f0fe" : undefined }}>
                        {x}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </AppWindow>
      )}
      <Keys t={t} at={9500} label="⌘ V" x={640} y={610} />
      <Toast t={t} at={13200} until={15800} x={470} y={600} tone="ok">
        ✓ oferta-estudio-brio.pdf descargado
      </Toast>
      {msg > 0 && (
        <div
          style={{
            position: "absolute",
            left: 760,
            top: 120,
            width: 420,
            padding: "18px 20px",
            borderRadius: 22,
            background: "#fff",
            boxShadow: "0 30px 80px rgba(41,29,112,.3)",
            display: "grid",
            gap: 12,
            opacity: msg,
            transform: `translateY(${(1 - msg) * 30}px)`,
          }}
        >
          <small style={{ color: "#6c6880", fontSize: 12 }}>Mensaje a una persona de confianza</small>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 12, background: "#f4f3fb" }}>
            <span style={{ display: "grid", placeItems: "center", width: 36, height: 44, borderRadius: 6, background: BAD, color: "#fff", fontSize: 10, fontWeight: 800 }}>PDF</span>
            <span style={{ display: "grid" }}>
              <b style={{ fontSize: 14 }}>oferta-estudio-brio.pdf</b>
              <small style={{ color: "#6c6880" }}>1 página</small>
            </span>
          </div>
          <div style={{ justifySelf: "end", maxWidth: "85%", padding: "10px 14px", borderRadius: "16px 16px 4px 16px", background: VIOLET, color: "#fff", fontSize: 14 }}>
            {typed("Si fueras mi cliente, ¿cuál de los tres elegirías? ¿Algo no se entiende?", t, 15000, 40)}
          </div>
          {t > 17600 && (
            <div style={{ justifySelf: "start", maxWidth: "85%", padding: "10px 14px", borderRadius: "16px 16px 16px 4px", background: "#eceaf4", fontSize: 14, ...rise(inn(t, 17600, 400), 8) }}>
              {t < 18800 ? "escribiendo…" : typed("El Profesional. Y aclararía qué entra en «textos revisados».", t, 18800, 40)}
            </div>
          )}
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [9800, [700, 500]],
          [10800, [270, 110]],
          [11500, [300, 240]],
          [11900, [520, 260]],
          [12400, [540, 290]],
          [13500, [700, 520]],
        ]}
        clicks={[10900, 11600, 12500]}
        hidden={t < 9800 || t > 14000}
      />
      <div className="axr-vs__turn" style={pop(inn(t, 20000, 500))}>
        Tu turno <span>3 min</span>
      </div>
    </div>
  );
}

// ── 15 · Cierre ───────────────────────────────────────────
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
    { k: "Resultado", v: "Tres niveles con su margen y tu oferta en una página", icon: "offer" as const },
    { k: "Plantilla", v: "Hoja de costes y márgenes + los prompts de oferta y objeciones", icon: "sheet" as const },
    { k: "Checklist", v: "Coste por hora, margen, ancla, alcance, revisiones y envío", icon: "list" as const },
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
            <i style={{ opacity: inn(t, 5600 + i * 400, 400) }}>✓</i>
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
  herramientas: Herramientas,
  cuentas: Cuentas,
  numeros: Numeros,
  "hoja-costes": HojaCostes,
  "coste-hora": CosteHora,
  niveles: Niveles,
  margen: Margen,
  "chatgpt-oferta": ChatgptOferta,
  "chatgpt-objeciones": ChatgptObjeciones,
  revisiones: Revisiones,
  errores: Errores,
  "oferta-final": OfertaFinal,
  cierre: Cierre,
};
