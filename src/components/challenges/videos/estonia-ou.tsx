"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { CASE, COSTES, IMPUESTO, TOTAL_Y1, TOTAL_Y2 } from "@/lib/challenges/videos/estonia-ou";

// ══════════════════════════════════════════════════════════
//  Challenge 66 · Estonia: OÜ con e-Residency (PRO) · 24 escenas
//  Guion y tiempos en lib/challenges/videos/estonia-ou.ts: los instantes de
//  aquí van atados a esos subtítulos.
//
//  Las webs (e-Residency, registro mercantil, EMTA, Xolo, Wise, LHV) se
//  dibujan con trazo propio y genérico: sin logotipos ni capturas. El caso
//  (Daniel Ferraz, Ferraz Labs OÜ) es inventado y coincide con la hoja que
//  genera scripts/challenges/estonia-ou/build.py.
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const MUTED = "#6c6880";
const EE = "#0072ce"; // azul Estonia
const GREEN = "#0f9d8a";
const RED = "#d93025";
const AMBER = "#d97706";
const VIOLET = "#5b4bf5";
const XOLO = "#ff5a5f";

function eur(n: number, d = 0): string {
  const [i, f] = n.toFixed(d).split(".");
  return `${i.replace(/\B(?=(\d{3})+(?!\d))/g, ".")}${f ? "," + f : ""} €`;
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
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 10px", borderRadius: 999, background: `${tone}1f`, color: tone, fontWeight: 700, fontSize: 12, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

function Example({ x = 40, y = 676, dark }: { x?: number; y?: number; dark?: boolean }) {
  return (
    <span style={{ position: "absolute", left: x, top: y, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: dark ? "#b9b2ff" : MUTED }}>
      Caso ficticio · información general · no es asesoramiento
    </span>
  );
}

function Kicker({ children, color = VIOLET }: { children: ReactNode; color?: string }) {
  return <small style={{ display: "block", color, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 12.5 }}>{children}</small>;
}

function Heading({ t, kicker, title, x = 70, y = 34, w = 1140, dark }: { t: number; kicker: string; title: ReactNode; x?: number; y?: number; w?: number; dark?: boolean }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, color: dark ? "#fff" : INK, ...rise(inn(t, 0)) }}>
      <Kicker color={dark ? "#ffcf7a" : VIOLET}>{kicker}</Kicker>
      <h3 style={{ margin: "4px 0 0", fontSize: 32, letterSpacing: "-0.03em", fontWeight: 800 }}>{title}</h3>
    </div>
  );
}

function Card({ x, y, w, h, children, style }: { x: number; y: number; w: number; h?: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, padding: "18px 22px", borderRadius: 18, background: "#fff", color: INK, boxShadow: "0 20px 50px rgba(41,29,112,.16)", ...style }}>
      {children}
    </div>
  );
}

