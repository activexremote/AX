"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { IMPORTFEED_EXAMPLE, XRAY_GREENHOUSE } from "@/lib/challenges/videos/mercado-oculto";

// ══════════════════════════════════════════════════════════
//  Challenge 27 · El mercado oculto: ofertas remotas que no ves en LinkedIn
//  Remote Professional · versión PRO · 24 escenas. El guion (tiempos y
//  narración) está en lib/challenges/videos/mercado-oculto.ts: los instantes
//  de aquí van atados a esos subtítulos.
//
//  Caso inventado: Dani Navas (Customer Success Manager, Valencia). Las
//  empresas y ofertas son ficticias y coinciden con la pestaña Ofertas del
//  kit (scripts/challenges/mercado-oculto/build.py). Google, Himalayas, WWR,
//  Wellfound, Remotive y Sheets se dibujan con trazo propio: la distribución
//  y los nombres que hay que buscar, nunca sus logotipos.
// ══════════════════════════════════════════════════════════

const G_BLUE = "#1a0dab";
const G_GREEN = "#188038";
const XL = "#107c41";
const GS = "#188038";
const HIM = "#4f46e5";
const WWR = "#1f2a44";
const WF = "#111111";
const RMT = "#2f80ed";
const INPUT_BG = "#fff4dc";
const C_ACC = "#5b4bf5";

// ── El caso: las 20 ofertas de la pestaña Ofertas (inventadas) ──
type Offer = { co: string; title: string; ats: string; days: number; pais: boolean; idioma: boolean; tit: boolean; tz: boolean; sen: boolean; sue: boolean; dup?: boolean; loc: string };
const OFFERS: Offer[] = [
  { co: "Nubo Analytics", title: "Customer Success Manager, EMEA", ats: "Greenhouse", days: 2, pais: true, idioma: true, tit: true, tz: true, sen: true, sue: true, loc: "Remote · EMEA" },
  { co: "Ferrum Pay", title: "Senior Customer Success Manager (Spain or Portugal)", ats: "Lever", days: 3, pais: true, idioma: true, tit: true, tz: true, sen: true, sue: false, loc: "Remote · Spain, Portugal" },
  { co: "Lumo Health", title: "Customer Success Manager – Remote (EMEA)", ats: "Ashby", days: 4, pais: true, idioma: true, tit: true, tz: true, sen: true, sue: true, loc: "Remote · EMEA" },
  { co: "Kelvin Robotics", title: "Customer Success Lead, Europe", ats: "Workable", days: 6, pais: true, idioma: true, tit: true, tz: true, sen: true, sue: false, loc: "Remote · Europe" },
  { co: "Quanta Billing", title: "Account Manager, EMEA", ats: "Greenhouse", days: 4, pais: true, idioma: true, tit: true, tz: true, sen: true, sue: false, loc: "Remote · EMEA" },
  { co: "Tilde Security", title: "Account Manager, Europe (US East overlap)", ats: "Ashby", days: 1, pais: true, idioma: true, tit: true, tz: false, sen: true, sue: true, loc: "Remote · Europe" },
  { co: "Orbe Learning", title: "Customer Success Manager (US only)", ats: "Greenhouse", days: 2, pais: false, idioma: true, tit: true, tz: false, sen: true, sue: true, loc: "Remote · US" },
  { co: "Prisma Docs", title: "Onboarding Specialist, Europe", ats: "Lever", days: 9, pais: true, idioma: true, tit: false, tz: true, sen: true, sue: false, loc: "Remote · Europe" },
  { co: "Vento Logistics", title: "CSM DACH (German required)", ats: "SmartRecruiters", days: 5, pais: true, idioma: false, tit: true, tz: true, sen: true, sue: false, loc: "Remote · Germany, Spain" },
  { co: "Cobre CRM", title: "Customer Success Manager", ats: "Personio", days: 22, pais: true, idioma: true, tit: true, tz: true, sen: true, sue: true, loc: "Remote · Spain" },
  { co: "Mareta Travel", title: "Customer Success Manager (hybrid, Barcelona)", ats: "Teamtailor", days: 3, pais: false, idioma: true, tit: true, tz: true, sen: true, sue: false, loc: "Hybrid · Barcelona" },
  { co: "Alba Studio", title: "Customer Success Manager", ats: "Teamtailor", days: 7, pais: true, idioma: true, tit: true, tz: true, sen: false, sue: false, loc: "Remote · Europe" },
  { co: "Nubo Analytics", title: "Customer Success Manager, EMEA", ats: "Greenhouse", days: 2, pais: true, idioma: true, tit: true, tz: true, sen: true, sue: true, dup: true, loc: "Remote · EMEA" },
  { co: "Hoja Apps", title: "Customer Support Lead", ats: "Recruitee", days: 3, pais: true, idioma: true, tit: false, tz: true, sen: true, sue: false, loc: "Remote · EU" },
  { co: "Faro CX", title: "Senior Customer Success Manager", ats: "Lever", days: 14, pais: true, idioma: true, tit: true, tz: true, sen: true, sue: true, loc: "Remote · Europe" },
  { co: "Pino Data", title: "Renewals Manager", ats: "Ashby", days: 8, pais: true, idioma: true, tit: false, tz: true, sen: true, sue: true, loc: "Remote · EMEA" },
  { co: "Sauce HR", title: "Customer Success Manager, Southern Europe", ats: "Workable", days: 2, pais: true, idioma: true, tit: true, tz: false, sen: true, sue: false, loc: "Remote · Spain, Italy" },
  { co: "Brezo Energy", title: "CSM (Remote, US East)", ats: "Greenhouse", days: 1, pais: false, idioma: true, tit: true, tz: false, sen: true, sue: true, loc: "Remote · US" },
  { co: "Glaciar Labs", title: "Implementation Manager", ats: "Breezy", days: 10, pais: true, idioma: true, tit: false, tz: true, sen: true, sue: false, loc: "Remote · Europe" },
  { co: "Ciervo Analytics", title: "Customer Success Associate", ats: "Workable", days: 5, pais: true, idioma: true, tit: true, tz: true, sen: false, sue: false, loc: "Remote · Iberia" },
];
// La misma fórmula que la hoja: país e idioma eliminan; título 40, zona 30, seniority 15, sueldo 15.
const pts = (o: Offer) => (!o.pais || !o.idioma ? 0 : (o.tit ? 40 : 0) + (o.tz ? 30 : 0) + (o.sen ? 15 : 0) + (o.sue ? 15 : 0));
const prio = (o: Offer) => (o.dup ? "DUP" : pts(o) === 0 ? "Descartada" : pts(o) >= 75 && o.days < 14 ? "A" : pts(o) >= 50 ? "B" : "C");
const A_LIST = OFFERS.filter((o) => prio(o) === "A");
const DANI = { ini: "DN", col: "#0f7b6c" };

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

const EJEMPLO = (style?: CSSProperties) => (
  <span style={{ position: "absolute", left: 40, top: 14, zIndex: 30, padding: "4px 10px", borderRadius: 999, background: "rgba(255,181,71,.2)", color: "#b45309", fontSize: 12, fontWeight: 800, letterSpacing: ".08em", ...style }}>
    CASO DE EJEMPLO · FICTICIO
  </span>
);

// ══════════════════════════════════════════════════════════
//  Google
// ══════════════════════════════════════════════════════════
type GResult = { dom: string; path: string; title: string; snip: string; date?: string; hl?: boolean; bad?: boolean };

function GoogleShell({ q, caret, t, tools, dateLabel, count, children, tab = "Todo" }: { q: ReactNode; caret?: boolean; t: number; tools?: boolean; dateLabel?: string; count?: string; children?: ReactNode; tab?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", fontSize: 14 }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 22, padding: "16px 24px 0" }}>
        <b style={{ fontSize: 24, letterSpacing: "-0.04em", marginTop: 6 }}>
          <span style={{ color: "#4285f4" }}>G</span>
          <span style={{ color: "#ea4335" }}>o</span>
          <span style={{ color: "#fbbc05" }}>o</span>
          <span style={{ color: "#4285f4" }}>g</span>
          <span style={{ color: "#34a853" }}>l</span>
          <span style={{ color: "#ea4335" }}>e</span>
        </b>
        <div style={{ flex: 1, maxWidth: 900, minHeight: 44, padding: "10px 20px", borderRadius: 24, border: "1px solid #dfe1e5", boxShadow: "0 1px 6px rgba(32,33,36,.18)", fontSize: 14, lineHeight: 1.5, fontFamily: "ui-monospace, Menlo, monospace", wordBreak: "break-word" }}>
          {q}
          {caret ? <Caret t={t} color="#1a73e8" /> : null}
        </div>
      </div>
      <div style={{ display: "flex", gap: 22, padding: "10px 0 0 128px", fontSize: 13, color: "#5f6368", borderBottom: "1px solid #ebebeb" }}>
        {["Todo", "Noticias", "Imágenes", "Vídeos", "Más"].map((x) => (
          <span key={x} style={{ paddingBottom: 8, borderBottom: x === tab ? "3px solid #1a73e8" : undefined, color: x === tab ? "#1a73e8" : undefined, fontWeight: x === tab ? 600 : 400 }}>
            {x}
          </span>
        ))}
        <span style={{ marginLeft: "auto", marginRight: 30, paddingBottom: 8, color: tools ? "#202124" : undefined, fontWeight: tools ? 600 : 400 }}>Herramientas</span>
      </div>
      {tools && (
        <div style={{ display: "flex", gap: 18, padding: "8px 0 8px 128px", fontSize: 13, color: "#5f6368", borderBottom: "1px solid #ebebeb" }}>
          <span>Todos los idiomas ▾</span>
          <span style={{ color: dateLabel && dateLabel !== "Cualquier fecha" ? "#1a73e8" : undefined, fontWeight: dateLabel && dateLabel !== "Cualquier fecha" ? 700 : 400 }}>{dateLabel ?? "Cualquier fecha"} ▾</span>
          <span>Todos los resultados ▾</span>
        </div>
      )}
      {count && <div style={{ padding: "8px 0 0 128px", fontSize: 12.5, color: "#70757a" }}>{count}</div>}
      <div style={{ position: "relative", padding: "6px 0 0 128px" }}>{children}</div>
    </div>
  );
}

