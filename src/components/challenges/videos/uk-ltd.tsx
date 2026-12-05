"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone, window_ } from "@/components/challenges/player/anim";
import { AppWindow, type SceneProps } from "@/components/challenges/videos/kit";
import { COSTS, CT_CASE } from "@/lib/challenges/videos/uk-ltd";

// ══════════════════════════════════════════════════════════
//  Challenge 72 · Reino Unido: Ltd en 24 horas desde fuera · 23 escenas
//  El guion (tiempos y narración) está en lib/challenges/videos/uk-ltd.ts:
//  los instantes de aquí van atados a esos subtítulos.
//
//  GOV.UK One Login, Companies House, HMRC, el proveedor y los bancos se
//  dibujan con trazo propio y genérico: sin logotipos ni capturas. El caso
//  (Brisa Studio Ltd: Inés Aranda) es inventado y coincide con la hoja que
//  genera scripts/challenges/uk-ltd/build.py.
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const MUTED = "#6c6880";
const BLUE = "#1a73e8";
const GREEN = "#0f9d8a";
const VIOLET = "#5b4bf5";
const AMBER = "#d97706";
const RED = "#c0392b";
const CH = "#1d4f91";
const GOVUK = "#00703c";
const HMRC = "#00635a";
const TABS = ["Supuestos", "Costes", "Impuesto", "Cronograma", "Calendario", "Comparativa", "Fuentes"];
const FILE = "costes-plazos-uk-ltd.xlsx";

