"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, track, typed, typingDone } from "@/components/challenges/player/anim";
import { AppWindow, type SceneProps } from "@/components/challenges/videos/kit";
import { BASE, CASE, COSTES, REPARTO, TOTAL_Y1, TOTAL_Y2 } from "@/lib/challenges/videos/bulgaria-eood";

// ══════════════════════════════════════════════════════════
//  Challenge 74 · Bulgaria: EOOD al 10 % y dividendo al 5 % (PRO) · 24 escenas
//  Guion y tiempos en lib/challenges/videos/bulgaria-eood.ts: los instantes de
//  aquí van atados a esos subtítulos.
//
//  El portal de la Agencia de Registro, la NAP, el banco y Wise se dibujan con
//  trazo propio y genérico: sin logotipos ni capturas. El caso (Sergio
//  Valdés, Valdés Growth EOOD, Ribera Digital SL) es inventado y coincide con
//  la hoja que genera scripts/challenges/bulgaria-eood/build.py.
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const MUTED = "#6c6880";
const ACC = "#00966e"; // verde Bulgaria
const BGRED = "#d62612";
const GREEN = "#0f9d8a";
const RED = "#d93025";
const AMBER = "#d97706";
const VIOLET = "#5b4bf5";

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
function GovGlyph({ size = 36, color = ACC }: { size?: number; color?: string }) {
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
      <span style={{ minHeight: 36, padding: "8px 12px", borderRadius: 8, border: `1.5px solid ${active || hl ? ACC : "#d9d9e3"}`, background: hl ? "#eef6ff" : "#fff", color: INK, fontSize: 14, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden" }}>
        {txt}
        {active && <Caret t={t} color={ACC} />}
      </span>
    </label>
  );
}

function Btn({ children, color = ACC, p = 1, style }: { children: ReactNode; color?: string; p?: number; style?: CSSProperties }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "10px 20px", borderRadius: 10, background: color, color: "#fff", fontWeight: 800, fontSize: 14, opacity: 0.4 + p * 0.6, ...style }}>
      {children}
    </span>
  );
}