function GItem({ r, p, style }: { r: GResult; p: number; style?: CSSProperties }) {
  if (p <= 0) return null;
  return (
    <div style={{ width: 640, padding: "8px 10px", margin: "2px 0 4px -10px", borderRadius: 10, background: r.hl ? "#fffaf0" : undefined, boxShadow: r.hl ? "inset 0 0 0 2px #ffb547" : undefined, opacity: r.bad ? 0.45 : 1, ...rise(p, 8), ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ width: 26, height: 26, borderRadius: "50%", background: "#f1f3f4", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 800, color: "#5f6368" }}>{r.dom[0].toUpperCase()}</span>
        <span style={{ lineHeight: 1.2 }}>
          <span style={{ fontSize: 13 }}>{r.dom}</span>
          <br />
          <span style={{ fontSize: 12, color: "#4d5156" }}>https://{r.dom} › {r.path}</span>
        </span>
      </div>
      <div style={{ color: G_BLUE, fontSize: 18, margin: "4px 0 2px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textDecoration: r.bad ? "line-through" : undefined }}>{r.title}</div>
      <div style={{ fontSize: 13, color: "#4d5156", lineHeight: 1.45 }}>
        {r.date && <span style={{ color: "#70757a" }}>{r.date} — </span>}
        {r.snip}
      </div>
    </div>
  );
}

const GH_RESULTS: GResult[] = [
  { dom: "job-boards.greenhouse.io", path: "nuboanalytics › jobs", title: "Job Application for Customer Success Manager, EMEA at Nubo Analytics", snip: "Remote — EMEA. You'll own a book of 40 mid-market accounts across Europe…", date: "hace 2 días" },
  { dom: "job-boards.eu.greenhouse.io", path: "quantabilling › jobs", title: "Account Manager, EMEA · Quanta Billing", snip: "Location: Remote (Spain, Portugal, Ireland, Netherlands). CET working hours…", date: "hace 4 días" },
  { dom: "boards.greenhouse.io", path: "orbelearning › jobs", title: "Customer Success Manager (US only) · Orbe Learning", snip: "Remote — United States only. Must be based in the US…", date: "hace 2 días", bad: true },
  { dom: "job-boards.greenhouse.io", path: "brezoenergy › jobs", title: "CSM (Remote, US East) · Brezo Energy", snip: "Remote — US East Coast hours (9am–5pm ET)…", date: "ayer", bad: true },
];

// ══════════════════════════════════════════════════════════
//  Hoja de cálculo (Excel del kit y Google Sheets)
// ══════════════════════════════════════════════════════════
function SheetShell({ tabs, active, cell, formula, children, file = "mercado-oculto-buscador.xlsx", google }: { tabs: string[]; active: string; cell: string; formula: ReactNode; children: ReactNode; file?: string; google?: boolean }) {
  const bar = google ? GS : XL;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: google ? "#fff" : bar, color: google ? INK : "#fff", borderBottom: google ? `1px solid ${LINE}` : undefined }}>
        <Glyph k="sheets" size={22} />
        <b>{file}</b>
        <span style={{ marginLeft: 18, display: "flex", gap: 14, opacity: 0.9, fontSize: 12 }}>
          {(google ? ["Archivo", "Editar", "Ver", "Insertar", "Formato", "Datos"] : ["Archivo", "Inicio", "Insertar", "Fórmulas", "Datos", "Ver"]).map((x) => (
            <span key={x}>{x}</span>
          ))}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", borderBottom: `1px solid ${LINE}`, height: 32, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12 }}>
        <span style={{ width: 70, textAlign: "center", borderRight: `1px solid ${LINE}`, lineHeight: "32px", fontWeight: 700 }}>{cell}</span>
        <span style={{ width: 36, textAlign: "center", color: MUTED, fontStyle: "italic" }}>fx</span>
        <span style={{ flex: 1, minWidth: 0, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", paddingRight: 10 }}>{formula}</span>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden", background: "#fff" }}>{children}</div>
      <div style={{ display: "flex", gap: 2, padding: "0 10px", height: 30, alignItems: "stretch", background: "#f6f6f8", borderTop: `1px solid ${LINE}` }}>
        {tabs.map((x) => (
          <span key={x} style={{ padding: "0 14px", display: "flex", alignItems: "center", fontWeight: x === active ? 800 : 500, color: x === active ? bar : MUTED, background: x === active ? "#fff" : undefined, borderBottom: x === active ? `3px solid ${bar}` : undefined }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}
const TABS = ["Instrucciones", "Criterios", "Generador X-ray", "Bolsas", "Ofertas", "Panel"];

const yes = (b: boolean) => <span style={{ color: b ? OK : BAD, fontWeight: 700 }}>{b ? "Sí" : "No"}</span>;
function PrioTag({ o }: { o: Offer }) {
  const p = prio(o);
  if (p === "DUP") return <Tag tone="bad">DUPLICADO</Tag>;
  if (p === "Descartada") return <Tag tone="mute">Descartada</Tag>;
  return <Tag tone={p === "A" ? "ok" : p === "B" ? "warn" : "mute"}>{p}</Tag>;
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="El mercado oculto: ofertas remotas que no ves en LinkedIn" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 250, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t < 5500)}>
        <div style={{ padding: "10px 16px", background: "#f1f3f4", display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="google" size={20} />
          <b>Búsquedas X-ray · una por ATS</b>
        </div>
        {[
          ["Greenhouse", "site:job-boards.greenhouse.io …", 23],
          ["Lever", "site:jobs.lever.co OR site:jobs.eu.lever.co …", 11],
          ["Ashby", "site:jobs.ashbyhq.com …", 9],
          ["Workable", "site:apply.workable.com …", 6],
        ].map(([n, q, c], i) => (
          <div key={n as string} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 16px", borderBottom: `1px solid ${LINE}`, ...rise(inn(t, 500 + i * 300, 400), 8) }}>
            <Glyph k={(n as string).toLowerCase() as GlyphKind} size={26} />
            <span style={{ flex: 1, minWidth: 0 }}>
              <b style={{ fontSize: 14 }}>{n}</b>
              <br />
              <code style={{ fontSize: 11.5, color: MUTED }}>{q} after:2026-11-27</code>
            </span>
            <Tag tone="info">{count(t, 800 + i * 300, 3500, 0, c as number)} nuevas</Tag>
          </div>
        ))}
      </div>
      <div style={box(660, 40, 5300, t >= 5500 && t < 11000)}>
        <div style={{ padding: "10px 16px", background: HIM, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="himalayas" size={20} />
          <b>Alertas y feeds</b>
          <span style={{ marginLeft: "auto", fontSize: 13 }}>País: Spain · UTC−1 a UTC+3</span>
        </div>
        {[
          ["himalayas", "Himalayas · alerta guardada", "Customer Success · Spain"],
          ["wwr", "We Work Remotely · feed .rss", "Sales and Marketing · Customer Support"],
          ["remotive", "Remotive · feed por categoría", "customer-service · sales"],
          ["alerts", "Alertas de Google · 3", "Greenhouse · Lever · Ashby"],
        ].map(([k, n, s], i) => (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 16px", borderBottom: `1px solid ${LINE}`, ...rise(inn(t, 5800 + i * 350, 400), 8) }}>
            <Glyph k={k as GlyphKind} size={26} />
            <span style={{ flex: 1, fontSize: 13 }}>
              <b>{n}</b>
              <br />
              <small style={{ color: MUTED }}>{s}</small>
            </span>
            <Tag tone="ok">✓ activa</Tag>
          </div>
        ))}
      </div>
      <div style={box(60, 310, 10800, t >= 11000 && t < 16500)}>
        <div style={{ padding: "10px 16px", background: XL, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="sheets" size={20} />
          <b>Ofertas · registro</b>
          <span style={{ marginLeft: "auto", fontSize: 13 }}>{count(t, 11200, 14500, 0, 20)} ofertas · 1 duplicada</span>
        </div>
        <Grid
          t={t}
          at={11300}
          every={240}
          rowH={34}
          font={12}
          cols={[
            { h: "Empresa", w: 130 },
            { h: "Título", w: 240 },
            { h: "Días", w: 50, align: "right" },
            { h: "Puntos", w: 60, align: "right" },
            { h: "Prio.", w: 80 },
          ]}
          rows={OFFERS.slice(0, 5).map((o) => [<b key="c">{o.co}</b>, o.title, o.days, pts(o), <PrioTag key="p" o={o} />])}
        />
      </div>
      <div style={box(660, 310, 16300, t >= 16500)}>
        <div style={{ padding: "10px 16px", background: "#0f9d8a", color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
          <b>Hoy · 5 candidaturas prioridad A</b>
          <span style={{ marginLeft: "auto", fontSize: 13 }}>vie. 4 dic.</span>
        </div>
        {A_LIST.map((o, i) => (
          <div key={o.co} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 16px", borderBottom: `1px solid ${LINE}`, fontSize: 13, ...rise(inn(t, 16700 + i * 350, 400), 8) }}>
            <span style={{ width: 22, height: 22, borderRadius: 6, border: `2px solid ${t > 18500 + i * 400 ? OK : "#cfcbe3"}`, background: t > 18500 + i * 400 ? OK : "#fff", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 12 }}>{t > 18500 + i * 400 ? "✓" : ""}</span>
            <b style={{ width: 130 }}>{o.co}</b>
            <span style={{ flex: 1, minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{o.title}</span>
            <Tag tone="ok">{pts(o)}</Tag>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 03 · Por qué fuera de LinkedIn ────────────────────────
function PorQue({ t }: SceneProps) {
  const ats = [
    { k: "greenhouse" as GlyphKind, n: "Greenhouse", d: "job-boards.greenhouse.io" },
    { k: "lever" as GlyphKind, n: "Lever", d: "jobs.lever.co" },
    { k: "ashby" as GlyphKind, n: "Ashby", d: "jobs.ashbyhq.com" },
    { k: "workable" as GlyphKind, n: "Workable", d: "apply.workable.com" },
  ];
  const flow = inn(t, 1500, 1400);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 40 }}>
        La oferta nace en el <em>portal de la empresa</em>
      </h2>
      {/* La empresa publica en su ATS; LinkedIn, si llega, es una copia. */}
      <div style={{ ...panel, left: 70, top: 150, width: 300, height: 220, padding: 20, ...pop(inn(t, 600, 500)) }}>
        <small style={{ color: C_ACC, fontWeight: 800, letterSpacing: ".1em" }}>EMPRESA (FICTICIA)</small>
        <b style={{ display: "block", fontSize: 22, marginTop: 4 }}>Nubo Analytics</b>
        <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Abre la vacante «Customer Success Manager, EMEA» en su sistema de selección.</p>
        <Tag tone="info" style={{ marginTop: 12 }}>Día 0</Tag>
      </div>
      <svg style={{ position: "absolute", left: 370, top: 250, overflow: "visible" }} width="140" height="10" aria-hidden>
        <path d="M0 5H130" stroke="#8d7dff" strokeWidth="3" strokeDasharray="6 6" pathLength={1} style={{ strokeDasharray: `${flow} 1` }} />
        <path d="M124 -1l10 6-10 6z" fill="#8d7dff" opacity={flow} />
      </svg>
      <div style={{ ...panel, left: 520, top: 130, width: 380, height: 280, padding: 18, ...pop(inn(t, 6500, 500)), ...ring(t > 6500 && t < 18000) }}>
        <small style={{ color: C_ACC, fontWeight: 800, letterSpacing: ".1em" }}>SU ATS PUBLICA LA OFERTA</small>
        <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
          {ats.map((a, i) => (
            <div key={a.n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 10, background: t > 12500 ? "#f6f5fb" : "#fff", border: `1px solid ${LINE}`, ...rise(inn(t, 7000 + i * 450, 400), 8) }}>
              <Glyph k={a.k} size={30} />
              <b style={{ width: 100 }}>{a.n}</b>
              <code style={{ fontSize: 13, color: t > 12500 ? C_ACC : MUTED, fontWeight: t > 12500 ? 700 : 400 }}>{a.d}</code>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 960, top: 150, width: 250, height: 200, padding: 18, opacity: 0.55 * inn(t, 3000, 600), filter: "grayscale(.6)" }}>
        <Glyph k="linkedin" size={30} />
        <b style={{ display: "block", fontSize: 17, marginTop: 8 }}>LinkedIn Empleos</b>
        <p style={{ margin: "6px 0 0", fontSize: 13.5, color: MUTED, lineHeight: 1.4 }}>Si llega, llega después y con Easy Apply abierto a todo el mundo.</p>
        <Tag tone="mute" style={{ marginTop: 10 }}>Copia</Tag>
      </div>
      <div style={{ ...panel, left: 240, top: 450, width: 800, padding: "18px 24px", ...rise(inn(t, 18000, 600), 16) }}>
        <small style={{ color: "#b45309", fontWeight: 800, letterSpacing: ".1em" }}>BÚSQUEDA X-RAY</small>
        <div style={{ fontFamily: "ui-monospace, Menlo, monospace", fontSize: 18, marginTop: 6 }}>
          <span style={{ color: C_ACC, fontWeight: 800 }}>site:job-boards.greenhouse.io</span> &quot;customer success manager&quot; remote
        </div>
        <p style={{ margin: "8px 0 0", fontSize: 14, color: MUTED }}>Google solo busca dentro de ese dominio: el portal donde la empresa recibe las candidaturas.</p>
      </div>
    </div>
  );
}

// ── 04 · Herramientas ─────────────────────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const JOBS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Buscar dentro de los ATS",
    at: 4500,
    pickAt: 8000,
    opts: [
      { k: "google", name: "Google + Alertas", plan: "Gratis" },
      { k: "bing", name: "Bing", plan: "Gratis" },
      { k: "hiringcafe", name: "HiringCafe", plan: "Gratis" },
    ],
    reason: "site:, OR, after: y alertas diarias por correo o RSS.",
  },
  {
    job: "Bolsas de empleo remoto",
    at: 11000,
    pickAt: 14500,
    opts: [
      { k: "himalayas", name: "Himalayas", plan: "Gratis · Plus 9 $/mes" },
      { k: "wwr", name: "We Work Remotely", plan: "Gratis, sin cuenta" },
      { k: "wellfound", name: "Wellfound", plan: "Gratis" },
    ],
    reason: "Cada oferta dice qué países y zonas horarias admite.",
  },
  {
    job: "Registrar y priorizar",
    at: 17500,
    pickAt: 20500,
    opts: [
      { k: "sheets", name: "Google Sheets", plan: "Gratis" },
      { k: "notion", name: "Notion", plan: "Free individual" },
      { k: "airtable", name: "Airtable", plan: "Free · 1.000 registros" },
    ],
    reason: "IMPORTFEED lee feeds RSS y abre el buscador del kit.",
  },
];

function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 trabajos · 3 candidatas · <em>elegimos la mejor</em>
      </h2>
      {JOBS.map((j, ji) => (
        <div key={j.job} style={{ ...panel, left: 60 + ji * 395, top: 150, width: 370, height: 400, padding: 18, ...rise(inn(t, j.at - 300, 500), 20), opacity: t < j.at - 300 ? 0.12 : 1 }}>
          <small style={{ color: C_ACC, fontWeight: 800, letterSpacing: ".08em" }}>TRABAJO {ji + 1}</small>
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
      <div style={{ position: "absolute", left: 0, right: 0, top: 580, textAlign: "center", ...pop(inn(t, 22500, 500)) }}>
        <span style={{ padding: "10px 22px", borderRadius: 999, background: OK, color: "#fff", fontWeight: 800, fontSize: 18 }}>Coste del challenge: 0 €</span>
      </div>
    </div>
  );
}

// ── 05 · Enlaces y cuentas ────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number }[] = [
    { k: "alerts", name: "Alertas de Google (tu cuenta)", url: "google.com/alerts", plan: "Gratis", at: 3500 },
    { k: "himalayas", name: "Himalayas · perfil", url: "himalayas.app/signup", plan: "Gratis", at: 6500 },
    { k: "wellfound", name: "Wellfound · perfil remoto", url: "wellfound.com/candidates/remote", plan: "Gratis", at: 9000 },
    { k: "wwr", name: "We Work Remotely · feeds", url: "weworkremotely.com", plan: "Sin cuenta", at: 14000 },
    { k: "remotive", name: "Remotive · feeds", url: "remotive.com/remote-jobs/rss-feed", plan: "Sin cuenta", at: 15500 },
    { k: "sheets", name: "Hoja nueva", url: "sheets.new", plan: "Gratis", at: 17000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 820, height: 560, padding: "22px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C_ACC, fontWeight: 800, letterSpacing: ".1em" }}>PREPARACIÓN · ENLACES Y CUENTAS</small>
        <h3 style={{ margin: "6px 0 14px", fontSize: 28, letterSpacing: "-0.02em" }}>Abre estas 6 pestañas</h3>
        <div style={{ display: "grid", gap: 10 }}>
          {rows.map((r, i) => {
            const done = t > r.at + 800;
            return (
              <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 16px", borderRadius: 14, border: `1px solid ${t >= r.at && t < r.at + 2500 ? "#ffb547" : LINE}`, background: done ? "#f4fbf9" : "#fff", ...rise(inn(t, 400 + i * 220, 400), 10) }}>
                <span style={{ width: 26, height: 26, borderRadius: 8, border: `2px solid ${done ? OK : "#cfcbe3"}`, background: done ? OK : "#fff", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{done ? "✓" : ""}</span>
                <Glyph k={r.k} size={34} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ fontSize: 16 }}>{r.name}</b>
                  <br />
                  <code style={{ fontSize: 13, color: C_ACC }}>{r.url}</code>
                </span>
                <Tag tone="ok">{r.plan}</Tag>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 910, top: 120, width: 310, padding: 20, ...pop(inn(t, 9500, 500)) }}>
        <b style={{ fontSize: 16 }}>Wellfound · preferencias</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12, fontSize: 13.5 }}>
          {[
            ["Solo remoto", true],
            ["Zona horaria: UTC+1", true],
            ["Abierto a horario de EE. UU.", false],
          ].map(([x, on], i) => (
            <div key={x as string} style={{ display: "flex", alignItems: "center", gap: 10, ...rise(inn(t, 10200 + i * 500, 400), 8) }}>
              <Toggle on={!!on && t > 10600 + i * 500} />
              <span>{x}</span>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED }}>Lo usan las ofertas para enseñarte solo lo que encaja.</small>
      </div>
      <Cursor
        t={t}
        path={[
          [2600, [700, 640]],
          [3400, [560, 185]],
          [6300, [560, 252]],
          [8800, [560, 318]],
          [13800, [560, 385]],
          [15300, [560, 452]],
          [16800, [560, 518]],
          [18500, [720, 640]],
        ]}
        clicks={[3500, 6500, 9000, 14000, 15500, 17000]}
      />
    </div>
  );
}

// ── 06 · El kit de descargables ───────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "mercado-oculto-buscador.xlsx", use: "Genera tus X-ray, las abre en Google y puntúa ofertas.", at: 3500 },
  { ext: "MD", color: "#3d3950", file: "chuleta-xray-ats.md", use: "12 ATS, operadores y 24 búsquedas listas por perfil.", at: 8500 },
  { ext: "CSV", color: "#00897b", file: "directorio-bolsas-remotas.csv", use: "16 bolsas con su filtro de ubicación, feed y alertas.", at: 10000 },
  { ext: "OPML", color: "#e8710a", file: "feeds-empleo-remoto.opml", use: "Todos los feeds de un clic en Feedly o Inoreader.", at: 11500 },
  { ext: "DOCX", color: "#2b579a", file: "guia-leer-ofertas-remotas.docx", use: "Ubicación, contratación, solape horario y trampas.", at: 14000 },
  { ext: "MD", color: C_ACC, file: "plan-mercado-oculto.md", use: "Tu plan de búsqueda para rellenar hoy.", at: 16000 },
];

function FileIcon({ ext, color, size = 54 }: { ext: string; color: string; size?: number }) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 50 60" aria-hidden style={{ flex: "none" }}>
      <path d="M4 2h30l12 12v42a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fff" stroke="#d6d3e6" strokeWidth="2" />
      <path d="M34 2v12h12" fill="#eeedf5" stroke="#d6d3e6" strokeWidth="2" />
      <rect x="0" y="32" width="40" height="16" rx="3" fill={color} />
      <text x="20" y="44" textAnchor="middle" fontSize={ext.length > 3 ? 8.5 : 10} fontWeight="800" fill="#fff">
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
              <span style={{ display: "inline-block", marginTop: 10, color: C_ACC, fontWeight: 700, fontSize: 13 }}>↓ Descargar</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── 07 · Criterios ────────────────────────────────────────
function Criterios({ t }: SceneProps) {
  const T = (s: string, at: number) => (t < at ? "" : typed(s, t, at, 30));
  const rows: { r: number; k: string; v: ReactNode; head?: boolean; grp?: "tit" | "reg" | "exc" | "misc" }[] = [
    { r: 4, k: "Títulos (en inglés, como se publican)", v: "", head: true },
    { r: 5, k: "Título 1", v: T("customer success manager", 10500), grp: "tit" },
    { r: 6, k: "Título 2", v: T("customer success lead", 11500), grp: "tit" },
    { r: 7, k: "Título 3", v: T("account manager", 12400), grp: "tit" },
    { r: 10, k: "Región (palabras de la oferta)", v: "", head: true },
    { r: 11, k: "Región 1 · 2 · 3 · 4", v: T("EMEA · Europe · Spain · CET", 16000), grp: "reg" },
    { r: 15, k: "Descarto (signo menos)", v: "", head: true },
    { r: 16, k: "Excluir 1 · 2 · 3", v: T('"US only" · "United States only" · hybrid', 21500), grp: "exc" },
    { r: 21, k: "Sueldo mínimo (€ brutos/año)", v: t > 18000 ? "50.000" : "", grp: "misc" },
    { r: 22, k: "Mi zona horaria (UTC)", v: t > 18500 ? "+1" : "", grp: "misc" },
    { r: 23, k: "Días hacia atrás (after:)", v: "7", grp: "misc" },
  ];
  const hl = (g?: string) => (g === "tit" && t >= 10500 && t < 16000) || (g === "reg" && t >= 16000 && t < 21500) || (g === "exc" && t >= 21500) || (g === "misc" && t >= 17500 && t < 21500);
  const cell = t < 16000 ? "C5" : t < 21500 ? "C11" : "C16";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={800} h={600} url="mercado-oculto-buscador.xlsx · Criterios" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell tabs={TABS} active="Criterios" cell={cell} formula={t < 16000 ? "customer success manager" : t < 21500 ? "EMEA" : "US only"}>
          <div style={{ display: "grid", gridTemplateColumns: "34px 330px 1fr", fontSize: 13 }}>
            {rows.map((x) => {
              const on = hl(x.grp);
              return (
                <div key={x.r} style={{ display: "contents" }}>
                  <span style={{ height: 34, display: "grid", placeItems: "center", color: "#9a96ad", background: "#faf9fd", borderBottom: `1px solid ${LINE}` }}>{x.r}</span>
                  <span style={{ height: 34, display: "flex", alignItems: "center", padding: "0 10px", borderBottom: `1px solid ${LINE}`, fontWeight: x.head ? 800 : 400, color: x.head ? "#1f4e79" : INK, background: on ? "#fffaf0" : undefined }}>{x.k}</span>
                  <span style={{ height: 34, display: "flex", alignItems: "center", padding: "0 10px", borderBottom: `1px solid ${LINE}`, background: x.head ? "#fff" : INPUT_BG, fontWeight: 700, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12.5, boxShadow: on ? "inset 0 0 0 2px #e08a00" : undefined }}>{x.v}</span>
                </div>
              );
            })}
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 890, top: 96, width: 330, padding: 20, ...rise(inn(t, 4500, 500), 16) }}>
        <small style={{ color: "#b45309", fontWeight: 800, letterSpacing: ".1em", fontSize: 11.5 }}>CASO DE EJEMPLO (INVENTADO)</small>
        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "8px 0 6px" }}>
          <Avatar p={DANI} size={40} />
          <span>
            <b style={{ fontSize: 19 }}>Dani Navas</b>
            <br />
            <small style={{ color: MUTED }}>Valencia · UTC+1</small>
          </span>
        </div>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Customer Success Manager, 6 años en SaaS B2B. Inglés C1. Busca remoto en una empresa internacional.</p>
      </div>
      <div style={{ ...panel, left: 890, top: 316, width: 330, padding: 20, ...rise(inn(t, 16000, 500), 16) }}>
        <b style={{ fontSize: 15 }}>Su ventana horaria</b>
        <svg width="290" height="70" viewBox="0 0 290 70" style={{ marginTop: 10 }} aria-hidden>
          {Array.from({ length: 9 }, (_, i) => i - 4).map((u, i) => {
            const ok = u >= -1 && u <= 3;
            return (
              <g key={u} transform={`translate(${i * 32} 0)`}>
                <rect x="1" y="10" width="28" height="30" rx="6" fill={ok ? "#0f9d8a" : "#eceaf4"} opacity={ok ? 0.25 + 0.75 * inn(t, 16500 + i * 120, 300) : 1} />
                <text x="15" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill={ok ? "#fff" : MUTED}>
                  {u > 0 ? `+${u}` : u}
                </text>
                {u === 1 && <path d="M15 46l-5 8h10z" fill="#b45309" />}
              </g>
            );
          })}
          <text x="145" y="68" textAnchor="middle" fontSize="11" fill={MUTED}>
            UTC −1 a +3 · Valencia = +1
          </text>
        </svg>
      </div>
      <Rule t={t} at={21800} until={26000} label="La regla" style={{ left: 890, bottom: 70, maxWidth: 330 }}>
        Si no puedes trabajar legalmente en ese país, no es tu oferta, por muy remota que sea.
      </Rule>
      <Turn t={t} at={22500} min={4} />
    </div>
  );
}

// ── 08 · Anatomía de una X-ray ────────────────────────────
function XrayAnatomia({ t }: SceneProps) {
  const parts: { at: number; txt: string; c: string; label: string; note: string }[] = [
    { at: 4000, txt: "site:job-boards.greenhouse.io", c: C_ACC, label: "Dónde", note: "Dominio del ATS. Sin espacio tras «:»" },
    { at: 9000, txt: '("customer success manager" OR "account manager")', c: "#0b7a6b", label: "Qué", note: "Comillas = frase exacta. OR en mayúsculas" },
    { at: 14500, txt: "remote (EMEA OR Europe OR Spain OR CET)", c: "#b45309", label: "Para quién", note: "Las palabras que usa la oferta" },
    { at: 19500, txt: '-"US only" -hybrid', c: BAD, label: "Fuera", note: "El menos pegado a la palabra" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 50 }}>
        Una X-ray, <em>pieza a pieza</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 150, width: 1160, padding: "22px 26px", ...rise(inn(t, 600, 500), 16) }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 19, lineHeight: 1.5, minHeight: 64 }}>
          {parts.map((p) => {
            const s = typed(p.txt, t, p.at, 40);
            if (!s) return null;
            const active = t >= p.at && t < p.at + 5000;
            return (
              <span key={p.txt} style={{ padding: "2px 8px", borderRadius: 8, background: active ? `${p.c}18` : "transparent", color: p.c, fontWeight: 700, boxShadow: active ? `inset 0 0 0 2px ${p.c}` : undefined }}>
                {s}
              </span>
            );
          })}
          {t < 24000 && <Caret t={t} color="#1a73e8" />}
        </div>
      </div>
      {parts.map((p, i) => (
        <div key={p.label} style={{ ...panel, left: 60 + i * 295, top: 330, width: 275, height: 170, padding: 18, ...pop(inn(t, p.at + 600, 500)), ...ring(t >= p.at && t < p.at + 5000) }}>
          <span style={{ width: 34, height: 34, borderRadius: 10, background: p.c, color: "#fff", fontWeight: 800, display: "grid", placeItems: "center" }}>{i + 1}</span>
          <b style={{ display: "block", fontSize: 20, marginTop: 10 }}>{p.label}</b>
          <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.4, color: "#3d3950" }}>{p.note}</p>
        </div>
      ))}
      <div style={{ position: "absolute", left: 60, top: 530, width: 1160, display: "flex", gap: 14, ...rise(inn(t, 22000, 500), 12) }}>
        {[
          ["✓", "site:jobs.lever.co", OK],
          ["✕", "site: jobs.lever.co", BAD],
          ["✓", '-"US only"', OK],
          ["✕", '- "US only"', BAD],
          ["✓", "A OR B", OK],
          ["✕", "A or B", BAD],
        ].map(([k, x, c]) => (
          <span key={x} style={{ flex: 1, padding: "10px 12px", borderRadius: 12, background: "rgba(255,255,255,.08)", border: `1px solid ${c}`, color: "#fff", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 14 }}>
            <b style={{ color: c, marginRight: 6 }}>{k}</b>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── 09 · Greenhouse en Google ─────────────────────────────
function XrayGreenhouse({ t }: SceneProps) {
  const q = t < 6500 ? typed("(site:job-boards.greenhouse.io OR site:boards.greenhouse.io) ", t, 1200, 34) : XRAY_GREENHOUSE;
  const withAfter = t >= 15500;
  const tools = t >= 12500;
  const dateLabel = t >= 13800 && t < 15500 ? "Última semana" : "Cualquier fecha";
  const res = t >= 7200;
  const filtered = t >= 19000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={610} url="google.com/search" style={rise(inn(t, 0, 500), 24)}>
        <GoogleShell
          t={t}
          caret={t < 6500 || (t >= 15500 && t < 17500)}
          q={
            <>
              {q}
              {withAfter && <span style={{ color: G_GREEN, fontWeight: 800 }}> {typed("after:2026-11-27", t, 15600, 18)}</span>}
            </>
          }
          tools={tools}
          dateLabel={dateLabel}
          count={res ? (filtered ? "Aproximadamente 23 resultados" : "Aproximadamente 214 resultados") : undefined}
        >
          {res &&
            GH_RESULTS.map((r, i) => (
              <GItem key={r.title} r={{ ...r, hl: filtered && !r.bad && i < 2 }} p={inn(t, 7400 + i * 350, 400)} />
            ))}
          {tools && t >= 13000 && t < 15500 && (
            <div style={{ position: "absolute", left: 250, top: -6, width: 200, borderRadius: 8, background: "#fff", boxShadow: "0 4px 18px rgba(0,0,0,.2)", padding: "6px 0", fontSize: 13, zIndex: 3, ...rise(inn(t, 13000, 250), 6) }}>
              {["Cualquier fecha", "Última hora", "Últimas 24 horas", "Última semana", "Último mes", "Último año", "Intervalo personalizado…"].map((x) => (
                <div key={x} style={{ padding: "6px 14px", background: x === "Última semana" && t > 13500 ? "#e8f0fe" : undefined, fontWeight: x === "Última semana" && t > 13500 ? 700 : 400 }}>
                  {x}
                </div>
              ))}
            </div>
          )}
        </GoogleShell>
      </AppWindow>
      <div style={{ ...panel, left: 860, top: 330, width: 340, padding: 18, ...rise(inn(t, 9000, 500), 14) }}>
        <b style={{ fontSize: 15 }}>Lo que ves aquí y no en LinkedIn</b>
        <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>La oferta en el portal de la empresa, con el formulario que lee su equipo de selección.</p>
        {t > 10500 && (
          <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Tag tone="ok">2 encajan</Tag>
            <Tag tone="bad">2 solo EE. UU.</Tag>
          </div>
        )}
      </div>
      <div style={{ ...panel, left: 860, top: 505, width: 340, padding: 18, ...rise(inn(t, 16500, 500), 14) }}>
        <small style={{ color: G_GREEN, fontWeight: 800, letterSpacing: ".08em" }}>MEJOR QUE EL MENÚ</small>
        <p style={{ margin: "4px 0 0", fontSize: 14, lineHeight: 1.4 }}>
          <code style={{ color: G_GREEN, fontWeight: 800 }}>after:2026-11-27</code> viaja dentro del enlace. La hoja lo recalcula cada día.
        </p>
      </div>
      <Cursor
        t={t}
        path={[
          [11800, [700, 640]],
          [12400, [1180, 145]],
          [13200, [560, 185]],
          [13700, [560, 260]],
          [14500, [700, 400]],
        ]}
        clicks={[12500, 13300, 13800]}
      />
      <Keys t={t} at={6400} label="⌘ V" x={640} y={420} />
    </div>
  );
}

// ── 10 · Lever y Ashby ────────────────────────────────────
function XrayLeverAshby({ t }: SceneProps) {
  const lever: GResult[] = [
    { dom: "jobs.eu.lever.co", path: "ferrumpay", title: "Ferrum Pay - Senior Customer Success Manager (Spain or Portugal)", snip: "Remote · Spain, Portugal · Customer Success · Full-time", date: "hace 3 días", hl: true },
    { dom: "jobs.lever.co", path: "faro-cx", title: "Faro CX - Senior Customer Success Manager", snip: "Remote · Europe · Customer Success…", date: "hace 14 días" },
  ];
  const ashby: GResult[] = [
    { dom: "jobs.ashbyhq.com", path: "lumohealth", title: "Customer Success Manager – Remote (EMEA) @ Lumo Health", snip: "Location: Remote — EMEA · Employment type: Full time…", date: "hace 4 días", hl: true },
    { dom: "jobs.ashbyhq.com", path: "tildesecurity", title: "Account Manager, Europe @ Tilde Security", snip: "Remote — Europe. 4h overlap with US Eastern time required…", date: "ayer" },
  ];
  const showAshby = t >= 6000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={580} h={470} url="google.com/search" style={rise(inn(t, 0, 500), 24)}>
        <GoogleShell t={t} q={<span style={{ fontSize: 12 }}>(site:jobs.lever.co OR site:jobs.eu.lever.co) (&quot;customer success manager&quot; OR …) remote (EMEA OR Europe OR Spain)</span>} count="Ofertas de Lever">
          <div style={{ transform: "scale(.82)", transformOrigin: "-130px 0" }}>
            {lever.map((r, i) => (
              <GItem key={r.title} r={r} p={inn(t, 1200 + i * 400, 400)} />
            ))}
          </div>
        </GoogleShell>
      </AppWindow>
      <AppWindow x={660} y={24} w={580} h={470} url="google.com/search" style={{ ...rise(inn(t, 6000, 500), 24), opacity: showAshby ? 1 : 0 }}>
        <GoogleShell t={t} q={<span style={{ fontSize: 12 }}>site:jobs.ashbyhq.com (&quot;customer success manager&quot; OR …) remote (EMEA OR Europe OR Spain) -&quot;US only&quot;</span>} count="Ofertas de Ashby">
          <div style={{ transform: "scale(.82)", transformOrigin: "-130px 0" }}>
            {ashby.map((r, i) => (
              <GItem key={r.title} r={r} p={inn(t, 7000 + i * 400, 400)} />
            ))}
          </div>
        </GoogleShell>
      </AppWindow>
      <div style={{ ...panel, left: 40, top: 520, width: 760, padding: "16px 22px", ...rise(inn(t, 11500, 500), 14), ...ring(t > 11500 && t < 17500) }}>
        <b style={{ fontSize: 16 }}>Una búsqueda por ATS</b>
        <div style={{ display: "flex", gap: 12, marginTop: 10, alignItems: "center", fontSize: 14 }}>
          <span style={{ padding: "8px 12px", borderRadius: 10, background: "#fdecea", color: "#b3261e", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12.5, textDecoration: "line-through" }}>site:greenhouse OR site:lever OR site:ashby OR … 5 títulos … 4 regiones</span>
          <span style={{ fontSize: 22 }}>→</span>
          <span style={{ padding: "8px 12px", borderRadius: 10, background: "#e7f6f3", color: "#0b7a6b", fontWeight: 700 }}>4 búsquedas cortas</span>
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>Google recorta las búsquedas muy largas (el límite conocido es de 32 palabras, operadores incluidos).</small>
      </div>
      <div style={{ ...panel, left: 830, top: 520, width: 410, padding: "16px 20px", ...rise(inn(t, 17500, 500), 14) }}>
        <b style={{ fontSize: 15 }}>Solicita en la oferta original</b>
        <p style={{ margin: "6px 0 0", fontSize: 13.5, color: "#3d3950", lineHeight: 1.4 }}>«Apply for this job» del ATS: tu CV llega sin intermediarios.</p>
      </div>
      <Cursor t={t} path={[[17000, [400, 300]], [17800, [1000, 210]], [19500, [1000, 210]]]} clicks={[18200]} />
    </div>
  );
}

// ── 11 · Más ATS y el generador ───────────────────────────
const ATS_ROWS: { ats: string; site: string; k: GlyphKind; at: number; n: number }[] = [
  { ats: "Greenhouse", site: "(site:job-boards.greenhouse.io OR site:boards.greenhouse.io)", k: "greenhouse", at: 0, n: 23 },
  { ats: "Lever", site: "(site:jobs.lever.co OR site:jobs.eu.lever.co)", k: "lever", at: 0, n: 11 },
  { ats: "Ashby", site: "site:jobs.ashbyhq.com", k: "ashby", at: 0, n: 9 },
  { ats: "Workable", site: "site:apply.workable.com", k: "workable", at: 1000, n: 6 },
  { ats: "SmartRecruiters", site: "site:jobs.smartrecruiters.com", k: "ats", at: 4500, n: 4 },
  { ats: "Teamtailor", site: "site:teamtailor.com", k: "ats", at: 5200, n: 5 },
  { ats: "Personio", site: "(site:jobs.personio.com OR site:jobs.personio.de)", k: "ats", at: 5900, n: 3 },
  { ats: "Recruitee", site: "site:recruitee.com", k: "ats", at: 6600, n: 2 },
  { ats: "Breezy", site: "site:breezy.hr", k: "ats", at: 7300, n: 2 },
];
function XrayMasAts({ t }: SceneProps) {
  const rewrite = t >= 10500 && t < 15500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={600} url="mercado-oculto-buscador.xlsx · Generador X-ray" style={rise(inn(t, 0, 500), 24)}>
        <SheetShell
          tabs={TABS}
          active="Generador X-ray"
          cell="C5"
          formula={<span>=B5&amp;&quot; &quot;&amp;Criterios!$E$10&amp;&quot; remote &quot;&amp;Criterios!$E$14&amp;&quot; &quot;&amp;Criterios!$E$19</span>}
        >
          <Grid
            t={t}
            at={300}
            every={120}
            rowH={46}
            font={12}
            numbers
            firstRow={5}
            hl={rewrite ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : undefined}
            cols={[
              { h: "ATS", w: 140 },
              { h: "B · site:", w: 330 },
              { h: "C · Búsqueda (se escribe sola)", w: 430 },
              { h: "D · Enlace", w: 150 },
            ]}
            rows={ATS_ROWS.map((r) => [
              <span key="a" style={{ display: "flex", gap: 8, alignItems: "center", opacity: inn(t, r.at, 300) }}>
                <Glyph k={r.k} size={22} />
                <b>{r.ats}</b>
              </span>,
              <code key="s" style={{ fontSize: 11.5, opacity: inn(t, r.at, 300) }}>{r.site}</code>,
              <code key="q" style={{ fontSize: 11, color: rewrite ? "#b45309" : MUTED, opacity: inn(t, r.at + 200, 300) }}>
                {r.site.slice(0, 22)}… (&quot;customer success manager&quot; OR …) remote (EMEA OR …) -&quot;US only&quot;
              </code>,
              <span key="l" style={{ color: "#1a73e8", textDecoration: "underline", fontWeight: 700, opacity: inn(t, r.at + 300, 300) }}>Abrir en Google</span>,
            ])}
          />
        </SheetShell>
      </AppWindow>
      <Rule t={t} at={12000} until={16000} label="Cambias un título" style={{ left: 880, bottom: 150 }}>
        Criterios › C5 y se reescriben las nueve búsquedas, con su after: de hace 7 días.
      </Rule>
      <Toast t={t} at={17000} until={22000} x={600} y={560} tone="ok">
        ✓ Greenhouse 23 · Lever 11 · Ashby 9 nuevas esta semana
      </Toast>
      <Turn t={t} at={16200} min={7} />
    </div>
  );
}

// ── 12 · Alertas de Google ────────────────────────────────
function FechaAlertas({ t }: SceneProps) {
  const opts = t >= 5500;
  const deliver = t >= 11500 ? (t >= 13000 ? "Feed RSS" : "dani.navas@ejemplo.com") : "dani.navas@ejemplo.com";
  const created = t >= 15500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={760} h={610} url="google.com/alerts" style={rise(inn(t, 0, 500), 24)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", fontSize: 14, padding: "18px 40px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Glyph k="alerts" size={30} />
            <b style={{ fontSize: 24, fontWeight: 400 }}>Alertas</b>
          </div>
          <small style={{ color: "#5f6368" }}>Recibe un aviso cuando haya contenido nuevo interesante en la Web</small>
          <div style={{ marginTop: 14, padding: "10px 14px", borderRadius: 4, border: "1px solid #dadce0", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12, lineHeight: 1.5, minHeight: 60, boxShadow: t < 5500 ? "0 0 0 2px #1a73e8" : undefined }}>
            {typed(XRAY_GREENHOUSE, t, 1000, 120)}
            {t < 5000 && <Caret t={t} color="#1a73e8" />}
          </div>
          {opts && (
            <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "150px 1fr", rowGap: 9, fontSize: 13.5, ...rise(inn(t, 5600, 400), 8) }}>
              {[
                ["Frecuencia", "Como máximo una vez al día", 6500],
                ["Fuentes", "Automático", 0],
                ["Idioma", "Inglés", 0],
                ["Región", "Cualquier región", 0],
                ["Cantidad", "Todos los resultados", 9000],
                ["Enviar a", deliver, 11800],
              ].map(([k, v, at]) => {
                const on = (at as number) > 0 && t >= (at as number) && t < (at as number) + 3000;
                return (
                  <div key={k as string} style={{ display: "contents" }}>
                    <span style={{ color: "#5f6368", alignSelf: "center" }}>{k}</span>
                    <span style={{ padding: "5px 10px", border: "1px solid #dadce0", borderRadius: 4, width: 300, boxShadow: on ? "0 0 0 2px #1a73e8" : undefined, fontWeight: on ? 700 : 400 }}>{v} ▾</span>
                  </div>
                );
              })}
            </div>
          )}
          <span style={{ display: "inline-block", marginTop: 14, padding: "8px 18px", borderRadius: 4, background: "#1a73e8", color: "#fff", fontWeight: 600, transform: `scale(${t >= 15000 && t < 15300 ? 0.92 : 1})` }}>Crear alerta</span>
          <span style={{ marginLeft: 12, color: "#1a73e8" }}>{opts ? "Ocultar opciones ▴" : "Mostrar opciones ▾"}</span>
          {created && (
            <div style={{ marginTop: 14, borderTop: "1px solid #eee", paddingTop: 10, ...rise(inn(t, 15500, 400), 8) }}>
              <b style={{ fontSize: 13 }}>Mis alertas (3)</b>
              {["Greenhouse · CSM · EMEA", "Lever · CSM · EMEA", "Ashby · CSM · EMEA"].map((x, i) => (
                <div key={x} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: 13, borderBottom: "1px solid #f1f1f1", ...rise(inn(t, 15700 + i * 600, 300), 6) }}>
                  <span>{x}</span>
                  <span style={{ color: "#e8710a", fontWeight: 700 }}>RSS</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 830, top: 96, width: 400, padding: 20, ...rise(inn(t, 17000, 500), 14), ...ring(t > 17000 && t < 22000) }}>
        <small style={{ color: "#b45309", fontWeight: 800, letterSpacing: ".1em" }}>RED DE SEGURIDAD, NO BUSCADOR</small>
        <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
          {[
            ["Búsqueda manual + after:", 23, OK],
            ["Alerta (una semana)", 9, "#e8710a"],
          ].map(([k, n, c], i) => (
            <div key={k as string} style={{ ...rise(inn(t, 17500 + i * 400, 400), 8) }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5 }}>
                <span>{k}</span>
                <b>{n}</b>
              </div>
              <div style={{ height: 10, borderRadius: 5, background: "#eceaf4", marginTop: 4 }}>
                <div style={{ height: 10, borderRadius: 5, width: `${((n as number) / 23) * 100 * inn(t, 17800 + i * 400, 800)}%`, background: c as string }} />
              </div>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Cifras del ejemplo. Las alertas indexan menos: úsalas para no perderte nada entre búsqueda y búsqueda.</small>
      </div>
      <div style={{ ...panel, left: 830, top: 400, width: 400, padding: 20, ...rise(inn(t, 12000, 500), 14) }}>
        <b style={{ fontSize: 15 }}>Gmail › filtro</b>
        <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>
          De: <code>googlealerts-noreply@google.com</code> → etiqueta <Tag tone="info">Empleo · X-ray</Tag>
        </p>
      </div>
      <Cursor
        t={t}
        path={[
          [5000, [300, 640]],
          [5400, [480, 410]],
          [6300, [400, 282]],
          [8800, [400, 390]],
          [11600, [400, 418]],
          [14800, [130, 480]],
          [16000, [300, 640]],
        ]}
        clicks={[5500, 6500, 9000, 11800, 13000, 15000]}
      />
      <Turn t={t} at={22200} min={3} />
    </div>
  );
}

// ── 13 · El enlace JSON de cada empresa ──────────────────
function ApiEmpresas({ t }: SceneProps) {
  const url1 = "job-boards.greenhouse.io/nuboanalytics/jobs/4810235";
  const url2 = "boards-api.greenhouse.io/v1/boards/nuboanalytics/jobs";
  const json = t >= 11000;
  const find = t >= 17000;
  const lines: [string, boolean?][] = [
    ['{ "jobs": [', false],
    ['  { "title": "Customer Success Manager, EMEA",', false],
    ['    "location": { "name": "Remote - EMEA" },', true],
    ['    "updated_at": "2026-12-02T09:14:00+01:00",', false],
    ['    "absolute_url": "https://job-boards.greenhouse.io/nuboanalytics/jobs/4810235" },', false],
    ['  { "title": "Solutions Engineer",', false],
    ['    "location": { "name": "Remote - Spain" },', true],
    ['    "updated_at": "2026-11-29T16:40:00+01:00", … },', false],
    ['  { "title": "Data Analyst",', false],
    ['    "location": { "name": "Dublin, Ireland" }, … }', false],
    ["], \"meta\": { \"total\": 14 } }", false],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={800} h={610} url={json ? url2 : url1} style={rise(inn(t, 0, 500), 24)}>
        {!json ? (
          <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: "26px 36px" }}>
            <small style={{ color: MUTED }}>Nubo Analytics · empresa ficticia</small>
            <h3 style={{ margin: "4px 0 6px", fontSize: 26 }}>Customer Success Manager, EMEA</h3>
            <span style={{ color: MUTED }}>Remote — EMEA</span>
            <div style={{ display: "grid", gap: 8, marginTop: 20 }}>
              {[90, 76, 84, 60, 70].map((w, i) => (
                <i key={i} style={{ display: "block", height: 10, width: `${w}%`, borderRadius: 5, background: "#eceaf4" }} />
              ))}
            </div>
            <span style={{ display: "inline-block", marginTop: 22, padding: "10px 20px", borderRadius: 6, background: "#1f6f5c", color: "#fff", fontWeight: 700 }}>Apply for this job</span>
            <div style={{ position: "absolute", left: 36, right: 36, top: 330, padding: 16, borderRadius: 12, background: "#f6f5fb", ...rise(inn(t, 5200, 500), 10) }}>
              <b style={{ fontSize: 14 }}>La dirección lo dice todo</b>
              <div style={{ fontFamily: "ui-monospace, Menlo, monospace", fontSize: 15, marginTop: 8 }}>
                <span style={{ color: C_ACC, fontWeight: 800 }}>job-boards.greenhouse.io</span>/<span style={{ background: "#fff4dc", color: "#b45309", fontWeight: 800, padding: "0 4px", borderRadius: 4 }}>nuboanalytics</span>/jobs/4810235
              </div>
              <div style={{ display: "flex", gap: 20, marginTop: 8, fontSize: 13, color: MUTED }}>
                <span>↑ el ATS</span>
                <span style={{ marginLeft: 120 }}>↑ el nombre de la empresa en el ATS</span>
              </div>
            </div>
          </div>
        ) : (
          <pre style={{ position: "absolute", inset: 0, margin: 0, padding: "18px 22px", background: "#fafafa", color: "#24292f", fontSize: 13.5, lineHeight: 1.7, fontFamily: "ui-monospace, Menlo, monospace", whiteSpace: "pre-wrap" }}>
            {lines.map(([l, hit], i) => {
              const p = inn(t, 11400 + i * 160, 300);
              const lit = find && hit;
              return (
                <div key={i} style={{ opacity: p, background: lit ? "#fff1a8" : undefined }}>
                  {l}
                </div>
              );
            })}
            {find && (
              <div style={{ position: "absolute", right: 18, top: 10, padding: "6px 10px", borderRadius: 8, background: "#fff", boxShadow: "0 4px 14px rgba(0,0,0,.15)", fontFamily: "system-ui", fontSize: 13, ...rise(inn(t, 17000, 300), 6) }}>
                ⌕ <b>Remote</b> <span style={{ color: MUTED }}>2 de 2</span>
              </div>
            )}
          </pre>
        )}
      </AppWindow>
      <div style={{ ...panel, left: 870, top: 60, width: 370, padding: 20, ...rise(inn(t, 11000, 500), 14) }}>
        <small style={{ color: C_ACC, fontWeight: 800, letterSpacing: ".1em" }}>ENLACES PÚBLICOS (JSON)</small>
        <div style={{ display: "grid", gap: 10, marginTop: 10, fontSize: 12.5, fontFamily: "ui-monospace, Menlo, monospace" }}>
          {[
            ["greenhouse", "boards-api.greenhouse.io/v1/boards/NOMBRE/jobs"],
            ["lever", "api.lever.co/v0/postings/NOMBRE?mode=json"],
            ["ashby", "api.ashbyhq.com/posting-api/job-board/NOMBRE"],
          ].map(([k, u], i) => (
            <div key={k} style={{ display: "flex", gap: 8, alignItems: "center", ...rise(inn(t, 11500 + i * 500, 400), 8) }}>
              <Glyph k={k as GlyphKind} size={24} />
              <span style={{ wordBreak: "break-all" }}>{u}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 870, top: 330, width: 370, padding: 20, ...rise(inn(t, 14000, 500), 14) }}>
        <b style={{ fontSize: 15 }}>Tus 10 empresas, cada lunes</b>
        <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>Ábrelos en el navegador: son públicos y están pensados para mostrar ofertas. Sin robots.</p>
      </div>
      <Keys t={t} at={16600} label="⌘ F" x={440} y={560} />
    </div>
  );
}

// ── 14 · Himalayas ────────────────────────────────────────
function Himalayas({ t }: SceneProps) {
  const country = t >= 5500;
  const tz = t >= 11000;
  const jobs = [
    { co: "Lumo Health", title: "Customer Success Manager – Remote (EMEA)", loc: "Spain, Portugal, France +27", tzs: "UTC−1 a UTC+3", ok: true },
    { co: "Kelvin Robotics", title: "Customer Success Lead, Europe", loc: "Europe", tzs: "UTC+0 a UTC+2", ok: true },
    { co: "Orbe Learning", title: "Customer Success Manager", loc: "United States", tzs: "UTC−8 a UTC−5", ok: false },
    { co: "Sauce HR", title: "Customer Success Manager, Southern Europe", loc: "Spain, Italy", tzs: "UTC−5 a UTC−3", ok: true, tzBad: true },
  ];
  const visible = jobs.filter((j) => !country || j.ok).filter((j) => !tz || !j.tzBad);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={610} url={country ? "himalayas.app/jobs/countries/spain" : "himalayas.app/jobs"} style={rise(inn(t, 0, 500), 24)}>
        <div style={{ position: "absolute", inset: 0, background: "#fbfbfe", color: INK }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 24px", borderBottom: `1px solid ${LINE}`, background: "#fff" }}>
            <Glyph k="himalayas" size={28} />
            <b>Himalayas</b>
            <span style={{ marginLeft: 20, flex: 1, maxWidth: 420, padding: "8px 14px", borderRadius: 10, border: `1px solid ${LINE}` }}>
              {typed("Customer Success Manager", t, 1200, 24)}
              {t < 2500 && <Caret t={t} color={HIM} />}
            </span>
            <span style={{ marginLeft: "auto", fontSize: 13, color: MUTED }}>Jobs · Companies · Salaries · Talent</span>
          </div>
          <div style={{ display: "flex", gap: 10, padding: "12px 24px" }}>
            {[
              ["País", country ? "Spain" : "Todos", country, 5000],
              ["Zona horaria", tz ? "UTC−1 a UTC+3" : "Todas", tz, 10500],
              ["Seniority", "Senior", t > 12500, 12500],
              ["Tipo", "Full-time", false, 0],
            ].map(([k, v, on, at]) => (
              <span key={k as string} style={{ padding: "7px 14px", borderRadius: 999, border: `1px solid ${on ? HIM : LINE}`, background: on ? `${HIM}14` : "#fff", color: on ? HIM : INK, fontWeight: on ? 700 : 500, fontSize: 13, transform: `scale(${t >= (at as number) && t < (at as number) + 250 ? 0.94 : 1})` }}>
                {k}: {v} ▾
              </span>
            ))}
            <span style={{ marginLeft: "auto", padding: "7px 14px", borderRadius: 999, background: t >= 16000 ? OK : HIM, color: "#fff", fontWeight: 700, fontSize: 13 }}>{t >= 16300 ? "✓ Alerta guardada" : "🔔 Crear alerta"}</span>
          </div>
          <div style={{ padding: "0 24px", display: "grid", gap: 10 }}>
            {visible.map((j, i) => (
              <div key={j.co} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 18px", borderRadius: 14, background: "#fff", border: `1px solid ${LINE}`, ...rise(inn(t, 2600 + i * 250, 400), 8) }}>
                <span style={{ width: 44, height: 44, borderRadius: 10, background: "#eef0ff", color: HIM, display: "grid", placeItems: "center", fontWeight: 800 }}>{j.co[0]}</span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ fontSize: 16 }}>{j.title}</b>
                  <br />
                  <small style={{ color: MUTED }}>{j.co} · empresa ficticia</small>
                </span>
                <span style={{ display: "grid", gap: 4, justifyItems: "end", fontSize: 12.5 }}>
                  <Tag tone={j.ok ? "ok" : "bad"}>📍 {j.loc}</Tag>
                  <Tag tone={j.tzBad ? "warn" : "info"}>◷ {j.tzs}</Tag>
                </span>
              </div>
            ))}
          </div>
        </div>
      </AppWindow>
      <Rule t={t} at={6500} until={10500} label="Lo decisivo" style={{ left: 880, bottom: 110 }}>
        Cada oferta dice qué países admite. Si el tuyo no está, ni la abras.
      </Rule>
      <Toast t={t} at={17000} until={23500} x={640} y={560} tone="ok">
        Alerta: Free = semanal · Plus (9 $/mes) = diaria
      </Toast>
      <Cursor
        t={t}
        path={[
          [4300, [600, 640]],
          [4900, [140, 130]],
          [10300, [300, 130]],
          [12300, [470, 130]],
          [15800, [1130, 130]],
          [17500, [900, 400]],
        ]}
        clicks={[5000, 10500, 12500, 16000]}
      />
    </div>
  );
}