function money(n: number, d = 0): string {
  const [i, f] = Math.abs(n).toFixed(d).split(".");
  const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${n < 0 ? "−" : ""}${g}${f ? "," + f : ""} £`;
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

function Example({ x = 40, y = 624, dark, text = "Caso inventado · cifras comprobadas el 4 dic. 2026 · no es asesoramiento" }: { x?: number; y?: number; dark?: boolean; text?: string }) {
  return (
    <span style={{ position: "absolute", left: x, top: y, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: dark ? "#b9b2ff" : MUTED }}>
      {text}
    </span>
  );
}

function Kicker({ children, color = VIOLET }: { children: ReactNode; color?: string }) {
  return <small style={{ display: "block", color, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 12 }}>{children}</small>;
}

function Card({ x, y, w, h, p = 1, children, tone = "#fff", style }: { x: number; y: number; w: number; h?: number; p?: number; children: ReactNode; tone?: string; style?: CSSProperties }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, padding: "18px 20px", borderRadius: 18, background: tone, color: INK, boxShadow: "0 20px 50px rgba(41,29,112,.16)", ...rise(p, 18), ...style }}>
      {children}
    </div>
  );
}

// ── Iconos propios ────────────────────────────────────────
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

function GovGlyph({ size = 40, color = VIOLET }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill={`${color}14`} stroke={color} strokeWidth="2" />
      <path d="M12 30V18M20 30V18M28 30V18M9 31h22M9 16h22L20 9z" stroke={color} strokeWidth="2" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

function BankGlyph({ size = 40, color = "#2f7d32" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill={`${color}18`} stroke={color} strokeWidth="2" />
      <path d="M9 16l11-6 11 6M11 17v10M17 17v10M23 17v10M29 17v10M9 29h22" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function BoxGlyph({ size = 40, color = AMBER }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill={`${color}18`} stroke={color} strokeWidth="2" />
      <path d="M10 15l10-5 10 5v11l-10 5-10-5zM10 15l10 5 10-5M20 20v11" stroke={color} strokeWidth="2" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

function ShieldGlyph({ size = 40, color = GREEN }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill={`${color}18`} stroke={color} strokeWidth="2" />
      <path d="M20 9l9 3v7c0 6-4 10-9 12-5-2-9-6-9-12v-7z" stroke={color} strokeWidth="2" fill="none" />
      <path d="M15.5 20l3 3 6-6" stroke={color} strokeWidth="2.4" fill="none" strokeLinecap="round" />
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

function Avatar({ n, col, size = 34 }: { n: string; col: string; size?: number }) {
  return (
    <span style={{ display: "grid", placeItems: "center", width: size, height: size, flex: "none", borderRadius: "50%", background: col, color: "#fff", fontWeight: 800, fontSize: size * 0.38 }}>
      {n.split(" ").map((w) => w[0]).join("")}
    </span>
  );
}

// ── Hoja de cálculo ───────────────────────────────────────
const LETTERS = "ABCDEFGHIJ";
type SRow = { cells: ReactNode[]; bg?: (string | undefined)[]; bold?: boolean; hl?: boolean };

function Sheet({ tab, widths, head, rows, sel, fxRef, fx, num = [], rh = 34, inputCols = [], startRow = 3 }: { tab: string; widths: number[]; head: ReactNode[]; rows: SRow[]; sel?: [number, number]; fxRef?: string; fx?: ReactNode; num?: number[]; rh?: number; inputCols?: number[]; startRow?: number }) {
  const RN = 36;
  const CH = 22;
  const xAt = (c: number) => RN + widths.slice(0, c).reduce((a, b) => a + b, 0);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", fontSize: 13, display: "flex", flexDirection: "column" }}>
      <div style={{ height: 44, flex: "none", display: "flex", alignItems: "center", gap: 12, padding: "0 14px", borderBottom: "1px solid #e2e3e3" }}>
        <SheetsGlyph size={24} />
        <div style={{ display: "grid" }}>
          <b style={{ fontSize: 14, fontWeight: 500 }}>{FILE}</b>
          <span style={{ fontSize: 11, color: "#5f6368" }}>Archivo · Editar · Ver · Insertar · Formato · Datos</span>
        </div>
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
              {LETTERS[c + 1]}
            </div>
          ))}
        </div>
        {[{ cells: head, bold: true } as SRow, ...rows].map((row, r) => (
          <div key={r} style={{ display: "flex", height: rh, borderBottom: "1px solid #e2e3e3", background: r === 0 ? VIOLET : row.hl ? "#fff4dc" : "#fff", color: r === 0 ? "#fff" : undefined, fontWeight: row.bold ? 700 : 400 }}>
            <div style={{ width: RN, flex: "none", textAlign: "center", alignSelf: "center", color: r === 0 ? "#d9d5ff" : "#5f6368", fontSize: 11, fontWeight: 400 }}>{r + startRow}</div>
            {widths.map((w, c) => (
              <div
                key={c}
                style={{
                  width: w,
                  flex: "none",
                  padding: "0 8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: num.includes(c) && r > 0 ? "flex-end" : "flex-start",
                  borderRight: "1px solid #e2e3e3",
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                  fontSize: r === 0 ? 12 : 13,
                  background: row.bg?.[c] ?? (r > 0 && inputCols.includes(c) ? "#fff4dc" : undefined),
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {row.cells[c] ?? ""}
              </div>
            ))}
          </div>
        ))}
        {sel && <div style={{ position: "absolute", left: xAt(sel[1]) - 1, top: CH + sel[0] * rh - 1, width: widths[sel[1]] + 2, height: rh + 2, border: `2px solid ${BLUE}`, pointerEvents: "none" }} />}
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

// ── Formulario web genérico ───────────────────────────────
type Field = { label: string; value: string; at: number; hint?: string; wide?: boolean };

function FormPage({ t, head, sub, color, steps, step, fields, cps = 40, footer }: { t: number; head: string; sub?: string; color: string; steps?: string[]; step?: number; fields: Field[]; cps?: number; footer?: ReactNode }) {
  const active = fields.findIndex((f, i) => t >= f.at && (i === fields.length - 1 || t < fields[i + 1].at));
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f6f7f9", color: INK, display: "flex", flexDirection: "column" }}>
      <div style={{ height: 52, flex: "none", display: "flex", alignItems: "center", gap: 12, padding: "0 22px", background: color, color: "#fff" }}>
        <GovGlyph size={28} color="#ffffff" />
        <b style={{ fontSize: 16 }}>{head}</b>
        {sub && <span style={{ marginLeft: "auto", fontSize: 12.5, opacity: 0.85 }}>{sub}</span>}
      </div>
      {steps && (
        <div style={{ display: "flex", gap: 6, padding: "12px 22px 0" }}>
          {steps.map((s, i) => (
            <span key={s} style={{ flex: 1, padding: "6px 8px", borderRadius: 8, fontSize: 11.5, fontWeight: 700, background: i === step ? color : i < (step ?? 0) ? `${color}22` : "#e8e8ee", color: i === step ? "#fff" : i < (step ?? 0) ? color : "#77748a", whiteSpace: "nowrap", overflow: "hidden" }}>
              {i < (step ?? 0) ? "✓ " : `${i + 1}. `}
              {s}
            </span>
          ))}
        </div>
      )}
      <div style={{ flex: 1, padding: "14px 22px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 18px", alignContent: "start" }}>
        {fields.map((f, i) => {
          const on = t >= f.at - 300;
          return (
            <label key={f.label} style={{ gridColumn: f.wide ? "1 / -1" : undefined, display: "grid", gap: 4, opacity: on ? 1 : 0.45 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#45434f" }}>{f.label}</span>
              <span style={{ minHeight: 34, padding: "7px 10px", borderRadius: 8, background: "#fff", border: `1.5px solid ${i === active ? color : "#dcdbe3"}`, fontSize: 13.5, whiteSpace: "nowrap", overflow: "hidden" }}>
                {typed(f.value, t, f.at, cps)}
                {i === active && !typingDone(f.value, t, f.at, cps) && <Caret t={t} color={color} />}
              </span>
              {f.hint && <small style={{ fontSize: 11, color: MUTED }}>{f.hint}</small>}
            </label>
          );
        })}
      </div>
      {footer}
    </div>
  );
}

// ── Página de documento ───────────────────────────────────
function DocPage({ title, sub, children, scroll = 0 }: { title: string; sub?: string; children: ReactNode; scroll?: number }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#eceef1", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: "50%", top: 18 - scroll, width: 620, marginLeft: -310, minHeight: 1000, padding: "30px 42px", background: "#fff", color: INK, boxShadow: "0 4px 18px rgba(0,0,0,.08)", fontFamily: "Calibri, Inter, sans-serif" }}>
        <h4 style={{ margin: 0, fontSize: 20 }}>{title}</h4>
        {sub && <small style={{ color: MUTED }}>{sub}</small>}
        {children}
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
  const words = "Reino Unido: Ltd en 24 horas desde fuera".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#uk-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="uk-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#7aa7ff" />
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
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Global
        </span>
        <h1 style={{ fontSize: 54 }}>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 140, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills">
          {["Verificación de identidad", "Companies House", "HMRC", "Cuenta en libras"].map((p, i) => (
            <span key={p} style={pop(inn(t, 3600 + i * 380, 500))}>
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── 02 · Resultado ────────────────────────────────────────
const COST_ROWS: [string, string, string, string][] = [
  ["Paquete Non-Residents (incluye tasa de 100 £)", "Única", "219,99 £", "—"],
  ["Renovación de los tres domicilios (161 £ + IVA)", "Anual", "—", "193,20 £"],
  ["Servicio de cumplimiento (renovación)", "Anual", "—", "149,99 £"],
  ["Contabilidad (49 £ + IVA/mes, referencia)", "Anual", "705,60 £", "705,60 £"],
  ["Wise Business (alta)", "Única", "50,00 £", "—"],
  ["Confirmation statement (Companies House)", "Anual", "—", "50,00 £"],
];

function Resultado({ t }: SceneProps) {
  const rows: SRow[] = COST_ROWS.map((r, i) => ({ cells: t > 5200 + i * 300 ? r : [r[0], r[1]] }));
  rows.push({ cells: ["Total", "", t > 7800 ? money(COSTS.total1, 2) : "", t > 7800 ? money(COSTS.totalNext, 2) : ""], bold: true, bg: [undefined, undefined, "#dcefd9", "#eef0ff"] });
  const badges = [
    { at: 5000, icon: <SheetsGlyph size={30} />, b: "Año 1 y siguientes", s: `${money(COSTS.total1)} · ${money(COSTS.totalNext)}/año` },
    { at: 10500, icon: <ShieldGlyph size={30} color={GOVUK} />, b: "Identidad verificada", s: "Personal code de Companies House" },
    { at: 12500, icon: <GovGlyph size={30} color={CH} />, b: "Constitución y HMRC", s: "24 h · alta en 3 meses" },
    { at: 15500, icon: <FileGlyph ext="ICS" color={AMBER} size={26} />, b: "Calendario en tu agenda", s: "CS · cuentas · CT600" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={40} w={850} h={430} url={`docs.google.com/spreadsheets · ${FILE}`} style={rise(inn(t, 0, 700), 40)}>
        <Sheet tab="Costes" widths={[380, 80, 140, 160]} head={["Concepto (IVA incl.)", "Tipo", "Año 1", "Años siguientes"]} rows={rows} num={[2, 3]} sel={t > 7800 ? [7, 2] : undefined} fxRef={t > 7800 ? "G12" : "A3"} fx={t > 7800 ? "=SUM(G4:G11)" : "Concepto"} />
      </AppWindow>
      {badges.map((x, i) => (
        <div key={x.b} className="axr-vs__badge" style={{ left: 920, top: 50 + i * 118, width: 320, ...pop(inn(t, x.at, 520)) }}>
          {x.icon}
          <span>
            <b>{x.b}</b>
            <small>{x.s}</small>
          </span>
          <i>✓</i>
        </div>
      ))}
      <Spot t={t} at={8000} until={11000} x={40 + 36 + 460} y={40 + 40 + 74 + 22 + 34 * 7} w={300} h={34} />
      <div style={{ position: "absolute", left: 40, top: 500, width: 850, display: "flex", gap: 10, ...rise(inn(t, 10500, 500)) }}>
        {["Identidad", "Nombre", "Domicilios", "Datos", "Constitución", "HMRC", "IVA", "Banco"].map((s, i) => (
          <span key={s} style={{ flex: 1, padding: "10px 6px", borderRadius: 10, textAlign: "center", fontSize: 12.5, fontWeight: 700, background: t > 10800 + i * 400 ? "#7aa7ff" : "rgba(255,255,255,.1)", color: t > 10800 + i * 400 ? INK : "#d4cffa" }}>
            {s}
          </span>
        ))}
      </div>
      <Example y={600} dark />
    </div>
  );
}

// ── 03 · ¿Te sirve? (si vives en España) ──────────────────
function Encaje({ t }: SceneProps) {
  const steps = [
    { a: "Ley 27/2014 · art. 8", b: "Dirección efectiva en España → la sociedad es residente en España", at: 7500, col: AMBER },
    { a: "Convenio España–Reino Unido (2013) · art. 4.3", b: "Doble residencia → residente solo donde está su sede de dirección efectiva", at: 12500, col: RED },
    { a: "Art. 100 LIS", b: "La excepción UE/EEE de la transparencia fiscal internacional no cubre al Reino Unido", at: 18000, col: VIOLET },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 34, ...rise(inn(t, 0)) }}>
        ¿Vives en España? <em>Entonces no</em>
      </h2>
      <div style={{ position: "absolute", left: 80, top: 130, width: 330, padding: "22px", borderRadius: 20, background: "#fff", color: INK, textAlign: "center", ...pop(inn(t, 4000, 500)) }}>
        <svg width="200" height="130" viewBox="0 0 200 130" aria-hidden>
          <rect x="10" y="20" width="70" height="90" rx="12" fill="#fff4dc" stroke={AMBER} strokeWidth="2" />
          <text x="45" y="72" textAnchor="middle" fontSize="20" fontWeight="800" fill={AMBER}>
            ES
          </text>
          <rect x="120" y="20" width="70" height="90" rx="12" fill="#eef3ff" stroke={CH} strokeWidth="2" />
          <text x="155" y="72" textAnchor="middle" fontSize="20" fontWeight="800" fill={CH}>
            UK
          </text>
          <path d="M80 65h40" stroke={RED} strokeWidth="3" strokeDasharray="6 5" strokeDashoffset={-t / 40} />
        </svg>
        <b style={{ display: "block", fontSize: 18, marginTop: 6 }}>Ltd registrada en Londres, dirigida desde Valencia</b>
        <small style={{ color: MUTED }}>Supuesto ilustrativo</small>
      </div>
      <div style={{ position: "absolute", left: 450, top: 130, width: 760, display: "grid", gap: 14 }}>
        {steps.map((s) => (
          <div key={s.a} style={{ padding: "16px 20px", borderRadius: 16, background: "#fff", color: INK, borderLeft: `8px solid ${s.col}`, ...rise(inn(t, s.at, 500), 14) }}>
            <b style={{ fontSize: 13.5, color: s.col }}>{s.a}</b>
            <div style={{ fontSize: 17, marginTop: 3 }}>{s.b}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 450, top: 470, width: 760, padding: "16px 20px", borderRadius: 16, background: "#fff4dc", color: INK, fontSize: 16.5, ...pop(inn(t, 23000, 500)) }}>
        <b>Resultado típico:</b> dos contabilidades, dos asesorías y el impuesto español. El Reino Unido no está en la lista española de paraísos (Jersey, Guernsey o la Isla de Man, sí).
      </div>
      <Example y={600} dark text="Fuentes: boe.es (BOE-A-2014-12328 · BOE-A-2014-5171 · BOE-A-2023-3508) · no es asesoramiento" />
    </div>
  );
}

// ── 04 · Comparativa de proveedores ───────────────────────
function Comparativa({ t }: SceneProps) {
  const cols = [
    { name: "Companies House (tú)", icon: <GovGlyph size={32} color={CH} />, at: 4500, vals: ["100 £", "Tú (One Login)", "Necesitas uno propio", "—", "Aparte (50 £)"] },
    { name: "Companies Made Simple", icon: <BoxGlyph size={32} color={BLUE} />, at: 10000, vals: ["199,99 £ + IVA", "Incluida", "Social y de servicio", "Wise (sujeta a aprobación)", "Primero incluido"] },
    { name: "1st Formations · Non-Residents", icon: <BoxGlyph size={32} color={GOVUK} />, at: 15500, pick: true, vals: ["199,99 £ (tasa incl.)", "Como ACSP", "Social, servicio y comercial", "Referencias a Wise/Revolut", "Aparte (50 £)"] },
  ];
  const rowsL = ["Precio", "Verificación de identidad", "Domicilios (1 año)", "Cuenta", "Confirmation statement"];
  const win = inn(t, 15500, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 90, top: 34, width: 1100, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker">Constituir desde fuera · 3 vías con precio publicado</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 30, letterSpacing: "-0.03em" }}>¿Quién te constituye la Ltd?</h3>
      </div>
      <div style={{ position: "absolute", left: 90, top: 118, width: 1100, borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", overflow: "hidden", ...rise(inn(t, 2500, 600), 20) }}>
        <div style={{ display: "grid", gridTemplateColumns: "220px repeat(3, 1fr)", fontSize: 14 }}>
          <span />
          {cols.map((c) => (
            <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 16px", background: c.pick && win > 0.5 ? "#eaf1ff" : "#fafafe", borderLeft: "1px solid #efeef5", opacity: 0.3 + inn(t, c.at, 500) * 0.7 }}>
              {c.icon}
              <b style={{ fontSize: 15 }}>{c.name}</b>
              {c.pick && <Chip tone={GOVUK} style={{ marginLeft: "auto", ...pop(win) }}>Elegida</Chip>}
            </div>
          ))}
          {rowsL.map((r, ri) => (
            <div key={r} style={{ display: "contents" }}>
              <span style={{ padding: "11px 16px", borderTop: "1px solid #efeef5", fontWeight: 700, color: "#45434f" }}>{r}</span>
              {cols.map((c) => (
                <span key={c.name} style={{ padding: "11px 16px", borderTop: "1px solid #efeef5", borderLeft: "1px solid #efeef5", background: c.pick && win > 0.5 ? "#f4f8ff" : undefined, color: "#45434f", ...rise(inn(t, c.at + 400 + ri * 250), 8) }}>
                  {c.vals[ri]}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div style={{ padding: "12px 18px", borderTop: "1px solid #efeef5", fontSize: 13.5, color: "#3c3a48", background: "#fbfbfe", opacity: inn(t, 20000, 500) }}>
          <b>Por qué:</b> verificación como ACSP y los tres domicilios en el mismo pedido, con la renovación publicada (161 £ + IVA/año). Fuentes: 1stformations.co.uk, companiesmadesimple.com, gov.uk.
        </div>
      </div>
      <Example y={530} text="Precios publicados el 4 dic. 2026 · sin descuentos inventados" />
    </div>
  );
}

// ── 05 · Enlaces ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { icon: <ShieldGlyph size={30} color={GOVUK} />, title: "Verificar tu identidad (guía oficial)", url: "gov.uk/guidance/verify-your-identity-for-companies-house", at: 1500 },
    { icon: <GovGlyph size={30} color={CH} />, title: "Tasas de Companies House", url: "gov.uk → Companies House fees", at: 3500 },
    { icon: <GovGlyph size={30} color={CH} />, title: "Buscar nombre", url: "find-and-update.company-information.service.gov.uk", at: 6000 },
    { icon: <GovGlyph size={30} color={HMRC} />, title: "HMRC · Corporation Tax", url: "gov.uk/corporation-tax-rates", at: 7500 },
    { icon: <BoxGlyph size={30} color={GOVUK} />, title: "1st Formations · Non-Residents", url: "1stformations.co.uk/package/non-residents", at: 9000 },
    { icon: <BankGlyph size={30} />, title: "Wise Business (solo mirar)", url: "wise.com/register/?profileType=BUSINESS", at: 11000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={{ left: 150, top: 30, width: 980, padding: "26px 34px", ...rise(inn(t, 0, 600), 30) }}>
        <span className="axr-vs__card-kicker">Preparación · enlaces</span>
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
                  <small style={{ fontSize: 12, fontFamily: "var(--axr-code, monospace)" }}>{it.url}</small>
                </span>
              </li>
            );
          })}
        </ul>
        <p style={{ margin: "16px 0 0", fontSize: 14.5, color: "#8a5300", fontWeight: 700, opacity: inn(t, 15500, 500) }}>Todavía no pagues nada: primero, la identidad y el plan.</p>
      </div>
    </div>
  );
}

// ── 06 · Descargables ─────────────────────────────────────
function Descargables({ t }: SceneProps) {
  const files = [
    { ext: "XLSX", color: "#1e7e45", name: FILE, use: "7 pestañas con fórmulas", at: 3500 },
    { ext: "DOCX", color: "#2b579a", name: "guia-senior-uk-ltd.docx", use: "Requisitos, pasos y riesgos", at: 4300 },
    { ext: "ZIP", color: "#6b4bd8", name: "documentos-modelo-uk-ltd.zip", use: "Modelos y checklist", at: 5100 },
    { ext: "ICS", color: AMBER, name: "calendario-obligaciones-uk-ltd.ics", use: "Plazos con aviso", at: 9500 },
    { ext: "CSV", color: "#0b7a6b", name: "calendario-obligaciones-uk-ltd.csv", use: "Reglas de cálculo", at: 10200 },
    { ext: "MD", color: "#4b4860", name: "prompts-uk-ltd.md", use: "Revisar y preguntar", at: 11000 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 50, ...rise(inn(t, 0)) }}>
        6 archivos <em>de trabajo</em>
      </h2>
      {files.map((f, i) => (
        <div key={f.name} style={{ position: "absolute", left: 50 + i * 200, top: 190, width: 184, minHeight: 230, alignContent: "start", padding: "20px 12px", borderRadius: 20, background: "#fff", display: "grid", justifyItems: "center", gap: 10, textAlign: "center", boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(inn(t, f.at, 600)) }}>
          <FileGlyph ext={f.ext} color={f.color} size={48} />
          <b style={{ fontSize: 12, wordBreak: "break-all", color: INK }}>{f.name}</b>
          <small style={{ color: MUTED, fontSize: 12.5 }}>{f.use}</small>
          <span style={{ padding: "4px 12px", borderRadius: 999, background: "#e7f6f3", color: "#0b7a6b", fontSize: 12, fontWeight: 700 }}>↓ Descargar</span>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 470, textAlign: "center", color: "#d4cffa", fontSize: 17, ...rise(inn(t, 12500, 500)) }}>
        Los documentos son <b style={{ color: "#fff" }}>modelos</b>: los revisa tu proveedor o un profesional en el Reino Unido antes de firmar.
      </div>
    </div>
  );
}

// ── 07 · El caso ──────────────────────────────────────────
const SUP: [string, string][] = [
  ["Sociedad", "Brisa Studio Ltd (inventada)"],
  ["Actividad", "Diseño de producto (UX/UI) B2B"],
  ["Socia y directora única", "Inés Aranda · 100 %"],
  ["Residencia de la directora", "Ciudad de México"],
  ["Decisiones desde", "Ciudad de México"],
  ["Clientes", "Startups de Londres · facturan en GBP"],
  ["Facturación año 1", "95.000 £"],
  ["Beneficio año 1", "60.000 £"],
  ["Sociedades asociadas", "0"],
];

function Caso({ t }: SceneProps) {
  const starts = [800, 2000, 4000, 5600, 7000, 9000, 14500, 15600, 16800];
  const cur = starts.findIndex((s, i) => t >= s && (i === starts.length - 1 || t < starts[i + 1]));
  const rows: SRow[] = SUP.map(([q, a], i) => ({
    cells: [
      q,
      <span key="a">
        {typed(a, t, starts[i], 50)}
        {i === cur && !typingDone(a, t, starts[i], 50) && <Caret t={t} color={BLUE} />}
      </span>,
    ],
    hl: i === 4 && t > 7000,
  }));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={860} h={490} url={`docs.google.com/spreadsheets · ${FILE}`} style={rise(inn(t, 0, 600), 30)}>
        <Sheet tab="Supuestos" widths={[280, 500]} head={["Supuesto", "Valor (celdas amarillas)"]} rows={rows} inputCols={[1]} rh={33} sel={cur >= 0 ? [cur + 1, 1] : undefined} fxRef={cur >= 0 ? `C${cur + 4}` : "C4"} fx={cur >= 0 ? SUP[cur][1] : ""} />
      </AppWindow>
      <div style={{ position: "absolute", left: 940, top: 50, width: 290, display: "grid", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.14)", ...pop(inn(t, 4000, 500)) }}>
          <Avatar n="Inés Aranda" col="#e4462f" />
          <span style={{ display: "grid" }}>
            <b style={{ fontSize: 15 }}>Inés Aranda</b>
            <small style={{ color: MUTED }}>Ciudad de México · 100 %</small>
          </span>
        </div>
        <div style={{ padding: "14px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.14)", ...pop(inn(t, 9000, 500)) }}>
          <small style={{ color: MUTED }}>Clientes</small>
          <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
            {["Londres", "GBP", "B2B"].map((c) => (
              <Chip key={c} tone={CH}>
                {c}
              </Chip>
            ))}
          </div>
          <div style={{ fontSize: 13.5, color: MUTED, marginTop: 8 }}>Piden proveedor con Ltd y cuenta en libras</div>
        </div>
        <div style={{ padding: "14px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.14)", ...pop(inn(t, 14500, 500)) }}>
          <b style={{ display: "block", fontSize: 24 }}>60.000 £</b>
          <small style={{ color: MUTED }}>beneficio previsto año 1</small>
        </div>
        <small style={{ color: MUTED, fontSize: 11.5, opacity: inn(t, 4500, 400) }}>Persona y empresa inventadas.</small>
      </div>
      {t > 19000 && <Turn t={t} at={19000} min={4} />}
    </div>
  );
}

// ── 08 · Verificación de identidad ────────────────────────
function Verificacion({ t }: SceneProps) {
  const code = "XXXX-XXXX-XXX";
  const steps = [
    { k: "Descarga la app GOV.UK One Login", at: 11000 },
    { k: "Escanea el chip del pasaporte", at: 12500 },
    { k: "Selfi de comprobación", at: 14000 },
    { k: "Personal code recibido", at: 22000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Card x={60} y={36} w={560} p={inn(t, 0, 600)}>
        <Kicker color={GOVUK}>Economic Crime and Corporate Transparency Act 2023</Kicker>
        <b style={{ display: "block", fontSize: 24, marginTop: 6 }}>Verificación obligatoria desde el 18 nov. 2025</b>
        <div style={{ fontSize: 15, color: MUTED, marginTop: 6, ...rise(inn(t, 5000, 500), 8) }}>Directoras nuevas: antes de constituir. Transición de 12 meses: terminada.</div>
      </Card>
      <div style={{ position: "absolute", left: 60, top: 230, width: 560, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {[
          { k: "GOV.UK One Login", v: "Gratis · app · pasaporte biométrico de cualquier país", at: 10500, col: GOVUK, pick: true },
          { k: "ACSP (agente autorizado)", v: "Desde cualquier país · puede cobrar · incluido en el paquete de Inés", at: 17000, col: BLUE },
        ].map((o) => (
          <div key={o.k} style={{ padding: "16px 18px", borderRadius: 16, background: "#fff", borderTop: `6px solid ${o.col}`, boxShadow: "0 14px 34px rgba(41,29,112,.14)", ...rise(inn(t, o.at, 500), 12) }}>
            <b style={{ fontSize: 17, color: o.col }}>{o.k}</b>
            <div style={{ fontSize: 14, marginTop: 6, color: "#3c3a48" }}>{o.v}</div>
          </div>
        ))}
      </div>
      {/* Teléfono con la app */}
      <div style={{ position: "absolute", left: 720, top: 30, width: 300, height: 560, borderRadius: 40, background: "#111", padding: 12, boxShadow: "0 30px 70px rgba(0,0,0,.3)", ...rise(inn(t, 9500, 600), 30) }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 30, background: "#fff", color: INK, overflow: "hidden" }}>
          <div style={{ height: 54, background: "#0b0c0c", color: "#fff", display: "flex", alignItems: "center", padding: "0 16px", gap: 8 }}>
            <ShieldGlyph size={24} color="#ffffff" />
            <b style={{ fontSize: 14 }}>GOV.UK One Login</b>
          </div>
          <div style={{ padding: 18, display: "grid", gap: 12 }}>
            {steps.map((s, i) => {
              const done = t > s.at + 900;
              const on = t > s.at;
              return (
                <div key={s.k} style={{ display: "flex", gap: 10, alignItems: "center", opacity: on ? 1 : 0.35 }}>
                  <span style={{ display: "grid", placeItems: "center", width: 26, height: 26, borderRadius: "50%", background: done ? GOVUK : "#e8e8ee", color: "#fff", fontSize: 13, fontWeight: 800 }}>{done ? "✓" : i + 1}</span>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{s.k}</span>
                </div>
              );
            })}
            <div style={{ marginTop: 10, height: 120, borderRadius: 16, border: `2px dashed ${GOVUK}`, display: "grid", placeItems: "center", opacity: window_(t, 12500, 15500), background: "#f3f7ff" }}>
              <svg width="120" height="80" viewBox="0 0 120 80" aria-hidden>
                <rect x="10" y="8" width="100" height="64" rx="8" fill="#fff" stroke={CH} strokeWidth="2" />
                <circle cx="38" cy="36" r="12" fill="none" stroke={CH} strokeWidth="2" />
                <rect x="58" y="26" width="40" height="5" rx="2.5" fill={CH} opacity=".5" />
                <rect x="58" y="38" width="30" height="5" rx="2.5" fill={CH} opacity=".5" />
                <rect x="10" y={8 + ((t / 12) % 64)} width="100" height="2" fill={GOVUK} />
              </svg>
            </div>
            <div style={{ padding: "14px", borderRadius: 14, background: "#eaf5ee", textAlign: "center", ...pop(inn(t, 22000, 500)) }}>
              <small style={{ color: MUTED }}>Tu personal code</small>
              <b style={{ display: "block", fontSize: 20, letterSpacing: "0.08em", fontFamily: "var(--axr-code, monospace)" }}>{code}</b>
              <small style={{ color: "#137333", fontWeight: 700 }}>Es tuyo, no de la sociedad</small>
            </div>
          </div>
        </div>
      </div>
      <div className="axr-vs__rule" style={{ left: 1040, top: 120, bottom: "auto", width: 200, ...pop(inn(t, 17500, 500)) }}>
        <b>Ojo:</b> con un pasaporte caducado la app no funciona.
      </div>
      <Example x={60} y={430} text="Código de ejemplo · fuente: gov.uk (guía actualizada el 23 nov. 2026)" />
      {t > 22000 && <Turn t={t} at={23500} min={4} />}
    </div>
  );
}

// ── 09 · Domicilios ───────────────────────────────────────
function Domicilios({ t }: SceneProps) {
  const cards = [
    { k: "Domicilio social", v: "Dirección física en el Reino Unido, «apropiada»: el correo llega a alguien y se puede confirmar. Público.", no: "Apartado de Correos: no vale (desde el 4 mar. 2024)", at: 3500, col: CH },
    { k: "Dirección de servicio", v: "La de la directora para notificaciones. Pública; tu domicilio personal queda protegido.", at: 11000, col: VIOLET },
    { k: "Dirección comercial", v: "La que pones en facturas y web, si no quieres usar la social.", at: 13000, col: BLUE },
    { k: "Correo registrado", v: "Obligatorio. Companies House lo usa para avisarte. No se publica.", at: 16000, col: GOVUK },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 80, top: 34, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker">ECCTA 2023 · domicilios</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 30, letterSpacing: "-0.03em" }}>Tres domicilios y un correo, que no son lo mismo</h3>
      </div>
      {cards.map((c, i) => (
        <div key={c.k} style={{ position: "absolute", left: 80 + (i % 2) * 570, top: 130 + Math.floor(i / 2) * 210, width: 540, minHeight: 180, padding: "18px 22px", borderRadius: 18, background: "#fff", borderTop: `6px solid ${c.col}`, boxShadow: "0 16px 40px rgba(41,29,112,.14)", color: INK, ...rise(inn(t, c.at, 500), 14) }}>
          <b style={{ fontSize: 20, color: c.col }}>{c.k}</b>
          <div style={{ fontSize: 15, marginTop: 6, lineHeight: 1.4 }}>{c.v}</div>
          {c.no && <div style={{ marginTop: 10, fontSize: 14, color: RED, fontWeight: 700, opacity: inn(t, 7000, 400) }}>✕ {c.no}</div>}
        </div>
      ))}
      <div style={{ position: "absolute", left: 80, top: 570, width: 1110, textAlign: "center", fontSize: 15, color: "#3c3a48", fontWeight: 700, ...pop(inn(t, 20000, 500)) }}>
        Paquete de Inés: los tres domicilios durante 12 meses · renovación 161 £ + IVA/año · cartas escaneadas a 0,50 £ cada una
      </div>
    </div>
  );
}

// ── 10 · Nombre ───────────────────────────────────────────
function Nombre({ t }: SceneProps) {
  const q = "Brisa Studio Ltd";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={820} h={480} url="find-and-update.company-information.service.gov.uk · Company name availability" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#0b0c0c" }}>
          <div style={{ height: 52, display: "flex", alignItems: "center", gap: 12, padding: "0 22px", background: "#0b0c0c", color: "#fff" }}>
            <GovGlyph size={28} color="#ffffff" />
            <b>Companies House · Company name availability</b>
          </div>
          <div style={{ padding: "26px 30px" }}>
            <b style={{ fontSize: 18 }}>Busca un nombre</b>
            <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
              <span style={{ flex: 1, padding: "10px 12px", border: "2px solid #0b0c0c", fontSize: 17 }}>
                {typed(q, t, 1000, 12)}
                {!typingDone(q, t, 1000, 12) && <Caret t={t} />}
              </span>
              <span style={{ padding: "10px 18px", background: "#00703c", color: "#fff", fontWeight: 700 }}>Search</span>
            </div>
            <div style={{ marginTop: 22, padding: "16px 18px", borderLeft: "6px solid #00703c", background: "#f3f2f1", ...rise(inn(t, 4000, 400), 10) }}>
              <b style={{ fontSize: 18 }}>BRISA STUDIO LTD</b>
              <div style={{ color: "#00703c", fontWeight: 700, marginTop: 4 }}>✓ Sin coincidencias en el registro</div>
            </div>
            <div style={{ marginTop: 14, fontSize: 14, color: "#505a5f", ...rise(inn(t, 5500, 400), 8) }}>Termina en «Limited» o «Ltd». Algunas palabras están restringidas y piden permiso.</div>
          </div>
        </div>
      </AppWindow>
      <Card x={910} y={110} w={320} p={inn(t, 9500, 500)} tone="#fff4dc">
        <Kicker color="#8a5300">Joya</Kicker>
        <div style={{ fontSize: 15, fontWeight: 600 }}>Que el nombre esté libre en Companies House no significa que lo esté como marca: búscalo también en la oficina de marcas antes de pagar.</div>
      </Card>
      <Cursor t={t} path={[[600, [700, 300]], [900, [300, 210]], [3600, [560, 210]], [3800, [560, 210]], [8000, [500, 330]]]} clicks={[3800]} />
    </div>
  );
}

// ── 11 · Datos de constitución ────────────────────────────
function Datos({ t }: SceneProps) {
  const step = t < 4000 ? 0 : t < 8500 ? 1 : t < 14000 ? 2 : t < 19000 ? 3 : 4;
  const sets: Field[][] = [
    [
      { label: "Nombre", value: "Brisa Studio Ltd", at: 600, wide: true },
      { label: "Tipo", value: "Private company limited by shares", at: 1600 },
      { label: "Jurisdicción", value: "Inglaterra y Gales", at: 2700 },
    ],
    [
      { label: "Directora", value: "Inés Aranda", at: 4400 },
      { label: "Personal code", value: "XXXX-XXXX-XXX (ejemplo)", at: 5600 },
      { label: "Dirección de servicio", value: "La del paquete (Londres)", at: 6900, wide: true },
    ],
    [
      { label: "PSC", value: "Inés Aranda", at: 9000 },
      { label: "Naturaleza del control", value: "Más del 75 % de acciones y votos", at: 10300, hint: "Umbral para ser PSC: más del 25 %" },
      { label: "Fecha desde", value: "Día de la constitución", at: 12000, wide: true },
    ],
    [
      { label: "Acciones", value: "100 ordinarias de 1 £", at: 14400 },
      { label: "Código SIC", value: "74100 · actividades de diseño especializado", at: 15800 },
      { label: "Correo registrado", value: "legal@brisastudio.example", at: 17200, wide: true },
    ],
    [
      { label: "Artículos", value: "Artículos modelo (Model Articles)", at: 19400, wide: true },
      { label: "Secretaría", value: "Ninguna (opcional)", at: 21000 },
      { label: "Revisión", value: "Todo correcto", at: 23000 },
    ],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={900} h={560} url="1stformations.co.uk · Company formation" style={rise(inn(t, 0, 600), 30)}>
        <FormPage
          t={t}
          head="Formulario de constitución"
          sub="Brisa Studio Ltd · Non-Residents"
          color={CH}
          steps={["Sociedad", "Directora", "PSC", "Capital y SIC", "Artículos"]}
          step={step}
          fields={sets[step]}
          footer={
            <div style={{ padding: "12px 22px", borderTop: "1px solid #e2e2ea", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff" }}>
              <small style={{ color: MUTED }}>Se envía a Companies House con la tasa de 100 £</small>
              <span style={{ padding: "9px 18px", borderRadius: 8, background: t > 24000 ? GOVUK : CH, color: "#fff", fontWeight: 700 }}>{t > 24000 ? "✓ Revisado · pagar" : "Siguiente →"}</span>
            </div>
          }
        />
      </AppWindow>
      <div style={{ position: "absolute", left: 990, top: 90, width: 240, display: "grid", gap: 12 }}>
        {[
          { k: "Directora", v: "1 · verificada", at: 4000 },
          { k: "PSC", v: "Inés · 100 %", at: 8500 },
          { k: "Capital", v: "100 £", at: 14000 },
          { k: "Secretaría", v: "Opcional", at: 19000 },
        ].map((x) => (
          <div key={x.k} style={{ padding: "12px 14px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.14)", ...pop(inn(t, x.at, 500)) }}>
            <small style={{ color: MUTED }}>{x.k}</small>
            <b style={{ display: "block", fontSize: 19 }}>{x.v}</b>
          </div>
        ))}
      </div>
      <Example x={990} y={470} text="Datos de ejemplo" />
    </div>
  );
}

// ── 12 · Constituir (pedido y certificado) ────────────────
function Constituir({ t }: SceneProps) {
  const lines: [string, string, boolean][] = [
    ["Paquete Non-Residents (incluye tasa de 100 £)", "199,99 £", true],
    ["IVA sobre la parte que supera la tasa", "20,00 £", true],
    ["Tasa del confirmation statement", "No incluida · 50 £", false],
    ["Reenvío de cartas", "0,50 £ por carta", false],
    ["Constitución el mismo día", "79,99 £ (opcional)", false],
  ];
  const cert = inn(t, 16000, 700);
  const hours = Math.min(24, Math.round(prog(t, 12000, 16000) * 24));
  return (
    <div className="axr-vs axr-vs--soft">
      <Card x={60} y={36} w={560} p={inn(t, 0, 600)}>
        <Kicker color={GOVUK}>Tu pedido</Kicker>
        {lines.map(([k, v, inc], i) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: 14, padding: "10px 0", borderTop: "1px dashed #e2e2ea", fontSize: 15, color: inc ? INK : RED, ...rise(inn(t, (inc ? 800 : 5500) + i * 500, 400), 6) }}>
            <span>{inc ? "✓" : "✕"} {k}</span>
            <b>{v}</b>
          </div>
        ))}
        <div style={{ marginTop: 8, fontSize: 12.5, color: MUTED }}>Fuente: 1stformations.co.uk/package/non-residents · 4 dic. 2026</div>
      </Card>
      <div style={{ position: "absolute", left: 660, top: 40, width: 200, height: 200, ...pop(inn(t, 12000, 500)) }}>
        <svg width="200" height="200" viewBox="0 0 200 200" aria-hidden>
          <circle cx="100" cy="100" r="86" fill="#fff" stroke="#e2e2ea" strokeWidth="10" />
          <circle cx="100" cy="100" r="86" fill="none" stroke={GOVUK} strokeWidth="10" strokeDasharray={540} strokeDashoffset={540 * (1 - hours / 24)} transform="rotate(-90 100 100)" strokeLinecap="round" />
          <text x="100" y="108" textAnchor="middle" fontSize="40" fontWeight="800" fill={INK}>
            {hours} h
          </text>
          <text x="100" y="136" textAnchor="middle" fontSize="13" fill={MUTED}>
            normalmente
          </text>
        </svg>
      </div>
      <div style={{ position: "absolute", left: 660, top: 260, width: 560, padding: "24px 28px", borderRadius: 18, background: "#fffdf5", border: "2px solid #d8c88f", color: INK, boxShadow: "0 24px 60px rgba(41,29,112,.16)", ...rise(cert, 20) }}>
        <small style={{ letterSpacing: "0.12em", color: "#8a7a3c", fontWeight: 800 }}>CERTIFICADO DE CONSTITUCIÓN · EJEMPLO</small>
        <b style={{ display: "block", fontSize: 26, marginTop: 6 }}>BRISA STUDIO LTD</b>
        <div style={{ fontSize: 15, marginTop: 8 }}>Número de sociedad: 00000000 (ejemplo)</div>
        <div style={{ fontSize: 15 }}>Constituida el 12 de enero de 2027</div>
        <div style={{ marginTop: 10, display: "inline-block", padding: "6px 12px", borderRadius: 999, background: "#eaf5ee", color: "#137333", fontWeight: 700, fontSize: 13, ...pop(inn(t, 17500, 400)) }}>Día cero del calendario</div>
      </div>
      {t > 20000 && <Turn t={t} at={20000} min={6} />}
    </div>
  );
}

// ── 13 · Registros ────────────────────────────────────────
function Registros({ t }: SceneProps) {
  const regs = [
    { k: "Registro de socios", v: "Inés Aranda · 100 acciones ordinarias de 1 £", at: 3500 },
    { k: "Registro de directores", v: "Inés Aranda · desde el 12/01/2027", at: 4800 },
    { k: "Registro de PSC", v: "Inés Aranda · más del 75 % de acciones y votos", at: 6000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={760} h={520} url="04-registros-socios-directores-psc.docx" style={rise(inn(t, 0, 600), 30)}>
        <DocPage title="Registros de Brisa Studio Ltd (modelo)" sub="Caso inventado">
          {regs.map((r) => (
            <div key={r.k} style={{ margin: "16px 0", padding: "12px 14px", borderRadius: 10, background: "#f6f6fa", ...rise(inn(t, r.at, 450), 8) }}>
              <b style={{ fontSize: 15 }}>{r.k}</b>
              <div style={{ fontSize: 14, marginTop: 4 }}>{r.v}</div>
            </div>
          ))}
          <div style={{ marginTop: 16, fontSize: 13, color: MUTED, ...rise(inn(t, 13000, 450), 6) }}>Se guardan en el domicilio social o donde indiques a Companies House.</div>
        </DocPage>
      </AppWindow>
      <Card x={850} y={80} w={380} p={inn(t, 8000, 500)} tone="#fff1ef">
        <Kicker color={RED}>14 días</Kicker>
        <div style={{ fontSize: 16 }}>Cualquier cambio de PSC se comunica en 14 días. Y hay que decírselo a Companies House aunque no haya ninguna PSC.</div>
      </Card>
      <Card x={850} y={280} w={380} p={inn(t, 10000, 500)}>
        <Kicker color={GOVUK}>Nueva PSC</Kicker>
        <div style={{ fontSize: 15 }}>Da su personal code al añadirla o en los 14 días siguientes.</div>
      </Card>
      {t > 17500 && <Turn t={t} at={17500} min={3} />}
    </div>
  );
}

// ── 14 · HMRC ─────────────────────────────────────────────
function Hmrc({ t }: SceneProps) {
  const env = track(t, [[6000, 0], [9500, 1]]);
  return (
    <div className="axr-vs axr-vs--soft">
      <Card x={60} y={40} w={540} p={inn(t, 0, 600)} style={{ borderTop: `8px solid ${HMRC}` }}>
        <Kicker color={HMRC}>HMRC · Corporation Tax</Kicker>
        <b style={{ display: "block", fontSize: 24, margin: "6px 0" }}>Alta en 3 meses desde que empiezas a operar</b>
        <div style={{ fontSize: 15, color: MUTED }}>Inés empieza a facturar el 12 ene. 2027 → alta antes del 12 abr. 2027.</div>
      </Card>
      <div style={{ position: "absolute", left: 60, top: 250, width: 540, height: 200 }}>
        <svg width="540" height="200" viewBox="0 0 540 200" aria-hidden>
          <path d="M40 120 C 180 20, 360 20, 500 120" stroke="#c9c6da" strokeWidth="3" fill="none" strokeDasharray="8 8" />
          <text x="30" y="160" fontSize="14" fill={MUTED}>
            HMRC
          </text>
          <text x="440" y="160" fontSize="14" fill={MUTED}>
            Domicilio · Londres
          </text>
          <g transform={`translate(${40 + env * 440} ${120 - Math.sin(env * Math.PI) * 75})`} opacity={inn(t, 6000, 300)}>
            <rect x="-26" y="-18" width="52" height="36" rx="5" fill="#fff" stroke={HMRC} strokeWidth="2" />
            <path d="M-26 -18 L0 4 L26 -18" fill="none" stroke={HMRC} strokeWidth="2" />
          </g>
        </svg>
        <div style={{ position: "absolute", left: 160, top: 120, padding: "8px 14px", borderRadius: 999, background: "#fff", fontWeight: 700, fontSize: 14, ...pop(inn(t, 6500, 400)) }}>UTR por correo · ≈ 15 días (más si vives fuera)</div>
      </div>
      <Card x={650} y={40} w={570} p={inn(t, 12500, 500)} tone="#fff4dc">
        <Kicker color="#8a5300">Por qué importa el escaneo</Kicker>
        <div style={{ fontSize: 16 }}>El UTR y los avisos de HMRC llegan en papel al domicilio. Activa el escaneo de cartas (0,50 £ cada una) el día del certificado.</div>
      </Card>
      <Card x={650} y={230} w={570} p={inn(t, 17500, 500)}>
        <Kicker color={GOVUK}>Con el UTR</Kicker>
        <div style={{ fontSize: 16 }}>Tu accountant se da de alta como agente y presenta por ti. Las fechas de pago y del CT600 dependen del periodo contable.</div>
      </Card>
      <Example x={60} y={470} text="Fuentes: gov.uk/guidance/corporation-tax-trading-and-non-trading · gov.uk/find-utr-number" />
    </div>
  );
}

// ── 15 · Impuesto ─────────────────────────────────────────
function Impuesto({ t }: SceneProps) {
  const rows: SRow[] = [
    { cells: ["Beneficio del periodo", "60.000 £", "dato"], bg: [undefined, "#fff4dc"] },
    { cells: ["Sociedades asociadas", "0", "dato"], bg: [undefined, "#fff4dc"] },
    { cells: ["Límite inferior (50.000 £ / (1+asociadas))", t > 3500 ? "50.000 £" : "", "=50000/(1+C5)"] },
    { cells: ["Límite superior (250.000 £ / (1+asociadas))", t > 3500 ? "250.000 £" : "", "=250000/(1+C5)"] },
    { cells: ["Impuesto al 25 %", t > 14000 ? money(CT_CASE.main) : "", "=C4*25%"], hl: t > 14000 && t < 16000 },
    { cells: ["Desgravación marginal (3/200)", t > 15500 ? `− ${money(CT_CASE.relief)}` : "", "=(C7-C4)*3/200"], hl: t > 15500 && t < 17500 },
    { cells: ["Corporation Tax", t > 17000 ? money(CT_CASE.ct) : "", "=IF(C4<=C6,C4*19%,IF(C4>=C7,C4*25%,C8-C9))"], bold: true, bg: [undefined, t > 17000 ? "#dcefd9" : undefined] },
    { cells: ["Tipo efectivo", t > 18000 ? "20,25 %" : "", "=C10/C4"] },
  ];
  const sel: [number, number] | undefined = t > 20000 ? [2, 1] : t > 17000 ? [7, 1] : t > 15500 ? [6, 1] : t > 14000 ? [5, 1] : undefined;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={820} h={500} url={`docs.google.com/spreadsheets · ${FILE}`} style={rise(inn(t, 0, 600), 30)}>
        <Sheet tab="Impuesto" widths={[340, 150, 240]} head={["Concepto", "Caso", "Fórmula"]} rows={rows} num={[1]} sel={sel} fxRef={sel ? `C${sel[0] + 3}` : "C4"} fx={sel ? String(rows[sel[0] - 1].cells[2]) : "60000"} />
      </AppWindow>
      <div style={{ position: "absolute", left: 900, top: 40, width: 330, ...rise(inn(t, 3500, 500), 12) }}>
        <svg width="330" height="190" viewBox="0 0 330 190" aria-hidden>
          <rect x="0" y="0" width="330" height="190" rx="18" fill="#fff" />
          <path d="M30 150 L110 150 L110 150 L250 60 L300 60" fill="none" stroke="#c9c6da" strokeWidth="2" />
          <path d={`M30 150 L110 150 L${110 + 140 * prog(t, 9000, 12000)} ${150 - 90 * prog(t, 9000, 12000)}`} fill="none" stroke={CH} strokeWidth="4" />
          <text x="30" y="172" fontSize="12" fill={MUTED}>0</text>
          <text x="98" y="172" fontSize="12" fill={MUTED}>50k</text>
          <text x="236" y="172" fontSize="12" fill={MUTED}>250k</text>
          <text x="40" y="140" fontSize="13" fontWeight="700" fill={INK}>19 %</text>
          <text x="262" y="52" fontSize="13" fontWeight="700" fill={INK}>25 %</text>
          <text x="40" y="30" fontSize="12" fill={MUTED}>desgravación marginal</text>
          <circle cx={110 + 140 * 0.05} cy={150 - 90 * 0.05} r="7" fill={RED} opacity={inn(t, 14000, 400)} />
        </svg>
      </div>
      <Card x={900} y={250} w={330} p={inn(t, 20000, 500)} tone="#fff1ef">
        <Kicker color={RED}>La joya</Kicker>
        <div style={{ fontSize: 15 }}>¿Controlas otra sociedad? Los límites se dividen: con dos, el 19 % solo llega a 25.000 £ en cada una.</div>
      </Card>
      <Example x={50} y={556} text="Año fiscal 2026 · fuente: gov.uk/corporation-tax-rates · cálculo del caso inventado" />
      {t > 24500 && <Turn t={t} at={24500} min={6} />}
    </div>
  );
}

// ── 16 · IVA ──────────────────────────────────────────────
function Iva({ t }: SceneProps) {
  const quote = "«A registered, serviced or virtual office alone is not enough to create a business establishment.»";
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ position: "absolute", left: 80, top: 50, width: 340, padding: "20px 22px", borderRadius: 18, background: "#fff", color: INK, ...pop(inn(t, 0, 500)) }}>
        <small style={{ color: MUTED }}>Umbral de registro de IVA</small>
        <b style={{ display: "block", fontSize: 40, textDecoration: t > 5000 ? "line-through" : undefined, color: t > 5000 ? "#b9b2c9" : INK }}>90.000 £</b>
        <div style={{ fontSize: 14, color: RED, fontWeight: 700, opacity: inn(t, 5000, 400) }}>No se aplica si la sociedad es «no establecida»</div>
      </div>
      <div style={{ position: "absolute", left: 460, top: 50, width: 740, padding: "22px 26px", borderRadius: 18, background: "#fff4dc", color: INK, ...pop(inn(t, 10500, 500)) }}>
        <Kicker color="#8a5300">VAT Notice 700/1 · sección 9.2</Kicker>
        <div style={{ fontSize: 19, fontWeight: 600, marginTop: 6, lineHeight: 1.4 }}>{typed(quote, t, 11000, 30)}</div>
        <div style={{ fontSize: 14, color: "#6a5f2e", marginTop: 8 }}>Una sociedad constituida en el Reino Unido se considera normalmente establecida si puede prestar o recibir servicios en su domicilio registrado.</div>
      </div>
      <div style={{ position: "absolute", left: 80, top: 330, width: 1120, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div style={{ padding: "18px 22px", borderRadius: 18, background: "#fff", color: INK, ...rise(inn(t, 17500, 500), 12) }}>
          <Kicker color={RED}>Inés</Kicker>
          <b style={{ display: "block", fontSize: 19, marginTop: 4 }}>Dirige desde México, domicilio del proveedor</b>
          <div style={{ fontSize: 14.5, color: MUTED, marginTop: 6 }}>Probablemente no establecida a efectos de IVA.</div>
        </div>
        <div style={{ padding: "18px 22px", borderRadius: 18, background: "#fff", color: INK, ...rise(inn(t, 21500, 500), 12) }}>
          <Kicker color={GOVUK}>Pregunta n.º 1 para su accountant</Kicker>
          <b style={{ display: "block", fontSize: 19, marginTop: 4 }}>¿Cómo tributan mis servicios B2B a clientes británicos?</b>
          <div style={{ fontSize: 14.5, color: MUTED, marginTop: 6 }}>¿Debo registrarme aunque facture menos de 90.000 £?</div>
        </div>
      </div>
      <Example y={600} dark text="Fuentes: gov.uk/vat-registration/when-to-register · VAT Notice 700/1 (act. 5 ago. 2026)" />
    </div>
  );
}

// ── 17 · Banca ────────────────────────────────────────────
function Banca({ t }: SceneProps) {
  const cols = [
    { n: "Wise Business", at: 4000, pick: true, v: ["50 £ una vez", "Sí (según Wise; confírmalo)", "Remoto"] },
    { n: "Revolut Business", at: 10000, v: ["Plan mensual", "Si alguien vive en UK, EEE o Suiza", "Remoto"] },
    { n: "Tide", at: 15500, v: ["Planes en tide.co", "Pide móvil británico; confírmalo", "App"] },
    { n: "Starling · ANNA", at: 18500, v: ["—", "Solo residentes en UK", "—"] },
  ];
  const rowsL = ["Coste", "¿Directora en México?", "Apertura"];
  const win = inn(t, 21000, 500);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 80, top: 34, width: 1120, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker">Cuenta en libras · 4 opciones</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 30, letterSpacing: "-0.03em" }}>¿Quién abre cuenta a una directora que vive fuera?</h3>
      </div>
      <div style={{ position: "absolute", left: 80, top: 118, width: 1120, borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", overflow: "hidden", ...rise(inn(t, 1500, 600), 20) }}>
        <div style={{ display: "grid", gridTemplateColumns: "200px repeat(4, 1fr)", fontSize: 14 }}>
          <span />
          {cols.map((c) => (
            <div key={c.n} style={{ display: "flex", alignItems: "center", gap: 8, padding: "14px 14px", background: c.pick && win > 0.5 ? "#eaf5ee" : "#fafafe", borderLeft: "1px solid #efeef5", opacity: 0.35 + inn(t, c.at, 500) * 0.65 }}>
              <BankGlyph size={28} color={c.pick ? "#2f7d32" : BLUE} />
              <b style={{ fontSize: 15 }}>{c.n}</b>
            </div>
          ))}
          {rowsL.map((r, ri) => (
            <div key={r} style={{ display: "contents" }}>
              <span style={{ padding: "12px 16px", borderTop: "1px solid #efeef5", fontWeight: 700, color: "#45434f" }}>{r}</span>
              {cols.map((c) => (
                <span key={c.n} style={{ padding: "12px 14px", borderTop: "1px solid #efeef5", borderLeft: "1px solid #efeef5", color: "#45434f", background: c.pick && win > 0.5 ? "#f3fbf6" : undefined, ...rise(inn(t, c.at + 300 + ri * 250), 8) }}>
                  {c.v[ri]}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <Card x={80} y={380} w={540} p={win} tone="#eaf5ee">
        <Kicker color="#137333">Plan del caso</Kicker>
        <div style={{ fontSize: 16 }}>Wise Business, solicitada el día del certificado: datos de cuenta británicos para que Londres pague en libras.</div>
      </Card>
      <div className="axr-vs__rule" style={{ left: 660, top: 380, bottom: "auto", width: 540, maxWidth: 540, ...pop(inn(t, 10500, 500)) }}>
        <b>Si vives en España:</b> Revolut sí te acepta (EEE). Pero relee la escena de la residencia antes de abrir nada.
      </div>
      <Example x={80} y={560} text="Elegibilidad publicada en las webs de cada banco · confírmala al abrir · 4 dic. 2026" />
    </div>
  );
}

// ── 18 · Calendario ───────────────────────────────────────
function Calendario({ t }: SceneProps) {
  const items = [
    { d: "12 ene. 2027", k: "Constitución", v: "Día 0", col: VIOLET, at: 500 },
    { d: "12 abr. 2027", k: "Alta en CT", v: "3 meses", col: HMRC, at: 4000 },
    { d: "26 ene. 2028", k: "Confirmation statement", v: "12 meses + 14 días · 50 £", col: CH, at: 8000 },
    { d: "12 oct. 2028", k: "Primeras cuentas", v: "21 meses", col: RED, at: 13500 },
    { d: "12 oct. 2028", k: "Pago CT periodo 1", v: "9 meses + 1 día", col: HMRC, at: 16000 },
    { d: "11 ene. 2029", k: "CT600 periodo 1", v: "12 meses", col: HMRC, at: 17500 },
  ];
  const step = 1000 / (items.length - 1);
  const grow = ease.out(prog(t, 500, 18000));
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 34, ...rise(inn(t, 0)) }}>
        El calendario de <em>Brisa Studio</em>
      </h2>
      <div style={{ position: "absolute", left: 140, top: 150, width: 1000 }}>
        <div style={{ position: "absolute", left: 0, top: 34, height: 4, width: 1000 * grow, borderRadius: 2, background: "#b9b2ff" }} />
        {items.map((m, i) => (
          <div key={m.k} style={{ position: "absolute", left: i * step - 80, top: 0, width: 160, textAlign: "center", ...pop(inn(t, m.at, 500)) }}>
            <b style={{ display: "block", fontSize: 13, color: "#ffcf7a" }}>{m.d}</b>
            <i style={{ display: "block", width: 18, height: 18, margin: "6px auto 0", borderRadius: "50%", background: m.col, border: "3px solid #fff" }} />
            <div style={{ marginTop: i % 2 ? 80 : 12, padding: "10px", borderRadius: 12, background: "#fff", color: INK, borderTop: `4px solid ${m.col}` }}>
              <b style={{ display: "block", fontSize: 13.5 }}>{m.k}</b>
              <small style={{ fontSize: 12, color: MUTED }}>{m.v}</small>
            </div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 90, top: 440, width: 530, padding: "16px 18px", borderRadius: 16, background: "#fff1ef", color: INK, fontSize: 15, ...pop(inn(t, 15000, 500)) }}>
        <b>Cuentas tarde:</b> 150 £ (hasta 1 mes), 375 £, 750 £ o 1.500 £ (más de 6 meses). El doble si se repite dos años seguidos.
      </div>
      <div style={{ position: "absolute", left: 660, top: 440, width: 530, padding: "16px 18px", borderRadius: 16, background: "#fff4dc", color: INK, fontSize: 15, ...pop(inn(t, 18500, 500)) }}>
        <b>Primer periodo de más de 12 meses:</b> genera dos periodos de Corporation Tax. Pide a tu accountant las fechas del segundo.
      </div>
      {t > 21000 && <Turn t={t} at={21000} min={3} />}
      <Example y={590} dark text="Fuentes: gov.uk (confirmation statement, life of a company, penalties, pay-corporation-tax) · caso inventado" />
    </div>
  );
}

// ── 19 · Triquiñuelas ─────────────────────────────────────
function Trucos({ t }: SceneProps) {
  const tips = [
    { n: "01", k: "Identidad antes que el paquete", v: "Sin personal code no hay constitución.", at: 4000 },
    { n: "02", k: "Escaneo de cartas desde el día uno", v: "El UTR llega en papel; el plazo del alta corre.", at: 9500 },
    { n: "03", k: "Fecha de cierre pensada", v: "Elígela por tu calendario, no por la del registro.", at: 14500 },
    { n: "04", k: "Cuentas solo por software en 2028", v: "Desde el 1 abr. 2028: elige ya accountant o programa.", at: 19500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 80, top: 34, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker">Triquiñuelas legales</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 30, letterSpacing: "-0.03em" }}>Lo que sabe quien lo ha hecho muchas veces</h3>
      </div>
      {tips.map((x, i) => (
        <div key={x.n} style={{ position: "absolute", left: 80 + (i % 2) * 570, top: 140 + Math.floor(i / 2) * 200, width: 540, minHeight: 170, padding: "20px 22px", borderRadius: 20, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.14)", color: INK, ...pop(inn(t, x.at, 500)) }}>
          <span style={{ fontSize: 30, fontWeight: 800, color: CH }}>{x.n}</span>
          <b style={{ display: "block", fontSize: 20, marginTop: 4 }}>{x.k}</b>
          <div style={{ fontSize: 15, color: MUTED, marginTop: 6 }}>{x.v}</div>
        </div>
      ))}
    </div>
  );
}

// ── 20 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  const errs = [
    { k: "Apartado de Correos como domicilio social", fix: "Dirección física y apropiada en el Reino Unido.", at: 3500 },
    { k: "UTR en una dirección que nadie abre", fix: "Escaneo de cartas activado el día del certificado.", at: 7500 },
    { k: "«Facturo menos de 90.000 £, no necesito IVA»", fix: "Si eres no establecida, pregunta: puede no haber umbral.", at: 11500 },
    { k: "Dirigir desde España y tributar en el Reino Unido", fix: "Convenio art. 4.3: tributa donde se dirige.", at: 16000 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 34, ...rise(inn(t, 0)) }}>
        Cuatro errores <em>caros</em>
      </h2>
      {errs.map((e, i) => (
        <div key={e.k} style={{ position: "absolute", left: 90 + (i % 2) * 560, top: 140 + Math.floor(i / 2) * 210, width: 530, padding: "20px 22px", borderRadius: 18, background: "#fff", color: INK, ...rise(inn(t, e.at, 500), 16) }}>
          <b style={{ display: "block", fontSize: 18.5, color: RED, textDecoration: t > e.at + 1800 ? "line-through" : undefined }}>✕ {e.k}</b>
          <div style={{ marginTop: 10, fontSize: 16, color: GOVUK, fontWeight: 700, opacity: inn(t, e.at + 1800, 400) }}>✓ {e.fix}</div>
        </div>
      ))}
    </div>
  );
}

// ── 21 · Asesores ─────────────────────────────────────────
const QS = [
  "Dirijo Brisa Studio desde Ciudad de México: ¿dónde es residente la sociedad y qué dice el convenio aplicable?",
  "¿Somos establecidos o no establecidos a efectos de IVA? ¿Debo registrarme por debajo de 90.000 £?",
  "Con un primer periodo de 12,5 meses, ¿cuáles son mis dos fechas de pago y de CT600?",
  "¿Me conviene nómina o dividendos, y cómo tributa cada uno en México?",
  "¿Qué presupuesto anual cerrado tiene la contabilidad, las cuentas y el confirmation statement?",
];

function Asesores({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={760} h={560} url="prompts-uk-ltd.md → preguntas" style={rise(inn(t, 0, 600), 30)}>
        <DocPage title="Preguntas para tus dos asesores" sub="Accountant (UK) · asesor fiscal de tu país de residencia">
          {QS.map((q, i) => (
            <p key={i} style={{ margin: "10px 0", fontSize: 13.5, lineHeight: 1.45, padding: i === 0 && t > 9000 ? "6px 8px" : undefined, background: i === 0 && t > 9000 ? "#fff4dc" : undefined, borderRadius: 8, ...rise(inn(t, 4000 + i * 900, 400), 6) }}>
              <b>{i + 1}.</b> {q}
            </p>
          ))}
          <p style={{ fontSize: 12.5, color: MUTED, ...rise(inn(t, 9000, 400), 6) }}>… 30 preguntas en total, ordenadas por riesgo y con su fuente oficial.</p>
        </DocPage>
      </AppWindow>
      <div style={{ position: "absolute", left: 850, top: 90, width: 380, display: "grid", gap: 14 }}>
        {[
          { k: "Reino Unido", v: "Accountant: CT600, cuentas por software, IVA y nómina", at: 1500 },
          { k: "Tu país", v: "Asesor fiscal: residencia de la sociedad, convenio y cómo tributas lo que cobras", at: 2500 },
          { k: "Pide precio anual cerrado", v: "Por escrito; va a la pestaña Costes", at: 14500 },
        ].map((x) => (
          <div key={x.k} style={{ padding: "16px 18px", borderRadius: 16, background: "#fff", boxShadow: "0 14px 34px rgba(41,29,112,.14)", ...pop(inn(t, x.at, 500)) }}>
            <b style={{ fontSize: 16 }}>{x.k}</b>
            <small style={{ display: "block", color: MUTED, fontSize: 13.5, marginTop: 4 }}>{x.v}</small>
          </div>
        ))}
      </div>
      {t > 15000 && <Turn t={t} at={15500} min={5} />}
    </div>
  );
}

// ── 22 · Resumen ──────────────────────────────────────────
function Resumen({ t }: SceneProps) {
  const checks = [
    { k: "Identidad", v: "Personal code de Inés", at: 3500 },
    { k: "Domicilios y correo", v: "Tres domicilios del paquete + correo registrado", at: 4800 },
    { k: "Registros", v: "Socios, directores y PSC", at: 6000 },
    { k: "HMRC", v: "Alta en CT antes del 12 abr. 2027", at: 7200 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 60, top: 40, width: 560, display: "grid", gap: 12 }}>
        {checks.map((c) => (
          <div key={c.k} style={{ display: "flex", gap: 14, alignItems: "center", padding: "16px 18px", borderRadius: 16, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.12)", color: INK, ...rise(inn(t, c.at, 500), 12) }}>
            <span style={{ display: "grid", placeItems: "center", width: 32, height: 32, borderRadius: 10, background: GOVUK, color: "#fff", fontWeight: 800 }}>✓</span>
            <span>
              <b style={{ fontSize: 17 }}>{c.k}</b>
              <div style={{ fontSize: 14, color: MUTED }}>{c.v}</div>
            </span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 660, top: 40, width: 560, padding: "24px 26px", borderRadius: 20, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.16)", color: INK, ...rise(inn(t, 10000, 600), 20) }}>
        <Kicker color={CH}>Coste del caso (GBP, IVA incluido)</Kicker>
        <div style={{ display: "flex", gap: 30, marginTop: 12 }}>
          <span>
            <small style={{ color: MUTED }}>Año 1</small>
            <b style={{ display: "block", fontSize: 42 }}>{money(Math.round(COSTS.total1 * inn(t, 10000, 1500)))}</b>
          </span>
          <span>
            <small style={{ color: MUTED }}>Cada año siguiente</small>
            <b style={{ display: "block", fontSize: 42 }}>{money(Math.round(COSTS.totalNext * inn(t, 11000, 1500)))}</b>
          </span>
        </div>
        <div style={{ fontSize: 13.5, color: MUTED, marginTop: 10 }}>Sin nóminas, seguros ni la asesoría en tu país. Corporation Tax del caso: {money(CT_CASE.ct)}.</div>
      </div>
      <Card x={660} y={290} w={560} p={inn(t, 14500, 500)} tone="#fffdf5">
        <Kicker color="#8a5300">Próximo paso</Kicker>
        <div style={{ fontSize: 16 }}>Verificar identidad en One Login y enviar preguntas a los dos asesores · Inés · 15 dic.</div>
      </Card>
      <Example x={60} y={420} />
    </div>
  );
}

// ── 23 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { n: "01", k: "Resultado", v: "Tu Ltd planificada con identidad, plazos y coste" },
    { n: "02", k: "Archivos", v: "Hoja, guía, modelos, calendario y prompts" },
    { n: "03", k: "Checklist", v: "Diez comprobaciones antes de pagar" },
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
          <b>Georgia: autónomo con estatus de pequeño negocio →</b>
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
  encaje: Encaje,
  comparativa: Comparativa,
  cuentas: Cuentas,
  descargables: Descargables,
  caso: Caso,
  verificacion: Verificacion,
  domicilios: Domicilios,
  nombre: Nombre,
  datos: Datos,
  constituir: Constituir,
  registros: Registros,
  hmrc: Hmrc,
  impuesto: Impuesto,
  iva: Iva,
  banca: Banca,
  calendario: Calendario,
  trucos: Trucos,
  errores: Errores,
  asesores: Asesores,
  resumen: Resumen,
  cierre: Cierre,
};