// ── Hoja de cálculo mínima ────────────────────────────────
const TABS = ["Instrucciones", "Triaje", "Costes", "Reparto", "Cotización", "Cronograma", "Comparativa", "Fuentes"];
function Sheet({ tab, widths, head, rows, fxRef, fx, sel, rh = 34 }: { tab: string; widths: number[]; head: string[]; rows: { cells: ReactNode[]; bg?: string; bold?: boolean }[]; fxRef?: string; fx?: ReactNode; sel?: [number, number]; rh?: number }) {
  const RN = 34;
  const xAt = (c: number) => RN + widths.slice(0, c).reduce((a, b) => a + b, 0);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", fontSize: 13, display: "flex", flexDirection: "column" }}>
      <div style={{ height: 40, flex: "none", display: "flex", alignItems: "center", gap: 10, padding: "0 14px", borderBottom: "1px solid #e2e3e3" }}>
        <span style={{ width: 22, height: 26, borderRadius: 3, background: "#23a566", display: "grid", placeItems: "center", color: "#fff", fontSize: 11, fontWeight: 900 }}>▦</span>
        <b style={{ fontSize: 14, fontWeight: 600 }}>costes-plazos-valdes-growth-eood.xlsx</b>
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


function Flag({ w = 60 }: { w?: number }) {
  return (
    <svg width={w} height={w * 0.6} viewBox="0 0 50 30" aria-hidden style={{ borderRadius: 4 }}>
      <rect width="50" height="10" fill="#fff" />
      <rect y="10" width="50" height="10" fill={ACC} />
      <rect y="20" width="50" height="10" fill={BGRED} />
    </svg>
  );
}

// ══════════════════════════════════════════════════════════
//  Escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Bulgaria: tu EOOD al 10 % y el dividendo al 5 %".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#bg-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="bg-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#3fd0a3" />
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
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE PRO · Global
        </span>
        <h1 style={{ fontSize: 52 }}>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 140, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills">
          {["Registro Mercantil", "IVA y VIES", "Nómina o dividendo", "Sólo si vives allí"].map((p, i) => (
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
  const layers = [
    { k: "Sociedad", v: "10 %", at: 6500, c: ACC },
    { k: "Dividendo", v: "5 %", at: 8000, c: BGRED },
    { k: "Cotización", v: "con tope", at: 9500, c: VIOLET },
  ];
  const badges = [
    { at: 1500, b: `${CASE.company} inscrita`, s: `${CASE.companyBg} · Registro Mercantil` },
    { at: 3000, b: "Contable, cuenta e IVA intracomunitario", s: "VIES comprobado antes de facturar" },
    { at: 12000, b: `Año 1: ${eur(TOTAL_Y1)} · siguientes: ${eur(TOTAL_Y2)}`, s: "Cifras ilustrativas que cambias por tus presupuestos" },
    { at: 13500, b: "Cronograma y calendario", s: "Días 14 y 25 · 31 mar. · 30 abr. · 30 jun." },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ position: "absolute", left: 80, top: 90, display: "grid", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, ...rise(inn(t, 0, 700)) }}>
          <Flag w={70} />
          <b style={{ color: "#fff", fontSize: 30 }}>{CASE.companyBg}</b>
        </div>
        {layers.map((l) => (
          <div key={l.k} style={{ display: "flex", alignItems: "baseline", gap: 14, padding: "16px 22px", width: 420, borderRadius: 16, background: "#fff", color: INK, borderLeft: `8px solid ${l.c}`, ...rise(inn(t, l.at, 600), 18) }}>
            <span style={{ fontSize: 17, fontWeight: 700, width: 130 }}>{l.k}</span>
            <b style={{ fontSize: 34, color: l.c }}>{l.v}</b>
          </div>
        ))}
        <div style={{ color: "#d4cffa", fontSize: 15, width: 420, lineHeight: 1.45, ...rise(inn(t, 17000, 600)) }}>
          <b style={{ color: "#fff" }}>{CASE.person}</b> · consultor de marketing · vive en Sofía desde marzo de 2026.{" "}
          <Chip tone="#ffcf7a">Caso inventado</Chip>
        </div>
      </div>
      {badges.map((x, i) => (
        <div key={x.b} className="axr-vs__badge" style={{ left: 600, top: 90 + i * 120, width: 600, ...pop(inn(t, x.at, 520)) }}>
          <span style={{ width: 12, height: 44, borderRadius: 6, background: i % 2 ? BGRED : ACC, flex: "none" }} />
          <span>
            <b>{x.b}</b>
            <small>{x.s}</small>
          </span>
          <i>✓</i>
        </div>
      ))}
    </div>
  );
}

// ── 03 · Cuándo sirve ─────────────────────────────────────
function CuandoSirve({ t }: SceneProps) {
  const rows = [
    { at: 5500, c: GREEN, k: "Vives en Bulgaria todo el año", v: "Casa, familia y cuentas allí. La dirección de la EOOD, también." },
    { at: 10000, c: AMBER, k: "Te mudas este año", v: "España mira el año natural: 183 días, centro de intereses, presunción por cónyuge e hijos." },
    { at: 16000, c: RED, k: "Vives en España y la diriges desde aquí", v: "Sociedad residente en España (art. 8 Ley 27/2014) y tu IRPF por todo." },
  ];
  const lamp = t > 16000 ? 2 : t > 10000 ? 1 : t > 5500 ? 0 : -1;
  const travel = inn(t, 23000, 900);
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="La regla" title="Una EOOD sólo tiene sentido si vives en Bulgaria" />
      <svg width="150" height="380" viewBox="0 0 150 380" style={{ position: "absolute", left: 90, top: 150, ...rise(inn(t, 600)) }} aria-hidden>
        <rect x="20" y="10" width="110" height="330" rx="30" fill={INK} />
        {[GREEN, AMBER, RED].map((c, i) => (
          <circle key={c} cx="75" cy={70 + i * 105} r="38" fill={c} opacity={lamp === i ? 1 : 0.18} style={{ filter: lamp === i ? `drop-shadow(0 0 18px ${c})` : undefined }} />
        ))}
        <rect x="65" y="340" width="20" height="40" fill={INK} />
      </svg>
      <div style={{ position: "absolute", left: 290, top: 150, width: 900, display: "grid", gap: 14 }}>
        {rows.map((r, i) => (
          <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 22px", borderRadius: 16, background: "#fff", boxShadow: "0 14px 34px rgba(41,29,112,.12)", borderLeft: `8px solid ${r.c}`, outline: lamp === i ? `2px solid ${r.c}` : "none", ...rise(inn(t, r.at, 550), 16) }}>
            <span style={{ width: 22, height: 22, borderRadius: "50%", background: r.c, flex: "none" }} />
            <span style={{ display: "grid" }}>
              <b style={{ fontSize: 19 }}>{r.k}</b>
              <small style={{ color: MUTED, fontSize: 14.5 }}>{r.v}</small>
            </span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 290, top: 540, width: 900, padding: "16px 22px", borderRadius: 16, background: INK, color: "#fff", fontSize: 20, fontWeight: 800, display: "flex", alignItems: "center", gap: 16, ...rise(travel, 16) }}>
        <Flag w={44} /> El 10 % no viaja contigo: se queda en Bulgaria.
      </div>
      <Example />
    </div>
  );
}

// ── 04 · Comparativa ──────────────────────────────────────
function Comparativa({ t }: SceneProps) {
  const cols = [
    { n: "Por tu cuenta (portal)", c: ACC, at: 3500, pick: true, v: ["Tú, con firma cualificada", "55 BGN (≈ 28 €) electrónica", "Notaría + abogado si quieres", "Vives en Bulgaria"] },
    { n: "Abogado/a local", c: VIOLET, at: 10000, v: ["Redacta y presenta", "Tasa + honorarios", "Presupuesto cerrado", "Quieres delegar"] },
    { n: "GSL (precio publicado)", c: "#8a5300", at: 15500, v: ["Todo, con representante", "4.700 € + 440 €", "Anual 3.500 €", "No vives allí (mal síntoma)"] },
  ];
  const rowsL = ["Quién presenta", "Coste de alta", "Lo que pagas aparte", "Pensado para"];
  const win = inn(t, 21000, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="Constituir la EOOD · 3 caminos" title="Quién presenta y cuánto cuesta" />
      <div style={{ position: "absolute", left: 70, top: 130, width: 1140, borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.16)", overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "230px repeat(3, 1fr)", fontSize: 14.5 }}>
          <span />
          {cols.map((c) => (
            <div key={c.n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "16px 18px", background: c.pick && win > 0.5 ? "#e7f6f1" : "#fafafe", borderLeft: "1px solid #efeef5", ...rise(inn(t, c.at, 500), 10) }}>
              <span style={{ width: 14, height: 14, borderRadius: 4, background: c.c, flex: "none" }} />
              <b style={{ fontSize: 16 }}>{c.n}</b>
              {c.pick && <Chip tone={ACC} style={{ marginLeft: "auto", ...pop(win) }}>La de Sergio</Chip>}
            </div>
          ))}
          {rowsL.map((r, ri) => (
            <div key={r} style={{ display: "contents" }}>
              <span style={{ padding: "15px 18px", borderTop: "1px solid #efeef5", fontWeight: 700, color: "#45434f" }}>{r}</span>
              {cols.map((c) => (
                <span key={c.n} style={{ padding: "15px 18px", borderTop: "1px solid #efeef5", borderLeft: "1px solid #efeef5", color: "#45434f", background: c.pick && win > 0.5 ? "#f3fbf8" : undefined, opacity: inn(t, c.at + 400 + ri * 220, 400) }}>
                  {c.v[ri]}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 70, top: 470, width: 1140, padding: "14px 20px", borderRadius: 14, background: "#fff4dc", fontSize: 15, lineHeight: 1.45, ...rise(win, 12) }}>
        <b>Por qué así:</b> Sergio vive en Sofía, firma en una notaría búlgara y presenta con su firma electrónica cualificada. Paga la tasa electrónica y una revisión de documentos. Un paquete «sin pisar Bulgaria» es justo el caso en el que una EOOD no conviene.
      </div>
      <small style={{ position: "absolute", left: 70, top: 600, color: MUTED, fontSize: 12.5 }}>Fuentes: tarifa de la Agencia de Registro (registryagency.bg) · gsl.org, precios de julio 2026 · 4 dic. 2026</small>
      <Example />
    </div>
  );
}

// ── 05 · Enlaces ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { title: "Agencia de Registro · portal", url: "portal.registryagency.bg/en", c: ACC, at: 1500 },
    { title: "NAP · agencia tributaria búlgara", url: "nra.bg · portal.nra.bg", c: ACC, at: 4000 },
    { title: "NOI · Seguridad Social", url: "noi.bg/en", c: ACC, at: 6500 },
    { title: "VIES · números de IVA de la UE", url: "ec.europa.eu/taxation_customs/vies", c: VIOLET, at: 8500 },
    { title: "Wise Business · tu banco búlgaro", url: "wise.com/es/pricing/business", c: "#2f7d32", at: 11000 },
    { title: "BOE · Ley 35/2006 (art. 9) y Ley 27/2014 (art. 8)", url: "boe.es", c: AMBER, at: 15000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="Preparación · enlaces" title="Abre estas seis pestañas" />
      <div style={{ position: "absolute", left: 70, top: 130, width: 1140, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {items.map((it) => {
          const done = t > it.at + 600;
          return (
            <div key={it.title} style={{ display: "flex", gap: 12, alignItems: "center", padding: "16px 18px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.1)", outline: done ? `2px solid ${it.c}55` : "none", ...rise(inn(t, it.at - 900, 500), 12) }}>
              <span style={{ width: 26, height: 26, borderRadius: "50%", border: `2px solid ${it.c}`, display: "grid", placeItems: "center", color: "#fff", background: done ? it.c : "transparent", fontWeight: 900, fontSize: 13, flex: "none" }}>{done ? "✓" : ""}</span>
              <span style={{ display: "grid", minWidth: 0 }}>
                <b style={{ fontSize: 16 }}>{it.title}</b>
                <small style={{ fontSize: 12.5, color: MUTED, fontFamily: "var(--axr-code, monospace)" }}>{it.url}</small>
              </span>
            </div>
          );
        })}
      </div>
      <Card x={70} y={470} w={1140} style={rise(inn(t, 17000, 600), 16)}>
        <Kicker>Antes de empezar</Kicker>
        <p style={{ margin: "6px 0 0", fontSize: 16 }}>Pasaporte o DNI, tu número personal búlgaro (ЛНЧ) si ya lo tienes, la dirección del domicilio social y una firma electrónica cualificada (KEP).</p>
      </Card>
      <Cursor t={t} path={[[800, [700, 650]], [1500, [110, 180]], [4000, [690, 180]], [6500, [110, 262]], [8500, [690, 262]], [11000, [110, 344]], [15000, [690, 344]], [18000, [800, 640]]]} clicks={[1500, 4000, 6500, 8500, 11000, 15000]} />
    </div>
  );
}

// ── 06 · Descargables ─────────────────────────────────────
function Descargables({ t }: SceneProps) {
  const files = [
    { ext: "XLSX", c: "#1e7e45", n: "costes-plazos-valdes-growth-eood.xlsx", u: "8 pestañas · fórmulas", at: 3000 },
    { ext: "DOCX", c: "#2b579a", n: "guia-senior-bulgaria-eood.docx", u: "La guía de asesor senior", at: 8500 },
    { ext: "ZIP", c: "#8a5300", n: "modelos-documentos-bulgaria-eood.zip", u: "7 modelos editables", at: 9400 },
    { ext: "ICS", c: "#c0392b", n: "calendario-obligaciones-bulgaria.ics", u: "Días 14 y 25 y fechas anuales", at: 10400 },
    { ext: "CSV", c: "#0b7a6b", n: "calendario-obligaciones-bulgaria.csv", u: "Fechas de 2027", at: 11200 },
    { ext: "MD", c: "#4b4860", n: "prompts-revision-bulgaria-eood.md", u: "4 prompts largos", at: 12000 },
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
        Modelos editables con el caso de Sergio. <b style={{ color: "#fff" }}>Los revisa un abogado búlgaro</b> antes de firmar.
      </div>
    </div>
  );
}

// ── 07 · Triaje ───────────────────────────────────────────
const TRIAJE: [string, string][] = [
  ["Fecha de llegada a Bulgaria", "01/03/2026"],
  ["¿Cónyuge o hijos menores en España?", "No"],
  ["Días en España el año que facturas", "20"],
  ["Certificado de residencia UE en Bulgaria", "Sí"],
  ["Baja en España revisada con asesor", "Sí"],
  ["Desde dónde se dirige la EOOD", "Sofía"],
  ["¿Vives en España?", "No"],
];

function Perfil({ t }: SceneProps) {
  const starts = [2500, 4200, 8000, 9300, 10600, 11900, 13200];
  const cur = starts.findIndex((s, i) => t >= s && (i === starts.length - 1 || t < starts[i + 1]));
  const light = t > 19500;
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
  rows.push({ cells: [<b key="s">Semáforo años siguientes</b>, light ? <b key="v" style={{ color: GREEN }}>VERDE</b> : ""], bg: light ? "#bfe5c6" : "#eef0ff" });
  rows.push({ cells: [<b key="s">Semáforo año de llegada</b>, light ? <b key="v" style={{ color: AMBER }}>ÁMBAR · lo revisa el asesor</b> : ""], bg: light ? "#fdf3c4" : "#eef0ff" });
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={860} h={540} url="docs.google.com/spreadsheets · Triaje" style={rise(inn(t, 0, 600), 30)}>
        <Sheet tab="Triaje" widths={[360, 430]} head={["Pregunta", "Tu respuesta"]} rows={rows} sel={light ? [7, 1] : cur >= 0 ? [cur, 1] : undefined} fxRef={light ? "B14" : `B${(cur >= 0 ? cur : 0) + 4}`} fx={light ? '=IF(OR(B10="Sí",B5="Sí",B6>=183),"ROJO",IF(AND(B7="Sí",B8="Sí"),"VERDE","ÁMBAR"))' : cur >= 0 ? TRIAJE[cur][1] : ""} rh={40} />
      </AppWindow>
      <Card x={940} y={70} w={290} style={pop(inn(t, 2500, 500))}>
        <Kicker>Caso ficticio</Kicker>
        <b style={{ display: "block", fontSize: 20, marginTop: 6 }}>{CASE.person}</b>
        <small style={{ color: MUTED, fontSize: 14 }}>Marketing digital · {CASE.city}</small>
        <div style={{ marginTop: 12, fontSize: 14, lineHeight: 1.5 }}>
          Ingresos: <b>{eur(CASE.revenue)}</b>
          <br />
          Gastos: <b>{eur(CASE.expenses)}</b>
          <br />
          Clientes B2B: España y Alemania
        </div>
      </Card>
      <Card x={940} y={330} w={290} style={{ background: "#fdf3c4", ...pop(inn(t, 13500, 500)) }}>
        <Kicker color="#8a5300">El año de salida</Kicker>
        <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.4 }}>España mira el año natural completo. Constituye cuando tu asesor confirme desde qué fecha eres residente en Bulgaria.</p>
      </Card>
      {t > 20000 && <Turn t={t} at={20000} min={4} />}
    </div>
  );
}

// ── 08 · Residencia en los dos países ─────────────────────
function Residencia({ t }: SceneProps) {
  const bg = ["Certificado de residencia de ciudadano de la UE", "Para estancias de más de 3 meses", "Dirección de Migración (MVR)"];
  const es = ["Alta en el registro consular", "Cambio de domicilio fiscal: modelo 030", "Si eras autónomo: 036 y baja en el RETA"];
  const proofs = ["Contrato de alquiler", "Registro de domicilio", "Facturas de suministros", "Billetes y tarjetas de embarque", "Cuentas y nómina allí"];
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="Residencia" title="Se demuestra en los dos países" />
      <Card x={70} y={130} w={540} style={{ borderTop: `6px solid ${ACC}`, ...rise(inn(t, 3500, 600), 20) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Flag w={40} />
          <b style={{ fontSize: 20 }}>En Bulgaria</b>
        </div>
        {bg.map((x, i) => (
          <div key={x} style={{ fontSize: 15.5, padding: "6px 0", fontWeight: i === 0 ? 800 : 500, opacity: inn(t, 4000 + i * 600, 300) }}>
            · {x}
          </div>
        ))}
      </Card>
      <Card x={670} y={130} w={540} style={{ borderTop: `6px solid ${AMBER}`, ...rise(inn(t, 9500, 600), 20) }}>
        <b style={{ fontSize: 20 }}>En España</b>
        {es.map((x, i) => (
          <div key={x} style={{ fontSize: 15.5, padding: "6px 0", fontWeight: i === 1 ? 800 : 500, opacity: inn(t, 10000 + i * 700, 300) }}>
            · {x}
          </div>
        ))}
      </Card>
      <div style={{ position: "absolute", left: 70, top: 340, width: 1140, display: "flex", gap: 10, flexWrap: "wrap" }}>
        {proofs.map((p, i) => (
          <span key={p} style={{ padding: "12px 16px", borderRadius: 12, background: "#fff", boxShadow: "0 10px 24px rgba(41,29,112,.1)", fontWeight: 700, fontSize: 15, ...pop(inn(t, 15000 + i * 450, 400)) }}>
            {p}
          </span>
        ))}
      </div>
      <div style={{ position: "absolute", left: 70, top: 450, width: 1140, padding: "18px 22px", borderRadius: 16, background: "#fdecea", fontSize: 17, lineHeight: 1.4, ...rise(inn(t, 21000, 600), 16) }}>
        <b>Art. 9.1 de la Ley 35/2006:</b> si tu cónyuge no separado legalmente y tus hijos menores residen en España, se presume que tú también (salvo prueba en contra).
        <small style={{ display: "block", color: MUTED, marginTop: 4 }}>Fuente: boe.es · BOE-A-2006-20764. Tu caso: asesor fiscal colegiado.</small>
      </div>
      {t > 24500 && <Turn t={t} at={24500} min={5} />}
    </div>
  );
}

// ── 09 · Nombre ───────────────────────────────────────────
function Nombre({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={700} h={480} url="portal.registryagency.bg · Търговски регистър · справки" style={rise(inn(t, 0, 600), 30)}>
        <Site brand="Агенция по вписванията · Registro Mercantil" color={ACC} nav="BG · EN">
          <div style={{ padding: 24, display: "grid", gap: 14 }}>
            <Field label="Фирма (nombre)" value="Валдес Гроут" t={t} at={1500} cps={18} />
            <Field label="Transliteración (opcional)" value="Valdes Growth" t={t} at={6000} cps={24} />
            <div style={{ opacity: inn(t, 11000, 400), padding: "12px 14px", borderRadius: 10, background: "#e7f6ee", color: "#137333", fontWeight: 800 }}>✓ Sin coincidencias · «Валдес Гроут ЕООД»</div>
            <div style={{ opacity: inn(t, 16000, 400), display: "flex", alignItems: "center", gap: 12 }}>
              <Btn color={ACC}>Reservar nombre</Btn>
              <small style={{ color: MUTED }}>Opcional, con tasa: mira la tarifa vigente</small>
            </div>
          </div>
        </Site>
      </AppWindow>
      <Card x={790} y={40} w={440} style={rise(inn(t, 11000, 600), 20)}>
        <Kicker color={ACC}>Qué significa ЕООД</Kicker>
        <div style={{ display: "grid", gap: 6, marginTop: 8, fontSize: 15.5 }}>
          {[
            ["Е", "Еднолично · unipersonal"],
            ["ОО", "с ограничена отговорност · responsabilidad limitada"],
            ["Д", "дружество · sociedad"],
          ].map(([a, b], i) => (
            <div key={a} style={{ display: "flex", gap: 12, opacity: inn(t, 11400 + i * 400, 300) }}>
              <b style={{ width: 40, fontSize: 22, color: ACC }}>{a}</b>
              <span>{b}</span>
            </div>
          ))}
        </div>
      </Card>
      <Card x={790} y={290} w={440} style={{ background: "#fff4dc", ...rise(inn(t, 6000, 600), 20) }}>
        <Kicker color="#8a5300">Triquiñuela</Kicker>
        <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.4 }}>Fija la escritura del nombre <b>antes</b> de la notaría: tiene que coincidir letra a letra en todos los documentos.</p>
      </Card>
      <Card x={50} y={540} w={700} style={rise(inn(t, 3000, 600), 16)}>
        <p style={{ margin: 0, fontSize: 14.5 }}>
          Nombre en cirílico, con transliteración latina si quieres usarla en facturas a clientes de fuera. <Chip tone={VIOLET}>Confírmalo con tu abogado</Chip>
        </p>
      </Card>
    </div>
  );
}

// ── 10 · Documentos ───────────────────────────────────────
function Documentos({ t }: SceneProps) {
  const docs = [
    { n: "Acto constitutivo del socio único", s: "Учредителен акт", at: 2500, notary: false },
    { n: "Consentimiento del gerente + muestra de firma", s: "Съгласие и образец от подписа", at: 8500, notary: true },
    { n: "Declaraciones para el Registro", s: "Декларации по ЗТРРЮЛНЦ", at: 14000, notary: false },
    { n: "Declaración de titular real", s: "Действителни собственици", at: 15200, notary: false },
    { n: "Consentimiento del propietario del domicilio", s: "Съгласие за адрес на управление", at: 16400, notary: false },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="modelos-documentos-bulgaria-eood.zip" title="Los cinco documentos de la constitución" />
      <div style={{ position: "absolute", left: 70, top: 130, width: 620, display: "grid", gap: 10 }}>
        {docs.map((d) => (
          <div key={d.n} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: 14, background: "#fff", boxShadow: "0 10px 26px rgba(41,29,112,.1)", ...rise(inn(t, d.at, 500), 12) }}>
            <FileGlyph ext="DOCX" color="#2b579a" size={26} />
            <span style={{ display: "grid" }}>
              <b style={{ fontSize: 15.5 }}>{d.n}</b>
              <small style={{ color: MUTED }}>{d.s}</small>
            </span>
            {d.notary && <Chip tone={BGRED} style={{ marginLeft: "auto" }}>notaría</Chip>}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 730, top: 130, width: 480, height: 470, padding: "26px 30px", borderRadius: 6, background: "#fff", boxShadow: "0 30px 70px rgba(41,29,112,.2)", fontFamily: "Georgia, serif", ...rise(inn(t, 2500, 700), 30) }}>
        <div style={{ textAlign: "center", fontSize: 11.5, letterSpacing: "0.1em", color: MUTED }}>MODELO · LO REVISA UN ABOGADO BÚLGARO</div>
        <h4 style={{ margin: "10px 0 4px", textAlign: "center", fontSize: 17 }}>Acto constitutivo de {CASE.companyBg}</h4>
        <div style={{ fontSize: 13.5, lineHeight: 1.65, marginTop: 12 }}>
          {[
            ["1. Nombre", `${CASE.companyBg} (Valdes Growth EOOD)`],
            ["2. Domicilio", "Sofía, [dirección]"],
            ["3. Objeto", "Consultoría de marketing digital y servicios relacionados"],
            ["4. Capital", "1.000 € · 100 participaciones de 10 €"],
            ["5. Socio único", "Sergio Valdés"],
            ["6. Gerente", "Sergio Valdés · representa solo"],
          ].map(([a, b], i) => (
            <div key={a} style={{ opacity: inn(t, 3500 + i * 700, 400), background: i === 5 && t > 8500 && t < 14000 ? "#fff4dc" : undefined }}>
              <b>{a}:</b> {b}
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", right: 26, bottom: 24, padding: "6px 12px", border: `2px solid ${RED}`, color: RED, fontWeight: 800, fontSize: 12, transform: "rotate(-8deg)" }}>MODELO · NO OFICIAL</div>
      </div>
      <div style={{ position: "absolute", left: 70, top: 560, width: 620, fontSize: 14.5, color: "#45434f", ...rise(inn(t, 9500, 500), 10) }}>
        Firma la muestra en una <b>notaría búlgara</b>: fuera de Bulgaria necesitarías apostilla y traducción jurada.
      </div>
      {t > 22000 && <Turn t={t} at={22000} min={5} />}
    </div>
  );
}

// ── 11 · Capital ──────────────────────────────────────────
function Capital({ t }: SceneProps) {
  const cap = Math.round(track(t, [[9500, 1], [11500, CASE.capital]]));
  return (
    <div className="axr-vs axr-vs--dark">
      <Heading t={t} kicker="Ley de Comercio · art. 117" title="Capital: mínimo 1 € desde el euro" dark />
      <div style={{ position: "absolute", left: 90, top: 170, display: "flex", alignItems: "center", gap: 30, ...pop(inn(t, 500, 600)) }}>
        <svg width="200" height="200" viewBox="0 0 200 200" aria-hidden>
          <circle cx="100" cy="100" r="90" fill="#f5c542" />
          <circle cx="100" cy="100" r="74" fill="none" stroke="#c9971a" strokeWidth="3" />
          <text x="100" y="122" textAnchor="middle" fontSize="70" fontWeight="900" fill="#7a5a0a">€</text>
        </svg>
        <div style={{ color: "#fff" }}>
          <small style={{ color: "#ffcf7a", fontWeight: 800, letterSpacing: "0.08em" }}>DESDE EL 1 ENE. 2026</small>
          <div style={{ fontSize: 64, fontWeight: 900 }}>{eur(t < 9500 ? 1 : cap)}</div>
          <div style={{ fontSize: 17, color: "#d4cffa" }}>{t < 9500 ? "Mínimo legal de una EOOD" : "Lo que pone Sergio"}</div>
        </div>
      </div>
      <Card x={680} y={150} w={530} style={rise(inn(t, 4500, 600), 20)}>
        <Kicker>Por qué 1.000 € y no 1 €</Kicker>
        <ul style={{ margin: "8px 0 0", paddingLeft: 18, fontSize: 16, lineHeight: 1.6 }}>
          <li>Margen para los primeros gastos</li>
          <li>Mejor imagen ante banco y clientes</li>
          <li>No es un gasto: es dinero de la sociedad</li>
        </ul>
      </Card>
      <Card x={680} y={390} w={530} style={{ background: "#fff4dc", ...rise(inn(t, 14500, 600), 20) }}>
        <Kicker color="#8a5300">Pregunta antes de inscribir</Kicker>
        <p style={{ margin: "6px 0 0", fontSize: 15.5 }}>Cómo acreditas el desembolso (cuenta de capital o declaración) y en qué momento. Te lo dicen el banco y el abogado.</p>
      </Card>
    </div>
  );
}

// ── 12 · Registro ─────────────────────────────────────────
function Registro({ t }: SceneProps) {
  const sec = t > 20500 ? 3 : t > 15500 ? 2 : t > 11000 ? 1 : 0;
  const secs = ["Datos de la sociedad", "Documentos adjuntos", "Firma KEP y tasa", "ЕИК"];
  const sent = t > 18500;
  const done = t > 20500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={620} url="portal.registryagency.bg · Заявление А4 · ЕООД" style={rise(inn(t, 0, 600), 30)}>
        <Site brand="Портал на Агенцията по вписванията" color={ACC} nav="Firmado con KEP · Sergio Valdés">
          <div style={{ display: "flex", height: "100%" }}>
            <aside style={{ width: 230, padding: 18, background: "#f3f8f6", display: "grid", alignContent: "start", gap: 8 }}>
              {secs.map((s, i) => (
                <span key={s} style={{ padding: "10px 12px", borderRadius: 10, fontWeight: 700, fontSize: 13.5, background: i === sec ? ACC : "transparent", color: i === sec ? "#fff" : i < sec ? ACC : MUTED }}>
                  {i < sec ? "✓ " : ""}
                  {s}
                </span>
              ))}
            </aside>
            <div style={{ flex: 1, padding: "20px 26px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, alignContent: "start" }}>
              <Field label="Forma jurídica" value="ЕООД · sociedad unipersonal" t={t} at={5000} />
              <Field label="Nombre" value={CASE.companyBg} t={t} at={6000} cps={20} />
              <Field label="Domicilio social y de gestión" value="Sofía, [dirección]" t={t} at={7200} />
              <Field label="Capital" value="1.000 €" t={t} at={8200} />
              <Field label="Socio único" value="Sergio Valdés" t={t} at={8800} />
              <Field label="Gerente · representación" value="Sergio Valdés · solo" t={t} at={9600} />
              <div style={{ gridColumn: "1 / -1", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, opacity: sec >= 1 ? 1 : 0.3 }}>
                {["Учредителен акт.pdf", "Съгласие + образец.pdf", "Декларации.pdf", "Действителни собственици.pdf", "Съгласие адрес.pdf"].map((f, i) => (
                  <span key={f} style={{ padding: "8px 10px", borderRadius: 8, background: "#f3f8f6", fontSize: 12.5, fontWeight: 700, opacity: inn(t, 11200 + i * 500, 300) }}>
                    {f}
                  </span>
                ))}
              </div>
              <div style={{ gridColumn: "1 / -1", display: "flex", alignItems: "center", gap: 16, opacity: sec >= 2 ? 1 : 0.3 }}>
                <b style={{ fontSize: 17 }}>Tasa electrónica: 55 BGN (≈ 28 €)</b>
                <small style={{ color: MUTED }}>en papel: 110 BGN</small>
                <Btn color={sent ? GREEN : ACC}>{sent ? "✓ Enviada" : "Firmar con KEP y pagar"}</Btn>
              </div>
              {done && (
                <div style={{ gridColumn: "1 / -1", padding: "14px 16px", borderRadius: 12, background: "#e7f6ee", ...pop(inn(t, 20500, 500)) }}>
                  <b style={{ fontSize: 18, color: "#137333" }}>Inscrita · ЕИК 2XXXXXXXX (ficticio)</b>
                  <div style={{ fontSize: 13.5, color: MUTED }}>El ЕИК es el número de la sociedad para el Registro, la NAP y el banco.</div>
                </div>
              )}
            </div>
          </div>
        </Site>
      </AppWindow>
      <Cursor t={t} path={[[4000, [700, 660]], [11000, [500, 420]], [17500, [880, 470]], [18300, [880, 470]], [21000, [700, 560]]]} clicks={[18300]} />
      {t > 23500 && <Turn t={t} at={23500} min={4} />}
    </div>
  );
}

// ── 13 · Domicilio y contable ─────────────────────────────
function ContableDomicilio({ t }: SceneProps) {
  const tasks = ["Contabilidad mensual", "IVA y VIES (día 14)", "Cotizaciones (día 25)", "Nómina del gerente", "Sociedades (31 mar.)", "Cuentas anuales (30 jun.)"];
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="Domicilio y contable" title="Dos cosas que no se improvisan" />
      <Card x={70} y={130} w={500} style={rise(inn(t, 2500, 600), 20)}>
        <Kicker color={ACC}>Domicilio social</Kicker>
        <p style={{ margin: "6px 0 0", fontSize: 16, lineHeight: 1.45 }}>
          Puede ser tu piso de Sofía, con el <b>consentimiento escrito del propietario</b> (modelo en la carpeta). Si alquilas, pídelo antes de la notaría.
        </p>
      </Card>
      <Card x={620} y={130} w={590} style={rise(inn(t, 8500, 600), 20)}>
        <Kicker>Lo que hace tu contable</Kicker>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 10 }}>
          {tasks.map((x, i) => (
            <span key={x} style={{ padding: "10px 12px", borderRadius: 10, background: "#f3f8f6", fontWeight: 700, fontSize: 14.5, ...pop(inn(t, 9000 + i * 400, 300)) }}>
              ✓ {x}
            </span>
          ))}
        </div>
      </Card>
      <Card x={70} y={360} w={1140} style={rise(inn(t, 14000, 600), 16)}>
        <Kicker color="#8a5300">Precio: presupuesto cerrado, no tarifa</Kicker>
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 8 }}>
          <p style={{ margin: 0, fontSize: 15.5, flex: 1, lineHeight: 1.45 }}>No hay un paquete estándar publicado que encaje con una EOOD de servicios. Pide dos presupuestos por escrito y pásalos por el prompt del contable: qué incluye, límite de documentos y extras.</p>
          <div style={{ padding: "14px 18px", borderRadius: 14, background: "#fff4dc", textAlign: "center", opacity: inn(t, 19500, 400) }}>
            <small style={{ color: MUTED }}>En la hoja (ilustrativo)</small>
            <b style={{ display: "block", fontSize: 28 }}>120 €/mes</b>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ── 14 · Banca ────────────────────────────────────────────
function Banca({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="La cuenta" title="Banco búlgaro en oficina y Wise para el resto" />
      <Card x={70} y={130} w={540} style={rise(inn(t, 2500, 600), 20)}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <BankGlyph color="#c8102e" />
          <b style={{ fontSize: 19 }}>UniCredit Bulbank</b>
        </div>
        <ul style={{ margin: "12px 0 0", paddingLeft: 18, fontSize: 15.5, lineHeight: 1.6 }}>
          <li>Tarifa publicada, actualizada el 1 ene. 2026</li>
          <li style={{ fontWeight: 800 }}>Apertura remota sólo si el representante es ciudadano búlgaro</li>
          <li>Si no: en oficina, con cita</li>
        </ul>
      </Card>
      <Card x={670} y={130} w={540} style={{ outline: `3px solid #2f7d32`, ...rise(inn(t, 15500, 600), 20) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <BankGlyph />
          <b style={{ fontSize: 19 }}>Wise Business</b>
          <Chip tone="#2f7d32" style={{ marginLeft: "auto" }}>Complemento</Chip>
        </div>
        <ul style={{ margin: "12px 0 0", paddingLeft: 18, fontSize: 15.5, lineHeight: 1.6 }}>
          <li>60 € una vez, sin cuota mensual</li>
          <li>IBAN en euros y datos en otras divisas</li>
          <li>Alta en remoto</li>
        </ul>
      </Card>
      <Card x={70} y={390} w={1140} style={rise(inn(t, 10000, 600), 16)}>
        <Kicker>Lleva a la oficina</Kicker>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginTop: 10 }}>
          {["Pasaporte o DNI", "Extracto del Registro con el ЕИК", "Descripción del negocio y clientes", "Certificado de residencia UE"].map((x, i) => (
            <span key={x} style={{ padding: "12px", borderRadius: 10, background: "#f4f3fb", fontWeight: 700, fontSize: 14.5, ...rise(inn(t, 10500 + i * 400, 300), 8) }}>
              {x}
            </span>
          ))}
        </div>
      </Card>
      <small style={{ position: "absolute", left: 70, top: 600, color: MUTED, fontSize: 12.5 }}>Fuentes: unicreditbulbank.bg · wise.com/es/pricing/business · 4 dic. 2026</small>
    </div>
  );
}

// ── 15 · IVA ──────────────────────────────────────────────
function Iva({ t }: SceneProps) {
  const turnover = Math.round(track(t, [[1000, 0], [6000, 51130]]));
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="IVA (ДДС) · nra.bg" title="Umbral de 51.130 € y tus servicios B2B a la UE" />
      <Card x={70} y={130} w={420} style={pop(inn(t, 600, 500))}>
        <Kicker>Alta obligatoria</Kicker>
        <div style={{ height: 14, borderRadius: 7, background: "#eceaf5", marginTop: 12, overflow: "hidden" }}>
          <div style={{ width: `${(turnover / 51130) * 100}%`, height: "100%", background: turnover >= 51130 ? BGRED : ACC }} />
        </div>
        <b style={{ display: "block", fontSize: 26, marginTop: 8 }}>{eur(turnover)} / 51.130 €</b>
        <small style={{ color: MUTED, fontSize: 13.5 }}>Año natural. Solicitud en 7 días desde que lo superas.</small>
      </Card>
      <Card x={70} y={340} w={420} style={{ borderTop: `6px solid ${BGRED}`, ...pop(inn(t, 13500, 500)) }}>
        <Kicker color={BGRED}>Servicios B2B a la UE</Kicker>
        <p style={{ margin: "6px 0 0", fontSize: 15.5, lineHeight: 1.45 }}>Registro <b>antes de la primera factura</b>, sin esperar al umbral (Ley del IVA búlgara, art. 97a). Confírmalo con tu contable.</p>
      </Card>
      <div style={{ position: "absolute", left: 530, top: 130, width: 680, height: 450, padding: "26px 30px", borderRadius: 6, background: "#fff", boxShadow: "0 30px 70px rgba(41,29,112,.18)", ...rise(inn(t, 7000, 600), 30) }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <b style={{ fontSize: 18 }}>{CASE.companyBg}</b>
            <div style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.5 }}>
              ЕИК [número] · IVA BG[número]
              <br />
              Sofía · Bulgaria
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <b style={{ fontSize: 22, color: ACC }}>ФАКТУРА / FACTURA 0000000012</b>
            <div style={{ fontSize: 12.5, color: MUTED }}>Cliente: Ribera Digital SL (ficticio) · ES[NIF-IVA]</div>
          </div>
        </div>
        <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr 120px", fontSize: 14.5, borderTop: "1px solid #eee" }}>
          <span style={{ padding: "10px 0" }}>Consultoría de marketing digital · abril</span>
          <b style={{ padding: "10px 0", textAlign: "right" }}>7.000,00 €</b>
          <span style={{ padding: "10px 0", borderTop: "1px solid #eee" }}>IVA</span>
          <b style={{ padding: "10px 0", textAlign: "right", borderTop: "1px solid #eee" }}>0,00 €</b>
          <span style={{ padding: "10px 0", borderTop: "2px solid #222", fontWeight: 800 }}>Total</span>
          <b style={{ padding: "10px 0", textAlign: "right", borderTop: "2px solid #222" }}>7.000,00 €</b>
        </div>
        <div style={{ marginTop: 16, padding: "12px 14px", borderRadius: 10, background: t > 7500 ? "#fff4dc" : "#f6f6fa", fontSize: 14, fontWeight: 700 }}>Inversión del sujeto pasivo · art. 196 de la Directiva 2006/112/CE</div>
        <div style={{ marginTop: 14, display: "flex", gap: 10, opacity: inn(t, 19000, 400) }}>
          <Chip tone={GREEN}>✓ VIES: número válido</Chip>
          <Chip tone={VIOLET}>IVA + VIES antes del día 14</Chip>
        </div>
      </div>
      <Example />
    </div>
  );
}