// ── Iconos propios (trazo genérico, no logotipos) ─────────
function GovGlyph({ size = 36, color = EE }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill={`${color}14`} stroke={color} strokeWidth="2" />
      <path d="M12 30V18M20 30V18M28 30V18M9 31h22M9 16h22L20 9z" stroke={color} strokeWidth="2" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

function BankGlyph({ size = 36, color = "#2f7d32" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill={`${color}18`} stroke={color} strokeWidth="2" />
      <path d="M9 16l11-6 11 6M11 17v10M17 17v10M23 17v10M29 17v10M9 29h22" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function IdCard({ w = 300, chip = true, name = "DANIEL FERRAZ", glow = 0 }: { w?: number; chip?: boolean; name?: string; glow?: number }) {
  const h = w * 0.63;
  return (
    <svg width={w} height={h} viewBox="0 0 300 189" aria-hidden style={{ filter: `drop-shadow(0 ${10 + glow * 10}px ${24 + glow * 20}px rgba(0,114,206,${0.25 + glow * 0.3}))` }}>
      <defs>
        <linearGradient id="eo-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b5fae" />
          <stop offset="1" stopColor="#0a2c5c" />
        </linearGradient>
      </defs>
      <rect width="300" height="189" rx="16" fill="url(#eo-card)" />
      <path d="M0 140 Q150 100 300 150 V189 H0z" fill="rgba(255,255,255,.06)" />
      {chip && (
        <g>
          <rect x="26" y="66" width="46" height="36" rx="6" fill="#e5c76b" />
          <path d="M26 84h46M49 66v36M38 66v10M60 92v10" stroke="#a98a2e" strokeWidth="1.4" />
        </g>
      )}
      <text x="26" y="38" fill="#fff" fontSize="14" fontWeight="800" letterSpacing="2">DIGITAL ID</text>
      <text x="26" y="54" fill="#9cc7f2" fontSize="9.5" fontWeight="600" letterSpacing="1.4">E-RESIDENT · ESTONIA</text>
      <text x="26" y="140" fill="#fff" fontSize="15" fontWeight="700" letterSpacing="1">{name}</text>
      <text x="26" y="158" fill="#9cc7f2" fontSize="9" letterSpacing="1">CASO FICTICIO · 38 001 010 000</text>
      <circle cx="250" cy="70" r="30" fill="rgba(255,255,255,.12)" />
      <path d="M232 92c4-14 32-14 36 0" fill="rgba(255,255,255,.2)" />
      <circle cx="250" cy="64" r="11" fill="rgba(255,255,255,.3)" />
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

// ── Web genérica (cabecera de sitio + contenido) ──────────
function Site({ brand, color, nav, children, bg = "#fff" }: { brand: ReactNode; color: string; nav?: string; children: ReactNode; bg?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: bg, color: INK, display: "flex", flexDirection: "column", fontSize: 14 }}>
      <div style={{ height: 52, flex: "none", display: "flex", alignItems: "center", gap: 12, padding: "0 24px", borderBottom: "1px solid #ececf3" }}>
        <span style={{ width: 26, height: 26, borderRadius: 7, background: color, display: "grid", placeItems: "center", color: "#fff", fontWeight: 900, fontSize: 13 }}>•</span>
        <b style={{ fontSize: 15.5 }}>{brand}</b>
        {nav && <span style={{ marginLeft: "auto", color: MUTED, fontSize: 13 }}>{nav}</span>}
      </div>
      <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function Field({ label, value, t, at, cps = 40, w, hl }: { label: string; value: string; t: number; at: number; cps?: number; w?: number | string; hl?: boolean }) {
  const txt = typed(value, t, at, cps);
  const active = t >= at && !typingDone(value, t, at, cps);
  return (
    <label style={{ display: "grid", gap: 4, width: w, fontSize: 12.5, color: MUTED, fontWeight: 600 }}>
      {label}
      <span style={{ minHeight: 36, padding: "8px 12px", borderRadius: 8, border: `1.5px solid ${active || hl ? EE : "#d9d9e3"}`, background: hl ? "#eef6ff" : "#fff", color: INK, fontSize: 14, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden" }}>
        {txt}
        {active && <Caret t={t} color={EE} />}
      </span>
    </label>
  );
}

function Btn({ children, color = EE, p = 1, style }: { children: ReactNode; color?: string; p?: number; style?: CSSProperties }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "10px 20px", borderRadius: 10, background: color, color: "#fff", fontWeight: 800, fontSize: 14, opacity: 0.4 + p * 0.6, ...style }}>
      {children}
    </span>
  );
}

// ── Hoja de cálculo mínima ────────────────────────────────
const TABS = ["Instrucciones", "Triaje", "Costes", "Impuesto", "Cronograma", "Comparativa", "Fuentes"];
function Sheet({ tab, widths, head, rows, fxRef, fx, sel, rh = 34 }: { tab: string; widths: number[]; head: string[]; rows: { cells: ReactNode[]; bg?: string; bold?: boolean }[]; fxRef?: string; fx?: ReactNode; sel?: [number, number]; rh?: number }) {
  const RN = 34;
  const xAt = (c: number) => RN + widths.slice(0, c).reduce((a, b) => a + b, 0);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", fontSize: 13, display: "flex", flexDirection: "column" }}>
      <div style={{ height: 40, flex: "none", display: "flex", alignItems: "center", gap: 10, padding: "0 14px", borderBottom: "1px solid #e2e3e3" }}>
        <span style={{ width: 22, height: 26, borderRadius: 3, background: "#23a566", display: "grid", placeItems: "center", color: "#fff", fontSize: 11, fontWeight: 900 }}>▦</span>
        <b style={{ fontSize: 14, fontWeight: 600 }}>costes-plazos-ferraz-labs-ou.xlsx</b>
        <span style={{ marginLeft: "auto", fontSize: 12, color: "#5f6368" }}>Archivo · Editar · Ver · Insertar · Datos</span>
      </div>
      <div style={{ height: 30, flex: "none", display: "flex", alignItems: "center", gap: 10, padding: "0 10px", borderBottom: "1px solid #e2e3e3" }}>
        <span style={{ width: 46, padding: "2px 6px", border: "1px solid #dadce0", borderRadius: 4, fontSize: 12 }}>{fxRef ?? "A1"}</span>
        <i style={{ color: "#80868b" }}>fx</i>
        <span style={{ fontFamily: "var(--axr-code, monospace)", fontSize: 12.5, whiteSpace: "nowrap" }}>{fx}</span>
      </div>
      <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>
        <div style={{ display: "flex", height: 36, background: VIOLET, color: "#fff", fontWeight: 700, fontSize: 12.5 }}>
          <div style={{ width: RN, flex: "none" }} />
          {head.map((h, c) => (
            <div key={c} style={{ width: widths[c], flex: "none", padding: "0 8px", display: "flex", alignItems: "center", borderRight: "1px solid rgba(255,255,255,.2)" }}>
              {h}
            </div>
          ))}
        </div>
        {rows.map((r, ri) => (
          <div key={ri} style={{ display: "flex", height: rh, borderBottom: "1px solid #e2e3e3", background: r.bg ?? "#fff", fontWeight: r.bold ? 800 : 400 }}>
            <div style={{ width: RN, flex: "none", textAlign: "center", alignSelf: "center", color: "#5f6368", fontSize: 11, fontWeight: 400 }}>{ri + 4}</div>
            {widths.map((w, c) => (
              <div key={c} style={{ width: w, flex: "none", padding: "0 8px", display: "flex", alignItems: "center", borderRight: "1px solid #e2e3e3", overflow: "hidden", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>
                {r.cells[c] ?? ""}
              </div>
            ))}
          </div>
        ))}
        {sel && <div style={{ position: "absolute", left: xAt(sel[1]) - 1, top: 36 + sel[0] * rh - 1, width: widths[sel[1]] + 2, height: rh + 2, border: "2px solid #1a73e8", pointerEvents: "none" }} />}
      </div>
      <div style={{ height: 30, flex: "none", display: "flex", gap: 2, padding: "0 8px", background: "#f8f9fa", borderTop: "1px solid #e2e3e3", fontSize: 11.5 }}>
        {TABS.map((x) => (
          <span key={x} style={{ display: "flex", alignItems: "center", padding: "0 10px", color: x === tab ? "#137333" : "#5f6368", fontWeight: x === tab ? 700 : 500, background: x === tab ? "#e1f0e7" : undefined, borderBottom: x === tab ? "3px solid #137333" : "3px solid transparent" }}>
            {x}
          </span>
        ))}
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
  const words = "Estonia: tu OÜ 100 % online con e-Residency".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#eo-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="eo-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#4fa8ff" />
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
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE PRO · Global
        </span>
        <h1 style={{ fontSize: 54 }}>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 140, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills">
          {["e-Residency", "Paquete cerrado", "22/78 al repartir", "Calendario"].map((p, i) => (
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
  const badges = [
    { at: 1500, b: "Ferraz Labs OÜ registrada", s: "Xolo · domicilio y persona de contacto", c: EE },
    { at: 3000, b: "Cuenta con IBAN en euros", s: "Wise Business · 60 € una vez", c: GREEN },
    { at: 6500, b: `Año 1: ${eur(TOTAL_Y1)} · siguientes: ${eur(TOTAL_Y2)}`, s: "Por concepto y con fuente", c: VIOLET },
    { at: 9000, b: "Cronograma y calendario", s: "Días 10 y 20 · 30 de junio", c: AMBER },
    { at: 13000, b: "Cuándo NO te sirve", s: "Semáforo de residencia", c: RED },
  ];
  const lift = inn(t, 200, 900);
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ position: "absolute", left: 90, top: 120, transform: `translateY(${(1 - lift) * 40}px) rotate(${-6 + Math.sin(t / 1400) * 1.5}deg)`, opacity: lift }}>
        <IdCard w={420} glow={0.5 + Math.sin(t / 700) * 0.3} />
      </div>
      <div style={{ position: "absolute", left: 120, top: 430, width: 380, color: "#d4cffa", fontSize: 15.5, lineHeight: 1.45, ...rise(inn(t, 17500, 600)) }}>
        <b style={{ color: "#fff", fontSize: 20 }}>Daniel Ferraz</b>
        <br />
        Desarrollador de software · vive en Buenos Aires · clientes B2B en Alemania y Países Bajos.
        <br />
        <Chip tone="#ffcf7a" style={{ marginTop: 10 }}>
          Persona y empresas inventadas
        </Chip>
      </div>
      {badges.map((x, i) => (
        <div key={x.b} className="axr-vs__badge" style={{ left: 640, top: 70 + i * 108, width: 560, ...pop(inn(t, x.at, 520)) }}>
          <span style={{ width: 12, height: 44, borderRadius: 6, background: x.c, flex: "none" }} />
          <span>
            <b>{x.b}</b>
            <small>{x.s}</small>
          </span>
          <i style={{ background: i === 4 ? RED : undefined }}>{i === 4 ? "!" : "✓"}</i>
        </div>
      ))}
    </div>
  );
}

// ── 03 · El semáforo ──────────────────────────────────────
function Semaforo({ t }: SceneProps) {
  const rows = [
    { at: 4500, c: GREEN, k: "Vives en Estonia", v: "Es el caso para el que está pensada la OÜ." },
    { at: 8500, c: AMBER, k: "Vives en otro país y tu asesor lo revisa por escrito", v: "Residencia, CFC y convenio con Estonia. Caso de Daniel." },
    { at: 13500, c: RED, k: "Vives en España y la diriges desde aquí", v: "Sede de dirección efectiva en España (art. 8 LIS)." },
    { at: 19500, c: RED, k: "«No soy residente en ningún sitio»", v: "Casi nunca es cierto. CRS: tu banco informa a tu país." },
  ];
  const lamp = t > 19500 ? 3 : t > 13500 ? 2 : t > 8500 ? 1 : t > 4500 ? 0 : -1;
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="Antes de pagar nada" title="El semáforo: ¿te sirve una OÜ?" />
      <svg width="150" height="380" viewBox="0 0 150 380" style={{ position: "absolute", left: 90, top: 160, ...rise(inn(t, 600)) }} aria-hidden>
        <rect x="20" y="10" width="110" height="330" rx="30" fill={INK} />
        {[GREEN, AMBER, RED].map((c, i) => {
          const on = (lamp === 0 && i === 0) || (lamp === 1 && i === 1) || (lamp >= 2 && i === 2);
          return <circle key={c} cx="75" cy={70 + i * 105} r="38" fill={c} opacity={on ? 1 : 0.18} style={{ filter: on ? `drop-shadow(0 0 18px ${c})` : undefined }} />;
        })}
        <rect x="65" y="340" width="20" height="40" fill={INK} />
      </svg>
      <div style={{ position: "absolute", left: 290, top: 150, width: 900, display: "grid", gap: 14 }}>
        {rows.map((r, i) => (
          <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 20px", borderRadius: 16, background: "#fff", boxShadow: "0 14px 34px rgba(41,29,112,.12)", borderLeft: `8px solid ${r.c}`, outline: lamp === i ? `2px solid ${r.c}` : "none", ...rise(inn(t, r.at, 550), 16) }}>
            <span style={{ width: 22, height: 22, borderRadius: "50%", background: r.c, flex: "none" }} />
            <span style={{ display: "grid" }}>
              <b style={{ fontSize: 19 }}>{r.k}</b>
              <small style={{ color: MUTED, fontSize: 14.5 }}>{r.v}</small>
            </span>
          </div>
        ))}
      </div>
      <Example />
    </div>
  );
}

// ── 04 · Comparativa de proveedores ───────────────────────
function Comparativa({ t }: SceneProps) {
  const cols = [
    { n: "Xolo Leap Standard", c: XOLO, at: 4000, pick: true, v: ["Incluida", "Incluidos", "Incluida", "Incluidos", "99 €/mes + IVA"] },
    { n: "1Office Start", c: "#0b7a6b", at: 10500, v: ["Tasa 265 € aparte", "Incluidos", "Aparte", "Aparte", "315 € + 195 €/año"] },
    { n: "Por tu cuenta", c: "#6c6880", at: 16000, v: ["265 €", "200–400 €/año", "Contable: presupuesto", "Tu contable", "Más horas y riesgo"] },
  ];
  const rowsL = ["Tasa de registro", "Domicilio y persona de contacto", "Contabilidad mensual", "Declaraciones e informe anual", "Precio publicado"];
  const win = inn(t, 21000, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="Constituir y llevar la OÜ · 3 caminos" title="Qué incluye cada paquete (y qué no)" />
      <div style={{ position: "absolute", left: 70, top: 130, width: 1140, borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "270px repeat(3, 1fr)", fontSize: 14.5 }}>
          <span />
          {cols.map((c) => (
            <div key={c.n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "16px 18px", background: c.pick && win > 0.5 ? "#fff0f0" : "#fafafe", borderLeft: "1px solid #efeef5", ...rise(inn(t, c.at, 500), 10) }}>
              <span style={{ width: 14, height: 14, borderRadius: 4, background: c.c }} />
              <b style={{ fontSize: 17 }}>{c.n}</b>
              {c.pick && <Chip tone={XOLO} style={{ marginLeft: "auto", ...pop(win) }}>La elegida</Chip>}
            </div>
          ))}
          {rowsL.map((r, ri) => (
            <div key={r} style={{ display: "contents" }}>
              <span style={{ padding: "14px 18px", borderTop: "1px solid #efeef5", fontWeight: 700, color: "#45434f" }}>{r}</span>
              {cols.map((c) => (
                <span key={c.n} style={{ padding: "14px 18px", borderTop: "1px solid #efeef5", borderLeft: "1px solid #efeef5", color: c.v[ri].startsWith("Incluid") ? "#137333" : "#45434f", fontWeight: c.v[ri].startsWith("Incluid") ? 700 : 500, background: c.pick && win > 0.5 ? "#fff8f8" : undefined, opacity: inn(t, c.at + 400 + ri * 220, 400) }}>
                  {c.v[ri].startsWith("Incluid") ? "✓ " : ""}
                  {c.v[ri]}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 70, top: 520, width: 1140, padding: "14px 20px", borderRadius: 14, background: "#fff4dc", color: INK, fontSize: 15, ...rise(win, 12) }}>
        <b>Por qué Xolo para Daniel:</b> un solo precio con lo que más se olvida (declaraciones mensuales e informe anual). Promoción real: 2 meses gratis y tasa de constitución incluida si te das de alta antes del 31 ene. 2027 (6 meses de permanencia).
      </div>
      <Example />
    </div>
  );
}

// ── 05 · Enlaces y cuentas ────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { title: "e-Residency", url: "e-resident.gov.ee/become-an-e-resident", c: EE, at: 1500 },
    { title: "Registro mercantil (e-Business Register)", url: "ariregister.rik.ee/eng", c: EE, at: 3200 },
    { title: "EMTA · agencia tributaria estonia", url: "emta.ee/en", c: EE, at: 4800 },
    { title: "Xolo Leap · precios", url: "xolo.io/zz-en/pricing", c: XOLO, at: 6500 },
    { title: "Wise Business · precios", url: "wise.com/es/pricing/business", c: "#2f7d32", at: 8200 },
    { title: "BOE · Ley 27/2014, art. 8 y 100", url: "boe.es/buscar/act.php?id=BOE-A-2014-12328", c: AMBER, at: 10500 },
  ];
  const need = ["Pasaporte vigente", "Foto reciente, fondo claro", "Tarjeta de pago"];
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="Preparación · enlaces" title="Abre estas seis pestañas" />
      <div style={{ position: "absolute", left: 70, top: 130, width: 820, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {items.map((it) => {
          const done = t > it.at + 600;
          return (
            <div key={it.title} style={{ display: "flex", gap: 12, alignItems: "center", padding: "14px 16px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.1)", outline: done ? `2px solid ${it.c}55` : "none", ...rise(inn(t, it.at - 900, 500), 12) }}>
              <span style={{ width: 26, height: 26, borderRadius: "50%", border: `2px solid ${it.c}`, display: "grid", placeItems: "center", color: "#fff", background: done ? it.c : "transparent", fontWeight: 900, fontSize: 13, flex: "none" }}>{done ? "✓" : ""}</span>
              <span style={{ display: "grid", minWidth: 0 }}>
                <b style={{ fontSize: 15 }}>{it.title}</b>
                <small style={{ fontSize: 12, color: MUTED, fontFamily: "var(--axr-code, monospace)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.url}</small>
              </span>
            </div>
          );
        })}
      </div>
      <Card x={930} y={130} w={280} style={rise(inn(t, 15500, 600), 20)}>
        <Kicker>Ten a mano</Kicker>
        <ul style={{ margin: "10px 0 0", padding: 0, listStyle: "none", display: "grid", gap: 10, fontSize: 15.5, fontWeight: 600 }}>
          {need.map((n, i) => (
            <li key={n} style={{ display: "flex", gap: 10, alignItems: "center", ...rise(inn(t, 16000 + i * 500, 400), 8) }}>
              <span style={{ width: 8, height: 8, borderRadius: 4, background: EE }} /> {n}
            </li>
          ))}
        </ul>
      </Card>
      <Cursor t={t} path={[[800, [700, 650]], [1500, [110, 170]], [3200, [530, 170]], [4800, [110, 248]], [6500, [530, 248]], [8200, [110, 326]], [10500, [530, 326]], [13000, [800, 600]]]} clicks={[1500, 3200, 4800, 6500, 8200, 10500]} />
    </div>
  );
}

// ── 06 · Descargables ─────────────────────────────────────
function Descargables({ t }: SceneProps) {
  const files = [
    { ext: "XLSX", c: "#1e7e45", n: "costes-plazos-ferraz-labs-ou.xlsx", u: "7 pestañas · fórmulas", at: 3000 },
    { ext: "DOCX", c: "#2b579a", n: "guia-senior-estonia-ou.docx", u: "La guía de asesor senior", at: 8000 },
    { ext: "ZIP", c: "#8a5300", n: "modelos-documentos-estonia-ou.zip", u: "6 modelos editables", at: 9000 },
    { ext: "ICS", c: "#c0392b", n: "calendario-obligaciones-estonia.ics", u: "Días 10, 20 y 30 jun.", at: 10200 },
    { ext: "CSV", c: "#0b7a6b", n: "calendario-obligaciones-estonia.csv", u: "Fechas de 2027", at: 11000 },
    { ext: "MD", c: "#4b4860", n: "prompts-revision-estonia-ou.md", u: "4 prompts largos", at: 12000 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 50, ...rise(inn(t, 0)) }}>
        6 archivos <em>de trabajo</em>
      </h2>
      {files.map((f, i) => (
        <div key={f.n} style={{ position: "absolute", left: 50 + i * 200, top: 200, width: 184, minHeight: 230, padding: "22px 12px", borderRadius: 20, background: "#fff", display: "grid", justifyItems: "center", alignContent: "start", gap: 10, textAlign: "center", boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(inn(t, f.at, 600)) }}>
          <FileGlyph ext={f.ext} color={f.c} size={50} />
          <b style={{ fontSize: 12.5, wordBreak: "break-all", color: INK }}>{f.n}</b>
          <small style={{ color: MUTED, fontSize: 12.5 }}>{f.u}</small>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 480, textAlign: "center", color: "#d4cffa", fontSize: 17, ...rise(inn(t, 13500, 500)) }}>
        Todos son <b style={{ color: "#fff" }}>modelos editables</b> con el caso de Daniel. Sustituye sus datos por los tuyos.
      </div>
    </div>
  );
}

// ── 07 · Triaje ───────────────────────────────────────────
const TRIAJE: [string, string][] = [
  ["País de residencia fiscal", "Argentina (Buenos Aires)"],
  ["Días al año en ese país", "330"],
  ["Centro de intereses", "Argentina: vivienda, pareja, cuentas"],
  ["¿Vives en España?", "No"],
  ["Desde dónde se dirige la OÜ", "Buenos Aires"],
  ["Clientes", "B2B · Alemania y Países Bajos"],
  ["¿Asesor de tu país lo ha revisado?", "Sí, por escrito"],
];

function Perfil({ t }: SceneProps) {
  const starts = [4500, 6000, 7200, 9500, 10600, 12000, 13400];
  const cur = starts.findIndex((s, i) => t >= s && (i === starts.length - 1 || t < starts[i + 1]));
  const light = t > 16000;
  const rows = TRIAJE.map(([q, a], i) => ({
    cells: [
      q,
      <span key="a">
        {typed(a, t, starts[i], 44)}
        {i === cur && !typingDone(a, t, starts[i], 44) && <Caret t={t} color="#1a73e8" />}
      </span>,
    ],
    bg: t < starts[i] ? "#fff4dc" : undefined,
  }));
  rows.push({ cells: [<b key="s">Semáforo</b>, light ? <b key="v" style={{ color: AMBER }}>ÁMBAR · sigue con informe del asesor</b> : ""], bg: light ? "#fdf3c4" : "#eef0ff" });
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={860} h={520} url="docs.google.com/spreadsheets · Triaje" style={rise(inn(t, 0, 600), 30)}>
        <Sheet tab="Triaje" widths={[320, 470]} head={["Pregunta", "Tu respuesta"]} rows={rows} sel={light ? [7, 1] : cur >= 0 ? [cur, 1] : undefined} fxRef={light ? "B14" : `B${(cur >= 0 ? cur : 0) + 4}`} fx={light ? '=IF(B11="Sí","VERDE",IF(B7="Sí","ROJO",IF(B10="Sí","ÁMBAR","ROJO")))' : cur >= 0 ? TRIAJE[cur][1] : ""} rh={40} />
      </AppWindow>
      <Card x={940} y={70} w={290} style={pop(inn(t, 4500, 500))}>
        <Kicker>Caso ficticio</Kicker>
        <b style={{ display: "block", fontSize: 20, marginTop: 6 }}>{CASE.person}</b>
        <small style={{ color: MUTED, fontSize: 14 }}>Desarrollador · {CASE.city}</small>
        <div style={{ marginTop: 12, fontSize: 14, lineHeight: 1.5 }}>
          Ingresos año 1: <b>{eur(CASE.revenue)}</b>
          <br />
          Gastos: <b>{eur(CASE.expenses)}</b>
        </div>
      </Card>
      <Card x={940} y={300} w={290} style={{ background: "#fdf3c4", ...pop(inn(t, 16000, 500)) }}>
        <Kicker color="#8a5300">La fila que manda</Kicker>
        <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.4 }}>Si respondes «Sí» a «¿Vives en España?», el semáforo se pone en rojo aunque todo lo demás esté bien.</p>
      </Card>
      {t > 20000 && <Turn t={t} at={20000} min={4} />}
    </div>
  );
}

// ── 08 · Si vives en España ───────────────────────────────
function Espana({ t }: SceneProps) {
  const layers = [
    { k: "Registro", v: "Tallin (Estonia)", c: EE, at: 1500 },
    { k: "Dirección efectiva", v: "Valencia (España)", c: RED, at: 10500 },
    { k: "Resultado posible", v: "La OÜ tributa en España", c: RED, at: 13500 },
  ];
  const laws = [
    { at: 3500, k: "Ley 27/2014 · art. 8", v: "Residente en España: la entidad con su sede de dirección efectiva en territorio español." },
    { at: 16500, k: "Convenio España–Estonia · art. 4", v: "Si las dos la consideran residente, desempata la sede de dirección efectiva." },
    { at: 19500, k: "Ley 27/2014 · art. 100", v: "Transparencia fiscal internacional: puede imputarte rentas de la sociedad controlada." },
    { at: 23000, k: "Lista española de jurisdicciones no cooperativas", v: "Estonia no está. Pero eso no cambia dónde se dirige tu empresa." },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <Heading t={t} kicker="El gran aviso" title="Si vives en España, tu OÜ puede ser española" dark />
      <div style={{ position: "absolute", left: 70, top: 150, width: 470, display: "grid", gap: 14 }}>
        {layers.map((l) => (
          <div key={l.k} style={{ padding: "16px 20px", borderRadius: 16, background: "#fff", color: INK, borderLeft: `8px solid ${l.c}`, ...rise(inn(t, l.at, 600), 18) }}>
            <Kicker color={l.c}>{l.k}</Kicker>
            <b style={{ fontSize: 22 }}>{l.v}</b>
          </div>
        ))}
        <div style={{ color: "#d4cffa", fontSize: 14.5, lineHeight: 1.45, ...rise(inn(t, 10500, 500)) }}>
          Quién decide, quién firma, desde dónde se maneja la cuenta: eso es la dirección efectiva. Un registro en Tallin no la mueve.
        </div>
      </div>
      <div style={{ position: "absolute", left: 590, top: 150, width: 620, display: "grid", gap: 12 }}>
        {laws.map((l) => (
          <div key={l.k} style={{ padding: "14px 18px", borderRadius: 14, background: "#fff4dc", color: INK, ...rise(inn(t, l.at, 600), 18) }}>
            <Kicker color="#8a5300">{l.k}</Kicker>
            <p style={{ margin: "4px 0 0", fontSize: 15.5, lineHeight: 1.35, fontWeight: 600 }}>{l.v}</p>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 70, top: 640, width: 1140, color: "#ffcf7a", fontSize: 15, fontWeight: 700, ...rise(inn(t, 25500, 500)) }}>
        Fuentes: boe.es (BOE-A-2014-12328) · hacienda.gob.es (convenios). Tu caso: asesor fiscal colegiado de España y de Estonia.
      </div>
    </div>
  );
}

// ── 09 · Solicitud de e-Residency ─────────────────────────
function Solicitud({ t }: SceneProps) {
  const step = t > 20000 ? 3 : t > 14500 ? 2 : t > 9500 ? 1 : 0;
  const steps = ["Datos personales", "Foto", "Motivación", "Recogida y pago"];
  const photoOk = inn(t, 11500, 500);
  const paid = t > 24500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="e-resident.gov.ee/become-an-e-resident · Apply" style={rise(inn(t, 0, 600), 30)}>
        <Site brand="e-Residency" color={EE} nav="Apply · Start a company · Pick-up locations">
          <div style={{ display: "flex", gap: 8, padding: "18px 30px 0" }}>
            {steps.map((s, i) => (
              <span key={s} style={{ flex: 1, padding: "9px 12px", borderRadius: 10, fontSize: 13, fontWeight: 700, background: i === step ? EE : i < step ? "#e3f0fc" : "#f3f3f8", color: i === step ? "#fff" : i < step ? EE : MUTED }}>
                {i < step ? "✓ " : `${i + 1}. `}
                {s}
              </span>
            ))}
          </div>
          <div style={{ padding: "22px 30px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, opacity: step === 0 ? 1 : 0.35 }}>
            <Field label="Nombre (como en el pasaporte)" value="DANIEL" t={t} at={4400} />
            <Field label="Apellidos" value="FERRAZ" t={t} at={5200} />
            <Field label="Número de pasaporte" value="AAF000000 (ficticio)" t={t} at={6000} />
            <Field label="Fecha de caducidad" value="14/03/2033" t={t} at={7200} hl={t > 7600 && t < 9500} />
          </div>
          <div style={{ position: "absolute", left: 30, top: 250, display: "flex", gap: 20, alignItems: "center", opacity: step >= 1 ? 1 : 0.25 }}>
            <div style={{ width: 110, height: 140, borderRadius: 10, background: "#eef3f9", border: `2px ${photoOk > 0.5 ? "solid" : "dashed"} ${photoOk > 0.5 ? GREEN : "#b7c3d1"}`, display: "grid", placeItems: "center", position: "relative" }}>
              <svg width="70" height="90" viewBox="0 0 70 90" style={{ opacity: photoOk }} aria-hidden>
                <circle cx="35" cy="32" r="18" fill="#b8c6d6" />
                <path d="M6 90c2-24 56-24 58 0" fill="#b8c6d6" />
              </svg>
              {photoOk > 0.5 && <span style={{ position: "absolute", right: -10, top: -10, width: 26, height: 26, borderRadius: "50%", background: GREEN, color: "#fff", display: "grid", placeItems: "center", fontWeight: 900 }}>✓</span>}
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, lineHeight: 1.7, color: "#45434f" }}>
              <li>Fondo claro y uniforme</li>
              <li>Sin sombras ni reflejos</li>
              <li>Reciente, de frente, sin gafas de sol</li>
            </ul>
          </div>
          <div style={{ position: "absolute", left: 560, top: 250, width: 540, opacity: step >= 2 ? 1 : 0.25 }}>
            <Field label="¿Para qué quieres la e-Residency?" value="Software development company serving B2B clients in the EU." t={t} at={15500} cps={34} w="100%" />
          </div>
          <div style={{ position: "absolute", left: 560, top: 350, width: 540, display: "grid", gap: 12, opacity: step >= 3 ? 1 : 0.25 }}>
            <Field label="Punto de recogida" value="Buenos Aires (Argentina)" t={t} at={20600} />
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <b style={{ fontSize: 22 }}>150 €</b>
              <Btn color={paid ? GREEN : EE} p={inn(t, 22500, 400)}>{paid ? "✓ Pagado" : "Pagar y enviar"}</Btn>
            </div>
          </div>
        </Site>
      </AppWindow>
      <Spot t={t} at={9800} until={14200} x={60 + 30} y={30 + 40 + 52 + 250} w={330} h={144} />
      <Cursor t={t} path={[[3000, [700, 650]], [4200, [330, 236]], [9800, [160, 380]], [11300, [160, 380]], [15300, [880, 380]], [20400, [880, 470]], [23500, [780, 540]], [25500, [780, 540]]]} clicks={[4200, 11300, 15300, 20400, 23800]} />
      <Toast t={t} at={24800} until={28000} x={640} y={644} tone="ok">
        Solicitud enviada · te escribirán al correo
      </Toast>
    </div>
  );
}

// ── 10 · Recogida ─────────────────────────────────────────
function Recogida({ t }: SceneProps) {
  const phases = [
    { k: "Solicitud", v: "30 min · 150 €", d: 0, c: EE, at: 1000 },
    { k: "Verificación", v: "~30 días", d: 30, c: VIOLET, at: 3000 },
    { k: "Envío al punto", v: "2–5 semanas", d: 65, c: AMBER, at: 5500 },
    { k: "Recogida en persona", v: "Huellas + mismo pasaporte", d: 66, c: GREEN, at: 9000 },
  ];
  const bar = ease.inOut(prog(t, 3000, 9000));
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="e-Residency · plazos de e-resident.gov.ee" title="Esperar con método" />
      <div style={{ position: "absolute", left: 90, top: 170, width: 1100, height: 10, borderRadius: 5, background: "#e4e2f0" }}>
        <div style={{ width: `${bar * 100}%`, height: "100%", borderRadius: 5, background: `linear-gradient(90deg, ${EE}, ${GREEN})` }} />
      </div>
      {phases.map((p, i) => (
        <div key={p.k} style={{ position: "absolute", left: 60 + i * 290, top: 200, width: 260, padding: "16px 18px", borderRadius: 16, background: "#fff", boxShadow: "0 14px 34px rgba(41,29,112,.12)", borderTop: `6px solid ${p.c}`, ...pop(inn(t, p.at, 500)) }}>
          <small style={{ color: MUTED, fontWeight: 700 }}>Día ~{p.d}</small>
          <b style={{ display: "block", fontSize: 18 }}>{p.k}</b>
          <span style={{ fontSize: 14.5, color: "#45434f" }}>{p.v}</span>
        </div>
      ))}
      <div style={{ position: "absolute", left: 90, top: 360, ...rise(inn(t, 13500, 700), 30) }}>
        <IdCard w={280} />
      </div>
      <svg width="200" height="150" viewBox="0 0 200 150" style={{ position: "absolute", left: 400, top: 380, ...pop(inn(t, 14000, 500)) }} aria-hidden>
        <rect x="20" y="70" width="160" height="60" rx="12" fill={INK} />
        <rect x="50" y={70 - track(t, [[14000, 60], [15500, 18]])} width="100" height="64" rx="8" fill={EE} />
        <circle cx="160" cy="100" r="5" fill={t > 15500 ? "#4ade80" : "#555"} />
      </svg>
      <Card x={640} y={370} w={570} style={rise(inn(t, 14000, 600), 20)}>
        <Kicker>Primer día con la tarjeta</Kicker>
        <ol style={{ margin: "8px 0 0", paddingLeft: 20, fontSize: 15.5, lineHeight: 1.7 }}>
          <li style={{ opacity: inn(t, 14500, 400) }}>Lector de tarjetas USB compatible</li>
          <li style={{ opacity: inn(t, 15500, 400) }}>App DigiDoc4 (id.ee) y el software de ID</li>
          <li style={{ opacity: inn(t, 16500, 400) }}>PIN1 para entrar, PIN2 para firmar (sobre aparte)</li>
          <li style={{ opacity: inn(t, 17500, 400) }}>Firma un PDF de prueba hoy, no el día del registro</li>
        </ol>
      </Card>
      {t > 19500 && <Turn t={t} at={19500} min={5} />}
    </div>
  );
}

// ── 11 · Proveedor ────────────────────────────────────────
function Proveedor({ t }: SceneProps) {
  const plans = [
    { n: "Starter", p: "59", s: "Sólo 12 meses o 4.000 €" },
    { n: "Standard", p: "99", s: "1 socio · 50 ventas · 20 compras/mes", pick: true },
    { n: "Pro", p: "139", s: "Hasta 2 socios · 500 ventas" },
    { n: "Premium", p: "259+", s: "Hasta 5 socios" },
  ];
  const inc = ["Tasa de registro (265 €)", "Domicilio legal y apartado", "Contabilidad mensual", "Declaraciones estonias", "Informe anual", "IVA estonio"];
  const exc = ["Correcciones y retrasos: 100–200 €", "Ayuda en auditoría: 60 €/h", "Liquidación: 499 €"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={760} h={600} url="xolo.io/zz-en/pricing · Leap" style={rise(inn(t, 0, 600), 30)}>
        <Site brand="Xolo Leap" color={XOLO} nav="Precios sin IVA">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, padding: "20px 22px" }}>
            {plans.map((p, i) => (
              <div key={p.n} style={{ padding: "14px 12px", borderRadius: 14, border: `2px solid ${p.pick && t > 3500 ? XOLO : "#ececf3"}`, background: p.pick && t > 3500 ? "#fff5f5" : "#fff", ...rise(inn(t, 600 + i * 200, 400), 10) }}>
                <b style={{ fontSize: 15 }}>{p.n}</b>
                <div style={{ fontSize: 26, fontWeight: 900, margin: "4px 0" }}>
                  {p.p}€<small style={{ fontSize: 12, color: MUTED }}>/mes</small>
                </div>
                <small style={{ color: MUTED, fontSize: 11.5, lineHeight: 1.3, display: "block" }}>{p.s}</small>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, padding: "0 22px" }}>
            <div>
              <Kicker color={GREEN}>Incluido</Kicker>
              {inc.map((x, i) => (
                <div key={x} style={{ fontSize: 14, padding: "5px 0", fontWeight: 600, opacity: inn(t, 9500 + i * 350, 300) }}>
                  <span style={{ color: GREEN }}>✓</span> {x}
                </div>
              ))}
            </div>
            <div>
              <Kicker color={RED}>Aparte</Kicker>
              {exc.map((x, i) => (
                <div key={x} style={{ fontSize: 14, padding: "5px 0", fontWeight: 600, opacity: inn(t, 14500 + i * 500, 300) }}>
                  <span style={{ color: RED }}>+</span> {x}
                </div>
              ))}
            </div>
          </div>
        </Site>
      </AppWindow>
      <Card x={850} y={96} w={380} style={{ borderTop: `6px solid ${XOLO}`, ...pop(inn(t, 19000, 500)) }}>
        <Kicker color={XOLO}>Promoción publicada</Kicker>
        <b style={{ display: "block", fontSize: 20, margin: "6px 0" }}>2 meses gratis + tasa de constitución</b>
        <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.45, color: "#45434f" }}>
          Si te das de alta antes del <b>31 ene. 2027</b>. Permanencia mínima de 6 meses: si te vas antes, devuelves lo regalado.
        </p>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>Fuente: xolo.io/zz-en/pricing · 4 dic. 2026</small>
      </Card>
      <Card x={850} y={380} w={380} style={rise(inn(t, 4000, 600), 20)}>
        <Kicker>Daniel, año 1</Kicker>
        <div style={{ fontSize: 15, lineHeight: 1.7, marginTop: 6 }}>
          99 € × 12 meses = 1.188 €<br />
          − 2 meses gratis = <b>990 € + IVA</b>
          <br />
          Siguientes años: <b>1.188 € + IVA</b>
        </div>
      </Card>
      <Spot t={t} at={3600} until={8800} x={50 + 22 + 177} y={30 + 40 + 52 + 20} w={170} h={128} />
      {t > 22500 && <Turn t={t} at={22500} min={4} />}
    </div>
  );
}

// ── 12 · Nombre y capital ─────────────────────────────────
function NombreCapital({ t }: SceneProps) {
  const q = "Ferraz Labs";
  const found = t > 5200;
  const cap = Math.round(track(t, [[18500, 0.01], [20500, 2500]]) * 100) / 100;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={640} h={420} url="ariregister.rik.ee/eng · Name search" style={rise(inn(t, 0, 600), 30)}>
        <Site brand="e-Business Register" color={EE} nav="RIK · Centre of Registers">
          <div style={{ padding: 24, display: "grid", gap: 14 }}>
            <Field label="Business name" value={q} t={t} at={2800} />
            <div style={{ opacity: inn(t, 5200, 400), display: "grid", gap: 8 }}>
              <div style={{ padding: "12px 14px", borderRadius: 10, background: "#e7f6ee", color: "#137333", fontWeight: 800 }}>✓ «Ferraz Labs OÜ» · no hay coincidencias exactas</div>
              <div style={{ padding: "10px 14px", borderRadius: 10, background: "#fff4dc", fontSize: 13.5 }}>
                <b>Parecidos:</b> «Ferra Lab OÜ» (ficticio) · un nombre muy similar puede ser rechazado
              </div>
            </div>
          </div>
        </Site>
      </AppWindow>
      <Card x={740} y={40} w={490} style={rise(inn(t, 9000, 600), 20)}>
        <Kicker>Capital social de la OÜ</Kicker>
        <div style={{ fontSize: 54, fontWeight: 900, letterSpacing: "-0.03em", margin: "4px 0", color: cap >= 2500 ? GREEN : INK }}>{eur(t < 18500 ? 0.01 : cap, cap < 1 ? 2 : 0)}</div>
        <div style={{ display: "grid", gap: 8, fontSize: 14.5 }}>
          <div style={{ opacity: inn(t, 9000, 400) }}>
            <b>Mínimo legal:</b> 0,01 € desde el 1 feb. 2023
          </div>
          <div style={{ padding: "10px 12px", borderRadius: 10, background: "#fdecea", opacity: inn(t, 13000, 400) }}>
            <b>Con menos de 2.500 €:</b> si la sociedad no paga, puedes responder hasta esa cifra (confírmalo con tu proveedor).
          </div>
          <div style={{ padding: "10px 12px", borderRadius: 10, background: "#e7f6ee", opacity: inn(t, 18500, 400) }}>
            <b>Daniel aporta 2.500 €</b> y lo confirma al registrar. No es un gasto: es dinero de la empresa.
          </div>
        </div>
      </Card>
      <Card x={50} y={480} w={640} style={rise(inn(t, 6500, 600), 20)}>
        <Kicker>Triquiñuela</Kicker>
        <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.4 }}>Apunta <b>dos nombres de reserva</b> antes de entrar al formulario: si el primero choca, no pierdes la sesión.</p>
      </Card>
      {found && <Toast t={t} at={5400} until={8800} x={360} y={410} tone="ok">Nombre disponible</Toast>}
    </div>
  );
}

