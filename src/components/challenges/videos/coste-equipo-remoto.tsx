"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Camera, Caret, Cursor, ease, inn, pop, prog, rise, track, typed, typingDone } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";

// ══════════════════════════════════════════════════════════
//  Challenge 16 · Cuánto cuesta realmente contratar un equipo remoto (PRO)
//  Las 21 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/coste-equipo-remoto.ts: los instantes de aquí van
//  atados a esos subtítulos.
//
//  Todas las herramientas se dibujan con trazo propio y genérico: ni
//  logotipos ni capturas. Las cifras son las del modelo descargable
//  (scripts/challenges/coste-equipo-remoto/build.py), ilustrativas, y así se
//  rotulan en pantalla. De Deel sólo sale la calculadora pública: nunca
//  precios ni cuotas.
// ══════════════════════════════════════════════════════════

const AMBER = "#d97706";
const INK = "#161326";
const GREEN = "#188038";
const BLUE = "#1a73e8";
const CALC = "#3b4bd8";
const RED = "#b3261e";
const MUTED = "#6c6880";
const WISE = "#2f7a4f";

/** 48000 → «48.000». */
function n0(n: number): string {
  const s = String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return n < 0 ? `−${s}` : s;
}
/** 390.4 → «390,40». */
function n2(n: number): string {
  const [i, d] = Math.abs(n).toFixed(2).split(".");
  return `${n < 0 ? "−" : ""}${i.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${d}`;
}
/** 0.1948 → «19,48 %». */
function pc(x: number, d = 2): string {
  return `${(x * 100).toFixed(d).replace(".", ",")} %`;
}
function count(t: number, a: number, b: number, from: number, to: number): number {
  return from + (to - from) * ease.out(prog(t, a, b));
}

const card: CSSProperties = { position: "absolute", borderRadius: 20, background: "#fff", boxShadow: "0 24px 70px rgba(41,29,112,.16)" };
const kicker: CSSProperties = { color: AMBER, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 12 };

// ── Iconos propios (no son logotipos) ─────────────────────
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

function CalcGlyph({ size = 40, color = CALC }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="4" y="4" width="32" height="32" rx="9" fill="#fff" stroke={color} strokeWidth="2" />
      <circle cx="20" cy="17" r="7.5" fill="none" stroke={color} strokeWidth="2" />
      <path d="M12.5 17h15M20 9.5c-3 3-3 12 0 15M20 9.5c3 3 3 12 0 15" stroke={color} strokeWidth="1.5" fill="none" />
      <path d="M12 30h16" stroke={AMBER} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function WalletGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="5" y="10" width="30" height="22" rx="5" fill="#e6f4ea" stroke={WISE} strokeWidth="2" />
      <path d="M13 21h9m-3-3 3 3-3 3M27 17h-9" stroke={WISE} strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function FileGlyph({ ext, size = 40 }: { ext: string; size?: number }) {
  const col = ext === "XLSX" ? "#23a566" : ext === "PDF" ? "#d93025" : ext === "DOCX" ? "#2b6cd8" : ext === "CSV" ? "#0f9d8a" : "#6c6880";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <path d="M9 3h16l8 8v24a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#fff" stroke={col} strokeWidth="2" />
      <path d="M25 3v8h8" fill="none" stroke={col} strokeWidth="2" />
      <rect x="5" y="20" width="26" height="11" rx="3" fill={col} />
      <text x="18" y="28.5" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#fff">
        {ext}
      </text>
    </svg>
  );
}

function ChatGlyph({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 34 34" aria-hidden>
      <path d="M5 8a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4H14l-6 6v-6H9a4 4 0 0 1-4-4z" fill="#efeaff" stroke="#6b4fe0" strokeWidth="2" />
      <path d="M11 12h12M11 16h8" stroke="#6b4fe0" strokeWidth="2" strokeLinecap="round" />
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

function Illustrative({ x, y, t, at, dark, text }: { x: number; y: number; t: number; at: number; dark?: boolean; text?: string }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        padding: "6px 12px",
        borderRadius: 999,
        background: dark ? "rgba(255,181,71,.16)" : "#fff4dc",
        color: dark ? "#ffcf7a" : "#8a5300",
        border: `1px solid ${dark ? "rgba(255,181,71,.4)" : "#f5d49a"}`,
        fontSize: 13,
        fontWeight: 700,
        letterSpacing: "0.02em",
        zIndex: 12,
        whiteSpace: "nowrap",
        ...pop(inn(t, at, 500)),
      }}
    >
      {text ?? "Caso inventado · cifras ilustrativas"}
    </div>
  );
}

// ── Hoja de cálculo genérica ──────────────────────────────
const G = { bar: 40, tb: 46, fx: 32, ch: 24, rn: 40, tabs: 30 } as const;
const LETTERS = "ABCDEFGHIJKLMNOPQ";
const TABS = ["Instrucciones", "Supuestos", "Equipo", "Escenarios", "Flujo de caja", "Dashboard"];

type SRow = {
  cells: ReactNode[];
  o?: number;
  total?: boolean;
  hl?: boolean;
  head?: boolean;
  /** Columnas de entrada (celdas amarillas). */
  inputs?: number[];
  /** Columnas en rojo (alerta). */
  red?: number[];
};

function cellBox(widths: number[], r: number, c: number, rh: number) {
  const x = G.rn + widths.slice(0, c).reduce((a, b) => a + b, 0);
  return { x, y: G.ch + r * rh, w: widths[c], h: rh };
}

/** Centro de una celda en coordenadas del escenario, para una hoja dentro de una AppWindow en (wx, wy). */
function cellCenter(wx: number, wy: number, widths: number[], r: number, c: number, rh = 34): [number, number] {
  const b = cellBox(widths, r, c, rh);
  return [wx + b.x + b.w / 2, wy + G.bar + G.tb + G.fx + b.y + b.h / 2];
}

