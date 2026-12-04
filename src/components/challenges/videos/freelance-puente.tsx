"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { CATALOG, OVERVIEW_FIRST, PROJECT_INSTRUCTIONS, PROPOSAL_EXAMPLE, TITLE, UPWORK_QUERY } from "@/lib/challenges/videos/freelance-puente";

// ══════════════════════════════════════════════════════════
//  Challenge 31 · Freelance puente: tu primer cliente internacional
//  Versión PRO · 23 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/freelance-puente.ts: los instantes de aquí van
//  atados a esos subtítulos.
//
//  Caso INVENTADO: Noa Prats, analista de datos ficticia, y clientes
//  ficticios (Brightloop Home, Orchard & Oak…). Los mismos datos que la hoja
//  del kit (scripts/challenges/freelance-puente/build.py). Las pantallas de
//  Upwork, Contra, Malt y Claude son recreaciones con nuestro trazo.
// ══════════════════════════════════════════════════════════

const UP = "#14a800";
const UP_DARK = "#001e00";
const UP_BG = "#f9f9f9";
const CONTRA = "#111111";
const MALT = "#fc5757";
const CL = "#d97757";
const CL_BG = "#faf9f5";
const XL = "#107c41";
const WISE = "#9fe870";
const INPUT_BG = "#fff4dc";

const NOA = { ini: "NP", col: "#2f6f8f" };

type Job = { co: string; pais: string; t: string; tipo: string; ver: boolean; gasto: number; hire: number; props: string; menos10: boolean; visto: boolean; con: number; fit: number };
// Mismo orden y datos que la pestaña Ofertas del kit (inventados).
const JOBS: Job[] = [
  { co: "Brightloop Home", pais: "EE. UU.", t: "Shopify + Meta Ads dashboard in Looker Studio", tipo: "Fijo · 600 $", ver: true, gasto: 12000, hire: 64, props: "5 to 10", menos10: true, visto: true, con: 12, fit: 4 },
  { co: "Kettle & Pine", pais: "Reino Unido", t: "Weekly ecommerce report automation (GA4)", tipo: "Hora · 35–55 $", ver: true, gasto: 3400, hire: 50, props: "10 to 15", menos10: false, visto: true, con: 10, fit: 4 },
  { co: "Northfield Pets", pais: "EE. UU.", t: "Looker Studio expert needed ASAP - long term", tipo: "Hora · 30–45 $", ver: true, gasto: 48000, hire: 81, props: "20 to 50", menos10: false, visto: false, con: 16, fit: 3 },
  { co: "Saltmarsh Studio", pais: "Australia", t: "Fix broken Data Studio report", tipo: "Fijo · 150 $", ver: false, gasto: 0, hire: 0, props: "Less than 5", menos10: true, visto: true, con: 6, fit: 3 },
  { co: "Orchard & Oak", pais: "Canadá", t: "Shopify sales + COGS dashboard", tipo: "Fijo · 900 $", ver: true, gasto: 7900, hire: 72, props: "Less than 5", menos10: true, visto: true, con: 14, fit: 5 },
  { co: "Juniper Supply", pais: "EE. UU.", t: "Data analyst (full time)", tipo: "Hora · 25–35 $", ver: true, gasto: 120000, hire: 90, props: "50+", menos10: false, visto: false, con: 16, fit: 1 },
];
// Las propuestas enviadas en la semana del ejemplo (pestaña Connects).
const SENT = [
  { co: "Brightloop Home", con: 12 },
  { co: "Orchard & Oak", con: 14 },
  { co: "Kettle & Pine", con: 10 },
  { co: "Harbor Outfitters", con: 14 },
  { co: "Pebble Kids", con: 12 },
];
const jobScore = (j: Job) => (j.ver ? 20 : 0) + (j.hire >= 50 ? 15 : 0) + (j.gasto >= 1000 ? 15 : 0) + (j.menos10 ? 15 : 0) + (j.visto ? 10 : 0) + j.fit * 5;
const verdict = (s: number) => (s >= 70 ? "Enviar" : s >= 50 ? "Si sobran Connects" : "Pasar");

const TITLES = [
  TITLE,
  "Shopify Analytics Dashboards in Looker Studio | Sales, Margin, ROAS",
  "Ecommerce Reporting Specialist | Looker Studio, GA4, Shopify",
  "I Build Looker Studio Dashboards for Shopify Brands in 5 Days",
  "Data Analyst | Excel, SQL, Python, Power BI, Tableau, Looker",
];

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

// ── Upwork ───────────────────────────────────────────────
function UpTop({ tab = "Find Work", narrow }: { tab?: string; narrow?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: narrow ? 16 : 22, height: 48, boxSizing: "border-box", padding: "0 22px", background: "#fff", borderBottom: "1px solid #e4ebe4", color: UP_DARK, fontSize: 13.5, whiteSpace: "nowrap" }}>
      <Glyph k="upwork" size={26} />
      {(narrow ? ["Find Work", "Messages"] : ["Find Work", "Deliver Work", "Manage Finances", "Messages"]).map((x) => (
        <span key={x} style={{ fontWeight: x === tab ? 700 : 500, color: x === tab ? UP : UP_DARK }}>
          {x} ▾
        </span>
      ))}
      <span style={{ marginLeft: "auto", padding: "6px 14px", borderRadius: 999, border: "1px solid #d5e0d5", color: "#5e6d55", fontSize: 12.5 }}>⌕ Search</span>
      <Avatar p={NOA} size={28} />
    </div>
  );
}

function UpShell({ children, tab, narrow }: { children: ReactNode; tab?: string; narrow?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: UP_BG, color: UP_DARK, fontSize: 13, overflow: "hidden" }}>
      <UpTop tab={tab} narrow={narrow} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 48, bottom: 0, overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function UpBtn({ children, ghost, style }: { children: ReactNode; ghost?: boolean; style?: CSSProperties }) {
  return <span style={{ display: "inline-block", padding: "8px 18px", borderRadius: 999, background: ghost ? "#fff" : UP, color: ghost ? UP : "#fff", border: `2px solid ${UP}`, fontWeight: 700, fontSize: 13, ...style }}>{children}</span>;
}

function Check({ on, label }: { on: boolean; label: string }) {
  return (
    <span style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 0", fontSize: 12.5 }}>
      <i style={{ width: 16, height: 16, borderRadius: 4, border: `2px solid ${on ? UP : "#9aa79a"}`, background: on ? UP : "#fff", color: "#fff", display: "grid", placeItems: "center", fontSize: 11, fontStyle: "normal", fontWeight: 900 }}>{on ? "✓" : ""}</i>
      {label}
    </span>
  );
}

// ── Claude con un proyecto ───────────────────────────────
function ClaudeShell({ children, input, side }: { children: ReactNode; input: ReactNode; side?: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: CL_BG, color: "#1f1e1d", fontSize: 13.5 }}>
      <aside style={{ width: 210, background: "#f3f1ea", padding: 14, display: "grid", alignContent: "start", gap: 8, fontSize: 12.5, borderRight: "1px solid #e8e4da" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700 }}>
          <Glyph k="claude" size={22} /> Claude
        </span>
        <span style={{ padding: "6px 8px", color: "#555" }}>＋ Nuevo chat</span>
        <small style={{ color: "#8a8578", marginTop: 6 }}>Proyectos</small>
        <span style={{ padding: "7px 8px", borderRadius: 8, background: "#e8e4da", fontWeight: 700 }}>▣ Freelance puente</span>
        <small style={{ color: "#8a8578", marginTop: 6 }}>Recientes</small>
        {[70, 58, 64].map((w, i) => (
          <i key={i} style={{ display: "block", height: 8, width: `${w}%`, borderRadius: 4, background: "#e2ded3", margin: "4px 8px" }} />
        ))}
      </aside>
      <div style={{ flex: 1, display: "flex", minWidth: 0 }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          <div style={{ padding: "12px 24px", fontWeight: 700, fontSize: 14 }}>Freelance puente</div>
          <div style={{ flex: 1, overflow: "hidden", padding: "0 30px", display: "grid", alignContent: "start", gap: 10 }}>{children}</div>
          <div style={{ margin: "0 30px 16px", padding: "12px 16px", borderRadius: 16, border: "1px solid #ddd8cc", background: "#fff", minHeight: 44, fontSize: 12.5, color: "#555", maxHeight: 84, overflow: "hidden" }}>{input}</div>
        </div>
        {side && <div style={{ width: 280, borderLeft: "1px solid #e8e4da", padding: 14, background: "#fbfaf6", overflow: "hidden" }}>{side}</div>}
      </div>
    </div>
  );
}

// ── Hoja de cálculo ──────────────────────────────────────
const TABS = ["Instrucciones", "Nicho", "Precios", "Ofertas", "Connects", "Cobro"];

