"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { COSTS, CT_CASE } from "@/lib/challenges/videos/irlanda-ltd";

// ══════════════════════════════════════════════════════════
//  Challenge 67 · Irlanda: Ltd al 12,5 % con sustancia real · 25 escenas
//  El guion (tiempos y narración) está en lib/challenges/videos/irlanda-ltd.ts:
//  los instantes de aquí van atados a esos subtítulos.
//
//  CORE, Revenue, el RBO, el proveedor y los bancos se dibujan con trazo
//  propio y genérico: sin logotipos ni capturas. El caso (Lúmina Analytics:
//  Marta Quintana y Andrés Vélez) es inventado y coincide con la hoja que
//  genera scripts/challenges/irlanda-ltd/build.py.
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const MUTED = "#6c6880";
const BLUE = "#1a73e8";
const GREEN = "#0f9d8a";
const VIOLET = "#5b4bf5";
const AMBER = "#d97706";
const RED = "#c0392b";
const IRL = "#16884f";
const CRO = "#0b5d4b";
const REV = "#00636b";
const TABS = ["Supuestos", "Costes", "Impuesto", "Cronograma", "Calendario", "Comparativa", "Fuentes"];
const FILE = "costes-plazos-irlanda-ltd.xlsx";

function eur(n: number, d = 0): string {
  const [i, f] = Math.abs(n).toFixed(d).split(".");
  const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${n < 0 ? "−" : ""}${g}${f ? "," + f : ""} €`;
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
  const words = "Irlanda: Ltd al 12,5 % con sustancia real".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#ie-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="ie-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#5fd39a" />
            <stop offset="1" stopColor="#ffb547" />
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
          {["CRO · CORE", "Director del EEE", "Revenue", "Sustancia"].map((p, i) => (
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
function Resultado({ t }: SceneProps) {
  const rows: SRow[] = COSTS.year1.map((c, i) => ({
    cells: [c.k, c.once ? "Única" : "Anual", t > 5200 + i * 300 ? eur(c.v, 2) : "", t > 5200 + i * 300 ? (c.once ? "—" : eur(c.v, 2)) : ""],
  }));
  rows.push({ cells: ["Total", "", t > 7800 ? eur(COSTS.total1, 2) : "", t > 7800 ? eur(COSTS.totalNext, 2) : ""], bold: true, bg: [undefined, undefined, "#dcefd9", "#eef0ff"] });
  const badges = [
    { at: 5000, icon: <SheetsGlyph size={30} />, b: "Año 1 y siguientes", s: `${eur(COSTS.total1)} · ${eur(COSTS.totalNext)}/año` },
    { at: 10500, icon: <GovGlyph size={30} color={CRO} />, b: "Cronograma día a día", s: "Nombre → A1 → RBO → Revenue" },
    { at: 12500, icon: <ShieldGlyph size={30} />, b: "Sustancia documentada", s: "Actas, oficina, banco y nómina" },
    { at: 15500, icon: <FileGlyph ext="ICS" color={AMBER} size={26} />, b: "Calendario en tu agenda", s: "RBO · B1 · CT1 · IVA" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={40} w={850} h={430} url={`docs.google.com/spreadsheets · ${FILE}`} style={rise(inn(t, 0, 700), 40)}>
        <Sheet tab="Costes" widths={[380, 80, 140, 160]} head={["Concepto (IVA incl.)", "Tipo", "Año 1", "Años siguientes"]} rows={rows} num={[2, 3]} sel={t > 7800 ? [7, 2] : undefined} fxRef={t > 7800 ? "G12" : "B3"} fx={t > 7800 ? "=SUM(G4:G11)" : "Concepto"} />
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
        {["Nombre", "Constitución", "A1 en CORE", "Certificado", "RBO", "Revenue", "IVA", "Banco"].map((s, i) => (
          <span key={s} style={{ flex: 1, padding: "10px 6px", borderRadius: 10, textAlign: "center", fontSize: 12.5, fontWeight: 700, background: t > 10800 + i * 400 ? "#5fd39a" : "rgba(255,255,255,.1)", color: t > 10800 + i * 400 ? INK : "#d4cffa" }}>
            {s}
          </span>
        ))}
      </div>
      <Example y={600} dark />
    </div>
  );
}

// ── 03 · ¿Te sirve? ───────────────────────────────────────
function Encaje({ t }: SceneProps) {
  const yes = inn(t, 4500, 600);
  const no = inn(t, 10000, 600);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 34, ...rise(inn(t, 0)) }}>
        ¿Te <em>sirve</em>?
      </h2>
      <Card x={80} y={130} w={530} h={330} p={yes} tone="#eafaf1" style={{ borderTop: `8px solid ${IRL}` }}>
        <Kicker color={IRL}>Sí, si…</Kicker>
        {["Vives en Irlanda o te mudas (Marta: Cork, enero 2027)", "Las decisiones se toman allí: consejos, contratos, banco", "Facturas servicios a empresas de la UE", "Puedes pagar oficina, contable y una nómina allí"].map((x, i) => (
          <div key={x} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginTop: 14, fontSize: 17, ...rise(inn(t, 5200 + i * 700, 400), 8) }}>
            <b style={{ color: IRL }}>✓</b>
            {x}
          </div>
        ))}
      </Card>
      <Card x={670} y={130} w={530} h={330} p={no} tone="#fff1ef" style={{ borderTop: `8px solid ${RED}` }}>
        <Kicker color={RED}>No, si sigues en España y diriges desde aquí</Kicker>
        {[
          { a: "Ley 27/2014 · art. 8", b: "Sede de dirección efectiva en España → residente en España", at: 10500 },
          { a: "Art. 100 LIS", b: "Transparencia fiscal internacional si pagas < 75 % de lo que pagarías aquí", at: 17500 },
          { a: "Orden HFP/115/2023", b: "Irlanda no está en la lista… y CRS informa de tus cuentas", at: 22000 },
        ].map((x) => (
          <div key={x.a} style={{ marginTop: 12, padding: "9px 12px", borderRadius: 12, background: "#fff", ...rise(inn(t, x.at, 450), 8) }}>
            <b style={{ fontSize: 13, color: RED }}>{x.a}</b>
            <div style={{ fontSize: 15, marginTop: 2 }}>{x.b}</div>
          </div>
        ))}
      </Card>
      <div style={{ position: "absolute", left: 80, top: 490, width: 1120, textAlign: "center", fontSize: 17, color: "#d4cffa", ...rise(inn(t, 23000, 500)) }}>
        Fuentes: <b style={{ color: "#fff" }}>boe.es</b> (BOE-A-2014-12328 y BOE-A-2023-3508). Tu caso concreto: asesor fiscal colegiado en España.
      </div>
      <Example y={600} dark />
    </div>
  );
}

// ── 04 · Comparativa de proveedores ───────────────────────
function Comparativa({ t }: SceneProps) {
  const cols = [
    { name: "CORE (tú)", icon: <GovGlyph size={32} color={CRO} />, at: 4500, vals: ["50 € (A1 online)", "La redactas tú", "Tú buscas", "Tú buscas", "Tú presentas"] },
    { name: "Open Forest", icon: <BoxGlyph size={32} color={BLUE} />, at: 9500, vals: ["199 €/año + IVA (oferta)", "Incluida", "199 €/año extra", "Incluida", "Incluido"] },
    { name: "Company Formations Ireland", icon: <BoxGlyph size={32} color={IRL} />, at: 14000, pick: true, vals: ["295 € IVA y tasa incl.", "Redactada", "375 € + IVA/año", "595 € + IVA/año con B1", "Bono: 1.957,50 € / 2 años"] },
  ];
  const rowsL = ["Constitución", "Documento de constitución", "Domicilio social", "Secretaría", "RBO / bono s.137"];
  const win = inn(t, 14000, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 90, top: 34, width: 1100, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker">Constituir · 3 vías con precio publicado</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 30, letterSpacing: "-0.03em" }}>¿Quién te constituye la LTD?</h3>
      </div>
      <div style={{ position: "absolute", left: 90, top: 118, width: 1100, borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", overflow: "hidden", ...rise(inn(t, 2500, 600), 20) }}>
        <div style={{ display: "grid", gridTemplateColumns: "220px repeat(3, 1fr)", fontSize: 14 }}>
          <span />
          {cols.map((c) => (
            <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 16px", background: c.pick && win > 0.5 ? "#e7f6ee" : "#fafafe", borderLeft: "1px solid #efeef5", opacity: 0.3 + inn(t, c.at, 500) * 0.7 }}>
              {c.icon}
              <b style={{ fontSize: 15.5 }}>{c.name}</b>
              {c.pick && <Chip tone={IRL} style={{ marginLeft: "auto", ...pop(win) }}>Elegida</Chip>}
            </div>
          ))}
          {rowsL.map((r, ri) => (
            <div key={r} style={{ display: "contents" }}>
              <span style={{ padding: "11px 16px", borderTop: "1px solid #efeef5", fontWeight: 700, color: "#45434f" }}>{r}</span>
              {cols.map((c) => (
                <span key={c.name} style={{ padding: "11px 16px", borderTop: "1px solid #efeef5", borderLeft: "1px solid #efeef5", background: c.pick && win > 0.5 ? "#f3fbf6" : undefined, color: "#45434f", ...rise(inn(t, c.at + 400 + ri * 250), 8) }}>
                  {c.vals[ri]}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div style={{ padding: "12px 18px", borderTop: "1px solid #efeef5", fontSize: 13.5, color: "#3c3a48", background: "#fbfbfe", opacity: inn(t, 19500, 500) }}>
          <b>Por qué:</b> todo lo que puede faltar tiene precio publicado con IVA, así que el año 1 se cierra antes de empezar. Fuentes: companyformations.ie y openforest.co, 4 dic. 2026.
        </div>
      </div>
      <Example y={530} text="Precios publicados el 4 dic. 2026 · sin descuentos inventados" />
    </div>
  );
}

// ── 05 · Enlaces ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { icon: <GovGlyph size={30} color={CRO} />, title: "CORE · registro mercantil (CRO)", url: "core.cro.ie", at: 1500 },
    { icon: <ShieldGlyph size={30} color={CRO} />, title: "RBO · titulares reales", url: "rbo.gov.ie", at: 3500 },
    { icon: <GovGlyph size={30} color={REV} />, title: "Revenue · eRegistration y TR2", url: "revenue.ie → Starting a business", at: 6000 },
    { icon: <BoxGlyph size={30} color={IRL} />, title: "Company Formations Ireland", url: "companyformations.ie → Price list", at: 8000 },
    { icon: <BankGlyph size={30} />, title: "Wise Business (solo mirar)", url: "wise.com/register/?profileType=BUSINESS", at: 11000 },
    { icon: <GovGlyph size={30} color={AMBER} />, title: "BOE · Ley 27/2014 (España)", url: "boe.es → BOE-A-2014-12328", at: 13000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={{ left: 170, top: 30, width: 940, padding: "26px 34px", ...rise(inn(t, 0, 600), 30) }}>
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
                  <small style={{ fontSize: 12.5, fontFamily: "var(--axr-code, monospace)" }}>{it.url}</small>
                </span>
              </li>
            );
          })}
        </ul>
        <p style={{ margin: "16px 0 0", fontSize: 14.5, color: "#8a5300", fontWeight: 700, opacity: inn(t, 15500, 500) }}>Todavía no pagues nada: primero, el plan y el coste del año.</p>
      </div>
    </div>
  );
}

// ── 06 · Descargables ─────────────────────────────────────
function Descargables({ t }: SceneProps) {
  const files = [
    { ext: "XLSX", color: "#1e7e45", name: FILE, use: "7 pestañas con fórmulas", at: 3500 },
    { ext: "DOCX", color: "#2b579a", name: "guia-senior-irlanda-ltd.docx", use: "Requisitos, pasos y riesgos", at: 4300 },
    { ext: "ZIP", color: "#6b4bd8", name: "documentos-modelo-irlanda-ltd.zip", use: "Modelos y checklist", at: 5100 },
    { ext: "ICS", color: AMBER, name: "calendario-obligaciones-irlanda-ltd.ics", use: "Plazos con aviso", at: 9500 },
    { ext: "CSV", color: "#0b7a6b", name: "calendario-obligaciones-irlanda-ltd.csv", use: "Reglas de cálculo", at: 10200 },
    { ext: "MD", color: "#4b4860", name: "prompts-irlanda-ltd.md", use: "Revisar y preguntar", at: 11000 },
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
        Los documentos son <b style={{ color: "#fff" }}>modelos</b>: los revisa tu proveedor o un solicitor en Irlanda antes de firmar.
      </div>
    </div>
  );
}

// ── 07 · El caso ──────────────────────────────────────────
const SUP: [string, string][] = [
  ["Sociedad", "Lúmina Analytics Limited (inventada)"],
  ["Actividad", "Analítica de datos B2B · clientes IE, DE, NL"],
  ["Socia 1 · directora", "Marta Quintana · 70 % · Madrid → Cork"],
  ["Socio 2 · director", "Andrés Vélez · 30 % · Medellín · sin PPSN"],
  ["¿Directora residente en el EEE?", "sí"],
  ["Secretaría", "Servicio del proveedor"],
  ["Beneficio comercial año 1", "40.000 €"],
  ["Ingresos pasivos año 1", "2.000 €"],
  ["Decisiones desde", "Cork (consejos trimestrales)"],
];

function Caso({ t }: SceneProps) {
  const starts = [800, 2200, 4600, 9600, 11800, 12800, 14600, 16000, 17200];
  const cur = starts.findIndex((s, i) => t >= s && (i === starts.length - 1 || t < starts[i + 1]));
  const rows: SRow[] = SUP.map(([q, a], i) => ({
    cells: [
      q,
      <span key="a">
        {typed(a, t, starts[i], 50)}
        {i === cur && !typingDone(a, t, starts[i], 50) && <Caret t={t} color={BLUE} />}
      </span>,
    ],
    hl: i === 8 && t > 17200,
  }));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={860} h={490} url={`docs.google.com/spreadsheets · ${FILE}`} style={rise(inn(t, 0, 600), 30)}>
        <Sheet tab="Supuestos" widths={[280, 500]} head={["Supuesto", "Valor (celdas amarillas)"]} rows={rows} inputCols={[1]} rh={33} sel={cur >= 0 ? [cur + 1, 1] : undefined} fxRef={cur >= 0 ? `C${cur + 4}` : "C4"} fx={cur >= 0 ? SUP[cur][1] : ""} />
      </AppWindow>
      <div style={{ position: "absolute", left: 940, top: 50, width: 290, display: "grid", gap: 12 }}>
        {[
          { n: "Marta Quintana", c: "Madrid → Cork · 70 %", col: IRL, at: 4500 },
          { n: "Andrés Vélez", c: "Medellín · 30 % · sin PPSN", col: "#e4462f", at: 9500 },
        ].map((p) => (
          <div key={p.n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.14)", ...pop(inn(t, p.at, 500)) }}>
            <Avatar n={p.n} col={p.col} />
            <span style={{ display: "grid" }}>
              <b style={{ fontSize: 15 }}>{p.n}</b>
              <small style={{ color: MUTED }}>{p.c}</small>
            </span>
          </div>
        ))}
        <div style={{ padding: "14px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.14)", ...pop(inn(t, 14500, 500)) }}>
          <small style={{ color: MUTED }}>Clientes</small>
          <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
            {["IE", "DE", "NL"].map((c) => (
              <Chip key={c} tone={VIOLET}>
                {c}
              </Chip>
            ))}
          </div>
          <b style={{ display: "block", fontSize: 22, marginTop: 8 }}>40.000 €</b>
          <small style={{ color: MUTED }}>beneficio previsto año 1</small>
        </div>
        <small style={{ color: MUTED, fontSize: 11.5, opacity: inn(t, 5000, 400) }}>Personas y empresa inventadas.</small>
      </div>
      {t > 19500 && <Turn t={t} at={19500} min={4} />}
    </div>
  );
}

// ── 08 · Residencia de la sociedad ────────────────────────
function Residencia({ t }: SceneProps) {
  const p1 = inn(t, 4000, 600);
  const p2 = inn(t, 9500, 600);
  const tie = inn(t, 15000, 600);
  const cork = inn(t, 20000, 600);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 34, ...rise(inn(t, 0)) }}>
        ¿Dónde <em>tributa</em> la sociedad?
      </h2>
      <Card x={80} y={130} w={500} p={p1} style={{ borderLeft: `8px solid ${IRL}` }}>
        <Kicker color={IRL}>Irlanda · revenue.ie</Kicker>
        <b style={{ display: "block", fontSize: 22, margin: "6px 0" }}>Constituida en Irlanda → residente</b>
        <span style={{ fontSize: 15, color: MUTED }}>Regla de incorporación (desde 2015), salvo que un convenio la haga residente en otro país. Las extranjeras, por «central management and control».</span>
      </Card>
      <Card x={700} y={130} w={500} p={p2} style={{ borderLeft: `8px solid ${AMBER}` }}>
        <Kicker color={AMBER}>España · art. 8 LIS</Kicker>
        <b style={{ display: "block", fontSize: 22, margin: "6px 0" }}>Dirección efectiva en España → residente</b>
        <span style={{ fontSize: 15, color: MUTED }}>«Cuando en él radique la dirección y control del conjunto de sus actividades».</span>
      </Card>
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }} aria-hidden>
        <path d="M330 300 C 330 360, 640 340, 640 390 M950 300 C 950 360, 640 340, 640 390" stroke="#ffb547" strokeWidth="3" fill="none" strokeDasharray="8 8" strokeDashoffset={-t / 30} opacity={tie} />
      </svg>
      <Card x={390} y={400} w={500} p={tie} tone="#fff4dc" style={{ textAlign: "center" }}>
        <Kicker color="#8a5300">Las dos la reclaman → manda el convenio</Kicker>
        <b style={{ display: "block", fontSize: 19, marginTop: 6 }}>Convenio España–Irlanda (BOE 27-12-1994)</b>
        <span style={{ display: "inline-flex", gap: 8, marginTop: 10, alignItems: "center", fontSize: 15, ...pop(cork) }}>
          <Avatar n="Marta Quintana" col={IRL} size={28} /> Marta decide en <b>Cork</b>
        </span>
      </Card>
    </div>
  );
}

// ── 09 · Director del EEE (s.137) ─────────────────────────
function DirectorEEE({ t }: SceneProps) {
  const q = inn(t, 4500, 500);
  const opts = [
    { k: "Sí: directora residente en el EEE", v: "Sin coste extra. España también es EEE (ojo: la residencia fiscal es otra cosa).", col: IRL, at: 4500, ok: true },
    { k: "No → bono de 25.000 €", v: "Hoy: 1.957,50 € IVA incl. por 2 años (Company Formations Ireland) · 1.600 € + IVA (Open Forest). No reembolsable.", col: AMBER, at: 9000 },
    { k: "No → certificado s.140", v: "Vínculo real y continuo con una actividad en Irlanda · Form B67 (40 €, papel) + declaración de Revenue de menos de 2 meses.", col: BLUE, at: 15500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 80, top: 34, width: 1120, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker">Companies Act 2014 · sección 137</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 30, letterSpacing: "-0.03em" }}>¿Hay al menos una persona directora residente en el EEE?</h3>
      </div>
      <div style={{ position: "absolute", left: 80, top: 250, width: 120, height: 120, borderRadius: 24, display: "grid", placeItems: "center", background: VIOLET, color: "#fff", fontSize: 50, fontWeight: 800, ...pop(q) }}>?</div>
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }} aria-hidden>
        {opts.map((o, i) => (
          <path key={o.k} d={`M200 310 C 250 310, 250 ${175 + i * 140}, 300 ${175 + i * 140}`} stroke={o.col} strokeWidth="3" fill="none" opacity={inn(t, o.at, 400)} />
        ))}
      </svg>
      {opts.map((o, i) => (
        <div key={o.k} style={{ position: "absolute", left: 300, top: 120 + i * 140, width: 640, padding: "14px 18px", borderRadius: 16, background: "#fff", borderLeft: `8px solid ${o.col}`, boxShadow: "0 14px 34px rgba(41,29,112,.14)", outline: o.ok && t > 21500 ? `3px solid ${IRL}` : undefined, ...rise(inn(t, o.at, 500), 14) }}>
          <b style={{ fontSize: 18, color: o.col }}>{o.k}</b>
          <div style={{ fontSize: 14.5, marginTop: 4, color: "#3c3a48", lineHeight: 1.4 }}>{o.v}</div>
        </div>
      ))}
      <div className="axr-vs__rule" style={{ left: 980, top: 130, bottom: "auto", width: 240, ...pop(inn(t, 11500, 500)) }}>
        <b>Truco</b> El bono se presenta con el A1. Si lo eliges, su renovación va al calendario el primer día.
      </div>
      <div style={{ position: "absolute", left: 980, top: 380, width: 240, display: "flex", gap: 10, alignItems: "center", padding: "12px 14px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.14)", ...pop(inn(t, 21500, 500)) }}>
        <Avatar n="Marta Quintana" col={IRL} />
        <span style={{ fontSize: 14 }}>
          <b>Marta cumple</b>
          <br />
          <small style={{ color: MUTED }}>Fuente: cro.ie · Leaflet 17</small>
        </span>
      </div>
      {t > 21500 && <Turn t={t} at={21800} min={3} />}
    </div>
  );
}

// ── 10 · Nombre en CORE ───────────────────────────────────
function Nombre({ t }: SceneProps) {
  const q = "Lúmina Analytics";
  const res = inn(t, 4200, 400);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={820} h={540} url="core.cro.ie · Company name search" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f6f7f9", color: INK }}>
          <div style={{ height: 52, display: "flex", alignItems: "center", gap: 12, padding: "0 22px", background: CRO, color: "#fff" }}>
            <GovGlyph size={28} color="#ffffff" />
            <b>CORE · Companies Registration Office</b>
          </div>
          <div style={{ padding: "26px 30px" }}>
            <b style={{ fontSize: 15 }}>Buscar un nombre</b>
            <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
              <span style={{ flex: 1, padding: "10px 12px", borderRadius: 8, border: `2px solid ${CRO}`, background: "#fff", fontSize: 16 }}>
                {typed(q, t, 1000, 14)}
                {!typingDone(q, t, 1000, 14) && <Caret t={t} color={CRO} />}
              </span>
              <span style={{ padding: "10px 18px", borderRadius: 8, background: CRO, color: "#fff", fontWeight: 700 }}>Buscar</span>
            </div>
            <div style={{ marginTop: 22, display: "grid", gap: 10, ...rise(res, 10) }}>
              <div style={{ padding: "14px 16px", borderRadius: 12, background: "#e7f6ee", border: `1.5px solid ${IRL}` }}>
                <b style={{ fontSize: 17 }}>LÚMINA ANALYTICS LIMITED</b>
                <div style={{ fontSize: 13.5, color: IRL, fontWeight: 700, marginTop: 4 }}>✓ No hay ninguna sociedad registrada con este nombre</div>
              </div>
              {["LUMEN ANALYTICS DAC (ejemplo)", "LUMINA DATA SERVICES LIMITED (ejemplo)"].map((x) => (
                <div key={x} style={{ padding: "10px 16px", borderRadius: 12, background: "#fff", border: "1px solid #e2e2ea", fontSize: 13.5, color: MUTED }}>
                  Parecido: {x}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 22, padding: "14px 16px", borderRadius: 12, background: "#fff", border: "1px dashed #b8b6c6", ...rise(inn(t, 9500, 500), 10) }}>
              <b>Reservar nombre</b> · 25 € · 28 días
              <div style={{ fontSize: 13, color: MUTED, marginTop: 4 }}>Si presentas el A1 en esos 28 días, la tasa del A1 baja 25 €.</div>
            </div>
          </div>
        </div>
      </AppWindow>
      <Card x={910} y={90} w={320} p={inn(t, 4000, 500)}>
        <Kicker>Terminación</Kicker>
        <b style={{ fontSize: 22 }}>Limited · Teoranta</b>
        <div style={{ fontSize: 13.5, color: MUTED, marginTop: 4 }}>Obligatoria en una LTD (o sus abreviaturas Ltd / Teo).</div>
      </Card>
      <Card x={910} y={260} w={320} p={inn(t, 14000, 500)} tone="#fff4dc">
        <Kicker color="#8a5300">Joya</Kicker>
        <div style={{ fontSize: 15, fontWeight: 600 }}>¿A1 listo hoy? No reserves: presenta. Reserva solo si vas a tardar días.</div>
      </Card>
      <Cursor t={t} path={[[600, [700, 300]], [900, [280, 200]], [3800, [560, 200]], [4000, [560, 200]], [9000, [500, 470]], [12000, [500, 470]]]} clicks={[4000]} />
    </div>
  );
}

// ── 11 · Constitución ─────────────────────────────────────
function Constitucion({ t }: SceneProps) {
  const clauses = [
    { k: "1. Nombre", v: "Lúmina Analytics Limited", at: 4500 },
    { k: "2. Tipo", v: "Private company limited by shares (LTD), Parte 2 de la Companies Act 2014", at: 5600 },
    { k: "3. Capital", v: "Acciones ordinarias de 1 € · emitidas 100 (70 / 30)", at: 9500 },
    { k: "4. Directores", v: "Mínimo 1; si hay uno solo, la secretaría es otra persona", at: 11000 },
    { k: "5. Consejo", v: "Las reuniones del consejo se celebran en Irlanda", at: 15500, hl: true },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={760} h={560} url="03-notas-constitucion-ltd.docx" style={rise(inn(t, 0, 600), 30)}>
        <DocPage title="Constitución · LTD (modelo para revisar)" sub="Base: CRO, Info Leaflet 1, apéndice 5 · caso inventado" scroll={track(t, [[0, 0], [14000, 0], [16000, 40]])}>
          {clauses.map((c) => (
            <div key={c.k} style={{ margin: "14px 0", padding: c.hl && t > 15500 ? "8px 10px" : undefined, borderRadius: 8, background: c.hl && t > 15500 ? "#e7f6ee" : undefined, ...rise(inn(t, c.at, 450), 8) }}>
              <b style={{ fontSize: 14 }}>{c.k}</b>
              <div style={{ fontSize: 13.5, marginTop: 2 }}>{c.v}</div>
            </div>
          ))}
          <div style={{ marginTop: 26, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, ...rise(inn(t, 20000, 500), 8) }}>
            {["Suscriptora: Marta Quintana", "Suscriptor: Andrés Vélez"].map((s) => (
              <div key={s} style={{ fontSize: 12.5 }}>
                <div style={{ height: 30, borderBottom: "1.5px solid #333", fontFamily: "cursive", fontSize: 18 }}>{t > 20800 ? s.split(": ")[1] : ""}</div>
                {s} · fecha: 11/01/2027
                <div style={{ color: GREEN, fontWeight: 700 }}>Testigo: nombre, dirección y firma</div>
              </div>
            ))}
          </div>
        </DocPage>
      </AppWindow>
      <Card x={850} y={60} w={380} p={inn(t, 1000, 500)}>
        <Kicker>LTD = un solo documento</Kicker>
        <div style={{ fontSize: 15 }}>La constitución sustituye al antiguo memorandum y articles.</div>
      </Card>
      <Card x={850} y={200} w={380} p={inn(t, 15500, 500)} tone="#e7f6ee">
        <Kicker color={IRL}>Sustancia por escrito</Kicker>
        <div style={{ fontSize: 15 }}>La cláusula 5 no te hace residente sola: cuenta que las reuniones se celebren allí de verdad.</div>
      </Card>
      <Card x={850} y={360} w={380} p={inn(t, 20000, 500)} tone="#fff4dc">
        <Kicker color="#8a5300">Firma con testigo y fecha</Kicker>
        <div style={{ fontSize: 15 }}>Sin testigo o sin fecha, el A1 vuelve. El CRO no redacta constituciones: el modelo lo revisa tu proveedor.</div>
      </Card>
    </div>
  );
}

// ── 12 · Form A1 ──────────────────────────────────────────
function A1({ t }: SceneProps) {
  const step = t < 4500 ? 0 : t < 9500 ? 1 : t < 15000 ? 2 : t < 20000 ? 3 : 4;
  const sets: Field[][] = [
    [
      { label: "Nombre de la sociedad", value: "Lúmina Analytics Limited", at: 1000, wide: true },
      { label: "Tipo", value: "LTD · private company limited by shares", at: 2200 },
      { label: "Tasa", value: "50 € · pago con tarjeta", at: 3200 },
    ],
    [
      { label: "Directora 1", value: "Marta Quintana · Cork, Irlanda", at: 5000 },
      { label: "Residencia", value: "Residente en el EEE", at: 6200 },
      { label: "Director 2", value: "Andrés Vélez · Medellín, Colombia", at: 7400 },
      { label: "Identificador", value: "IPN (Form VIF), sin PPSN", at: 8500 },
    ],
    [
      { label: "Secretaría", value: "Servicio de secretaría del proveedor", at: 10000, wide: true },
      { label: "Comprobación s.134", value: "Directora ≠ secretaria", at: 12500, hint: "Si la misma persona firma por las dos, el CRO lo rechaza" },
    ],
    [
      { label: "Domicilio social", value: "Servicio del proveedor (Irlanda)", at: 15500 },
      { label: "Actividad", value: "Consultoría de analítica de datos", at: 16800 },
      { label: "Capital emitido", value: "100 acciones de 1 € (70 / 30)", at: 18000, wide: true },
    ],
    [
      { label: "Declaración s.137", value: "Directora residente en el EEE: Marta Quintana", at: 20400, wide: true },
      { label: "Bono", value: "No aplica", at: 22200 },
      { label: "Presenta", value: "Proveedor, con firmas de los cargos", at: 23200 },
    ],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={900} h={560} url="core.cro.ie · Form A1 Online" style={rise(inn(t, 0, 600), 30)}>
        <FormPage
          t={t}
          head="CORE · Form A1 · Incorporación"
          sub="Lúmina Analytics Limited"
          color={CRO}
          steps={["Sociedad", "Directores", "Secretaría", "Domicilio y capital", "s.137 y envío"]}
          step={step}
          fields={sets[step]}
          footer={
            <div style={{ padding: "12px 22px", borderTop: "1px solid #e2e2ea", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff" }}>
              <small style={{ color: MUTED }}>Solo online · 50 €</small>
              <span style={{ padding: "9px 18px", borderRadius: 8, background: t > 24000 ? IRL : CRO, color: "#fff", fontWeight: 700 }}>{t > 24000 ? "✓ Enviado · en cola" : "Siguiente →"}</span>
            </div>
          }
        />
      </AppWindow>
      <div style={{ position: "absolute", left: 990, top: 90, width: 240, display: "grid", gap: 12 }}>
        {[
          { k: "Tasa A1", v: "50 €", at: 600 },
          { k: "Directores", v: "2 (1 del EEE)", at: 5000 },
          { k: "Secretaría", v: "Proveedor", at: 10000 },
          { k: "Capital", v: "100 €", at: 18000 },
        ].map((x) => (
          <div key={x.k} style={{ padding: "12px 14px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.14)", ...pop(inn(t, x.at, 500)) }}>
            <small style={{ color: MUTED }}>{x.k}</small>
            <b style={{ display: "block", fontSize: 19 }}>{x.v}</b>
          </div>
        ))}
      </div>
      <Toast t={t} at={24200} until={28000} x={420} y={604} tone="ok">
        A1 presentado · el CRO tramita por fecha de entrada
      </Toast>
    </div>
  );
}

// ── 13 · Plazos ───────────────────────────────────────────
function Plazos({ t }: SceneProps) {
  const data = [
    ["Firmas de constitución y consentimientos", "Lun 11/01/2027", "Día 0"],
    ["VIF de Andrés resuelto (IPN)", "Lun 04/01/2027", "5 hábiles antes"],
    ["A1 presentado en CORE", "Mar 12/01/2027", "+1 hábil"],
    ["Certificado de incorporación (estimado)", "Lun 25/01/2027", "+9 hábiles (cola del CRO)"],
    ["eRegistration en Revenue (CT, IVA, nómina)", "Mar 02/02/2027", "+5 hábiles (1 feb. festivo)"],
    ["Fin de los 30 días para el alta en sociedades", "Mié 24/02/2027", "30 días"],
    ["Solicitud de Wise Business", "Mar 26/01/2027", "con el certificado"],
    ["Fin del plazo del RBO", "Vie 25/06/2027", "5 meses"],
  ];
  const rows: SRow[] = data.map((r, i) => ({ cells: r.map((c, j) => (t > 1500 + i * 400 || j === 0 ? c : "")), hl: i === 3 && t > 11000 }));
  return (
    <div className="axr-vs axr-vs--soft">
      <Card x={60} y={36} w={430} p={inn(t, 0, 600)}>
        <Kicker color={CRO}>cro.ie · tiempos de tramitación del día</Kicker>
        <div style={{ fontSize: 14, color: MUTED, marginTop: 6 }}>Publicado cada día. El 4 dic. 2026:</div>
        <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
          <div style={{ padding: "10px 12px", borderRadius: 12, background: "#f3f2f8", ...rise(inn(t, 4500, 500), 8) }}>
            <b>A1 ordinario</b> · entradas del <b>17 nov. 2026</b>
          </div>
          <div style={{ padding: "10px 12px", borderRadius: 12, background: "#f3f2f8", ...rise(inn(t, 6000, 500), 8) }}>
            <b>A1 Fé Phráinn</b> · entradas del <b>27 nov. 2026</b>
          </div>
        </div>
        <b style={{ display: "block", marginTop: 12, fontSize: 26, color: CRO, ...pop(inn(t, 8000, 500)) }}>≈ 2,5 semanas</b>
      </Card>
      <AppWindow x={520} y={36} w={710} h={430} url={`docs.google.com/spreadsheets · ${FILE}`} style={rise(inn(t, 1000, 600), 30)}>
        <Sheet tab="Cronograma" widths={[330, 150, 160]} head={["Hito del caso", "Fecha", "Regla"]} rows={rows} rh={34} startRow={6} sel={t > 11000 ? [4, 1] : undefined} fxRef={t > 11000 ? "C10" : "C7"} fx={t > 11000 ? "=WORKDAY(C9,C4,$H$7:$H$16)" : "=C3"} />
      </AppWindow>
      <div className="axr-vs__rule" style={{ left: 60, top: 380, bottom: "auto", width: 430, background: "#ffd9d2", ...pop(inn(t, 15000, 500)) }}>
        <b>El error que más retrasa:</b> una firma sin testigo o sin fecha. El A1 vuelve y entra de nuevo en la cola.
      </div>
      <Example x={520} y={490} />
      {t > 20500 && <Turn t={t} at={20500} min={7} />}
    </div>
  );
}

// ── 14 · RBO ──────────────────────────────────────────────
function Rbo({ t }: SceneProps) {
  const bos = [
    { n: "Marta Quintana", pct: 70, id: "PPSN (tras mudarse)", col: IRL, at: 9000 },
    { n: "Andrés Vélez", pct: 30, id: "IPN vía Form VIF", col: "#e4462f", at: 10200 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={760} h={560} url="rbo.gov.ie · Register of Beneficial Ownership" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f6f7f9", color: INK }}>
          <div style={{ height: 52, display: "flex", alignItems: "center", gap: 12, padding: "0 22px", background: "#1d3f6e", color: "#fff" }}>
            <ShieldGlyph size={28} color="#ffffff" />
            <b>RBO · Beneficial owners</b>
            <span style={{ marginLeft: "auto", fontSize: 12.5 }}>Gratis · online</span>
          </div>
          <div style={{ padding: "20px 26px", display: "grid", gap: 14 }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center", ...rise(inn(t, 4000, 500), 8) }}>
              <Chip tone={VIOLET}>Incorporación 25/01/2027</Chip>
              <span style={{ fontSize: 18 }}>→</span>
              <Chip tone={RED}>Límite 25/06/2027 · 5 meses</Chip>
            </div>
            {bos.map((b) => (
              <div key={b.n} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 14, background: "#fff", border: "1px solid #e2e2ea", ...rise(inn(t, b.at, 500), 10) }}>
                <Avatar n={b.n} col={b.col} />
                <span style={{ flex: 1 }}>
                  <b style={{ fontSize: 16 }}>{b.n}</b>
                  <div style={{ fontSize: 13, color: MUTED }}>Participación: {b.pct} % · más del 25 %</div>
                </span>
                <Chip tone={b.pct === 30 && t > 13500 ? AMBER : GREEN}>{b.id}</Chip>
              </div>
            ))}
            <div style={{ padding: "14px 16px", borderRadius: 14, background: "#fff4dc", ...rise(inn(t, 13500, 500), 10) }}>
              <b>Sin PPSN → Form VIF del CRO → IPN</b>
              <div style={{ fontSize: 13.5, marginTop: 4 }}>
                Desde el 30 abr. 2026: firma ante testigo <b>en persona</b> (ya no vale el testigo online). El IPN sirve para el A1 y el RBO.
              </div>
            </div>
            <div style={{ fontSize: 12.5, color: MUTED, ...rise(inn(t, 16000, 400), 6) }}>Cambios posteriores: 14 días. Fuentes: rbo.gov.ie/faqs · cro.ie (Form VIF).</div>
          </div>
        </div>
      </AppWindow>
      <div className="axr-vs__rule" style={{ left: 850, top: 120, bottom: "auto", width: 370, ...pop(inn(t, 15000, 500)) }}>
        <b>Triquiñuela:</b> haz el VIF antes del A1. Encontrar testigo presencial lleva días a quien vive fuera.
      </div>
      {t > 19000 && <Turn t={t} at={19500} min={3} />}
    </div>
  );
}

// ── 15 · Revenue ──────────────────────────────────────────
function Revenue({ t }: SceneProps) {
  const no = inn(t, 4500, 500);
  const yes = inn(t, 11000, 500);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 80, top: 34, width: 1120, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker">Revenue · sociedades, IVA y nómina</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 30, letterSpacing: "-0.03em" }}>¿Online o en papel? Depende de tus directores</h3>
      </div>
      <Card x={80} y={120} w={540} p={no} tone="#fff1ef" style={{ borderTop: `8px solid ${RED}` }}>
        <Kicker color={RED}>Sin directores residentes en Irlanda</Kicker>
        <b style={{ display: "block", fontSize: 21, margin: "6px 0" }}>eRegistration no disponible</b>
        <div style={{ fontSize: 15 }}>
          Formulario <b>TR2</b> en papel (sociedad residente) o <b>TR2 (FT)</b> (no residente). O un contable que actúe como agente en ROS.
        </div>
      </Card>
      <Card x={660} y={120} w={540} p={yes} tone="#eafaf1" style={{ borderTop: `8px solid ${IRL}` }}>
        <Kicker color={IRL}>El caso: Marta vive en Cork</Kicker>
        <b style={{ display: "block", fontSize: 21, margin: "6px 0" }}>eRegistration</b>
        <div style={{ fontSize: 15 }}>Con su PPSN: sociedades (CT), IVA y empleador (PAYE/PRSI) en el mismo alta.</div>
      </Card>
      <div style={{ position: "absolute", left: 80, top: 330, width: 1120, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div style={{ padding: "16px 20px", borderRadius: 16, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...rise(inn(t, 16000, 500), 10) }}>
          <Kicker color={REV}>Plazo</Kicker>
          <b style={{ fontSize: 24 }}>30 días</b>
          <div style={{ fontSize: 14, color: MUTED }}>para registrarse en sociedades desde que empiezas a operar</div>
        </div>
        <div style={{ padding: "16px 20px", borderRadius: 16, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...rise(inn(t, 20000, 500), 10) }}>
          <Kicker color={REV}>Pruebas de actividad (TDM 38-01-03b)</Kicker>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6 }}>
            {["Contrato del coworking", "Contratos con clientes", "Facturas", "Clientes y proveedores", "Proyecciones"].map((x, i) => (
              <span key={x} style={pop(inn(t, 20400 + i * 300, 400))}>
                <Chip tone={REV}>{x}</Chip>
              </span>
            ))}
          </div>
        </div>
      </div>
      <Example y={500} text="Fuente: revenue.ie (eRegistration, TR2, TDM 38-01-03a/b) · 4 dic. 2026" />
    </div>
  );
}

// ── 16 · IVA ──────────────────────────────────────────────
function Iva({ t }: SceneProps) {
  const inv = inn(t, 9500, 600);
  const dests: [number, number, string][] = [
    [930, 110, "DE"],
    [1090, 190, "NL"],
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ position: "absolute", left: 80, top: 60, display: "flex", gap: 20 }}>
        {[
          { k: "Servicios", v: "42.500 €", at: 0 },
          { k: "Bienes", v: "85.000 €", at: 1500 },
        ].map((x) => (
          <div key={x.k} style={{ width: 250, padding: "18px 20px", borderRadius: 18, background: "#fff", color: INK, ...pop(inn(t, x.at, 500)) }}>
            <small style={{ color: MUTED }}>Umbral de IVA · {x.k}</small>
            <b style={{ display: "block", fontSize: 34 }}>{x.v}</b>
          </div>
        ))}
      </div>
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }} aria-hidden>
        <circle cx="770" cy="150" r="34" fill="#5fd39a" opacity={inn(t, 4500, 500)} />
        <text x="770" y="157" textAnchor="middle" fontSize="20" fontWeight="800" fill={INK} opacity={inn(t, 4500, 500)}>
          IE
        </text>
        {dests.map(([x, y, c], i) => (
          <g key={c} opacity={inn(t, 5000 + i * 500, 500)}>
            <path d={`M804 150 C 850 150, ${x - 60} ${y}, ${x - 30} ${y}`} stroke="#ffb547" strokeWidth="3" fill="none" strokeDasharray="8 8" strokeDashoffset={-t / 30} />
            <circle cx={x} cy={y} r="30" fill="#fff" />
            <text x={x} y={y + 7} textAnchor="middle" fontSize="20" fontWeight="800" fill={INK}>
              {c}
            </text>
          </g>
        ))}
      </svg>
      <AppWindow x={80} y={260} w={700} h={330} url="factura-0007.pdf" style={rise(inv, 20)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: "20px 26px", fontSize: 13.5 }}>
          <b style={{ fontSize: 18 }}>Lúmina Analytics Limited</b> <small style={{ color: MUTED }}>· IVA: IE (ejemplo)</small>
          <div style={{ marginTop: 10 }}>Cliente: Datenwerk GmbH (inventado) · USt-IdNr.: DE (ejemplo)</div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, padding: "8px 0", borderTop: "1px solid #eee", borderBottom: "1px solid #eee" }}>
            <span>Dashboard de ventas · 20 días</span>
            <b>12.000,00 €</b>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
            <span>IVA</span>
            <b>0,00 €</b>
          </div>
          <div style={{ marginTop: 14, padding: "10px 12px", borderRadius: 10, background: "#fff4dc", fontWeight: 700, ...pop(inn(t, 12500, 500)) }}>Reverse charge · inversión del sujeto pasivo (servicio B2B intracomunitario)</div>
        </div>
      </AppWindow>
      <div style={{ position: "absolute", left: 820, top: 300, width: 400, padding: "18px 20px", borderRadius: 18, background: "#fff", color: INK, ...pop(inn(t, 16500, 500)) }}>
        <Kicker color={IRL}>Decisión del caso</Kicker>
        <b style={{ display: "block", fontSize: 19, marginTop: 6 }}>IVA desde el principio, aunque no llegue al umbral</b>
        <div style={{ fontSize: 14, color: MUTED, marginTop: 6 }}>Para facturar B2B en la UE y presentar la declaración recapitulativa (VIES). Confírmalo con tu contable.</div>
      </div>
      <Example y={610} dark text="Fuente: revenue.ie · umbrales vigentes desde el 1 ene. 2025 · factura de ejemplo" />
    </div>
  );
}

// ── 17 · Impuesto ─────────────────────────────────────────
function Impuesto({ t }: SceneProps) {
  const left = CT_CASE.trading - CT_CASE.ctTrading;
  const rows: SRow[] = [
    { cells: ["Beneficio comercial", "40.000 €", "dato"], bg: [undefined, "#fff4dc"] },
    { cells: ["Ingresos pasivos (intereses)", "2.000 €", "dato"], bg: [undefined, "#fff4dc"] },
    { cells: ["Reparto previsto en 18 meses", "0 €", "dato"], bg: [undefined, "#fff4dc"] },
    { cells: ["Impuesto comercial (12,5 %)", t > 5200 ? eur(CT_CASE.ctTrading) : "", "=C4*12,5%"], hl: t > 4500 && t < 8500 },
    { cells: ["Impuesto pasivo (25 %)", t > 9200 ? eur(CT_CASE.ctPassive) : "", "=C5*25%"], hl: t > 8500 && t < 12500 },
    { cells: ["Total impuesto", t > 10500 ? eur(CT_CASE.ctTrading + CT_CASE.ctPassive) : "", "=C7+C8"], bold: true },
    { cells: ["Renta de servicios no repartida", t > 14000 ? eur(left) : "", "=C4-C7-C6"] },
    { cells: ["Recargo s.441 (15 % de la mitad)", t > 19000 ? `hasta ${eur(CT_CASE.surcharge)}` : "", "=MAX(0,C10)/2*15%"], hl: t > 18500, bg: [undefined, t > 19000 ? "#f8d7d3" : undefined] },
  ];
  const sel: [number, number] | undefined = t > 18500 ? [8, 1] : t > 8500 ? [5, 1] : t > 4500 ? [4, 1] : undefined;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={820} h={500} url={`docs.google.com/spreadsheets · ${FILE}`} style={rise(inn(t, 0, 600), 30)}>
        <Sheet tab="Impuesto" widths={[330, 170, 230]} head={["Concepto", "Caso", "Fórmula"]} rows={rows} num={[1]} sel={sel} fxRef={sel ? `C${sel[0] + 3}` : "C4"} fx={sel ? String(rows[sel[0] - 1].cells[2]) : "40000"} />
      </AppWindow>
      <Card x={900} y={40} w={330} p={inn(t, 1000, 500)}>
        <Kicker color={IRL}>revenue.ie</Kicker>
        <div style={{ fontSize: 15 }}>
          <b>12,5 %</b> beneficio comercial · <b>25 %</b> rentas no comerciales
        </div>
      </Card>
      <Card x={900} y={160} w={330} p={inn(t, 12500, 500)} tone="#fff1ef">
        <Kicker color={RED}>La joya: s.441</Kicker>
        <div style={{ fontSize: 14.5, lineHeight: 1.4 }}>
          Sociedad cerrada de servicios profesionales: recargo del <b>15 %</b> sobre la mitad de la renta de servicios no repartida en 18 meses (y 20 % sobre la pasiva).
        </div>
      </Card>
      <Card x={900} y={360} w={330} p={inn(t, 20000, 500)}>
        <Kicker>Cómo se evita</Kicker>
        <div style={{ fontSize: 14.5 }}>Repartiendo a tiempo (retención del 25 % salvo exención) o justificando reservas. Lo decide tu contable.</div>
      </Card>
      <Example x={50} y={556} text="Cálculo simplificado del caso · confírmalo con un chartered accountant" />
      {t > 22500 && <Turn t={t} at={22500} min={6} />}
    </div>
  );
}

// ── 18 · Sustancia ────────────────────────────────────────
function Sustancia({ t }: SceneProps) {
  const items = [
    { k: "Consejos en Irlanda con acta", v: "Trimestrales, en Cork: lugar, hora, asistentes, decisiones", at: 4000 },
    { k: "Oficina", v: "Coworking en Cork desde marzo (contrato a nombre de la LTD)", at: 6000 },
    { k: "Banco operado desde allí", v: "Pagos y firmas desde Irlanda", at: 9000 },
    { k: "Contratos firmados allí", v: "Lugar de firma: Cork", at: 10500 },
    { k: "Una persona en nómina", v: "Marta, desde el mes 3 (PAYE)", at: 12000 },
  ];
  const score = items.filter((x) => t > x.at + 400).length;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 34, ...rise(inn(t, 0)) }}>
        Sustancia <em>real</em>, no un papel
      </h2>
      <div style={{ position: "absolute", left: 80, top: 130, width: 700, display: "grid", gap: 12 }}>
        {items.map((x) => {
          const on = t > x.at + 400;
          return (
            <div key={x.k} style={{ display: "flex", gap: 14, alignItems: "center", padding: "13px 16px", borderRadius: 14, background: "#fff", color: INK, ...rise(inn(t, x.at, 500), 12) }}>
              <span style={{ display: "grid", placeItems: "center", width: 30, height: 30, borderRadius: 8, background: on ? IRL : "#e8e8ee", color: "#fff", fontWeight: 800 }}>{on ? "✓" : ""}</span>
              <span>
                <b style={{ fontSize: 16.5 }}>{x.k}</b>
                <div style={{ fontSize: 13.5, color: MUTED }}>{x.v}</div>
              </span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 830, top: 130, width: 380, padding: "22px", borderRadius: 20, background: "#fff", color: INK, textAlign: "center", ...pop(inn(t, 4000, 500)) }}>
        <Kicker color={IRL}>Pruebas del caso</Kicker>
        <b style={{ display: "block", fontSize: 64, color: IRL }}>{score}/5</b>
        <div style={{ fontSize: 14, color: MUTED }}>Revenue lo mira para el IVA; España, para decidir la residencia.</div>
      </div>
      <div style={{ position: "absolute", left: 830, top: 390, width: 380, padding: "18px 20px", borderRadius: 18, background: "#fff4dc", color: INK, ...pop(inn(t, 18500, 500)) }}>
        <b style={{ fontSize: 17 }}>Si una inspección leyera tus correos, ¿dónde diría que se decide?</b>
        <div style={{ fontSize: 13.5, color: "#6a5f2e", marginTop: 6 }}>Prompt «abogado del diablo» en prompts-irlanda-ltd.md</div>
      </div>
    </div>
  );
}

// ── 19 · Banca ────────────────────────────────────────────
function Banca({ t }: SceneProps) {
  const cols = [
    { n: "Wise Business", at: 5000, pick: true, v: ["60 € una vez", "Sin cuota", "Belga (BE)", "Remoto"] },
    { n: "Revolut Business", at: 11500, v: ["—", "Desde 10 €/mes", "Irlandés (IE)", "Remoto"] },
    { n: "AIB", at: 16000, v: ["Tarifa AIB", "Tarifa AIB", "Irlandés (IE)", "Sucursal; docs extra si no reside"] },
  ];
  const rowsL = ["Alta", "Cuota", "IBAN en EUR", "Apertura"];
  const win = inn(t, 20000, 500);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 90, top: 34, width: 1100, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker">Banca · 3 opciones</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 30, letterSpacing: "-0.03em" }}>Dónde cobra Lúmina</h3>
      </div>
      <div style={{ position: "absolute", left: 90, top: 118, width: 1100, borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", overflow: "hidden", ...rise(inn(t, 2000, 600), 20) }}>
        <div style={{ display: "grid", gridTemplateColumns: "200px repeat(3, 1fr)", fontSize: 14.5 }}>
          <span />
          {cols.map((c) => (
            <div key={c.n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 16px", background: c.pick && win > 0.5 ? "#e7f6ee" : "#fafafe", borderLeft: "1px solid #efeef5", opacity: 0.35 + inn(t, c.at, 500) * 0.65 }}>
              <BankGlyph size={30} color={c.pick ? "#2f7d32" : BLUE} />
              <b style={{ fontSize: 16 }}>{c.n}</b>
              {c.pick && <Chip tone={IRL} style={{ marginLeft: "auto", ...pop(win) }}>Para cobrar</Chip>}
            </div>
          ))}
          {rowsL.map((r, ri) => (
            <div key={r} style={{ display: "contents" }}>
              <span style={{ padding: "12px 16px", borderTop: "1px solid #efeef5", fontWeight: 700, color: "#45434f" }}>{r}</span>
              {cols.map((c) => (
                <span key={c.n} style={{ padding: "12px 16px", borderTop: "1px solid #efeef5", borderLeft: "1px solid #efeef5", color: "#45434f", background: c.pick && win > 0.5 ? "#f3fbf6" : undefined, ...rise(inn(t, c.at + 300 + ri * 250), 8) }}>
                  {c.v[ri]}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="axr-vs__rule" style={{ left: 90, top: 400, bottom: "auto", width: 520, maxWidth: 520, ...pop(inn(t, 8000, 500)) }}>
        <b>Ojo:</b> los datos en euros de Wise son belgas. Si alguien te pide IBAN irlandés, Revolut lo da en todos sus planes.
      </div>
      <Card x={650} y={400} w={540} p={win} tone="#eafaf1">
        <Kicker color={IRL}>Plan del caso</Kicker>
        <div style={{ fontSize: 15.5 }}>Wise para cobrar desde el día 1. Con Marta en Cork y la LTD con historial, banco irlandés para crédito.</div>
      </Card>
      <Example x={90} y={560} text="Precios: wise.com/ie/pricing/business · revolut.com/en-IE · aib.ie · 4 dic. 2026" />
    </div>
  );
}

// ── 20 · Calendario ───────────────────────────────────────
function Calendario({ t }: SceneProps) {
  const items = [
    { d: "25 ene. 2027", k: "Incorporación", v: "Día 0 del caso", col: VIOLET, at: 500 },
    { d: "25 jun. 2027", k: "RBO", v: "5 meses", col: RED, at: 3000 },
    { d: "25 jul. 2027", k: "Fecha del 1.er B1", v: "6 meses", col: CRO, at: 5500 },
    { d: "19 sep. 2027", k: "Presentar B1", v: "56 días · 20 €", col: CRO, at: 8000 },
    { d: "31 dic. 2027", k: "Cierre", v: "Primer ejercicio", col: MUTED, at: 13000 },
    { d: "23 sep. 2028", k: "CT1 + pago", v: "Por ROS", col: REV, at: 14500 },
  ];
  const step = 1000 / (items.length - 1);
  const grow = ease.out(prog(t, 500, 15000));
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 34, ...rise(inn(t, 0)) }}>
        El calendario del <em>primer año</em>
      </h2>
      <div style={{ position: "absolute", left: 140, top: 150, width: 1000 }}>
        <div style={{ position: "absolute", left: 0, top: 34, height: 4, width: 1000 * grow, borderRadius: 2, background: "#b9b2ff" }} />
        {items.map((m, i) => (
          <div key={m.k} style={{ position: "absolute", left: i * step - 80, top: 0, width: 160, textAlign: "center", ...pop(inn(t, m.at, 500)) }}>
            <b style={{ display: "block", fontSize: 13, color: "#ffcf7a" }}>{m.d}</b>
            <i style={{ display: "block", width: 18, height: 18, margin: "6px auto 0", borderRadius: "50%", background: m.col, border: "3px solid #fff" }} />
            <div style={{ marginTop: i % 2 ? 80 : 12, padding: "10px", borderRadius: 12, background: "#fff", color: INK, borderTop: `4px solid ${m.col}` }}>
              <b style={{ display: "block", fontSize: 14 }}>{m.k}</b>
              <small style={{ fontSize: 12, color: MUTED }}>{m.v}</small>
            </div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 90, top: 440, width: 530, padding: "16px 18px", borderRadius: 16, background: "#fff1ef", color: INK, fontSize: 15, ...pop(inn(t, 11000, 500)) }}>
        <b>B1 tarde:</b> 100 € + 3 €/día hasta 1.200 €. Dos retrasos en 5 años: 2 años sin exención de auditoría.
      </div>
      <div style={{ position: "absolute", left: 660, top: 440, width: 530, padding: "16px 18px", borderRadius: 16, background: "#eafaf1", color: INK, fontSize: 15, ...pop(inn(t, 17000, 500)) }}>
        <b>Primer ejercicio:</b> sin impuesto a cuenta si el impuesto es inferior a 200.000 €; se paga con el CT1.
      </div>
      {t > 21000 && <Turn t={t} at={21000} min={3} />}
      <Example y={590} dark text="Fuentes: cro.ie · rbo.gov.ie · revenue.ie (TDM 38-02-07) · fechas del caso inventado" />
    </div>
  );
}

// ── 21 · Triquiñuelas ─────────────────────────────────────
function Trucos({ t }: SceneProps) {
  const tips = [
    { n: "01", k: "Reserva solo si vas a tardar", v: "25 € que se descuentan del A1 si presentas en 28 días.", at: 4000 },
    { n: "02", k: "VIF antes del A1", v: "Testigo presencial desde el 30 abr. 2026: búscalo con tiempo.", at: 9000 },
    { n: "03", k: "Bono: renovación el día uno", v: "Los proveedores lo venden por 2 años: al calendario.", at: 14000 },
    { n: "04", k: "«Cork» en cada acta", v: "Lugar, hora, asistentes y decisiones.", at: 19000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 80, top: 34, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker">Triquiñuelas legales</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 30, letterSpacing: "-0.03em" }}>Lo que sabe quien lo ha hecho muchas veces</h3>
      </div>
      {tips.map((x, i) => (
        <div key={x.n} style={{ position: "absolute", left: 80 + (i % 2) * 570, top: 140 + Math.floor(i / 2) * 200, width: 540, minHeight: 170, padding: "20px 22px", borderRadius: 20, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.14)", color: INK, ...pop(inn(t, x.at, 500)) }}>
          <span style={{ fontSize: 30, fontWeight: 800, color: IRL }}>{x.n}</span>
          <b style={{ display: "block", fontSize: 20, marginTop: 4 }}>{x.k}</b>
          <div style={{ fontSize: 15, color: MUTED, marginTop: 6 }}>{x.v}</div>
        </div>
      ))}
    </div>
  );
}

// ── 22 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  const errs = [
    { k: "Directora única = secretaria", fix: "El CRO rechaza el formulario. Pon otra persona o un servicio.", at: 3500 },
    { k: "Alta online sin directores residentes", fix: "No existe: TR2 en papel o agente en ROS.", at: 8000 },
    { k: "No repartir en 18 meses", fix: "Recargo s.441: 15 % sobre la mitad.", at: 12500 },
    { k: "«La LTD cambia dónde tributo yo»", fix: "No: tú tributas donde vives.", at: 16500 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 34, ...rise(inn(t, 0)) }}>
        Cuatro errores <em>caros</em>
      </h2>
      {errs.map((e, i) => (
        <div key={e.k} style={{ position: "absolute", left: 90 + (i % 2) * 560, top: 140 + Math.floor(i / 2) * 210, width: 530, padding: "20px 22px", borderRadius: 18, background: "#fff", color: INK, ...rise(inn(t, e.at, 500), 16) }}>
          <b style={{ display: "block", fontSize: 19, color: RED, textDecoration: t > e.at + 1800 ? "line-through" : undefined }}>✕ {e.k}</b>
          <div style={{ marginTop: 10, fontSize: 16, color: IRL, fontWeight: 700, opacity: inn(t, e.at + 1800, 400) }}>✓ {e.fix}</div>
        </div>
      ))}
    </div>
  );
}

// ── 23 · Asesores ─────────────────────────────────────────
const QS = [
  "Con los consejos en Cork y Marta residente allí, ¿dónde está la dirección efectiva según el convenio España–Irlanda?",
  "¿Qué pruebas de sustancia nos faltan para el IVA y para una posible comprobación española?",
  "¿Nos aplica el recargo s.441? ¿Cuánto conviene repartir y cuándo?",
  "¿Podemos aplicar el alivio de start-up (s.486C) con la nómina de Marta?",
  "¿Qué retención tiene el dividendo de Andrés y qué declara en Colombia?",
];

function Asesores({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={760} h={560} url="prompts-irlanda-ltd.md → preguntas" style={rise(inn(t, 0, 600), 30)}>
        <DocPage title="Preguntas para tus dos asesores" sub="Chartered accountant (IE) · asesor fiscal colegiado (ES)">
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
          { k: "Irlanda", v: "Chartered accountant: CT1, IVA, nómina, s.441, s.486C", at: 1500 },
          { k: "España", v: "Asesor fiscal colegiado: residencia, art. 8 y 100 LIS, IRPF de Marta el año del cambio", at: 2500 },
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

// ── 24 · Resumen ──────────────────────────────────────────
function Resumen({ t }: SceneProps) {
  const checks = [
    { k: "Requisito s.137", v: "Marta, residente en el EEE", at: 3500 },
    { k: "Cargos", v: "2 directores + secretaría del proveedor", at: 4500 },
    { k: "RBO", v: "25 jun. 2027 en el calendario", at: 6000 },
    { k: "Revenue", v: "eRegistration · CT, IVA y nómina", at: 7000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 60, top: 40, width: 560, display: "grid", gap: 12 }}>
        {checks.map((c) => (
          <div key={c.k} style={{ display: "flex", gap: 14, alignItems: "center", padding: "16px 18px", borderRadius: 16, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.12)", color: INK, ...rise(inn(t, c.at, 500), 12) }}>
            <span style={{ display: "grid", placeItems: "center", width: 32, height: 32, borderRadius: 10, background: IRL, color: "#fff", fontWeight: 800 }}>✓</span>
            <span>
              <b style={{ fontSize: 17 }}>{c.k}</b>
              <div style={{ fontSize: 14, color: MUTED }}>{c.v}</div>
            </span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 660, top: 40, width: 560, padding: "24px 26px", borderRadius: 20, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.16)", color: INK, ...rise(inn(t, 9500, 600), 20) }}>
        <Kicker color={IRL}>Coste del caso (IVA incluido)</Kicker>
        <div style={{ display: "flex", gap: 30, marginTop: 12 }}>
          <span>
            <small style={{ color: MUTED }}>Año 1</small>
            <b style={{ display: "block", fontSize: 42 }}>{eur(Math.round(COSTS.total1 * inn(t, 9500, 1500)))}</b>
          </span>
          <span>
            <small style={{ color: MUTED }}>Cada año siguiente</small>
            <b style={{ display: "block", fontSize: 42 }}>{eur(Math.round(COSTS.totalNext * inn(t, 10500, 1500)))}</b>
          </span>
        </div>
        <div style={{ fontSize: 13.5, color: MUTED, marginTop: 10 }}>Sin nóminas ni seguros. Con bono s.137: +1.957,50 € cada 2 años.</div>
      </div>
      <Card x={660} y={290} w={560} p={inn(t, 14500, 500)} tone="#fffdf5">
        <Kicker color="#8a5300">Próximo paso</Kicker>
        <div style={{ fontSize: 16 }}>Enviar las preguntas a los dos asesores · Marta · 15 dic.</div>
      </Card>
      <Example x={60} y={420} />
    </div>
  );
}

// ── 25 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { n: "01", k: "Resultado", v: "Tu LTD planificada con plazos, coste y sustancia" },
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
          <b>Malta: Ltd y el sistema de devoluciones →</b>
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
  residencia: Residencia,
  "director-eee": DirectorEEE,
  nombre: Nombre,
  constitucion: Constitucion,
  a1: A1,
  plazos: Plazos,
  rbo: Rbo,
  revenue: Revenue,
  iva: Iva,
  impuesto: Impuesto,
  sustancia: Sustancia,
  banca: Banca,
  calendario: Calendario,
  trucos: Trucos,
  errores: Errores,
  asesores: Asesores,
  resumen: Resumen,
  cierre: Cierre,
};