// ── 16 · Impuestos ────────────────────────────────────────
function Impuesto({ t }: SceneProps) {
  const steps = [
    { at: 2500, k: "Beneficio de la EOOD", v: REPARTO.profit, c: INK },
    { at: 4500, k: "− Sociedades 10 %", v: -REPARTO.cit, c: ACC },
    { at: 9000, k: "Dividendo", v: REPARTO.div, c: INK },
    { at: 10500, k: "− Retención 5 %", v: -REPARTO.wht, c: BGRED },
    { at: 14500, k: "Neto para Sergio", v: REPARTO.net, c: GREEN },
  ];
  const max = REPARTO.profit;
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="Dos capas · nra.bg" title="10 % en la sociedad, 5 % en el dividendo" />
      <div style={{ position: "absolute", left: 70, top: 140, width: 700, display: "grid", gap: 12 }}>
        {steps.map((s) => {
          const p = inn(t, s.at, 700);
          return (
            <div key={s.k} style={{ display: "grid", gridTemplateColumns: "220px 1fr 130px", alignItems: "center", gap: 12, opacity: p }}>
              <b style={{ fontSize: 16, color: s.c }}>{s.k}</b>
              <div style={{ height: 30, borderRadius: 8, background: "#eceaf5", overflow: "hidden" }}>
                <div style={{ width: `${(Math.abs(s.v) / max) * 100 * p}%`, height: "100%", background: s.c, opacity: 0.85 }} />
              </div>
              <b style={{ fontSize: 18, textAlign: "right", color: s.c }}>{eur(s.v)}</b>
            </div>
          );
        })}
      </div>
      <Card x={820} y={140} w={390} style={pop(inn(t, 14500, 600))}>
        <Kicker>Carga total sobre el beneficio repartido</Kicker>
        <div style={{ fontSize: 64, fontWeight: 900, color: ACC }}>{(REPARTO.eff * 100).toFixed(1).replace(".", ",")} %</div>
        <small style={{ color: MUTED, fontSize: 14 }}>10 % + 5 % × 90 % = 14,5 %</small>
      </Card>
      <Card x={70} y={470} w={1140} style={{ background: "#fff4dc", ...rise(inn(t, 20000, 600), 16) }}>
        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.45 }}>
          <b>Dos calendarios:</b> sociedades, declaración anual hasta el 31 de marzo. Retención del dividendo, hasta el final del mes siguiente al trimestre en que se acuerda el reparto. Fórmula en la hoja: <code>=(B4-B5)*(1-0.10)*(1-0.05)</code>
        </p>
      </Card>
      {t > 22500 && <Turn t={t} at={22500} min={5} />}
    </div>
  );
}