// ── 13 · Registro ─────────────────────────────────────────
function Registro({ t }: SceneProps) {
  const sec = t > 20500 ? 3 : t > 16000 ? 2 : t > 11000 ? 1 : 0;
  const secs = ["Datos y domicilio", "Consejo y socios", "Actividad y contacto", "Firma y pago"];
  const signed = t > 23500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={620} url="ariregister.rik.ee · Company Registration Portal · OÜ" style={rise(inn(t, 0, 600), 30)}>
        <Site brand="Company Registration Portal" color={EE} nav="Conectado con ID-card · Daniel Ferraz">
          <div style={{ display: "flex", height: "100%" }}>
            <aside style={{ width: 230, padding: 18, background: "#f6f8fb", display: "grid", alignContent: "start", gap: 8 }}>
              {secs.map((s, i) => (
                <span key={s} style={{ padding: "10px 12px", borderRadius: 10, fontWeight: 700, fontSize: 13.5, background: i === sec ? EE : "transparent", color: i === sec ? "#fff" : i < sec ? EE : MUTED }}>
                  {i < sec ? "✓ " : ""}
                  {s}
                </span>
              ))}
            </aside>
            <div style={{ flex: 1, padding: "20px 26px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, alignContent: "start" }}>
              <Field label="Forma jurídica" value="Private limited company (OÜ)" t={t} at={4500} />
              <Field label="Nombre" value="Ferraz Labs OÜ" t={t} at={5600} />
              <Field label="Domicilio legal (Xolo)" value="Tallinn, Harju maakond (dirección del proveedor)" t={t} at={6800} cps={60} w="100%" />
              <Field label="Persona de contacto" value="La que asigna Xolo" t={t} at={8800} />
              <Field label="Capital" value="2.500 €" t={t} at={9800} />
              <Field label="Miembro del consejo" value="Daniel Ferraz" t={t} at={11200} hl={sec === 1} />
              <Field label="Socio · participación" value="Daniel Ferraz · 100 %" t={t} at={12400} hl={sec === 1} />
              <Field label="Actividad principal (EMTAK)" value="Programación informática" t={t} at={16200} hl={sec === 2} />
              <Field label="Correo y web" value="hola@ferrazlabs.example" t={t} at={17600} hl={sec === 2} />
              <div style={{ gridColumn: "1 / -1", display: "flex", alignItems: "center", gap: 16, opacity: sec === 3 ? 1 : 0.3 }}>
                <b style={{ fontSize: 18 }}>Tasa estatal: 265 €</b>
                <Btn color={signed ? GREEN : EE}>{signed ? "✓ Firmado con PIN2 y pagado" : "Firmar y pagar"}</Btn>
                <small style={{ color: MUTED }}>De 15 min a 1 h (e-resident.gov.ee)</small>
              </div>
            </div>
          </div>
        </Site>
      </AppWindow>
      {t > 21500 && t < 23500 && (
        <div style={{ position: "absolute", left: 470, top: 250, width: 340, padding: 22, borderRadius: 18, background: "#fff", boxShadow: "0 30px 80px rgba(0,0,0,.3)", textAlign: "center", ...pop(inn(t, 21500, 300)) }}>
          <b style={{ fontSize: 17 }}>Introduce el PIN2</b>
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 14 }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} style={{ width: 30, height: 38, borderRadius: 8, border: "2px solid #d9d9e3", display: "grid", placeItems: "center", fontSize: 22 }}>{t > 21800 + i * 250 ? "•" : ""}</span>
            ))}
          </div>
        </div>
      )}
      <Cursor t={t} path={[[4000, [700, 660]], [11000, [700, 340]], [16000, [400, 450]], [20500, [560, 560]], [21200, [560, 560]]]} clicks={[21200]} />
      {t > 25500 && <Turn t={t} at={25500} min={5} />}
    </div>
  );
}