function SheetShell({ active, cell, formula, children }: { active: string; cell: string; formula: ReactNode; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={22} />
        <b>freelance-puente.xlsx</b>
        <span style={{ marginLeft: 18, display: "flex", gap: 14, opacity: 0.9, fontSize: 12 }}>
          {["Archivo", "Inicio", "Insertar", "Fórmulas", "Datos", "Ver"].map((x) => (
            <span key={x}>{x}</span>
          ))}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", borderBottom: `1px solid ${LINE}`, height: 32, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12 }}>
        <span style={{ width: 70, textAlign: "center", borderRight: `1px solid ${LINE}`, lineHeight: "32px", fontWeight: 700 }}>{cell}</span>
        <span style={{ width: 36, textAlign: "center", color: MUTED, fontStyle: "italic" }}>fx</span>
        <span style={{ flex: 1, minWidth: 0, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", paddingRight: 10 }}>{formula}</span>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
      <div style={{ display: "flex", gap: 2, padding: "0 10px", height: 30, alignItems: "stretch", background: "#f6f6f8", borderTop: `1px solid ${LINE}` }}>
        {TABS.map((x) => (
          <span key={x} style={{ padding: "0 14px", display: "flex", alignItems: "center", fontWeight: x === active ? 800 : 500, color: x === active ? XL : MUTED, background: x === active ? "#fff" : undefined, borderBottom: x === active ? `3px solid ${XL}` : undefined }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Una fila etiqueta / valor de la hoja, con el valor de entrada en amarillo. */
function KV({ r, k, v, input, on, bold }: { r: number; k: ReactNode; v: ReactNode; input?: boolean; on?: boolean; bold?: boolean }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "34px 1fr 150px", height: 34, borderBottom: `1px solid ${LINE}`, fontSize: 13.5 }}>
      <span style={{ display: "grid", placeItems: "center", color: "#9a96ad", background: "#faf9fd" }}>{r}</span>
      <span style={{ display: "flex", alignItems: "center", padding: "0 12px", fontWeight: bold ? 800 : 400, background: on ? "#fffaf0" : undefined }}>{k}</span>
      <span style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 12px", fontWeight: 800, background: input ? INPUT_BG : CALC_BG, boxShadow: on ? "inset 0 0 0 2px #e08a00" : undefined }}>{v}</span>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Freelance puente: tu primer cliente internacional" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 250, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t < 5500)}>
        <div style={{ padding: "10px 16px", background: UP_DARK, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="upwork" size={20} />
          <b>Perfil · Noa P.</b>
          <span style={{ marginLeft: "auto", fontSize: 12.5, opacity: 0.8 }}>Valencia, España</span>
        </div>
        <div style={{ padding: 18 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Avatar p={NOA} size={48} />
            <span style={{ flex: 1 }}>
              <b style={{ fontSize: 15, lineHeight: 1.3, display: "block" }}>{TITLE}</b>
              <small style={{ color: MUTED }}>{TITLE.length} caracteres</small>
            </span>
            <b style={{ fontSize: 20 }}>48 $/hr</b>
          </div>
          <p style={{ margin: "12px 0 0", fontSize: 13, lineHeight: 1.5, color: "#3d3950", whiteSpace: "pre-line" }}>{OVERVIEW_FIRST}</p>
        </div>
      </div>
      <div style={box(660, 40, 5300, t >= 5500 && t < 11000)}>
        <div style={{ padding: "10px 16px", background: UP, color: "#fff", fontWeight: 800 }}>Project Catalog · {CATALOG.title}</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, padding: 16 }}>
          {CATALOG.tiers.map((x, i) => (
            <div key={x.k} style={{ borderRadius: 12, border: `2px solid ${i === 1 ? UP : LINE}`, padding: 12, textAlign: "center", ...pop(inn(t, 6000 + i * 400, 500)) }}>
              <small style={{ color: MUTED, fontWeight: 700 }}>{x.k}</small>
              <b style={{ display: "block", fontSize: 26, margin: "4px 0" }}>{es(x.usd)} $</b>
              <small>{x.days} días · {x.rev} rev.</small>
            </div>
          ))}
        </div>
        <small style={{ display: "block", padding: "0 16px", color: MUTED }}>Lo compra el cliente directamente: sin Connects.</small>
      </div>
      <div style={box(60, 310, 10800, t >= 11000 && t < 16500)}>
        <div style={{ padding: "10px 16px", background: "#f2f7f2", borderBottom: `1px solid ${LINE}`, fontWeight: 800 }}>Proposals (47) · vista del cliente</div>
        {[0, 1, 2, 3].map((i) => {
          const ours = i === 1;
          return (
            <div key={i} style={{ display: "flex", gap: 10, padding: "9px 14px", borderBottom: `1px solid ${LINE}`, background: ours ? "#effaf0" : "#fff", opacity: ours ? 1 : 0.55, ...rise(inn(t, 11300 + i * 250, 400), 6) }}>
              <Avatar p={ours ? NOA : { ini: ["JD", "", "AK", "MR"][i], col: "#9aa79a" }} size={28} />
              <span style={{ fontSize: 12, lineHeight: 1.35, minWidth: 0 }}>
                {ours ? <b>You said your Shopify and Meta numbers never match: I&apos;ll build one Looker Studio dashboard that reconciles them…</b> : ["Dear Sir/Madam, I have read your job post carefully and I am…", "", "Hello! I am an expert data analyst with 10+ years…", "Hi, I'm passionate about data and I can do this…"][i]}
              </span>
            </div>
          );
        })}
      </div>
      <div style={box(660, 310, 16300, t >= 16500)}>
        <div style={{ padding: "10px 16px", background: XL, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="sheets" size={20} />
          <b>Hoja · Ofertas</b>
        </div>
        {JOBS.slice(0, 5).map((j, i) => {
          const s = jobScore(j);
          return (
            <div key={j.co} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 16px", borderBottom: `1px solid ${LINE}`, fontSize: 12.5, ...rise(inn(t, 16700 + i * 220, 400), 6) }}>
              <b style={{ width: 130 }}>{j.co}</b>
              <span style={{ flex: 1, color: MUTED, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{j.t}</span>
              <b style={{ width: 30, textAlign: "right" }}>{s}</b>
              <Tag tone={s >= 70 ? "ok" : s >= 50 ? "warn" : "bad"}>{verdict(s)}</Tag>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 290, top: 590, width: 700, padding: "10px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 19, textAlign: "center", ...pop(inn(t, 18500, 600)) }}>Caso inventado: Noa Prats, analista de datos en Valencia.</div>
    </div>
  );
}

// ── 03 · Comparativa de herramientas ──────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const PICKS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Primer cliente internacional",
    at: 4500,
    pickAt: 9000,
    opts: [
      { k: "upwork", name: "Upwork", plan: "Gratis · Connects 0,15 $" },
      { k: "contra", name: "Contra", plan: "0 % comisión · Pro 29 $/mes" },
      { k: "malt", name: "Malt", plan: "Gratis · 10 % → 5 %" },
    ],
    reason: "Más ofertas pequeñas de fuera y Project Catalog para vender sin Connects.",
  },
  {
    job: "Perfil, servicio y propuestas",
    at: 15000,
    pickAt: 16800,
    opts: [
      { k: "claude", name: "Claude", plan: "Gratis · Pro 17 $/mes anual" },
      { k: "chatgpt", name: "ChatGPT", plan: "Gratis · Plus 20 $/mes" },
      { k: "gemini", name: "Gemini", plan: "Gratis · AI Pro 21,99 €/mes" },
    ],
    reason: "Inglés natural y un proyecto que guarda tu servicio y tus reglas.",
  },
  {
    job: "Cobrar en dólares",
    at: 20500,
    pickAt: 22200,
    opts: [
      { k: "wise", name: "Wise", plan: "Gratis · ACH en USD sin coste" },
      { k: "payoneer", name: "Payoneer", plan: "29,95 $/año si recibes poco" },
      { k: "bank", name: "Banco local (Upwork)", plan: "0,99 $ por retirada" },
    ],
    reason: "Cambio al tipo medio con la comisión a la vista. Compáralo en la hoja.",
  },
];

function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 trabajos · 3 candidatas · <em>elegimos la mejor</em>
      </h2>
      {PICKS.map((j, ji) => (
        <div key={j.job} style={{ ...panel, left: 60 + ji * 395, top: 150, width: 370, height: 410, padding: 18, ...rise(inn(t, j.at - 300, 500), 20), opacity: t < j.at - 300 ? 0.12 : 1 }}>
          <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>TRABAJO {ji + 1}</small>
          <b style={{ display: "block", fontSize: 20, margin: "4px 0 12px" }}>{j.job}</b>
          <div style={{ display: "grid", gap: 8 }}>
            {j.opts.map((o, oi) => {
              const picked = t >= j.pickAt && oi === 0;
              const dim = t >= j.pickAt && oi > 0;
              return (
                <div key={o.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 12, border: `2px solid ${picked ? OK : LINE}`, background: picked ? "#effaf7" : "#fff", opacity: dim ? 0.55 : 1, ...rise(inn(t, j.at + oi * 400, 400), 10) }}>
                  <Glyph k={o.k} size={34} />
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ fontSize: 15 }}>{o.name}</b>
                    <br />
                    <small style={{ color: MUTED }}>{o.plan}</small>
                  </span>
                  {picked && <Tag tone="ok">✓ Elegida</Tag>}
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 14, padding: "12px 14px", borderRadius: 12, background: "#f6f5fb", fontSize: 14, lineHeight: 1.4, ...rise(inn(t, j.pickAt + 300, 500), 8) }}>
            <b>Por qué gana: </b>
            {j.reason}
          </div>
        </div>
      ))}
      <small style={{ position: "absolute", left: 60, bottom: 40, color: "rgba(255,255,255,.6)", fontSize: 13 }}>Precios comprobados el 4 dic. 2026. Cambian: míralos en cada web.</small>
    </div>
  );
}

// ── 04 · Enlaces y cuentas ────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number; warn?: boolean }[] = [
    { k: "upwork", name: "Upwork · cuenta de freelance", url: "upwork.com/nx/signup", plan: "Gratis · Connects aparte", at: 4000, warn: true },
    { k: "contra", name: "Contra", url: "contra.com/sign-up", plan: "Gratis · 0 % comisión", at: 8500 },
    { k: "malt", name: "Malt (Europa, en euros)", url: "malt.es/signup", plan: "Gratis · 10 % → 5 %", at: 12500 },
    { k: "claude", name: "Claude", url: "claude.ai/login", plan: "Gratis (5 proyectos)", at: 16500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 70, width: 820, height: 480, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>PREPARACIÓN · ENLACES Y CUENTAS</small>
        <h3 style={{ margin: "6px 0 16px", fontSize: 28, letterSpacing: "-0.02em" }}>Abre estas 4 pestañas</h3>
        <div style={{ display: "grid", gap: 12 }}>
          {rows.map((r, i) => {
            const done = t > r.at + 800;
            return (
              <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", borderRadius: 14, border: `1px solid ${t >= r.at && t < r.at + 2500 ? "#ffb547" : LINE}`, background: done ? "#f4fbf9" : "#fff", ...rise(inn(t, 400 + i * 250, 400), 10) }}>
                <span style={{ width: 26, height: 26, borderRadius: 8, border: `2px solid ${done ? OK : "#cfcbe3"}`, background: done ? OK : "#fff", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{done ? "✓" : ""}</span>
                <Glyph k={r.k} size={36} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ fontSize: 16 }}>{r.name}</b>
                  <br />
                  <code style={{ fontSize: 13, color: "#14a800" }}>{r.url}</code>
                </span>
                <Tag tone={r.warn ? "warn" : "ok"}>{r.plan}</Tag>
              </div>
            );
          })}
        </div>
        <p style={{ margin: "16px 0 0", fontSize: 14, color: MUTED }}>Todos los enlaces exactos están en la ficha del challenge, en «Herramientas».</p>
      </div>
      <div style={{ ...panel, left: 910, top: 110, width: 310, padding: 20, ...pop(inn(t, 16800, 500)) }}>
        <b style={{ fontSize: 16 }}>Antes de que te aprueben</b>
        <div style={{ display: "grid", gap: 10, marginTop: 12, fontSize: 13.5, lineHeight: 1.4 }}>
          {[
            ["DNI o pasaporte", "Upwork verifica tu identidad"],
            ["Foto real", "Cara visible, sin logotipos"],
            ["Ubicación real", "La que pongas es la que cobra"],
          ].map(([a, b], i) => (
            <div key={a} style={{ display: "flex", gap: 10, ...rise(inn(t, 17300 + i * 400, 400), 8) }}>
              <b style={{ color: "#b45309", width: 22 }}>✓</b>
              <span>
                <b>{a}</b>
                <br />
                <small style={{ color: MUTED }}>{b}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
      <Cursor
        t={t}
        path={[
          [3000, [700, 640]],
          [3800, [600, 238]],
          [8300, [600, 322]],
          [12300, [600, 406]],
          [16300, [600, 490]],
          [19000, [700, 600]],
        ]}
        clicks={[4000, 8500, 12500, 16500]}
      />
    </div>
  );
}

// ── 05 · El kit de descargables ───────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "freelance-puente.xlsx", use: "Nicho, precios en USD, ofertas, Connects y cobro. 6 pestañas.", at: 4500 },
  { ext: "DOCX", color: "#2b579a", file: "perfil-y-servicio-freelance.docx", use: "Título, overview, Project Catalog, Contra y Malt.", at: 9000 },
  { ext: "MD", color: "#3d3950", file: "propuestas-y-prompts.md", use: "Fórmula, 5 propuestas y los prompts del proyecto.", at: 11000 },
  { ext: "CSV", color: UP, file: "busquedas-guardadas-upwork.csv", use: "8 búsquedas con operadores y filtros.", at: 14000 },
  { ext: "CSV", color: "#00897b", file: "plan-30-dias-primer-cliente.csv", use: "15 minutos al día durante 30 días.", at: 15500 },
  { ext: "PNG", color: "#7c4dff", file: "portada-servicio-4x3.png", use: "Portada de ejemplo para tu servicio.", at: 17000 },
];

function FileIcon({ ext, color, size = 54 }: { ext: string; color: string; size?: number }) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 50 60" aria-hidden style={{ flex: "none" }}>
      <path d="M4 2h30l12 12v42a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fff" stroke="#d6d3e6" strokeWidth="2" />
      <path d="M34 2v12h12" fill="#eeedf5" stroke="#d6d3e6" strokeWidth="2" />
      <rect x="0" y="32" width="40" height="16" rx="3" fill={color} />
      <text x="20" y="44" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">
        {ext}
      </text>
    </svg>
  );
}

function Descargables({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        El kit: <em>6 archivos</em> que vas a usar hoy
      </h2>
      {KIT.map((f, i) => {
        const on = t >= f.at && t < f.at + 2600;
        return (
          <div key={f.file} style={{ ...panel, left: 60 + (i % 3) * 395, top: 170 + Math.floor(i / 3) * 190, width: 370, height: 165, padding: 20, display: "flex", gap: 16, ...pop(inn(t, 600 + i * 220, 500)), ...ring(on) }}>
            <FileIcon ext={f.ext} color={f.color} />
            <div style={{ minWidth: 0 }}>
              <b style={{ display: "block", fontSize: 14.5, wordBreak: "break-all", lineHeight: 1.3 }}>{f.file}</b>
              <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.4, color: "#3d3950" }}>{f.use}</p>
              <span style={{ display: "inline-block", marginTop: 10, color: "#5b4bf5", fontWeight: 700, fontSize: 13 }}>↓ Descargar</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── 06 · El nicho ─────────────────────────────────────────
const NICHOS = [
  { n: "Analista de datos (genérico)", v: [5, 3, 3, 1, 3] },
  { n: "Dashboards Looker Studio · Shopify", v: [4, 4, 5, 3, 4] },
  { n: "Automatizar informes de GA4", v: [3, 2, 4, 3, 3] },
];
const PESOS = [30, 20, 25, 15, 10];
const nichoScore = (v: number[]) => Math.round(v.reduce((a, x, i) => a + x * PESOS[i], 0) / 5);

function Nicho({ t }: SceneProps) {
  const sheet = t >= 11000;
  return (
    <div className="axr-vs axr-vs--soft">
      {!sheet ? (
        <>
          {[
            { at: 0, x: 80, head: "«Analista de datos»", sub: "Lo que hace todo el mundo", n: "Miles de perfiles", bad: true },
            { at: 5500, x: 660, head: "«Dashboards de Looker Studio para tiendas Shopify»", sub: "Un entregable, un cliente, una herramienta", n: "Pocos perfiles · el cliente sabe qué compra", bad: false },
          ].map((c) => (
            <div key={c.head} style={{ ...panel, left: c.x, top: 120, width: 540, height: 400, padding: 28, ...rise(inn(t, c.at, 600), 24), ...ring(!c.bad && t > 6000) }}>
              <Tag tone={c.bad ? "bad" : "ok"}>{c.bad ? "✕ Profesión" : "✓ Servicio de nicho"}</Tag>
              <b style={{ display: "block", fontSize: 30, lineHeight: 1.2, margin: "16px 0 8px", letterSpacing: "-0.02em" }}>{c.head}</b>
              <p style={{ margin: 0, color: MUTED, fontSize: 16 }}>{c.sub}</p>
              <div style={{ marginTop: 26, display: "flex", gap: 6, flexWrap: "wrap" }}>
                {Array.from({ length: c.bad ? 60 : 7 }).map((_, i) => (
                  <i key={i} style={{ width: 16, height: 16, borderRadius: "50%", background: c.bad ? "#d6d3e6" : i === 0 ? UP : "#cde8c8", opacity: inn(t, c.at + 800 + i * 25, 200) }} />
                ))}
              </div>
              <b style={{ display: "block", marginTop: 18, fontSize: 16, color: c.bad ? BAD : OK }}>{c.n}</b>
            </div>
          ))}
        </>
      ) : (
        <AppWindow x={60} y={30} w={1160} h={600} url="freelance-puente.xlsx · Nicho" style={rise(inn(t, 11000, 600), 30)}>
          <SheetShell active="Nicho" cell={t < 17500 ? "C6" : "H7"} formula={t < 17500 ? "4" : "=ROUND(SUMPRODUCT($C$4:$G$4;C7:G7)/5;0)"}>
            <div style={{ display: "grid", gridTemplateColumns: "34px 330px repeat(5, 110px) 120px", fontSize: 13.5 }}>
              {["", "Nicho", "Demanda", "Ticket", "Tu prueba", "Competencia", "Ganas", "Puntos"].map((h, i) => (
                <span key={i} style={{ height: 34, display: "flex", alignItems: "center", justifyContent: i > 1 ? "center" : "flex-start", padding: "0 10px", background: "#1f4e79", color: "#fff", fontWeight: 800 }}>
                  {h}
                </span>
              ))}
              <span style={{ height: 32, display: "grid", placeItems: "center", color: "#9a96ad" }}>4</span>
              <span style={{ display: "flex", alignItems: "center", padding: "0 10px", color: MUTED }}>Pesos (suman 100)</span>
              {PESOS.map((p) => (
                <span key={p} style={{ display: "grid", placeItems: "center", background: INPUT_BG, fontWeight: 700, borderBottom: `1px solid ${LINE}` }}>
                  {p}
                </span>
              ))}
              <span />
              {NICHOS.map((n, ri) => {
                const s = nichoScore(n.v);
                const win = ri === 1 && t >= 17500;
                return (
                  <div key={n.n} style={{ display: "contents" }}>
                    <span style={{ height: 40, display: "grid", placeItems: "center", color: "#9a96ad", background: "#faf9fd" }}>{6 + ri}</span>
                    <span style={{ display: "flex", alignItems: "center", padding: "0 10px", fontWeight: 700, background: INPUT_BG, borderBottom: `1px solid ${LINE}` }}>{n.n}</span>
                    {n.v.map((x, ci) => {
                      const at = 11800 + ri * 1200 + ci * 220;
                      return (
                        <span key={ci} style={{ display: "grid", placeItems: "center", background: INPUT_BG, borderBottom: `1px solid ${LINE}`, fontWeight: 700, ...pop(inn(t, at, 300)) }}>
                          {x}
                        </span>
                      );
                    })}
                    <span style={{ display: "grid", placeItems: "center", fontWeight: 900, fontSize: 18, background: win ? "#e7f6f3" : CALC_BG, color: win ? OK : INK, borderBottom: `1px solid ${LINE}`, boxShadow: win ? `inset 0 0 0 2px ${OK}` : undefined }}>
                      {t >= 17500 ? count(t, 17500 + ri * 300, 19000 + ri * 300, 0, s) : ""}
                    </span>
                  </div>
                );
              })}
            </div>
            <div style={{ position: "absolute", left: 40, top: 230, width: 620, ...rise(inn(t, 19500, 500), 10) }}>
              <Tag tone="ok" style={{ fontSize: 14, padding: "6px 12px" }}>Gana: Dashboards Looker Studio · Shopify · 82/100</Tag>
            </div>
          </SheetShell>
        </AppWindow>
      )}
      <Turn t={t} at={22500} min={4} />
    </div>
  );
}

// ── 07 · Comprobar la demanda ─────────────────────────────
function Demanda({ t }: SceneProps) {
  const q = typed(UPWORK_QUERY, t, 5300, 30);
  const filt = (at: number) => t >= at;
  const results = t >= 16000;
  const res = JOBS.slice(0, 4);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="upwork.com/nx/search/jobs" style={rise(inn(t, 0, 600), 30)}>
        <UpShell>
          <div style={{ padding: "16px 26px 10px", display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ flex: 1, padding: "10px 16px", borderRadius: 999, border: `2px solid ${t > 5000 && t < 10500 ? UP : "#d5e0d5"}`, background: "#fff", fontSize: 13, fontFamily: "ui-monospace, Menlo, monospace", minHeight: 20, overflow: "hidden", whiteSpace: "nowrap" }}>
              {q || <span style={{ color: "#9aa79a" }}>Search for jobs</span>}
              {t > 5000 && t < 10500 && <Caret t={t} color={UP} />}
            </div>
            <UpBtn ghost={!(t >= 20000)} style={{ whiteSpace: "nowrap" }}>
              {t >= 20500 ? "✓ Saved" : "♡ Save search"}
            </UpBtn>
          </div>
          <div style={{ display: "flex", gap: 18, padding: "0 26px" }}>
            <div style={{ width: 250, background: "#fff", borderRadius: 12, border: "1px solid #e4ebe4", padding: 14 }}>
              <b style={{ fontSize: 13.5 }}>Filter by</b>
              <small style={{ display: "block", marginTop: 10, color: MUTED, fontWeight: 700 }}>Number of proposals</small>
              <Check on={filt(10800)} label="Less than 5" />
              <Check on={filt(11200)} label="5 to 10" />
              <Check on={false} label="10 to 15" />
              <small style={{ display: "block", marginTop: 10, color: MUTED, fontWeight: 700 }}>Client info</small>
              <Check on={filt(12200)} label="Payment verified" />
              <small style={{ display: "block", marginTop: 10, color: MUTED, fontWeight: 700 }}>Client history</small>
              <Check on={filt(13200)} label="1 to 9 hires" />
              <Check on={filt(13600)} label="10+ hires" />
              <small style={{ display: "block", marginTop: 10, color: MUTED, fontWeight: 700 }}>Job type</small>
              <Check on={filt(14400)} label="Hourly" />
              <Check on={filt(14700)} label="Fixed-price" />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700, margin: "4px 0 10px" }}>
                {results ? (
                  <>
                    <span style={{ fontSize: 22, color: UP }}>{count(t, 16000, 17600, 0, 38)}</span> jobs found · last 7 days <small style={{ color: MUTED, fontWeight: 500 }}>(cifras del caso de ejemplo)</small>
                  </>
                ) : (
                  <span style={{ color: MUTED }}>Escribe la búsqueda y aplica filtros</span>
                )}
              </div>
              {results &&
                res.map((j, i) => (
                  <div key={j.co} style={{ background: "#fff", borderRadius: 12, border: "1px solid #e4ebe4", padding: "10px 14px", marginBottom: 8, ...rise(inn(t, 16200 + i * 260, 400), 8) }}>
                    <small style={{ color: MUTED }}>Posted {[2, 5, 9, 14][i]} hours ago</small>
                    <b style={{ display: "block", fontSize: 14.5, color: UP_DARK }}>{j.t}</b>
                    <small style={{ color: MUTED }}>
                      {j.tipo} · Proposals: {j.props} · {j.ver ? "✓ Payment verified" : "Payment unverified"} · {j.pais}
                    </small>
                  </div>
                ))}
            </div>
          </div>
        </UpShell>
      </AppWindow>
      <Rule t={t} at={6500} until={10300} label="Operadores" style={{ left: 760, bottom: 120 }}>
        «comillas» para frase exacta · OR · AND · NOT (en mayúsculas)
      </Rule>
      <Toast t={t} at={20600} until={23600} x={500} y={566} tone="ok">
        ✓ Búsqueda guardada: cada día, solo lo nuevo
      </Toast>
      <Cursor
        t={t}
        path={[
          [3500, [700, 300]],
          [4800, [500, 120]],
          [10300, [400, 120]],
          [10800, [150, 236]],
          [12200, [150, 318]],
          [13200, [150, 370]],
          [14700, [150, 468]],
          [19500, [1100, 120]],
          [20000, [1120, 118]],
        ]}
        clicks={[5000, 10800, 11200, 12200, 13200, 14400, 14700, 20200]}
      />
    </div>
  );
}

// ── 08 · El precio en USD ─────────────────────────────────
function Tarifa({ t }: SceneProps) {
  const rate = 48;
  const pk = CATALOG.tiers.map((x, i) => ({ ...x, h: [8, 15, 25][i] }));
  const on = (a: number, b: number) => t >= a && t < b;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={760} h={600} url="freelance-puente.xlsx · Precios" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Precios" cell={t < 10500 ? "C7" : t < 21000 ? "C10" : "D16"} formula={t < 10500 ? "=C4/C5" : t < 21000 ? "=C7*C8/(1-C9)" : "=CEILING(C16*$C$10*(1+$C$11);50)"}>
          <div style={{ display: "grid" }}>
            <KV r={4} k="Neto que quieres al mes (€)" v={t >= 5000 ? "2.000 €" : ""} input on={on(5000, 10500)} />
            <KV r={5} k="Horas facturables al mes" v={t >= 6000 ? "50" : ""} input on={on(5000, 10500)} />
            <KV r={7} k="€/h neto" v={t >= 7500 ? "40,00 €" : ""} bold on={on(7500, 10500)} />
            <KV r={8} k="Tipo de cambio (1 € = x $) · pon el del día" v={t >= 10500 ? "1,08" : ""} input on={on(10500, 16000)} />
            <KV r={9} k="Comisión de la plataforma (la ves al enviar)" v={t >= 10500 ? "10 %" : ""} input on={on(16000, 21000)} />
            <KV r={10} k="$/h bruto (tarifa del perfil)" v={t >= 12500 ? `${count(t, 12500, 14000, 40, rate)},00 $` : ""} bold on={on(12500, 16000)} />
            <KV r={11} k="Colchón de alcance" v={t >= 21000 ? "15 %" : ""} input on={on(21000, 22500)} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "34px 1fr 90px 130px 150px", marginTop: 12, fontSize: 13.5 }}>
            {["", "Paquete", "Horas", "Precio (USD)", "Te llega (€)"].map((h, i) => (
              <span key={i} style={{ height: 32, display: "flex", alignItems: "center", justifyContent: i > 1 ? "flex-end" : "flex-start", padding: "0 10px", background: "#1f4e79", color: "#fff", fontWeight: 800 }}>
                {h}
              </span>
            ))}
            {pk.map((p, i) => {
              const at = 21300 + i * 600;
              const net = ((p.usd * 0.9 - 0.99) / 1.08).toFixed(0);
              return (
                <div key={p.k} style={{ display: "contents" }}>
                  <span style={{ height: 34, display: "grid", placeItems: "center", color: "#9a96ad", background: "#faf9fd" }}>{15 + i}</span>
                  <span style={{ display: "flex", alignItems: "center", padding: "0 10px", fontWeight: 700, borderBottom: `1px solid ${LINE}` }}>{p.k}</span>
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 10px", background: INPUT_BG, borderBottom: `1px solid ${LINE}` }}>{p.h}</span>
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 10px", fontWeight: 900, background: CALC_BG, borderBottom: `1px solid ${LINE}`, ...pop(inn(t, at, 400)) }}>{t >= at ? `${es(p.usd)} $` : ""}</span>
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 10px", background: CALC_BG, borderBottom: `1px solid ${LINE}`, color: OK, fontWeight: 700 }}>{t >= at + 300 ? `${es(Number(net))} €` : ""}</span>
                </div>
              );
            })}
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 70, width: 370, padding: 22, ...rise(inn(t, 10500, 500), 16) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>LA FÓRMULA</small>
        <div style={{ marginTop: 10, fontSize: 19, lineHeight: 1.5, fontWeight: 700 }}>
          40 €/h × 1,08
          <br />÷ (1 − 10 %)
          <br />= <span style={{ color: UP, fontSize: 30 }}>48 $/h</span>
        </div>
      </div>
      <div style={{ ...panel, left: 850, top: 300, width: 370, padding: 22, ...rise(inn(t, 16000, 500), 16), ...ring(on(16000, 21000)) }}>
        <b style={{ fontSize: 16 }}>Comisión de Upwork: variable</b>
        <div style={{ position: "relative", height: 14, borderRadius: 7, background: "linear-gradient(90deg,#cde8c8,#ffb547,#e4462f)", marginTop: 16 }}>
          <i style={{ position: "absolute", left: `${(10 / 15) * 100}%`, top: -6, width: 4, height: 26, background: INK, borderRadius: 2 }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, color: MUTED, marginTop: 6 }}>
          <span>0 %</span>
          <span>ejemplo: 10 %</span>
          <span>15 %</span>
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 13.5, lineHeight: 1.45 }}>Por contrato. La ves antes de enviar cada propuesta y queda fijada: cópiala en la hoja.</p>
      </div>
      <Turn t={t} at={22000} min={4} />
    </div>
  );
}

// ── 09 · El título con Claude ─────────────────────────────
function PerfilTitulo({ t }: SceneProps) {
  const lines = PROJECT_INSTRUCTIONS.split("\n");
  const ask = t >= 5500;
  const picked = t >= 16000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="claude.ai/project · Freelance puente" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell
          input={ask ? (t < 7500 ? <span>{typed("Con mis datos del proyecto, escribe 5 títulos de perfil de Upwork de 70 caracteres o menos…", t, 5600, 50)}<Caret t={t} /></span> : "Responder…") : "Escribe un mensaje…"}
          side={
            <div>
              <b style={{ fontSize: 13 }}>Instrucciones del proyecto</b>
              <div style={{ marginTop: 8, fontSize: 9.6, lineHeight: 1.42, color: "#3a3936" }}>
                {lines.map((l, i) => {
                  const at = 400 + i * 200;
                  if (t < at) return null;
                  const key = i === 10 && t >= 5500 && t < 10500;
                  return (
                    <div key={i} style={{ minHeight: 7, opacity: inn(t, at, 200), background: key ? "#fde7dc" : undefined, fontWeight: key ? 700 : 400 }}>
                      {l}
                    </div>
                  );
                })}
              </div>
              <div style={{ marginTop: 10, display: "flex", gap: 8, alignItems: "center", padding: 8, borderRadius: 10, background: "#f0ede4", ...pop(inn(t, 3500, 400)) }}>
                <FileIcon ext="DOCX" color="#2b579a" size={20} />
                <span style={{ fontSize: 11, wordBreak: "break-all" }}>perfil-y-servicio-freelance.docx</span>
              </div>
            </div>
          }
        >
          {t >= 7600 && <div style={{ justifySelf: "end", maxWidth: "80%", padding: "10px 14px", borderRadius: 14, background: "#f0ede4", fontSize: 13 }}>Con mis datos del proyecto, escribe 5 títulos de perfil de Upwork de 70 caracteres o menos…</div>}
          {TITLES.map((h, i) => {
            const at = 8600 + i * 600;
            if (t < at) return null;
            const sel = picked && i === 0;
            const bad = i === 4;
            return (
              <div key={h} style={{ display: "flex", gap: 10, alignItems: "center", padding: "9px 12px", borderRadius: 10, border: `1px solid ${sel ? CL : "#e8e4da"}`, background: sel ? "#fdf1eb" : "#fff", opacity: picked && !sel ? 0.4 : 1, fontSize: 13, ...rise(inn(t, at, 300), 6) }}>
                <b style={{ color: "#8a8578" }}>{i + 1}</b>
                <span style={{ flex: 1 }}>
                  <span style={{ background: t >= 10500 && t < 16000 && !bad ? "#e9f8e6" : undefined }}>{h.slice(0, 50)}</span>
                  <span style={{ color: t >= 10500 && t < 16000 ? "#b3261e" : undefined }}>{h.slice(50)}</span>
                </span>
                <small style={{ color: h.length > 70 ? BAD : "#8a8578", whiteSpace: "nowrap" }}>({h.length})</small>
                {sel && <b style={{ color: CL, whiteSpace: "nowrap" }}>Elegido ✓</b>}
                {bad && t >= 12000 && <Tag tone="bad">Lista de herramientas</Tag>}
              </div>
            );
          })}
        </ClaudeShell>
      </AppWindow>
      <Rule t={t} at={10800} until={15800} label="La regla" style={{ left: 120, bottom: 70 }}>
        En verde, lo que se ve aunque se corte: los primeros 50 caracteres.
      </Rule>
      <Rule t={t} at={20000} until={24000} label="Sin" style={{ left: 120, bottom: 70 }}>
        «experto apasionado», listas de herramientas ni emojis.
      </Rule>
      <Cursor t={t} path={[[14800, [700, 420]], [15800, [560, 190]]]} clicks={[16000]} />
    </div>
  );
}

// ── 10 · Overview y tarifa en el perfil ───────────────────
function PerfilOverview({ t }: SceneProps) {
  const [l1, l2] = OVERVIEW_FIRST.split("\n");
  const ty1 = typed(l1, t, 1000, 40);
  const ty2 = typed(l2, t, 3000, 40);
  const sections = [
    ["WHAT YOU GET", "One live dashboard · Shopify + GA4 + Ads connected · 10-min Loom"],
    ["HOW I WORK", "Brief → draft in 72 h → handover with notes"],
    ["WHY ME", "6 years in e-commerce data · 3 sample dashboards (demo data)"],
    ["NOT A FIT IF", "You need a data warehouse or custom code"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="upwork.com/freelancers/~noaprats" style={rise(inn(t, 0, 600), 30)}>
        <UpShell tab="">
          <div style={{ display: "flex", gap: 18, padding: "18px 28px" }}>
            <div style={{ width: 260, background: "#fff", borderRadius: 14, border: "1px solid #e4ebe4", padding: 18, display: "grid", gap: 10, alignContent: "start" }}>
              <Avatar p={NOA} size={72} />
              <b style={{ fontSize: 19 }}>Noa P.</b>
              <small style={{ color: MUTED }}>📍 Valencia, Spain · 3:42 pm local time</small>
              <div style={{ borderTop: `1px solid ${LINE}`, paddingTop: 10, fontSize: 12.5 }}>
                <b>Hours per week</b>
                <br />
                <span style={{ color: MUTED }}>Less than 30 hrs/week</span>
              </div>
              <div style={{ fontSize: 12.5 }}>
                <b>Languages</b>
                <br />
                <span style={{ color: MUTED }}>English: Fluent · Spanish: Native</span>
              </div>
            </div>
            <div style={{ flex: 1, background: "#fff", borderRadius: 14, border: "1px solid #e4ebe4", padding: 20, minWidth: 0, position: "relative" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                <b style={{ flex: 1, fontSize: 20, lineHeight: 1.3 }}>{TITLE}</b>
                <b style={{ fontSize: 22, whiteSpace: "nowrap", ...ring(t >= 16500 && t < 21000), borderRadius: 8, padding: "2px 8px" }}>{t >= 16500 ? `$${count(t, 16500, 17800, 15, 48)}.00/hr` : "$15.00/hr"}</b>
              </div>
              <div style={{ marginTop: 14, padding: 12, borderRadius: 10, background: t < 11000 ? "#f2f9f1" : "#fff", border: `1px dashed ${t < 11000 ? UP : "transparent"}`, fontSize: 14.5, lineHeight: 1.55 }}>
                <div>
                  {ty1}
                  {t < 3000 && <Caret t={t} color={UP} />}
                </div>
                <div>
                  {ty2}
                  {t >= 3000 && t < 7000 && <Caret t={t} color={UP} />}
                </div>
                <small style={{ color: UP, fontWeight: 700 }}>…more</small>
              </div>
              <small style={{ display: "block", marginTop: 6, color: MUTED, ...rise(inn(t, 5600, 400), 6) }}>↑ Lo único que se lee sin desplegar</small>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 14 }}>
                {sections.map(([h, b], i) => (
                  <div key={h} style={{ padding: "10px 12px", borderRadius: 10, border: `1px solid ${LINE}`, fontSize: 12.5, ...rise(inn(t, 11200 + i * 900, 400), 8) }}>
                    <b style={{ color: i === 3 ? BAD : UP_DARK, fontSize: 12 }}>{h}</b>
                    <div style={{ marginTop: 3, color: "#3d3950" }}>{b}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </UpShell>
      </AppWindow>
      <Rule t={t} at={5800} until={10800} label="Nunca" style={{ left: 760, bottom: 120 }}>
        «Hi, I&apos;m Noa, a passionate data analyst…»
      </Rule>
      <Rule t={t} at={17500} until={21000} label="Tarifa" style={{ left: 760, bottom: 120 }}>
        48 $/h: la de la pestaña Precios, no la que «parece normal».
      </Rule>
      <Turn t={t} at={21000} min={6} />
    </div>
  );
}

// ── 11 · Portfolio ────────────────────────────────────────
function Portfolio({ t }: SceneProps) {
  const items = [
    { h: "Shopify sales & margin dashboard", p: "Problema: márgenes en 4 hojas", c: "#2f6f8f" },
    { h: "Meta + Google Ads ROAS report", p: "Problema: ROAS que no cuadra", c: "#7c4dff" },
    { h: "Repeat-customer cohorts", p: "Problema: no saben quién repite", c: "#e65100" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        Sin reseñas, <em>tu portfolio es la prueba</em>
      </h2>
      {items.map((x, i) => (
        <div key={x.h} style={{ ...panel, left: 60 + i * 395, top: 160, width: 370, height: 340, overflow: "hidden", ...pop(inn(t, 800 + i * 400, 500)) }}>
          <div style={{ height: 150, background: `${x.c}18`, position: "relative" }}>
            <svg width="370" height="150" viewBox="0 0 370 150" aria-hidden>
              <rect x="20" y="18" width="100" height="44" rx="8" fill="#fff" />
              <rect x="134" y="18" width="100" height="44" rx="8" fill="#fff" />
              <rect x="248" y="18" width="100" height="44" rx="8" fill="#fff" />
              <text x="34" y="48" fontSize="18" fontWeight="800" fill={x.c}>
                {["$84K", "3.1x", "27%"][i]}
              </text>
              <path d={`M20 ${130} ${Array.from({ length: 9 }, (_, k) => `L${20 + k * 41} ${130 - (Math.sin(k + i) + 1.4) * 22 * inn(t, 1200 + i * 400, 900)}`).join(" ")}`} fill="none" stroke={x.c} strokeWidth="3" />
            </svg>
            {t >= 9500 && <Tag tone="warn" style={{ position: "absolute", right: 10, bottom: 10, ...pop(inn(t, 9500 + i * 200, 400)) }}>Datos de demostración</Tag>}
          </div>
          <div style={{ padding: 16 }}>
            <b style={{ fontSize: 16 }}>{x.h}</b>
            {[x.p, "Qué hice: Looker Studio + 3 fuentes", "Captura + enlace al informe"].map((l, k) => (
              <div key={l} style={{ marginTop: 6, fontSize: 13.5, color: "#3d3950", ...rise(inn(t, 4500 + k * 600 + i * 150, 400), 6) }}>
                ✓ {l}
              </div>
            ))}
          </div>
        </div>
      ))}
      <div style={{ ...panel, left: 340, top: 530, width: 600, padding: "14px 20px", display: "flex", gap: 14, alignItems: "center", ...pop(inn(t, 15000, 500)) }}>
        <Glyph k="loom" size={36} />
        <span style={{ flex: 1 }}>
          <b>Loom · 2:04</b> · «Walkthrough: Shopify sales dashboard»
          <br />
          <small style={{ color: MUTED }}>El enlace que irá en la segunda línea de cada propuesta</small>
        </span>
      </div>
    </div>
  );
}

// ── 12 · Project Catalog ──────────────────────────────────
function Catalogo({ t }: SceneProps) {
  const steps = ["Overview", "Pricing & scope", "Gallery", "Requirements", "Description", "Review"];
  const inForm = t >= 9800;
  const stepOn = t < 16500 ? Math.min(5, Math.floor(prog(t, 10500, 16000) * 6)) : 0;
  const title = typed(CATALOG.title, t, 17000, 26);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={inForm ? "upwork.com/services/create" : "upwork.com/nx/find-work"} style={rise(inn(t, 0, 600), 30)}>
        <UpShell>
          {!inForm ? (
            <div style={{ padding: 26, position: "relative" }}>
              <div style={{ position: "absolute", left: 22, top: 0, width: 230, background: "#fff", borderRadius: 10, border: "1px solid #e4ebe4", boxShadow: "0 10px 30px rgba(0,0,0,.1)", padding: 8, fontSize: 13.5, ...rise(inn(t, 6000, 300), 6) }}>
                {["Find work", "Saved jobs", "Proposals & offers", "Your services", "Direct Contracts"].map((x) => (
                  <div key={x} style={{ padding: "8px 10px", borderRadius: 6, background: x === "Your services" && t >= 7500 ? "#f2f9f1" : undefined, fontWeight: x === "Your services" ? 700 : 400 }}>
                    {x}
                  </div>
                ))}
              </div>
              <div style={{ marginLeft: 290, background: "#fff", borderRadius: 14, border: "1px solid #e4ebe4", padding: 30, ...rise(inn(t, 8200, 400), 8), opacity: t >= 8200 ? 1 : 0 }}>
                <b style={{ fontSize: 22 }}>Your services</b>
                <p style={{ color: MUTED }}>Sell a fixed-price project that clients can buy right away.</p>
                <UpBtn>Create project</UpBtn>
              </div>
              <div style={{ position: "absolute", right: 40, top: 220, width: 360, ...rise(inn(t, 0, 500), 10) }}>
                <div style={{ ...panel, position: "relative", padding: 20 }}>
                  <small style={{ color: "#5b4bf5", fontWeight: 800 }}>POR QUÉ ES LA JOYA</small>
                  <div style={{ marginTop: 8, fontSize: 15, lineHeight: 1.5 }}>
                    El cliente busca, ve tu precio y compra. <b>Sin Connects</b>, sin propuesta, sin esperar a que publique una oferta.
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", gap: 20, padding: "18px 28px" }}>
              <div style={{ width: 230, display: "grid", gap: 4, alignContent: "start" }}>
                {steps.map((s, i) => {
                  const cur = t < 16500 ? i === stepOn : i === 0;
                  return (
                    <div key={s} style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 12px", borderRadius: 10, background: cur ? "#fff" : undefined, border: `1px solid ${cur ? UP : "transparent"}`, ...rise(inn(t, 10000 + i * 350, 300), 6) }}>
                      <span style={{ width: 24, height: 24, borderRadius: "50%", background: cur ? UP : "#dfe8df", color: cur ? "#fff" : UP_DARK, display: "grid", placeItems: "center", fontWeight: 800, fontSize: 12 }}>{i + 1}</span>
                      <b style={{ fontSize: 13.5 }}>{s}</b>
                    </div>
                  );
                })}
              </div>
              <div style={{ flex: 1, background: "#fff", borderRadius: 14, border: "1px solid #e4ebe4", padding: 22 }}>
                <b style={{ fontSize: 20 }}>Project overview</b>
                <small style={{ display: "block", marginTop: 14, color: MUTED, fontWeight: 700 }}>Project title</small>
                <div style={{ marginTop: 6, padding: "12px 14px", borderRadius: 8, border: `2px solid ${t >= 16500 && t < 22000 ? UP : "#d5e0d5"}`, fontSize: 16 }}>
                  {title || <span style={{ color: "#9aa79a" }}>You will get…</span>}
                  {t >= 16500 && t < 22000 && <Caret t={t} color={UP} />}
                </div>
                <small style={{ display: "block", textAlign: "right", color: MUTED, marginTop: 4 }}>{title.length}/75</small>
                <small style={{ display: "block", marginTop: 10, color: MUTED, fontWeight: 700 }}>Category</small>
                <div style={{ marginTop: 6, padding: "10px 14px", borderRadius: 8, border: "1px solid #d5e0d5", fontSize: 14 }}>{t >= 22000 ? "Data Science & Analytics › Data Visualization" : "Select a category"}</div>
                <small style={{ display: "block", marginTop: 10, color: MUTED, fontWeight: 700 }}>Search tags</small>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
                  {["looker studio", "shopify dashboard", "ga4 report", "ecommerce reporting", "roas"].map((x, i) => (
                    <span key={x} style={{ padding: "4px 12px", borderRadius: 999, background: "#f2f9f1", color: UP_DARK, fontWeight: 700, fontSize: 12.5, ...pop(inn(t, 22500 + i * 300, 300)) }}>
                      {x}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </UpShell>
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [4500, [600, 300]],
          [5800, [160, 92]],
          [7300, [170, 230]],
          [8600, [420, 300]],
          [9300, [440, 318]],
        ]}
        clicks={[6000, 7500, 9500]}
        hidden={t > 9800}
      />
    </div>
  );
}

// ── 13 · Los tres niveles ─────────────────────────────────
function CatalogoNiveles({ t }: SceneProps) {
  const rows: [string, string, string, string][] = [
    ["Price", "$450", "$850", "$1,400"],
    ["Delivery", "5 days", "7 days", "10 days"],
    ["Revisions", "1", "2", "3"],
    ["Data sources", "Shopify", "+ GA4 + Meta Ads", "+ Google Ads"],
    ["Dashboard pages", "1", "3", "5"],
    ["Weekly email report", "—", "—", "✓"],
    ["Handover call", "Loom", "Loom", "30-min call"],
  ];
  const req = t >= 15000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={req ? 720 : 1160} h={600} url="upwork.com/services/create · Pricing & scope" style={rise(inn(t, 0, 600), 30)}>
        <UpShell narrow={req}>
          <div style={{ padding: "16px 26px" }}>
            <b style={{ fontSize: 19 }}>Pricing &amp; scope</b>
            <div style={{ display: "grid", gridTemplateColumns: `${req ? 150 : 260}px repeat(3, 1fr)`, marginTop: 12, background: "#fff", borderRadius: 12, border: "1px solid #e4ebe4", overflow: "hidden", fontSize: req ? 12 : 14 }}>
              {["", "Starter", "Standard", "Advanced"].map((h, i) => (
                <span key={i} style={{ padding: "10px 12px", fontWeight: 800, background: i === 2 && t >= 10000 ? UP : "#f2f7f2", color: i === 2 && t >= 10000 ? "#fff" : UP_DARK, textAlign: i ? "center" : "left" }}>
                  {h}
                </span>
              ))}
              {rows.map((r, ri) =>
                r.map((c, ci) => {
                  const at = ci === 0 ? 800 + ri * 150 : ci === 1 ? 4500 + ri * 150 : ci === 2 ? 6500 + ri * 150 : 10000 + ri * 150;
                  return (
                    <span key={`${ri}-${ci}`} style={{ padding: "9px 12px", borderTop: `1px solid ${LINE}`, textAlign: ci ? "center" : "left", fontWeight: ri === 0 || ci === 0 ? 800 : 500, fontSize: ri === 0 && ci ? (req ? 15 : 20) : undefined, background: ci === 2 ? "#f6fbf5" : undefined, opacity: inn(t, at, 300) }}>
                      {c}
                    </span>
                  );
                }),
              )}
            </div>
          </div>
        </UpShell>
      </AppWindow>
      {req && (
        <div style={{ ...panel, left: 810, top: 30, width: 410, height: 600, padding: 22, ...rise(inn(t, 15000, 500), 20) }}>
          <small style={{ color: UP, fontWeight: 800, letterSpacing: ".08em" }}>REQUIREMENTS</small>
          <b style={{ display: "block", fontSize: 17, margin: "4px 0 10px" }}>4 preguntas para empezar sin reunión</b>
          {CATALOG.requirements.map((q, i) => (
            <div key={q} style={{ padding: "9px 12px", borderRadius: 10, border: `1px solid ${LINE}`, marginBottom: 8, fontSize: 13, lineHeight: 1.4, ...rise(inn(t, 15400 + i * 350, 300), 6) }}>
              <b style={{ color: UP }}>{i + 1}.</b> {q}
            </div>
          ))}
          <small style={{ display: "block", margin: "12px 0 6px", color: UP, fontWeight: 800, letterSpacing: ".08em" }}>GALLERY</small>
          <div style={{ height: 150, borderRadius: 12, background: "linear-gradient(135deg,#0f3d2e,#14a800)", color: "#fff", padding: 16, ...pop(inn(t, 17200, 500)) }}>
            <small style={{ color: "#b7f5a9", fontWeight: 800 }}>LOOKER STUDIO · SHOPIFY</small>
            <b style={{ display: "block", fontSize: 21, lineHeight: 1.15, marginTop: 6 }}>Your sales, margin and ROAS on one screen</b>
            <small style={{ display: "block", marginTop: 8 }}>Live in 5 days · from $450</small>
          </div>
        </div>
      )}
      <Rule t={t} at={10500} until={15000} label="Ancla" style={{ left: 760, bottom: 120 }}>
        Advanced existe para que Standard parezca razonable.
      </Rule>
      <Turn t={t} at={19500} min={5} />
    </div>
  );
}

// ── 14 · Connects ─────────────────────────────────────────
function Connects({ t }: SceneProps) {
  const sent = SENT;
  const used = sent.reduce((a, j) => a + j.con, 0);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 360, height: 250, padding: 24, ...rise(inn(t, 0, 500), 20) }}>
        <small style={{ color: UP, fontWeight: 800, letterSpacing: ".08em" }}>PRECIO POR CONNECT</small>
        <b style={{ display: "block", fontSize: 72, lineHeight: 1.1, marginTop: 10 }}>0,15 $</b>
        <p style={{ margin: "8px 0 0", color: MUTED, fontSize: 15 }}>Se compran en paquetes. Una propuesta gasta los que pida la oferta.</p>
      </div>
      <div style={{ ...panel, left: 60, top: 340, width: 360, height: 270, padding: 24, ...rise(inn(t, 5500, 500), 20), ...ring(t >= 5500 && t < 11000) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>En cada oferta, antes de enviar</small>
        <div style={{ marginTop: 12, padding: 14, borderRadius: 12, background: UP_BG, border: "1px solid #e4ebe4", fontSize: 14 }}>
          <b>Send a proposal for: {count(t, 6000, 7200, 0, 12)} Connects</b>
          <br />
          <small style={{ color: MUTED }}>Available Connects: 80</small>
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED, fontSize: 13 }}>Ejemplo del caso: la cifra cambia según la oferta.</small>
      </div>
      <div style={{ ...panel, left: 450, top: 60, width: 330, height: 250, padding: 24, ...pop(inn(t, 11000, 500)), ...ring(t >= 11000 && t < 16000) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>FREELANCER PLUS</small>
        <b style={{ display: "block", fontSize: 40, marginTop: 8 }}>19,99 $/mes</b>
        <p style={{ margin: "6px 0 0", fontSize: 15 }}>100 Connects al mes incluidos.</p>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Ojo: 100 Connects sueltos cuestan 15 $. Plus se paga por lo demás (p. ej., contratos directos al 0 %), no solo por los Connects.</small>
      </div>
      <AppWindow x={810} y={60} w={410} h={550} url="freelance-puente.xlsx · Connects" style={rise(inn(t, 16000, 500), 20)}>
        <SheetShell active="Connects" cell="J8" formula={`=IF(J7>0;J5/J7;"—")`}>
          <div style={{ fontSize: 12.5 }}>
            {sent.map((j, i) => (
              <div key={j.co} style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", borderBottom: `1px solid ${LINE}`, ...rise(inn(t, 16300 + i * 200, 300), 6) }}>
                <span>{j.co}</span>
                <b>{j.con}</b>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", background: CALC_BG, fontWeight: 800 }}>
              <span>Connects usados</span>
              <span>{used}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", background: CALC_BG }}>
              <span>Gasto</span>
              <b>{(used * 0.15).toFixed(2).replace(".", ",")} $</b>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", background: INPUT_BG }}>
              <span>Entrevistas</span>
              <b>2</b>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", background: "#e7f6f3", fontWeight: 900, fontSize: 15, ...pop(inn(t, 18000, 400)) }}>
              <span>Coste por entrevista</span>
              <span style={{ color: OK }}>{((used * 0.15) / 2).toFixed(2).replace(".", ",")} $</span>
            </div>
          </div>
        </SheetShell>
      </AppWindow>
      <Rule t={t} at={20500} until={24000} label="La regla" style={{ left: 450, top: 360, width: 330 }}>
        Diez propuestas buenas a la semana valen más que cuarenta a ciegas.
      </Rule>
    </div>
  );
}

// ── 15 · Qué ofertas merecen tus Connects ─────────────────
function FiltroOfertas({ t }: SceneProps) {
  const j = JOBS[0];
  const low = JOBS[3];
  const showScore = t >= 15500;
  const row = (k: string, v: ReactNode, on: boolean) => (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: `1px solid ${LINE}`, background: on ? "#fff7e6" : undefined, fontSize: 13 }}>
      <span style={{ color: MUTED }}>{k}</span>
      <b>{v}</b>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={showScore ? 720 : 1160} h={600} url="upwork.com/jobs/~shopify-meta-dashboard" style={rise(inn(t, 0, 600), 30)}>
        <UpShell narrow={showScore}>
          <div style={{ display: "flex", gap: 18, padding: "16px 24px" }}>
            <div style={{ flex: 1, background: "#fff", borderRadius: 14, border: "1px solid #e4ebe4", padding: 18, minWidth: 0 }}>
              <b style={{ fontSize: 18 }}>{j.t}</b>
              <small style={{ display: "block", color: MUTED, marginTop: 4 }}>Posted 2 hours ago · Worldwide · {j.tipo}</small>
              <p style={{ fontSize: 13, lineHeight: 1.55, color: "#3d3950" }}>
                Our Shopify and Meta numbers never match and we waste every Monday in spreadsheets. We need one Looker Studio dashboard with sales, margin and ROAS by campaign…
              </p>
              <div style={{ marginTop: 10, padding: 12, borderRadius: 10, background: UP_BG, ...ring(t >= 10000 && t < 15500) }}>
                <b style={{ fontSize: 13.5 }}>Activity on this job</b>
                {row("Proposals", j.props, t >= 10000)}
                {row("Last viewed by client", "1 hour ago", t >= 11200)}
                {row("Interviewing", "0", t >= 12400)}
                {row("Invites sent", "2", false)}
              </div>
            </div>
            {!showScore && (
              <div style={{ width: 290, background: "#fff", borderRadius: 14, border: "1px solid #e4ebe4", padding: 18, ...ring(t >= 5000 && t < 10000) }}>
                <b style={{ fontSize: 14 }}>About the client</b>
                {row("Payment method", <span style={{ color: UP }}>✓ verified</span>, t >= 5200)}
                {row("Location", j.pais, false)}
                {row("Total spent", `$${es(j.gasto)}`, t >= 6400)}
                {row("Hire rate", `${j.hire}%`, t >= 7600)}
                {row("Member since", "Mar 2021", false)}
                <div style={{ marginTop: 14 }}>
                  <UpBtn>Apply now</UpBtn>
                  <small style={{ display: "block", marginTop: 8, color: MUTED }}>Send a proposal for: {j.con} Connects</small>
                </div>
              </div>
            )}
          </div>
        </UpShell>
      </AppWindow>
      {showScore && (
        <div style={{ ...panel, left: 810, top: 30, width: 410, height: 600, padding: 22, ...rise(inn(t, 15500, 500), 20) }}>
          <small style={{ color: XL, fontWeight: 800, letterSpacing: ".08em" }}>HOJA · PESTAÑA OFERTAS</small>
          {[
            [t < 20000 ? j.co : low.co, t < 20000 ? j : low],
          ].map(([name, jj]) => {
            const job = jj as Job;
            const sc = jobScore(job);
            const parts: [string, number][] = [
              ["Pago verificado", job.ver ? 20 : 0],
              ["Tasa de contratación ≥ 50 %", job.hire >= 50 ? 15 : 0],
              ["Gasto ≥ 1.000 $", job.gasto >= 1000 ? 15 : 0],
              ["Menos de 10 propuestas", job.menos10 ? 15 : 0],
              ["Vista por el cliente hoy", job.visto ? 10 : 0],
              [`Encaje con tu nicho (${job.fit}/5 × 5)`, job.fit * 5],
            ];
            const at = t < 20000 ? 15700 : 20000;
            return (
              <div key={name as string}>
                <b style={{ display: "block", fontSize: 20, margin: "6px 0 10px" }}>{name as string}</b>
                {parts.map(([k, v], i) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${LINE}`, fontSize: 14, ...rise(inn(t, at + i * 250, 300), 6) }}>
                    <span>{k}</span>
                    <b style={{ color: v ? OK : BAD }}>+{v}</b>
                  </div>
                ))}
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 16, ...pop(inn(t, at + 1800, 500)) }}>
                  <b style={{ fontSize: 52, color: sc >= 70 ? OK : BAD }}>{sc}</b>
                  <Tag tone={sc >= 70 ? "ok" : sc >= 50 ? "warn" : "bad"} style={{ fontSize: 15, padding: "6px 12px" }}>
                    {verdict(sc)}
                  </Tag>
                </div>
              </div>
            );
          })}
          <small style={{ display: "block", marginTop: 14, color: MUTED }}>≥ 70 envía · 50–69 solo si sobran Connects · &lt; 50 pasa</small>
        </div>
      )}
      <Cursor t={t} path={[[4200, [900, 300]], [5000, [1000, 160]], [7600, [1000, 250]], [9600, [500, 470]], [12400, [500, 560]]]} hidden={t > 15000} />
    </div>
  );
}

// ── 16 · La propuesta ─────────────────────────────────────
function Propuesta({ t }: SceneProps) {
  const lines = PROPOSAL_EXAMPLE.split("\n");
  const part = (i: number) => (i === 0 ? "l1" : i === 1 ? "l2" : i >= 3 && i <= 6 ? "pasos" : i === 8 ? "pregunta" : i === 10 ? "salida" : "otro");
  const hl = (p: string) => (p === "l1" && t >= 5000 && t < 10500) || (p === "l2" && t >= 10500 && t < 16000) || ((p === "pasos" || p === "pregunta" || p === "salida") && t >= 16000 && t < 22000);
  const fromClaude = t >= 22000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={560} h={600} url="Vista del cliente · Proposals (47)" style={rise(inn(t, 0, 600), 30)}>
        <UpShell tab="" narrow>
          <div style={{ padding: "12px 16px" }}>
            {[
              { n: "J. D.", r: "$25/hr", l: "Dear Sir/Madam, I have read your job post carefully and I am confident…", us: false },
              { n: "Noa P.", r: "$48/hr", l: "You said your Shopify and Meta numbers never match: I'll build one Looker Studio dashboard that reconciles them, live by Friday.", us: true },
              { n: "A. K.", r: "$18/hr", l: "Hello! I am an expert data analyst with 10+ years of experience in Excel, Power BI, Tableau…", us: false },
              { n: "M. R.", r: "$30/hr", l: "Hi, I'm passionate about data and I can do this job perfectly. Please check my profile…", us: false },
              { n: "S. T.", r: "$22/hr", l: "I can start right now. Let's discuss on Zoom, my email is…", us: false },
            ].map((p, i) => (
              <div key={p.n} style={{ display: "flex", gap: 10, padding: "12px 10px", borderRadius: 10, marginBottom: 8, background: p.us ? "#fff" : "#fafafa", border: `${p.us ? 2 : 1}px solid ${p.us ? UP : "#e4ebe4"}`, opacity: p.us ? 1 : 0.6, ...rise(inn(t, 300 + i * 250, 400), 8) }}>
                <Avatar p={p.us ? NOA : { ini: p.n.replace(/[. ]/g, ""), col: "#9aa79a" }} size={34} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ fontSize: 13 }}>{p.n}</b> <small style={{ color: MUTED }}>{p.r}</small>
                  <div style={{ fontSize: 12.5, lineHeight: 1.4, color: "#3d3950", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{p.l}</div>
                </span>
              </div>
            ))}
          </div>
        </UpShell>
      </AppWindow>
      <div style={{ ...panel, left: 650, top: 30, width: 570, height: 600, padding: 22, overflow: "hidden", ...rise(inn(t, 800, 500), 20) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph k={fromClaude ? "claude" : "upwork"} size={26} />
          <b style={{ fontSize: 16 }}>{fromClaude ? "Claude · Freelance puente" : "Cover letter"}</b>
          <Tag tone="info" style={{ marginLeft: "auto" }}>
            {t >= 2000 ? `${PROPOSAL_EXAMPLE.length} caracteres` : "…"}
          </Tag>
        </div>
        <div style={{ marginTop: 12, fontSize: 13.2, lineHeight: 1.5 }}>
          {lines.map((l, i) => {
            const p = part(i);
            return (
              <div key={i} style={{ minHeight: 10, padding: "1px 6px", borderRadius: 6, background: hl(p) ? "#fff4dc" : undefined, fontWeight: p === "l1" || p === "l2" ? 700 : 400, opacity: inn(t, 1200 + i * 220, 300) }}>
                {l}
              </div>
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 22, right: 22, bottom: 18, display: "flex", gap: 8, flexWrap: "wrap" }}>
          {[
            ["1 · Su problema + tu resultado", 5000],
            ["2 · Prueba enlazada", 10500],
            ["3 pasos · 1 pregunta · Starter", 16000],
          ].map(([k, at]) => (
            <Tag key={k as string} tone={t >= (at as number) ? "ok" : "mute"} style={{ fontSize: 12.5, padding: "5px 10px" }}>
              {t >= (at as number) ? "✓ " : ""}
              {k as string}
            </Tag>
          ))}
        </div>
      </div>
      <Spot t={t} at={5200} until={16000} x={76} y={213} w={520} h={76} />
      <Turn t={t} at={23500} min={6} />
    </div>
  );
}

// ── 17 · Contra ───────────────────────────────────────────
function Contra({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={640} h={600} url="contra.com/noaprats" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: CONTRA, padding: 26, fontSize: 13.5 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Avatar p={NOA} size={64} />
            <span>
              <b style={{ fontSize: 22 }}>Noa Prats</b>
              <br />
              <span style={{ color: "#666" }}>Looker Studio dashboards for Shopify stores</span>
            </span>
            <span style={{ marginLeft: "auto", padding: "8px 16px", borderRadius: 999, background: CONTRA, color: "#fff", fontWeight: 700 }}>Hire Noa</span>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
            {["Services", "Work", "About"].map((x, i) => (
              <span key={x} style={{ padding: "6px 14px", borderRadius: 999, background: i === 0 ? "#f1f1f1" : undefined, fontWeight: i === 0 ? 800 : 500 }}>
                {x}
              </span>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
            {CATALOG.tiers.slice(0, 2).map((x, i) => (
              <div key={x.k} style={{ borderRadius: 16, border: "1px solid #e6e6e6", overflow: "hidden", ...pop(inn(t, 16500 + i * 400, 500)), opacity: t >= 16500 ? 1 : 0.25 }}>
                <div style={{ height: 90, background: i === 0 ? "linear-gradient(135deg,#0f3d2e,#14a800)" : "linear-gradient(135deg,#2f2f6f,#7c4dff)" }} />
                <div style={{ padding: 12 }}>
                  <b>Shopify dashboard · {x.k}</b>
                  <div style={{ color: "#666", marginTop: 4 }}>
                    {x.days} days · <b style={{ color: CONTRA }}>${es(x.usd)}</b>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, padding: 12, borderRadius: 12, background: "#f6f6f6", fontSize: 13, ...rise(inn(t, 19500, 400), 6) }}>
            <b>contra.com/noaprats</b> → LinkedIn › Información de contacto › Sitio web
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 730, top: 30, width: 490, height: 600, padding: 24, ...rise(inn(t, 0, 600), 20) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>QUIÉN PAGA QUÉ EN CONTRA</small>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 14 }}>
          {[
            { h: "Free", p: "0 $", rows: ["Tu comisión: 0 %", "Cliente: 15 $ por pago", "29 $ si el pago > 500 $"], at: 5000 },
            { h: "Pro", p: "29 $/mes · 199 $/año", rows: ["Tu comisión: 0 %", "Cliente: sin tarifa", "Más visibilidad y analítica"], at: 11000 },
          ].map((c) => (
            <div key={c.h} style={{ borderRadius: 14, border: `2px solid ${t >= c.at && t < c.at + 5500 ? "#ffb547" : LINE}`, padding: 14, opacity: t >= c.at - 300 ? 1 : 0.35 }}>
              <b style={{ fontSize: 18 }}>{c.h}</b>
              <div style={{ fontWeight: 800, color: MUTED, fontSize: 13, marginTop: 2 }}>{c.p}</div>
              {c.rows.map((r, i) => (
                <div key={r} style={{ marginTop: 8, fontSize: 13.5, ...rise(inn(t, c.at + i * 400, 300), 6) }}>
                  {i === 0 ? <b style={{ color: OK }}>{r}</b> : r}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 18, padding: 16, borderRadius: 14, background: "#f6f5fb", fontSize: 14, lineHeight: 1.5, ...rise(inn(t, 12500, 500), 8) }}>
          <b>La cuenta:</b> un proyecto de 1.800 $ en 3 hitos de 600 $ = 3 × 29 $ = <b>87 $</b> que paga tu cliente. Con Pro, 0 $. A partir de ahí, Pro (199 $/año) empieza a compensar.
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED }}>Precios de contra.com/pricing, 4 dic. 2026.</small>
      </div>
    </div>
  );
}

// ── 18 · Malt ─────────────────────────────────────────────
function Malt({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={640} h={600} url="malt.es/profile/noaprats" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#1a1a1a", fontSize: 13.5 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 22px", borderBottom: "1px solid #eee" }}>
            <Glyph k="malt" size={26} />
            <b style={{ color: MALT }}>malt</b>
            <span style={{ marginLeft: "auto", color: "#666", fontSize: 12.5 }}>Mi perfil · Propuestas · Facturas</span>
          </div>
          <div style={{ padding: 24 }}>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <Avatar p={NOA} size={64} />
              <span>
                <b style={{ fontSize: 21 }}>Noa Prats</b>
                <br />
                <span style={{ color: "#555" }}>Analista de datos · Dashboards Looker Studio para e-commerce</span>
                <br />
                <small style={{ color: "#888" }}>Valencia · Teletrabajo · Disponible</small>
              </span>
            </div>
            <div style={{ marginTop: 18, padding: 16, borderRadius: 12, border: `2px solid ${t >= 11500 ? MALT : "#eee"}` }}>
              <small style={{ color: "#888", fontWeight: 700 }}>Tarifa diaria (orientativa)</small>
              <div style={{ fontSize: 34, fontWeight: 800 }}>{t >= 11500 ? `${count(t, 11500, 13500, 0, 360)} €` : "— €"}</div>
              <small style={{ color: "#888" }}>Los clientes ven tu tarifa diaria sin IVA</small>
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 16 }}>
              {["Looker Studio", "Google Analytics 4", "Shopify", "SQL", "Inglés C1"].map((x, i) => (
                <span key={x} style={{ padding: "5px 12px", borderRadius: 999, background: "#fff0f0", color: "#b33", fontWeight: 700, fontSize: 12.5, ...pop(inn(t, 1500 + i * 250, 300)) }}>
                  {x}
                </span>
              ))}
            </div>
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 730, top: 30, width: 490, height: 280, padding: 22, ...rise(inn(t, 5000, 500), 20) }}>
        <small style={{ color: MALT, fontWeight: 800, letterSpacing: ".08em" }}>COMISIÓN DE MALT (QUIEN TRABAJA)</small>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 130, marginTop: 18 }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} style={{ flex: 1, display: "grid", gap: 4, justifyItems: "center" }}>
              <i style={{ display: "block", width: "100%", height: (i < 6 ? 100 : 50) * inn(t, 5400 + i * 120, 400), background: i < 6 ? MALT : "#ffb4b4", borderRadius: 4 }} />
              <small style={{ fontSize: 10.5, color: MUTED }}>m{i + 1}</small>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 13.5 }}>
          <b>10 % · primeros 6 meses</b>
          <b style={{ color: OK }}>5 % · después</b>
        </div>
        <small style={{ display: "block", marginTop: 6, color: MUTED }}>En ciertos proyectos de España, Francia y Bélgica, según su centro de ayuda. Sin IVA.</small>
      </div>
      <div style={{ ...panel, left: 730, top: 340, width: 490, height: 290, padding: 22, ...rise(inn(t, 11500, 500), 20) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>DE TU HOJA A TU TARIFA DIARIA</small>
        <div style={{ marginTop: 14, fontSize: 21, lineHeight: 1.6, fontWeight: 700 }}>
          40 €/h neto ÷ (1 − 10 %)
          <br />= 44,4 €/h × 8 h
          <br />≈ <span style={{ color: MALT, fontSize: 34 }}>360 €/día</span>
        </div>
      </div>
      <Turn t={t} at={16500} min={3} />
    </div>
  );
}

// ── 19 · La primera reseña ────────────────────────────────
function PrimeraResena({ t }: SceneProps) {
  const steps = [
    { d: "Día 0", h: "Contrato Starter", b: "450 $ · alcance cerrado · 5 días", at: 5000 },
    { d: "Día 3", h: "Borrador", b: "Comentarios en el propio archivo", at: 6500 },
    { d: "Día 4", h: "Entrega + Loom", b: "Un día antes del plazo", at: 8000 },
    { d: "Día 4", h: "Cierre y valoración", b: "«¿Puedes cerrar el contrato y dejar tu valoración?»", at: 11000 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        La primera reseña, <em>sin trampas</em>
      </h2>
      <div style={{ position: "absolute", left: 110, right: 110, top: 270, height: 4, borderRadius: 2, background: "rgba(255,255,255,.15)" }}>
        <i style={{ display: "block", height: 4, borderRadius: 2, background: "#ffb547", width: `${prog(t, 4800, 12500) * 100}%` }} />
      </div>
      {steps.map((s, i) => (
        <div key={s.h} style={{ ...panel, left: 70 + i * 290, top: 170, width: 270, padding: 18, ...pop(inn(t, s.at, 500)) }}>
          <Tag tone={i === 3 ? "ok" : "info"}>{s.d}</Tag>
          <b style={{ display: "block", fontSize: 18, marginTop: 8 }}>{s.h}</b>
          <p style={{ margin: "6px 0 0", fontSize: 13.5, color: "#3d3950", lineHeight: 1.4 }}>{s.b}</p>
          {i === 3 && t >= 12000 && (
            <div style={{ marginTop: 8, color: "#e0a100", fontSize: 22, letterSpacing: 2, ...pop(inn(t, 12000, 500)) }}>★★★★★</div>
          )}
        </div>
      ))}
      <div style={{ ...panel, left: 110, top: 420, width: 500, padding: 20, ...rise(inn(t, 15500, 500), 16) }}>
        <b style={{ color: BAD }}>✕ Va contra las condiciones</b>
        <div style={{ display: "grid", gap: 6, marginTop: 10, fontSize: 14 }}>
          <span>Descuento o extra a cambio de la valoración</span>
          <span>Valoraciones de amistades o de cuentas propias</span>
          <span>Contratos falsos para «arrancar» el perfil</span>
        </div>
      </div>
      <div style={{ ...panel, left: 670, top: 420, width: 500, padding: 20, ...rise(inn(t, 20000, 500), 16) }}>
        <b style={{ color: BAD }}>✕ Fuera de la plataforma</b>
        <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.45 }}>Pedir email, teléfono o pago fuera a quien conociste en Upwork puede costarte la cuenta. Todo, desde el contrato.</p>
      </div>
    </div>
  );
}

// ── 20 · Cobrar ───────────────────────────────────────────
function Cobro({ t }: SceneProps) {
  const opts = [
    { k: "bank" as GlyphKind, h: "Banco local (Upwork)", fee: "0,99 $", note: "Cambio: el de Upwork", at: 0 },
    { k: "card" as GlyphKind, h: "ACH a cuenta en EE. UU.", fee: "2,99 $", note: "Con domicilio fiscal fuera de EE. UU., desde el 1 sep. 2026", at: 5000 },
    { k: "wise" as GlyphKind, h: "Wise (datos en USD)", fee: "Recibir ACH: 0 $", note: "Cambio al tipo medio + comisión visible", at: 8000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      {opts.map((o, i) => (
        <div key={o.h} style={{ ...panel, left: 60, top: 50 + i * 150, width: 520, height: 130, padding: 18, display: "flex", gap: 14, alignItems: "center", ...rise(inn(t, o.at, 500), 16), ...ring(t >= o.at && t < o.at + 4000) }}>
          <Glyph k={o.k} size={44} />
          <span style={{ flex: 1 }}>
            <b style={{ fontSize: 17 }}>{o.h}</b>
            <br />
            <small style={{ color: MUTED, fontSize: 13 }}>{o.note}</small>
          </span>
          <b style={{ fontSize: 22, whiteSpace: "nowrap" }}>{o.fee}</b>
        </div>
      ))}
      <AppWindow x={620} y={50} w={600} h={430} url="freelance-puente.xlsx · Cobro" style={rise(inn(t, 11000, 500), 20)}>
        <SheetShell active="Cobro" cell="C12" formula="=(C4-C6)*C8*(1-C9)">
          <KV r={4} k="Saldo a retirar (USD)" v="1.170,00 $" input />
          <KV r={5} k="Opción A · banco local: comisión" v="0,99 $" />
          <KV r={6} k="Opción B · ACH a Wise: comisión" v="2,99 $" />
          <KV r={7} k="Cambio que aplica Upwork (€/$) · ejemplo" v="0,905" input />
          <KV r={8} k="Cambio medio en Wise (€/$) · ejemplo" v="0,926" input />
          <KV r={9} k="Comisión de cambio de Wise · ejemplo" v="0,6 %" input />
          <KV r={11} k="Te llega · opción A" v={t >= 12500 ? "1.057,95 €" : ""} bold />
          <KV r={12} k="Te llega · opción B" v={t >= 13200 ? "1.074,17 €" : ""} bold on={t >= 14000} />
        </SheetShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 620, top: 500, width: 600, padding: "14px 18px", borderRadius: 14, background: "#fff4dc", color: INK, fontSize: 14, lineHeight: 1.45, ...rise(inn(t, 16500, 500), 10) }}>
        <b>Informativo, no es asesoramiento:</b> si facturas de forma habitual desde España, lo normal es darte de alta como autónomo. Alta, IVA e IRPF dependen de tu caso: confírmalo con una gestoría.
      </div>
      <small style={{ position: "absolute", left: 60, bottom: 40, color: MUTED, fontSize: 12.5 }}>Los tipos de cambio son de ejemplo: pon los del día en la hoja.</small>
    </div>
  );
}

// ── 21 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  return (
    <ErrorsRow
      t={t}
      heading={
        <>
          4 errores que te descartan <em>en dos segundos</em>
        </>
      }
      cards={[
        { at: 3500, title: "Título genérico", fix: "Entregable + herramienta", bad: <span style={{ color: MUTED }}>Data Analyst | Excel, SQL, Python, Power BI, Tableau</span>, good: <span style={{ fontSize: 13.5 }}>Looker Studio Dashboards for Shopify Stores</span> },
        { at: 8500, title: "Empezar por ti", fix: "Su problema en la línea 1", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Hi, I&apos;m Noa, a passionate data analyst with…»</span>, good: <span style={{ fontSize: 13.5 }}>«You said your Shopify and Meta numbers never match…»</span> },
        {
          at: 13500,
          title: "Ser el más barato",
          fix: "Precio cerrado + Starter",
          bad: <b style={{ fontSize: 36, color: BAD }}>12 $/h</b>,
          good: (
            <div style={{ textAlign: "center" }}>
              <b style={{ fontSize: 30, color: OK }}>450 $</b>
              <div style={{ fontSize: 12.5, color: MUTED }}>Starter cerrado · 5 días</div>
            </div>
          ),
        },
        { at: 19000, title: "Hablar fuera", fix: "Todo en la plataforma", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Send me your email and we talk on WhatsApp»</span>, good: <span style={{ fontSize: 13.5 }}>Mensajes, llamada y pago desde el contrato.</span> },
      ]}
    />
  );
}

// ── 22 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 0, x: 60, y: 110, title: "Perfil público", body: <span style={{ fontSize: 13.5 }}>{TITLE} · 48 $/hr · 3 piezas de portfolio</span>, k: "upwork" as GlyphKind },
    { at: 5000, x: 660, y: 110, title: "Project Catalog", body: <span>3 niveles · 450 / 850 / 1.400 $ · portada · <Tag tone="info">En revisión</Tag></span>, k: "upwork" as GlyphKind },
    { at: 9500, x: 60, y: 350, title: "Propuestas", body: <span><b style={{ fontSize: 30 }}>2</b> enviadas · Brightloop Home (95) y Orchard &amp; Oak (100)</span>, k: "sheets" as GlyphKind },
    { at: 14000, x: 660, y: 350, title: "Contra, Malt y rutina", body: <span>Mismo servicio en Contra · 360 €/día en Malt · 15 min al día en el calendario</span>, k: "contra" as GlyphKind },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      {checks.map((c) => {
        const ok = t > c.at + 1800;
        return (
          <div key={c.title} style={{ ...panel, left: c.x, top: c.y, width: 560, height: 210, padding: 22, ...rise(inn(t, c.at, 500), 20), ...ring(t >= c.at && t < c.at + 4500) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Glyph k={c.k} size={36} />
              <b style={{ fontSize: 18, flex: 1 }}>{c.title}</b>
              <span style={{ width: 34, height: 34, borderRadius: "50%", background: ok ? OK : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, ...pop(ok ? 1 : 0.6) }}>✓</span>
            </div>
            <div style={{ marginTop: 16, fontSize: 15, lineHeight: 1.5, color: "#3d3950" }}>{c.body}</div>
          </div>
        );
      })}
      <Turn t={t} at={19000} min={2} />
    </div>
  );
}

// ── 23 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Perfil de nicho, servicio con 3 precios en USD y 2 propuestas enviadas"],
        ["El kit", "Hoja, perfil y servicio, propuestas, búsquedas, plan y portada"],
        ["Checklist", "Nicho, precio, perfil, catálogo, propuestas, Contra, Malt y rutina"],
      ]}
      next="Simulador de entrevistas con IA"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  nicho: Nicho,
  demanda: Demanda,
  tarifa: Tarifa,
  "perfil-titulo": PerfilTitulo,
  "perfil-overview": PerfilOverview,
  portfolio: Portfolio,
  catalogo: Catalogo,
  "catalogo-niveles": CatalogoNiveles,
  connects: Connects,
  "filtro-ofertas": FiltroOfertas,
  propuesta: Propuesta,
  contra: Contra,
  malt: Malt,
  "primera-resena": PrimeraResena,
  cobro: Cobro,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};

// ══════════════════════════════════════════════════════════
//  Piezas comunes de la escena (las mismas en todos los challenges; viven
//  aquí para que cada vídeo se pueda tocar sin mover los demás).
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#ebe9f4";
const OK = "#0f9d8a";
const BAD = "#e4462f";
const CALC_BG = "#f3f2f8";

const panel: CSSProperties = {
  position: "absolute",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(41,29,112,.18)",
  color: INK,
};

type GlyphKind = "upwork" | "contra" | "malt" | "claude" | "chatgpt" | "gemini" | "wise" | "payoneer" | "bank" | "sheets" | "loom" | "card";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "upwork":
      return tile("#e9f8e6", <path d="M9 12v8a5 5 0 0 0 10 0v-8M19 20c1.5-6 4-8.5 7-8.5a5 5 0 0 1 0 10c-3 0-5-2-6.5-5M19 30l2-9" stroke={UP} strokeWidth="2.8" fill="none" strokeLinecap="round" />);
    case "contra":
      return tile("#111", <path d="M27 13.5a8 8 0 1 0 0 13" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" />);
    case "malt":
      return tile("#fff0f0", <path d="M20 8l5 7-5 17-5-17zM10 18h20" stroke={MALT} strokeWidth="2.8" fill="none" strokeLinejoin="round" strokeLinecap="round" />);
    case "claude":
      return tile("#f6efe6", <path d="M20 8v24M8 20h24M11.5 11.5l17 17M28.5 11.5l-17 17" stroke={CL} strokeWidth="3" strokeLinecap="round" />);
    case "chatgpt":
      return tile(
        "#1f1f1f",
        <>
          <path d="M9 13a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-8l-6 5v-5h0a4 4 0 0 1-4-4z" fill="#fff" />
          <path d="M20 12.5l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" fill="#1f1f1f" />
        </>,
      );
    case "gemini":
      return tile("#eef3ff", <path d="M20 7c1.4 7.6 5.4 11.6 13 13-7.6 1.4-11.6 5.4-13 13-1.4-7.6-5.4-11.6-13-13 7.6-1.4 11.6-5.4 13-13z" fill="#4f8cff" />);
    case "wise":
      return tile("#163300", <path d="M9 13l6 15 5-10 5 10 6-15" stroke={WISE} strokeWidth="3.2" fill="none" strokeLinejoin="round" strokeLinecap="round" />);
    case "payoneer":
      return tile(
        "#fff3e8",
        <>
          <circle cx="20" cy="20" r="10" fill="none" stroke="#ff4800" strokeWidth="3" />
          <circle cx="20" cy="20" r="4" fill="#ff4800" />
        </>,
      );
    case "bank":
      return tile("#eef2f7", <path d="M8 16l12-7 12 7M10 18v10M16 18v10M24 18v10M30 18v10M8 31h24" stroke="#1f4e79" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />);
    case "sheets":
      return tile(
        "#e6f4ea",
        <>
          <rect x="10" y="7" width="20" height="26" rx="3" fill="#1e8e3e" />
          <path d="M13 15h14M13 20h14M13 25h14M20 15v13" stroke="#e6f4ea" strokeWidth="1.6" />
        </>,
      );
    case "loom":
      return tile("#f1edff", <path d="M20 7v8M20 25v8M7 20h8M25 20h8M11 11l5.5 5.5M23.5 23.5L29 29M29 11l-5.5 5.5M16.5 23.5L11 29" stroke="#625df5" strokeWidth="3" strokeLinecap="round" />);
    case "card":
      return tile(
        "#f1effa",
        <>
          <rect x="7" y="12" width="26" height="17" rx="3" fill="#5b4bf5" />
          <path d="M7 17h26" stroke="#fff" strokeWidth="3" />
          <rect x="11" y="22" width="8" height="3" rx="1.5" fill="#fff" />
        </>,
      );
  }
}

/** La portada: el anillo de 45 minutos y el título palabra a palabra. */
function TitleIntro({ t, d, title }: { t: number; d: number; title: string }) {
  const r = ease.inOut(prog(t, 600, d - 1600));
  const C = 2 * Math.PI * 120;
  const words = title.split(" ");
  const out = 1 - prog(t, d - 700, d);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#fp-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - r)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="fp-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#ff8a6a" />
            <stop offset="1" stopColor="#e4462f" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(r * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#ffc2b3" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Remote Professional
        </span>
        <h1 style={{ fontSize: words.length > 7 ? 54 : 64 }}>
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

/** La píldora de «Tu turno». */
function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

/** La nota amarilla con una regla corta. */
function Rule({ t, at, until, label = "La regla", children, style }: { t: number; at: number; until: number; label?: string; children: ReactNode; style?: CSSProperties }) {
  const o = window_(t, at, until);
  if (o <= 0) return null;
  return (
    <div className="axr-vs__rule" style={{ ...rise(inn(t, at)), opacity: o, ...style }}>
      <b>{label}</b> {children}
    </div>
  );
}

type ErrCard = { at: number; title: string; fix: string; bad: ReactNode; good: ReactNode };

/** Los errores: cada tarjeta empieza mal y se corrige sola. */
function ErrorsRow({ t, heading, cards }: { t: number; heading: ReactNode; cards: ErrCard[] }) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        {heading}
      </h2>
      {cards.map((c, i) => {
        const fixed = prog(t, c.at + 2600, c.at + 3400) > 0.5;
        const w = cards.length > 3 ? 272 : 340;
        const g = cards.length > 3 ? 22 : 40;
        const x0 = (1280 - cards.length * w - (cards.length - 1) * g) / 2;
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: x0 + i * (w + g), width: w, ...pop(inn(t, c.at, 600)) }}>
            <span className="axr-vs__err-n">0{i + 1}</span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock" style={{ fontSize: 15, color: INK }}>
              {fixed ? c.good : c.bad}
            </div>
            <span className={`axr-vs__err-tag${fixed ? " is-ok" : ""}`}>{fixed ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
    </div>
  );
}

/** El cierre: lo que te llevas, el siguiente challenge y el lema. */
function Closing({ t, items, next }: { t: number; items: [string, string][]; next: string }) {
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 14600, 15400);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" />
      <div style={{ opacity: 1 - end }}>
        <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
          Lo que te llevas
        </h2>
        {items.map(([k, v], i) => (
          <div key={k} className="axr-vs__take" style={{ left: 110 + i * 360, ...pop(inn(t, 600 + i * 500, 600)) }}>
            <span style={{ fontSize: 30, fontWeight: 800, color: "#ffb4a0" }}>0{i + 1}</span>
            <b>{k}</b>
            <small>{v}</small>
            <i style={{ opacity: inn(t, 5600 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>{next} →</b>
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

/** Etiqueta de color (estado, verificación, puntuación…). */
function Tag({ children, tone = "ok", style }: { children: ReactNode; tone?: "ok" | "warn" | "bad" | "info" | "mute"; style?: CSSProperties }) {
  const c = {
    ok: ["#e7f6f3", "#0b7a6b"],
    warn: ["#fff4dc", "#8a5a00"],
    bad: ["#fdecea", "#b3261e"],
    info: ["#ecebff", "#4a3bd6"],
    mute: ["#f1f0f6", "#6c6880"],
  }[tone];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 8px", borderRadius: 999, background: c[0], color: c[1], fontSize: 11.5, fontWeight: 700, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

/** Un número que cuenta de `from` a `to` entre `a` y `b`. */
function count(t: number, a: number, b: number, from: number, to: number): number {
  return Math.round(from + (to - from) * ease.out(prog(t, a, b)));
}

/** Formato español de miles (1.284). */
function es(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