// ── 17 · Cotización ───────────────────────────────────────
function Cotizacion({ t }: SceneProps) {
  const base = track(t, [[7000, BASE.min], [11000, BASE.max], [13000, BASE.max]]);
  const over = t > 13000;
  const x = (v: number) => 80 + (v / 3200) * 1000;
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="Seguridad Social · Ley de presupuestos 2026" title="Cotizas sobre una base con tope" />
      <svg width="1280" height="300" viewBox="0 0 1280 300" style={{ position: "absolute", left: 0, top: 150 }} aria-hidden>
        <line x1="80" y1="150" x2="1180" y2="150" stroke="#cfcde0" strokeWidth="4" strokeLinecap="round" />
        <rect x={x(BASE.min)} y="132" width={x(BASE.max) - x(BASE.min)} height="36" rx="10" fill={ACC} opacity={inn(t, 2500, 600) * 0.25} />
        {[BASE.min, BASE.max].map((v, i) => (
          <g key={v} opacity={inn(t, 7000 + i * 600, 400)}>
            <line x1={x(v)} y1="100" x2={x(v)} y2="200" stroke={i ? BGRED : ACC} strokeWidth="4" />
            <text x={x(v)} y="86" textAnchor="middle" fontSize="20" fontWeight="900" fill={i ? BGRED : ACC}>
              {i ? "máx. 2.300 €" : "mín. 620,20 €"}
            </text>
          </g>
        ))}
        <circle cx={x(base)} cy="150" r="16" fill={INK} opacity={inn(t, 7000, 400)} />
        {over && (
          <g opacity={inn(t, 13000, 500)}>
            <rect x={x(BASE.max) + 20} y="128" width={x(3200) - x(BASE.max) - 20} height="44" rx="10" fill="#f4f3fb" />
            <text x={(x(BASE.max) + x(3200)) / 2 + 10} y="156" textAnchor="middle" fontSize="16" fontWeight="800" fill={MUTED}>
              Por encima: no cotizas más
            </text>
          </g>
        )}
      </svg>
      <div style={{ position: "absolute", left: 80, top: 380, width: 540, fontSize: 15, color: MUTED, ...rise(inn(t, 7500, 500), 10) }}>
        Base mensual desde el 1 ago. 2026 (antes: 550,66 € y 2.111,64 €). Fuente: Ley de presupuestos de la Seguridad Social, DV n.º 68/2026 · nra.bg.
      </div>
      <Card x={660} y={380} w={550} style={rise(inn(t, 13000, 600), 16)}>
        <Kicker color={BGRED}>El atractivo y su precio</Kicker>
        <p style={{ margin: "6px 0 0", fontSize: 15.5, lineHeight: 1.45 }}>Una base con tope abarata la cotización de sueldos altos. Pero tu pensión búlgara saldrá de esa base.</p>
      </Card>
      <Card x={80} y={500} w={540} style={{ background: "#fff4dc", ...rise(inn(t, 19500, 600), 16) }}>
        <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.45 }}>
          <b>El porcentaje</b> lo fija la ley y cambia: pide a tu contable el cálculo con tu base. En la hoja es una celda amarilla.
        </p>
      </Card>
    </div>
  );
}