// ── 14 · Documentos modelo ────────────────────────────────
function Documentos({ t }: SceneProps) {
  const docs = [
    { n: "Decisión del socio único · nombramiento del consejo", at: 3000 },
    { n: "Decisión de reparto de dividendo", at: 5500 },
    { n: "Checklist del contrato de domicilio y persona de contacto", at: 8500 },
    { n: "Carta al banco (presentación de la OÜ)", at: 9800 },
    { n: "Ficha de datos para el registro", at: 11000 },
    { n: "Checklist de documentación y copias", at: 12200 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="modelos-documentos-estonia-ou.zip" title="Seis modelos listos para editar" />
      <div style={{ position: "absolute", left: 70, top: 130, width: 560, display: "grid", gap: 10 }}>
        {docs.map((d, i) => (
          <div key={d.n} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 14, background: "#fff", boxShadow: "0 10px 26px rgba(41,29,112,.1)", ...rise(inn(t, d.at, 500), 12) }}>
            <FileGlyph ext="DOCX" color="#2b579a" size={26} />
            <b style={{ fontSize: 15 }}>{d.n}</b>
            {i < 2 && <Chip tone={VIOLET} style={{ marginLeft: "auto" }}>firma digital</Chip>}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 680, top: 130, width: 530, height: 470, padding: "28px 34px", borderRadius: 6, background: "#fff", color: INK, boxShadow: "0 30px 70px rgba(41,29,112,.2)", fontFamily: "Georgia, serif", ...rise(inn(t, 5500, 700), 30) }}>
        <div style={{ textAlign: "center", fontSize: 12, letterSpacing: "0.1em", color: MUTED }}>MODELO · REVÍSALO CON UN PROFESIONAL ESTONIO</div>
        <h4 style={{ margin: "10px 0 4px", textAlign: "center", fontSize: 18 }}>Decisión del socio único de Ferraz Labs OÜ</h4>
        <div style={{ textAlign: "center", fontSize: 12.5, color: MUTED }}>Código de registro: [________] · Tallin, [fecha]</div>
        <p style={{ fontSize: 13.5, lineHeight: 1.6, marginTop: 16 }}>
          El socio único, {CASE.person}, titular del 100 % del capital social, decide:
        </p>
        <p style={{ fontSize: 13.5, lineHeight: 1.6 }}>
          1. Aprobar el informe anual del ejercicio [año].
          <br />
          2. Repartir un dividendo de <b style={{ background: t > 9000 ? "#fff4dc" : undefined }}>[30.000] €</b>, a pagar el [fecha].
          <br />
          3. Encargar al consejo la declaración TSD del mes del pago.
        </p>
        <div style={{ marginTop: 26, fontSize: 12.5, color: MUTED }}>Firmado digitalmente: ______________________</div>
        <div style={{ position: "absolute", right: 30, bottom: 26, padding: "6px 12px", border: `2px solid ${RED}`, color: RED, fontWeight: 800, fontSize: 12, transform: "rotate(-8deg)", fontFamily: "inherit", opacity: inn(t, 14000, 400) }}>
          MODELO · NO OFICIAL
        </div>
      </div>
      <Example />
    </div>
  );
}