function Sheet({
  title,
  widths,
  rows,
  startRow = 1,
  sel,
  fxRef,
  fx,
  marks = [],
  num = [],
  tab,
  rh = 34,
}: {
  title: ReactNode;
  widths: number[];
  rows: SRow[];
  startRow?: number;
  sel?: [number, number];
  fxRef?: string;
  fx?: ReactNode;
  marks?: { r: number; c: number; color: string }[];
  num?: number[];
  tab?: string;
  rh?: number;
}) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", fontSize: 12.5 }}>
      <div style={{ height: G.tb, display: "flex", alignItems: "center", gap: 12, padding: "0 14px", borderBottom: "1px solid #e2e3e3" }}>
        <SheetsGlyph size={26} />
        <div style={{ display: "grid" }}>
          <b style={{ fontSize: 15, fontWeight: 500 }}>{title}</b>
          <span style={{ fontSize: 11, color: "#5f6368" }}>Archivo · Editar · Ver · Insertar · Formato · Datos · Herramientas</span>
        </div>
        <span style={{ marginLeft: "auto", padding: "7px 16px", borderRadius: 999, background: "#c2e7ff", fontSize: 12, fontWeight: 600 }}>Compartir</span>
      </div>
      <div style={{ height: G.fx, display: "flex", alignItems: "center", gap: 10, padding: "0 10px", borderBottom: "1px solid #e2e3e3", overflow: "hidden", whiteSpace: "nowrap" }}>
        <span style={{ width: 52, flex: "none", padding: "3px 6px", border: "1px solid #dadce0", borderRadius: 4, fontSize: 12 }}>{fxRef ?? ""}</span>
        <i style={{ color: "#80868b", fontSize: 13 }}>fx</i>
        <span style={{ fontFamily: "var(--axr-code, monospace)", fontSize: 13 }}>{fx}</span>
      </div>
      <div style={{ position: "relative" }}>
        <div style={{ display: "flex", height: G.ch, background: "#f8f9fa", borderBottom: "1px solid #e2e3e3", color: "#5f6368", fontSize: 11 }}>
          <div style={{ width: G.rn, flex: "none", borderRight: "1px solid #e2e3e3" }} />
          {widths.map((w, c) => (
            <div key={c} style={{ width: w, flex: "none", textAlign: "center", lineHeight: `${G.ch}px`, borderRight: "1px solid #e2e3e3", background: sel?.[1] === c ? "#d3e3fd" : undefined }}>
              {LETTERS[c]}
            </div>
          ))}
        </div>
        {rows.map((row, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              height: rh,
              borderBottom: "1px solid #e2e3e3",
              opacity: row.o ?? 1,
              fontWeight: row.total || row.head ? 700 : 400,
              background: row.head ? INK : row.hl ? "#fff4dc" : row.total ? "#e8f5ec" : "#fff",
              color: row.head ? "#fff" : undefined,
            }}
          >
            <div style={{ width: G.rn, flex: "none", textAlign: "center", lineHeight: `${rh}px`, color: "#5f6368", fontSize: 11, background: sel?.[0] === i ? "#d3e3fd" : "#f8f9fa", borderRight: "1px solid #e2e3e3", fontWeight: 400 }}>
              {startRow + i}
            </div>
            {widths.map((w, c) => (
              <div
                key={c}
                style={{
                  width: w,
                  flex: "none",
                  padding: "0 7px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: num.includes(c) && !row.head ? "flex-end" : "flex-start",
                  borderRight: `1px solid ${row.head ? "#2e2a44" : "#e2e3e3"}`,
                  overflow: "hidden",
                  whiteSpace: row.head ? "normal" : "nowrap",
                  lineHeight: 1.1,
                  fontSize: row.head ? 11 : undefined,
                  fontVariantNumeric: "tabular-nums",
                  background: row.inputs?.includes(c) ? "#fff2cc" : undefined,
                  color: row.red?.includes(c) ? RED : undefined,
                }}
              >
                {row.cells[c] ?? ""}
              </div>
            ))}
          </div>
        ))}
        {marks.map((m, i) => {
          const b = cellBox(widths, m.r, m.c, rh);
          return <div key={i} style={{ position: "absolute", left: b.x, top: b.y, width: b.w, height: b.h, border: `2px dashed ${m.color}`, background: `${m.color}14`, pointerEvents: "none" }} />;
        })}
        {sel &&
          (() => {
            const b = cellBox(widths, sel[0], sel[1], rh);
            return (
              <div style={{ position: "absolute", left: b.x - 1, top: b.y - 1, width: b.w + 2, height: b.h + 2, border: `2px solid ${BLUE}`, pointerEvents: "none" }}>
                <i style={{ position: "absolute", right: -4, bottom: -4, width: 7, height: 7, background: BLUE, border: "1px solid #fff" }} />
              </div>
            );
          })()}
      </div>
      {tab && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: G.tabs, display: "flex", alignItems: "stretch", gap: 2, padding: "0 10px", background: "#f8f9fa", borderTop: "1px solid #e2e3e3", fontSize: 12, overflow: "hidden" }}>
          <span style={{ display: "grid", placeItems: "center", width: 28, color: "#5f6368", fontSize: 16 }}>+</span>
          {TABS.map((k) => (
            <span
              key={k}
              style={{
                display: "grid",
                placeItems: "center",
                padding: "0 12px",
                whiteSpace: "nowrap",
                background: k === tab ? "#fff" : undefined,
                color: k === tab ? "#0b57d0" : "#444746",
                fontWeight: k === tab ? 700 : 500,
                borderBottom: k === tab ? "3px solid #0b57d0" : "3px solid transparent",
              }}
            >
              {k}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Datos del caso (los del .xlsx; ilustrativos) ──────────
const TITLE = "calculadora-coste-equipo-remoto · Brisa Labs";
const EQ_HEAD = ["Rol", "País", "Modalidad", "Salario €", "Cargas %", "Coste empleador", "Operativos", "Contratación", "Divisa", "Cuota prov.", "Total año 1"];
const EQ_W = [150, 82, 92, 88, 72, 108, 92, 96, 70, 90, 104];
const EQ_NUM = [3, 4, 5, 6, 7, 8, 9, 10];
const EQ_ROWS: string[][] = [
  ["Backend sénior", "Polonia", "EOR", "48.000", "19,48 %", "57.395", "3.440", "3.500", "0", "0", "64.335"],
  ["Diseño de producto", "Portugal", "EOR", "34.000", "23,75 %", "44.625", "3.380", "2.500", "0", "0", "50.505"],
  ["Soporte al cliente", "Colombia", "Contractor", "20.640", "0,00 %", "20.640", "3.070", "1.200", "93", "0", "25.003"],
];
const EQ_IN = [0, 1, 2, 9];
function eqRows(extra?: (i: number) => Partial<SRow>): SRow[] {
  return [{ cells: EQ_HEAD, head: true }, ...EQ_ROWS.map((cells, i) => ({ cells, inputs: EQ_IN, ...(extra?.(i) ?? {}) }))];
}

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Cuánto cuesta realmente contratar un equipo remoto".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#ce-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="ce-ring" x1="0" x2="1">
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
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE PRO · Remote
        </span>
        <h1 style={{ fontSize: 56 }}>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 140, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills">
          {["Salario", "Cargas", "Operativos", "Divisa", "Proveedor"].map((p, i) => (
            <span key={p} style={pop(inn(t, 3600 + i * 300, 500))}>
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
  const rows = eqRows((i) => ({ o: inn(t, 700 + i * 350, 400), hl: t > 5500 && t < 11000 && i === 0 }));
  const tot = (label: string, v: string, at: number, red?: boolean): SRow => ({
    cells: [label, "", "", "", "", "", "", "", "", "", v],
    total: true,
    o: inn(t, at, 400),
    red: red ? [10] : undefined,
  });
  rows.push({ cells: [], o: 0.6 });
  rows.push(tot("Total equipo", "139.843", 11500));
  rows.push(tot("Contingencia 5 %", "6.992", 12300));
  rows.push(tot("Total con contingencia", "146.835", 13100));
  rows.push(tot("% del presupuesto", "104,9 %", 14000, true));
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [5200, [640, 360, 1]],
          [6200, [560, 250, 1.35]],
          [10800, [560, 250, 1.35]],
          [11800, [900, 430, 1.35]],
          [16800, [900, 430, 1.35]],
          [17600, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={40} w={1160} h={520} url="docs.google.com/spreadsheets · Equipo" style={rise(inn(t, 0, 700), 40)}>
          <Sheet
            title={TITLE}
            widths={EQ_W}
            rows={rows}
            startRow={4}
            num={EQ_NUM}
            tab="Equipo"
            fxRef={t > 14000 ? "N12" : t > 11500 ? "N9" : "N5"}
            fx={t > 14000 ? "=N11/Supuestos!$B$4" : t > 11500 ? "=SUMA(N5:N7)" : "=H5+J5+K5+L5+M5"}
            sel={t > 14000 ? [8, 10] : t > 11500 ? [5, 10] : [1, 10]}
          />
        </AppWindow>
      </Camera>
      {[
        { k: "Total año 1", v: "146.835 €", at: 15000 },
        { k: "Al mes (media)", v: "12.236 €", at: 15600 },
        { k: "Presupuesto", v: "104,9 %", at: 16200, red: true },
      ].map((b, i) => (
        <div key={b.k} className="axr-vs__badge" style={{ left: 200 + i * 300, top: 586, width: 260, ...pop(inn(t, b.at, 520)) }}>
          <SheetsGlyph size={30} />
          <span>
            <b>{b.k}</b>
            <small style={{ color: b.red ? RED : undefined, fontWeight: b.red ? 800 : undefined }}>{b.v}</small>
          </span>
        </div>
      ))}
      <Illustrative x={330} y={6} t={t} at={17500} dark text="Caso inventado · cifras ilustrativas · las tuyas, de la calculadora y de un profesional" />
    </div>
  );
}

// ── 03 · Comparativa de herramientas ──────────────────────
function Comparativa({ t }: SceneProps) {
  const tools = [
    { name: "Deel", sub: "Calculadora de costes de empleo", color: CALC, gives: "Desglose por concepto y al mes · pagos únicos aparte · neto estimado", reg: "Pública; puede pedir email", pick: true },
    { name: "Remote", sub: "Calculadora de costes", color: "#0f9d8a", gives: "Coste total por país; desglose ampliado con cuenta", reg: "Gratis; cuenta para ampliar", pick: false },
    { name: "Oyster", sub: "Coste de contratación por país", color: "#9334e6", gives: "Fichas por país con impuestos y contribuciones", reg: "Pública", pick: false },
  ];
  const chosen = t > 10500;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 34, fontSize: 38, ...rise(inn(t, 0)) }}>
        3 calculadoras gratuitas · <em>elegimos una</em>
      </h2>
      {tools.map((x, i) => {
        const glow = x.pick && chosen ? inn(t, 10500, 600) : 0;
        const dim = chosen && !x.pick ? 0.55 : 1;
        const p = inn(t, 1200 + i * 1500, 600);
        return (
          <div
            key={x.name}
            style={{
              ...card,
              left: 70 + i * 390,
              top: 120,
              width: 360,
              padding: "22px 24px",
              display: "grid",
              gap: 12,
              boxShadow: glow ? `0 0 0 ${4 * glow}px #ffb547, 0 24px 60px rgba(0,0,0,.35)` : "0 24px 60px rgba(0,0,0,.35)",
              ...pop(p),
              opacity: Math.min(1, p * 1.6) * dim,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <CalcGlyph size={40} color={x.color} />
              <span style={{ display: "grid" }}>
                <b style={{ fontSize: 22 }}>{x.name}</b>
                <small style={{ color: MUTED }}>{x.sub}</small>
              </span>
              {x.pick && <span style={{ marginLeft: "auto", padding: "4px 10px", borderRadius: 999, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 12, opacity: glow }}>La usamos</span>}
            </div>
            <div style={{ display: "grid", gap: 4 }}>
              <small style={kicker}>Qué te da</small>
              <span style={{ fontSize: 15, lineHeight: 1.35 }}>{x.gives}</span>
            </div>
            <div style={{ display: "grid", gap: 4 }}>
              <small style={kicker}>Acceso</small>
              <span style={{ fontSize: 15 }}>{x.reg}</span>
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 70, top: 400, width: 750, padding: "16px 20px", borderRadius: 16, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.16)", color: "#fff", ...rise(inn(t, 17500, 600)) }}>
        <small style={{ color: "#ffcf7a", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 12 }}>Por qué gana para este caso</small>
        <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" }}>
          {["Cada cotización, al mes", "Pagos únicos separados", "Neto para comparar ofertas", "Sirve para preguntar al proveedor"].map((s, i) => (
            <span key={s} style={{ padding: "7px 12px", borderRadius: 999, background: "rgba(255,181,71,.16)", color: "#ffe2a8", fontWeight: 700, fontSize: 14, ...pop(inn(t, 18000 + i * 500, 400)) }}>
              ✓ {s}
            </span>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 850, top: 400, width: 360, display: "grid", gap: 10 }}>
        {[
          { icon: <SheetsGlyph size={30} />, k: "Google Sheets", v: "el modelo y los escenarios", at: 23000 },
          { icon: <WalletGlyph size={30} />, k: "Wise Business", v: "pagar en otra divisa", at: 24600 },
        ].map((s) => (
          <div key={s.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 14, background: "#fff", color: INK, ...rise(inn(t, s.at, 500), 14) }}>
            {s.icon}
            <span style={{ display: "grid" }}>
              <b>{s.k}</b>
              <small style={{ color: MUTED }}>{s.v}</small>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 04 · Enlaces y cuentas ────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { icon: <CalcGlyph size={32} />, title: "Calculadora de costes de empleo", url: "deel.com/es/employee-cost-calculator", detail: "Pública · puede pedirte un email para el desglose", at: 3500 },
    { icon: <SheetsGlyph size={32} />, title: "Google Drive → Nuevo → Subir archivo", url: "drive.google.com", detail: "Abre el .xlsx con Hojas de cálculo de Google", at: 10000 },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 34 34" aria-hidden>
          <rect x="5" y="4" width="24" height="26" rx="4" fill="#fff4dc" stroke={AMBER} strokeWidth="2" />
          <path d="M10 12h14M10 17h14M10 22h9" stroke={AMBER} strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
      title: "Bases y tipos de cotización (España)",
      url: "seg-social.es › Cotización › Bases y tipos",
      detail: "Referencia oficial para comparar",
      at: 15000,
    },
    { icon: <WalletGlyph size={32} />, title: "Wise Business · alta de empresa", url: "wise.com/register?isBusiness=true", detail: "Ten a mano el CIF y los datos de la sociedad", at: 20500 },
  ];
  const active = items.reduce((k, it, i) => (t >= it.at ? i : k), -1);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...card, left: 60, top: 40, width: 760, padding: "22px 26px", ...rise(inn(t, 0, 600), 30) }}>
        <span className="axr-vs__card-kicker">Preparación · enlaces y cuentas</span>
        <h3 style={{ margin: "6px 0 14px", fontSize: 28, letterSpacing: "-0.02em" }}>Abre estas cuatro pestañas</h3>
        <div style={{ display: "grid", gap: 10 }}>
          {items.map((it, i) => {
            const done = t > it.at + 1500;
            const on = i === active;
            return (
              <div key={it.title} style={{ display: "grid", gridTemplateColumns: "28px 40px 1fr", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 14, border: `1.5px solid ${on ? AMBER : "#ebe9f4"}`, background: on ? "#fffaf0" : "#fff", ...rise(inn(t, 400 + i * 250), 10) }}>
                <span style={{ display: "grid", placeItems: "center", width: 24, height: 24, borderRadius: 7, background: done ? "#0f9d8a" : "#eceaf6", color: done ? "#fff" : MUTED, fontWeight: 800, fontSize: 13 }}>{done ? "✓" : i + 1}</span>
                {it.icon}
                <span style={{ display: "grid", gap: 2 }}>
                  <b style={{ fontSize: 16 }}>{it.title}</b>
                  <code style={{ fontSize: 13, color: BLUE }}>{it.url}</code>
                  <small style={{ color: MUTED }}>{it.detail}</small>
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 850, top: 40, width: 380, height: 470, borderRadius: 18, background: "#fff", boxShadow: "0 24px 70px rgba(41,29,112,.16)", overflow: "hidden", ...rise(inn(t, 2000, 600), 20) }}>
        <div style={{ display: "flex", gap: 4, padding: "10px 10px 0", background: "#eceaf6" }}>
          {["Calculadora", "Drive", "Seg. Social", "Wise"].map((k, i) => (
            <span key={k} style={{ flex: 1, padding: "8px 8px", borderRadius: "10px 10px 0 0", fontSize: 12, fontWeight: 700, background: i === active ? "#fff" : "transparent", color: i <= active ? INK : "#9a98ad", opacity: t > items[i].at ? 1 : 0.4 }}>
              {k}
            </span>
          ))}
        </div>
        <div style={{ padding: 22, display: "grid", gap: 12 }}>
          {active < 0 && <span style={{ color: MUTED }}>Una pestaña por herramienta…</span>}
          {active === 0 && (
            <>
              <b style={{ fontSize: 20 }}>Calculadora de costes de empleo</b>
              {["País", "Moneda", "Salario bruto", "Periodo: anual / mensual"].map((f) => (
                <span key={f} style={{ padding: "10px 12px", borderRadius: 10, border: "1.5px solid #d6d6e0", color: MUTED, fontSize: 14 }}>
                  {f}
                </span>
              ))}
            </>
          )}
          {active === 1 && (
            <>
              <span style={{ justifySelf: "start", padding: "10px 18px", borderRadius: 14, background: "#c2e7ff", fontWeight: 700 }}>+ Nuevo</span>
              {["Carpeta nueva", "Subir archivo", "Subir carpeta", "Hojas de cálculo de Google"].map((m, i) => (
                <span key={m} style={{ padding: "9px 12px", borderRadius: 8, background: i === 1 ? "#e8f0fe" : undefined, fontWeight: i === 1 ? 700 : 400 }}>
                  {m}
                </span>
              ))}
            </>
          )}
          {active === 2 && (
            <>
              <b style={{ fontSize: 18 }}>Bases y tipos de cotización</b>
              {[
                ["Contingencias comunes", "23,60 %"],
                ["Desempleo (indefinido)", "5,50 %"],
                ["FOGASA", "0,20 %"],
                ["Formación profesional", "0,60 %"],
                ["MEI (empresa)", "0,75 %"],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px dashed #e4e2ef", padding: "6px 0", fontSize: 14 }}>
                  <span>{k}</span>
                  <b>{v}</b>
                </div>
              ))}
              <small style={{ color: "#8a5300" }}>Tipos de empresa de ejemplo · compruébalos en la web oficial</small>
            </>
          )}
          {active === 3 && (
            <>
              <b style={{ fontSize: 18 }}>Crear cuenta · Empresa</b>
              {["Email de trabajo", "País de la empresa: España", "Tipo: sociedad limitada", "CIF"].map((f) => (
                <span key={f} style={{ padding: "10px 12px", borderRadius: 10, border: "1.5px solid #d6d6e0", fontSize: 14 }}>
                  {f}
                </span>
              ))}
            </>
          )}
        </div>
      </div>
      <Cursor
        t={t}
        path={[
          [1500, [1000, 640]],
          [3300, [300, 190]],
          [9600, [300, 190]],
          [10000, [300, 272]],
          [14600, [300, 272]],
          [15000, [300, 354]],
          [20100, [300, 354]],
          [20500, [300, 436]],
          [23500, [600, 600]],
        ]}
        clicks={[3500, 10100, 15100, 20600]}
      />
    </div>
  );
}

// ── 05 · Los descargables ─────────────────────────────────
function Descargas({ t }: SceneProps) {
  const files = [
    { ext: "XLSX", name: "calculadora-coste-equipo-remoto.xlsx", v: "El modelo · 6 pestañas" },
    { ext: "CSV", name: "roles-brisa-labs.csv", v: "Roles del ejemplo" },
    { ext: "PDF", name: "matriz-contractor-o-empleo.pdf", v: "7 preguntas puntuadas" },
    { ext: "DOCX", name: "solicitud-presupuesto-eor.docx", v: "Correo + 14 preguntas" },
    { ext: "MD", name: "prompt-auditoria-presupuesto.md", v: "Prompt de revisión" },
  ];
  const legend = inn(t, 10500, 500);
  const menu = inn(t, 15500, 400);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...card, left: 50, top: 50, width: 470, padding: "20px 22px", ...rise(inn(t, 0, 600), 24) }}>
        <span className="axr-vs__card-kicker">Descargas del challenge</span>
        <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
          {files.map((f, i) => (
            <div key={f.name} style={{ display: "grid", gridTemplateColumns: "40px 1fr", alignItems: "center", gap: 12, padding: "8px 10px", borderRadius: 12, background: i === 0 && t > 3500 ? "#e8f5ec" : "#f8f7fc", ...rise(inn(t, 600 + i * 450, 400), 10) }}>
              <FileGlyph ext={f.ext} size={36} />
              <span style={{ display: "grid" }}>
                <b style={{ fontSize: 14 }}>{f.name}</b>
                <small style={{ color: MUTED }}>{f.v}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
      <AppWindow x={560} y={50} w={670} h={420} url="docs.google.com/spreadsheets · Supuestos" style={rise(inn(t, 3500, 600), 30)}>
        <Sheet
          title={TITLE}
          widths={[250, 130, 220]}
          startRow={3}
          tab="Supuestos"
          rows={[
            { cells: ["Empresa", "Brisa Labs (ejemplo)", ""], inputs: [1] },
            { cells: ["Presupuesto máximo año 1 (€)", "140.000 €", ""], inputs: [1] },
            { cells: ["Tipo de cambio USD → EUR", "0,8600", ""], inputs: [1] },
            { cells: ["Coste de conversión de divisa", "0,45 %", ""], inputs: [1] },
            { cells: ["Contingencia", "5,00 %", ""], inputs: [1] },
            { cells: ["Portátil por persona (€)", "1.800 €", ""], inputs: [1] },
            { cells: ["Años de amortización", "3", ""], inputs: [1] },
          ]}
          num={[1]}
          sel={t > 10500 ? [1, 1] : undefined}
          fxRef="B4"
          fx="140000"
        />
      </AppWindow>
      <div style={{ position: "absolute", left: 600, top: 486, display: "flex", gap: 14, ...rise(legend, 12) }}>
        <span style={{ padding: "8px 14px", borderRadius: 10, background: "#fff2cc", border: "1px solid #f0d58a", fontWeight: 700 }}>Amarillo = lo cambias tú</span>
        <span style={{ padding: "8px 14px", borderRadius: 10, background: "#fff", border: "1px solid #dadce0", fontWeight: 700 }}>Blanco = fórmula, no la toques</span>
      </div>
      {menu > 0 && (
        <div style={{ ...card, left: 140, top: 400, width: 300, padding: 10, zIndex: 20, ...pop(menu) }}>
          <small style={{ color: MUTED, padding: "4px 8px", display: "block" }}>Abrir con</small>
          {["Hojas de cálculo de Google", "Vista previa", "Conectar más aplicaciones"].map((m, i) => (
            <div key={m} style={{ padding: "9px 10px", borderRadius: 8, background: i === 0 ? "#e8f0fe" : undefined, fontWeight: i === 0 ? 700 : 400, display: "flex", gap: 8, alignItems: "center" }}>
              {i === 0 && <SheetsGlyph size={18} />}
              {m}
            </div>
          ))}
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [15200, [480, 560]],
          [16200, [260, 456]],
          [19000, [260, 456]],
        ]}
        clicks={[16400]}
        hidden={t < 15200}
      />
    </div>
  );
}

// ── 06 · Los roles ────────────────────────────────────────
function Roles({ t }: SceneProps) {
  const W = [150, 86, 96, 70, 112, 104, 108];
  const head = ["Rol", "País", "Modalidad", "Moneda", "Salario anual", "Licencias €/mes", "Contratación €"];
  const data = [
    ["Backend sénior", "Polonia", "EOR", "EUR", "48.000", "85", "3.500"],
    ["Diseño de producto", "Portugal", "EOR", "EUR", "34.000", "110", "2.500"],
    ["Soporte al cliente", "Colombia", "Contractor", "USD", "24.000", "60", "1.200"],
  ];
  const rowAt = [5500, 8500, 11000];
  const rows: SRow[] = [
    { cells: head, head: true },
    ...data.map((r, i) => ({
      cells: r.map((v, c) => {
        if (t < rowAt[i] + c * 220) return "";
        if (c === 1 && i === 0 && t < 8200)
          return (
            <span key="d" style={{ display: "flex", gap: 6, alignItems: "center" }}>
              {t > 7300 ? "Polonia" : ""} <i style={{ fontStyle: "normal", color: "#5f6368" }}>▾</i>
            </span>
          );
        return v;
      }),
      inputs: [0, 1, 2, 3, 4, 5, 6],
    })),
  ];
  const WX = 50;
  const WY = 40;
  const dd = t > 6400 && t < 7600;
  const [ddx, ddy] = cellCenter(WX, WY, W, 1, 1);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={WX} y={WY} w={820} h={330} url="docs.google.com/spreadsheets · Equipo" style={rise(inn(t, 0, 600), 30)}>
        <Sheet title={TITLE} widths={W} rows={rows} startRow={4} num={[4, 5, 6]} tab="Equipo" sel={t > 11000 ? [3, 4] : t > 8500 ? [2, 4] : [1, 1]} fxRef={t > 11000 ? "E7" : t > 8500 ? "E6" : "B5"} fx={t > 11000 ? "24000" : t > 8500 ? "34000" : "Polonia"} />
      </AppWindow>
      {dd && (
        <div style={{ ...card, left: ddx - 43, top: ddy + 16, width: 150, padding: 6, zIndex: 20, fontSize: 13, ...pop(inn(t, 6400, 250)) }}>
          {["España", "Polonia", "Portugal", "Rumanía", "Colombia"].map((c) => (
            <div key={c} style={{ padding: "6px 8px", borderRadius: 6, background: c === "Polonia" && t > 7000 ? "#e8f0fe" : undefined, fontWeight: c === "Polonia" ? 700 : 400 }}>
              {c}
            </div>
          ))}
        </div>
      )}
      <div style={{ ...card, left: 900, top: 40, width: 330, padding: "20px 22px", ...rise(inn(t, 600, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Brisa Labs · Valencia</span>
        <p style={{ margin: "8px 0 12px", fontSize: 15, lineHeight: 1.4 }}>Software de reservas para clínicas veterinarias. Primeras contrataciones fuera de España.</p>
        {[
          ["Backend", "Polonia · EOR"],
          ["Diseño", "Portugal · EOR"],
          ["Soporte", "Colombia · contractor"],
        ].map(([k, v], i) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderTop: "1px dashed #e4e2ef", ...rise(inn(t, 5500 + i * 1000, 400), 8) }}>
            <b>{k}</b>
            <span style={{ color: MUTED }}>{v}</span>
          </div>
        ))}
      </div>
      <div style={{ ...card, left: 50, top: 400, width: 820, padding: "16px 20px", display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", ...rise(inn(t, 12000, 600), 16) }}>
        <small style={{ ...kicker, color: CALC }}>Por cada rol</small>
        {["País", "Modalidad", "Moneda", "Salario anual", "Licencias", "Selección"].map((k, i) => (
          <span key={k} style={{ padding: "6px 12px", borderRadius: 999, background: "#eef0ff", color: CALC, fontWeight: 700, fontSize: 14, ...pop(inn(t, 12300 + i * 400, 400)) }}>
            {k}
          </span>
        ))}
      </div>
      <div style={{ ...card, left: 900, top: 340, width: 330, padding: "18px 22px", display: "grid", gap: 4, ...pop(inn(t, 18000, 600)) }}>
        <small style={{ color: MUTED }}>Supuestos!B4 · presupuesto año 1</small>
        <b style={{ fontSize: 36, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>{n0(count(t, 18000, 19500, 0, 140000))} €</b>
      </div>
      <Cursor
        t={t}
        path={[
          [5000, [600, 560]],
          [6300, [ddx + 30, ddy]],
          [7000, [ddx + 10, ddy + 62]],
          [8600, [ddx + 10, ddy + 62]],
          [9500, [500, 560]],
        ]}
        clicks={[6400, 7100]}
        hidden={t > 9800}
      />
      <Illustrative x={50} y={510} t={t} at={1500} />
      <Turn t={t} at={21500} min={4} />
    </div>
  );
}

// ── 07 · Supuestos ────────────────────────────────────────
function Supuestos({ t }: SceneProps) {
  const W = [270, 110, 130, 120, 110, 300];
  const r = (cells: string[], at: number, inputs: number[] = [1]): SRow => ({ cells, inputs, o: inn(t, at, 400) });
  const rows: SRow[] = [
    r(["Presupuesto máximo año 1 (€)", "140.000 €"], 4500),
    r(["Tipo de cambio USD → EUR", "0,8600"], 5500),
    r(["Coste de conversión de divisa", "0,45 %"], 6500),
    r(["Contingencia", "5,00 %"], 7500),
    r(["Portátil por persona (€)", "1.800 €"], 10000),
    r(["Años de amortización", "3"], 10700),
    r(["Formación por persona y año", "500 €"], 11400),
    r(["Viaje de equipo por persona y año", "900 €"], 12100),
    r(["Fecha de consulta de la calculadora", "2 dic. 2026"], 12800),
    { cells: [] },
    { cells: ["Tabla de países (la leen Equipo y Escenarios)"], o: inn(t, 15500, 400), total: true },
    { cells: ["País", "Cargas empleador", "Obligatorios €/año", "Teletrabajo €/mes", "Envío equipo €", "Fuente y fecha"], head: true, o: inn(t, 15500, 400) },
    r(["España", "32,15 %", "0", "30", "0", "seg-social.es · 2 dic. 2026"], 16000, [1, 2, 3, 4, 5]),
    r(["Polonia", "", "", "30", "60", ""], 16500, [1, 2, 3, 4, 5]),
    r(["Portugal", "", "", "0", "60", ""], 17000, [1, 2, 3, 4, 5]),
    r(["Rumanía", "2,25 %", "4", "75", "60", "Calculadora · 2 dic. 2026"], 17500, [1, 2, 3, 4, 5]),
    r(["Colombia", "0,00 %", "0", "0", "350", "Contractor: sin cargas"], 18000, [1, 2, 3, 4, 5]),
  ];
  const sel: [number, number] = t > 21500 ? [13, 1] : t > 15500 ? [12, 1] : t > 10000 ? [4, 1] : [0, 1];
  const fx = sel[0] === 0 ? "140000" : sel[0] === 4 ? "1800" : sel[0] === 12 ? "0,3215" : "";
  return (
    <div className="axr-vs axr-vs--soft">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [3800, [640, 360, 1]],
          [4800, [420, 250, 1.4]],
          [14800, [420, 300, 1.4]],
          [15800, [600, 430, 1.15]],
        ]}
      >
        <AppWindow x={50} y={14} w={1180} h={690} url="docs.google.com/spreadsheets · Supuestos" style={rise(inn(t, 0, 600), 30)}>
          <Sheet title={TITLE} widths={W} rows={rows} startRow={4} num={[1, 2, 3, 4]} tab="Supuestos" rh={29} sel={sel} fxRef={`B${4 + sel[0]}`} fx={fx} />
        </AppWindow>
      </Camera>
      <div className="axr-vs__rule" style={{ left: 820, bottom: 150, maxWidth: 400, ...rise(inn(t, 21500, 500)) }}>
        <b>Un sitio para cada dato</b>
        Cambias un tipo en Supuestos y se mueven Equipo, Escenarios y Dashboard.
      </div>
    </div>
  );
}

// ── 08–09 · La calculadora (recreación genérica) ──────────
function CalcField({ t, label, value, at, w }: { t: number; label: string; value: string; at: number; w?: number }) {
  const typing = t > at && !typingDone(value, t, at, 22);
  return (
    <label style={{ display: "grid", gap: 5, fontSize: 12.5, color: "#55546a", width: w }}>
      {label}
      <span style={{ padding: "10px 12px", border: `1.5px solid ${typing ? CALC : "#d6d6e0"}`, borderRadius: 10, fontSize: 16, color: INK, minHeight: 20, background: "#fff" }}>
        {typed(value, t, at, 22)}
        {typing && <Caret t={t} color={CALC} />}
      </span>
    </label>
  );
}

type CalcLine = { k: string; rate?: string; v: number; at: number };

function Calculator({
  t,
  country,
  salary,
  monthly,
  monthlyLabel = "Salario bruto mensual",
  monthlyNote,
  at,
  lines,
  monthlyTotal,
  fixed,
  fixedTitle,
  fixedAt,
  annual,
  annualAt,
  hlSum,
}: {
  t: number;
  country: string;
  salary: string;
  monthly: number;
  monthlyLabel?: string;
  monthlyNote?: string;
  at: number[];
  lines: CalcLine[];
  monthlyTotal: { label: string; v: number; at: number };
  fixed: { k: string; v: string }[];
  fixedTitle: string;
  fixedAt: number;
  annual: number;
  annualAt: number;
  hlSum?: [number, number];
}) {
  const res = inn(t, at[3], 500);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "18px 28px", display: "grid", gridTemplateRows: "auto 1fr", gap: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <CalcGlyph size={32} />
        <div style={{ display: "grid" }}>
          <b style={{ fontSize: 20, letterSpacing: "-0.02em" }}>Calculadora de costes de empleo</b>
          <small style={{ color: MUTED }}>Recreación simplificada · los campos reales pueden variar · cifras ilustrativas</small>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 28 }}>
        <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
          <CalcField t={t} label="País del empleado" value={country} at={at[0]} />
          <div style={{ display: "flex", gap: 10 }}>
            <CalcField t={t} label="Moneda" value="EUR" at={at[1]} w={90} />
            <CalcField t={t} label="Salario bruto" value={salary} at={at[1] + 600} w={200} />
          </div>
          <div style={{ display: "flex", borderRadius: 10, border: "1.5px solid #d6d6e0", overflow: "hidden", fontSize: 14, fontWeight: 700 }}>
            <span style={{ flex: 1, padding: "8px 0", textAlign: "center", background: CALC, color: "#fff" }}>Anual</span>
            <span style={{ flex: 1, padding: "8px 0", textAlign: "center", color: MUTED }}>Mensual</span>
          </div>
          <span style={{ justifySelf: "start", padding: "11px 24px", borderRadius: 10, background: CALC, color: "#fff", fontWeight: 700, transform: `scale(${t > at[2] && t < at[2] + 180 ? 0.93 : 1})` }}>Calcular coste</span>
          {monthlyNote && <div style={{ padding: "10px 12px", borderRadius: 10, background: "#fff4dc", color: "#8a5300", fontWeight: 700, fontSize: 14, ...pop(inn(t, at[3] + 800, 500)) }}>{monthlyNote}</div>}
        </div>
        {res <= 0 ? (
          <div style={{ display: "grid", placeItems: "center", color: "#9a98ad", border: "1.5px dashed #d6d6e0", borderRadius: 16, height: 380 }}>El desglose aparecerá aquí</div>
        ) : (
          <div style={{ padding: "14px 18px", borderRadius: 16, background: "#f6f7ff", border: "1px solid #dfe2ff", display: "grid", gap: 4, alignContent: "start", ...rise(res, 16) }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
              <span style={{ color: MUTED }}>{monthlyLabel}</span>
              <b style={{ fontVariantNumeric: "tabular-nums" }}>{n2(monthly)} €</b>
            </div>
            <small style={{ color: CALC, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 11, marginTop: 6 }}>Costes del empleador · al mes</small>
            {lines.map((l) => (
              <div key={l.k} style={{ display: "grid", gridTemplateColumns: "1fr 70px 90px", gap: 8, padding: "6px 6px", borderRadius: 6, borderBottom: "1px solid #e4e6fb", fontSize: 14, opacity: inn(t, l.at, 400), background: hlSum && t > hlSum[0] && t < hlSum[1] && l.rate ? "#fff4dc" : undefined }}>
                <span>{l.k}</span>
                <span style={{ color: MUTED, textAlign: "right" }}>{l.rate ?? ""}</span>
                <b style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{n2(l.v)} €</b>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 6px 2px", fontWeight: 800, opacity: inn(t, monthlyTotal.at, 400) }}>
              <span>{monthlyTotal.label}</span>
              <span style={{ fontVariantNumeric: "tabular-nums" }}>{n2(monthlyTotal.v)} €</span>
            </div>
            <div style={{ marginTop: 6, padding: "8px 10px", borderRadius: 10, background: "#fff", border: "1px dashed #c9cdf6", opacity: inn(t, fixedAt, 400) }}>
              <small style={{ color: AMBER, fontWeight: 800, fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase" }}>{fixedTitle}</small>
              {fixed.map((f) => (
                <div key={f.k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, paddingTop: 3 }}>
                  <span>{f.k}</span>
                  <b>{f.v}</b>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingTop: 6, opacity: inn(t, annualAt, 400) }}>
              <span style={{ fontWeight: 700 }}>Coste anual del empleador</span>
              <b style={{ fontSize: 30, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>{n0(count(t, annualAt, annualAt + 1800, 0, annual))} €</b>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CalcPolonia({ t }: SceneProps) {
  const L0 = 7400;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={70} y={24} w={1140} h={590} url="deel.com/es/employee-cost-calculator" style={rise(inn(t, 0, 600), 30)}>
        <Calculator
          t={t}
          country="Polonia"
          salary="48.000"
          monthly={4000}
          at={[1200, 3400, 6200, 6600]}
          lines={[
            { k: "Pensión (emerytalne)", rate: "9,76 %", v: 390.4, at: L0 },
            { k: "Incapacidad (rentowe)", rate: "6,50 %", v: 260, at: L0 + 900 },
            { k: "Fondo de Trabajo", rate: "2,45 %", v: 98, at: L0 + 1800 },
            { k: "Seguro de accidentes", rate: "0,67 %", v: 26.8, at: L0 + 2700 },
            { k: "Fondo de garantía (FGŚP)", rate: "0,10 %", v: 4, at: L0 + 3600 },
          ]}
          monthlyTotal={{ label: "Cargas del empleador · 19,48 %", v: 779.2, at: 15000 }}
          hlSum={[15000, 20500]}
          fixedTitle="Pagos únicos"
          fixed={[{ k: "Reconocimiento médico previo", v: "45,00 €" }]}
          fixedAt={21000}
          annual={57395}
          annualAt={25500}
        />
      </AppWindow>
      <div style={{ position: "absolute", left: 100, top: 450, width: 300, padding: "12px 16px", borderRadius: 14, background: INK, color: "#fff", zIndex: 15, ...rise(inn(t, 15600, 500)), opacity: inn(t, 15600, 500) * (1 - prog(t, 20400, 20800)) }}>
        <small style={{ color: "#ffcf7a", fontWeight: 800 }}>A la hoja: Supuestos!B17</small>
        <div style={{ fontFamily: "var(--axr-code, monospace)", fontSize: 15, marginTop: 4 }}>779,20 / 4.000 = 19,48 %</div>
      </div>
      <div style={{ position: "absolute", left: 100, top: 450, width: 300, padding: "12px 16px", borderRadius: 14, background: "#ffb547", color: INK, zIndex: 15, fontWeight: 700, ...rise(inn(t, 21200, 500)), opacity: inn(t, 21200, 500) * (1 - prog(t, 25000, 25400)) }}>
        Pago único → Supuestos, columna C (costes obligatorios €/año)
      </div>
      <div className="axr-vs__rule" style={{ left: 100, bottom: 120, maxWidth: 300, ...rise(inn(t, 25800, 500)) }}>
        <b>48.000 € de salario</b>
        cuestan 57.395 € al año, antes de selección y operativos.
      </div>
      <Cursor
        t={t}
        path={[
          [600, [700, 650]],
          [1100, [250, 165]],
          [3100, [250, 165]],
          [3400, [140, 240]],
          [4000, [300, 240]],
          [6000, [300, 240]],
          [6200, [190, 370]],
          [8000, [600, 640]],
        ]}
        clicks={[1200, 3400, 4000, 6200]}
        hidden={t > 9000}
      />
    </div>
  );
}

function CalcPortugal({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={70} y={24} w={1140} h={590} url="deel.com/es/employee-cost-calculator" style={rise(inn(t, 0, 600), 30)}>
        <Calculator
          t={t}
          country="Portugal"
          salary="34.000"
          monthly={2428.57}
          monthlyLabel="Salario bruto por paga (14 pagas)"
          monthlyNote="14 pagas: 34.000 / 14 = 2.428,57 € por paga"
          at={[600, 1800, 3400, 3800]}
          lines={[{ k: "Segurança Social · empleador (TSU)", rate: "23,75 %", v: 576.79, at: 11000 }]}
          monthlyTotal={{ label: "Por paga · × 14 = 8.075 € al año", v: 576.79, at: 12500 }}
          hlSum={[11000, 15000]}
          fixedTitle="Costes que no son porcentaje · al año"
          fixed={[
            { k: "Seguro de accidentes de trabajo", v: "937 €" },
            { k: "Subsidio de comida (126 € × 11)", v: "1.386 €" },
            { k: "Salud y seguridad laboral", v: "227 €" },
          ]}
          fixedAt={15500}
          annual={44625}
          annualAt={18500}
        />
      </AppWindow>
      <div style={{ position: "absolute", left: 440, top: 552, padding: "8px 14px", borderRadius: 12, background: INK, color: "#fff", fontWeight: 700, fontSize: 14, zIndex: 15, ...rise(inn(t, 19000, 500)) }}>
        Supuestos · Portugal: 23,75 % + 2.550 €/año de obligatorios
      </div>
      <Turn t={t} at={21500} min={8} />
    </div>
  );
}

// ── 10 · Pasar los datos a la hoja ────────────────────────
function PasarDatos({ t }: SceneProps) {
  const WX = 420;
  const WY = 60;
  const W = [100, 100, 110, 100, 90, 230];
  const chips = [
    { v: "19,48 %", r: 2, c: 1, at: 5200, from: [200, 200] as [number, number] },
    { v: "45", r: 2, c: 2, at: 6800, from: [200, 230] as [number, number] },
    { v: "23,75 %", r: 3, c: 1, at: 10200, from: [200, 330] as [number, number] },
    { v: "2.550", r: 3, c: 2, at: 11800, from: [200, 360] as [number, number] },
  ];
  const landed = (i: number) => t > chips[i].at + 1100;
  const src = (r: number) =>
    r === 2 && t > 15000 ? (
      <span style={{ color: "#8a5300", fontSize: 11 }}>Calculadora · ZUS · 2 dic. 2026</span>
    ) : r === 3 && t > 16200 ? (
      <span style={{ color: "#8a5300", fontSize: 11 }}>Calculadora · TSU · 2 dic. 2026</span>
    ) : (
      ""
    );
  const rows: SRow[] = [
    { cells: ["País", "Cargas %", "Obligat. €/año", "Teletr. €/mes", "Envío €", "Fuente y fecha"], head: true },
    { cells: ["España", "32,15 %", "0", "30", "0", "seg-social.es · 2 dic. 2026"], inputs: [1, 2, 3, 4, 5] },
    { cells: ["Polonia", landed(0) ? "19,48 %" : "", landed(1) ? "45" : "", "30", "60", src(2)], inputs: [1, 2, 3, 4, 5], hl: t > 5000 && t < 9000 },
    { cells: ["Portugal", landed(2) ? "23,75 %" : "", landed(3) ? "2.550" : "", "0", "60", src(3)], inputs: [1, 2, 3, 4, 5], hl: t > 10000 && t < 14000 },
    { cells: ["Rumanía", "2,25 %", "4", "75", "60", "Calculadora · 2 dic. 2026"], inputs: [1, 2, 3, 4, 5] },
    { cells: ["Colombia", "0,00 %", "0", "0", "350", "Contractor: sin cargas"], inputs: [1, 2, 3, 4, 5] },
  ];
  const sel: [number, number] = t > 15000 ? [t > 16200 ? 3 : 2, 5] : t > 10000 ? [3, landed(2) ? 2 : 1] : [2, landed(0) ? 2 : 1];
  const fx = sel[1] === 5 ? "Calculadora · 2 dic. 2026" : sel[0] === 2 ? (sel[1] === 1 ? "19,48%" : "45") : sel[1] === 1 ? "23,75%" : "2550";
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 40, top: 70, width: 340, display: "grid", gap: 14 }}>
        <small style={{ ...kicker, color: CALC, ...rise(inn(t, 0)) }}>De la calculadora</small>
        {[
          { k: "Polonia", lines: ["Cargas del empleador: 19,48 %", "Pago único: 45 €"], at: 300 },
          { k: "Portugal", lines: ["TSU del empleador: 23,75 %", "Fijos: 937 + 1.386 + 227 = 2.550 €"], at: 700 },
        ].map((c) => (
          <div key={c.k} style={{ padding: "16px 18px", borderRadius: 14, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.12)", display: "grid", gap: 6, ...rise(inn(t, c.at), 14) }}>
            <b style={{ fontSize: 18 }}>{c.k}</b>
            {c.lines.map((l) => (
              <span key={l} style={{ fontSize: 15, color: "#3a3850" }}>
                {l}
              </span>
            ))}
          </div>
        ))}
      </div>
      <AppWindow x={WX} y={WY} w={820} h={380} url="docs.google.com/spreadsheets · Supuestos" style={rise(inn(t, 0, 600), 30)}>
        <Sheet title={TITLE} widths={W} rows={rows} startRow={15} num={[1, 2, 3, 4]} tab="Supuestos" sel={sel} fxRef={`${LETTERS[sel[1]]}${15 + sel[0]}`} fx={fx} />
      </AppWindow>
      {chips.map((c, i) => {
        const p = ease.inOut(prog(t, c.at, c.at + 1100));
        if (p <= 0 || p >= 1) return null;
        const [tx, ty] = cellCenter(WX, WY, W, c.r, c.c);
        const [sx, sy] = c.from;
        return (
          <div key={i} style={{ position: "absolute", left: sx + (tx - sx) * p - 34, top: sy + (ty - sy) * p - Math.sin(p * Math.PI) * 60 - 14, padding: "5px 10px", borderRadius: 8, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 14, zIndex: 20 }}>
            {c.v}
          </div>
        );
      })}
      <Toast t={t} at={15200} until={21500} x={560} y={470}>
        Fuente y fecha en cada fila: las cargas cambian cada año
      </Toast>
    </div>
  );
}

// ── 11 · Las fórmulas de Equipo ───────────────────────────
function Formulas({ t }: SceneProps) {
  const phases = [
    { at: 5000, ref: "F7", r: 3, c: 3, f: '=SI(D7="USD";E7*Supuestos!$B$5;E7)', marks: [{ r: 3, c: 2, color: "#9334e6" }], note: "Salario en €: 24.000 USD × 0,86 = 20.640 €" },
    { at: 11000, ref: "G5", r: 1, c: 4, f: '=SI(C5="Contractor";0;BUSCARV(B5;Supuestos!$A$16:$F$20;2;FALSO))', marks: [{ r: 1, c: 1, color: "#d93025" }, { r: 1, c: 2, color: "#9334e6" }], note: "Cargas: busca «Polonia» en la tabla → 19,48 %" },
    { at: 17000, ref: "H5", r: 1, c: 5, f: '=F5*(1+G5)+SI(C5="Contractor";0;BUSCARV(B5;Supuestos!$A$16:$F$20;3;FALSO))', marks: [{ r: 1, c: 3, color: BLUE }, { r: 1, c: 4, color: "#d93025" }], note: "Coste empleador: 48.000 × 1,1948 + 45 = 57.395 €" },
    {
      at: 23000,
      ref: "N5",
      r: 1,
      c: 10,
      f: "=H5+J5+K5+L5+M5",
      marks: [
        { r: 1, c: 5, color: BLUE },
        { r: 1, c: 6, color: "#d93025" },
        { r: 1, c: 7, color: "#9334e6" },
        { r: 1, c: 8, color: GREEN },
        { r: 1, c: 9, color: AMBER },
      ],
      note: "Total año 1: 57.395 + 3.440 + 3.500 + 0 + 0 = 64.335 €",
    },
  ];
  const k = phases.reduce((a, p, i) => (t >= p.at ? i : a), -1);
  const ph = k >= 0 ? phases[k] : null;
  const shown = ph ? typed(ph.f, t, ph.at + 300, 26) : "";
  const done = ph ? typingDone(ph.f, t, ph.at + 300, 26) : false;
  return (
    <div className="axr-vs axr-vs--soft">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [4400, [640, 360, 1]],
          [5400, [460, 230, 1.25]],
          [10400, [460, 230, 1.25]],
          [11400, [540, 230, 1.25]],
          [22400, [600, 230, 1.25]],
          [23400, [780, 230, 1.25]],
        ]}
      >
        <AppWindow x={60} y={40} w={1160} h={300} url="docs.google.com/spreadsheets · Equipo" style={rise(inn(t, 0, 600), 30)}>
          <Sheet
            title={TITLE}
            widths={EQ_W}
            rows={eqRows()}
            startRow={4}
            num={EQ_NUM}
            tab="Equipo"
            sel={ph ? [ph.r, ph.c] : [1, 0]}
            fxRef={ph?.ref ?? "A5"}
            fx={
              ph ? (
                <>
                  {shown}
                  {!done && <Caret t={t} color={BLUE} />}
                </>
              ) : (
                "Backend sénior"
              )
            }
            marks={ph && done ? ph.marks : []}
          />
        </AppWindow>
      </Camera>
      <div style={{ position: "absolute", left: 60, top: 470, width: 1160, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {phases.map((p, i) => (
          <div key={p.ref} style={{ padding: "14px 16px", borderRadius: 14, background: i === k ? INK : "#fff", color: i === k ? "#fff" : INK, boxShadow: "0 14px 40px rgba(41,29,112,.12)", display: "grid", gap: 6, ...rise(inn(t, p.at, 500), 12) }}>
            <small style={{ color: i === k ? "#ffcf7a" : AMBER, fontWeight: 800 }}>{p.ref}</small>
            <span style={{ fontSize: 14, lineHeight: 1.35 }}>{p.note}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 12 · Operativos ───────────────────────────────────────
function Operativos({ t }: SceneProps) {
  const items = [
    { k: "Licencias", v: "85 € × 12", n: 1020, at: 4000 },
    { k: "Portátil", v: "1.800 € / 3 años", n: 600, at: 5300 },
    { k: "Formación", v: "al año", n: 500, at: 6600 },
    { k: "Viaje de equipo", v: "parte de 1 al año", n: 900, at: 7900 },
    { k: "Envío del equipo", v: "dentro de la UE", n: 60, at: 10000 },
    { k: "Teletrabajo", v: "30 € × 12 (Polonia lo regula)", n: 360, at: 15000, hl: true },
  ];
  const sum = items.reduce((a, it) => a + (t > it.at + 400 ? it.n : 0), 0);
  const W = [150, 82, 110, 120, 104];
  const rows: SRow[] = [
    { cells: ["Rol", "País", "Licencias €/mes", "Operativos €/año", "Total año 1"], head: true },
    { cells: ["Backend sénior", "Polonia", "85", t > 16000 ? "3.440" : "", t > 16000 ? "64.335" : ""], inputs: [2] },
    { cells: ["Diseño de producto", "Portugal", "110", t > 16500 ? "3.380" : "", t > 16500 ? "50.505" : ""], inputs: [2] },
    { cells: ["Soporte al cliente", "Colombia", "60", t > 17000 ? "3.070" : "", t > 17000 ? "25.003" : ""], inputs: [2] },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...card, left: 50, top: 40, width: 470, padding: "20px 24px", ...rise(inn(t, 0, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Operativos · Backend · Polonia</span>
        <h3 style={{ margin: "6px 0 8px", fontSize: 24, letterSpacing: "-0.02em" }}>Lo que no sale en la nómina</h3>
        {items.map((it) => (
          <div key={it.k} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "7px 8px", borderTop: "1px dashed #e4e2ef", borderRadius: 6, background: it.hl && t > it.at && t < it.at + 4000 ? "#fff4dc" : undefined, ...rise(inn(t, it.at, 400), 8) }}>
            <span style={{ display: "grid" }}>
              <b style={{ fontSize: 15 }}>{it.k}</b>
              <small style={{ color: MUTED }}>{it.v}</small>
            </span>
            <b style={{ fontVariantNumeric: "tabular-nums" }}>{n0(it.n)} €</b>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingTop: 10, borderTop: `2px solid ${INK}` }}>
          <b>Operativos al año (J5)</b>
          <b style={{ fontSize: 26, color: AMBER, fontVariantNumeric: "tabular-nums" }}>{n0(sum)} €</b>
        </div>
      </div>
      <div style={{ ...card, left: 560, top: 40, width: 670, padding: "18px 22px", display: "grid", gap: 10, ...rise(inn(t, 10000, 600), 20) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Envío del equipo (Supuestos, columna E · ejemplo)</span>
        {[
          { k: "Dentro de la UE", v: 60, max: 350 },
          { k: "Colombia, con aduanas", v: 350, max: 350 },
        ].map((b, i) => (
          <div key={b.k} style={{ display: "grid", gridTemplateColumns: "190px 1fr 70px", alignItems: "center", gap: 12 }}>
            <span>{b.k}</span>
            <span style={{ display: "block", height: 16 }}>
              <i style={{ display: "block", height: 16, borderRadius: 999, width: `${(b.v / b.max) * 100 * ease.out(prog(t, 10600 + i * 500, 11800 + i * 500))}%`, background: i ? AMBER : "#c9c4dc" }} />
            </span>
            <b style={{ textAlign: "right" }}>{b.v} €</b>
          </div>
        ))}
      </div>
      <AppWindow x={560} y={200} w={670} h={330} url="docs.google.com/spreadsheets · Equipo" style={rise(inn(t, 600, 600), 30)}>
        <Sheet title={TITLE} widths={W} rows={rows} startRow={4} num={[2, 3, 4]} tab="Equipo" sel={[1, 3]} fxRef="J5" fx={t > 16000 ? "=I5*12+Supuestos!$B$8/Supuestos!$B$9+Supuestos!$B$10+…" : ""} />
      </AppWindow>
      <Turn t={t} at={19500} min={8} />
    </div>
  );
}

// ── 13 · Pagar al contractor en otra divisa ───────────────
function Contractor({ t }: SceneProps) {
  const amount = typed("2.000,00", t, 8200, 14);
  const quote = inn(t, 10000, 500);
  const fee = t > 13000 && t < 19000;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...card, left: 50, top: 50, width: 400, padding: "22px 24px", display: "grid", gap: 10, ...rise(inn(t, 0, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Soporte al cliente · Colombia</span>
        {[
          ["Modalidad", "Contractor"],
          ["Factura", "2.000 USD al mes"],
          ["Cargas de empleador", "0 €"],
          ["Al año", "24.000 USD = 20.640 €"],
        ].map(([k, v], i) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderTop: "1px dashed #e4e2ef", ...rise(inn(t, 600 + i * 700, 400), 8) }}>
            <span style={{ color: MUTED }}>{k}</span>
            <b>{v}</b>
          </div>
        ))}
      </div>
      <Illustrative x={50} y={330} t={t} at={2000} text="Tipo y comisión de ejemplo · mira los reales" />
      <AppWindow x={490} y={40} w={420} h={540} url="wise.com · Enviar dinero" style={rise(inn(t, 6500, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "20px 22px", display: "grid", gap: 12, alignContent: "start" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <WalletGlyph size={28} />
            <b style={{ fontSize: 18 }}>Enviar dinero</b>
            <small style={{ marginLeft: "auto", color: MUTED }}>Recreación genérica</small>
          </div>
          <div style={{ padding: "12px 14px", borderRadius: 12, border: `1.5px solid ${t > 8200 && t < 10000 ? WISE : "#d6d6e0"}` }}>
            <small style={{ color: MUTED }}>El contractor recibe</small>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, fontWeight: 800 }}>
              <span>
                {amount}
                {t > 8200 && !typingDone("2.000,00", t, 8200, 14) && <Caret t={t} color={WISE} />}
              </span>
              <span>USD</span>
            </div>
          </div>
          <div style={{ display: "grid", gap: 6, padding: "4px 2px", fontSize: 14, opacity: quote }}>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "2px 4px" }}>
              <span style={{ color: MUTED }}>Tipo de cambio (ej.)</span>
              <b>1 USD = 0,8600 EUR</b>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", background: fee ? "#fff4dc" : undefined, outline: fee ? `2px solid ${AMBER}` : undefined, borderRadius: 6, padding: "2px 4px" }}>
              <span style={{ color: MUTED }}>Comisión (0,45 % ej.)</span>
              <b>7,74 EUR</b>
            </div>
          </div>
          <div style={{ padding: "12px 14px", borderRadius: 12, border: "1.5px solid #d6d6e0", opacity: quote }}>
            <small style={{ color: MUTED }}>Tú envías</small>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, fontWeight: 800 }}>
              <span>1.727,74</span>
              <span>EUR</span>
            </div>
          </div>
          <div style={{ fontSize: 13, color: MUTED, opacity: quote }}>Destinatario: contractor · Medellín (ejemplo)</div>
          <span style={{ padding: "12px 0", borderRadius: 999, background: WISE, color: "#fff", fontWeight: 800, textAlign: "center", opacity: quote }}>Continuar</span>
        </div>
      </AppWindow>
      <div style={{ ...card, left: 950, top: 120, width: 280, padding: "18px 20px", display: "grid", gap: 8, ...rise(inn(t, 19000, 600), 20) }}>
        <small style={kicker}>Equipo · columna L</small>
        <code style={{ fontSize: 12.5, color: BLUE, wordBreak: "break-all" }}>=SI(D7=&quot;EUR&quot;;0;F7*Supuestos!$B$6)</code>
        <span style={{ color: MUTED, fontSize: 14 }}>20.640 € × 0,45 %</span>
        <b style={{ fontSize: 30 }}>{n2(count(t, 19800, 21300, 0, 92.88))} €</b>
        <small style={{ color: MUTED }}>al año · 7,74 € al mes</small>
      </div>
      <Cursor
        t={t}
        path={[
          [7600, [800, 620]],
          [8000, [600, 190]],
          [11000, [600, 190]],
          [12500, [700, 540]],
        ]}
        clicks={[8100]}
        hidden={t > 13000}
      />
    </div>
  );
}

// ── 14 · Contractor o empleo: la matriz ───────────────────
function Modalidad({ t }: SceneProps) {
  const qs = [
    { k: "Horario fijo marcado por ti", s: 2 },
    { k: "Trabaja sólo para ti", s: 2 },
    { k: "Instrucciones diarias y evaluación", s: 1 },
    { k: "Tu correo, tu marca y tus herramientas", s: 2 },
    { k: "Importe fijo al mes", s: 2 },
    { k: "Relación indefinida, sin entregables", s: 0 },
    { k: "Le apruebas las vacaciones", s: 0 },
  ];
  const at = (i: number) => 10000 + i * 800;
  const total = qs.reduce((a, q, i) => a + (t > at(i) + 300 ? q.s : 0), 0);
  const needle = track(t, [
    [10000, -80],
    [16000, -80 + (9 / 14) * 160],
  ]);
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ ...card, left: 60, top: 40, width: 640, padding: "20px 24px", ...rise(inn(t, 5000, 600), 24) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <FileGlyph ext="PDF" size={30} />
          <b style={{ fontSize: 18 }}>matriz-contractor-o-empleo.pdf</b>
          <small style={{ marginLeft: "auto", color: MUTED }}>0 no · 1 a veces · 2 sí</small>
        </div>
        <div style={{ display: "grid", gap: 6, marginTop: 12 }}>
          {qs.map((q, i) => (
            <div key={q.k} style={{ display: "grid", gridTemplateColumns: "24px 1fr 120px", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 10, background: i % 2 ? "#f8f7fc" : "#fff", ...rise(inn(t, 5600 + i * 200, 400), 8) }}>
              <b style={{ color: MUTED }}>{i + 1}</b>
              <span style={{ fontSize: 15 }}>{q.k}</span>
              <span style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
                {[0, 1, 2].map((v) => {
                  const on = t > at(i) && q.s === v;
                  return (
                    <i key={v} style={{ display: "grid", placeItems: "center", width: 28, height: 28, borderRadius: 8, fontStyle: "normal", fontWeight: 800, fontSize: 13, border: `2px solid ${on ? AMBER : "#dcd9ea"}`, background: on ? AMBER : "#fff", color: on ? "#fff" : MUTED }}>
                      {v}
                    </i>
                  );
                })}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 740, top: 40, width: 480, height: 470, padding: "22px 24px", borderRadius: 22, background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.16)", color: "#fff", ...rise(inn(t, 600, 600), 20) }}>
        <small style={{ color: "#ffcf7a", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" }}>Soporte al cliente · Colombia</small>
        <div style={{ fontSize: 60, fontWeight: 800, letterSpacing: "-0.03em", marginTop: 4 }}>
          {total}
          <span style={{ fontSize: 24, color: "#b9b2ff" }}> / 14</span>
        </div>
        <svg width="432" height="170" viewBox="0 0 432 170" aria-hidden>
          <path d="M56 150 A 160 160 0 0 1 132 14" stroke="#0f9d8a" strokeWidth="18" fill="none" />
          <path d="M132 14 A 160 160 0 0 1 300 14" stroke="#ffb547" strokeWidth="18" fill="none" />
          <path d="M300 14 A 160 160 0 0 1 376 150" stroke="#e4462f" strokeWidth="18" fill="none" />
          <line x1="216" y1="150" x2="216" y2="40" stroke="#fff" strokeWidth="5" strokeLinecap="round" transform={`rotate(${needle} 216 150)`} />
          <circle cx="216" cy="150" r="10" fill="#fff" />
        </svg>
        <div style={{ display: "grid", gap: 6, marginTop: 6, fontSize: 14 }}>
          {[
            ["0–4", "Contractor", "#0f9d8a"],
            ["5–8", "Revisa contrato y forma de trabajar", "#ffb547"],
            ["9–14", "Valora un EOR · consulta a una asesoría", "#e4462f"],
          ].map(([r, k, c]) => (
            <div key={r} style={{ display: "flex", gap: 10, alignItems: "center", opacity: t > 16000 && r !== "9–14" ? 0.45 : 1 }}>
              <i style={{ width: 12, height: 12, borderRadius: 4, background: c }} />
              <b style={{ width: 44 }}>{r}</b>
              {k}
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 160, right: 160, top: 536, padding: "12px 18px", borderRadius: 14, background: "#ffb547", color: INK, fontWeight: 700, fontSize: 15, textAlign: "center", ...rise(inn(t, 16500, 500)) }}>
        Orientativo: cada país tiene sus criterios. Confírmalo con una asesoría laboral del país. No es asesoramiento legal.
      </div>
      <Turn t={t} at={21500} min={4} />
    </div>
  );
}

// ── 15 · El presupuesto del proveedor ─────────────────────
function Proveedor({ t }: SceneProps) {
  const lines = [
    "Asunto: Solicitud de presupuesto EOR · Brisa Labs · Polonia y Portugal",
    "Hola:",
    "Preparamos nuestro primer equipo remoto y queremos un presupuesto por escrito, desglosado por país:",
    "· Backend sénior · Polonia · 48.000 € · alta 1 de febrero",
    "· Diseño de producto · Portugal · 34.000 € (14 pagas)",
    "Adjuntamos 14 preguntas para comparar en las mismas condiciones.",
  ];
  const qs = ["Cuota por persona y mes", "Depósito inicial", "Provisión fin de contrato", "Margen sobre el cambio", "Días hasta la 1.ª nómina"];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...card, left: 50, top: 40, width: 600, padding: "20px 24px", display: "grid", gap: 8, ...rise(inn(t, 4500, 600), 24) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <FileGlyph ext="DOCX" size={30} />
          <b>solicitud-presupuesto-eor.docx</b>
        </div>
        {lines.map((l, i) => (
          <p key={i} style={{ margin: 0, minHeight: 20, fontSize: 14.5, fontWeight: i === 0 ? 800 : 400, lineHeight: 1.4, color: "#2a2840" }}>
            {typed(l, t, 5200 + i * 700, 90)}
          </p>
        ))}
      </div>
      <div style={{ ...card, left: 690, top: 84, width: 540, padding: "18px 20px", ...rise(inn(t, 10500, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Comparar presupuestos</span>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.5fr) repeat(3, minmax(0,1fr))", marginTop: 10, fontSize: 13 }}>
          {["Concepto", "Proveedor A", "Proveedor B", "Proveedor C"].map((h) => (
            <b key={h} style={{ padding: "8px 8px", background: INK, color: "#fff" }}>
              {h}
            </b>
          ))}
          {qs.map((q, i) => (
            <div key={q} style={{ display: "contents" }}>
              <span style={{ padding: "8px 8px", borderBottom: "1px solid #ebe9f4", opacity: inn(t, 11000 + i * 700, 300) }}>{q}</span>
              {[0, 1, 2].map((c) => (
                <span key={c} style={{ padding: "8px 8px", borderBottom: "1px solid #ebe9f4", color: "#9a98ad", opacity: inn(t, 11000 + i * 700, 300) }}>
                  pendiente
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <AppWindow x={50} y={396} w={600} h={220} url="docs.google.com/spreadsheets · Equipo" style={rise(inn(t, 17000, 600), 20)}>
        <Sheet
          title={TITLE}
          widths={[150, 90, 130, 110]}
          startRow={4}
          rows={[
            { cells: ["Rol", "País", "Cuota prov. (M)", "Total año 1"], head: true },
            {
              cells: [
                "Backend sénior",
                "Polonia",
                <b key="m" style={{ color: AMBER }}>
                  0 · pendiente
                </b>,
                "64.335",
              ],
              inputs: [2],
            },
          ]}
          num={[3]}
          sel={[1, 2]}
          fxRef="M5"
          fx="0"
        />
      </AppWindow>
      <div className="axr-vs__rule" style={{ left: 690, bottom: 120, maxWidth: 480, ...rise(inn(t, 17500, 500)) }}>
        <b>No la inventes</b>
        La cuota sale de un presupuesto por escrito. Pide al menos dos.
      </div>
      <Turn t={t} at={21500} min={5} />
    </div>
  );
}

// ── 16 · Escenarios ───────────────────────────────────────
function Escenarios({ t }: SceneProps) {
  const bars = [
    { k: "España", v: 70312, rate: "32,15 %", solape: "misma hora", c: "#c9c4dc" },
    { k: "Polonia", v: 64335, rate: "19,48 %", solape: "misma hora", c: AMBER },
    { k: "Rumanía", v: 50429, rate: "2,25 %", solape: "+1 h", c: "#0f9d8a" },
  ];
  const max = 76000;
  const pct = t > 19500 ? count(t, 19500, 21500, 1.0488, 0.9445) : 1.0488;
  const over = pct > 1;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...card, left: 50, top: 30, width: 1180, padding: "14px 22px", display: "flex", alignItems: "center", gap: 20, ...rise(inn(t, 0, 600), 16) }}>
        <div style={{ display: "grid", width: 230 }}>
          <small style={{ color: MUTED }}>Equipo con contingencia</small>
          <b style={{ fontSize: 28, fontVariantNumeric: "tabular-nums" }}>{n0(pct * 140000)} €</b>
        </div>
        <div style={{ flex: 1, height: 18, borderRadius: 999, background: "#eceaf6", position: "relative" }}>
          <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, borderRadius: 999, width: `${Math.min(1, pct / 1.1) * 100}%`, background: over ? "#e4462f" : GREEN }} />
          <i style={{ position: "absolute", left: `${(1 / 1.1) * 100}%`, top: -6, bottom: -6, width: 3, background: INK }} />
        </div>
        <b style={{ fontSize: 26, color: over ? RED : GREEN, width: 110, textAlign: "right" }}>{pc(pct, 1)}</b>
        <small style={{ color: MUTED, width: 120 }}>del presupuesto de 140.000 €</small>
      </div>
      <div style={{ ...card, left: 50, top: 130, width: 720, height: 450, padding: "18px 26px", ...rise(inn(t, 7000, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Escenarios · backend · total año 1 (ejemplo)</span>
        <div style={{ height: 290, marginTop: 14, display: "flex", alignItems: "flex-end", gap: 60, padding: "0 40px", borderBottom: "2px solid #e4e2ef" }}>
          {bars.map((b, i) => {
            const h = (b.v / max) * 250 * ease.out(prog(t, 7600 + i * 500, 9200 + i * 500));
            return (
              <div key={b.k} style={{ width: 140, display: "grid", justifyItems: "center", gap: 6 }}>
                <b style={{ fontVariantNumeric: "tabular-nums", opacity: inn(t, 8800 + i * 500, 400) }}>{n0(b.v)} €</b>
                <i style={{ display: "block", width: 110, height: h, borderRadius: "10px 10px 0 0", background: b.c, boxShadow: i === 2 && t > 19500 ? "0 0 0 4px #0f9d8a55" : undefined }} />
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 60, padding: "10px 40px 0" }}>
          {bars.map((b, i) => (
            <div key={b.k} style={{ width: 140, display: "grid", justifyItems: "center", gap: 5, textAlign: "center" }}>
              <b>{b.k}</b>
              <small style={{ padding: "3px 8px", borderRadius: 999, background: i === 2 && t > 13000 ? "#e7f6f3" : "#f1eff8", color: i === 2 && t > 13000 ? "#0b7a6b" : MUTED, fontWeight: 700, fontSize: 12, opacity: inn(t, 9500, 500) }}>cargas {b.rate}</small>
              <small style={{ color: MUTED, fontSize: 12, opacity: inn(t, 24000, 500) }}>solape: {b.solape}</small>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...card, left: 800, top: 130, width: 430, padding: "18px 22px", display: "grid", gap: 10, ...rise(inn(t, 13000, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Rumanía · ojo</span>
        <span style={{ fontSize: 15, lineHeight: 1.45 }}>Las cotizaciones las paga casi todas la persona: el empleador, un 2,25 % (ejemplo). Para el mismo neto, el bruto tiene que ser más alto.</span>
        <span style={{ fontSize: 15, lineHeight: 1.45, color: MUTED }}>Compara también el neto que recibe la persona en la calculadora.</span>
      </div>
      <div style={{ ...card, left: 800, top: 380, width: 430, padding: "16px 22px", display: "grid", gap: 8, ...rise(inn(t, 24000, 600), 20) }}>
        <span className="axr-vs__card-kicker" style={{ color: CALC }}>Además del coste</span>
        {["Solape horario con Valencia", "Idioma de trabajo", "Mercado de talento del rol"].map((k, i) => (
          <span key={k} style={{ fontSize: 15, ...rise(inn(t, 24300 + i * 400, 300), 6) }}>
            ✓ {k}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── 17 · El tipo de cambio y el pesimista ─────────────────
function Divisa({ t }: SceneProps) {
  const FX = '=GOOGLEFINANCE("CURRENCY:USDEUR")';
  const done = typingDone(FX, t, 4600, 12);
  const val = !done ? "" : t < 8400 ? "Cargando…" : "0,8600";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={40} w={560} h={300} url="docs.google.com/spreadsheets · Supuestos" style={rise(inn(t, 0, 600), 30)}>
        <Sheet
          title={TITLE}
          widths={[250, 230]}
          startRow={4}
          tab="Supuestos"
          rows={[
            { cells: ["Presupuesto máximo año 1 (€)", "140.000 €"], inputs: [1] },
            { cells: ["Tipo de cambio USD → EUR", t < 4600 ? "0,8600" : val], inputs: [1], hl: t > 8400 && t < 10400 },
            { cells: ["Coste de conversión de divisa", "0,45 %"], inputs: [1] },
          ]}
          num={[1]}
          sel={[1, 1]}
          fxRef="B5"
          fx={
            t < 4600 ? (
              "0,86"
            ) : (
              <>
                {typed(FX, t, 4600, 12)}
                {!done && <Caret t={t} color={BLUE} />}
              </>
            )
          }
        />
      </AppWindow>
      <Keys t={t} at={7600} label="↵" x={330} y={360} />
      <Toast t={t} at={8600} until={10400} x={120} y={410} tone="ok">
        ✓ Cambio del día, sin escribirlo a mano
      </Toast>
      <div style={{ ...card, left: 650, top: 40, width: 580, padding: "18px 22px", ...rise(inn(t, 10500, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Escenarios · sensibilidad del equipo</span>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr", marginTop: 12, fontSize: 14 }}>
          {["Ajuste", "Base", "Pesimista", "Optimista"].map((h) => (
            <b key={h} style={{ padding: "8px 8px", background: INK, color: "#fff" }}>
              {h}
            </b>
          ))}
          {[
            ["Tipo de cambio", "× 1,00", "× 1,05", "× 0,97"],
            ["Selección", "× 1,00", "× 1,50", "× 0,80"],
            ["Operativos", "× 1,00", "× 1,20", "× 0,90"],
            ["Total con contingencia", "146.835 €", "153.781 €", "143.632 €"],
            ["% del presupuesto", "104,9 %", "109,8 %", "102,6 %"],
          ].map((r, i) => (
            <div key={r[0]} style={{ display: "contents" }}>
              {r.map((c, j) => (
                <span key={j} style={{ padding: "8px 8px", borderBottom: "1px solid #ebe9f4", background: j > 0 && i < 3 ? "#fff2cc" : i === 4 ? "#fdecea" : undefined, fontWeight: i >= 3 ? 800 : 400, color: i === 4 ? RED : undefined, opacity: inn(t, 11000 + i * 500, 300) }}>
                  {c}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="axr-vs__rule" style={{ left: 650, bottom: 150, maxWidth: 580, ...rise(inn(t, 16500, 500)) }}>
        <b>Regla</b>
        Si el pesimista no cabe en el presupuesto, el plan no está listo.
      </div>
    </div>
  );
}

// ── 18 · Auditoría con IA ─────────────────────────────────
function Auditoria({ t }: SceneProps) {
  const prompt = "Actúa como controller financiero de una startup que contrata en remoto en varios países. Señala, fila por fila, los costes que faltan… No inventes tipos: si no sabes una cifra, dime en qué fuente oficial mirarla.";
  const reply = [
    ["5 · Backend Polonia", "Cuota del proveedor a 0", "Pide presupuesto y rellena M"],
    ["6 · Diseño Portugal", "¿El bruto incluye las 14 pagas?", "Confírmalo antes de ofertar"],
    ["7 · Soporte Colombia", "RIESGO DE CLASIFICACIÓN", "Asesoría laboral en Colombia"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={140} y={30} w={1000} h={570} url="Tu asistente de IA (Claude o ChatGPT)" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fbfaff", padding: "20px 28px", display: "grid", gap: 14, alignContent: "start" }}>
          <div style={{ justifySelf: "end", maxWidth: 700, padding: "14px 16px", borderRadius: "16px 16px 4px 16px", background: "#efeaff", fontSize: 14.5, lineHeight: 1.45, ...rise(inn(t, 600, 500), 10) }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
              <FileGlyph ext="MD" size={22} />
              <b>prompt-auditoria-presupuesto.md</b>
            </div>
            {typed(prompt, t, 1000, 70)}
            <div style={{ marginTop: 8, padding: "8px 10px", borderRadius: 8, background: "#fff", fontFamily: "var(--axr-code, monospace)", fontSize: 12, color: MUTED, opacity: inn(t, 5000, 400) }}>
              Rol⇥País⇥Modalidad⇥Salario €⇥Cargas %⇥Coste empleador⇥…⇥Total año 1
              <br />
              Backend sénior⇥Polonia⇥EOR⇥48000⇥19,48%⇥57395⇥…⇥64335
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-start", ...rise(inn(t, 12000, 500), 10) }}>
            <ChatGlyph size={30} />
            <div style={{ flex: 1, padding: "14px 16px", borderRadius: "16px 16px 16px 4px", background: "#fff", boxShadow: "0 10px 30px rgba(41,29,112,.1)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1.3fr 1.2fr", fontSize: 14 }}>
                {["Fila", "Problema", "Qué hacer"].map((h) => (
                  <b key={h} style={{ padding: "7px 8px", borderBottom: `2px solid ${INK}` }}>
                    {h}
                  </b>
                ))}
                {reply.map((r, i) => (
                  <div key={r[0]} style={{ display: "contents" }}>
                    {r.map((c, j) => (
                      <span key={j} style={{ padding: "8px 8px", borderBottom: "1px solid #ebe9f4", color: j === 1 && i === 2 ? RED : undefined, fontWeight: j === 1 && i === 2 ? 800 : 400, opacity: inn(t, 17000 + i * 700, 400) }}>
                        {c}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
              <small style={{ display: "block", marginTop: 8, color: MUTED, opacity: inn(t, 19500, 400) }}>Para cualquier tipo que no tengas, mira la calculadora o la Seguridad Social del país: no lo des por bueno sin fuente.</small>
            </div>
          </div>
        </div>
      </AppWindow>
      <Keys t={t} at={5600} label="⌘ V" x={640} y={540} />
      <Illustrative x={140} y={612} t={t} at={12500} text="Sin datos personales de candidatos: sólo rol, país y cifras" />
    </div>
  );
}

// ── 19 · Errores típicos ──────────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "Bruto = coste", bad: "48.000 €", good: "57.395 €", fix: "Calculadora" },
    { at: 7500, title: "Pagas y fijos", bad: "÷ 12 y sin fijos", good: "14 pagas + obligatorios", fix: "Columna C" },
    { at: 12000, title: "Cambio viejo", bad: "0,92 (de marzo)", good: "GOOGLEFINANCE", fix: "Cambio del día" },
    { at: 16000, title: "Falso contractor", bad: "Contractor · 9 puntos", good: "Revisar · ¿EOR?", fix: "La matriz" },
    { at: 20000, title: "Cuota supuesta", bad: "«Unos 300 €»", good: "Presupuesto escrito", fix: "Plantilla .docx" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 50, ...rise(inn(t, 0)) }}>
        5 errores que vemos <em>siempre</em>
      </h2>
      {cards.map((c, i) => {
        const p = inn(t, c.at, 600);
        const fixed = prog(t, c.at + 1800, c.at + 2500) > 0.5;
        return (
          <div key={c.title} style={{ ...card, left: 50 + i * 240, top: 170, width: 220, height: 330, padding: 18, display: "grid", gridTemplateRows: "auto auto 1fr auto", gap: 10, ...pop(p) }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: "#6b4fe0" }}>0{i + 1}</span>
            <b style={{ fontSize: 19 }}>{c.title}</b>
            <div style={{ display: "grid", placeItems: "center", borderRadius: 12, background: "#f4f3fb", padding: 12 }}>
              <p style={{ margin: 0, textAlign: "center", fontSize: 18, fontWeight: 800, lineHeight: 1.25, color: fixed ? INK : "#8a8597", textDecoration: fixed ? undefined : "line-through" }}>{fixed ? c.good : c.bad}</p>
            </div>
            <span style={{ justifySelf: "start", padding: "6px 10px", borderRadius: 999, fontSize: 13, fontWeight: 700, background: fixed ? "#e7f6f3" : "#fdecea", color: fixed ? "#0b7a6b" : RED }}>{fixed ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
      <Turn t={t} at={24000} min={5} />
    </div>
  );
}

// ── 20 · Dashboard y prueba final ─────────────────────────
function Dashboard({ t }: SceneProps) {
  const ch = t > 17500;
  const k = ch ? ease.out(prog(t, 18500, 20000)) : 0;
  const sal = t > 18300 ? 36000 : 34000;
  const roles = [
    { k: "Backend", v: 64335 },
    { k: "Diseño", v: 50505 + 2475 * k },
    { k: "Soporte", v: 25003 },
  ];
  const total = 146835 + 2599 * k;
  const pct = total / 140000;
  const m1 = 18254 + 206 * k;
  const mx = 11054 + 206 * k;
  const months = Array.from({ length: 12 }, (_, i) => (i === 0 ? m1 : mx));
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 50, top: 80, width: 1180, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {[
          { k: "Total año 1 (con contingencia)", v: `${n0(total)} €` },
          { k: "Coste medio al mes", v: `${n0(total / 12)} €` },
          { k: "% del presupuesto", v: pc(pct, 1), red: pct > 1 },
          { k: "Cuota del proveedor", v: "Pendiente", amber: true },
        ].map((x, i) => (
          <div key={x.k} style={{ padding: "14px 18px", borderRadius: 16, background: "#fff", boxShadow: "0 14px 40px rgba(41,29,112,.12)", ...rise(inn(t, 300 + i * 300, 500), 12) }}>
            <small style={{ color: MUTED }}>{x.k}</small>
            <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums", color: x.red ? RED : x.amber ? AMBER : INK }}>{x.v}</div>
          </div>
        ))}
      </div>
      <div style={{ ...card, left: 50, top: 190, width: 470, height: 340, padding: "16px 20px", ...rise(inn(t, 6500, 600), 20) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Total año 1 por rol (€)</span>
        <div style={{ display: "grid", gap: 18, marginTop: 22 }}>
          {roles.map((r, i) => (
            <div key={r.k} style={{ display: "grid", gridTemplateColumns: "80px 1fr 80px", alignItems: "center", gap: 10 }}>
              <b>{r.k}</b>
              <span style={{ display: "block", height: 30 }}>
                <i style={{ display: "block", height: 30, borderRadius: 8, width: `${(r.v / 70000) * 100 * ease.out(prog(t, 7000 + i * 300, 8500 + i * 300))}%`, background: i === 1 && ch ? BLUE : AMBER }} />
              </span>
              <b style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{n0(r.v)}</b>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 26, padding: "10px 12px", borderRadius: 12, border: `2px solid ${ch && t < 21500 ? BLUE : "#ebe9f4"}`, display: "flex", justifyContent: "space-between", opacity: inn(t, 17000, 400) }}>
          <span>Equipo!E6 · salario diseño</span>
          <b style={{ fontVariantNumeric: "tabular-nums" }}>{n0(sal)} €</b>
        </div>
      </div>
      <div style={{ ...card, left: 550, top: 190, width: 680, height: 340, padding: "16px 20px", ...rise(inn(t, 7200, 600), 20) }}>
        <span className="axr-vs__card-kicker" style={{ color: AMBER }}>Flujo de caja · 12 meses</span>
        <div style={{ height: 220, marginTop: 18, display: "flex", alignItems: "flex-end", gap: 12, borderBottom: "2px solid #e4e2ef", padding: "0 6px" }}>
          {months.map((v, i) => (
            <div key={i} style={{ flex: 1, display: "grid", justifyItems: "center", gap: 4 }}>
              {i === 0 && <small style={{ fontWeight: 800, color: RED, opacity: inn(t, 12000, 400), whiteSpace: "nowrap" }}>{n0(v)} €</small>}
              <i style={{ display: "block", width: "100%", height: (v / 20000) * 190 * ease.out(prog(t, 8000 + i * 120, 9200 + i * 120)), borderRadius: "6px 6px 0 0", background: i === 0 ? "#e4462f" : "#c9c4dc" }} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12, padding: "6px 6px 0", fontSize: 11, color: MUTED }}>
          {months.map((_, i) => (
            <span key={i} style={{ flex: 1, textAlign: "center" }}>
              M{i + 1}
            </span>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED, opacity: inn(t, 12500, 400) }}>Mes 1 = recurrente / 12 + selección (pago único). Resto de meses: {n0(mx)} €.</small>
      </div>
      <Toast t={t} at={20200} until={23500} x={520} y={550} tone="ok">
        ✓ Recalculado: diseño, total, % y flujo de caja
      </Toast>
      <Cursor
        t={t}
        path={[
          [16800, [700, 620]],
          [17500, [440, 494]],
          [20500, [440, 494]],
          [21500, [640, 620]],
        ]}
        clicks={[17600]}
        hidden={t < 16800 || t > 22000}
      />
      <Turn t={t} at={22000} min={3} />
    </div>
  );
}

// ── 21 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { ext: "XLSX", k: "Modelo de coste", v: "6 pestañas con fórmulas" },
    { ext: "CSV", k: "Roles", v: "Listos para importar" },
    { ext: "PDF", k: "Matriz", v: "Contractor o empleo" },
    { ext: "DOCX", k: "Presupuesto", v: "Solicitud al EOR" },
    { ext: "MD", k: "Prompt", v: "Auditoría con IA" },
  ];
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 13800, 14500);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" />
      <div style={{ position: "absolute", inset: 0, opacity: 1 - end }}>
        <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
          Lo que te llevas
        </h2>
        {items.map((it, i) => (
          <div key={it.k} style={{ position: "absolute", left: 70 + i * 232, top: 190, width: 212, padding: "20px 18px", borderRadius: 20, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.16)", display: "grid", gap: 8, ...pop(inn(t, 5000 + i * 350, 600)) }}>
            <FileGlyph ext={it.ext} size={44} />
            <b style={{ fontSize: 22 }}>{it.k}</b>
            <small style={{ color: "#d4cffa", fontSize: 15 }}>{it.v}</small>
          </div>
        ))}
        <div className="axr-vs__next" style={{ top: 420, ...rise(inn(t, 11000, 600), 24) }}>
          <small>Siguiente challenge</small>
          <b>Contrata talento internacional sin abrir una oficina →</b>
        </div>
      </div>
      <div className="axr-vs__tagline">
        {tag.map((w, i) => (
          <span key={w} style={rise(inn(t, 14500 + i * 500, 600), 30)}>
            {w}
          </span>
        ))}
        <em style={{ opacity: inn(t, 16000, 600) }}>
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
  descargas: Descargas,
  roles: Roles,
  supuestos: Supuestos,
  "calc-polonia": CalcPolonia,
  "calc-portugal": CalcPortugal,
  "pasar-datos": PasarDatos,
  formulas: Formulas,
  operativos: Operativos,
  contractor: Contractor,
  modalidad: Modalidad,
  proveedor: Proveedor,
  escenarios: Escenarios,
  divisa: Divisa,
  auditoria: Auditoria,
  errores: Errores,
  dashboard: Dashboard,
  cierre: Cierre,
};