// ── 18 · Nómina o dividendo ───────────────────────────────
function NominaDividendo({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <Heading t={t} kicker="Pagarte" title="Nómina de gerente o dividendo" dark />
      <Card x={70} y={150} w={540} style={rise(inn(t, 2500, 600), 20)}>
        <Kicker color={VIOLET}>Nómina del gerente</Kicker>
        <ul style={{ margin: "10px 0 0", paddingLeft: 18, fontSize: 16, lineHeight: 1.6 }}>
          <li>Cotiza sobre la base (con tope)</li>
          <li>Impuesto personal del 10 %</li>
          <li>Es gasto: baja el beneficio de la EOOD</li>
          <li>Genera pensión y prestaciones</li>
        </ul>
      </Card>
      <Card x={670} y={150} w={540} style={rise(inn(t, 8500, 600), 20)}>
        <Kicker color={ACC}>Dividendo</Kicker>
        <ul style={{ margin: "10px 0 0", paddingLeft: 18, fontSize: 16, lineHeight: 1.6 }}>
          <li>10 % en la sociedad + 5 % de retención</li>
          <li>Sin cotización</li>
          <li>Con acta del socio único y beneficios</li>
          <li>No genera pensión</li>
        </ul>
      </Card>
      <div style={{ position: "absolute", left: 70, top: 430, width: 1140, padding: "18px 22px", borderRadius: 16, background: "#fff4dc", color: INK, fontSize: 17, lineHeight: 1.45, ...rise(inn(t, 14000, 600), 16) }}>
        <b>Sergio:</b> nómina con una base razonable cada mes y un dividendo al año. Cotizar por el mínimo ahorra hoy y cuesta pensión mañana: la hoja compara tres bases.
      </div>
    </div>
  );
}