// ── 15 · Banca ────────────────────────────────────────────
function Banca({ t }: SceneProps) {
  const banks = [
    { n: "Wise Business", c: "#2f7d32", at: 1500, pick: true, l: ["60 € una vez", "Sin cuota mensual", "IBAN en euros + otras divisas", "Alta en remoto"] },
    { n: "LHV", c: "#3a3a3a", at: 2500, l: ["300 € de solicitud (no reembolsable)", "30 €/mes con socios no residentes", "Puede rechazarte", "Banco estonio"] },
    { n: "Revolut Business", c: "#4b5bd6", at: 3500, l: ["Desde 10 €/mes (España)", "Tarjetas y gastos", "Multidivisa", "Alta en remoto"] },
  ];
  const win = inn(t, 5000, 500);
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="La cuenta de la OÜ" title="Tres opciones, precios publicados" />
      {banks.map((b, i) => (
        <div key={b.n} style={{ position: "absolute", left: 70 + i * 385, top: 140, width: 360, padding: "20px 22px", borderRadius: 18, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.14)", outline: b.pick && win > 0.5 ? `3px solid ${b.c}` : "none", ...rise(inn(t, b.at, 500), 20) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <BankGlyph color={b.c} />
            <b style={{ fontSize: 19 }}>{b.n}</b>
            {b.pick && <Chip tone={b.c} style={{ marginLeft: "auto", ...pop(win) }}>La elegida</Chip>}
          </div>
          <ul style={{ margin: "14px 0 0", padding: 0, listStyle: "none", display: "grid", gap: 8, fontSize: 14.5 }}>
            {b.l.map((x, j) => (
              <li key={x} style={{ opacity: inn(t, (i === 1 ? 11000 : 5000) + j * 300, 300), fontWeight: i === 1 && j < 2 && t > 11000 ? 800 : 500, color: i === 1 && j === 2 ? RED : undefined }}>
                · {x}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <Card x={70} y={420} w={1140} style={rise(inn(t, 17000, 600), 20)}>
        <Kicker>Lo que te van a pedir (tenlo en una carpeta)</Kicker>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 10, fontSize: 14.5, fontWeight: 600 }}>
          {["Extracto del registro mercantil", "Estructura: socio y consejo", "Descripción del negocio y clientes", "Pasaporte y prueba de domicilio personal"].map((x, i) => (
            <span key={x} style={{ padding: "10px 12px", borderRadius: 10, background: "#f4f3fb", ...rise(inn(t, 17500 + i * 400, 300), 8) }}>
              {x}
            </span>
          ))}
        </div>
      </Card>
      <small style={{ position: "absolute", left: 70, top: 640, color: MUTED, fontSize: 12.5 }}>Fuentes: wise.com/es/pricing/business · lhv.ee/en/price-list · revolut.com · 4 dic. 2026</small>
    </div>
  );
}

// ── 16 · IVA ──────────────────────────────────────────────
function Iva({ t }: SceneProps) {
  const turnover = Math.round(track(t, [[5000, 0], [11000, 40000]]));
  const inv = inn(t, 12000, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="IVA en Estonia · emta.ee" title="24 %, umbral de 40.000 € y tu caso B2B" />
      <Card x={70} y={130} w={360} style={pop(inn(t, 600, 500))}>
        <Kicker>Tipo general</Kicker>
        <div style={{ fontSize: 64, fontWeight: 900, color: EE }}>24 %</div>
        <small style={{ color: MUTED, fontSize: 14 }}>Desde el 1 de julio de 2025 (antes, 22 %)</small>
      </Card>
      <Card x={70} y={330} w={360} style={pop(inn(t, 5000, 500))}>
        <Kicker>Umbral de alta obligatoria</Kicker>
        <div style={{ height: 14, borderRadius: 7, background: "#eceaf5", marginTop: 12, overflow: "hidden" }}>
          <div style={{ width: `${(turnover / 40000) * 100}%`, height: "100%", background: turnover >= 40000 ? RED : EE }} />
        </div>
        <b style={{ display: "block", fontSize: 26, marginTop: 8 }}>{eur(turnover)} / 40.000 €</b>
        <small style={{ color: MUTED, fontSize: 13.5 }}>Operaciones con lugar de entrega en Estonia, desde el 1 de enero. Alta en 3 días hábiles.</small>
      </Card>
      <div style={{ position: "absolute", left: 470, top: 130, width: 740, height: 440, padding: "26px 30px", borderRadius: 6, background: "#fff", boxShadow: "0 30px 70px rgba(41,29,112,.18)", ...rise(inv, 30) }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <b style={{ fontSize: 20 }}>Ferraz Labs OÜ</b>
            <div style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.5 }}>
              Reg. [código] · IVA EE[número]
              <br />
              Tallin · Estonia
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <b style={{ fontSize: 24, color: EE }}>FACTURA 2027-004</b>
            <div style={{ fontSize: 12.5, color: MUTED }}>Cliente: Nordwerk GmbH (ficticio) · DE[número IVA]</div>
          </div>
        </div>
        <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr 120px", fontSize: 14.5, borderTop: "1px solid #eee" }}>
          <span style={{ padding: "10px 0" }}>Desarrollo de software · marzo</span>
          <b style={{ padding: "10px 0", textAlign: "right" }}>8.000,00 €</b>
          <span style={{ padding: "10px 0", borderTop: "1px solid #eee" }}>IVA</span>
          <b style={{ padding: "10px 0", textAlign: "right", borderTop: "1px solid #eee" }}>0,00 €</b>
          <span style={{ padding: "10px 0", borderTop: "2px solid #222", fontWeight: 800 }}>Total</span>
          <b style={{ padding: "10px 0", textAlign: "right", borderTop: "2px solid #222" }}>8.000,00 €</b>
        </div>
        <div style={{ marginTop: 18, padding: "12px 14px", borderRadius: 10, background: t > 13500 ? "#fff4dc" : "#f6f6fa", fontSize: 14, fontWeight: 700 }}>Reverse charge · inversión del sujeto pasivo (art. 196 de la Directiva 2006/112/CE)</div>
        <div style={{ marginTop: 14, display: "flex", gap: 10, alignItems: "center", opacity: inn(t, 18000, 400) }}>
          <Chip tone={GREEN}>✓ VIES: número de IVA del cliente válido</Chip>
          <Chip tone={VIOLET}>Alta voluntaria en la EMTA</Chip>
        </div>
      </div>
      <Example />
    </div>
  );
}

// ── 17 · Impuesto 22/78 ───────────────────────────────────
function Impuesto({ t }: SceneProps) {
  const retained = t < 10000;
  const net = Math.round(track(t, [[10000, 0], [12500, IMPUESTO.neto]]));
  const cit = (net * 22) / 78;
  const barMax = 460;
  const hNet = (net / IMPUESTO.bruto) * barMax;
  const hCit = (cit / IMPUESTO.bruto) * barMax;
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="Impuesto de sociedades · emta.ee" title="0 % si no repartes. 22/78 si repartes." />
      <Card x={70} y={130} w={500} style={pop(inn(t, 800, 500))}>
        <Kicker>Año 1 · beneficio retenido</Kicker>
        <div style={{ fontSize: 15, lineHeight: 1.8, marginTop: 6 }}>
          Ingresos {eur(CASE.revenue)} − gastos {eur(CASE.expenses)}
          <br />
          Beneficio que se queda en la OÜ: <b>{eur(CASE.revenue - CASE.expenses)}</b>
          <br />
          Impuesto de sociedades: <b style={{ color: GREEN, fontSize: 22 }}>0 €</b>
        </div>
      </Card>
      <Card x={70} y={350} w={500} style={{ opacity: retained ? 0.35 : 1, ...rise(inn(t, 4500, 600), 20) }}>
        <Kicker>Año 2 · reparte un dividendo</Kicker>
        <div style={{ fontFamily: "var(--axr-code, monospace)", fontSize: 15, lineHeight: 1.9, marginTop: 6 }}>
          neto = {eur(net)}
          <br />
          impuesto = neto × 22/78 = <b style={{ color: RED }}>{eur(cit, 2)}</b>
          <br />
          bruto = {eur(net + cit, 2)} (22 % del bruto)
        </div>
      </Card>
      <svg width="560" height="540" viewBox="0 0 560 540" style={{ position: "absolute", left: 640, top: 110 }} aria-hidden>
        <line x1="40" y1="510" x2="540" y2="510" stroke="#cfcde0" strokeWidth="2" />
        <rect x="120" y={510 - hNet} width="140" height={hNet} rx="8" fill={EE} />
        <rect x="120" y={510 - hNet - hCit} width="140" height={hCit} rx="8" fill={RED} />
        <text x="190" y={530} textAnchor="middle" fontSize="14" fill={MUTED} fontWeight="700">Dividendo</text>
        {net > 0 && (
          <>
            <text x="280" y={510 - hNet / 2} fontSize="16" fill={INK} fontWeight="800">Neto a Daniel {eur(net)}</text>
            <text x="280" y={510 - hNet - hCit / 2 + 6} fontSize="16" fill={RED} fontWeight="800">Impuesto OÜ {eur(cit, 2)}</text>
          </>
        )}
      </svg>
      <div style={{ position: "absolute", left: 640, top: 560, width: 570, padding: "12px 16px", borderRadius: 12, background: "#fdecea", fontSize: 14.5, fontWeight: 600, ...rise(inn(t, 16000, 500), 10) }}>
        Reparto encubierto: gastos personales, préstamos al socio o regalos pagados por la OÜ tributan igual que un dividendo.
      </div>
      {t > 21500 && <Turn t={t} at={21500} min={5} />}
    </div>
  );
}

// ── 18 · Calendario mensual ───────────────────────────────
function Mensual({ t }: SceneProps) {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const mark: Record<number, { c: string; k: string; at: number }> = {
    10: { c: VIOLET, k: "TSD + pago", at: 2500 },
    20: { c: EE, k: "KMD (IVA) + VD", at: 7500 },
  };
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="Obligaciones · emta.ee y registro" title="Tres fechas que no se olvidan" />
      <Card x={70} y={130} w={640} style={pop(inn(t, 500, 500))}>
        <Kicker>Cada mes</Kicker>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6, marginTop: 10 }}>
          {days.map((d) => {
            const m = mark[d];
            const on = m && t > m.at;
            return (
              <div key={d} style={{ height: 52, borderRadius: 8, background: on ? m.c : "#f4f3fb", color: on ? "#fff" : INK, padding: 6, fontSize: 13, fontWeight: 700, position: "relative", transform: on ? `scale(${1 + 0.06 * (1 - prog(t, m.at, m.at + 500))})` : undefined }}>
                {d}
                {on && <small style={{ position: "absolute", left: 6, bottom: 4, fontSize: 9.5, fontWeight: 800 }}>{m.k}</small>}
              </div>
            );
          })}
        </div>
      </Card>
      <div style={{ position: "absolute", left: 750, top: 130, width: 460, display: "grid", gap: 12 }}>
        {[
          { at: 2500, c: VIOLET, k: "Día 10 · TSD", v: "Si ese mes hubo retribuciones o repartos: declaración y pago del impuesto." },
          { at: 7500, c: EE, k: "Día 20 · KMD y VD", v: "Declaración de IVA y, con servicios B2B a la UE, la declaración VD." },
          { at: 12500, c: AMBER, k: "30 de junio · informe anual", v: "Del ejercicio anterior, en el registro mercantil. Sin él, el registro puede llegar a disolver la sociedad." },
        ].map((x) => (
          <div key={x.k} style={{ padding: "14px 18px", borderRadius: 14, background: "#fff", borderLeft: `7px solid ${x.c}`, boxShadow: "0 12px 30px rgba(41,29,112,.1)", ...rise(inn(t, x.at, 500), 14) }}>
            <b style={{ fontSize: 17 }}>{x.k}</b>
            <p style={{ margin: "4px 0 0", fontSize: 14.5, color: "#45434f", lineHeight: 1.4 }}>{x.v}</p>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 70, top: 560, width: 640, display: "flex", alignItems: "center", gap: 12, ...rise(inn(t, 17000, 500), 10) }}>
        <FileGlyph ext="ICS" color="#c0392b" size={30} />
        <span style={{ fontSize: 15 }}>
          <b>calendario-obligaciones-estonia.ics</b> → Google Calendar → Importar
        </span>
      </div>
      {t > 19500 && <Turn t={t} at={19500} min={3} />}
    </div>
  );
}

