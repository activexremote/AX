"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { BOOLEAN_PD, CLAUDE_PROJECT, LEVELS_ES, LEVELS_US_PD, TOP } from "@/lib/challenges/videos/mapa-mercado-remoto";

// ══════════════════════════════════════════════════════════
//  Challenge 21 · Mapa del mercado remoto (Remote Professional) · 22 escenas.
//  El guion (tiempos y narración) está en lib/challenges/videos/
//  mapa-mercado-remoto.ts: los instantes de aquí van atados a esos subtítulos.
//
//  Caso inventado: Noa Ribas, Senior Product Designer en Valencia, y 36
//  empresas también inventadas (las de scripts/challenges/mapa-mercado-remoto/
//  build.py). Los sueldos por rol son datos públicos de Levels.fyi (España,
//  4 dic. 2026). Las pantallas son recreaciones con nuestro trazo, sin logos.
// ══════════════════════════════════════════════════════════

const LI = "#0a66c2";
const LI_BG = "#f4f2ee";
const LV = "#1b1b1f";
const LV_ACC = "#2e7d32";
const WF = "#ec2e3a";
const CL = "#d97757";
const XL = "#107c41";
const INPUT_BG = "#fff4dc";
const RED = "#c62828";
const AMBER = "#b45309";
const GREEN = "#0b7a6b";

const NOA = { ini: "NR", col: "#6d4c41" };

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

// ── LinkedIn Empleos ─────────────────────────────────────
type Job = { co: string; role: string; loc: string; ago: string; tag?: "red" | "amber" | "green"; ini: string; col: string };

const JOBS_ES: Job[] = [
  { co: "Brightloop", role: "Senior Product Designer", loc: "España (En remoto)", ago: "hace 1 día", tag: "green", ini: "B", col: "#5b4bf5" },
  { co: "Fernway", role: "Product Designer", loc: "España (En remoto)", ago: "hace 2 días", tag: "green", ini: "F", col: "#00897b" },
  { co: "Velaro", role: "Product Designer", loc: "Madrid, España (En remoto)", ago: "hace 3 días", tag: "green", ini: "V", col: "#e65100" },
  { co: "Kinetic Fleet", role: "Product Designer", loc: "EMEA (En remoto)", ago: "hace 4 días", tag: "amber", ini: "K", col: "#3949ab" },
  { co: "Saltmarsh", role: "UX/UI Designer", loc: "España (En remoto)", ago: "hace 5 días", tag: "green", ini: "S", col: "#c2185b" },
];
const JOBS_WORLD: Job[] = [
  { co: "Atlas Robotics", role: "Product Designer", loc: "Estados Unidos (En remoto)", ago: "hace 1 h", tag: "red", ini: "A", col: "#6d4c41" },
  { co: "Rivet", role: "Senior Product Designer", loc: "Estados Unidos (En remoto)", ago: "hace 3 h", tag: "red", ini: "R", col: "#283593" },
  { co: "Northpeak", role: "Product Designer, Platform", loc: "En remoto · EMEA", ago: "hace 5 h", tag: "amber", ini: "N", col: "#00838f" },
  { co: "Juniper Care", role: "Product Designer", loc: "Estados Unidos (En remoto)", ago: "hace 8 h", tag: "red", ini: "J", col: "#ad1457" },
  { co: "Pinecrest", role: "Senior Product Designer", loc: "Canadá + EMEA (En remoto)", ago: "hace 1 día", tag: "amber", ini: "P", col: "#2e7d32" },
];