// ── 19 · Calendario ───────────────────────────────────────
function Calendario({ t }: SceneProps) {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const mark: Record<number, { c: string; k: string; at: number }> = {
    14: { c: ACC, k: "IVA + VIES", at: 2000 },
    25: { c: VIOLET, k: "Cotizaciones", at: 3500 },
  };
  const year = [
    { at: 7000, k: "Fin del mes tras cada trimestre", v: "Retención de dividendos repartidos", c: BGRED },
    { at: 12500, k: "31 de marzo", v: "Impuesto de sociedades anual", c: ACC },
    { at: 13800, k: "30 de abril", v: "Tu declaración personal", c: VIOLET },
    { at: 15100, k: "30 de junio", v: "Cuentas anuales al Registro Mercantil", c: AMBER },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="Obligaciones · confírmalas con tu contable" title="El calendario de la EOOD" />
      <Card x={70} y={130} w={600} style={pop(inn(t, 500, 500))}>
        <Kicker>Cada mes</Kicker>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6, marginTop: 10 }}>
          {days.map((d) => {
            const m = mark[d];
            const on = m && t > m.at;
            return (
              <div key={d} style={{ height: 50, borderRadius: 8, background: on ? m.c : "#f4f3fb", color: on ? "#fff" : INK, padding: 6, fontSize: 13, fontWeight: 700, position: "relative" }}>
                {d}
                {on && <small style={{ position: "absolute", left: 6, bottom: 4, fontSize: 9.5, fontWeight: 800 }}>{m.k}</small>}
              </div>
            );
          })}
        </div>
      </Card>
      <div style={{ position: "absolute", left: 710, top: 130, width: 500, display: "grid", gap: 10 }}>
        {year.map((x) => (
          <div key={x.k} style={{ padding: "14px 18px", borderRadius: 14, background: "#fff", borderLeft: `7px solid ${x.c}`, boxShadow: "0 12px 30px rgba(41,29,112,.1)", ...rise(inn(t, x.at, 500), 14) }}>
            <b style={{ fontSize: 16.5 }}>{x.k}</b>
            <p style={{ margin: "2px 0 0", fontSize: 14.5, color: "#45434f" }}>{x.v}</p>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 70, top: 560, width: 600, display: "flex", alignItems: "center", gap: 12, ...rise(inn(t, 19000, 500), 10) }}>
        <FileGlyph ext="ICS" color="#c0392b" size={30} />
        <span style={{ fontSize: 15 }}>
          <b>calendario-obligaciones-bulgaria.ics</b> → Importar → compartir con tu contable
        </span>
      </div>
      {t > 20500 && <Turn t={t} at={20500} min={3} />}
    </div>
  );
}