// ── 15 · We Work Remotely ─────────────────────────────────
function Wwr({ t }: SceneProps) {
  const xml = t >= 5500;
  const lines: [string, "reg" | "cty" | "url" | ""][] = [
    ["<item>", ""],
    ["  <title>Nubo Analytics: Customer Success Manager, EMEA</title>", ""],
    ["  <region>Anywhere in the World</region>", "reg"],
    ["  <country>🇪🇸 Spain, 🇵🇹 Portugal, 🇫🇷 France, 🇩🇪 Germany, …</country>", "cty"],
    ["  <category>Customer Support</category>", ""],
    ["  <type>Full-Time</type>", ""],
    ["</item>", ""],
    ["<item>", ""],
    ["  <title>Brezo Energy: CSM (Remote, US East)</title>", ""],
    ["  <region>USA Only</region>", "reg"],
    ["  <country>🇺🇸 United States of America</country>", "cty"],
    ["</item>", ""],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={420} h={610} url="weworkremotely.com" style={rise(inn(t, 0, 500), 24)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: "16px 20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Glyph k="wwr" size={30} />
            <b>We Work Remotely</b>
          </div>
          <small style={{ display: "block", marginTop: 14, color: MUTED, fontWeight: 700, letterSpacing: ".08em" }}>CATEGORÍAS</small>
          {["Customer Support", "Sales and Marketing", "Product", "Programming", "Design", "DevOps and Sysadmin", "Management and Finance"].map((c, i) => {
            const on = i < 2 && t > 2500;
            return (
              <div key={c} style={{ display: "flex", justifyContent: "space-between", padding: "9px 10px", marginTop: 4, borderRadius: 8, background: on ? "#eef2fa" : undefined, fontWeight: on ? 700 : 400, fontSize: 14, ...rise(inn(t, 600 + i * 120, 300), 6) }}>
                <span>{c}</span>
                <span style={{ color: "#e8710a", fontWeight: 800, fontSize: 12 }}>RSS</span>
              </div>
            );
          })}
          <div style={{ marginTop: 16, padding: 12, borderRadius: 10, background: "#fff7ed", fontSize: 12, fontFamily: "ui-monospace, Menlo, monospace", wordBreak: "break-all", ...rise(inn(t, 16500, 400), 8), boxShadow: t > 16500 ? "inset 0 0 0 2px #e8710a" : undefined }}>
            weworkremotely.com/categories/remote-customer-support-jobs<b style={{ color: "#e8710a" }}>.rss</b>
          </div>
        </div>
      </AppWindow>
      <AppWindow x={490} y={24} w={750} h={610} url="weworkremotely.com/categories/remote-customer-support-jobs.rss" style={{ ...rise(inn(t, 5000, 500), 24), opacity: xml ? 1 : 0 }}>
        <pre style={{ position: "absolute", inset: 0, margin: 0, padding: "16px 20px", background: "#fbfbfb", color: "#24292f", fontSize: 13, lineHeight: 1.75, fontFamily: "ui-monospace, Menlo, monospace", whiteSpace: "pre-wrap" }}>
          {lines.map(([l, k], i) => {
            const lit = (k === "reg" && t >= 5500 && t < 11500) || (k === "cty" && t >= 11500);
            const bad = i > 7;
            return (
              <div key={i} style={{ opacity: inn(t, 5600 + i * 140, 300) * (bad && t > 12500 ? 0.45 : 1), background: lit ? (bad ? "#fde2e0" : "#fff1a8") : undefined }}>
                {l}
              </div>
            );
          })}
        </pre>
      </AppWindow>
      <Toast t={t} at={12800} until={16000} x={740} y={540} tone="dark">
        ✕ España no está: no la solicites
      </Toast>
      <Cursor t={t} path={[[1800, [300, 640]], [2400, [150, 150]], [16000, [150, 520]]]} clicks={[2500, 16400]} />
    </div>
  );
}

// ── 16 · Wellfound y Remotive ─────────────────────────────
function WellfoundRemotive({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={600} h={560} url="wellfound.com/jobs" style={rise(inn(t, 0, 500), 24)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: "16px 22px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Glyph k="wellfound" size={28} />
            <b>Wellfound · Preferencias de trabajo</b>
          </div>
          <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
            {[
              ["Solo remoto", true, 1500],
              ["Mi zona horaria: Central European Time (UTC+1)", true, 3000],
              ["Abierto a trabajar en horario de EE. UU.", false, 4500],
            ].map(([k, on, at]) => (
              <div key={k as string} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 10, border: `1px solid ${LINE}`, ...rise(inn(t, (at as number) - 600, 300), 6) }}>
                <Toggle on={!!on && t > (at as number)} color={WF} />
                <span style={{ fontSize: 14 }}>{k}</span>
              </div>
            ))}
          </div>
          <small style={{ display: "block", marginTop: 16, color: MUTED, fontWeight: 700, letterSpacing: ".08em" }}>OFERTAS (FICTICIAS)</small>
          {[
            ["Tilde Security", "Account Manager, Europe", "€55k – €68k", "0.05% – 0.1%"],
            ["Pino Data", "Renewals Manager", "€48k – €60k", "Sin equity"],
          ].map(([co, ti, sal, eq], i) => (
            <div key={co} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", marginTop: 8, borderRadius: 12, border: `1px solid ${LINE}`, ...rise(inn(t, 7200 + i * 400, 400), 8) }}>
              <span style={{ flex: 1 }}>
                <b>{ti}</b>
                <br />
                <small style={{ color: MUTED }}>{co} · Remote</small>
              </span>
              <span style={{ display: "grid", justifyItems: "end", gap: 4 }}>
                <Tag tone="ok" style={ring(t > 8000 && t < 12500)}>{sal}</Tag>
                <Tag tone="mute">{eq}</Tag>
              </span>
            </div>
          ))}
        </div>
      </AppWindow>
      <AppWindow x={670} y={24} w={570} h={560} url="remotive.com/remote-jobs/rss-feed" style={{ ...rise(inn(t, 12500, 500), 24), opacity: t >= 12000 ? 1 : 0 }}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: "16px 22px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Glyph k="remotive" size={28} />
            <b>Remotive · feeds RSS</b>
          </div>
          <div style={{ display: "grid", gap: 6, marginTop: 14, fontSize: 13 }}>
            {["customer-service", "sales", "marketing", "product", "software-development", "data"].map((c, i) => (
              <div key={c} style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", borderRadius: 8, background: i === 0 && t > 14500 ? "#eaf2fe" : "#f7f7fa", fontFamily: "ui-monospace, Menlo, monospace", ...rise(inn(t, 13000 + i * 150, 300), 6) }}>
                <span>remotive.com/remote-jobs/feed/{c}</span>
                <span style={{ color: RMT, fontWeight: 800 }}>{i === 0 && t > 14800 ? "✓ copiado" : "copiar"}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14, padding: 12, borderRadius: 10, background: "#fff4dc", fontSize: 13, lineHeight: 1.45, ...rise(inn(t, 15500, 400), 8) }}>
            <b>Ojo:</b> su API pública publica las ofertas con 24 h de retraso y pide no consultarla más de 4 veces al día. Lo más reciente, en su web.
          </div>
        </div>
      </AppWindow>
      <Turn t={t} at={18700} min={5} />
    </div>
  );
}

// ── 17 · El radar con IMPORTFEED ──────────────────────────
function RadarRss({ t }: SceneProps) {
  const f = typed(IMPORTFEED_EXAMPLE, t, 1500, 40);
  const done = t >= 6000;
  const rows = [
    ["Nubo Analytics: Customer Success Manager, EMEA", "weworkremotely.com/remote-jobs/nubo-…", "02/12/2026"],
    ["Kelvin Robotics: Customer Success Lead, Europe", "weworkremotely.com/remote-jobs/kelvin-…", "28/11/2026"],
    ["Alba Studio: Customer Success Manager", "weworkremotely.com/remote-jobs/alba-…", "27/11/2026"],
    ["Hoja Apps: Customer Support Lead", "weworkremotely.com/remote-jobs/hoja-…", "01/12/2026"],
    ["Glaciar Labs: Implementation Manager", "weworkremotely.com/remote-jobs/glaciar-…", "24/11/2026"],
    ["Ciervo Analytics: Customer Success Associate", "weworkremotely.com/remote-jobs/ciervo-…", "29/11/2026"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={840} h={600} url="docs.google.com/spreadsheets · Radar de ofertas" style={rise(inn(t, 0, 500), 24)}>
        <SheetShell google file="Radar de ofertas" tabs={["WWR", "Remotive", "Himalayas", "Alertas X-ray"]} active="WWR" cell="A1" formula={<span style={{ color: GS }}>{done ? IMPORTFEED_EXAMPLE : f}</span>}>
          {!done ? (
            <div style={{ padding: "8px 10px", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12.5, color: GS, boxShadow: "inset 0 0 0 2px #1a73e8", width: 760, margin: 8 }}>
              {f}
              <Caret t={t} color="#1a73e8" />
            </div>
          ) : (
            <Grid
              t={t}
              at={6300}
              every={180}
              rowH={34}
              font={12}
              numbers
              firstRow={1}
              head="#e6f4ea"
              cols={[
                { h: "Title", w: 300 },
                { h: "Author", w: 70 },
                { h: "URL", w: 250 },
                { h: "Date Created", w: 110 },
              ]}
              rows={rows.map((r) => [r[0], "—", <span key="u" style={{ color: "#1a73e8" }}>{r[1]}</span>, r[2]])}
            />
          )}
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 910, top: 60, width: 330, padding: 20, ...rise(inn(t, 6000, 500), 14) }}>
        <small style={{ color: GS, fontWeight: 800, letterSpacing: ".1em" }}>IMPORTFEED</small>
        <div style={{ display: "grid", gap: 6, marginTop: 10, fontSize: 13.5 }}>
          {[
            ["url", "la dirección .rss"],
            ['"items"', "una fila por oferta"],
            ["VERDADERO", "con cabecera"],
            ["20", "las 20 últimas"],
          ].map(([k, v], i) => (
            <div key={k} style={{ display: "flex", gap: 10, ...rise(inn(t, 6500 + i * 400, 300), 6) }}>
              <code style={{ width: 96, color: GS, fontWeight: 800 }}>{k}</code>
              <span>{v}</span>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Configuración regional de EE. UU.: comas y TRUE.</small>
      </div>
      <div style={{ ...panel, left: 910, top: 330, width: 330, padding: 20, ...rise(inn(t, 18000, 500), 14), ...ring(t > 18000) }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <FileIcon ext="OPML" color="#e8710a" size={36} />
          <b style={{ fontSize: 15 }}>feeds-empleo-remoto.opml</b>
        </div>
        <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>Feedly o Inoreader › Importar OPML: 13 feeds en 4 carpetas, de una vez.</p>
      </div>
      <Toast t={t} at={12500} until={17500} x={360} y={560} tone="ok">
        ↻ Se refresca sola: sin abrir cinco webs cada mañana
      </Toast>
    </div>
  );
}

// ── 18 · La pestaña Ofertas ───────────────────────────────
function HojaRegistro({ t }: SceneProps) {
  const step = t < 5000 ? 0 : t < 11000 ? 1 : t < 16500 ? 2 : t < 21500 ? 3 : 4;
  const fx = [
    "https://job-boards.greenhouse.io/nuboanalytics/jobs/4810235",
    '=SI(CONTAR.SI($B$5:B17;B17)>1;"DUPLICADO";"")',
    "=Criterios!$C$24-F5",
    '=SI(O(K5="No";L5="No");0;SI(M5="Sí";40;0)+SI(N5="Sí";30;0)+SI(O5="Sí";15;0)+SI(P5="Sí";15;0))',
    '=SI(R5="A";Criterios!$C$24;SI(R5="B";DIA.LAB(Criterios!$C$24;2);""))',
  ][step];
  const cell = ["B5", "D17", "G5", "Q5", "S5"][step];
  const rows = OFFERS.slice(0, 13);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={610} url="mercado-oculto-buscador.xlsx · Ofertas" style={rise(inn(t, 0, 500), 24)}>
        <SheetShell tabs={TABS} active="Ofertas" cell={cell} formula={<span style={{ color: step ? XL : INK }}>{fx}</span>}>
          <Grid
            t={t}
            at={300}
            every={90}
            rowH={34}
            font={11.5}
            numbers
            firstRow={5}
            hl={step === 1 ? [12] : undefined}
            cols={[
              { h: "Empresa", w: 118 },
              { h: "Título", w: 230 },
              { h: "ATS", w: 96 },
              { h: "Dup.", w: 92 },
              { h: "Días", w: 50, align: "right" },
              { h: "País", w: 46 },
              { h: "Idioma", w: 56 },
              { h: "Título ok", w: 66 },
              { h: "Zona", w: 50 },
              { h: "Senior.", w: 58 },
              { h: "Sueldo", w: 56 },
              { h: "Puntos", w: 60, align: "right" },
              { h: "Prio.", w: 92 },
            ]}
            rows={rows.map((o) => [
              <b key="c">{o.co}</b>,
              o.title,
              <span key="a" style={{ color: step >= 1 ? XL : MUTED }}>{o.ats}</span>,
              o.dup && step >= 1 ? <Tag key="d" tone="bad">DUPLICADO</Tag> : "",
              <span key="dd" style={{ fontWeight: step === 2 ? 800 : 400, color: o.days >= 14 && step >= 2 ? BAD : INK }}>{o.days}</span>,
              yes(o.pais),
              yes(o.idioma),
              yes(o.tit),
              yes(o.tz),
              yes(o.sen),
              yes(o.sue),
              step >= 3 ? <b key="p" style={{ color: pts(o) >= 75 ? OK : INK }}>{pts(o)}</b> : "",
              step >= 3 ? <PrioTag key="pr" o={o} /> : "",
            ])}
            rowStyle={(i) => (step === 3 ? { background: rows[i].pais && rows[i].idioma ? undefined : "#f6f5f9" } : undefined)}
          />
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 70, top: 470, width: 360, padding: 18, ...rise(inn(t, 16500, 500), 12) }}>
        <b style={{ fontSize: 15 }}>Encaje de 0 a 100</b>
        <div style={{ display: "flex", height: 30, borderRadius: 8, overflow: "hidden", marginTop: 10, fontWeight: 800, fontSize: 12, color: "#fff" }}>
          <span style={{ flex: 40, background: "#1f4e79", display: "grid", placeItems: "center" }}>Título 40</span>
          <span style={{ flex: 30, background: "#0f9d8a", display: "grid", placeItems: "center" }}>Zona 30</span>
          <span style={{ flex: 15, background: "#e08a00", display: "grid", placeItems: "center" }}>15</span>
          <span style={{ flex: 15, background: C_ACC, display: "grid", placeItems: "center" }}>15</span>
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>Seniority 15 · sueldo publicado 15. País o idioma «No» = 0.</small>
      </div>
    </div>
  );
}

// ── 19 · Priorizar ────────────────────────────────────────
function Priorizar({ t }: SceneProps) {
  const sorted = t >= 2000;
  const list = sorted ? [...OFFERS].filter((o) => !o.dup).sort((a, b) => (prio(a) === "A" ? 0 : 1) - (prio(b) === "A" ? 0 : 1) || pts(b) - pts(a)) : OFFERS;
  const counts = { A: 0, B: 0, C: 0, X: 0 };
  OFFERS.forEach((o) => {
    const p = prio(o);
    if (p === "A") counts.A++;
    else if (p === "B") counts.B++;
    else if (p === "C") counts.C++;
    else counts.X++;
  });
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={780} h={610} url="mercado-oculto-buscador.xlsx · Ofertas (ordenada)" style={rise(inn(t, 0, 500), 24)}>
        <SheetShell tabs={TABS} active="Ofertas" cell="R5" formula={'=SI(D5<>"";"DUP";SI(Q5=0;"Descartada";SI(Y(Q5>=75;G5<14);"A";SI(Q5>=50;"B";"C"))))'}>
          <Grid
            t={t}
            at={sorted ? 2200 : 200}
            every={70}
            rowH={33}
            font={12}
            hl={sorted && t > 6000 ? [0, 1, 2, 3, 4] : undefined}
            cols={[
              { h: "Empresa", w: 130 },
              { h: "Título", w: 300 },
              { h: "Días", w: 50, align: "right" },
              { h: "Puntos", w: 64, align: "right" },
              { h: "Prio.", w: 100 },
              { h: "Candidatura", w: 100 },
            ]}
            rows={list.slice(0, 16).map((o, i) => [
              <b key="c">{o.co}</b>,
              o.title,
              o.days,
              pts(o),
              <PrioTag key="p" o={o} />,
              prio(o) === "A" && t > 11500 + i * 500 ? <Tag key="f" tone="ok">04/12 ✓</Tag> : "",
            ])}
          />
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 96, width: 380, padding: 20, ...rise(inn(t, 6000, 500), 14) }}>
        <small style={{ color: C_ACC, fontWeight: 800, letterSpacing: ".1em" }}>20 OFERTAS DEL EJEMPLO</small>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginTop: 12, textAlign: "center" }}>
          {[
            ["A", counts.A, OK],
            ["B", counts.B, "#e08a00"],
            ["C", counts.C, MUTED],
            ["Fuera", counts.X, BAD],
          ].map(([k, n, c], i) => (
            <div key={k as string} style={{ padding: "10px 4px", borderRadius: 12, background: "#f6f5fb", ...pop(inn(t, 6400 + i * 250, 400)) }}>
              <b style={{ display: "block", fontSize: 30, color: c as string }}>{count(t, 6400 + i * 250, 8000, 0, n as number)}</b>
              <small style={{ color: MUTED }}>{k}</small>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Fuera = descartadas por país o idioma, o duplicadas.</small>
      </div>
      <div style={{ ...panel, left: 850, top: 330, width: 380, padding: 20, ...rise(inn(t, 11000, 500), 14), ...ring(t > 11000 && t < 16500) }}>
        <b style={{ fontSize: 16 }}>Las A, por la puerta principal</b>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 14 }}>
          <span style={{ display: "flex", gap: 8 }}>
            <Tag tone="ok">✓</Tag> «Apply for this job» en el ATS
          </span>
          <span style={{ display: "flex", gap: 8 }}>
            <Tag tone="ok">✓</Tag> CV y carta adaptados a la oferta
          </span>
          <span style={{ display: "flex", gap: 8, color: MUTED, textDecoration: "line-through" }}>
            <Tag tone="bad">✕</Tag> Easy Apply con el CV genérico
          </span>
        </div>
      </div>
      <Turn t={t} at={16700} min={4} />
    </div>
  );
}

