"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { COSTS, COUNTRIES, CRITERIA, FORMS, SCENARIO_WEIGHTS, SCORES } from "@/lib/challenges/videos/empresa-internacional";

// ══════════════════════════════════════════════════════════
//  Challenge 19 · Abre tu empresa internacional (PRO) · 21 escenas
//  El guion (tiempos y narración) está en
//  lib/challenges/videos/empresa-internacional.ts: los instantes de aquí van
//  atados a esos subtítulos.
//
//  ChatGPT, Google Sheets, la cuenta multidivisa y las webs oficiales se
//  dibujan con trazo propio y genérico: sin logotipos ni capturas. Las cifras
//  son las del caso inventado y coinciden con la hoja que se descarga
//  (scripts/challenges/empresa-internacional/build.py).
// ══════════════════════════════════════════════════════════

const AMBER = "#d97706";
const INK = "#161326";
const MUTED = "#6c6880";
const BLUE = "#1a73e8";
const CHAT = "#10a37f";
const GREEN = "#0f9d8a";
const VIOLET = "#5b4bf5";
const BANK = "#2f7d32";

const W_BASE = SCENARIO_WEIGHTS.base as readonly number[];

function total(ci: number, w: readonly number[]): number {
  return SCORES.reduce((a, row, ri) => a + row[ci] * w[ri], 0) / 100;
}

function dec(n: number, d = 2): string {
  return n.toFixed(d).replace(".", ",");
}

function eur(n: number): string {
  return `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} €`;
}

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

function Chip({ tone, children, style }: { tone: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 9px", borderRadius: 999, background: `${tone}1f`, color: tone, fontWeight: 700, fontSize: 11.5, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

function Verify() {
  return <Chip tone="#8a5300">(verificar)</Chip>;
}

function Example({ x = 40, y = 640, dark }: { x?: number; y?: number; dark?: boolean }) {
  return (
    <span style={{ position: "absolute", left: x, top: y, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: dark ? "#b9b2ff" : MUTED }}>
      Ejemplo ficticio · cifras ilustrativas · no es asesoramiento
    </span>
  );
}

// ── Iconos propios ────────────────────────────────────────
function ChatGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <path d="M8 8h24a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4H18l-7 6v-6H8a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z" fill="#e7f6f1" stroke={CHAT} strokeWidth="2" />
      <path d="M20 12l1.6 4.4L26 18l-4.4 1.6L20 24l-1.6-4.4L14 18l4.4-1.6z" fill={CHAT} />
    </svg>
  );
}