// ── 19 · Cómo te pagas ────────────────────────────────────
function Sueldo({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <Heading t={t} kicker="Pagarte" title="Retribución de consejero o dividendo" dark />
      <Card x={70} y={150} w={540} style={rise(inn(t, 3000, 600), 20)}>
        <Kicker color={VIOLET}>Vía 1 · retribución como miembro del consejo</Kicker>
        <ul style={{ margin: "10px 0 0", paddingLeft: 18, fontSize: 16, lineHeight: 1.6 }}>
          <li>Estonia la grava en origen (retención)</li>
          <li>Puede llevar impuesto social</li>
          <li>Se declara en la TSD del día 10</li>
          <li>Y en tu país, según su ley y el convenio</li>
        </ul>
      </Card>
      <Card x={670} y={150} w={540} style={rise(inn(t, 9000, 600), 20)}>
        <Kicker color={EE}>Vía 2 · dividendo</Kicker>
        <ul style={{ margin: "10px 0 0", paddingLeft: 18, fontSize: 16, lineHeight: 1.6 }}>
          <li>La OÜ paga 22/78 al repartir</li>
          <li>Con acta de reparto y beneficios disponibles</li>
          <li>Se declara en la TSD del mes siguiente</li>
          <li>En tu país, lo que diga su ley</li>
        </ul>
      </Card>
      <div style={{ position: "absolute", left: 70, top: 440, width: 1140, padding: "18px 22px", borderRadius: 16, background: "#fff4dc", color: INK, fontSize: 17, lineHeight: 1.45, ...rise(inn(t, 14000, 600), 16) }}>
        <b>La mezcla depende de dónde vives.</b> Pide a tu contable de Xolo el coste estonio de cada vía y a tu asesor el de tu país, con el mismo importe. Elige con las dos cifras delante, por escrito.
      </div>
    </div>
  );
}