// ── 20 · Leer la ubicación ────────────────────────────────
function LeerOferta({ t }: SceneProps) {
  const cards: { at: number; quote: string; verdict: string; tone: "ok" | "warn" | "bad" | "info"; note: string }[] = [
    { at: 5000, quote: "Location: Remote, US", verdict: "No es para ti", tone: "bad", note: "Remoto dentro de EE. UU." },
    { at: 9500, quote: "Remote — EMEA · must be based in the UK or Ireland", verdict: "Literal", tone: "warn", note: "«EMEA» no basta: manda la frase." },
    { at: 15000, quote: "We hire via an employer of record in 100+ countries", verdict: "Buena señal", tone: "ok", note: "Contratan fuera de su país." },
    { at: 20500, quote: "4h overlap with US Eastern time (9am–1pm ET)", verdict: "Haz la cuenta", tone: "info", note: "9:00 ET = 15:00 en Valencia." },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 40 }}>
        Lee la ubicación como <em>selección</em>
      </h2>
      {cards.map((c, i) => (
        <div key={c.quote} style={{ ...panel, left: 60 + (i % 2) * 590, top: 140 + Math.floor(i / 2) * 230, width: 570, height: 205, padding: 22, ...pop(inn(t, c.at, 500)), ...ring(t >= c.at && t < c.at + 4500) }}>
          <small style={{ color: MUTED, fontWeight: 700, letterSpacing: ".08em" }}>LA OFERTA DICE</small>
          <div style={{ marginTop: 6, padding: "10px 14px", borderRadius: 10, background: "#f6f5fb", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 16 }}>{c.quote}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 14 }}>
            <Tag tone={c.tone} style={{ fontSize: 15, padding: "5px 12px" }}>{c.verdict}</Tag>
            <span style={{ fontSize: 15, color: "#3d3950" }}>{c.note}</span>
          </div>
        </div>
      ))}
      {t >= 21000 && (
        <div style={{ position: "absolute", left: 650, top: 598, width: 570, display: "flex", gap: 6, ...rise(inn(t, 21500, 500), 8) }}>
          <small style={{ position: "absolute", left: 0, top: 30, color: "#d4cffa", fontSize: 12.5 }}>
            Valencia · tu jornada 9–18 h (gris) · solape pedido 15–19 h (verde dentro, naranja fuera)
          </small>
          {Array.from({ length: 13 }, (_, i) => 9 + i).map((h) => {
            const ok = h >= 9 && h < 18;
            const ny = h >= 15 && h < 19;
            return (
              <span key={h} style={{ flex: 1, padding: "4px 0", borderRadius: 6, textAlign: "center", fontSize: 11, fontWeight: 700, background: ny && ok ? "#0f9d8a" : ny ? "#e08a00" : ok ? "rgba(255,255,255,.18)" : "rgba(255,255,255,.06)", color: "#fff" }}>
                {h}h
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── 21 · La rutina ────────────────────────────────────────
function Rutina({ t }: SceneProps) {
  const days = ["Lun", "Mar", "Mié", "Jue", "Vie"];
  const blocks: { d: number[]; label: string; min: number; c: string; at: number }[] = [
    { d: [0, 2, 4], label: "X-ray con after: de hace 3 días", min: 10, c: C_ACC, at: 4000 },
    { d: [0, 1, 2, 3, 4], label: "Alertas + radar de feeds", min: 10, c: "#0f9d8a", at: 9500 },
    { d: [4], label: "Panel y archivar > 14 días", min: 10, c: "#e08a00", at: 12000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK, top: 40 }}>
        20 minutos al día, <em>sin falta</em>
      </h2>
      <div style={{ ...panel, left: 110, top: 140, width: 1060, height: 400, padding: 24, ...rise(inn(t, 500, 500), 16) }}>
        <div style={{ display: "grid", gridTemplateColumns: "240px repeat(5, 1fr)", gap: 10, alignItems: "center" }}>
          <span />
          {days.map((d) => (
            <b key={d} style={{ textAlign: "center", fontSize: 16 }}>
              {d}
            </b>
          ))}
          {blocks.map((b) => (
            <div key={b.label} style={{ display: "contents" }}>
              <span style={{ fontSize: 15, fontWeight: 700, ...rise(inn(t, b.at, 400), 6) }}>
                {b.label}
                <br />
                <small style={{ color: MUTED, fontWeight: 500 }}>{b.min} min</small>
              </span>
              {days.map((_, i) => (
                <span key={i} style={{ height: 70, borderRadius: 12, background: b.d.includes(i) ? b.c : "#f3f2f8", opacity: b.d.includes(i) ? inn(t, b.at + i * 150, 300) : 1, display: "grid", placeItems: "center", color: "#fff", fontWeight: 800 }}>
                  {b.d.includes(i) ? "✓" : ""}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <Rule t={t} at={15000} until={20000} label="Archiva" style={{ left: 110, bottom: 60, maxWidth: 520 }}>
        14 días sin respuesta: archívala y sigue. Tu energía, en las ofertas nuevas.
      </Rule>
    </div>
  );
}

// ── 22 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  return (
    <ErrorsRow
      t={t}
      heading={
        <>
          4 errores que vemos <em>siempre</em>
        </>
      }
      cards={[
        { at: 3500, title: "Buscar solo «remote»", fix: "Región y -\"US only\"", bad: <code style={{ fontSize: 13, color: MUTED }}>site:jobs.lever.co CSM remote</code>, good: <code style={{ fontSize: 12.5 }}>… remote (EMEA OR Spain) -&quot;US only&quot;</code> },
        { at: 9000, title: "Ofertas de hace un mes", fix: "after: de hace 7 días", bad: <b style={{ fontSize: 34, color: BAD }}>31 días</b>, good: <code style={{ fontSize: 15, color: G_GREEN, fontWeight: 800 }}>after:2026-11-27</code> },
        { at: 14500, title: "Todos los ATS juntos", fix: "Una búsqueda por ATS", bad: <code style={{ fontSize: 11.5, color: MUTED }}>site:A OR site:B OR site:C OR site:D (5 títulos) (6 regiones) …</code>, good: <b style={{ fontSize: 30, color: OK }}>4 × corta</b> },
        { at: 20000, title: "No registrar", fix: "La hoja marca duplicados", bad: <span style={{ fontSize: 14, color: MUTED }}>2 candidaturas a Nubo Analytics</span>, good: <Tag tone="bad" style={{ fontSize: 15 }}>DUPLICADO</Tag> },
      ]}
    />
  );
}

// ── 23 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 3500, x: 60, y: 110, title: "Generador X-ray", body: <span><b style={{ fontSize: 32 }}>3</b> búsquedas con enlace · Greenhouse, Lever, Ashby</span>, k: "google" as GlyphKind },
    { at: 8000, x: 660, y: 110, title: "Alertas y radar", body: <span><b style={{ fontSize: 32 }}>3</b> alertas · <b style={{ fontSize: 32 }}>4</b> feeds en el radar</span>, k: "alerts" as GlyphKind },
    { at: 12500, x: 60, y: 350, title: "Ofertas registradas", body: <span><b style={{ fontSize: 32 }}>10</b> ofertas · 0 duplicadas · próxima acción en todas</span>, k: "sheets" as GlyphKind },
    { at: 14500, x: 660, y: 350, title: "Prioridad A", body: <span><b style={{ fontSize: 32 }}>5</b> con fecha de candidatura hoy</span>, k: "himalayas" as GlyphKind },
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
      {EJEMPLO({ left: 60, top: 70 })}
      <Turn t={t} at={17700} min={3} />
    </div>
  );
}

// ── 24 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "X-ray en los ATS, alertas, feeds y 10 ofertas puntuadas"],
        ["El kit", "Buscador, chuleta, directorio, OPML, guía y plan"],
        ["Checklist", "Criterios, X-ray, fecha, alertas, bolsas, radar y rutina"],
      ]}
      next="Tu agente de IA que busca empleo por ti"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  "por-que": PorQue,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  criterios: Criterios,
  "xray-anatomia": XrayAnatomia,
  "xray-greenhouse": XrayGreenhouse,
  "xray-lever-ashby": XrayLeverAshby,
  "xray-mas-ats": XrayMasAts,
  "fecha-alertas": FechaAlertas,
  "api-empresas": ApiEmpresas,
  himalayas: Himalayas,
  wwr: Wwr,
  "wellfound-remotive": WellfoundRemotive,
  "radar-rss": RadarRss,
  "hoja-registro": HojaRegistro,
  priorizar: Priorizar,
  "leer-oferta": LeerOferta,
  rutina: Rutina,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};

// ══════════════════════════════════════════════════════════
//  Piezas comunes de la escena
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#ebe9f4";
const OK = "#0f9d8a";
const BAD = "#e4462f";

const panel: CSSProperties = {
  position: "absolute",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(41,29,112,.18)",
  color: INK,
};

function Toggle({ on, color = OK }: { on: boolean; color?: string }) {
  return (
    <i style={{ position: "relative", display: "inline-block", width: 36, height: 20, borderRadius: 999, background: on ? color : "#cfcbe3", flex: "none" }}>
      <i style={{ position: "absolute", top: 2, left: on ? 18 : 2, width: 16, height: 16, borderRadius: "50%", background: "#fff" }} />
    </i>
  );
}

type GlyphKind = "google" | "alerts" | "bing" | "hiringcafe" | "himalayas" | "wwr" | "wellfound" | "remotive" | "sheets" | "notion" | "airtable" | "greenhouse" | "lever" | "ashby" | "workable" | "ats" | "linkedin";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  const letter = (bg: string, fg: string, l: string) => tile(bg, <text x="20" y="27" textAnchor="middle" fontSize="19" fontWeight="800" fill={fg}>{l}</text>);
  switch (k) {
    case "google":
      return tile(
        "#fff",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke="#4285f4" strokeWidth="4.4" strokeDasharray="52 18" />
          <path d="M20 20h11" stroke="#4285f4" strokeWidth="4.4" />
        </>,
      );
    case "alerts":
      return tile(
        "#e8f0fe",
        <>
          <path d="M12 26h16l-2-3v-6a6 6 0 0 0-12 0v6z" fill="#1a73e8" />
          <circle cx="20" cy="29" r="2.4" fill="#1a73e8" />
        </>,
      );
    case "bing":
      return tile("#e6f4fb", <path d="M14 9l5 2v15l7-4-3-2-2-5 9 4v6l-11 6-5-3z" fill="#0f8bd6" />);
    case "hiringcafe":
      return tile(
        "#fff4e6",
        <>
          <path d="M11 16h16v8a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z" fill="#c2410c" />
          <path d="M27 18h2a3 3 0 0 1 0 6h-2" stroke="#c2410c" strokeWidth="2.4" fill="none" />
          <path d="M16 9c0 2 2 2 2 4M21 9c0 2 2 2 2 4" stroke="#c2410c" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </>,
      );
    case "himalayas":
      return tile(HIM, <path d="M7 29l9-13 5 7 3-4 9 10z" fill="#fff" />);
    case "wwr":
      return letter(WWR, "#fff", "W");
    case "wellfound":
      return tile(WF, <path d="M10 13l4 14 6-12 6 12 4-14" stroke="#fff" strokeWidth="3" fill="none" strokeLinejoin="round" strokeLinecap="round" />);
    case "remotive":
      return tile(
        "#e9f2fe",
        <>
          <circle cx="13" cy="27" r="3" fill={RMT} />
          <path d="M11 18a11 11 0 0 1 11 11M11 11a18 18 0 0 1 18 18" stroke={RMT} strokeWidth="3" fill="none" strokeLinecap="round" />
        </>,
      );
    case "sheets":
      return tile(
        "#e6f4ea",
        <>
          <rect x="10" y="7" width="20" height="26" rx="3" fill="#1e8e3e" />
          <path d="M13 15h14M13 20h14M13 25h14M20 15v13" stroke="#e6f4ea" strokeWidth="1.6" />
        </>,
      );
    case "notion":
      return tile(
        "#fff",
        <>
          <rect x="9" y="8" width="22" height="24" rx="3" fill="#fff" stroke="#111" strokeWidth="2.4" />
          <path d="M15 27V14l10 13V14" stroke="#111" strokeWidth="2.4" fill="none" />
        </>,
      );
    case "airtable":
      return tile(
        "#fff8e1",
        <>
          <path d="M20 9l11 5-11 5-11-5z" fill="#fcb400" />
          <path d="M21 21l10-4v11l-10 4z" fill="#18bfff" />
          <path d="M19 21l-10-4v11l10 4z" fill="#f82b60" />
        </>,
      );
    case "greenhouse":
      return tile(
        "#e8f5ee",
        <>
          <circle cx="20" cy="25" r="6" fill="none" stroke="#24a47f" strokeWidth="3" />
          <path d="M20 19v-6M17 10c2 0 3 1 3 3M23 10c-2 0-3 1-3 3" stroke="#24a47f" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </>,
      );
    case "lever":
      return tile(
        "#f1f1f4",
        <>
          <path d="M10 28h20" stroke="#222" strokeWidth="3" strokeLinecap="round" />
          <path d="M14 28l12-16" stroke="#222" strokeWidth="3" strokeLinecap="round" />
          <circle cx="26" cy="12" r="3" fill="#222" />
        </>,
      );
    case "ashby":
      return tile("#efeefe", <path d="M12 30l8-20 8 20M15 23h10" stroke="#4b3fd6" strokeWidth="3.2" fill="none" strokeLinejoin="round" strokeLinecap="round" />);
    case "workable":
      return tile("#e7f7f5", <path d="M9 13l5 15 6-12 6 12 5-15" stroke="#00a59b" strokeWidth="3" fill="none" strokeLinejoin="round" strokeLinecap="round" />);
    case "ats":
      return tile(
        "#f1effa",
        <>
          <rect x="9" y="10" width="22" height="20" rx="3" fill="none" stroke={C_ACC} strokeWidth="2.4" />
          <path d="M13 16h14M13 21h10M13 26h7" stroke={C_ACC} strokeWidth="2.2" strokeLinecap="round" />
        </>,
      );
    case "linkedin":
      return tile(
        "#e8f1fb",
        <>
          <circle cx="20" cy="14" r="4" fill="#0a66c2" />
          <path d="M13 28c1.2-5 3.8-7 7-7s5.8 2 7 7z" fill="#0a66c2" />
        </>,
      );
  }
}

/** La portada: el anillo de 45 minutos y el título palabra a palabra. */
function TitleIntro({ t, d, title }: { t: number; d: number; title: string }) {
  const ringP = ease.inOut(prog(t, 600, d - 1600));
  const C = 2 * Math.PI * 120;
  const words = title.split(" ");
  const out = 1 - prog(t, d - 700, d);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#mo-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ringP)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="mo-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#8d7dff" />
            <stop offset="1" stopColor="#ff6a4d" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ringP * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#d4cffa" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Remote Professional
        </span>
        <h1 style={{ fontSize: words.length > 7 ? 52 : 64 }}>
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

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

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
            <span style={{ fontSize: 30, fontWeight: 800, color: "#b9b2ff" }}>0{i + 1}</span>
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

type GridCol = { h: ReactNode; w: number; align?: "left" | "right" | "center" };

function Grid({
  cols,
  rows,
  t,
  at = 0,
  every = 110,
  hl,
  rowH = 34,
  font = 12.5,
  head = "#f7f6fb",
  numbers,
  firstRow = 2,
  style,
  rowStyle,
}: {
  cols: GridCol[];
  rows: ReactNode[][];
  t: number;
  at?: number;
  every?: number;
  hl?: number[];
  rowH?: number;
  font?: number;
  head?: string;
  numbers?: boolean;
  firstRow?: number;
  style?: CSSProperties;
  rowStyle?: (i: number) => CSSProperties | undefined;
}) {
  const tpl = `${numbers ? "34px " : ""}${cols.map((c) => `${c.w}px`).join(" ")}`;
  const cell = (align?: string): CSSProperties => ({
    padding: "0 8px",
    display: "flex",
    alignItems: "center",
    justifyContent: align === "right" ? "flex-end" : align === "center" ? "center" : "flex-start",
    overflow: "hidden",
    whiteSpace: "nowrap",
    textOverflow: "ellipsis",
    borderRight: `1px solid ${LINE}`,
    minWidth: 0,
  });
  return (
    <div style={{ fontSize: font, color: INK, ...style }}>
      <div style={{ display: "grid", gridTemplateColumns: tpl, height: rowH - 4, background: head, fontWeight: 700, color: MUTED, fontSize: font - 1, borderBottom: `1px solid ${LINE}` }}>
        {numbers && <span style={cell("center")} />}
        {cols.map((c, i) => (
          <span key={i} style={cell(c.align)}>
            {c.h}
          </span>
        ))}
      </div>
      {rows.map((r, i) => {
        const p = inn(t, at + i * every, 300);
        if (p <= 0) return null;
        return (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: tpl,
              height: rowH,
              borderBottom: `1px solid ${LINE}`,
              background: hl?.includes(i) ? "#fff4dc" : "#fff",
              opacity: p,
              transform: `translateY(${(1 - p) * 8}px)`,
              ...rowStyle?.(i),
            }}
          >
            {numbers && <span style={{ ...cell("center"), color: "#9a96ad", background: "#faf9fd" }}>{i + firstRow}</span>}
            {r.map((v, j) => (
              <span key={j} style={cell(cols[j]?.align)}>
                {v}
              </span>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function count(t: number, a: number, b: number, from: number, to: number): number {
  return Math.round(from + (to - from) * ease.out(prog(t, a, b)));
}