// ── 20 · Trucos ───────────────────────────────────────────
function Trucos({ t }: SceneProps) {
  const tips = [
    { at: 2500, k: "Firma cualificada primero", v: "Sin KEP, todo va en papel y a doble tasa." },
    { at: 8500, k: "Notaría búlgara", v: "Fuera: apostilla y traducción jurada. Dentro: una cita." },
    { at: 14500, k: "Certificado de residencia fiscal", v: "Pídelo en la NAP y dáselo a tus clientes españoles." },
    { at: 20000, k: "Facturas correctas desde el día 1", v: "ЕИК, número de IVA y la mención de inversión del sujeto pasivo." },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="Triquiñuelas legales" title="Lo que hace quien lo ha montado muchas veces" />
      {tips.map((x, i) => (
        <div key={x.k} style={{ position: "absolute", left: 70 + (i % 2) * 580, top: 140 + Math.floor(i / 2) * 230, width: 560, height: 200, padding: "22px 26px", borderRadius: 20, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.14)", ...pop(inn(t, x.at, 600)) }}>
          <span style={{ fontSize: 40, fontWeight: 900, color: ACC }}>0{i + 1}</span>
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
    { at: 2500, e: "Abrir la EOOD sin mudarte", f: "Sociedad residente en España: no lo hagas" },
    { at: 7500, e: "Olvidar el año de salida", f: "Asesor español y pruebas de residencia" },
    { at: 11500, e: "Facturar a la UE sin alta de IVA", f: "Registro antes de la primera factura" },
    { at: 14500, e: "Cotizar por el mínimo sin pensar", f: "Compara tres bases en la hoja" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="Optimización" title="Cuatro errores que cuestan caro" />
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

// ── 22 · Asesores ─────────────────────────────────────────
function Asesor({ t }: SceneProps) {
  const blocks = ["Residencia año de salida", "Convenio España–Bulgaria", "Sede de dirección", "Establecimiento permanente", "Nómina o dividendo", "Cotización", "IVA intracomunitario", "Si vuelves a España"];
  return (
    <div className="axr-vs axr-vs--soft">
      <Heading t={t} kicker="prompts-revision-bulgaria-eood.md" title="15 preguntas para tus dos asesores" />
      <div style={{ position: "absolute", left: 70, top: 140, width: 560, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {blocks.map((b, i) => (
          <span key={b} style={{ padding: "14px 16px", borderRadius: 12, background: "#fff", boxShadow: "0 10px 24px rgba(41,29,112,.1)", fontWeight: 700, fontSize: 15, ...pop(inn(t, 4000 + i * 350, 400)) }}>
            {i + 1}. {b}
          </span>
        ))}
      </div>
      <Card x={670} y={140} w={540} style={{ borderTop: `6px solid ${BGRED}`, ...rise(inn(t, 10500, 600), 20) }}>
        <Kicker color={BGRED}>La primera</Kicker>
        <p style={{ margin: "8px 0 0", fontSize: 22, fontWeight: 800, lineHeight: 1.3 }}>«¿Soy residente fiscal en Bulgaria este año, y cómo lo demuestro?»</p>
      </Card>
      <Card x={670} y={380} w={540} style={rise(inn(t, 15500, 600), 20)}>
        <Kicker>Cómo</Kicker>
        <p style={{ margin: "6px 0 0", fontSize: 16, lineHeight: 1.45 }}>Un asesor en España y tu contable o asesor en Bulgaria. Con 48 h y respuesta <b>por escrito</b>.</p>
      </Card>
      {t > 18500 && <Turn t={t} at={18500} min={4} />}
    </div>
  );
}

// ── 23 · Checklist ────────────────────────────────────────
function Checklist({ t }: SceneProps) {
  const items = ["Semáforo", "Residencia", "Nombre", "Documentos", "Registro", "Contable", "Banco", "IVA", "Costes", "Asesores"];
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
        <Kicker>Sergio · costes (cifras ilustrativas)</Kicker>
        {COSTES.map((c) => (
          <div key={c.k} style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: 14, padding: "5px 0", borderBottom: "1px solid #f0eef7" }}>
            <span>{c.k}</span>
            <b style={{ whiteSpace: "nowrap" }}>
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
        <small style={{ color: MUTED }}>Más la cotización del gerente y los impuestos.</small>
      </Card>
      <div style={{ position: "absolute", left: 680, top: 520, width: 530, color: "#ffcf7a", fontSize: 18, fontWeight: 800, ...rise(inn(t, 16500, 500), 12) }}>
        Unas 7 semanas de la firma electrónica a la primera factura.
      </div>
    </div>
  );
}

// ── 24 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { n: "01", k: "Resultado", v: "Tu EOOD inscrita con contable, cuenta e IVA" },
    { n: "02", k: "Archivos", v: "Hoja, guía, modelos, calendario y prompts" },
    { n: "03", k: "Checklist", v: "Diez comprobaciones y la regla de residencia" },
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
          <b>España: visado de teletrabajo e impatriados →</b>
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
  "cuando-sirve": CuandoSirve,
  comparativa: Comparativa,
  cuentas: Cuentas,
  descargables: Descargables,
  perfil: Perfil,
  residencia: Residencia,
  nombre: Nombre,
  documentos: Documentos,
  capital: Capital,
  registro: Registro,
  "contable-domicilio": ContableDomicilio,
  banca: Banca,
  iva: Iva,
  impuesto: Impuesto,
  cotizacion: Cotizacion,
  "nomina-dividendo": NominaDividendo,
  calendario: Calendario,
  trucos: Trucos,
  errores: Errores,
  asesor: Asesor,
  checklist: Checklist,
  cierre: Cierre,
};