// ── 20 · Trucos ───────────────────────────────────────────
function Trucos({ t }: SceneProps) {
  const tips = [
    { at: 3000, k: "Pasaporte", v: "Solicita con el pasaporte que llevarás a la recogida, y que no caduque antes." },
    { at: 9000, k: "Lector y DigiDoc4", v: "Cómpralo antes y prueba la firma el mismo día que recoges." },
    { at: 14000, k: "Proveedor primero", v: "Domicilio y persona de contacto se piden en el formulario de registro." },
    { at: 20000, k: "Separación total", v: "Nada personal con la tarjeta de la OÜ: sería un reparto encubierto." },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="Triquiñuelas legales" title="Lo que hace quien ha abierto muchas" />
      {tips.map((x, i) => (
        <div key={x.k} style={{ position: "absolute", left: 70 + (i % 2) * 580, top: 140 + Math.floor(i / 2) * 230, width: 560, height: 200, padding: "22px 26px", borderRadius: 20, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.14)", ...pop(inn(t, x.at, 600)) }}>
          <span style={{ fontSize: 40, fontWeight: 900, color: EE }}>0{i + 1}</span>
          <b style={{ display: "block", fontSize: 22, marginTop: 2 }}>{x.k}</b>
          <p style={{ margin: "6px 0 0", fontSize: 16, lineHeight: 1.4, color: "#45434f" }}>{x.v}</p>
        </div>
      ))}
    </div>
  );
}

// ── 21 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  const errs = [
    { at: 2500, e: "Creer que la OÜ te saca de Hacienda", f: "Semáforo: dónde vives y desde dónde diriges" },
    { at: 8000, e: "Olvidar el informe anual", f: "30 de junio en el calendario y en el contrato con el proveedor" },
    { at: 13000, e: "Sacar dinero sin acta de reparto", f: "Decisión del socio único + TSD" },
    { at: 15500, e: "Contar sólo el paquete", f: "Suma la asesoría de tu país en la hoja Costes" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="Optimización" title="Cuatro errores que cuestan dinero" />
      <div style={{ position: "absolute", left: 70, top: 140, width: 1140, display: "grid", gap: 14 }}>
        {errs.map((x) => (
          <div key={x.e} style={{ display: "grid", gridTemplateColumns: "1fr 40px 1fr", alignItems: "center", gap: 10, ...rise(inn(t, x.at, 500), 16) }}>
            <span style={{ padding: "16px 20px", borderRadius: 14, background: "#fdecea", fontSize: 17, fontWeight: 700 }}>✗ {x.e}</span>
            <span style={{ textAlign: "center", fontSize: 24, color: MUTED }}>→</span>
            <span style={{ padding: "16px 20px", borderRadius: 14, background: "#e7f6ee", fontSize: 17, fontWeight: 700, opacity: inn(t, x.at + 1200, 400) }}>✓ {x.f}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 22 · Asesor ───────────────────────────────────────────
function Asesor({ t }: SceneProps) {
  const blocks = ["Residencia de la sociedad", "Transparencia fiscal", "Establecimiento permanente", "Dividendos", "Retribución de consejero", "Convenio con Estonia", "Obligaciones informativas", "Si te mudas"];
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="prompts-revision-estonia-ou.md" title="15 preguntas para tu asesor" />
      <div style={{ position: "absolute", left: 70, top: 140, width: 560, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {blocks.map((b, i) => (
          <span key={b} style={{ padding: "14px 16px", borderRadius: 12, background: "#fff", boxShadow: "0 10px 24px rgba(41,29,112,.1)", fontWeight: 700, fontSize: 15, ...pop(inn(t, 2500 + i * 350, 400)) }}>
            {i + 1}. {b}
          </span>
        ))}
      </div>
      <Card x={670} y={140} w={540} style={{ borderTop: `6px solid ${RED}`, ...rise(inn(t, 9000, 600), 20) }}>
        <Kicker color={RED}>La primera, siempre</Kicker>
        <p style={{ margin: "8px 0 0", fontSize: 22, fontWeight: 800, lineHeight: 1.3 }}>«¿Dónde está la sede de dirección efectiva de mi OÜ y qué consecuencias tiene?»</p>
      </Card>
      <Card x={670} y={380} w={540} style={rise(inn(t, 14000, 600), 20)}>
        <Kicker>Cómo</Kicker>
        <p style={{ margin: "6px 0 0", fontSize: 16, lineHeight: 1.45 }}>Envíalas 48 h antes con la pestaña Costes. Pide la respuesta <b>por escrito</b> antes de repartir nada.</p>
      </Card>
      {t > 17500 && <Turn t={t} at={17500} min={4} />}
    </div>
  );
}

// ── 23 · Checklist final ──────────────────────────────────
function Checklist({ t }: SceneProps) {
  const items = ["Semáforo", "e-Residency", "Proveedor", "Nombre y capital", "Registro", "Banco", "IVA", "Costes", "Calendario", "Asesor"];
  return (
    <div className="axr-vs axr-vs--dark">
      <Heading t={t} kicker="Comprobación final" title="Diez casillas antes de facturar" dark />
      <div style={{ position: "absolute", left: 70, top: 140, width: 560, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {items.map((x, i) => {
          const on = t > 2500 + i * 650;
          return (
            <div key={x} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderRadius: 12, background: on ? "#fff" : "rgba(255,255,255,.08)", color: on ? INK : "#d4cffa", fontWeight: 700, fontSize: 15.5 }}>
              <span style={{ width: 24, height: 24, borderRadius: 6, background: on ? GREEN : "transparent", border: on ? "none" : "2px solid #8c86b8", color: "#fff", display: "grid", placeItems: "center", fontSize: 14 }}>{on ? "✓" : ""}</span>
              {x}
            </div>
          );
        })}
      </div>
      <Card x={680} y={140} w={530} style={pop(inn(t, 10000, 600))}>
        <Kicker>Daniel · costes (sin IVA)</Kicker>
        {COSTES.map((c) => (
          <div key={c.k} style={{ display: "flex", justifyContent: "space-between", fontSize: 14.5, padding: "5px 0", borderBottom: "1px solid #f0eef7" }}>
            <span>{c.k}</span>
            <b>
              {eur(c.y1)} · {eur(c.y2)}
            </b>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, padding: "8px 0 0", fontWeight: 900 }}>
          <span>Año 1 · siguientes</span>
          <span>
            {eur(TOTAL_Y1)} · {eur(TOTAL_Y2)}
          </span>
        </div>
      </Card>
      <div style={{ position: "absolute", left: 680, top: 500, width: 530, color: "#ffcf7a", fontSize: 18, fontWeight: 800, ...rise(inn(t, 16000, 500), 12) }}>
        Unas 11 semanas de la solicitud a la primera factura.
      </div>
    </div>
  );
}

// ── 24 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { n: "01", k: "Resultado", v: "Tu OÜ con e-Residency, proveedor, cuenta e IVA" },
    { n: "02", k: "Archivos", v: "Hoja, guía, modelos, calendario y prompts" },
    { n: "03", k: "Checklist", v: "Diez comprobaciones y el semáforo" },
  ];
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 14000, 14800);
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
        <div className="axr-vs__next" style={rise(inn(t, 10500, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>Irlanda: Ltd con sustancia real →</b>
        </div>
      </div>
      <div className="axr-vs__tagline">
        {tag.map((w, i) => (
          <span key={w} style={rise(inn(t, 14600 + i * 500, 600), 30)}>
            {w}
          </span>
        ))}
        <em style={{ opacity: inn(t, 16200, 600) }}>
          <BrandMark size={16} /> ActiveXRemote · 45 MIN CHALLENGES
        </em>
      </div>
    </div>
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  semaforo: Semaforo,
  comparativa: Comparativa,
  cuentas: Cuentas,
  descargables: Descargables,
  perfil: Perfil,
  espana: Espana,
  solicitud: Solicitud,
  recogida: Recogida,
  proveedor: Proveedor,
  "nombre-capital": NombreCapital,
  registro: Registro,
  documentos: Documentos,
  banca: Banca,
  iva: Iva,
  impuesto: Impuesto,
  mensual: Mensual,
  sueldo: Sueldo,
  trucos: Trucos,
  errores: Errores,
  asesor: Asesor,
  checklist: Checklist,
  cierre: Cierre,
};