function SearchGlyph({ size = 40, color = "#20808d" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill={`${color}18`} stroke={color} strokeWidth="2" />
      <circle cx="18" cy="18" r="7" fill="none" stroke={color} strokeWidth="2.4" />
      <path d="M23 23l7 7" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

function SparkGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill="#eef3ff" stroke="#4f8cff" strokeWidth="2" />
      <path d="M20 9c1 6 4.6 9.8 11 11-6.4 1.2-10 5-11 11-1-6-4.6-9.8-11-11 6.4-1.2 10-5 11-11z" fill="#6a8dff" />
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

function BankGlyph({ size = 40, color = BANK }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill={`${color}18`} stroke={color} strokeWidth="2" />
      <path d="M9 16l11-6 11 6M11 17v10M17 17v10M23 17v10M29 17v10M9 29h22" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function GovGlyph({ size = 40, color = VIOLET }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill={`${color}14`} stroke={color} strokeWidth="2" />
      <path d="M12 30V18M20 30V18M28 30V18M9 31h22M9 16h22L20 9z" stroke={color} strokeWidth="2" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

function FileGlyph({ ext, color, size = 46 }: { ext: string; color: string; size?: number }) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 40 48" aria-hidden>
      <path d="M6 2h20l10 10v32a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fff" stroke={color} strokeWidth="2" />
      <path d="M26 2v10h10" fill="none" stroke={color} strokeWidth="2" />
      <rect x="4" y="28" width="32" height="12" rx="2" fill={color} />
      <text x="20" y="37" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff">
        {ext}
      </text>
    </svg>
  );
}

// ── Hoja de cálculo genérica ──────────────────────────────
const TABS = ["Instrucciones", "Perfil", "Supuestos", "Coste3", "Matriz", "Escenarios", "Fuentes", "Dashboard"];
const LETTERS = "ABCDEFGHIJ";
type SRow = { cells: ReactNode[]; bg?: (string | undefined)[]; bold?: boolean; hl?: boolean };

function Sheet({
  widths,
  head,
  rows,
  sel,
  fxRef,
  fx,
  num = [],
  tab,
  rh = 34,
  hr = 36,
  inputCols = [],
  inputRows,
}: {
  widths: number[];
  head: ReactNode[];
  rows: SRow[];
  sel?: [number, number];
  fxRef?: string;
  fx?: ReactNode;
  num?: number[];
  tab: string;
  rh?: number;
  hr?: number;
  inputCols?: number[];
  inputRows?: number[];
}) {
  const RN = 36;
  const CH = 22;
  const xAt = (c: number) => RN + widths.slice(0, c).reduce((a, b) => a + b, 0);
  const yAt = (r: number) => CH + (r === 0 ? 0 : hr + (r - 1) * rh);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", fontSize: 13, display: "flex", flexDirection: "column" }}>
      <div style={{ height: 44, flex: "none", display: "flex", alignItems: "center", gap: 12, padding: "0 14px", borderBottom: "1px solid #e2e3e3" }}>
        <SheetsGlyph size={24} />
        <div style={{ display: "grid" }}>
          <b style={{ fontSize: 14, fontWeight: 500 }}>matriz-pais-nomada-code.xlsx</b>
          <span style={{ fontSize: 11, color: "#5f6368" }}>Archivo · Editar · Ver · Insertar · Formato · Datos · Herramientas</span>
        </div>
        <span style={{ marginLeft: "auto", padding: "5px 14px", borderRadius: 999, background: "#c2e7ff", fontSize: 12, fontWeight: 600 }}>Compartir</span>
      </div>
      <div style={{ height: 30, flex: "none", display: "flex", alignItems: "center", gap: 10, padding: "0 10px", borderBottom: "1px solid #e2e3e3" }}>
        <span style={{ width: 48, padding: "2px 6px", border: "1px solid #dadce0", borderRadius: 4, fontSize: 12 }}>{fxRef ?? ""}</span>
        <i style={{ color: "#80868b" }}>fx</i>
        <span style={{ fontFamily: "var(--axr-code, monospace)", fontSize: 12.5, whiteSpace: "nowrap", overflow: "hidden" }}>{fx}</span>
      </div>
      <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>
        <div style={{ display: "flex", height: CH, background: "#f8f9fa", borderBottom: "1px solid #e2e3e3", color: "#5f6368", fontSize: 11 }}>
          <div style={{ width: RN, flex: "none", borderRight: "1px solid #e2e3e3" }} />
          {widths.map((w, c) => (
            <div key={c} style={{ width: w, flex: "none", textAlign: "center", lineHeight: `${CH}px`, borderRight: "1px solid #e2e3e3" }}>
              {LETTERS[c]}
            </div>
          ))}
        </div>
        {[{ cells: head, bold: true } as SRow, ...rows].map((row, r) => (
          <div key={r} style={{ display: "flex", height: r === 0 ? hr : rh, borderBottom: "1px solid #e2e3e3", background: r === 0 ? "#5b4bf5" : row.hl ? "#fff4dc" : "#fff", color: r === 0 ? "#fff" : undefined, fontWeight: row.bold ? 700 : 400 }}>
            <div style={{ width: RN, flex: "none", textAlign: "center", alignSelf: "center", color: r === 0 ? "#d9d5ff" : "#5f6368", fontSize: 11, fontWeight: 400 }}>{r + 3}</div>
            {widths.map((w, c) => {
              const isIn = r > 0 && inputCols.includes(c) && (!inputRows || inputRows.includes(r));
              return (
                <div
                  key={c}
                  style={{
                    width: w,
                    flex: "none",
                    padding: "0 8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: num.includes(c) && r > 0 ? "center" : "flex-start",
                    borderRight: "1px solid #e2e3e3",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    fontSize: r === 0 ? 12 : 13,
                    background: row.bg?.[c] ?? (isIn ? "#fff4dc" : undefined),
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {row.cells[c] ?? ""}
                </div>
              );
            })}
          </div>
        ))}
        {sel && (
          <div style={{ position: "absolute", left: xAt(sel[1]) - 1, top: yAt(sel[0]) - 1, width: widths[sel[1]] + 2, height: (sel[0] === 0 ? hr : rh) + 2, border: `2px solid ${BLUE}`, pointerEvents: "none" }}>
            <i style={{ position: "absolute", right: -4, bottom: -4, width: 7, height: 7, background: BLUE, border: "1px solid #fff" }} />
          </div>
        )}
      </div>
      <div style={{ height: 30, flex: "none", display: "flex", alignItems: "stretch", gap: 2, padding: "0 8px", background: "#f8f9fa", borderTop: "1px solid #e2e3e3", fontSize: 11.5 }}>
        {TABS.map((x) => (
          <span key={x} style={{ display: "flex", alignItems: "center", padding: "0 10px", background: x === tab ? "#e1f0e7" : undefined, color: x === tab ? "#137333" : "#5f6368", fontWeight: x === tab ? 700 : 500, borderBottom: x === tab ? "3px solid #137333" : "3px solid transparent" }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

const HEAT = ["", "#f8d7d3", "#fbe5cf", "#fdf3c4", "#dcefd9", "#bfe5c6"];
const MW = [250, 56, 86, 86, 86, 96, 300];

function matrixRows({ t, w, shown, heat, totals, ranks, hlRow, sumOk = true }: { t: number; w: readonly number[]; shown: (ci: number, ri: number) => boolean; heat: number; totals?: number; ranks?: number; hlRow?: number; sumOk?: boolean }): SRow[] {
  const notes = ["Sede de dirección en Valencia (art. 8 LIS)", "=Coste3!F4 · se calcula", "SL desde 1 € de capital", "LLC cobra USD nativo; resto con Wise", "Clientes UE vs. clientes EE. UU.", "OÜ 100 % digital"];
  const rows: SRow[] = CRITERIA.map((c, ri) => ({
    cells: [
      c.k,
      String(w[ri]),
      ...COUNTRIES.map((_, ci) => (shown(ci, ri) ? String(SCORES[ri][ci]) : "")),
      <span key="n" style={{ fontSize: 11.5, color: MUTED, display: "flex", gap: 6, alignItems: "center" }}>
        {notes[ri]} {ri === 0 || ri === 2 ? <Verify /> : null}
      </span>,
    ],
    bg: [undefined, undefined, ...COUNTRIES.map((_, ci) => (shown(ci, ri) && heat > 0 ? HEAT[SCORES[ri][ci]] : ri === 1 ? "#eef0ff" : undefined))],
    hl: hlRow === ri,
  }));
  const tot = COUNTRIES.map((_, ci) => total(ci, w));
  const order = [...tot].sort((a, b) => b - a);
  const sum = w.reduce((a, b) => a + b, 0);
  rows.push({
    cells: ["Suma de pesos", String(sum), <span key="ok" style={{ color: sum === 100 && sumOk ? "#137333" : "#b3261e", fontWeight: 800 }}>{sum === 100 && sumOk ? "OK" : "≠ 100"}</span>],
    bold: true,
    bg: [undefined, sum === 100 && sumOk ? "#dcefd9" : "#f8d7d3"],
  });
  rows.push({
    cells: ["Nota ponderada (sobre 5)", "", ...COUNTRIES.map((_, ci) => (totals !== undefined && t > totals + ci * 450 ? dec(tot[ci]) : ""))],
    bold: true,
    bg: [undefined, undefined, ...COUNTRIES.map((_, ci) => (totals !== undefined && t > totals + ci * 450 ? "#eef0ff" : undefined))],
  });
  rows.push({
    cells: ["Puesto", "", ...COUNTRIES.map((_, ci) => (ranks !== undefined && t > ranks ? `${order.indexOf(tot[ci]) + 1}.º` : ""))],
    bold: true,
    bg: [undefined, undefined, ...COUNTRIES.map((_, ci) => (ranks !== undefined && t > ranks && order.indexOf(tot[ci]) === 0 ? "#bfe5c6" : undefined))],
  });
  return rows;
}

// ── ChatGPT (recreación genérica) ─────────────────────────
function ChatShell({ children, input, focus, project = true }: { children: ReactNode; input: ReactNode; focus?: boolean; project?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: INK }}>
      <aside style={{ width: 210, flex: "none", padding: "14px 12px", background: "#f9f9f9", display: "grid", alignContent: "start", gap: 8, fontSize: 13 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700 }}>
          <ChatGlyph size={22} /> Nuevo chat
        </span>
        <span style={{ color: "#55546a" }}>Buscar chats</span>
        <small style={{ color: "#8a8597", marginTop: 8, fontWeight: 700 }}>Proyectos</small>
        {project && (
          <span style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 8px", borderRadius: 8, background: "#ececf1", fontWeight: 600 }}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              <path d="M2 4h4l1.5 1.5H14v7.5H2z" fill="none" stroke="#55546a" strokeWidth="1.4" />
            </svg>
            País de la empresa
          </span>
        )}
        <span style={{ color: "#55546a", paddingLeft: 8 }}>+ Nuevo proyecto</span>
        <small style={{ color: "#8a8597", marginTop: 8, fontWeight: 700 }}>Chats</small>
        {["Investigación 4 países", "Notas para la matriz", "Abogado del diablo"].map((x) => (
          <span key={x} style={{ color: "#55546a", paddingLeft: 8, whiteSpace: "nowrap", overflow: "hidden" }}>
            {x}
          </span>
        ))}
      </aside>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ height: 42, flex: "none", display: "flex", alignItems: "center", gap: 10, padding: "0 20px", fontWeight: 600, color: "#55546a" }}>
          ChatGPT <span style={{ color: "#a4a1b3" }}>›</span> País de la empresa
        </div>
        <div style={{ flex: 1, overflow: "hidden", padding: "4px 40px", display: "flex", flexDirection: "column", gap: 12, position: "relative" }}>{children}</div>
        <div style={{ margin: "0 40px 14px", minHeight: 50, padding: "10px 16px", borderRadius: 24, border: `1.5px solid ${focus ? CHAT : "#e3e3e8"}`, boxShadow: "0 4px 14px rgba(0,0,0,.06)", fontSize: 13, lineHeight: 1.4 }}>{input}</div>
      </div>
    </div>
  );
}

function UserMsg({ children, p }: { children: ReactNode; p: number }) {
  return <div style={{ alignSelf: "flex-end", maxWidth: "76%", padding: "10px 16px", borderRadius: 18, background: "#f1f1f4", fontSize: 12.5, lineHeight: 1.45, whiteSpace: "pre-wrap", ...rise(p, 8) }}>{children}</div>;
}

function Cite({ children }: { children: ReactNode }) {
  return <span style={{ display: "inline-block", padding: "1px 8px", margin: "0 2px", borderRadius: 999, background: "#f0f0f3", color: "#45434f", fontSize: 11, fontWeight: 600 }}>{children}</span>;
}

// ══════════════════════════════════════════════════════════
//  Escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Abre tu empresa internacional: elige el país adecuado".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#ei-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="ei-ring" x1="0" x2="1">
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
        <h1 style={{ fontSize: 54 }}>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 140, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills">
          {["Matriz", "Coste a 3 años", "Fuentes oficiales"].map((p, i) => (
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
  const rows = matrixRows({ t, w: W_BASE, shown: (ci, ri) => t > 5200 + (ci * 6 + ri) * 50, heat: 1, totals: 7600, ranks: 9400 });
  const badges = [
    { at: 10500, icon: <SheetsGlyph size={30} />, b: "Coste a 3 años", s: "España 6.990 € · Irlanda 15.510 €" },
    { at: 12000, icon: <SheetsGlyph size={30} />, b: "3 escenarios", s: "España gana 2 de 3" },
    { at: 13500, icon: <GovGlyph size={30} />, b: "18 fuentes oficiales", s: "con URL y fecha" },
    { at: 16500, icon: <FileGlyph ext="DOCX" color="#2b579a" size={26} />, b: "Guion de asesoría", s: "20 preguntas · 6 bloques" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={40} w={850} h={540} url="docs.google.com/spreadsheets · Matriz" style={rise(inn(t, 0, 700), 40)}>
        <Sheet tab="Matriz" widths={[230, 50, 80, 80, 80, 90, 220]} head={["Criterio", "Peso", ...COUNTRIES, "Por qué"]} rows={rows} num={[1, 2, 3, 4, 5]} sel={t > 7600 ? [8, 2] : undefined} fxRef={t > 7600 ? "C11" : "A3"} fx={t > 7600 ? "=SUMPRODUCT($B$4:$B$9,C4:C9)/100" : "Criterio"} />
      </AppWindow>
      {badges.map((x, i) => (
        <div key={x.b} className="axr-vs__badge" style={{ left: 920, top: 70 + i * 118, width: 320, ...pop(inn(t, x.at, 520)) }}>
          {x.icon}
          <span>
            <b>{x.b}</b>
            <small>{x.s}</small>
          </span>
          <i>✓</i>
        </div>
      ))}
      <Spot t={t} at={9600} until={14000} x={40 + 36 + 280} y={40 + 40 + 74 + 22 + 36 + 34 * 7} w={336} h={34} />
      <Example x={40} y={600} dark />
    </div>
  );
}

// ── 03 · Comparativa de herramientas ──────────────────────
function Comparativa({ t }: SceneProps) {
  const cols = [
    { name: "ChatGPT", icon: <ChatGlyph size={34} />, pick: true, vals: ["✓ informe con citas", "✓ con archivos e instrucciones", "✓ cupo limitado", "Plus 23 €/mes"] },
    { name: "Perplexity", icon: <SearchGlyph size={34} />, vals: ["✓ cada frase con enlace", "✓ Spaces", "✓ búsquedas limitadas", "Pro 20 USD/mes"] },
    { name: "Gemini", icon: <SparkGlyph size={34} />, vals: ["✓ exporta a Docs", "✓ Gems", "✓ uso limitado", "Google AI Pro"] },
  ];
  const rowsL = ["Investigación profunda", "Proyecto con tus reglas", "Plan gratuito", "Plan de pago"];
  const jobs = [
    { j: "Investigar", p: "ChatGPT", icon: <ChatGlyph size={26} />, at: 16500 },
    { j: "Matriz y costes", p: "Google Sheets", icon: <SheetsGlyph size={26} />, at: 17300 },
    { j: "Cobrar EUR y USD", p: "Wise Business", icon: <BankGlyph size={26} />, at: 18100 },
    { j: "Constituir", p: "Vía oficial del ganador", icon: <GovGlyph size={26} />, at: 21000 },
  ];
  const win = inn(t, 9500, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 90, top: 34, width: 1100, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker">Investigar con fuentes · 3 opciones</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 30, letterSpacing: "-0.03em" }}>La mejor herramienta para cada trabajo</h3>
      </div>
      <div style={{ position: "absolute", left: 90, top: 118, width: 1100, borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", overflow: "hidden", ...rise(inn(t, 4500, 600), 20) }}>
        <div style={{ display: "grid", gridTemplateColumns: "230px repeat(3, 1fr)", fontSize: 14 }}>
          <span />
          {cols.map((c) => (
            <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 18px", background: c.pick && win > 0.5 ? "#e7f6f1" : "#fafafe", borderLeft: "1px solid #efeef5", position: "relative" }}>
              {c.icon}
              <b style={{ fontSize: 17 }}>{c.name}</b>
              {c.pick && <Chip tone={GREEN} style={{ marginLeft: "auto", ...pop(win) }}>La elegida</Chip>}
            </div>
          ))}
          {rowsL.map((r, ri) => (
            <div key={r} style={{ display: "contents" }}>
              <span style={{ padding: "11px 18px", borderTop: "1px solid #efeef5", fontWeight: 700, color: "#45434f", ...rise(inn(t, 5200 + ri * 500), 8) }}>{r}</span>
              {cols.map((c) => (
                <span key={c.name} style={{ padding: "11px 18px", borderTop: "1px solid #efeef5", borderLeft: "1px solid #efeef5", background: c.pick && win > 0.5 ? "#f3fbf8" : undefined, color: "#45434f", ...rise(inn(t, 5400 + ri * 500), 8) }}>
                  {c.vals[ri]}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div style={{ padding: "12px 18px", borderTop: "1px solid #efeef5", fontSize: 13.5, color: "#3c3a48", background: "#fbfbfe", opacity: inn(t, 10500, 500) }}>
          <b>Por qué ChatGPT:</b> la investigación profunda devuelve un informe citado y el Proyecto guarda tus reglas («sin asesoramiento», «verificar») y tu hoja. Perplexity, para contrastar.
        </div>
      </div>
      <div style={{ position: "absolute", left: 90, top: 420, width: 1100, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {jobs.map((x) => (
          <div key={x.j} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...pop(inn(t, x.at, 500)) }}>
            {x.icon}
            <span style={{ display: "grid" }}>
              <small style={{ color: MUTED, fontSize: 12 }}>{x.j}</small>
              <b style={{ fontSize: 14.5 }}>{x.p}</b>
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
    { icon: <ChatGlyph size={30} />, title: "ChatGPT · cuenta gratuita", url: "auth.openai.com/create-account", at: 4000 },
    { icon: <SheetsGlyph size={30} />, title: "Google Sheets", url: "sheets.new", at: 9500 },
    { icon: <GovGlyph size={30} />, title: "Agencia Tributaria · BOE", url: "sede.agenciatributaria.gob.es · boe.es", at: 14000 },
    { icon: <GovGlyph size={30} color="#0a6ebd" />, title: "e-Residency · Delaware · IRS", url: "e-resident.gov.ee · corp.delaware.gov · irs.gov", at: 15200 },
    { icon: <BankGlyph size={30} />, title: "Wise Business (sólo mirar)", url: "wise.com/register/?profileType=BUSINESS", at: 19000 },
    { icon: <GovGlyph size={30} color={AMBER} />, title: "PAE electrónico (sólo mirar)", url: "paeelectronico.es → Crea tu empresa por ti mismo", at: 20200 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={{ left: 170, top: 30, width: 940, padding: "26px 34px", ...rise(inn(t, 0, 600), 30) }}>
        <span className="axr-vs__card-kicker">Preparación · enlaces y cuentas</span>
        <h3 style={{ margin: "4px 0 16px" }}>Abre estas seis pestañas</h3>
        <ul style={{ gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={{ padding: "12px 14px", ...rise(inn(t, 400 + i * 200), 12) }} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                {it.icon}
                <span>
                  <b style={{ fontSize: 16 }}>{it.title}</b>
                  <small style={{ fontSize: 12.5, fontFamily: "var(--axr-code, monospace)" }}>{it.url}</small>
                </span>
              </li>
            );
          })}
        </ul>
        <p style={{ margin: "16px 0 0", fontSize: 13.5, color: MUTED, opacity: inn(t, 6000, 500) }}>
          La investigación profunda del plan gratuito tiene un cupo mensual: úsala para el informe de los cuatro países y el resto, en chat normal.
        </p>
      </div>
      <Cursor
        t={t}
        path={[
          [1500, [900, 640]],
          [3800, [234, 162]],
          [9300, [234, 162]],
          [9700, [676, 162]],
          [13800, [676, 162]],
          [14200, [234, 236]],
          [15000, [676, 236]],
          [18800, [676, 236]],
          [19200, [234, 315]],
          [20000, [676, 315]],
          [23000, [760, 520]],
        ]}
        clicks={[4000, 9700, 14200, 15200, 19200, 20200]}
      />
    </div>
  );
}

// ── 05 · Descargables ─────────────────────────────────────
function Descargables({ t }: SceneProps) {
  const files = [
    { ext: "XLSX", color: "#1e7e45", name: "matriz-pais-nomada-code.xlsx", use: "8 pestañas · se usa en casi todo", at: 3500 },
    { ext: "MD", color: "#4b4860", name: "prompts-investigacion-pais.md", use: "Proyecto y 4 prompts", at: 7500 },
    { ext: "CSV", color: "#0b7a6b", name: "fuentes-oficiales.csv", use: "18 fuentes oficiales", at: 8300 },
    { ext: "PDF", color: "#c0392b", name: "rutas-constitucion-4-paises.pdf", use: "SL · OÜ · Ltd · LLC", at: 9100 },
    { ext: "DOCX", color: "#2b579a", name: "guion-reunion-asesoria.docx", use: "20 preguntas + resumen", at: 13000 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 50, ...rise(inn(t, 0)) }}>
        5 archivos <em>de verdad</em>
      </h2>
      {files.map((f, i) => (
        <div key={f.name} style={{ position: "absolute", left: 60 + i * 236, top: 190, width: 216, minHeight: 230, alignContent: "start", padding: "22px 16px", borderRadius: 20, background: "#fff", display: "grid", justifyItems: "center", gap: 10, textAlign: "center", boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(inn(t, f.at, 600)) }}>
          <FileGlyph ext={f.ext} color={f.color} size={52} />
          <b style={{ fontSize: 13, wordBreak: "break-all", color: INK }}>{f.name}</b>
          <small style={{ color: MUTED, fontSize: 12.5 }}>{f.use}</small>
          <span style={{ padding: "4px 12px", borderRadius: 999, background: "#e7f6f3", color: "#0b7a6b", fontSize: 12, fontWeight: 700 }}>↓ Descargar</span>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 470, textAlign: "center", color: "#d4cffa", fontSize: 17, ...rise(inn(t, 4500, 500)) }}>
        En Google Drive: <b style={{ color: "#fff" }}>Nuevo → Subir archivo → Abrir con Google Sheets</b>. Fórmulas, validaciones y gráficos se conservan.
      </div>
    </div>
  );
}

// ── 06 · Perfil ───────────────────────────────────────────
const PERFIL_ROWS: [string, string][] = [
  ["Actividad", "Consultora de software B2B (ejemplo ficticio)"],
  ["Dónde vive cada persona socia", "Lucía Ferrer: Valencia · Diego Salas: Ciudad de México"],
  ["Desde dónde se dirige", "Decisiones a medias; cuenta y contratos desde Valencia"],
  ["Clientes y moneda", "55 % Europa (EUR) · 45 % EE. UU. (USD)"],
  ["Facturación prevista año 1", "180.000 €"],
  ["Cómo cobráis", "SEPA, ACH/wire y pasarela de pago"],
  ["Contratación prevista", "Dos contractors en Latinoamérica el año 2"],
  ["Presupuesto anual máximo", "3.000 €"],
  ["Países candidatos", "España SL · Estonia OÜ · Irlanda Ltd · EE. UU. LLC"],
];

function Perfil({ t }: SceneProps) {
  const starts = [1200, 4600, 6800, 8800, 11000, 12200, 13600, 15000, 16200];
  const cur = starts.findIndex((s, i) => t >= s && (i === starts.length - 1 || t < starts[i + 1]));
  const rows: SRow[] = PERFIL_ROWS.map(([q, a], i) => ({
    cells: [
      q,
      <span key="a">
        {typed(a, t, starts[i], 46)}
        {i === cur && !typingDone(a, t, starts[i], 46) && <Caret t={t} color={BLUE} />}
      </span>,
    ],
    bold: false,
    hl: i === 2 && t > 6800,
  }));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={900} h={540} url="docs.google.com/spreadsheets · Perfil" style={rise(inn(t, 0, 600), 30)}>
        <Sheet tab="Perfil" widths={[260, 560]} head={["Pregunta", "Respuesta"]} rows={rows} inputCols={[1]} rh={36} sel={cur >= 0 ? [cur + 1, 1] : undefined} fxRef={cur >= 0 ? `B${cur + 4}` : "B4"} fx={cur >= 0 ? PERFIL_ROWS[cur][1] : ""} />
      </AppWindow>
      <div className="axr-vs__rule" style={{ left: 990, top: 120, bottom: "auto", width: 250, ...pop(inn(t, 7200, 500)) }}>
        <b>La fila clave</b>
        Quién decide, quién firma y desde qué ciudad se gestiona la cuenta.
      </div>
      <div style={{ position: "absolute", left: 990, top: 320, width: 250, display: "grid", gap: 10 }}>
        {[
          { n: "Lucía Ferrer", c: "Valencia · ES", col: "#7b5cff", at: 4600 },
          { n: "Diego Salas", c: "Ciudad de México · MX", col: "#e4462f", at: 5400 },
        ].map((p) => (
          <div key={p.n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.14)", ...pop(inn(t, p.at, 500)) }}>
            <span style={{ display: "grid", placeItems: "center", width: 34, height: 34, borderRadius: "50%", background: p.col, color: "#fff", fontWeight: 800, fontSize: 13 }}>
              {p.n.split(" ").map((w) => w[0]).join("")}
            </span>
            <span style={{ display: "grid" }}>
              <b style={{ fontSize: 14 }}>{p.n}</b>
              <small style={{ color: MUTED }}>{p.c}</small>
            </span>
          </div>
        ))}
        <small style={{ color: MUTED, fontSize: 11.5, opacity: inn(t, 5600, 400) }}>Personas y empresa inventadas.</small>
      </div>
      {t > 19500 && <Turn t={t} at={19500} min={4} />}
    </div>
  );
}

// ── 07 · Las tres capas ───────────────────────────────────
function DireccionEfectiva({ t }: SceneProps) {
  const layers = [
    { k: "1 · Dónde se registra", v: "Tallin · Dublín · Delaware · Valencia", note: "El país del registro mercantil", col: "#4f8cff", at: 5000 },
    { k: "2 · Desde dónde se dirige", v: "Valencia", note: "Quién decide, firma y gestiona la cuenta", col: AMBER, at: 7000 },
    { k: "3 · Dónde viven las socias", v: "Valencia · Ciudad de México", note: "Cada una tributa en su país", col: "#e4462f", at: 9000 },
  ];
  const law = inn(t, 11000, 600);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 40, ...rise(inn(t, 0)) }}>
        La regla de las <em>tres capas</em>
      </h2>
      {layers.map((l, i) => (
        <div key={l.k} style={{ position: "absolute", left: 90 + i * 34, top: 140 + i * 120, width: 620, padding: "18px 22px", borderRadius: 18, background: "#fff", color: INK, borderLeft: `8px solid ${l.col}`, boxShadow: "0 20px 50px rgba(0,0,0,.35)", ...rise(inn(t, l.at, 600), 24) }}>
          <small style={{ color: l.col, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", fontSize: 12 }}>{l.k}</small>
          <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em", margin: "2px 0" }}>{l.v}</div>
          <small style={{ color: MUTED, fontSize: 14 }}>{l.note}</small>
        </div>
      ))}
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }} aria-hidden>
        <path d="M770 330 C 820 330, 830 300, 870 300" stroke="#ffb547" strokeWidth="3" fill="none" strokeDasharray="8 8" strokeDashoffset={-t / 30} opacity={law} />
      </svg>
      <div style={{ position: "absolute", left: 880, top: 170, width: 330, padding: "22px", borderRadius: 20, background: "#fff4dc", color: INK, boxShadow: "0 20px 50px rgba(0,0,0,.35)", ...pop(law) }}>
        <small style={{ fontWeight: 800, color: "#8a5300", letterSpacing: "0.08em", textTransform: "uppercase" }}>Ley 27/2014 · art. 8</small>
        <p style={{ margin: "8px 0 10px", fontSize: 17, lineHeight: 1.35, fontWeight: 600 }}>Es residente en España la entidad que tenga aquí su <b>sede de dirección efectiva</b>, aunque se haya registrado fuera.</p>
        <small style={{ color: "#6a5f2e", fontSize: 13 }}>Fuente: boe.es · BOE-A-2014-12328. Cómo aplica a tu caso: confírmalo con tu asesoría.</small>
      </div>
      <div style={{ position: "absolute", left: 880, top: 430, width: 330, fontSize: 15, color: "#d4cffa", lineHeight: 1.4, ...rise(inn(t, 17500, 500)) }}>
        Consecuencia práctica: si diriges desde España, <b style={{ color: "#fff" }}>suma una asesoría española</b> a cada opción extranjera.
      </div>
    </div>
  );
}

// ── 08 · Pesos ────────────────────────────────────────────
function Pesos({ t }: SceneProps) {
  const at = [5600, 7200, 8000, 10400, 12000, 12800];
  const w = W_BASE.map((x, i) => (t > at[i] ? x : 0));
  const sum = w.reduce((a, b) => a + b, 0);
  const shown = at.filter((a) => t > a).length;
  const typing = [99, 99, 99, 99, 99, 99].map((_, i) => t > at[i] - 600 && t <= at[i]);
  const rows = matrixRows({ t, w, shown: () => false, heat: 0, sumOk: true });
  const cur = Math.min(5, Math.max(0, typing.findIndex(Boolean) >= 0 ? typing.findIndex(Boolean) : shown - 1));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={960} h={540} url="docs.google.com/spreadsheets · Matriz" style={rise(inn(t, 0, 600), 30)}>
        <Sheet tab="Matriz" widths={[250, 60, 80, 80, 80, 90, 230]} head={["Criterio", "Peso", ...COUNTRIES, "Por qué"]} rows={rows.slice(0, 7)} num={[1, 2, 3, 4, 5]} inputCols={[1]} inputRows={[1, 2, 3, 4, 5, 6]} sel={t > 15000 ? [7, 1] : t > 5000 ? [cur + 1, 1] : undefined} fxRef={t > 15000 ? "B10" : `B${cur + 4}`} fx={t > 15000 ? "=SUM(B4:B9)" : t > 5000 ? String(W_BASE[cur]) : ""} />
      </AppWindow>
      <Spot t={t} at={10000} until={14500} x={60 + 36 + 250} y={36 + 40 + 74 + 22 + 36} w={60} h={34 * 4} />
      <Spot t={t} at={15000} until={18500} x={60 + 36 + 250} y={36 + 40 + 74 + 22 + 36 + 34 * 6} w={60} h={34} />
      <div style={{ position: "absolute", left: 1045, top: 100, width: 200, display: "grid", gap: 12 }}>
        <div style={{ padding: 16, borderRadius: 16, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.14)", ...pop(inn(t, 5000, 500)) }}>
          <small style={{ color: MUTED }}>Validación de datos</small>
          <b style={{ display: "block", fontSize: 15 }}>Número entero entre 0 y 100</b>
          <small style={{ color: "#b3261e" }}>Rechazar la entrada si no</small>
        </div>
        <div style={{ padding: 16, borderRadius: 16, background: sum === 100 ? "#dcefd9" : "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.14)", ...pop(inn(t, 15000, 500)) }}>
          <small style={{ color: MUTED }}>B10 · suma</small>
          <b style={{ display: "block", fontSize: 34, color: sum === 100 ? "#137333" : INK }}>{sum}</b>
          <small>{sum === 100 ? "OK" : "faltan " + (100 - sum)}</small>
        </div>
      </div>
      {t > 18500 && <Turn t={t} at={18500} min={3} />}
    </div>
  );
}

// ── 09 · Investigación profunda ───────────────────────────
const INSTR = "Sin asesoramiento legal ni fiscal · cada dato con su fuente oficial y URL · marca (verificar) · separa registro, dirección y residencia de las socias · cifras con moneda y fecha";
const PROMPT_SHORT = "Compara España SL, Estonia OÜ, Irlanda Ltd y EE. UU. LLC para este perfil: socias en Valencia y CDMX, dirigida desde Valencia, clientes 55 % UE / 45 % EE. UU. Seis criterios, importes oficiales con URL y fecha…";

function DeepResearch({ t }: SceneProps) {
  const modal = window_(t, 4300, 11200, 400);
  const menu = window_(t, 15000, 18800, 300);
  const plan = inn(t, 23500, 600);
  const sentAt = 22600;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={1160} h={560} url="chatgpt.com/g/país-de-la-empresa" style={rise(inn(t, 0, 600), 30)}>
        <ChatShell
          focus={t > 19000 && t < sentAt}
          input={
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ display: "grid", placeItems: "center", width: 26, height: 26, borderRadius: "50%", border: "1.5px solid #c9c8d3", fontWeight: 700, color: "#55546a", flex: "none" }}>+</span>
              {t > 18800 && t < sentAt + 600 ? <Chip tone={CHAT}>Investigación profunda ✕</Chip> : null}
              <span style={{ color: t > 19000 && t < sentAt ? INK : "#9a96ae", overflow: "hidden", whiteSpace: "nowrap" }}>
                {t > 19000 && t < sentAt ? typed(PROMPT_SHORT, t, 19000, 70) : "Pregunta lo que quieras"}
                {t > 19000 && t < sentAt && <Caret t={t} color={CHAT} />}
              </span>
            </div>
          }
        >
          <div style={{ display: "flex", gap: 10, ...rise(inn(t, 11000, 500), 8) }}>
            <Chip tone={VIOLET}>Archivo del proyecto: matriz-pais-nomada-code.xlsx</Chip>
            <Chip tone={MUTED}>Instrucciones activas</Chip>
          </div>
          {t > sentAt && <UserMsg p={inn(t, sentAt, 400)}>{PROMPT_SHORT}</UserMsg>}
          {plan > 0 && (
            <div style={{ alignSelf: "flex-start", width: "82%", padding: "14px 18px", borderRadius: 16, border: "1px solid #e3e3e8", background: "#fff", ...rise(plan, 10) }}>
              <b style={{ fontSize: 14 }}>Plan de investigación</b>
              <ol style={{ margin: "8px 0 10px", paddingLeft: 18, fontSize: 12.5, lineHeight: 1.6, color: "#3c3a48" }}>
                <li>Residencia fiscal por sede de dirección efectiva en ES, EE, IE y EE. UU.</li>
                <li>Tasas de constitución y costes anuales oficiales (registros, Delaware, e-Residency).</li>
                <li>Banca para no residentes y cobro en USD; credibilidad y gestión remota.</li>
                <li>Convenios de doble imposición España–México y España–EE. UU.</li>
              </ol>
              <span style={{ display: "inline-flex", gap: 10 }}>
                <span style={{ padding: "6px 14px", borderRadius: 999, background: INK, color: "#fff", fontSize: 12.5, fontWeight: 700 }}>Iniciar</span>
                <span style={{ padding: "6px 14px", borderRadius: 999, border: "1px solid #d8d7e0", fontSize: 12.5 }}>Editar plan</span>
              </span>
            </div>
          )}
          {menu > 0 && (
            <div style={{ position: "absolute", left: 40, bottom: 4, width: 280, padding: 8, borderRadius: 14, background: "#fff", boxShadow: "0 16px 40px rgba(0,0,0,.16)", border: "1px solid #ececf1", opacity: menu, fontSize: 13 }}>
              {["Añadir fotos y archivos", "Crear imagen", "Investigación profunda", "Búsqueda en la web", "Modo agente"].map((x) => (
                <div key={x} style={{ padding: "8px 10px", borderRadius: 8, background: x === "Investigación profunda" && t > 17200 ? "#e7f6f1" : undefined, fontWeight: x === "Investigación profunda" ? 700 : 400 }}>
                  {x}
                </div>
              ))}
            </div>
          )}
        </ChatShell>
      </AppWindow>
      {modal > 0 && (
        <div style={{ position: "absolute", left: 330, top: 120, width: 640, padding: "22px 26px", borderRadius: 18, background: "#fff", color: INK, boxShadow: "0 30px 80px rgba(0,0,0,.3)", zIndex: 10, opacity: modal, transform: `scale(${0.96 + modal * 0.04})` }}>
          <b style={{ fontSize: 18 }}>Instrucciones del proyecto</b>
          <small style={{ display: "block", color: MUTED, margin: "2px 0 10px" }}>¿Cómo puede ChatGPT ayudarte mejor en este proyecto?</small>
          <div style={{ minHeight: 120, padding: "12px 14px", borderRadius: 12, border: `1.5px solid ${CHAT}`, fontSize: 13.5, lineHeight: 1.5 }}>
            {typed(INSTR, t, 5200, 40)}
            {!typingDone(INSTR, t, 5200, 40) && <Caret t={t} color={CHAT} />}
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 12 }}>
            <span style={{ padding: "7px 16px", borderRadius: 999, background: INK, color: "#fff", fontSize: 13, fontWeight: 700 }}>Guardar</span>
          </div>
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [600, [700, 640]],
          [2000, [180, 192]],
          [4200, [180, 192]],
          [10200, [900, 410]],
          [11000, [900, 410]],
          [14600, [340, 556]],
          [15600, [340, 556]],
          [17000, [420, 432]],
          [18400, [420, 432]],
          [22400, [1160, 556]],
          [24400, [700, 470]],
          [26500, [362, 377]],
        ]}
        clicks={[2100, 10600, 15000, 17200, 22500, 26700]}
      />
    </div>
  );
}

// ── 10 · El informe ───────────────────────────────────────
function Informe({ t }: SceneProps) {
  const lines: { c: string; txt: ReactNode; at: number }[] = [
    { c: "España (SL)", at: 1200, txt: <>Tipo general del IS 25 %; 15 % para entidades de nueva creación en sus dos primeros periodos con base positiva <Cite>agenciatributaria.gob.es</Cite> <Verify /></> },
    { c: "España (SL)", at: 2600, txt: <>Residencia por sede de dirección efectiva, art. 8 LIS <Cite>boe.es</Cite></> },
    { c: "Estonia (OÜ)", at: 4500, txt: <>Registro 265 €; persona de contacto 200–400 €/año <Cite>e-resident.gov.ee</Cite>; 22/78 al distribuir <Cite>emta.ee</Cite></> },
    { c: "Irlanda (Ltd)", at: 6200, txt: <>12,5 % sobre rentas comerciales; requisito de director del EEE o bono <Cite>revenue.ie</Cite> <Cite>cro.ie</Cite> <Verify /></> },
    { c: "EE. UU. (LLC)", at: 7800, txt: <>Impuesto anual de Delaware: 300 USD <Cite>blog de formación</Cite> <Verify /></> },
    { c: "EE. UU. (LLC)", at: 9400, txt: <>LLC con dos socias: Form 1065 y K-1; transparente a efectos federales <Cite>irs.gov</Cite></> },
  ];
  const srcs = ["agenciatributaria.gob.es", "boe.es", "hacienda.gob.es", "e-resident.gov.ee", "emta.ee", "ariregister.rik.ee", "revenue.ie", "cro.ie", "irs.gov", "corp.delaware.gov", "stripe.com", "sat.gob.mx"];
  const tableAt = 16500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={860} h={560} url="chatgpt.com/g/país-de-la-empresa" style={rise(inn(t, 0, 600), 30)}>
        <ChatShell input={<span style={{ color: t > tableAt ? INK : "#9a96ae" }}>{t > tableAt ? typed("Ahora dame las notas de 1 a 5 en tabla para Matriz C4:F9 (sin el coste)", t, tableAt, 60) : "Pregunta lo que quieras"}</span>} focus={t > tableAt}>
          <div style={{ fontSize: 12, color: MUTED, ...rise(inn(t, 300), 6) }}>Investigación completada · 14 min · 47 fuentes</div>
          <b style={{ fontSize: 16, ...rise(inn(t, 600), 6) }}>Comparativa de 4 países para Nómada Code</b>
          <div style={{ display: "grid", gap: 8 }}>
            {lines.map((l, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: 10, fontSize: 12.5, lineHeight: 1.5, padding: "6px 10px", borderRadius: 10, background: i === 4 && t > 11500 ? "#fff4dc" : "#fafafc", ...rise(inn(t, l.at, 400), 8) }}>
                <b>{l.c}</b>
                <span>{l.txt}</span>
              </div>
            ))}
          </div>
        </ChatShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 920, top: 36, width: 320, height: 560, borderRadius: 16, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.16)", padding: "16px 18px", overflow: "hidden", ...rise(inn(t, 4500, 600), 20) }}>
        <b style={{ fontSize: 15 }}>Fuentes · 47</b>
        <div style={{ display: "grid", gap: 6, marginTop: 10 }}>
          {srcs.map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 8px", borderRadius: 8, background: "#f7f6fb", fontSize: 12.5, ...rise(inn(t, 4800 + i * 300, 300), 6) }}>
              <GovGlyph size={18} color={s !== "stripe.com" ? VIOLET : MUTED} />
              <span style={{ flex: 1 }}>{s}</span>
              {s !== "stripe.com" ? <Chip tone={GREEN}>oficial</Chip> : <Chip tone={MUTED}>empresa</Chip>}
            </div>
          ))}
        </div>
      </div>
      <Toast t={t} at={11500} until={16000} x={300} y={604}>
        Un dato sin fuente oficial: a la pestaña Fuentes
      </Toast>
    </div>
  );
}

// ── 11 · Fuentes ──────────────────────────────────────────
function Fuentes({ t }: SceneProps) {
  const fixed = t > 15200;
  const verified = t > 17200;
  const rows: SRow[] = [
    ["España", "Residencia por sede de dirección efectiva", "boe.es/…BOE-A-2014-12328", "2 dic. 2026", "Verificado"],
    ["España", "Tipo IS y entidades de nueva creación", "sede.agenciatributaria.gob.es/…", "2 dic. 2026", "Verificado"],
    ["Estonia", "Registro 265 € · contacto 200–400 €/año", "e-resident.gov.ee/start-a-company", "2 dic. 2026", "Verificado"],
    ["Estonia", "22/78 sobre beneficio distribuido", "emta.ee/…/e-residents", "", "Pendiente"],
    ["Irlanda", "Director del EEE o bono (s. 137)", "cro.ie", "", t > 19500 ? "Pregunta para asesoría" : "Pendiente"],
    ["EE. UU.", fixed ? "Impuesto anual LLC Delaware: 400 USD" : "Impuesto anual LLC Delaware: 300 USD", "corp.delaware.gov/alt-entitytax…", verified ? "2 dic. 2026" : "", verified ? "Verificado" : "Pendiente"],
    ["EE. UU.", "Form 1065 (LLC con dos socias)", "irs.gov/forms-pubs/about-form-1065", "", "Pendiente"],
    ["México", "Obligaciones de la socia residente", "sat.gob.mx/…/inscripcion-al-rfc", "", "Pendiente"],
  ].map((r, i) => ({
    cells: [
      r[0],
      i === 5 && fixed ? <b key="f" style={{ color: "#137333" }}>{r[1]}</b> : r[1],
      <span key="u" style={{ color: BLUE, textDecoration: "underline" }}>{r[2]}</span>,
      r[3],
      <Chip key="e" tone={r[4] === "Verificado" ? "#137333" : r[4] === "Pendiente" ? "#b3261e" : "#8a5300"}>{r[4]}</Chip>,
    ],
    hl: i === 5 && t > 9500 && t < 18500,
  }));
  const site = window_(t, 11800, 17000, 400);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={1060} h={540} url="docs.google.com/spreadsheets · Fuentes" style={rise(inn(t, 0, 600), 30)}>
        <Sheet tab="Fuentes" widths={[74, 300, 270, 100, 180]} head={["País", "Dato a comprobar", "Fuente oficial", "Fecha", "Estado"]} rows={rows} inputCols={[3, 4]} sel={t > 17200 ? [6, 4] : t > 9500 ? [6, 1] : undefined} fxRef={t > 17200 ? "E9" : "B9"} fx={t > 9500 ? (fixed ? "Impuesto anual LLC Delaware: 400 USD" : "Impuesto anual LLC Delaware: 300 USD") : ""} />
      </AppWindow>
      {site > 0 && (
        <div style={{ position: "absolute", left: 640, top: 150, width: 560, zIndex: 20, opacity: site, transform: `translateY(${(1 - site) * 16}px)` }}>
          <AppWindow x={0} y={0} w={560} h={300} url="corp.delaware.gov/alt-entitytaxinstructions">
            <div style={{ padding: "18px 22px", color: INK, fontSize: 14, lineHeight: 1.5 }}>
              <small style={{ color: MUTED, fontWeight: 700 }}>Delaware Division of Corporations · recreación</small>
              <h4 style={{ margin: "6px 0 8px", fontSize: 19 }}>LLC, LP and GP Tax Instructions</h4>
              <p style={{ margin: 0 }}>
                All Domestic and Foreign LLCs, LPs and GPs are required to pay an annual tax of{" "}
                <b style={{ background: t > 13800 ? "#fff1a8" : undefined, padding: "0 3px" }}>$400</b>. Taxes are due on or before <b>June 1st</b>.
              </p>
              <p style={{ margin: "8px 0 0", color: MUTED, fontSize: 12.5 }}>Late payment: $200 penalty plus 1.5 % monthly interest.</p>
            </div>
          </AppWindow>
        </div>
      )}
      <div style={{ position: "absolute", left: 1115, top: 90, width: 140, display: "grid", gap: 10 }}>
        <div style={{ padding: 12, borderRadius: 14, background: "#fff", boxShadow: "0 14px 34px rgba(41,29,112,.14)", ...pop(inn(t, 4500, 500)) }}>
          <small style={{ color: MUTED }}>Fuentes</small>
          <b style={{ display: "block", fontSize: 28 }}>18</b>
        </div>
        <div style={{ padding: 12, borderRadius: 14, background: "#dcefd9", boxShadow: "0 14px 34px rgba(41,29,112,.14)", ...pop(inn(t, 17400, 500)) }}>
          <small style={{ color: MUTED }}>Verificadas</small>
          <b style={{ display: "block", fontSize: 28 }}>{verified ? 4 : 3}</b>
        </div>
      </div>
      {t > 22500 && <Turn t={t} at={22500} min={12} />}
    </div>
  );
}

// ── 12 · Supuestos ────────────────────────────────────────
const PARTIDAS: [string, string, string, string, string, string][] = [
  ["Tasas de constitución y registro", "Única", "150 €", "265 €", "50 €", "500 USD"],
  ["Notaría, gestoría o servicio", "Única", "300 €", "25 €", "400 €", "0 USD"],
  ["e-Residency (dos socias)", "Única", "0 €", "300 €", "0 €", "0 USD"],
  ["Apertura de cuenta de empresa", "Única", "60 €", "60 €", "60 €", "0 USD"],
  ["Contabilidad y declaraciones", "Anual", "1.800 €", "1.188 €", "3.000 €", "1.500 USD"],
  ["Domicilio, agente o contacto", "Anual", "0 €", "300 €", "600 €", "100 USD"],
  ["Tasas anuales registro o estado", "Anual", "60 €", "0 €", "0 €", "400 USD"],
  ["Seguros y otros gastos", "Anual", "300 €", "200 €", "200 €", "0 USD"],
  ["Asesoría en el país de residencia", "Anual", "0 €", "1.200 €", "1.200 €", "1.330 USD"],
];

function Supuestos({ t }: SceneProps) {
  const rows: SRow[] = PARTIDAS.map((p, i) => ({
    cells: p.map((v, j) => (j >= 2 && i === 8 && t < 10400 ? (j === 2 ? "0 €" : "") : v)),
    hl: i === 8 && t > 9500 && t < 19000,
  }));
  rows.push({ cells: ["", "", "", "", "", ""] });
  rows.push({ cells: ["Supuestos generales"], bold: true });
  rows.push({ cells: ["Tipo de cambio USD → EUR", "", t > 21000 ? <span key="g" style={{ color: BLUE }}>0,90</span> : "0,90"], bold: true });
  const fxShown = t > 19500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={1000} h={560} url="docs.google.com/spreadsheets · Supuestos" style={rise(inn(t, 0, 600), 30)}>
        <Sheet
          tab="Supuestos"
          widths={[270, 64, 120, 120, 120, 130]}
          head={["Partida", "Tipo", "España", "Estonia", "Irlanda", "EE. UU. (USD)"]}
          rows={rows}
          rh={30}
          num={[1, 2, 3, 4, 5]}
          inputCols={[1, 2, 3, 4, 5]}
          inputRows={[1, 2, 3, 4, 5, 6, 7, 8, 9]}
          sel={fxShown ? [12, 2] : t > 10000 ? [9, 3] : t > 3500 ? [Math.min(9, 1 + Math.floor((t - 3500) / 700)), 2] : undefined}
          fxRef={fxShown ? "C15" : t > 10000 ? "D12" : "C4"}
          fx={fxShown ? '=GOOGLEFINANCE("CURRENCY:USDEUR")' : t > 10000 ? "1200" : "150"}
        />
      </AppWindow>
      <Spot t={t} at={9500} until={14000} x={40 + 36} y={36 + 40 + 74 + 22 + 36 + 30 * 8} w={824} h={30} />
      <div className="axr-vs__rule" style={{ left: 1060, top: 110, bottom: "auto", width: 190, ...pop(inn(t, 10200, 500)) }}>
        <b>La fila olvidada</b>
        Dirigida desde Valencia: asesoría española también con OÜ, Ltd o LLC.
      </div>
      <div style={{ position: "absolute", left: 1060, top: 330, width: 190, padding: 14, borderRadius: 14, background: "#fff", boxShadow: "0 14px 34px rgba(41,29,112,.14)", fontSize: 13, lineHeight: 1.45, ...pop(inn(t, 15000, 500)) }}>
        <b style={{ display: "block" }}>Fuentes de la hoja</b>
        e-Residency 150 €/persona · registro OÜ 265 € · Atlas 500 USD · Delaware 400 USD/año · Wise 60 €
      </div>
      <Example x={40} y={604} />
    </div>
  );
}

// ── 13 · Coste3 ───────────────────────────────────────────
function Coste3({ t }: SceneProps) {
  const show = (i: number) => t > 9000 + i * 900;
  const max = 16000;
  const scores = [5, 4, 1, 4];
  const rows: SRow[] = COUNTRIES.map((c, i) => ({
    cells: [`${c} (${FORMS[i]})`, t > 3500 ? eur(COSTS[i].unico) : "", t > 5200 ? eur(COSTS[i].anual) : "", "3", show(i) ? <b key="tt">{eur(COSTS[i].total)}</b> : "", t > 15500 + i * 300 ? String(scores[i]) : ""],
    bg: [undefined, "#eef0ff", "#eef0ff", "#eef0ff", "#eef0ff", t > 15500 + i * 300 ? HEAT[scores[i]] : undefined],
  }));
  rows.push({ cells: ["Más barato", "", "", "", t > 13000 ? <b key="mb" style={{ color: "#137333" }}>España (SL)</b> : ""], bold: true });
  const fx = t > 15500 ? "=ROUND(5-4*(E4-MIN($E$4:$E$7))/(MAX($E$4:$E$7)-MIN($E$4:$E$7)),0)" : t > 9000 ? "=B4+C4*D4" : '=SUMIF(Supuestos!$B$4:$B$12,"Única",Supuestos!C$4:C$12)';
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={760} h={400} url="docs.google.com/spreadsheets · Coste3" style={rise(inn(t, 0, 600), 30)}>
        <Sheet tab="Coste3" widths={[190, 100, 100, 50, 120, 100]} head={["País", "Único", "Anual", "Años", "Total 3 años", "Nota coste"]} rows={rows} num={[1, 2, 3, 4, 5]} sel={t > 15500 ? [1, 5] : t > 9000 ? [1, 4] : [1, 1]} fxRef={t > 15500 ? "F4" : t > 9000 ? "E4" : "B4"} fx={fx} />
      </AppWindow>
      <div style={{ position: "absolute", left: 820, top: 84, width: 420, height: 352, borderRadius: 16, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.16)", padding: "16px 20px", ...rise(inn(t, 8600, 600), 20) }}>
        <b style={{ fontSize: 15 }}>Coste acumulado a 3 años (EUR)</b>
        <svg width="380" height="300" viewBox="0 20 380 310" aria-hidden>
          {[0, 5000, 10000, 15000].map((v) => (
            <g key={v}>
              <line x1="40" x2="370" y1={300 - (v / max) * 270} y2={300 - (v / max) * 270} stroke="#ececf3" />
              <text x="34" y={304 - (v / max) * 270} fontSize="10" textAnchor="end" fill={MUTED}>
                {v / 1000}k
              </text>
            </g>
          ))}
          {COUNTRIES.map((c, i) => {
            const p = ease.out(prog(t, 9000 + i * 900, 9800 + i * 900));
            const h = (COSTS[i].total / max) * 270 * p;
            const x = 60 + i * 80;
            return (
              <g key={c}>
                <rect x={x} y={300 - h} width="52" height={h} rx="6" fill={i === 0 ? GREEN : i === 2 ? "#e4462f" : "#8d7dff"} />
                <text x={x + 26} y={296 - h} fontSize="11" fontWeight="700" textAnchor="middle" fill={INK} opacity={p}>
                  {(COSTS[i].total / 1000).toFixed(1).replace(".", ",")}k
                </text>
                <text x={x + 26} y="318" fontSize="11.5" textAnchor="middle" fill={INK}>
                  {c}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div style={{ position: "absolute", left: 40, top: 456, width: 1200, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
        {[
          { k: "SUMIF", v: "separa «Única» de «Anual» en Supuestos", at: 3500 },
          { k: "B + C × D", v: "único + anual × años del horizonte", at: 9000 },
          { k: "ROUND(5 − 4 × …)", v: "el más barato saca 5 y el más caro 1", at: 15500 },
        ].map((x) => (
          <div key={x.k} style={{ padding: "12px 16px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...pop(inn(t, x.at, 500)) }}>
            <code style={{ fontWeight: 800, color: VIOLET }}>{x.k}</code>
            <small style={{ display: "block", color: MUTED, fontSize: 13 }}>{x.v}</small>
          </div>
        ))}
      </div>
      {t > 21500 && <Turn t={t} at={21500} min={7} />}
    </div>
  );
}

// ── 14 · Matriz ───────────────────────────────────────────
function Matriz({ t }: SceneProps) {
  const rows = matrixRows({ t, w: W_BASE, shown: (ci, ri) => t > 800 + (ri * 4 + ci) * 110, heat: 1, totals: 9500, ranks: 13000 });
  const ajust = inn(t, 15000, 500);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={1000} h={540} url="docs.google.com/spreadsheets · Matriz" style={rise(inn(t, 0, 600), 30)}>
        <Sheet tab="Matriz" widths={[250, 56, 86, 86, 86, 96, 260]} head={["Criterio", "Peso", ...COUNTRIES, "Por qué"]} rows={rows} num={[1, 2, 3, 4, 5]} inputCols={[2, 3, 4, 5]} inputRows={[1, 3, 4, 5, 6]} sel={t > 9500 ? [8, 2] : undefined} fxRef={t > 13000 ? "C12" : t > 9500 ? "C11" : "C4"} fx={t > 13000 ? "=RANK(C11,$C$11:$F$11)" : t > 4000 ? "=SUMPRODUCT($B$4:$B$9,C4:C9)/100" : "4"} />
      </AppWindow>
      <div style={{ position: "absolute", left: 1060, top: 100, width: 190, display: "grid", gap: 12 }}>
        <div style={{ padding: 14, borderRadius: 14, background: "#dcefd9", boxShadow: "0 14px 34px rgba(41,29,112,.14)", ...pop(inn(t, 13200, 500)) }}>
          <small style={{ color: MUTED }}>C14 · Ganador</small>
          <b style={{ display: "block", fontSize: 26 }}>España</b>
          <small>4,00 sobre 5</small>
        </div>
        <div style={{ padding: 14, borderRadius: 14, background: "#fff4dc", boxShadow: "0 14px 34px rgba(41,29,112,.14)", ...pop(ajust) }}>
          <small style={{ color: MUTED }}>C15 · Ventaja</small>
          <b style={{ display: "block", fontSize: 26 }}>0,15</b>
          <small style={{ color: "#8a5300", fontWeight: 700 }}>Ajustada: pregunta más</small>
        </div>
      </div>
      <Spot t={t} at={9500} until={14500} x={40 + 36 + 250 + 56} y={36 + 40 + 74 + 22 + 36 + 34 * 7} w={354} h={34} />
      <Example x={40} y={604} />
    </div>
  );
}

// ── 15 · Escenarios ───────────────────────────────────────
function Escenarios({ t }: SceneProps) {
  const sc = [
    { k: "Base", w: SCENARIO_WEIGHTS.base, at: 1000 },
    { k: "Clientes EE. UU.", w: SCENARIO_WEIGHTS.usa, at: 4000 },
    { k: "Coste mínimo", w: SCENARIO_WEIGHTS.coste, at: 9500 },
  ];
  const short = ["Fisc.", "Coste", "Estr.", "Banca", "Cred.", "Remoto"];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 28, fontSize: 38, ...rise(inn(t, 0)) }}>
        ¿Aguanta el ganador? <em>3 escenarios</em>
      </h2>
      {sc.map((s, i) => {
        const tots = COUNTRIES.map((_, ci) => total(ci, s.w));
        const best = Math.max(...tots);
        const p = inn(t, s.at, 600);
        return (
          <div key={s.k} style={{ position: "absolute", left: 60 + i * 395, top: 110, width: 370, padding: "18px 20px", borderRadius: 20, background: "#fff", color: INK, boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...rise(p, 24) }}>
            <b style={{ fontSize: 19 }}>{s.k}</b>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 4, margin: "10px 0 14px" }}>
              {s.w.map((w, j) => (
                <span key={j} style={{ display: "grid", justifyItems: "center", padding: "4px 0", borderRadius: 8, background: w !== SCENARIO_WEIGHTS.base[j] ? "#fff4dc" : "#f4f3fb", fontSize: 11 }}>
                  <small style={{ color: MUTED, fontSize: 10 }}>{short[j]}</small>
                  <b style={{ fontSize: 14 }}>{w}</b>
                </span>
              ))}
            </div>
            {COUNTRIES.map((c, ci) => {
              const g = ease.out(prog(t, s.at + 600 + ci * 200, s.at + 1600 + ci * 200));
              const win = tots[ci] === best;
              return (
                <div key={c} style={{ display: "grid", gridTemplateColumns: "70px 1fr 42px", alignItems: "center", gap: 8, margin: "7px 0" }}>
                  <span style={{ fontSize: 13, fontWeight: win ? 800 : 500 }}>{c}</span>
                  <span style={{ height: 16, borderRadius: 8, background: "#f0eff6", overflow: "hidden" }}>
                    <i style={{ display: "block", height: "100%", width: `${(tots[ci] / 5) * 100 * g}%`, background: win ? GREEN : "#b9b2ff", borderRadius: 8 }} />
                  </span>
                  <b style={{ fontSize: 13, color: win ? "#137333" : INK, opacity: g }}>{dec(tots[ci])}</b>
                </div>
              );
            })}
            <div style={{ marginTop: 10, padding: "8px 12px", borderRadius: 10, background: "#dcefd9", fontSize: 13.5, fontWeight: 700, opacity: inn(t, s.at + 2400, 400) }}>
              Gana {COUNTRIES[tots.indexOf(best)]} · ventaja {dec(best - [...tots].sort((a, b) => b - a)[1])}
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 60, right: 60, top: 470, display: "flex", gap: 16, alignItems: "center", padding: "16px 22px", borderRadius: 18, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.18)", color: "#fff", fontSize: 18, ...rise(inn(t, 14000, 600)) }}>
        <b style={{ fontSize: 30, color: "#ffcf7a" }}>2 de 3</b>
        <span>
          España aguanta en dos escenarios. Su punto débil: <b>cobrar en dólares</b>. Lo arreglamos en la banca.
        </span>
      </div>
      {t > 19500 && <Turn t={t} at={19500} min={6} />}
    </div>
  );
}

// ── 16 · Banca ────────────────────────────────────────────
function Banca({ t }: SceneProps) {
  const opts = [
    { n: "Wise Business", p: "0 €/mes · 60 € una vez", f: "Datos de cuenta locales en varias divisas", pick: true },
    { n: "Revolut Business", p: "Basic desde 10 €/mes", f: "Tarjetas de equipo y gastos · 1 mes de prueba" },
    { n: "Qonto", p: "Basic 9 €/mes + IVA", f: "Conciliación para la gestoría · 1 mes de prueba" },
  ];
  const app = inn(t, 12000, 700);
  const usdOpen = t > 14200;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 50, top: 40, width: 400, display: "grid", gap: 12 }}>
        <span className="axr-vs__card-kicker" style={rise(inn(t, 0))}>Cobrar en EUR y USD · 3 opciones</span>
        {opts.map((o, i) => (
          <div key={o.n} style={{ display: "flex", gap: 12, alignItems: "center", padding: "14px 16px", borderRadius: 16, background: "#fff", border: o.pick && t > 6500 ? `2px solid ${GREEN}` : "2px solid transparent", boxShadow: "0 14px 34px rgba(41,29,112,.12)", ...rise(inn(t, 1000 + i * 700), 14) }}>
            <BankGlyph size={36} color={o.pick ? BANK : i === 1 ? "#3f4ab8" : "#7b5cff"} />
            <span style={{ display: "grid", flex: 1 }}>
              <b style={{ fontSize: 16 }}>{o.n}</b>
              <small style={{ color: INK, fontWeight: 600 }}>{o.p}</small>
              <small style={{ color: MUTED }}>{o.f}</small>
            </span>
            {o.pick && <Chip tone={GREEN} style={pop(inn(t, 6500, 500))}>La elegida</Chip>}
          </div>
        ))}
        <small style={{ color: MUTED, fontSize: 12, ...rise(inn(t, 3000)) }}>Precios publicados el 2 dic. 2026 en wise.com, revolut.com y qonto.com.</small>
      </div>
      <AppWindow x={480} y={40} w={760} h={520} url="wise.com · cuenta de empresa (recreación genérica)" style={{ ...rise(app, 30), opacity: app }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f7f8f6", color: INK, fontSize: 13.5 }}>
          <aside style={{ width: 170, padding: "16px 12px", background: "#fff", borderRight: "1px solid #e6e8e3", display: "grid", alignContent: "start", gap: 6 }}>
            <b style={{ marginBottom: 8 }}>Nómada Code, S.L.</b>
            {["Inicio", "Cuentas", "Pagos", "Tarjetas", "Equipo"].map((x) => (
              <span key={x} style={{ padding: "7px 10px", borderRadius: 8, background: x === "Cuentas" ? "#e8f3e6" : undefined, fontWeight: x === "Cuentas" ? 700 : 500, color: x === "Cuentas" ? BANK : "#55546a" }}>
                {x}
              </span>
            ))}
          </aside>
          <div style={{ flex: 1, padding: "18px 22px", display: "grid", alignContent: "start", gap: 12 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { c: "EUR", v: "18.420,00 €", d: "IBAN ES·· ···· ···· 4417", at: 12600 },
                { c: "USD", v: "$ 12.950,00", d: "ACH y wire · Routing ·····2593", at: 13400 },
              ].map((b) => (
                <div key={b.c} style={{ padding: "14px 16px", borderRadius: 14, background: "#fff", border: b.c === "USD" && usdOpen ? `2px solid ${BANK}` : "1px solid #e6e8e3", ...pop(inn(t, b.at, 500)) }}>
                  <small style={{ color: MUTED, fontWeight: 700 }}>Saldo {b.c}</small>
                  <b style={{ display: "block", fontSize: 22 }}>{b.v}</b>
                  <small style={{ color: MUTED }}>{b.d}</small>
                </div>
              ))}
            </div>
            {usdOpen && (
              <div style={{ padding: "14px 16px", borderRadius: 14, background: "#fff", border: "1px solid #e6e8e3", ...rise(inn(t, 14200, 500), 10) }}>
                <b>Datos de cuenta en USD · para clientes de EE. UU.</b>
                <div style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: "6px 12px", marginTop: 10, fontSize: 13 }}>
                  <small style={{ color: MUTED }}>Titular</small>
                  <span>Nómada Code, S.L.</span>
                  <small style={{ color: MUTED }}>Routing (ACH)</small>
                  <span>0·· ··· 593 (ejemplo)</span>
                  <small style={{ color: MUTED }}>Número de cuenta</small>
                  <span>8·· ··· ··· 201 (ejemplo)</span>
                  <small style={{ color: MUTED }}>Tipo</small>
                  <span>Checking</span>
                </div>
              </div>
            )}
            <div style={{ display: "flex", gap: 10, ...rise(inn(t, 20000, 500), 8) }}>
              <Chip tone={BANK}>Factura a cliente UE: IBAN + SEPA</Chip>
              <Chip tone={BANK}>Factura a cliente EE. UU.: ACH</Chip>
            </div>
          </div>
        </div>
      </AppWindow>
      <Cursor t={t} path={[[12400, [900, 620]], [13900, [1050, 200]], [14600, [1050, 200]], [16000, [900, 400]]]} clicks={[14100]} />
      <Example x={480} y={580} />
    </div>
  );
}

// ── 17 · Constituir ───────────────────────────────────────
function Constituir({ t }: SceneProps) {
  const routes = [
    {
      k: "España · SL",
      tag: "Gana en el caso",
      col: GREEN,
      at: 5000,
      steps: ["Certificado de denominación (rmc.es)", "Certificado digital de una socia", "Cuenta y aportación de capital (desde 1 €)", "DUE en el PAE electrónico → código CIRCE", "Notaría con estatutos tipo → registro y NIF"],
      cost: "Aranceles reducidos (RD 421/2015)",
    },
    {
      k: "EE. UU. · LLC",
      tag: "Si ganara EE. UU.",
      col: "#635bff",
      at: 12000,
      steps: ["dashboard.stripe.com/register/atlas", "Datos de las socias y de la LLC", "Delaware + EIN + agente 1.er año", "Cuenta en USD y cobros"],
      cost: "500 USD + 100 USD/año de agente + 400 USD Delaware",
    },
    {
      k: "Estonia · OÜ",
      tag: "Si ganara Estonia",
      col: "#0a6ebd",
      at: 17000,
      steps: ["e-Residency: 150 € por persona", "Recoger la tarjeta (2–5 semanas)", "Domicilio y persona de contacto", "Registro online: 265 €"],
      cost: "Xolo Leap desde 59 €/mes + IVA",
    },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 60, top: 30, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker">rutas-constitucion-4-paises.pdf</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 30, letterSpacing: "-0.03em" }}>Constituir, por la vía del país que gane</h3>
      </div>
      {routes.map((r, i) => {
        const p = inn(t, r.at, 600);
        const done = Math.floor(prog(t, r.at + 400, r.at + 4600) * r.steps.length + 0.001);
        return (
          <div key={r.k} style={{ position: "absolute", left: 60 + i * 395, top: 120, width: 370, minHeight: 340, padding: "18px 20px", borderRadius: 20, background: "#fff", borderTop: `6px solid ${r.col}`, boxShadow: "0 24px 60px rgba(41,29,112,.16)", opacity: 0.35 + p * 0.65, transform: `translateY(${(1 - p) * 20}px)` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <GovGlyph size={32} color={r.col} />
              <b style={{ fontSize: 19 }}>{r.k}</b>
            </div>
            <Chip tone={r.col} style={{ marginTop: 8 }}>{r.tag}</Chip>
            <ol style={{ listStyle: "none", margin: "14px 0", padding: 0, display: "grid", gap: 8 }}>
              {r.steps.map((s, j) => (
                <li key={s} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 13.5, lineHeight: 1.35 }}>
                  <span style={{ flex: "none", display: "grid", placeItems: "center", width: 22, height: 22, borderRadius: "50%", background: j < done ? r.col : "#eceaf4", color: j < done ? "#fff" : MUTED, fontSize: 11, fontWeight: 800 }}>{j < done ? "✓" : j + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <small style={{ display: "block", padding: "8px 10px", borderRadius: 10, background: "#f7f6fb", color: "#3c3a48", fontSize: 12.5 }}>{r.cost}</small>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 60, right: 60, top: 490, textAlign: "center", fontSize: 17, fontWeight: 700, color: INK, ...rise(inn(t, 21500, 500)) }}>
        Ninguna vía decide dónde tributas: eso lo confirma tu asesoría.
      </div>
    </div>
  );
}

// ── 18 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "Elegir por el titular", bad: "«El país con menos impuestos»", good: "Seis criterios con peso", fix: "Matriz ponderada" },
    { at: 8500, title: "Registrar fuera = tributar fuera", bad: "«Con una OÜ ya no tributo aquí»", good: "Registro · dirección · socias", fix: "Las tres capas" },
    { at: 13500, title: "Sólo el coste de alta", bad: "«Atlas son 500 dólares y ya»", good: "Coste a 3 años + doble asesoría", fix: "Pestaña Coste3" },
    { at: 18500, title: "Fiarse de la IA", bad: "«Delaware: 300 USD al año»", good: "400 USD · corp.delaware.gov", fix: "Un dato, una fuente, una fecha" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 50, ...rise(inn(t, 0)) }}>
        4 errores y <em>su arreglo</em>
      </h2>
      {cards.map((c, i) => {
        const p = inn(t, c.at, 600);
        const fixed = prog(t, c.at + 2600, c.at + 3300) > 0.5;
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 50 + i * 300, width: 280, height: 330, top: 160, ...pop(p) }}>
            <span className="axr-vs__err-n">0{i + 1}</span>
            <b style={{ fontSize: 19 }}>{c.title}</b>
            <div className="axr-vs__err-mock" style={{ height: 140 }}>
              <p style={{ fontSize: 17, color: fixed ? INK : "#8a8597" }}>{fixed ? c.good : c.bad}</p>
            </div>
            <span className={`axr-vs__err-tag${fixed ? " is-ok" : ""}`}>{fixed ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
    </div>
  );
}

// ── 19 · Asesoría ─────────────────────────────────────────
const QS = [
  "¿Dónde tendría su sede de dirección efectiva la sociedad si decidimos en videollamada y la cuenta se gestiona desde Valencia?",
  "¿Qué conviene documentar (actas, firmas) para que la residencia fiscal sea coherente?",
  "¿Qué declara la socia residente en España por dividendos o rentas atribuidas?",
  "¿Qué obligaciones tiene la socia residente en México ante el SAT?",
  "¿Aplica el convenio España–México? ¿Qué retención habría al repartir dividendos?",
];

function Asesoria({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={760} h={560} url="guion-reunion-asesoria.docx" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#eceef1", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 70, top: 20 - track(t, [[0, 0], [8000, 0], [10000, 120]]), width: 600, minHeight: 900, padding: "36px 46px", background: "#fff", color: INK, boxShadow: "0 4px 18px rgba(0,0,0,.08)", fontFamily: "Calibri, Inter, sans-serif" }}>
            <h4 style={{ margin: 0, fontSize: 22 }}>Guion de reunión con tu asesoría internacional</h4>
            <small style={{ color: MUTED }}>Caso de ejemplo: Nómada Code (empresa inventada)</small>
            <div style={{ display: "grid", gridTemplateColumns: "60px 1fr", gap: "4px 10px", margin: "16px 0", fontSize: 12.5, ...rise(inn(t, 4000, 500), 8) }}>
              {[
                ["0–5", "Contexto y matriz"],
                ["5–20", "Residencia y socias"],
                ["20–30", "Facturación y banca"],
                ["30–40", "Calendario y coste"],
                ["40–45", "Decisión y próximo paso"],
              ].map(([a, b]) => (
                <span key={a} style={{ display: "contents" }}>
                  <b>{a}</b>
                  <span>{b}</span>
                </span>
              ))}
            </div>
            <b style={{ fontSize: 15, color: VIOLET }}>1. Residencia fiscal de la sociedad</b>
            {QS.map((q, i) => (
              <p key={i} style={{ margin: "8px 0", fontSize: 13, lineHeight: 1.45, padding: i === 0 && t > 10000 ? "6px 8px" : undefined, background: i === 0 && t > 10000 ? "#fff4dc" : undefined, borderRadius: 8, ...rise(inn(t, 5000 + i * 900, 400), 6) }}>
                <b>{i + 1}.</b> {q}
                <br />
                <span style={{ color: "#b0adbf" }}>Respuesta: ____________________________</span>
              </p>
            ))}
          </div>
        </div>
      </AppWindow>
      <div style={{ position: "absolute", left: 850, top: 100, width: 380, display: "grid", gap: 14 }}>
        {[
          { k: "20 preguntas · 6 bloques", v: "Residencia, socias, IVA, banca, calendario y coste, contratación", at: 4000 },
          { k: "Envíalo 48 h antes", v: "Con el Dashboard de la matriz y las fuentes en «Pregunta para asesoría»", at: 15500 },
          { k: "Pide presupuesto cerrado", v: "A dos asesorías, por escrito: va a la pestaña Supuestos", at: 17000 },
        ].map((x) => (
          <div key={x.k} style={{ padding: "16px 18px", borderRadius: 16, background: "#fff", boxShadow: "0 14px 34px rgba(41,29,112,.14)", ...pop(inn(t, x.at, 500)) }}>
            <b style={{ fontSize: 16 }}>{x.k}</b>
            <small style={{ display: "block", color: MUTED, fontSize: 13.5, marginTop: 4 }}>{x.v}</small>
          </div>
        ))}
      </div>
      {t > 18500 && <Turn t={t} at={18500} min={6} />}
    </div>
  );
}

// ── 20 · La decisión ──────────────────────────────────────
function Decision({ t }: SceneProps) {
  const kpis = [
    { k: "Ganador", v: "España (SL)", at: 4500 },
    { k: "Nota · ventaja", v: "4,00 · 0,15", at: 5300 },
    { k: "Escenarios", v: "2 de 3", at: 6100 },
    { k: "Más barato a 3 años", v: "España · 6.990 €", at: 6900 },
    { k: "Fuentes verificadas", v: "4 de 18 → sigue", at: 10500 },
    { k: "Preguntas para asesoría", v: "1 (Irlanda)", at: 11300 },
  ];
  const summary = [
    ["País y forma", "España · SL con estatutos tipo"],
    ["Por qué", "Fiscalidad coherente con la dirección desde Valencia; el coste más bajo"],
    ["Punto débil", "Cobros en USD → datos de cuenta en USD"],
    ["Dudas abiertas", "Dividendos para la socia de México; IVA de servicios a EE. UU."],
    ["Próximo paso", "Certificado de denominación · Lucía · 15 dic."],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 50, top: 36, width: 560, padding: "20px 22px", borderRadius: 20, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.16)", ...rise(inn(t, 0, 600), 24) }}>
        <span className="axr-vs__card-kicker">Pestaña Dashboard</span>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12 }}>
          {kpis.map((k) => (
            <div key={k.k} style={{ padding: "12px 14px", borderRadius: 12, background: "#f7f6fb", ...pop(inn(t, k.at, 500)) }}>
              <small style={{ color: MUTED }}>{k.k}</small>
              <b style={{ display: "block", fontSize: 18 }}>{k.v}</b>
            </div>
          ))}
        </div>
        <svg width="516" height="150" viewBox="0 0 516 150" style={{ marginTop: 10 }} aria-hidden>
          {COUNTRIES.map((c, ci) => {
            const v = total(ci, W_BASE);
            const g = ease.out(prog(t, 7500 + ci * 200, 8500 + ci * 200));
            return (
              <g key={c} transform={`translate(0 ${ci * 36})`}>
                <text x="0" y="20" fontSize="13" fill={INK}>
                  {c}
                </text>
                <rect x="80" y="6" width={(v / 5) * 390 * g} height="20" rx="6" fill={ci === 0 ? GREEN : "#b9b2ff"} />
                <text x={86 + (v / 5) * 390 * g} y="21" fontSize="12" fontWeight="700" fill={INK} opacity={g}>
                  {dec(v)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div style={{ position: "absolute", left: 640, top: 36, width: 590, padding: "22px 26px", borderRadius: 20, background: "#fffdf5", border: "1px solid #f0e9cf", boxShadow: "0 24px 60px rgba(41,29,112,.16)", ...rise(inn(t, 13500, 600), 24) }}>
        <span className="axr-vs__card-kicker" style={{ color: "#8a5300" }}>Resumen de una página · ejemplo</span>
        {summary.map(([k, v], i) => (
          <div key={k} style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: 12, padding: "11px 0", borderTop: "1px dashed #e6dfc4", fontSize: 15, ...rise(inn(t, 14000 + i * 600, 400), 8) }}>
            <b style={{ color: "#6a5f2e" }}>{k}</b>
            <span>{v}</span>
          </div>
        ))}
      </div>
      <Example x={640} y={430} />
    </div>
  );
}

// ── 21 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { n: "01", k: "Resultado", v: "Tu país elegido con matriz, coste a 3 años y escenarios" },
    { n: "02", k: "Archivos", v: "Matriz, prompts, 18 fuentes, rutas en 4 países y guion" },
    { n: "03", k: "Checklist", v: "Diez comprobaciones antes de ir a la asesoría" },
  ];
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 14400, 15200);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" style={{ transform: `scale(${track(t, [[0, 1], [8000, 1.04]])})` }} />
      <div style={{ opacity: 1 - end }}>
        <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
          Lo que te llevas
        </h2>
        {items.map((it, i) => (
          <div key={it.k} className="axr-vs__take" style={{ left: 110 + i * 360, ...pop(inn(t, 600 + i * 500, 600)) }}>
            <span style={{ fontSize: 30, fontWeight: 800, color: "#ffcf7a" }}>{it.n}</span>
            <b>{it.k}</b>
            <small>{it.v}</small>
            <i style={{ opacity: inn(t, 5200 + i * 400, 400) }}>✓</i>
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
  comparativa: Comparativa,
  cuentas: Cuentas,
  descargables: Descargables,
  perfil: Perfil,
  "direccion-efectiva": DireccionEfectiva,
  pesos: Pesos,
  "deep-research": DeepResearch,
  informe: Informe,
  fuentes: Fuentes,
  supuestos: Supuestos,
  coste3: Coste3,
  matriz: Matriz,
  escenarios: Escenarios,
  banca: Banca,
  constituir: Constituir,
  errores: Errores,
  asesoria: Asesoria,
  decision: Decision,
  cierre: Cierre,
};