function LiTop({ kw, loc }: { kw: ReactNode; loc: ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 16px", background: "#fff", borderBottom: "1px solid #e0dfdc" }}>
      <Glyph k="linkedin" size={24} />
      <span style={{ width: 300, padding: "6px 10px", borderRadius: 4, background: "#edf3f8", fontSize: 12, color: "#333", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>⌕ {kw}</span>
      <span style={{ width: 200, padding: "6px 10px", borderRadius: 4, background: "#edf3f8", fontSize: 12, color: "#333" }}>⌖ {loc}</span>
      <span style={{ marginLeft: "auto", display: "flex", gap: 18, fontSize: 11, color: "#666" }}>
        {["Inicio", "Mi red", "Empleos", "Mensajes", "Yo"].map((x) => (
          <span key={x} style={{ display: "grid", justifyItems: "center", gap: 2, color: x === "Empleos" ? "#191919" : undefined, fontWeight: x === "Empleos" ? 700 : 400 }}>
            <i style={{ width: 16, height: 16, borderRadius: 4, background: x === "Empleos" ? "#191919" : "#cfd8e3" }} />
            {x}
          </span>
        ))}
      </span>
    </div>
  );
}

function Chip({ children, on, style }: { children: ReactNode; on?: boolean; style?: CSSProperties }) {
  return <span style={{ padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, border: `1px solid ${on ? "#01754f" : "#8c8c8c"}`, background: on ? "#01754f" : "#fff", color: on ? "#fff" : "#444", whiteSpace: "nowrap", ...style }}>{children}</span>;
}

function SemTag({ k }: { k: "red" | "amber" | "green" }) {
  const m = { red: ["#fdecea", RED, "Solo EE. UU."], amber: ["#fff4dc", AMBER, "Pregunta"], green: ["#e7f6f3", GREEN, "Te contratan"] }[k];
  return <span style={{ padding: "2px 8px", borderRadius: 999, background: m[0], color: m[1], fontSize: 11, fontWeight: 800, whiteSpace: "nowrap" }}>● {m[2]}</span>;
}

function JobCard({ j, t, at, sem, active }: { j: Job; t: number; at: number; sem?: boolean; active?: boolean }) {
  return (
    <div style={{ display: "flex", gap: 10, padding: "10px 14px", borderBottom: "1px solid #eee", background: active ? "#edf3f8" : "#fff", borderLeft: active ? `3px solid ${LI}` : "3px solid transparent", ...rise(inn(t, at, 350), 8) }}>
      <span style={{ width: 38, height: 38, borderRadius: 6, background: j.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, flex: "none" }}>{j.ini}</span>
      <span style={{ flex: 1, minWidth: 0, lineHeight: 1.35, fontSize: 12.5 }}>
        <b style={{ color: LI }}>{j.role}</b>
        <br />
        {j.co}
        <br />
        <small style={{ color: "#666" }}>{j.loc}</small>
        <br />
        <small style={{ color: "#01754f", fontWeight: 600 }}>{j.ago}</small>
      </span>
      {sem && j.tag && <SemTag k={j.tag} />}
    </div>
  );
}

// ── Hoja de cálculo ──────────────────────────────────────
const TABS = ["Instrucciones", "Supuestos", "Sueldos", "Empresas", "Resumen"];
function SheetShell({ active, cell, formula, children }: { active: string; cell: string; formula: ReactNode; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={22} />
        <b>mapa-mercado-remoto.xlsx</b>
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

// ── Claude ───────────────────────────────────────────────
function ClaudeShell({ children, input, project = true }: { children: ReactNode; input: ReactNode; project?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#faf9f5", color: "#1f1e1d", fontSize: 13.5 }}>
      <aside style={{ width: 220, background: "#f0eee6", padding: 14, display: "grid", alignContent: "start", gap: 8, fontSize: 12.5 }}>
        <span style={{ fontWeight: 700, display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="claude" size={22} /> Claude
        </span>
        <span style={{ padding: "7px 10px", borderRadius: 8, background: "#fff", fontWeight: 600 }}>＋ Nuevo chat</span>
        <small style={{ color: "#8a8780", marginTop: 6 }}>Proyectos</small>
        {project && <span style={{ padding: "7px 10px", borderRadius: 8, background: "#e6e3d9", fontWeight: 700 }}>▣ Mapa remoto</span>}
        <small style={{ color: "#8a8780", marginTop: 6 }}>Recientes</small>
        {[70, 58, 80].map((w, i) => (
          <i key={i} style={{ display: "block", height: 8, width: `${w}%`, borderRadius: 4, background: "#e0ddd2", margin: "3px 10px" }} />
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ padding: "12px 24px", fontWeight: 700, color: "#5e5d59" }}>{project ? "Mapa remoto › Clasificar ofertas" : "Nuevo chat"}</div>
        <div style={{ flex: 1, overflow: "hidden", padding: "0 40px", display: "grid", alignContent: "start", gap: 12 }}>{children}</div>
        <div style={{ margin: "0 40px 16px", padding: "12px 16px", borderRadius: 16, border: "1px solid #dedbd0", background: "#fff", minHeight: 46, fontSize: 12.5, color: "#5e5d59", overflow: "hidden", maxHeight: 80 }}>{input}</div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Mapa del mercado remoto: qué paga tu rol y quién te contrata" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, w: number, h: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: w, height: h, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  const max = 140000;
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(50, 40, 560, 270, 0, t < 5500)}>
        <div style={{ padding: "10px 16px", background: LV, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="levels" size={20} />
          <b>Qué paga cada rol · España</b>
          <small style={{ marginLeft: "auto", opacity: 0.8 }}>Levels.fyi · 4 dic. 2026</small>
        </div>
        <div style={{ padding: "12px 18px", display: "grid", gap: 12 }}>
          {LEVELS_ES.map((r, i) => (
            <div key={r.rol} style={{ fontSize: 13 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <b>{r.rol}</b>
                <span style={{ color: MUTED }}>p50 {es(r.p50)} €</span>
              </div>
              <div style={{ position: "relative", height: 12, marginTop: 4, background: "#f1f0f6", borderRadius: 6 }}>
                <i style={{ position: "absolute", left: `${(r.p25 / max) * 100}%`, width: `${((r.p75 - r.p25) / max) * 100 * inn(t, 600 + i * 300, 700)}%`, top: 0, bottom: 0, borderRadius: 6, background: r.rol === "Product Designer" ? "#ffb547" : "#9db8d6" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={box(660, 40, 570, 270, 5300, t >= 5500 && t < 11000)}>
        <div style={{ padding: "10px 16px", background: LI, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="linkedin" size={20} />
          <b>Alerta de empleo guardada</b>
        </div>
        <div style={{ padding: 16, fontSize: 13, lineHeight: 1.5 }}>
          <code style={{ display: "block", padding: 10, borderRadius: 8, background: "#f3f6f8", fontSize: 12, color: LI, wordBreak: "break-all" }}>linkedin.com/jobs/search/?keywords=…&amp;geoId=105646813&amp;f_WT=2&amp;f_TPR=r604800&amp;sortBy=DD</code>
          <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
            <Chip on>España</Chip>
            <Chip on>En remoto</Chip>
            <Chip on>Última semana</Chip>
            <Chip on>Más recientes</Chip>
          </div>
          <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8, ...rise(inn(t, 7500, 400), 8) }}>
            <span style={{ width: 34, height: 20, borderRadius: 10, background: "#01754f", position: "relative" }}>
              <i style={{ position: "absolute", right: 2, top: 2, width: 16, height: 16, borderRadius: "50%", background: "#fff" }} />
            </span>
            <b>Configurar alerta · cada día</b>
          </div>
        </div>
      </div>
      <div style={box(50, 340, 1180, 330, 10800, t >= 11000)}>
        <div style={{ padding: "10px 16px", background: XL, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="sheets" size={20} />
          <b>Tus 30 empresas objetivo · EJEMPLO inventado</b>
          <span style={{ marginLeft: "auto", fontSize: 13 }}>{count(t, 11500, 15000, 0, 30)} / 30 · A 18 · B 6 · C 6</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
          {TOP.slice(0, 10).map((c, i) => (
            <div key={c.co} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 16px", borderBottom: `1px solid ${LINE}`, borderRight: i % 2 === 0 ? `1px solid ${LINE}` : undefined, fontSize: 13, ...rise(inn(t, 11600 + i * 180, 300), 6) }}>
              <b style={{ width: 22, color: MUTED }}>{i + 1}</b>
              <b style={{ flex: 1 }}>{c.co}</b>
              <span style={{ color: MUTED, width: 150 }}>{c.sec}</span>
              <Tag tone="info">{c.el}</Tag>
              <Tag tone="ok">{c.sc} · A</Tag>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── 03 · Comparativa de herramientas ──────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const PICKS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Ofertas abiertas a tu país",
    at: 4000,
    pickAt: 7000,
    opts: [
      { k: "linkedin", name: "LinkedIn Empleos", plan: "Gratis" },
      { k: "wellfound", name: "Wellfound", plan: "Gratis para candidaturas" },
      { k: "himalayas", name: "Himalayas", plan: "Gratis para buscar" },
    ],
    reason: "País + remoto + fecha + booleana en una URL con alerta.",
  },
  {
    job: "Qué paga cada rol",
    at: 10000,
    pickAt: 12500,
    opts: [
      { k: "levels", name: "Levels.fyi", plan: "Gratis" },
      { k: "glassdoor", name: "Glassdoor", plan: "Gratis (aporta un dato)" },
      { k: "indeed", name: "Indeed Salarios", plan: "Gratis" },
    ],
    reason: "Percentiles por rol y país, y cuántos salarios hay detrás.",
  },
  {
    job: "Leer 40 ofertas",
    at: 16500,
    pickAt: 19000,
    opts: [
      { k: "claude", name: "Claude (Proyectos)", plan: "Gratis · Pro 17 $/mes anual" },
      { k: "chatgpt", name: "ChatGPT", plan: "Gratis · Plus 20 $/mes" },
      { k: "gemini", name: "Gemini", plan: "Gratis · AI Pro 21,99 €/mes" },
    ],
    reason: "Devuelve la fila y cita la frase literal que la justifica.",
  },
];

function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 trabajos · 3 candidatas · <em>elegimos la mejor</em>
      </h2>
      {PICKS.map((j, ji) => (
        <div key={j.job} style={{ ...panel, left: 60 + ji * 395, top: 150, width: 370, height: 400, padding: 18, ...rise(inn(t, j.at - 300, 500), 20), opacity: t < j.at - 300 ? 0.12 : 1 }}>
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
    </div>
  );
}

// ── 04 · Enlaces y cuentas ────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number }[] = [
    { k: "linkedin", name: "LinkedIn Empleos", url: "linkedin.com/jobs/search/?f_WT=2&geoId=105646813", plan: "Gratis", at: 3500 },
    { k: "levels", name: "Levels.fyi · tu rol y tu país", url: "levels.fyi/t/product-designer/locations/spain", plan: "Gratis", at: 7500 },
    { k: "wellfound", name: "Wellfound · perfil de candidatura", url: "wellfound.com/jobs/signup", plan: "Gratis", at: 11500 },
    { k: "claude", name: "Claude", url: "claude.ai/login", plan: "Gratis (hasta 5 proyectos)", at: 15500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 70, width: 820, height: 470, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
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
                  <code style={{ fontSize: 13, color: LI }}>{r.url}</code>
                </span>
                <Tag tone="ok">{r.plan}</Tag>
              </div>
            );
          })}
        </div>
        <p style={{ margin: "16px 0 0", fontSize: 14, color: MUTED }}>Los enlaces exactos están en la ficha del challenge, en «Herramientas».</p>
      </div>
      <div style={{ ...panel, left: 910, top: 120, width: 310, padding: 20, ...pop(inn(t, 9000, 500)) }}>
        <b style={{ fontSize: 16 }}>Coste de hoy</b>
        <div style={{ fontSize: 56, fontWeight: 800, color: OK, margin: "6px 0" }}>0 €</div>
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>Las cuatro herramientas son gratis para lo que haces hoy. Ninguna pide tarjeta.</p>
      </div>
      <Cursor
        t={t}
        path={[
          [2600, [700, 640]],
          [3300, [600, 235]],
          [7300, [600, 320]],
          [11300, [600, 405]],
          [15300, [600, 490]],
          [17500, [700, 600]],
        ]}
        clicks={[3500, 7500, 11500, 15500]}
      />
    </div>
  );
}

// ── 05 · El kit ───────────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "mapa-mercado-remoto.xlsx", use: "Sueldos, 36 empresas puntuadas y resumen.", at: 3500 },
  { ext: "MD", color: "#3d3950", file: "busquedas-linkedin-remoto.md", use: "Parámetros de URL, 6 URLs y X-ray.", at: 9000 },
  { ext: "DOCX", color: "#2b579a", file: "guia-leer-ofertas-remotas.docx", use: "Semáforo, EOR y mensajes para preguntar.", at: 11500 },
  { ext: "MD", color: CL, file: "prompts-claude-mapa.md", use: "Proyecto con 7 reglas y 5 prompts.", at: 14500 },
  { ext: "CSV", color: "#00897b", file: "fuentes-empresas-remotas.csv", use: "Bolsas, directorios y X-ray reales.", at: 15600 },
  { ext: "CSV", color: "#7c4dff", file: "empresas-objetivo-plantilla.csv", use: "Las 36 filas, para Notion o Airtable.", at: 16700 },
  { ext: "PNG", color: "#e08a00", file: "sueldos-por-rol-espana.png", use: "Medianas y percentiles por rol.", at: 17800 },
];

function FileIcon({ ext, color, size = 46 }: { ext: string; color: string; size?: number }) {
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
        El kit: <em>7 archivos</em> que vas a usar hoy
      </h2>
      {KIT.map((f, i) => {
        const on = t >= f.at && t < f.at + 2600;
        const row = i < 4 ? 0 : 1;
        const col = i < 4 ? i : i - 4;
        const x0 = row === 0 ? 50 : 50 + 148;
        return (
          <div key={f.file} style={{ ...panel, left: x0 + col * 296, top: 170 + row * 200, width: 280, height: 176, padding: 18, display: "flex", gap: 12, ...pop(inn(t, 500 + i * 200, 500)), ...ring(on) }}>
            <FileIcon ext={f.ext} color={f.color} />
            <div style={{ minWidth: 0 }}>
              <b style={{ display: "block", fontSize: 13.5, wordBreak: "break-all", lineHeight: 1.3 }}>{f.file}</b>
              <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.4, color: "#3d3950" }}>{f.use}</p>
              <span style={{ display: "inline-block", marginTop: 8, color: "#5b4bf5", fontWeight: 700, fontSize: 13 }}>↓ Descargar</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── 06 · La ficha de búsqueda ─────────────────────────────
function Ficha({ t }: SceneProps) {
  const fields: { k: string; v: string; at: number }[] = [
    { k: "Rol principal (en inglés)", v: "Senior Product Designer", at: 6500 },
    { k: "Roles adyacentes", v: "UX Designer · Product Designer (Design Systems)", at: 8800 },
    { k: "País y zona horaria", v: "España (Valencia) · CET", at: 12000 },
    { k: "Solape que acepta", v: "Hasta las 19:00 CET · 4 h con la costa este de EE. UU.", at: 13800 },
    { k: "Idiomas", v: "Español nativo · inglés C1", at: 15500 },
    { k: "Mínimo bruto anual", v: "50.000 €", at: 17000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 330, padding: 22, ...rise(inn(t, 0, 600), 20) }}>
        <small style={{ color: LI, fontWeight: 800, letterSpacing: ".1em", fontSize: 11.5 }}>CASO DE EJEMPLO (INVENTADO)</small>
        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "12px 0 8px" }}>
          <Avatar p={NOA} size={56} />
          <span>
            <b style={{ fontSize: 20 }}>Noa Ribas</b>
            <br />
            <small style={{ color: MUTED }}>Valencia · 7 años de experiencia</small>
          </span>
        </div>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: "#3d3950" }}>Diseñadora de producto en una agencia local. Quiere trabajar en remoto para una empresa internacional de producto.</p>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 12 }}>
          <Tag tone="info">SaaS B2B</Tag>
          <Tag tone="info">Fintech</Tag>
          <Tag tone="info">Healthtech</Tag>
        </div>
      </div>
      <div style={{ ...panel, left: 420, top: 60, width: 800, height: 560, padding: "22px 28px", ...rise(inn(t, 400, 600), 20) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>FICHA DE BÚSQUEDA</small>
        <h3 style={{ margin: "4px 0 14px", fontSize: 26 }}>Qué buscas, antes de buscar</h3>
        <div style={{ display: "grid", gap: 10 }}>
          {fields.map((f) => {
            const on = t >= f.at - 400;
            const txt = typed(f.v, t, f.at, 40);
            const active = t >= f.at && t < f.at + 2200;
            return (
              <div key={f.k} style={{ display: "grid", gridTemplateColumns: "220px 1fr", alignItems: "center", gap: 12, opacity: on ? 1 : 0.35 }}>
                <span style={{ fontSize: 14, color: MUTED, fontWeight: 600 }}>{f.k}</span>
                <span style={{ padding: "10px 14px", borderRadius: 10, background: INPUT_BG, border: `2px solid ${active ? "#e08a00" : "transparent"}`, fontSize: 15, fontWeight: 600, minHeight: 22 }}>
                  {txt}
                  {active && <Caret t={t} />}
                </span>
              </div>
            );
          })}
        </div>
        <Rule t={t} at={18500} until={24000} style={{ position: "relative", top: 0, left: 0, marginTop: 16, width: "100%", boxSizing: "border-box" }}>
          El mínimo se decide hoy, a solas, con datos. En la entrevista solo se defiende.
        </Rule>
      </div>
      <Turn t={t} at={19500} min={3} />
    </div>
  );
}

// ── 07 · Qué roles pagan más ──────────────────────────────
function RolesPagan({ t }: SceneProps) {
  const max = 140000;
  const x0 = 330;
  const wpx = 560;
  const sx = (v: number) => x0 + (v / max) * wpx;
  const showAt = [5500, 7500, 11000, 13000];
  const us = inn(t, 16500, 700);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 30, width: 1180, height: 600, ...rise(inn(t, 0, 600), 20) }}>
        <div style={{ padding: "18px 26px 0", display: "flex", alignItems: "center", gap: 12 }}>
          <Glyph k="levels" size={32} />
          <span>
            <b style={{ fontSize: 22 }}>Qué roles pagan más en España</b>
            <br />
            <small style={{ color: MUTED }}>Levels.fyi · compensación total (sueldo + bonus + acciones) · consultado el 4 dic. 2026 · cambia</small>
          </span>
        </div>
        {[0, 20000, 40000, 60000, 80000, 100000, 120000, 140000].map((k) => (
          <div key={k} style={{ position: "absolute", left: sx(k), top: 96, bottom: 70, width: 1, borderLeft: `1px dashed ${LINE}` }}>
            <small style={{ position: "absolute", bottom: -24, left: -18, color: MUTED, fontSize: 12, whiteSpace: "nowrap" }}>{k / 1000}k €</small>
          </div>
        ))}
        {LEVELS_ES.map((r, i) => {
          const p = inn(t, showAt[i] - 600, 900);
          const y = 120 + i * 92;
          const me = r.rol === "Product Designer";
          return (
            <div key={r.rol} style={{ position: "absolute", left: 26, top: y, width: 1130, height: 70, opacity: p > 0 ? 1 : 0.25 }}>
              <b style={{ fontSize: 17, color: me ? "#b45309" : INK }}>{r.rol}</b>
              <br />
              <small style={{ color: MUTED }}>{es(r.n)} salarios</small>
              <i style={{ position: "absolute", left: sx(r.p25) - 26, top: 14, width: (sx(r.p75) - sx(r.p25)) * p, height: 30, borderRadius: 15, background: me ? "#ffd89a" : "#c9dcf0" }} />
              <i style={{ position: "absolute", left: sx(r.p75) - 26, top: 28, width: (sx(r.p90) - sx(r.p75)) * p, height: 3, background: "#9db8d6" }} />
              <span style={{ position: "absolute", left: sx(r.p50) - 26 - 13, top: 16, width: 26, height: 26, borderRadius: "50%", background: me ? "#e08a00" : "#1f4e79", border: "3px solid #fff", ...pop(p) }} />
              <b style={{ position: "absolute", left: sx(r.p50) - 26 + 16, top: -6, whiteSpace: "nowrap", fontSize: 15, color: me ? "#b45309" : "#1f4e79", opacity: p }}>{es(r.p50)} €</b>
            </div>
          );
        })}
        <div style={{ position: "absolute", right: 26, top: 110, width: 250, padding: 16, borderRadius: 14, background: "#111", color: "#fff", ...rise(us, 16), opacity: us }}>
          <small style={{ color: "#ffb547", fontWeight: 800, letterSpacing: ".08em" }}>PRODUCT DESIGNER · EE. UU.</small>
          <div style={{ fontSize: 40, fontWeight: 800 }}>{es(count(t, 16500, 18500, 0, LEVELS_US_PD.p50))} $</div>
          <small style={{ opacity: 0.8 }}>Mediana · {es(LEVELS_US_PD.n)} salarios. Pocas empresas pagan la banda de EE. UU. fuera de EE. UU.: pregúntalo.</small>
        </div>
        <div style={{ position: "absolute", left: 26, right: 26, bottom: 14, fontSize: 13, color: MUTED }}>Barra: p25–p75 · punto: mediana · línea: hasta p90</div>
      </div>
      <Rule t={t} at={21500} until={26000} label="La joya" style={{ left: 330, top: 640, width: 800, fontSize: 15 }}>
        Un rol adyacente puede valer más que un ascenso. Mira el de al lado del tuyo.
      </Rule>
    </div>
  );
}

// ── 08 · Levels.fyi: los cuatro números ───────────────────
function LevelsRango({ t }: SceneProps) {
  const r = LEVELS_ES[3];
  const stats: [string, number, number][] = [
    ["Percentil 25", r.p25, 5500],
    ["Mediana", r.p50, 7500],
    ["Percentil 75", r.p75, 9500],
    ["Percentil 90", r.p90, 11000],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={24} w={820} h={620} url="levels.fyi/t/product-designer/locations/spain" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: LV }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 18px", borderBottom: "1px solid #eee" }}>
            <Glyph k="levels" size={24} />
            <b>Levels.fyi</b>
            <span style={{ marginLeft: 20, color: "#666", fontSize: 13 }}>Salaries · Jobs · Compare</span>
          </div>
          <div style={{ padding: "18px 26px" }}>
            <small style={{ color: "#666" }}>Product Designer › Spain</small>
            <h3 style={{ margin: "4px 0 2px", fontSize: 24 }}>Product Designer Salary in Spain</h3>
            <small style={{ color: "#666" }}>Total compensation · Last updated: December 4, 2026</small>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginTop: 18 }}>
              {stats.map(([k, v, at]) => (
                <div key={k} style={{ padding: 14, borderRadius: 10, border: `2px solid ${k === "Mediana" && t > 7500 ? LV_ACC : "#eee"}`, ...pop(inn(t, at, 500)) }}>
                  <small style={{ color: "#666" }}>{k}</small>
                  <div style={{ fontSize: 22, fontWeight: 800, color: k === "Mediana" ? LV_ACC : LV }}>€{es(v)}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 190, marginTop: 24, padding: "0 10px", borderBottom: "1px solid #ddd" }}>
              {[3, 6, 9, 11, 7, 5, 3, 2, 1].map((h, i) => (
                <i key={i} style={{ flex: 1, height: `${h * 8 * inn(t, 1500 + i * 120, 500)}%`, background: i === 3 ? LV_ACC : "#cfd8dc", borderRadius: "4px 4px 0 0" }} />
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#888", marginTop: 4 }}>
              <span>€20K</span>
              <span>€60K</span>
              <span>€100K+</span>
            </div>
            <div style={{ marginTop: 16, display: "inline-flex", gap: 8, alignItems: "center", padding: "8px 12px", borderRadius: 8, background: t > 12000 ? "#fff4dc" : "#f5f5f5", fontWeight: 700, fontSize: 14 }}>
              Based on <span style={{ color: t > 12000 ? AMBER : LV, fontSize: 18 }}>47</span> salaries
            </div>
          </div>
        </div>
      </AppWindow>
      <Spot t={t} at={12000} until={17500} x={74} y={572} w={240} h={40} r={8} />
      <div style={{ ...panel, left: 900, top: 60, width: 330, padding: 20, ...rise(inn(t, 12500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>¿Cuántos datos hay detrás?</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12, fontSize: 13.5 }}>
          {[
            ["Software Engineer", "1.365", OK],
            ["Data Scientist", "115", OK],
            ["Product Manager", "87", OK],
            ["Product Designer", "47", AMBER],
          ].map(([k, v, c]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{k}</span>
              <b style={{ color: c }}>{v}</b>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Menos de 30: es una pista, no una verdad.</small>
      </div>
      <div style={{ ...panel, left: 900, top: 330, width: 330, padding: 20, ...rise(inn(t, 18000, 500), 16) }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Glyph k="glassdoor" size={30} />
          <b style={{ fontSize: 16 }}>Contrasta en Glassdoor</b>
        </div>
        <p style={{ margin: "10px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>Si dos fuentes difieren más de un 25 %, quédate con la que tiene más datos y más recientes.</p>
        <code style={{ display: "block", marginTop: 8, fontSize: 12, color: LI }}>glassdoor.es/Sueldos</code>
      </div>
      <Turn t={t} at={19500} min={4} />
    </div>
  );
}

// ── 09 · La URL de LinkedIn, parámetro a parámetro ────────
function LinkedinUrl({ t }: SceneProps) {
  const parts: { s: string; at: number; k: string; v: string }[] = [
    { s: "&f_WT=2", at: 5000, k: "f_WT=2", v: "Solo en remoto (1 presencial · 3 híbrido)" },
    { s: "&geoId=105646813", at: 9500, k: "geoId=105646813", v: "España: ofertas remotas cuya ubicación incluye tu país" },
    { s: "&f_TPR=r604800", at: 15000, k: "f_TPR=r604800", v: "Última semana · r86400 = 24 h · r3600 = 1 h" },
    { s: "&sortBy=DD", at: 17500, k: "sortBy=DD", v: "Más recientes primero" },
  ];
  const base = "linkedin.com/jobs/search/?keywords=product%20designer";
  const url = base + parts.filter((p) => t >= p.at).map((p) => p.s).join("");
  const kw = t >= 20500 ? typed(BOOLEAN_PD, t, 20500, 70) : "product designer";
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 40, width: 1180, padding: "18px 22px", ...rise(inn(t, 0, 600), 20) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>EL TRUCO ESTÁ EN LA BARRA DE DIRECCIONES</small>
        <div style={{ marginTop: 10, padding: "14px 16px", borderRadius: 12, background: "#f3f6f8", border: "1px solid #dbe3ea", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 17, lineHeight: 1.5, wordBreak: "break-all", minHeight: 56 }}>
          <span style={{ color: "#555" }}>{base}</span>
          {parts.map((p) =>
            t >= p.at ? (
              <span key={p.s} style={{ color: LI, fontWeight: 700, background: t < p.at + 2500 ? "#fff4dc" : undefined }}>
                {p.s}
              </span>
            ) : null,
          )}
          <Caret t={t} />
        </div>
        <small style={{ display: "block", marginTop: 6, color: MUTED }}>{url.length} caracteres · pega, pulsa Intro y guarda con alerta</small>
      </div>
      <div style={{ position: "absolute", left: 50, top: 230, width: 620, display: "grid", gap: 12 }}>
        {parts.map((p) => (
          <div key={p.k} style={{ ...panel, position: "relative", padding: "14px 18px", display: "flex", gap: 14, alignItems: "center", ...rise(inn(t, p.at, 500), 14), ...ring(t >= p.at && t < p.at + 3000) }}>
            <code style={{ padding: "4px 10px", borderRadius: 8, background: "#e8f1fb", color: LI, fontWeight: 800, fontSize: 15, whiteSpace: "nowrap" }}>{p.k}</code>
            <span style={{ fontSize: 15 }}>{p.v}</span>
          </div>
        ))}
      </div>
      <AppWindow x={700} y={230} w={530} h={400} url="linkedin.com/jobs/search/…" style={rise(inn(t, 5200, 600), 20)}>
        <div style={{ position: "absolute", inset: 0, background: LI_BG }}>
          <LiTop kw={kw || "product designer"} loc={t >= 9500 ? "España" : "Todas las ubicaciones"} />
          <div style={{ display: "flex", gap: 6, padding: "8px 12px", background: "#fff", borderBottom: "1px solid #e0dfdc", flexWrap: "wrap" }}>
            <Chip on={t >= 5000}>En remoto</Chip>
            <Chip on={t >= 15000}>Última semana</Chip>
            <Chip on={t >= 17500}>Más recientes</Chip>
            <Chip>Nivel de experiencia</Chip>
          </div>
          <div style={{ background: "#fff" }}>
            {JOBS_ES.slice(0, 3).map((j, i) => (
              <JobCard key={j.co} j={j} t={t} at={10000 + i * 250} />
            ))}
          </div>
        </div>
      </AppWindow>
      <Rule t={t} at={20500} until={26000} label="Booleana" style={{ left: 50, top: 600, width: 620 }}>
        Comillas, OR y NOT en mayúsculas y paréntesis.
      </Rule>
    </div>
  );
}

// ── 10 · España vs todo el mundo ──────────────────────────
function LinkedinMundo({ t }: SceneProps) {
  const side = (x: number, at: number, loc: string, jobs: Job[], label: string, on: boolean, extra?: string) => (
    <AppWindow x={x} y={60} w={575} h={520} url={`linkedin.com/jobs/search/?…&geoId=${loc === "España" ? "105646813" : "92000000"}&f_WT=2`} style={{ ...rise(inn(t, at, 600), 20), ...ring(on) }}>
      <div style={{ position: "absolute", inset: 0, background: LI_BG }}>
        <LiTop kw={extra ? `product designer AND (${extra})` : "product designer"} loc={loc} />
        <div style={{ padding: "8px 14px", background: "#fff", borderBottom: "1px solid #e0dfdc", display: "flex", alignItems: "center", gap: 8 }}>
          <b style={{ fontSize: 13 }}>{label}</b>
          <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700 }}>
            Configurar alerta
            <span style={{ width: 30, height: 18, borderRadius: 9, background: t > 16500 + (x > 600 ? 1500 : 0) ? "#01754f" : "#8c8c8c", position: "relative" }}>
              <i style={{ position: "absolute", left: t > 16500 + (x > 600 ? 1500 : 0) ? 14 : 2, top: 2, width: 14, height: 14, borderRadius: "50%", background: "#fff" }} />
            </span>
          </span>
        </div>
        <div style={{ background: "#fff" }}>
          {jobs.map((j, i) => (
            <JobCard key={j.co} j={j} t={t} at={at + 400 + i * 200} sem />
          ))}
        </div>
      </div>
    </AppWindow>
  );
  const emea = t >= 11000;
  return (
    <div className="axr-vs axr-vs--soft">
      {side(50, 0, "España", JOBS_ES, "Ubicación: España · En remoto", t < 5500)}
      {side(655, 5500, "En todo el mundo", emea ? JOBS_WORLD.filter((j) => j.tag !== "red").concat(JOBS_ES.slice(3, 5)) : JOBS_WORLD, emea ? "Mundo + EMEA OR Europe OR CET" : "Ubicación: En todo el mundo · En remoto", t >= 5500 && t < 16500, emea ? "EMEA OR Europe OR CET" : undefined)}
      <Toast t={t} at={17000} until={23500} x={480} y={610} tone="ok">
        ✓ Dos alertas guardadas · te llegan cada mañana
      </Toast>
      <Tag tone="warn" style={{ position: "absolute", left: 50, top: 22, fontSize: 12.5 }}>
        Ofertas de ejemplo (empresas inventadas)
      </Tag>
    </div>
  );
}

// ── 11 · Leer una oferta como quien recluta ───────────────
function LeerRemote({ t }: SceneProps) {
  const second = t >= 16000;
  const hl = (text: string, at: number, c: string) => (
    <mark style={{ background: t >= at ? `${c}22` : "transparent", color: t >= at ? c : INK, fontWeight: t >= at ? 800 : 400, borderBottom: t >= at ? `2px solid ${c}` : "2px solid transparent", padding: "0 2px" }}>{text}</mark>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={800} h={610} url={second ? "linkedin.com/jobs/view/… · Northpeak" : "linkedin.com/jobs/view/… · Atlas Robotics"} style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "20px 28px", fontSize: 14.5, lineHeight: 1.6, color: INK }}>
          {!second ? (
            <>
              <small style={{ color: "#666" }}>Atlas Robotics · empresa inventada</small>
              <h3 style={{ margin: "2px 0", fontSize: 24 }}>Product Designer</h3>
              <div style={{ fontSize: 14 }}>{hl("United States (Remote)", 5500, RED)} · hace 1 hora · Más de 100 solicitudes</div>
              <div style={{ display: "flex", gap: 8, margin: "10px 0 14px" }}>
                <Chip on>En remoto</Chip>
                <Chip>Jornada completa</Chip>
                <span style={{ padding: "4px 14px", borderRadius: 999, background: LI, color: "#fff", fontWeight: 700, fontSize: 12.5 }}>Solicitar</span>
              </div>
              <b>About the role</b>
              <p style={{ margin: "4px 0 10px" }}>We are looking for a Product Designer to own our fleet dashboard end to end. You will work closely with engineering and operations.</p>
              <b>Requirements</b>
              <p style={{ margin: "4px 0 10px" }}>5+ years of product design experience. Candidates {hl("must be authorized to work in the US", 10000, RED)} without sponsorship.</p>
              <b>Benefits</b>
              <p style={{ margin: "4px 0 0" }}>Medical, dental and vision · {hl("401(k) matching", 12000, RED)} · Home office stipend</p>
            </>
          ) : (
            <>
              <small style={{ color: "#666" }}>Northpeak · empresa inventada</small>
              <h3 style={{ margin: "2px 0", fontSize: 24 }}>Product Designer, Platform</h3>
              <div style={{ fontSize: 14 }}>{hl("Remote · EMEA", 16300, GREEN)} · hace 5 horas</div>
              <div style={{ display: "flex", gap: 8, margin: "10px 0 14px" }}>
                <Chip on>En remoto</Chip>
                <Chip>Contrato</Chip>
              </div>
              <b>Where you can work from</b>
              <p style={{ margin: "4px 0 10px" }}>
                We are a remote-first team across 14 countries. {hl("We hire through Deel", 17500, GREEN)} as an {hl("Employer of Record", 18500, GREEN)} or as contractors in EMEA.
              </p>
              <b>Hours</b>
              <p style={{ margin: "4px 0 10px" }}>At least {hl("4 hours of overlap with CET", 19500, GREEN)}.</p>
              <b>Compensation</b>
              <p style={{ margin: "4px 0 0" }}>85,000 – 110,000 USD</p>
            </>
          )}
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 880, top: 60, width: 350, padding: 22, ...rise(inn(t, 5500, 500), 16), background: second ? "#e7f6f3" : t >= 10000 ? "#fdecea" : "#fff" }}>
        <small style={{ fontWeight: 800, letterSpacing: ".1em", color: second ? GREEN : RED }}>{second ? "VERDE" : t >= 10000 ? "ROJO" : "ATENCIÓN"}</small>
        <b style={{ display: "block", fontSize: 22, margin: "6px 0" }}>{second ? "Te pueden contratar vía EOR" : t >= 10000 ? "Solo EE. UU.: descartada" : "Ubicación: Estados Unidos"}</b>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: "#3d3950" }}>
          {second
            ? "«We hire through Deel», «Employer of Record» y solape con CET. Pasa al semáforo verde y a la hoja."
            : t >= 10000
              ? "«Must be authorized to work in the US» y «401(k)». El formulario te preguntará por tu permiso de trabajo y el ATS te filtra."
              : "«Remote» no significa desde cualquier país. Sigue leyendo."}
        </p>
      </div>
      <div style={{ ...panel, left: 880, top: 360, width: 350, padding: 20, ...rise(inn(t, 21000, 500), 16) }}>
        <b>Atajo</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.5 }}>
          <kbd style={{ padding: "2px 6px", borderRadius: 4, border: "1px solid #ccc" }}>Cmd/Ctrl + F</kbd> y busca: <b>US, authorized, W-2, 401, Deel, EOR, EMEA, CET</b>. Diez segundos.
        </p>
      </div>
    </div>
  );
}

// ── 12 · El semáforo ──────────────────────────────────────
function Semaforo({ t }: SceneProps) {
  const cols: { k: "red" | "amber" | "green"; title: string; at: number; words: string[]; act: string; bg: string; c: string }[] = [
    { k: "red", title: "Rojo · descarta", at: 0, words: ["US-only", "must be US-based", "authorized to work in the US", "W-2", "401(k)", "SSN"], act: "Puntuación 0. No abras el formulario.", bg: "#fdecea", c: RED },
    { k: "amber", title: "Ámbar · pregunta", at: 5000, words: ["Remote (sin país)", "EMEA", "Europe", "Americas + Europe", "flexible location"], act: "Una línea al reclutador antes de aplicar.", bg: "#fff4dc", c: AMBER },
    { k: "green", title: "Verde · puntúa", at: 10500, words: ["Remote - Spain", "España (En remoto)", "Deel · Remote · Oyster", "Employer of Record", "B2B contract", "CET ± 2"], act: "A la hoja: entidad, EOR o contractor.", bg: "#e7f6f3", c: GREEN },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        El semáforo: <em>una frase</em> decide la oferta
      </h2>
      {cols.map((c, i) => (
        <div key={c.k} style={{ ...panel, left: 60 + i * 395, top: 150, width: 370, height: 410, padding: 20, background: c.bg, ...rise(inn(t, c.at, 500), 20), opacity: t < c.at ? 0.18 : 1 }}>
          <b style={{ fontSize: 22, color: c.c }}>● {c.title}</b>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
            {c.words.map((w, wi) => (
              <span key={w} style={{ padding: "6px 12px", borderRadius: 999, background: "#fff", border: `1.5px solid ${c.c}`, color: c.c, fontWeight: 700, fontSize: 14, ...pop(inn(t, c.at + 300 + wi * 220, 400)) }}>
                «{w}»
              </span>
            ))}
          </div>
          <div style={{ position: "absolute", left: 20, right: 20, bottom: 20, padding: "12px 14px", borderRadius: 12, background: "#fff", fontSize: 14.5, lineHeight: 1.4 }}>
            <b>Qué haces: </b>
            {c.act}
          </div>
        </div>
      ))}
      <Turn t={t} at={15500} min={6} />
    </div>
  );
}

// ── 13 · X-ray en Google ──────────────────────────────────
function Xray({ t }: SceneProps) {
  const q = '(site:job-boards.greenhouse.io OR site:boards.greenhouse.io) "product designer" (Spain OR EMEA) remote';
  const results: { url: string; title: string; snip: string; at: number }[] = [
    { url: "job-boards.greenhouse.io › quartzlabs › jobs", title: "Senior Product Designer — Quartz Labs", snip: "Remote (EMEA) · We hire in Spain, Portugal and the UK through our EOR partner…", at: 10500 },
    { url: "jobs.lever.co › thistle", title: "Senior Product Designer · Remote - Spain", snip: "Thistle is a remote-first SaaS team. Contract role, CET hours…", at: 16000 },
    { url: "jobs.ashbyhq.com › orbitapay", title: "Senior Product Designer — Orbita Pay", snip: "Remote · Europe. Salary range: €60,000 – €75,000…", at: 17500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={840} h={610} url="google.com/search" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", padding: "20px 28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Glyph k="google" size={30} />
            <div style={{ flex: 1, padding: "10px 16px", borderRadius: 24, border: "1px solid #dfe1e5", boxShadow: "0 1px 6px rgba(32,33,36,.18)", fontSize: 13.5, fontFamily: "ui-monospace, Menlo, monospace", minHeight: 20, lineHeight: 1.4 }}>
              {typed(q, t, 5200, 34)}
              {t >= 5200 && t < 9000 && <Caret t={t} />}
            </div>
          </div>
          <div style={{ display: "flex", gap: 18, fontSize: 13, color: "#5f6368", margin: "12px 0 0 44px", borderBottom: "1px solid #ebebeb", paddingBottom: 8 }}>
            <span style={{ color: "#1a73e8", fontWeight: 700, borderBottom: "3px solid #1a73e8", paddingBottom: 6 }}>Todo</span>
            <span>Noticias</span>
            <span>Imágenes</span>
            <span style={{ marginLeft: "auto", padding: "2px 10px", borderRadius: 6, background: t >= 18500 ? "#e8f0fe" : undefined, color: t >= 18500 ? "#1a73e8" : undefined, fontWeight: t >= 18500 ? 700 : 400 }}>Herramientas › {t >= 18500 ? "Última semana" : "Cualquier fecha"}</span>
          </div>
          <div style={{ display: "grid", gap: 18, margin: "16px 0 0 44px" }}>
            {results.map((r) => (
              <div key={r.url} style={rise(inn(t, r.at, 500), 10)}>
                <small style={{ color: "#4d5156" }}>{r.url}</small>
                <div style={{ color: "#1a0dab", fontSize: 18 }}>{r.title}</div>
                <div style={{ fontSize: 13.5, color: "#4d5156" }}>{r.snip}</div>
              </div>
            ))}
          </div>
          <small style={{ position: "absolute", left: 28, bottom: 14, color: MUTED }}>Resultados de ejemplo · empresas inventadas</small>
        </div>
      </AppWindow>
      <div style={{ position: "absolute", left: 920, top: 40, width: 310, display: "grid", gap: 12 }}>
        {[
          { at: 5000, k: "site:", v: "solo páginas de ese dominio" },
          { at: 10500, k: "job-boards.greenhouse.io", v: "el dominio nuevo de Greenhouse; pon también boards.greenhouse.io" },
          { at: 16000, k: "jobs.lever.co · jobs.ashbyhq.com", v: "ubicación escrita como «Remote - Spain»" },
          { at: 18500, k: "Última semana", v: "Herramientas › Cualquier fecha › Última semana" },
        ].map((x) => (
          <div key={x.k} style={{ ...panel, position: "relative", padding: "14px 16px", ...rise(inn(t, x.at, 500), 14) }}>
            <code style={{ color: LI, fontWeight: 800, fontSize: 14 }}>{x.k}</code>
            <div style={{ fontSize: 14, marginTop: 4, lineHeight: 1.4 }}>{x.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 14 · Wellfound ────────────────────────────────────────
function Wellfound({ t }: SceneProps) {
  const jobs = [
    { co: "Kestrel Health", d: "Healthtech · 51–200", role: "Product Designer II", sal: "€55k – €70k", eq: "0,05 % – 0,1 %", loc: "Remote · Europe", at: 1500, hl: true },
    { co: "Clearpath AI", d: "IA · 11–50", role: "Product Designer", sal: "€65k – €85k", eq: "0,1 % – 0,25 %", loc: "Remote · UK, EU", at: 1800 },
    { co: "Hexa Commerce", d: "E-commerce · 51–200", role: "Senior Product Designer", sal: "€60k – €72k", eq: "No equity", loc: "Remote · EMEA", at: 2100 },
    { co: "Harbor Legal", d: "Legaltech · 11–50", role: "Product Designer", sal: "No consta", eq: "—", loc: "Remote", at: 2400 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={1180} h={610} url="wellfound.com/jobs" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#111", display: "flex" }}>
          <aside style={{ width: 280, borderRight: "1px solid #eee", padding: 18, fontSize: 13.5 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <Glyph k="wellfound" size={26} />
              <b>wellfound</b>
            </div>
            <b>Filtros</b>
            {[
              ["Rol", "Product Designer", 0],
              ["Modalidad", "Remote only", 10000],
              ["Contratan desde", "Spain · Europe", 11500],
              ["Sueldo", "Mostrar rango", 4500],
            ].map(([k, v, at]) => (
              <div key={k as string} style={{ marginTop: 12, padding: 10, borderRadius: 8, border: `1px solid ${t >= (at as number) && t < (at as number) + 2500 ? WF : "#eee"}` }}>
                <small style={{ color: "#888" }}>{k}</small>
                <div style={{ fontWeight: 700, color: t >= (at as number) ? "#111" : "#bbb" }}>{t >= (at as number) ? v : "Cualquiera"}</div>
              </div>
            ))}
          </aside>
          <div style={{ flex: 1, padding: 18, display: "grid", gap: 12, alignContent: "start" }}>
            {jobs.map((j) => (
              <div key={j.co} style={{ padding: 16, borderRadius: 12, border: `2px solid ${j.hl && t >= 15500 ? WF : "#eee"}`, display: "flex", gap: 14, alignItems: "center", ...rise(inn(t, j.at, 400), 10) }}>
                <span style={{ width: 44, height: 44, borderRadius: 10, background: "#f3f3f3", display: "grid", placeItems: "center", fontWeight: 800 }}>{j.co[0]}</span>
                <span style={{ flex: 1, lineHeight: 1.4 }}>
                  <b style={{ fontSize: 16 }}>{j.co}</b> <small style={{ color: "#888" }}>{j.d}</small>
                  <br />
                  {j.role} · <small style={{ color: "#666" }}>{j.loc}</small>
                </span>
                <span style={{ padding: "6px 12px", borderRadius: 8, background: t >= 4500 ? (j.sal === "No consta" ? "#f3f3f3" : "#e7f6f3") : "#f3f3f3", color: j.sal === "No consta" ? "#888" : GREEN, fontWeight: 800, fontSize: 14, ...pop(inn(t, 4500, 400)) }}>{j.sal}</span>
                <span style={{ width: 120, fontSize: 12.5, color: "#666", opacity: inn(t, 6500, 400) }}>Equity: {j.eq}</span>
              </div>
            ))}
            <small style={{ color: MUTED }}>Ofertas de ejemplo · empresas inventadas</small>
          </div>
        </div>
      </AppWindow>
      <Toast t={t} at={17500} until={23500} x={820} y={560} tone="ok">
        ✓ Kestrel Health · a la pestaña Empresas
      </Toast>
    </div>
  );
}

// ── 15 · ¿Contratan en tu país? Tres pistas ───────────────
function EorPistas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        ¿Contratan en tu país? <em>3 pistas</em> sin preguntar
      </h2>
      <div style={{ ...panel, left: 50, top: 150, width: 370, height: 430, padding: 20, ...rise(inn(t, 4500, 500), 20), ...ring(t >= 4500 && t < 10500) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>PISTA 1 · «DÓNDE CONTRATAMOS»</small>
        <code style={{ display: "block", marginTop: 8, fontSize: 12, color: LI }}>handbook.gitlab.com › Employment Solutions</code>
        <div style={{ marginTop: 12, border: `1px solid ${LINE}`, borderRadius: 10, overflow: "hidden", fontSize: 13 }}>
          {[
            ["País", "Modelo"],
            ["…", "…"],
            ["Spain *", "Entidad (empleado)"],
            ["…", "…"],
          ].map(([a, b], i) => (
            <div key={i} style={{ display: "flex", padding: "8px 12px", background: i === 0 ? "#f7f6fb" : i === 2 && t > 7000 ? "#fff4dc" : "#fff", fontWeight: i === 0 || i === 2 ? 700 : 400, borderTop: i ? `1px solid ${LINE}` : undefined }}>
              <span style={{ flex: 1 }}>{a}</span>
              <span>{b}</span>
            </div>
          ))}
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Ejemplo real de página pública. El asterisco: en ese país solo contratan ciertos roles. Búscala como «where we hire» o «countries we hire in».</p>
      </div>
      <div style={{ ...panel, left: 455, top: 150, width: 370, height: 430, padding: 20, ...rise(inn(t, 10500, 500), 20), ...ring(t >= 10500 && t < 16000) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>PISTA 2 · QUIÉN TRABAJA YA AQUÍ</small>
        <div style={{ marginTop: 10, padding: 12, borderRadius: 10, background: LI_BG, fontSize: 13 }}>
          <b>Brightloop</b> <small style={{ color: MUTED }}>(inventada) › Personas</small>
          <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
            <Chip on={t >= 12000}>Ubicación: España</Chip>
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
            {["#7c4dff", "#00897b", "#e65100", "#3949ab"].map((c, i) => (
              <span key={c} style={{ width: 36, height: 36, borderRadius: "50%", background: c, ...pop(inn(t, 12500 + i * 200, 400)) }} />
            ))}
          </div>
          <b style={{ display: "block", marginTop: 10, color: GREEN, opacity: inn(t, 13500, 400) }}>Ya hay gente en España: entidad o EOR aquí.</b>
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Página de la empresa en LinkedIn › Personas › filtra por tu país. Y de paso, encuentras a quién pedir una referencia.</p>
      </div>
      <div style={{ ...panel, left: 860, top: 150, width: 370, height: 430, padding: 20, ...rise(inn(t, 16000, 500), 20), ...ring(t >= 16000) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>PISTA 3 · BOLSAS POR PAÍS</small>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
          <Glyph k="himalayas" size={34} />
          <span>
            <b>Remote Jobs in Spain</b>
            <br />
            <code style={{ fontSize: 12, color: LI }}>himalayas.app/jobs/countries/spain</code>
          </span>
        </div>
        <div style={{ fontSize: 34, fontWeight: 800, margin: "14px 0 0", color: INK }}>{es(count(t, 16500, 18500, 0, 7181))}</div>
        <small style={{ color: MUTED }}>ofertas remotas cuyo requisito de ubicación incluye España (4 dic. 2026)</small>
        <p style={{ margin: "12px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Más fuentes reales en fuentes-empresas-remotas.csv.</p>
      </div>
      <Turn t={t} at={19500} min={5} />
    </div>
  );
}

// ── 16 · Claude clasifica las ofertas ─────────────────────
function ClaudeClasifica({ t }: SceneProps) {
  const instr = CLAUDE_PROJECT.split("\n");
  const offer = "Northpeak · Product Designer, Platform · Remote · EMEA · We hire through Deel as an Employer of Record or as contractors in EMEA · 4 hours of overlap with CET · 85,000 – 110,000 USD";
  const showInstr = t < 10500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={1180} h={610} url="claude.ai/project/mapa-remoto" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell
          input={
            t >= 10500 && t < 15500 ? (
              <span style={{ color: "#1f1e1d" }}>
                {typed(offer, t, 10800, 70)}
                <Caret t={t} />
              </span>
            ) : (
              <span>Escribe a Claude…</span>
            )
          }
        >
          {showInstr ? (
            <div style={{ padding: 16, borderRadius: 12, background: "#fff", border: "1px solid #e6e3d9", fontSize: 12, lineHeight: 1.45, ...rise(inn(t, 5000, 500), 12) }}>
              <b style={{ fontSize: 14 }}>Instrucciones del proyecto</b>
              <pre style={{ margin: "8px 0 0", whiteSpace: "pre-wrap", fontFamily: "inherit" }}>
                {instr.slice(0, 18).map((l, i) => (
                  <div key={i} style={{ opacity: inn(t, 5400 + i * 140, 200), background: l.startsWith("1.") && t > 8000 ? "#fff4dc" : undefined }}>
                    {l || " "}
                  </div>
                ))}
              </pre>
            </div>
          ) : (
            <>
              {t >= 15500 && (
                <div style={{ justifySelf: "end", maxWidth: "80%", padding: "10px 14px", borderRadius: 14, background: "#ece9e0", fontSize: 12.5, lineHeight: 1.45 }}>
                  [Prompt 1] {offer}
                </div>
              )}
              {t >= 16300 && (
                <div style={{ padding: 14, borderRadius: 12, background: "#fff", border: "1px solid #e6e3d9", ...rise(inn(t, 16300, 500), 10) }}>
                  <Grid
                    t={t}
                    at={16500}
                    rowH={34}
                    font={12}
                    cols={[
                      { h: "Empresa", w: 100 },
                      { h: "Rol", w: 140 },
                      { h: "Elegibilidad", w: 210 },
                      { h: "Solape h", w: 70, align: "center" },
                      { h: "Mín.", w: 80, align: "right" },
                      { h: "Máx.", w: 80, align: "right" },
                      { h: "Mon.", w: 56 },
                      { h: "Remote-first", w: 90 },
                    ]}
                    rows={[["Northpeak", "Product Designer, Platform", <Tag key="e" tone="ok">Contractor desde España</Tag>, "4", "85.000", "110.000", "USD", "Sí"]]}
                  />
                  <div style={{ marginTop: 10, fontSize: 13, lineHeight: 1.5, ...rise(inn(t, 18500, 400), 8) }}>
                    <b>Punto medio:</b> 97.500 $ ≈ 90.051 € · <b style={{ color: GREEN }}>182 % de tu p50</b>
                  </div>
                  <div style={{ marginTop: 8, padding: "10px 12px", borderRadius: 8, background: "#f4f1e8", fontSize: 13, ...rise(inn(t, 21000, 400), 8), ...ring(t >= 21000) }}>
                    <b>Frase literal:</b> «We hire through Deel as an Employer of Record or as contractors in EMEA»
                  </div>
                  <div style={{ marginTop: 8, fontSize: 12.5, color: "#5e5d59", opacity: inn(t, 22500, 400) }}>Pregunta: ¿España entra en vuestro EMEA para EOR o solo como contractor?</div>
                </div>
              )}
            </>
          )}
        </ClaudeShell>
      </AppWindow>
      <Toast t={t} at={10500} until={15000} x={820} y={30} tone="dark">
        Texto copiado a mano · nada de extensiones
      </Toast>
    </div>
  );
}

// ── 17 · La hoja de puntuación ────────────────────────────
function HojaPuntuacion({ t }: SceneProps) {
  type R = { co: string; el: string; ov: number; mid: string; vs: string; rf: string; of: number; ct: string; fit: string; sc: number; pr: string };
  const rows: R[] = [
    { co: "Brightloop", el: "Entidad o EOR en España", ov: 4, mid: "70.000 €", vs: "141 %", rf: "Sí", of: 4, ct: "Sí", fit: "Alto", sc: 100, pr: "A" },
    { co: "Kestrel Health", el: "Entidad o EOR en España", ov: 7, mid: "62.500 €", vs: "126 %", rf: "Sí", of: 3, ct: "No", fit: "Alto", sc: 90, pr: "A" },
    { co: "Northpeak", el: "Contractor desde España", ov: 3, mid: "90.051 €", vs: "182 %", rf: "Sí", of: 5, ct: "No", fit: "Alto", sc: 73, pr: "A" },
    { co: "Velaro", el: "Entidad o EOR en España", ov: 8, mid: "47.000 €", vs: "95 %", rf: "No", of: 1, ct: "Sí", fit: "Medio", sc: 67, pr: "B" },
    { co: "Cobalt Grid", el: "Desconocido", ov: 8, mid: "", vs: "", rf: "Sí", of: 2, ct: "No", fit: "Medio", sc: 48, pr: "C" },
    { co: "Atlas Robotics", el: "No (solo EE. UU.)", ov: 0, mid: "143.158 €", vs: "289 %", rf: "No", of: 2, ct: "No", fit: "Alto", sc: 0, pr: "Descartada" },
  ];
  const phase = t < 5500 ? 0 : t < 11000 ? 1 : t < 16500 ? 2 : t < 21000 ? 3 : 4;
  const fx = [
    '=IF(B5="","",IF(F5=Supuestos!$B$32,0, …))',
    "IF(F5=Supuestos!$B$29,Supuestos!$C$9,IF(F5=Supuestos!$B$30,Supuestos!$C$10,Supuestos!$C$11))",
    '=IF(OR(H5="",I5=""),"",(H5+I5)/2*IF(J5="USD",Supuestos!$C$6,1))',
    '+IF(G5>=4,Supuestos!$C$16,…)+IF(M5="Sí",Supuestos!$C$18,0)+IF(N5>=3,…)+IF(O5="Sí",…)',
    '=IF(B5="","",IF(F5=Supuestos!$B$32,0, …))  →  100',
  ][phase];
  const cell = ["Q5", "Q5", "K5", "Q5", "Q5"][phase];
  const colHl = phase === 1 ? 1 : phase === 2 ? 3 : -1;
  const prTone = (p: string) => (p === "A" ? "ok" : p === "B" ? "warn" : p === "C" ? "mute" : "bad");
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={24} w={1220} h={620} url="mapa-mercado-remoto.xlsx · Empresas" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Empresas" cell={cell} formula={fx}>
          <div style={{ padding: 10 }}>
            <Grid
              t={t}
              at={600}
              every={260}
              rowH={50}
              font={12.5}
              numbers
              firstRow={5}
              hl={phase === 4 ? [0] : phase === 1 ? [5] : undefined}
              cols={[
                { h: "Empresa", w: 130 },
                { h: "Elegibilidad", w: 190 },
                { h: "Solape h", w: 70, align: "center" },
                { h: "Punto medio €", w: 110, align: "right" },
                { h: "vs p50", w: 70, align: "right" },
                { h: "Remote-first", w: 90, align: "center" },
                { h: "Ofertas", w: 70, align: "center" },
                { h: "Contacto", w: 76, align: "center" },
                { h: "Encaje", w: 66, align: "center" },
                { h: "Puntuación", w: 130 },
                { h: "Prioridad", w: 110, align: "center" },
              ]}
              rows={rows.map((r, i) => {
                const calc = (v: ReactNode) => <span style={{ color: INK }}>{v}</span>;
                const scoreNow = count(t, 17000 + i * 300, 19500 + i * 300, 0, r.sc);
                return [
                  <b key="c">{r.co}</b>,
                  <span key="e" style={{ padding: "2px 6px", borderRadius: 4, background: INPUT_BG, boxShadow: colHl === 1 ? "inset 0 0 0 2px #e08a00" : undefined, color: r.el.startsWith("No") ? RED : INK, fontWeight: r.el.startsWith("No") ? 800 : 400 }}>{r.el}</span>,
                  r.ov,
                  calc(<span style={{ boxShadow: colHl === 3 ? "inset 0 0 0 2px #e08a00" : undefined, padding: "2px 4px" }}>{r.mid}</span>),
                  calc(r.vs),
                  r.rf,
                  r.of,
                  r.ct,
                  r.fit,
                  <span key="s" style={{ display: "flex", alignItems: "center", gap: 6, width: "100%" }}>
                    <i style={{ display: "block", height: 12, borderRadius: 3, background: "#5b9bd5", width: `${scoreNow * 0.7}px` }} />
                    <b>{t >= 17000 ? scoreNow : ""}</b>
                  </span>,
                  t >= 17000 + i * 300 ? <Tag key="p" tone={prTone(r.pr)}>{r.pr}</Tag> : "",
                ];
              })}
              rowStyle={(i) => (rows[i].pr === "Descartada" && t >= 6500 ? { opacity: 0.6 } : undefined)}
            />
            <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
              {[
                ["Elegibilidad", "25"],
                ["Sueldo vs p50", "25"],
                ["Solape", "15"],
                ["Remote-first", "10"],
                ["Ofertas", "10"],
                ["Contacto", "10"],
                ["Encaje", "5"],
              ].map(([k, v], i) => (
                <span key={k} style={{ padding: "8px 12px", borderRadius: 10, background: (i === 0 && phase === 1) || (i === 1 && phase === 2) || (i >= 2 && phase === 3) ? "#fff4dc" : "#f6f5fb", fontSize: 13, ...rise(inn(t, 2000 + i * 150, 300), 6) }}>
                  {k} <b>{v}</b>
                </span>
              ))}
              <span style={{ marginLeft: "auto", padding: "8px 12px", borderRadius: 10, background: "#e7f6f3", fontSize: 13, fontWeight: 800, color: GREEN }}>= 100</span>
            </div>
            <small style={{ display: "block", marginTop: 10, color: MUTED }}>Empresas inventadas · tipo BCE 3 dic. 2026 (1 USD = 0,9236 EUR) · p50 Product Designer España 49.517 €</small>
          </div>
        </SheetShell>
      </AppWindow>
    </div>
  );
}

// ── 18 · Top 30 ───────────────────────────────────────────
function Top30({ t }: SceneProps) {
  const filt = t >= 4500;
  const kpi = [
    { k: "Candidatas", v: 36, at: 1000, c: INK },
    { k: "Descartadas (solo EE. UU.)", v: 6, at: 4500, c: RED },
    { k: "Prioridad A", v: 18, at: 10000, c: GREEN },
    { k: "Prioridad B", v: 6, at: 11000, c: AMBER },
    { k: "Prioridad C", v: 6, at: 12000, c: MUTED },
  ];
  const next = ["Pedir referencia a su diseñadora", "Aplicar hoy: oferta de hace 2 días", "Aplicar y escribir al hiring manager", "Aplicar hoy", "Café virtual con su contacto", "Adaptar portfolio a pagos", "Aplicar con caso de checkout", "Escribir a su contacto"];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 50, top: 30, width: 300, display: "grid", gap: 10 }}>
        {kpi.map((x) => (
          <div key={x.k} style={{ ...panel, position: "relative", padding: "14px 18px", ...rise(inn(t, x.at, 500), 12) }}>
            <small style={{ color: MUTED, fontWeight: 700 }}>{x.k}</small>
            <div style={{ fontSize: 34, fontWeight: 800, color: x.c }}>{count(t, x.at, x.at + 1200, 0, x.v)}</div>
          </div>
        ))}
        <div style={{ ...panel, position: "relative", padding: "14px 18px", background: "#111", color: "#fff", ...pop(inn(t, 13000, 500)) }}>
          <small style={{ color: "#ffb547", fontWeight: 800 }}>TU MAPA</small>
          <div style={{ fontSize: 34, fontWeight: 800 }}>30 empresas</div>
        </div>
      </div>
      <div style={{ ...panel, left: 380, top: 30, width: 850, height: 610, padding: 0, overflow: "hidden", ...rise(inn(t, 0, 600), 20) }}>
        <div style={{ padding: "12px 18px", background: XL, color: "#fff", display: "flex", gap: 10, alignItems: "center" }}>
          <Glyph k="sheets" size={20} />
          <b>Empresas · {filt ? "Prioridad ≠ Descartada · orden: Puntuación ↓" : "sin filtrar"}</b>
        </div>
        <Grid
          t={t}
          at={filt ? 5000 : 300}
          every={140}
          rowH={46}
          font={13}
          cols={[
            { h: "#", w: 40, align: "center" },
            { h: "Empresa", w: 150 },
            { h: "Sector", w: 170 },
            { h: "Modelo", w: 100 },
            { h: "Pts", w: 60, align: "right" },
            { h: "Prio", w: 60, align: "center" },
            { h: "Próximo paso", w: 270 },
          ]}
          rows={TOP.slice(0, 11).map((c, i) => [
            <b key="n">{i + 1}</b>,
            <b key="c">{c.co}</b>,
            c.sec,
            <Tag key="m" tone="info">{c.el}</Tag>,
            <b key="s">{c.sc}</b>,
            <Tag key="p" tone="ok">A</Tag>,
            <span key="x" style={{ opacity: inn(t, 15000 + i * 120, 300) }}>{next[i] ?? "Aplicar"}</span>,
          ])}
        />
      </div>
      <Turn t={t} at={19500} min={9} />
    </div>
  );
}

// ── 19 · La rutina del lunes ──────────────────────────────
function Rutina({ t }: SceneProps) {
  const blocks = [
    { k: "Alertas de LinkedIn", m: "8 min", at: 4500 },
    { k: "X-ray de la semana", m: "7 min", at: 6000 },
    { k: "5 empresas nuevas puntuadas", m: "10 min", at: 7500 },
    { k: "Pestaña Resumen", m: "5 min", at: 10000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 40, width: 640, height: 580, padding: 24, ...rise(inn(t, 0, 600), 20) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>CALENDARIO · CADA LUNES</small>
        <h3 style={{ margin: "4px 0 16px", fontSize: 26 }}>09:00 – 09:30 · Mapa remoto</h3>
        <div style={{ display: "grid", gap: 10 }}>
          {blocks.map((b) => (
            <div key={b.k} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 12, background: "#f6f5fb", borderLeft: `5px solid ${t >= b.at ? OK : "#cfcbe3"}`, ...rise(inn(t, b.at, 400), 10) }}>
              <b style={{ flex: 1, fontSize: 16 }}>{b.k}</b>
              <Tag tone="info">{b.m}</Tag>
            </div>
          ))}
        </div>
        <Rule t={t} at={15500} until={22000} label="La joya" style={{ position: "relative", top: 0, left: 0, marginTop: 18, width: "100%", boxSizing: "border-box" }}>
          Ordena por fecha y aplica en las primeras 48 horas: f_TPR=r86400 te enseña solo las de ayer.
        </Rule>
      </div>
      <div style={{ ...panel, left: 720, top: 40, width: 510, height: 580, padding: 24, ...rise(inn(t, 10000, 600), 20) }}>
        <b style={{ fontSize: 18 }}>Resumen · ¿qué fuente te da más A?</b>
        <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
          {[
            ["Himalayas · España", 4, 5],
            ["X-ray (Greenhouse, Lever, Ashby)", 4, 7],
            ["Wellfound", 3, 6],
            ["Directorio remote-first", 3, 4],
            ["LinkedIn · España + remoto", 2, 7],
            ["LinkedIn · mundo + EMEA", 2, 4],
            ["LinkedIn · mundo", 0, 3],
          ].map(([k, a, n], i) => (
            <div key={k as string} style={{ fontSize: 13.5 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{k}</span>
                <b style={{ color: a === 0 ? RED : GREEN }}>{a} A</b>
              </div>
              <div style={{ height: 10, borderRadius: 5, background: "#f1f0f6", marginTop: 3 }}>
                <i style={{ display: "block", height: "100%", borderRadius: 5, background: a === 0 ? RED : OK, width: `${((a as number) / 7) * 100 * inn(t, 10500 + i * 150, 500)}%`, minWidth: a === 0 ? 0 : 4 }} />
              </div>
              <small style={{ color: MUTED }}>{n} empresas</small>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED }}>Ejemplo del caso inventado. «Mundo» sin filtro: 0 A. Déjala.</small>
      </div>
    </div>
  );
}

// ── 20 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  return (
    <ErrorsRow
      t={t}
      heading={
        <>
          4 errores que hacen <em>perder semanas</em>
        </>
      }
      cards={[
        { at: 3500, title: "Aplicar a US-only", fix: "Semáforo antes", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«United States (Remote)» · «401(k)» · Solicitar →</span>, good: <span style={{ fontSize: 13.5 }}>Cmd/Ctrl + F: «authorized», «W-2», «Deel», «EMEA». Rojo: descartada.</span> },
        { at: 8500, title: "Dólares contra euros", fix: "Tipo del día y p50", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«97.500 $ frente a 49.517 €: ¡el doble!»</span>, good: <span style={{ fontSize: 13.5 }}>97.500 $ ≈ 90.051 € (BCE) = 182 % de la p50 de España.</span> },
        { at: 13500, title: "Un dato flojo", fix: "Dos fuentes y el nº de datos", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Levels dice 49.517 €»</span>, good: <span style={{ fontSize: 13.5 }}>47 salarios: contrastado con Glassdoor e Indeed.</span> },
        {
          at: 19000,
          title: "100 sin puntuar",
          fix: "30 priorizadas",
          bad: <b style={{ fontSize: 42, color: BAD }}>100</b>,
          good: (
            <div style={{ textAlign: "center" }}>
              <b style={{ fontSize: 42, color: OK }}>30</b>
              <div style={{ fontSize: 13, color: MUTED }}>con puntuación y siguiente paso</div>
            </div>
          ),
        },
      ]}
    />
  );
}

// ── 21 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks: { at: number; x: number; y: number; title: string; body: ReactNode; k: GlyphKind }[] = [
    { at: 0, x: 60, y: 110, title: "Sueldos de tus 3 roles", body: <span>p25 · p50 · p75 · p90, nº de salarios y contraste en Glassdoor</span>, k: "levels" },
    { at: 5000, x: 660, y: 110, title: "2 búsquedas con alerta", body: <span>España + remoto · Mundo + EMEA OR Europe OR CET</span>, k: "linkedin" },
    { at: 9500, x: 60, y: 350, title: "30 empresas priorizadas", body: <span><b style={{ fontSize: 30 }}>30</b> en el mapa · <Tag tone="ok">18 A</Tag> <Tag tone="warn">6 B</Tag> <Tag tone="mute">6 C</Tag></span>, k: "sheets" },
    { at: 14000, x: 660, y: 350, title: "Lunes, 09:00", body: <span>30 minutos: alertas, X-ray, 5 nuevas y Resumen</span>, k: "calendar" },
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
      <Turn t={t} at={15000} min={3} />
    </div>
  );
}

// ── 22 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Roles por sueldo, 2 búsquedas con alerta y 30 empresas priorizadas"],
        ["El kit", "Hoja, búsquedas, guía, prompts, fuentes, CSV y gráfico"],
        ["Checklist", "Ficha, sueldos, semáforo, 40 candidatas, top 30 y rutina"],
      ]}
      next="Tu sueldo objetivo y lo que te queda neto"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  ficha: Ficha,
  "roles-pagan": RolesPagan,
  "levels-rango": LevelsRango,
  "linkedin-url": LinkedinUrl,
  "linkedin-mundo": LinkedinMundo,
  "leer-remote": LeerRemote,
  semaforo: Semaforo,
  xray: Xray,
  wellfound: Wellfound,
  "eor-pistas": EorPistas,
  "claude-clasifica": ClaudeClasifica,
  "hoja-puntuacion": HojaPuntuacion,
  top30: Top30,
  rutina: Rutina,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};

// ══════════════════════════════════════════════════════════
//  Piezas comunes de la escena (copiadas por vídeo para poder tocar uno
//  sin mover los demás).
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

type GlyphKind = "linkedin" | "levels" | "wellfound" | "himalayas" | "glassdoor" | "indeed" | "claude" | "chatgpt" | "gemini" | "google" | "sheets" | "calendar";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "linkedin":
      return tile(
        "#e8f1fb",
        <>
          <rect x="9" y="13" width="22" height="16" rx="3" fill="none" stroke={LI} strokeWidth="2.6" />
          <path d="M16 13v-3h8v3" stroke={LI} strokeWidth="2.6" fill="none" />
          <path d="M9 20h22" stroke={LI} strokeWidth="2" />
        </>,
      );
    case "levels":
      return tile(
        "#1b1b1f",
        <>
          <rect x="9" y="24" width="5" height="8" rx="1.5" fill="#7bd389" />
          <rect x="17.5" y="17" width="5" height="15" rx="1.5" fill="#4caf50" />
          <rect x="26" y="10" width="5" height="22" rx="1.5" fill="#2e7d32" />
        </>,
      );
    case "wellfound":
      return tile(
        "#fff0f0",
        <>
          <path d="M8 13l5 15 4-11 4 11 4-11 4 11 3-15" stroke={WF} strokeWidth="2.8" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        </>,
      );
    case "himalayas":
      return tile(
        "#eef3ff",
        <>
          <path d="M5 30l10-15 6 8 4-5 10 12z" fill="#4f6bff" />
          <path d="M13 18l2-3 3 4" stroke="#fff" strokeWidth="1.8" fill="none" />
        </>,
      );
    case "glassdoor":
      return tile(
        "#e8f7ee",
        <>
          <rect x="11" y="9" width="18" height="16" rx="2" fill="none" stroke="#0caa41" strokeWidth="3" />
          <path d="M11 29h18" stroke="#0caa41" strokeWidth="3" strokeLinecap="round" />
        </>,
      );
    case "indeed":
      return tile(
        "#eaf0ff",
        <>
          <circle cx="21" cy="11" r="3" fill="#2557a7" />
          <path d="M21 17v14" stroke="#2557a7" strokeWidth="4" strokeLinecap="round" />
          <path d="M10 12c4-5 12-6 20-3" stroke="#2557a7" strokeWidth="2" fill="none" />
        </>,
      );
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
    case "google":
      return tile(
        "#fff",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke="#4285f4" strokeWidth="4.4" strokeDasharray="52 18" />
          <path d="M20 20h11" stroke="#4285f4" strokeWidth="4.4" />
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
    case "calendar":
      return tile(
        "#e8f1ff",
        <>
          <rect x="8" y="10" width="24" height="22" rx="4" fill="none" stroke="#1a73e8" strokeWidth="2.6" />
          <path d="M8 17h24M14 7v6M26 7v6" stroke="#1a73e8" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="13" y="21" width="6" height="5" rx="1" fill="#1a73e8" />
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
        <circle cx="150" cy="150" r="120" stroke="url(#gr-ring-mapa)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ringP)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="gr-ring-mapa" x1="0" x2="1">
            <stop offset="0" stopColor="#ff8a6a" />
            <stop offset="1" stopColor="#e4462f" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ringP * 45)}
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
    <div className="axr-vs__rule" style={{ ...rise(inn(t, at)), opacity: o, ...(style?.top !== undefined ? { bottom: "auto" } : {}), ...(style?.width !== undefined ? { maxWidth: "none" } : {}), ...style }}>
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
        const w = 272;
        const g = 22;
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

function Tag({ children, tone = "ok", style }: { children: ReactNode; tone?: "ok" | "warn" | "bad" | "info" | "mute"; style?: CSSProperties }) {
  const c = {
    ok: ["#e7f6f3", "#0b7a6b"],
    warn: ["#fff4dc", "#8a5a00"],
    bad: ["#fdecea", "#b3261e"],
    info: ["#ecebff", "#4a3bd6"],
    mute: ["#f1f0f6", "#6c6880"],
  }[tone];
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 8px", borderRadius: 999, background: c[0], color: c[1], fontSize: 11.5, fontWeight: 700, whiteSpace: "nowrap", ...style }}>{children}</span>;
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
  numbers,
  firstRow = 2,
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
  numbers?: boolean;
  firstRow?: number;
  rowStyle?: (i: number) => CSSProperties | undefined;
}) {
  const tpl = `${numbers ? "34px " : ""}${cols.map((c) => `${c.w}px`).join(" ")}`;
  const cell = (align?: string): CSSProperties => ({
    padding: "0 10px",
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
    <div style={{ fontSize: font, color: INK }}>
      <div style={{ display: "grid", gridTemplateColumns: tpl, height: rowH - 4, background: "#f7f6fb", fontWeight: 700, color: MUTED, fontSize: font - 1, borderBottom: `1px solid ${LINE}` }}>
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
          <div key={i} style={{ display: "grid", gridTemplateColumns: tpl, height: rowH, borderBottom: `1px solid ${LINE}`, background: hl?.includes(i) ? "#fff4dc" : "#fff", opacity: p, transform: `translateY(${(1 - p) * 8}px)`, ...rowStyle?.(i) }}>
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

function es(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
