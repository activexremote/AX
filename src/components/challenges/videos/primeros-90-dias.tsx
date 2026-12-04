"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { CLAUDE_INSTRUCCIONES, IMPACT_FORMULA, MANUAL_EJEMPLO, PLAN, STAKEHOLDERS, UPDATE_EJEMPLO, cuadrante } from "@/lib/challenges/videos/primeros-90-dias";

// ══════════════════════════════════════════════════════════
//  Challenge 40 · Tus primeros 90 días en remoto
//  Versión PRO · 24 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/primeros-90-dias.ts: los instantes de aquí van
//  atados a esos subtítulos.
//
//  Caso inventado: Sam Ortega, analista de producto en la empresa ficticia
//  Fjord Analytics, y su equipo (todas las personas son inventadas). Los
//  mismos datos que los descargables (scripts/challenges/primeros-90-dias/
//  build.py).
// ══════════════════════════════════════════════════════════

const C = "#0891b2";
const C_DARK = "#0e5f75";
const XL = "#107c41";
const INPUT_BG = "#fff4dc";
const CALC_BG = "#f3f2f8";
const SLACK = "#4a154b";
const LOOM = "#625df5";
const CLAUDE = "#d97757";

const SAM = { ini: "SO", col: "#0e7490" };
const P = Object.fromEntries(STAKEHOLDERS.map((s) => [s.n.split(" ")[0], s])) as Record<string, (typeof STAKEHOLDERS)[number]>;

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: size > 30 ? "50%" : 6, background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

// ── Notion ────────────────────────────────────────────────
function NotionShell({ title, crumbs, children, side }: { title?: ReactNode; crumbs: string; children: ReactNode; side?: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: "#37352f", fontSize: 13.5 }}>
      <aside style={{ width: 220, background: "#f7f7f5", padding: "12px 10px", display: "grid", alignContent: "start", gap: 4, fontSize: 13 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 6px", fontWeight: 700 }}>
          <Avatar p={SAM} size={20} /> Espacio de Sam
        </span>
        <span style={{ padding: "4px 6px", color: "#787774" }}>⌕ Buscar</span>
        <span style={{ padding: "4px 6px", color: "#787774" }}>⌂ Inicio</span>
        <small style={{ color: "#9b9a97", margin: "10px 6px 2px", fontWeight: 700 }}>Privado</small>
        {side ?? (
          <>
            <span style={{ padding: "4px 6px", borderRadius: 4, background: "#ebebea", fontWeight: 600 }}>▤ Mis primeros 90 días</span>
            <span style={{ padding: "4px 6px 4px 22px", color: "#5f5e5b" }}>▦ Impact log</span>
            <span style={{ padding: "4px 6px 4px 22px", color: "#5f5e5b" }}>▦ Stakeholders</span>
            <span style={{ padding: "4px 6px 4px 22px", color: "#5f5e5b" }}>▦ Updates</span>
          </>
        )}
        <span style={{ padding: "4px 6px", color: "#787774", marginTop: 10 }}>↥ Importar</span>
      </aside>
      <div style={{ flex: 1, minWidth: 0, position: "relative" }}>
        <div style={{ padding: "10px 18px", color: "#787774", fontSize: 12.5, display: "flex" }}>
          {crumbs}
          <span style={{ marginLeft: "auto" }}>Compartir · ☆ · ···</span>
        </div>
        <div style={{ padding: "8px 56px", overflow: "hidden" }}>
          {title && <h1 style={{ margin: "6px 0 12px", fontSize: 30, fontWeight: 700, color: "#37352f", letterSpacing: "-0.01em" }}>{title}</h1>}
          {children}
        </div>
      </div>
    </div>
  );
}

function NBlock({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ padding: "3px 0", lineHeight: 1.5, ...style }}>{children}</div>;
}

// ── Hoja de cálculo ───────────────────────────────────────
const TABS = ["Instrucciones", "Plan", "Stakeholders", "Updates", "Impact log", "Panel"];

function SheetShell({ active, cell, formula, children }: { active: string; cell: string; formula: ReactNode; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={22} />
        <b>plan-30-60-90-remoto.xlsx</b>
        <span style={{ marginLeft: 18, display: "flex", gap: 14, opacity: 0.9, fontSize: 12 }}>
          {["Archivo", "Editar", "Ver", "Insertar", "Formato", "Datos"].map((x) => (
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
      <div style={{ display: "flex", gap: 2, padding: "0 10px", height: 30, alignItems: "stretch", background: "#f6f6f8", borderTop: `1px solid ${LINE}`, fontSize: 11.5 }}>
        {TABS.map((x) => (
          <span key={x} style={{ padding: "0 12px", display: "flex", alignItems: "center", fontWeight: x === active ? 800 : 500, color: x === active ? XL : MUTED, background: x === active ? "#fff" : undefined, borderBottom: x === active ? `3px solid ${XL}` : undefined }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Slack ─────────────────────────────────────────────────
function SlackShell({ channel, children, composer, status, overlay }: { channel: string; children: ReactNode; composer?: ReactNode; status?: string; overlay?: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: "#1d1c1d", fontSize: 13.5 }}>
      <aside style={{ width: 230, background: SLACK, color: "#e9d7ea", padding: "12px 10px", display: "grid", alignContent: "start", gap: 4, fontSize: 13 }}>
        <b style={{ color: "#fff", fontSize: 15, padding: "2px 8px 8px" }}>Fjord Analytics ▾</b>
        {["Hilos", "Menciones", "Borradores y enviados"].map((x) => (
          <span key={x} style={{ padding: "3px 8px", opacity: 0.8 }}>
            {x}
          </span>
        ))}
        <small style={{ margin: "10px 8px 2px", opacity: 0.7 }}>Canales</small>
        {["general", "producto-updates", "onboarding-squad", "datos"].map((x) => (
          <span key={x} style={{ padding: "3px 8px", borderRadius: 6, background: x === channel ? "#1164a3" : undefined, color: x === channel ? "#fff" : undefined, fontWeight: x === channel ? 700 : 400 }}>
            # {x}
          </span>
        ))}
        <small style={{ margin: "10px 8px 2px", opacity: 0.7 }}>Mensajes directos</small>
        {["Ingrid Holm", "Priya Nair", "Marc Soler"].map((x) => (
          <span key={x} style={{ padding: "3px 8px", display: "flex", alignItems: "center", gap: 6 }}>
            <i style={{ width: 8, height: 8, borderRadius: "50%", background: "#2bac76" }} /> {x}
          </span>
        ))}
        <div style={{ marginTop: 14, padding: "8px 8px", borderRadius: 8, background: "rgba(255,255,255,.08)", display: "flex", alignItems: "center", gap: 8 }}>
          <Avatar p={SAM} size={26} />
          <span style={{ minWidth: 0, lineHeight: 1.2 }}>
            <b style={{ color: "#fff", fontSize: 12.5 }}>Sam Ortega</b>
            <br />
            <small style={{ opacity: 0.85 }}>{status ?? "Activo"}</small>
          </span>
        </div>
      </aside>
      <div style={{ flex: 1, minWidth: 0, position: "relative", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "10px 18px", borderBottom: "1px solid #e8e8e8", fontWeight: 800, fontSize: 15 }}># {channel}</div>
        <div style={{ flex: 1, overflow: "hidden", padding: "10px 18px", display: "grid", alignContent: "end", gap: 10 }}>{children}</div>
        <div style={{ margin: "0 18px 14px", border: "1px solid #c8c8c8", borderRadius: 8, overflow: "hidden" }}>
          <div style={{ padding: "10px 12px", minHeight: 40, fontSize: 13, whiteSpace: "pre-wrap", maxHeight: 150, overflow: "hidden" }}>{composer ?? <span style={{ color: "#888" }}>Enviar mensaje a #{channel}</span>}</div>
          <div style={{ display: "flex", alignItems: "center", padding: "6px 10px", background: "#f8f8f8", color: "#777", fontSize: 12 }}>
            <span>+ Aa ☺ @</span>
            <span style={{ marginLeft: "auto", display: "flex", borderRadius: 4, overflow: "hidden" }}>
              <i style={{ fontStyle: "normal", padding: "4px 10px", background: "#007a5a", color: "#fff", fontWeight: 700 }}>➤</i>
              <i style={{ fontStyle: "normal", padding: "4px 8px", background: "#007a5a", color: "#fff", borderLeft: "1px solid #0a5c45" }}>▾</i>
            </span>
          </div>
        </div>
        {overlay}
      </div>
    </div>
  );
}

function SlackMsg({ p, name, time, children, style }: { p: { ini: string; col: string }; name: string; time: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ display: "flex", gap: 10, ...style }}>
      <Avatar p={p} size={34} />
      <div style={{ minWidth: 0, lineHeight: 1.45 }}>
        <b>{name}</b> <small style={{ color: "#777" }}>{time}</small>
        <div style={{ whiteSpace: "pre-wrap" }}>{children}</div>
      </div>
    </div>
  );
}

// ── Claude ────────────────────────────────────────────────
function ClaudeShell({ children, input, project = "Updates semanales" }: { children: ReactNode; input: ReactNode; project?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#faf9f5", color: "#29261b", fontSize: 13.5 }}>
      <aside style={{ width: 210, borderRight: "1px solid #e8e5da", padding: "14px 12px", display: "grid", alignContent: "start", gap: 8, fontSize: 13 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700 }}>
          <Glyph k="claude" size={22} /> Claude
        </span>
        <span style={{ padding: "6px 8px", borderRadius: 8, background: "#f0eee6" }}>＋ Nuevo chat</span>
        <small style={{ color: "#8a8574", marginTop: 6 }}>Proyectos</small>
        <span style={{ padding: "6px 8px", borderRadius: 8, background: "#ebe7da", fontWeight: 600 }}>▣ {project}</span>
      </aside>
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "12px 24px", fontWeight: 700 }}>{project}</div>
        <div style={{ flex: 1, overflow: "hidden", padding: "0 34px", display: "grid", alignContent: "start", gap: 12 }}>{children}</div>
        <div style={{ margin: "0 34px 16px", padding: "12px 16px", borderRadius: 16, border: "1px solid #ddd8c8", background: "#fff", minHeight: 44, fontSize: 12.5, color: "#555", maxHeight: 96, overflow: "hidden", whiteSpace: "pre-wrap" }}>{input}</div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Tus primeros 90 días en remoto" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 250, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  const head = (bg: string, k: GlyphKind, label: string, right?: ReactNode) => (
    <div style={{ padding: "10px 16px", background: bg, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
      <Glyph k={k} size={20} />
      <b>{label}</b>
      <span style={{ marginLeft: "auto", fontSize: 13 }}>{right}</span>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t < 5500)}>
        {head("#37352f", "notion", "Plan 30-60-90", "con Ingrid ✓")}
        <div style={{ display: "flex", gap: 10, padding: 16 }}>
          {PLAN.map((p, i) => (
            <div key={p.k} style={{ flex: 1, padding: 12, borderRadius: 12, background: ["#e0f2fe", "#ecebff", "#e7f6f3"][i], ...rise(inn(t, 400 + i * 400, 400), 10) }}>
              <small style={{ color: MUTED, fontWeight: 700 }}>{p.fase}</small>
              <b style={{ display: "block", fontSize: 17 }}>{p.k}</b>
              <small style={{ color: C_DARK, fontWeight: 700 }}>hasta el {p.fin.slice(0, 5)}</small>
              <div style={{ height: 8, borderRadius: 4, background: "rgba(0,0,0,.08)", marginTop: 10, overflow: "hidden" }}>
                <i style={{ display: "block", height: "100%", width: `${[100, 60, 20][i] * inn(t, 800 + i * 400, 900)}%`, background: C }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={box(660, 40, 5300, t >= 5500 && t < 10500)}>
        {head(C_DARK, "map", "Stakeholders", "8 personas")}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, padding: 14 }}>
          {STAKEHOLDERS.slice(0, 6).map((s, i) => (
            <div key={s.n} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, ...rise(inn(t, 5600 + i * 200, 300), 6) }}>
              <Avatar p={s} size={28} />
              <span style={{ minWidth: 0, lineHeight: 1.25 }}>
                <b>{s.n}</b>
                <br />
                <small style={{ color: MUTED }}>{cuadrante(s.infl, s.int)}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div style={box(60, 310, 10300, t >= 10500 && t < 16000)}>
        {head(SLACK, "slack", "#producto-updates", "viernes 14:30")}
        <div style={{ padding: "12px 16px", fontSize: 12.5, lineHeight: 1.5 }}>
          <b>Update semanal · Sam · semana 2</b>
          {[
            ["Hecho", "Mapa de métricas: 14, 3 con definición distinta"],
            ["Siguiente", "Jueves: una única definición de «cuenta activada»"],
            ["Bloqueos", "Sin acceso al warehouse (DATA-412)"],
            ["Pido", "@Priya: acceso de lectura antes del miércoles"],
          ].map(([k, v], i) => (
            <div key={k} style={{ display: "flex", gap: 8, ...rise(inn(t, 10800 + i * 400, 300), 6) }}>
              <b style={{ width: 74, color: C_DARK }}>{k}</b>
              <span>{v}</span>
            </div>
          ))}
          <div style={{ marginTop: 6, display: "flex", gap: 6, ...pop(inn(t, 13000, 400)) }}>
            <Tag tone="ok">✓ 3 reacciones</Tag>
            <Tag tone="info">Priya respondió en el hilo</Tag>
          </div>
        </div>
      </div>
      <div style={box(660, 310, 15800, t >= 16000)}>
        {head("#37352f", "notion", "Impact log", "competencias")}
        <div style={{ padding: 16, display: "grid", gap: 8 }}>
          {[
            ["Ejecución", 3],
            ["Impacto", 2],
            ["Colaboración", 2],
            ["Comunicación", 1],
          ].map(([k, v], i) => (
            <div key={k as string} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13.5 }}>
              <span style={{ width: 110 }}>{k}</span>
              <i style={{ display: "block", height: 16, borderRadius: 4, background: C, width: `${(Number(v) / 3) * 60 * inn(t, 16200 + i * 250, 500)}%` }} />
              <b>{v}</b>
            </div>
          ))}
          <small style={{ color: MUTED, ...rise(inn(t, 17800, 400), 6) }}>8 logros con evidencia · listos para la evaluación de los 90 días</small>
        </div>
      </div>
      <div style={{ position: "absolute", left: 290, top: 590, width: 700, padding: "12px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 21, textAlign: "center", ...pop(inn(t, 19000, 600)) }}>Que tu trabajo se vea sin estar en la oficina.</div>
    </div>
  );
}

// ── 03 · Herramientas ─────────────────────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const JOBS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Plan e impact log",
    at: 4500,
    pickAt: 7500,
    opts: [
      { k: "notion", name: "Notion", plan: "Free · Plus 9,50 €/mes" },
      { k: "gdocs", name: "Google Docs", plan: "Gratis" },
      { k: "confluence", name: "Confluence", plan: "Free hasta 10 usuarios" },
    ],
    reason: "Bases de datos desde CSV y la fórmula que escribe tu evaluación.",
  },
  {
    job: "Redactar updates",
    at: 10000,
    pickAt: 13000,
    opts: [
      { k: "claude", name: "Claude", plan: "Gratis · Pro 17 $/mes anual" },
      { k: "chatgpt", name: "ChatGPT", plan: "Gratis · Plus 20 $/mes" },
      { k: "gemini", name: "Gemini", plan: "Gratis · AI Pro 21,99 €/mes" },
    ],
    reason: "Proyecto con tu formato fijo. Manda la política de tu empresa.",
  },
  {
    job: "Comunicar en asíncrono",
    at: 16000,
    pickAt: 18500,
    opts: [
      { k: "slack", name: "Slack", plan: "Lo pone tu empresa" },
      { k: "teams", name: "Microsoft Teams", plan: "Con Microsoft 365" },
      { k: "gchat", name: "Google Chat", plan: "Con Workspace" },
    ],
    reason: "Estado, horario, programar y hilos a dos clics.",
  },
  {
    job: "Demos en vídeo",
    at: 20500,
    pickAt: 23000,
    opts: [
      { k: "loom", name: "Loom", plan: "Gratis: 25 vídeos de 5 min" },
      { k: "vidyard", name: "Vidyard", plan: "Gratis: 5 vídeos/mes" },
      { k: "mac", name: "Grabación de macOS", plan: "Gratis" },
    ],
    reason: "Enlace al instante y comentarios por segundo.",
  },
];

function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        4 trabajos · 3 candidatas · <em>elegimos la mejor</em>
      </h2>
      {JOBS.map((j, ji) => (
        <div key={j.job} style={{ ...panel, left: 40 + ji * 302, top: 150, width: 288, height: 430, padding: 16, ...rise(inn(t, j.at - 300, 500), 20), opacity: t < j.at - 300 ? 0.12 : 1 }}>
          <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>TRABAJO {ji + 1}</small>
          <b style={{ display: "block", fontSize: 19, margin: "4px 0 12px" }}>{j.job}</b>
          <div style={{ display: "grid", gap: 8 }}>
            {j.opts.map((o, oi) => {
              const picked = t >= j.pickAt && oi === 0;
              const dim = t >= j.pickAt && oi > 0;
              return (
                <div key={o.name} style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 10px", borderRadius: 12, border: `2px solid ${picked ? OK : LINE}`, background: picked ? "#effaf7" : "#fff", opacity: dim ? 0.55 : 1, ...rise(inn(t, j.at + oi * 400, 400), 10) }}>
                  <Glyph k={o.k} size={32} />
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ fontSize: 14 }}>{o.name}</b>
                    <br />
                    <small style={{ color: MUTED }}>{o.plan}</small>
                  </span>
                  {picked && <Tag tone="ok">✓</Tag>}
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 14, padding: "12px 14px", borderRadius: 12, background: "#f6f5fb", fontSize: 13.5, lineHeight: 1.4, ...rise(inn(t, j.pickAt + 300, 500), 8) }}>
            <b>Por qué gana: </b>
            {j.reason}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── 04 · El caso ──────────────────────────────────────────
const CITIES: { c: string; utc: number; x: number; y: number; who: string[] }[] = [
  { c: "Lisboa", utc: 0, x: 120, y: 330, who: ["Lucía"] },
  { c: "Madrid", utc: 1, x: 250, y: 300, who: ["Sam", "Tomás", "Marc"] },
  { c: "Ámsterdam", utc: 1, x: 330, y: 150, who: ["Ingrid", "Jonas", "Aiko"] },
  { c: "Bangalore", utc: 5.5, x: 520, y: 380, who: ["Priya"] },
];

function Caso({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 460, padding: 26, ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>CASO DE EJEMPLO (INVENTADO)</small>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 14 }}>
          <Avatar p={SAM} size={72} />
          <div>
            <b style={{ fontSize: 26 }}>Sam Ortega</b>
            <div style={{ color: MUTED, fontSize: 15 }}>Analista de producto · Fjord Analytics</div>
          </div>
        </div>
        <div style={{ display: "grid", gap: 10, marginTop: 20, fontSize: 15 }}>
          {[
            ["Empieza", "Lunes 11/01/2027", 5000],
            ["Desde", "Madrid (UTC+1)", 5800],
            ["Manager", "Ingrid Holm, Head of Product", 6600],
            ["Empresa", "Remote-first, sin oficina", 7400],
          ].map(([k, v, at]) => (
            <div key={k as string} style={{ display: "flex", gap: 12, padding: "9px 12px", borderRadius: 10, background: "#f6f5fb", ...rise(inn(t, at as number, 400), 8) }}>
              <b style={{ width: 86, color: C_DARK }}>{k}</b>
              <span>{v}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 550, top: 60, width: 670, height: 500, padding: 0, overflow: "hidden", ...rise(inn(t, 9500, 600), 24) }}>
        <div style={{ padding: "16px 22px", fontWeight: 800, fontSize: 17 }}>El equipo: 4 ciudades, 3 husos</div>
        <svg width={670} height={440} style={{ position: "absolute", left: 0, top: 50 }} aria-hidden>
          {CITIES.map((c, i) =>
            i === 1 ? null : <path key={c.c} d={`M250 300 Q ${(250 + c.x) / 2} ${Math.min(300, c.y) - 60} ${c.x} ${c.y}`} stroke={C} strokeWidth={2} strokeDasharray="5 6" fill="none" opacity={inn(t, 10500 + i * 300, 600)} />,
          )}
        </svg>
        {CITIES.map((c, i) => (
          <div key={c.c} style={{ position: "absolute", left: c.x - 60, top: c.y + 20, width: 150, textAlign: "center", ...pop(inn(t, 10000 + i * 350, 500)) }}>
            <div style={{ display: "flex", justifyContent: "center", gap: -4 }}>
              {c.who.map((w) => (
                <span key={w} style={{ marginLeft: -6 }}>
                  <Avatar p={w === "Sam" ? SAM : P[w]} size={34} />
                </span>
              ))}
            </div>
            <b style={{ display: "block", marginTop: 4 }}>{c.c}</b>
            <small style={{ color: MUTED }}>UTC{c.utc >= 0 ? "+" : ""}{String(c.utc).replace(".", ",")}</small>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 60, top: 590, width: 1160, padding: "16px 22px", borderRadius: 16, background: "#161326", color: "#fff", fontSize: 20, fontWeight: 800, textAlign: "center", ...pop(inn(t, 14000, 600)) }}>Nadie te ve trabajar. Lo que no escribes, no existe.</div>
    </div>
  );
}

// ── 05 · Cuentas ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number; warn?: boolean }[] = [
    { k: "notion", name: "Notion", url: "notion.so/signup", plan: "Free · Plus gratis con email educativo", at: 3000 },
    { k: "claude", name: "Claude (o la IA que apruebe tu empresa)", url: "claude.ai", plan: "Lee antes la política de IA", at: 8000, warn: true },
    { k: "slack", name: "Slack de tu empresa", url: "fjord-analytics.slack.com", plan: "Lo pone tu empresa", at: 12500 },
    { k: "loom", name: "Loom", url: "loom.com/signup", plan: "Starter gratis · 5 min por vídeo", at: 14500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 70, width: 820, height: 480, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>PREPARACIÓN · ENLACES Y CUENTAS</small>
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
                  <code style={{ fontSize: 13, color: C_DARK }}>{r.url}</code>
                </span>
                <Tag tone={r.warn ? "warn" : "ok"}>{r.plan}</Tag>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 910, top: 120, width: 310, padding: 20, ...pop(inn(t, 15500, 500)) }}>
        <b style={{ fontSize: 30, color: LOOM }}>5:00</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>El límite por vídeo del plan gratuito de Loom. Y la duración máxima que debería tener una demo.</p>
      </div>
      <Cursor
        t={t}
        path={[
          [2400, [700, 680]],
          [2900, [560, 235]],
          [7800, [560, 320]],
          [12300, [560, 405]],
          [14300, [560, 490]],
          [16500, [700, 680]],
        ]}
        clicks={[3000, 8000, 12500, 14500]}
      />
    </div>
  );
}

// ── 06 · El kit ───────────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "plan-30-60-90-remoto.xlsx", use: "Plan con hitos, stakeholders, updates, impact log y panel.", at: 3500 },
  { ext: "MD", color: "#37352f", file: "plantilla-notion-primeros-90-dias.md", use: "La página de Notion, lista para importar.", at: 9000 },
  { ext: "CSV", color: "#00897b", file: "impact-log-notion.csv", use: "Base de datos del impact log.", at: 10200 },
  { ext: "CSV", color: "#5b4bf5", file: "stakeholders-notion.csv", use: "Base de datos del mapa de personas.", at: 11400 },
  { ext: "DOCX", color: "#2b579a", file: "manual-de-mi.docx", use: "Plantilla de una página y el ejemplo de Sam.", at: 13500 },
  { ext: "MD", color: CLAUDE, file: "updates-asincronos-y-prompts.md", use: "Formato, ejemplos, normas y prompts.", at: 15500 },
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
              <span style={{ display: "inline-block", marginTop: 10, color: C_DARK, fontWeight: 700, fontSize: 13 }}>↓ Descargar</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── 07 · Importar en Notion ───────────────────────────────
function NotionPlantilla({ t }: SceneProps) {
  const modal = t >= 600 && t < 4800;
  const modal2 = t >= 10000 && t < 15000;
  const page = t >= 4800;
  const dbs = t >= 14000;
  const fieldTypes = t >= 15500;
  const sections = ["1. Primer 1:1 y escucha", "2. Plan 30-60-90", "3. Stakeholders", "4. Manual de mí", "5. Updates e impact log"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={1180} h={630} url="notion.so · Espacio de Sam" style={rise(inn(t, 0, 600), 30)}>
        <NotionShell crumbs={page ? "Privado / Mis primeros 90 días" : "Privado"} title={page ? "Mis primeros 90 días" : undefined}>
          {page && (
            <div style={{ display: "flex", gap: 30 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <NBlock style={{ color: "#787774", fontSize: 13 }}>Caso de ejemplo inventado: Sam Ortega · Fjord Analytics · inicio 11/01/2027</NBlock>
                {sections.map((s, i) => (
                  <NBlock key={s} style={{ fontSize: 18, fontWeight: 700, marginTop: 8, ...rise(inn(t, 5200 + i * 350, 300), 6) }}>
                    {s}
                  </NBlock>
                ))}
              </div>
              <div style={{ width: 400, display: "grid", gap: 12, alignContent: "start" }}>
                {dbs &&
                  [
                    { n: "Impact log", cols: ["Fecha", "Qué hice", "Resultado", "Competencia"] },
                    { n: "Stakeholders", cols: ["Persona", "Influencia", "Interés", "Cadencia"] },
                  ].map((db, i) => (
                    <div key={db.n} style={{ border: "1px solid #e9e9e7", borderRadius: 8, overflow: "hidden", ...pop(inn(t, 14000 + i * 500, 400)) }}>
                      <div style={{ padding: "8px 10px", fontWeight: 700 }}>▦ {db.n}</div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", fontSize: 11.5, color: "#787774", borderTop: "1px solid #e9e9e7" }}>
                        {db.cols.map((c, j) => (
                          <span key={c} style={{ padding: "6px 8px", borderRight: "1px solid #e9e9e7", background: fieldTypes && i === 0 && (j === 0 || j === 3) ? "#fff4dc" : undefined }}>
                            {fieldTypes && i === 0 && j === 0 ? "📅 " : fieldTypes && i === 0 && j === 3 ? "◉ " : "Aa "}
                            {c}
                          </span>
                        ))}
                      </div>
                      {[0, 1, 2].map((r) => (
                        <div key={r} style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", borderTop: "1px solid #f1f1ef" }}>
                          {[0, 1, 2, 3].map((c) => (
                            <i key={c} style={{ display: "block", margin: "8px", height: 7, borderRadius: 4, background: "#ececea" }} />
                          ))}
                        </div>
                      ))}
                    </div>
                  ))}
              </div>
            </div>
          )}
        </NotionShell>
        {(modal || modal2) && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(15,15,15,.35)", display: "grid", placeItems: "center" }}>
            <div style={{ width: 460, background: "#fff", borderRadius: 10, padding: 20, boxShadow: "0 20px 50px rgba(0,0,0,.3)", ...pop(inn(t, modal ? 600 : 10000, 300)) }}>
              <b style={{ fontSize: 16 }}>Importar</b>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12 }}>
                {["Evernote", "Trello", "Texto y Markdown", "CSV", "Word", "Google Docs"].map((x) => {
                  const hot = (modal && x === "Texto y Markdown") || (modal2 && x === "CSV");
                  return (
                    <span key={x} style={{ padding: "10px 12px", borderRadius: 8, border: `1px solid ${hot ? C : "#e9e9e7"}`, background: hot ? "#e0f2fe" : "#fff", fontWeight: hot ? 700 : 400 }}>
                      {x}
                    </span>
                  );
                })}
              </div>
              <div style={{ marginTop: 12, fontSize: 12.5, color: "#787774" }}>{modal ? "plantilla-notion-primeros-90-dias.md" : "impact-log-notion.csv · stakeholders-notion.csv"}</div>
            </div>
          </div>
        )}
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [300, [600, 680]],
          [600, [140, 395]],
          [2500, [560, 400]],
          [9600, [140, 395]],
          [10800, [760, 400]],
          [15800, [870, 300]],
          [19000, [1000, 500]],
        ]}
        clicks={[600, 2700, 9800, 11000, 16000]}
      />
      <Toast t={t} at={20000} until={24000} x={470} y={600} tone="ok">
        ✓ Página y 2 bases de datos importadas
      </Toast>
    </div>
  );
}

// ── 08 · Primer 1:1 ───────────────────────────────────────
function Primer1a1({ t }: SceneProps) {
  const qs = [
    { q: "¿Qué tendría que haber conseguido el día 90 para que digas que ha sido un buen fichaje?", at: 4500, star: true },
    { q: "¿Cuáles son las 3 prioridades del equipo este trimestre, en orden?", at: 5300 },
    { q: "¿Qué decisiones puedo tomar sin preguntarte y cuáles no?", at: 6100, star2: true },
    { q: "¿Cómo prefieres que te cuente avances?", at: 6900 },
    { q: "¿Qué ha salido mal antes con personas nuevas en este puesto?", at: 7700 },
  ];
  const answer = "«Que el equipo tenga una definición única de cuenta activada y que hayamos lanzado al menos un experimento en el onboarding.»";
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ ...panel, left: 60, top: 60, width: 720, height: 600, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Avatar p={SAM} size={36} />
          <span style={{ color: MUTED, fontWeight: 700 }}>⇄</span>
          <Avatar p={P.Ingrid} size={36} />
          <b style={{ fontSize: 18 }}>Primer 1:1 · Sam × Ingrid · 30 min</b>
        </div>
        <div style={{ display: "grid", gap: 10, marginTop: 18 }}>
          {qs.map((x, i) => {
            const hot = (x.star && t >= 8500 && t < 15000) || (x.star2 && t >= 15000);
            return (
              <div key={x.q} style={{ display: "flex", gap: 12, padding: "12px 14px", borderRadius: 12, border: `2px solid ${hot ? "#ffb547" : LINE}`, background: hot ? "#fffaf0" : "#fff", ...rise(inn(t, x.at, 400), 10) }}>
                <b style={{ color: C, fontSize: 18 }}>{i + 1}</b>
                <span style={{ fontSize: 15, lineHeight: 1.4 }}>{x.q}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 810, top: 100, width: 410, padding: 22, ...rise(inn(t, 10500, 500), 16) }}>
        <small style={{ color: C, fontWeight: 800 }}>RESPUESTA LITERAL DE INGRID</small>
        <p style={{ margin: "8px 0 0", fontSize: 15.5, lineHeight: 1.5 }}>
          {typed(answer, t, 11000, 36)}
          {t > 11000 && t < 15000 && <Caret t={t} />}
        </p>
      </div>
      <div style={{ ...panel, left: 810, top: 360, width: 410, padding: 22, ...rise(inn(t, 15500, 500), 16) }}>
        <small style={{ color: C, fontWeight: 800 }}>LO QUE PUEDE DECIDIR SAM</small>
        <div style={{ display: "grid", gap: 6, marginTop: 8, fontSize: 14 }}>
          <span>✓ Qué análisis priorizar dentro del onboarding</span>
          <span>✓ Cambios en paneles internos</span>
          <span style={{ color: BAD }}>✕ Cambios en el producto sin Ingrid</span>
        </div>
      </div>
      <Rule t={t} at={20000} until={24000} style={{ left: 810, top: 560, width: 410 }}>
        Esas respuestas son tu contrato de 90 días.
      </Rule>
    </div>
  );
}

// ── 09 · Las tres fases ───────────────────────────────────
function PlanFases({ t }: SceneProps) {
  const ats = [4000, 10000, 15500];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Plan <em>30 · 60 · 90</em>
      </h2>
      {PLAN.map((p, i) => {
        const on = t >= ats[i] && (i === 2 || t < ats[i + 1]);
        return (
          <div key={p.k} style={{ ...panel, left: 60 + i * 395, top: 150, width: 370, height: 440, padding: 22, ...rise(inn(t, ats[i] - 300, 500), 20), ...ring(on), opacity: t < ats[i] - 300 ? 0.15 : 1 }}>
            <small style={{ color: MUTED, fontWeight: 800 }}>{p.fase.toUpperCase()}</small>
            <b style={{ display: "block", fontSize: 30, color: [C, "#5b4bf5", OK][i] }}>{p.k}</b>
            <small style={{ color: C_DARK, fontWeight: 700 }}>Hito: {p.fin}</small>
            <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
              {p.obj.map((o, j) => (
                <div key={o} style={{ display: "flex", gap: 10, fontSize: 15, lineHeight: 1.35, ...rise(inn(t, ats[i] + 400 + j * 500, 400), 8) }}>
                  <span style={{ width: 20, height: 20, borderRadius: 5, border: `2px solid ${[C, "#5b4bf5", OK][i]}`, flex: "none", marginTop: 1 }} />
                  {o}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 18, padding: "12px 14px", borderRadius: 12, background: "#fff8e6", fontSize: 14, lineHeight: 1.4, ...pop(inn(t, i === 0 ? 21000 : ats[i] + 2400, 500)) }}>
              <b>★ </b>
              {p.win}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── 10 · El plan en la hoja ───────────────────────────────
function PlanHoja({ t }: SceneProps) {
  const rows: [string, string, string, string, number][] = [
    ["Aprender", "10 conversaciones de escucha", "05/02/2027", "Hecho", 1],
    ["Aprender", "Mapa de métricas de activación", "05/02/2027", "Hecho", 1],
    ["Aprender", "Manual de mí + update cada viernes", "05/02/2027", "Hecho", 1],
    ["Contribuir", "Análisis de abandono + 3 recomendaciones", "05/03/2027", "En curso", 0.5],
    ["Contribuir", "Demo de 4 min en Loom", "05/03/2027", "Hecho", 1],
    ["Contribuir", "2 objetivos medibles con Ingrid", "05/03/2027", "Pendiente", 0],
    ["Liderar", "Experimento A/B del onboarding", "09/04/2027", "Pendiente", 0],
    ["Liderar", "Panel semanal de activación", "09/04/2027", "Pendiente", 0],
    ["Liderar", "Revisión de 90 días con el impact log", "09/04/2027", "Pendiente", 0],
  ];
  const statusTone = (s: string) => (s === "Hecho" ? "ok" : s === "En curso" ? "warn" : "mute");
  const showStatus = t >= 11000;
  const cell = t < 5000 ? "C4" : t < 11000 ? "J7" : "K7";
  const fx = t < 5000 ? typed("11/01/2027", t, 1500, 8) : t < 11000 ? "=$C$4+7*4-3" : '=PROMEDIO.SI($B$7:$B$15;I7;$G$7:$G$15)';
  const pct = (k: string) => {
    const r = rows.filter((x) => x[0] === k);
    return Math.round((r.reduce((a, x) => a + x[4], 0) / r.length) * 100);
  };
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={880} h={630} url="plan-30-60-90-remoto.xlsx · Plan" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Plan" cell={cell} formula={fx}>
          <div style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 44px", fontSize: 13.5, borderBottom: `1px solid ${LINE}` }}>
            <b>Fecha de inicio</b>
            <span style={{ padding: "4px 12px", background: INPUT_BG, fontWeight: 700, boxShadow: t < 5000 ? "inset 0 0 0 2px #e08a00" : undefined }}>{t < 5000 ? typed("11/01/2027", t, 1500, 8) : "11/01/2027"}</span>
            {PLAN.map((p, i) => (
              <span key={p.k} style={{ marginLeft: i === 0 ? 20 : 0, padding: "4px 10px", background: CALC_BG, fontWeight: 700, opacity: inn(t, 5200 + i * 600, 300), boxShadow: t >= 5000 && t < 11000 ? "inset 0 0 0 2px #e08a00" : undefined }}>
                {p.k}: {p.fin.slice(0, 5)} · {showStatus ? `${count(t, 11500 + i * 400, 13000 + i * 400, 0, pct(p.k))} %` : "—"}
              </span>
            ))}
          </div>
          <Grid
            t={t}
            at={800}
            every={150}
            rowH={40}
            numbers
            firstRow={7}
            cols={[
              { h: "Fase", w: 110 },
              { h: "Objetivo", w: 360 },
              { h: "Hito", w: 110 },
              { h: "Estado", w: 120, align: "center" },
            ]}
            rows={rows.map((r) => [<b key="f" style={{ color: r[0] === "Aprender" ? C : r[0] === "Contribuir" ? "#5b4bf5" : OK }}>{r[0]}</b>, r[1], r[2], showStatus ? <Tag key="s" tone={statusTone(r[3]) as "ok"}>{r[3]}</Tag> : ""])}
          />
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 950, top: 80, width: 280, padding: 20, ...rise(inn(t, 16500, 500), 16) }}>
        <small style={{ color: C, fontWeight: 800 }}>TRUCO</small>
        <b style={{ display: "block", fontSize: 17, margin: "4px 0 8px" }}>Compártelo antes del día 10</b>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>«Ingrid, este es mi plan para 90 días. ¿Qué cambiarías?» Un plan corregido por tu manager ya es un plan acordado.</p>
      </div>
      <div style={{ ...panel, left: 950, top: 330, width: 280, padding: 20, ...rise(inn(t, 12000, 500), 16) }}>
        <small style={{ color: MUTED, fontWeight: 800 }}>EJEMPLO A MITAD DE CAMINO</small>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Así se verá la hoja en la semana 7: Aprender al 100 %, Contribuir al 50 %.</p>
      </div>
      <Turn t={t} at={21500} min={6} />
    </div>
  );
}

// ── 11 · Stakeholders ─────────────────────────────────────
function Stakeholders({ t }: SceneProps) {
  const gx = 90;
  const gy = 150;
  const gs = 460;
  // El centro del mapa es el 3,5: con 4 o más estás en la mitad «alta», como en la fórmula de la hoja.
  const pos = (s: (typeof STAKEHOLDERS)[number]) => [gx + gs / 2 + ((s.int - 3.5) / 2.9) * (gs / 2), gy - 50 + gs / 2 - ((s.infl - 3.5) / 2.9) * (gs / 2) + 50] as const;
  const hlGroup = (q: string) => (t >= 10000 && t < 15000 && (q === "Gestionar de cerca" || q === "Mantener satisfecho")) || (t >= 15000 && t < 19500 && q === "Mantener informado");
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 40, top: 40, width: 620, height: 640, padding: 0, ...rise(inn(t, 0, 600), 24) }}>
        <b style={{ position: "absolute", left: 24, top: 18, fontSize: 18 }}>Mapa de stakeholders</b>
        <div style={{ position: "absolute", left: gx, top: gy - 50, width: gs, height: gs, borderLeft: `2px solid ${INK}`, borderBottom: `2px solid ${INK}` }} />
        {[
          ["Mantener satisfecho", 0, 0],
          ["Gestionar de cerca", 1, 0],
          ["Seguir de lejos", 0, 1],
          ["Mantener informado", 1, 1],
        ].map(([q, cx, cy]) => (
          <div key={q as string} style={{ position: "absolute", left: gx + (cx as number) * (gs / 2) + 2, top: gy - 50 + (cy as number) * (gs / 2) + 2, width: gs / 2 - 4, height: gs / 2 - 4, background: hlGroup(q as string) ? "#fff4dc" : ["#f3f2f8", "#e0f2fe", "#fafafa", "#ecfdf5"][(cx as number) + (cy as number) * 2], borderRadius: 8 }}>
            <small style={{ position: "absolute", left: 10, ...((cy as number) === 1 ? { bottom: 8 } : { top: 8 }), fontWeight: 800, color: MUTED }}>{q}</small>
          </div>
        ))}
        <small style={{ position: "absolute", left: gx + gs / 2 - 30, top: gy + gs - 40, fontWeight: 700, color: MUTED }}>Interés →</small>
        <small style={{ position: "absolute", left: 12, top: gy + 150, fontWeight: 700, color: MUTED, transform: "rotate(-90deg)" }}>Influencia →</small>
        {STAKEHOLDERS.map((s, i) => {
          const [x, y] = pos(s);
          const p = inn(t, 4500 + i * 400, 500);
          return (
            <div key={s.n} style={{ position: "absolute", left: x - 17, top: y - 67, textAlign: "center", ...pop(p) }}>
              <Avatar p={s} size={34} />
              <small style={{ display: "block", fontWeight: 700, fontSize: 11, marginTop: 2, whiteSpace: "nowrap", transform: "translateX(-14px)", width: 62 }}>{s.n.split(" ")[0]}</small>
            </div>
          );
        })}
      </div>
      <AppWindow x={690} y={40} w={550} h={640} url="plan-30-60-90-remoto.xlsx · Stakeholders" style={rise(inn(t, 2000, 600), 30)}>
        <SheetShell active="Stakeholders" cell="G5" formula='=SI(Y(E5>=4;F5>=4);"Gestionar de cerca";SI(E5>=4;"Mantener satisfecho";SI(F5>=4;"Mantener informado";"Seguir de lejos")))'>
          <Grid
            t={t}
            at={4500}
            every={400}
            rowH={50}
            font={12}
            cols={[
              { h: "Persona", w: 120 },
              { h: "Inf.", w: 44, align: "center" },
              { h: "Int.", w: 44, align: "center" },
              { h: "Cuadrante", w: 140 },
              { h: "Cadencia", w: 200 },
            ]}
            rows={STAKEHOLDERS.map((s) => [<b key="n">{s.n}</b>, s.infl, s.int, <span key="q" style={{ whiteSpace: "normal", lineHeight: 1.2 }}>{cuadrante(s.infl, s.int)}</span>, <span key="c" style={{ whiteSpace: "normal", lineHeight: 1.2, opacity: inn(t, 19500, 400) }}>{s.cad}</span>])}
          />
        </SheetShell>
      </AppWindow>
    </div>
  );
}

// ── 12 · Conversaciones de escucha ────────────────────────
function Escucha({ t }: SceneProps) {
  const qs = ["¿Qué tendría que conseguir en 90 días para que te ayude de verdad?", "¿Qué es lo que nadie me va a contar y debería saber?", "¿Con quién más debería hablar?"];
  const days = ["Lun", "Mar", "Mié", "Jue", "Vie"];
  const slots: { d: number; h: number; who: string; at: number }[] = [
    { d: 0, h: 9, who: "Priya", at: 15500 },
    { d: 0, h: 11, who: "Tomás", at: 1200 },
    { d: 1, h: 10, who: "Ingrid", at: 1400 },
    { d: 1, h: 15, who: "Jonas", at: 1600 },
    { d: 2, h: 12, who: "Lucía", at: 1800 },
    { d: 2, h: 16, who: "Aiko", at: 2000 },
    { d: 3, h: 10, who: "Ben", at: 2200 },
    { d: 3, h: 14, who: "Marc", at: 2400 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 40, top: 40, width: 620, height: 600, padding: 0, overflow: "hidden", ...rise(inn(t, 0, 600), 24) }}>
        <div style={{ padding: "14px 20px", fontWeight: 800, fontSize: 17, borderBottom: `1px solid ${LINE}` }}>Calendario · semana del 18 de enero (hora de Madrid)</div>
        <div style={{ display: "grid", gridTemplateColumns: "50px repeat(5, 1fr)", fontSize: 12 }}>
          <span />
          {days.map((d) => (
            <b key={d} style={{ padding: 6, textAlign: "center", color: MUTED }}>
              {d}
            </b>
          ))}
        </div>
        {Array.from({ length: 9 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 90 + i * 56, borderTop: `1px solid ${LINE}` }}>
            <small style={{ position: "absolute", left: 10, top: 2, color: MUTED }}>{9 + i}:00</small>
          </div>
        ))}
        {slots.map((s) => {
          const p = P[s.who];
          const hot = s.who === "Priya" && t >= 15500;
          return (
            <div key={s.who} style={{ position: "absolute", left: 50 + s.d * 114 + 4, top: 90 + (s.h - 9) * 56 + 3, width: 106, height: 26, borderRadius: 6, background: hot ? "#fff4dc" : `${p.col}22`, borderLeft: `3px solid ${p.col}`, fontSize: 11.5, padding: "4px 6px", fontWeight: 700, boxShadow: hot ? "0 0 0 2px #ffb547" : undefined, ...pop(inn(t, s.at, 400)) }}>
              {s.who} · 20 min
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 50 + 4, top: 90 + 0 * 56 + 34, width: 230, fontSize: 11.5, color: "#8a5a00", fontWeight: 700, opacity: inn(t, 16000, 400) }}>9:00 en Madrid = 13:30 en Bangalore</div>
      </div>
      <div style={{ ...panel, left: 690, top: 40, width: 540, padding: 24, ...rise(inn(t, 4500, 500), 16) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>CONVERSACIÓN DE ESCUCHA · 20 MIN</small>
        <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
          {qs.map((q, i) => (
            <div key={q} style={{ display: "flex", gap: 12, padding: "14px 16px", borderRadius: 12, background: "#f6f5fb", fontSize: 16, lineHeight: 1.4, ...rise(inn(t, i === 0 ? 5000 : 10000 + (i - 1) * 1800, 400), 10) }}>
              <b style={{ color: C, fontSize: 20 }}>{i + 1}</b>
              {q}
            </div>
          ))}
        </div>
        <p style={{ margin: "14px 0 0", fontSize: 13.5, color: MUTED, ...rise(inn(t, 13000, 400), 6) }}>Apunta en Notion las respuestas y a quién te recomienda. La tercera pregunta te da el mapa completo.</p>
      </div>
      <Turn t={t} at={20000} min={4} />
    </div>
  );
}

// ── 13 · Manual de mí ─────────────────────────────────────
function Manual({ t }: SceneProps) {
  const lines = MANUAL_EJEMPLO.split("\n").filter(Boolean);
  const ats = [0, 5000, 5000, 9500, 9500, 14500, 14500, 14500, 14500, 14500];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={800} h={630} url="notion.so · Manual de mí" style={rise(inn(t, 0, 600), 30)}>
        <NotionShell crumbs="Privado / Mis primeros 90 días / Manual de mí" title="Manual de mí">
          <div style={{ display: "grid", gap: 4, fontSize: 13 }}>
            {lines.slice(1).map((l, i) => {
              const [k, ...rest] = l.split(": ");
              const p = inn(t, ats[i + 1] + (i % 5) * 400, 400);
              return (
                <div key={l} style={{ padding: "3px 10px", borderRadius: 6, background: p > 0 && p < 1 ? "#fff8e6" : undefined, opacity: Math.max(0.12, p), lineHeight: 1.4, fontSize: 13 }}>
                  <b>{k}:</b> {rest.join(": ")}
                </div>
              );
            })}
          </div>
        </NotionShell>
      </AppWindow>
      <AppWindow x={870} y={90} w={370} h={300} url="Slack · perfil" style={rise(inn(t, 20000, 600), 20)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: 18, fontSize: 13 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Avatar p={SAM} size={56} />
            <div>
              <b style={{ fontSize: 17 }}>Sam Ortega</b>
              <div style={{ color: "#555" }}>Analista de producto</div>
              <small style={{ color: "#777" }}>Hora local: 10:42 · Madrid</small>
            </div>
          </div>
          <div style={{ marginTop: 16, padding: "10px 12px", borderRadius: 8, border: "1px solid #e8e8e8", ...pop(inn(t, 21000, 400)) }}>
            <small style={{ color: "#777" }}>Manual de mí</small>
            <div style={{ color: "#1264a3", fontWeight: 700 }}>notion.so/sam/manual-de-mi</div>
          </div>
          <div style={{ marginTop: 10, padding: "10px 12px", borderRadius: 8, background: "#f8f8f8", fontSize: 12.5, ...pop(inn(t, 22000, 400)) }}>Fijado en #onboarding-squad · 6 personas lo han visto</div>
        </div>
      </AppWindow>
      <Rule t={t} at={5000} until={19500} label="Una página" style={{ left: 870, top: 430, width: 360 }}>
        Horario, foco, canales, urgente, feedback, puntos ciegos y lo que aún no sabes.
      </Rule>
      <Turn t={t} at={24000} min={4} />
    </div>
  );
}

// ── 14 · El formato del update ────────────────────────────
function UpdateFormato({ t }: SceneProps) {
  const blocks = [
    { k: "Hecho", c: OK, bad: "He tenido 7 reuniones esta semana.", good: "7 de 10 conversaciones; los 3 dolores que más se repiten, en Notion.", at: 4500 },
    { k: "Siguiente", c: C, bad: "Seguir con el análisis.", good: "Jueves: propuesta de una única definición de «cuenta activada».", at: 6000 },
    { k: "Bloqueos", c: BAD, bad: "Tengo algún problema con los datos.", good: "Sin acceso al warehouse (DATA-412, desde el lunes).", at: 7500 },
    { k: "Pido", c: "#5b4bf5", bad: "Necesitaría acceso a datos.", good: "@Priya: acceso de lectura antes del miércoles.", at: 15000 },
  ];
  const fixed = (b: (typeof blocks)[number]) => (b.k === "Hecho" ? t >= 10500 : b.k === "Pido" ? t >= 16500 : t >= b.at + 2500);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        El update semanal: <em>4 bloques</em>
      </h2>
      {blocks.map((b, i) => (
        <div key={b.k} style={{ ...panel, left: 60 + (i % 2) * 590, top: 150 + Math.floor(i / 2) * 210, width: 570, height: 190, padding: 22, ...rise(inn(t, b.at, 500), 16) }}>
          <b style={{ fontSize: 22, color: b.c }}>{b.k}</b>
          <div style={{ marginTop: 12, padding: "12px 14px", borderRadius: 12, background: fixed(b) ? "#effaf7" : "#fdecea", fontSize: 15.5, lineHeight: 1.4, minHeight: 70 }}>
            <small style={{ display: "block", fontWeight: 800, color: fixed(b) ? "#0b7a6b" : "#b3261e", marginBottom: 2 }}>{fixed(b) ? "✓ ASÍ" : "✕ ASÍ NO"}</small>
            {fixed(b) ? b.good : b.bad}
          </div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 340, top: 600, width: 600, padding: "12px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 19, textAlign: "center", ...pop(inn(t, 19500, 500)) }}>≤ 150 palabras · viernes antes de las 15:00 de tu equipo</div>
    </div>
  );
}

// ── 15 · Claude y la política de IA ───────────────────────
function UpdateClaude({ t }: SceneProps) {
  const notes = "lun: reunión tomás (cs) dice que activada = 3 informes creados. ingrid dice 1 integración. 7 entrevistas hechas. mar-mié: mapa métricas 14, 3 distintas. sin acceso warehouse, ticket DATA-412. jueves quiero proponer definición. pedir acceso a priya";
  const draft = UPDATE_EJEMPLO.split("\n");
  const policy = t >= 4500 && t < 10000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={860} h={630} url="claude.ai · Proyecto: Updates semanales" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell input={t >= 16000 && t < 17600 ? typed(notes, t, 16000, 160) : <span style={{ color: "#999" }}>Responde a Claude…</span>}>
          {t < 16000 ? (
            <div style={{ border: "1px solid #e8e5da", borderRadius: 12, background: "#fff", padding: 16, fontSize: 12, lineHeight: 1.5, whiteSpace: "pre-wrap", maxHeight: 420, overflow: "hidden", opacity: inn(t, 10000, 400) }}>
              <b style={{ fontSize: 13 }}>Instrucciones del proyecto</b>
              {"\n"}
              {typed(CLAUDE_INSTRUCCIONES, t, 10500, 220)}
            </div>
          ) : (
            <>
              <div style={{ justifySelf: "end", maxWidth: "80%", padding: "10px 14px", borderRadius: 14, background: "#f0eee6", fontSize: 12, lineHeight: 1.45 }}>{typed(notes, t, 16000, 200)}</div>
              <div style={{ fontSize: 12, lineHeight: 1.42, whiteSpace: "pre-wrap" }}>
                {draft.map((l, i) => (
                  <div key={i} style={{ opacity: inn(t, 18000 + i * 180, 200), fontWeight: ["Hecho", "Siguiente", "Bloqueos", "Pido"].includes(l) || i === 0 ? 700 : 400 }}>
                    {l || " "}
                  </div>
                ))}
                <div style={{ marginTop: 6, padding: "6px 10px", borderRadius: 8, background: "#e7f6f3", color: "#0b7a6b", fontWeight: 700, opacity: inn(t, 21000, 300) }}>Para tu impact log: mapa de métricas con 3 definiciones en conflicto detectadas.</div>
              </div>
            </>
          )}
        </ClaudeShell>
      </AppWindow>
      <div style={{ ...panel, left: 930, top: 60, width: 300, padding: 20, ...rise(inn(t, 4500, 500), 16), ...ring(policy) }}>
        <small style={{ color: BAD, fontWeight: 800 }}>ANTES DE NADA · POLÍTICA DE IA</small>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 13.5 }}>
          {["¿Qué herramienta y qué cuenta aprueba la empresa?", "¿Qué datos no puedo pegar? (clientes, personales, confidencial)", "¿Hay que indicar que se usó IA?"].map((x, i) => (
            <span key={x} style={{ display: "flex", gap: 8, ...rise(inn(t, 5000 + i * 600, 300), 6) }}>
              <b style={{ color: t > 9000 ? OK : "#cfcbe3" }}>✓</b> {x}
            </span>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 930, top: 330, width: 300, padding: 20, ...rise(inn(t, 22000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Lo revisas y lo firmas tú</b>
        <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>Comprueba cada cifra y cada nombre. El asistente redacta; la responsabilidad es tuya.</p>
      </div>
      <Turn t={t} at={23500} min={5} />
    </div>
  );
}

// ── 16 · Normas de Slack ──────────────────────────────────
function SlackNormas({ t }: SceneProps) {
  const bad = t < 6500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={820} h={630} url="fjord-analytics.slack.com" style={rise(inn(t, 0, 600), 30)}>
        <SlackShell channel="datos">
          {bad ? (
            <>
              <SlackMsg p={SAM} name="Sam Ortega" time="10:02" style={rise(inn(t, 4200, 300), 6)}>
                Hola Priya
              </SlackMsg>
              <SlackMsg p={SAM} name="Sam Ortega" time="10:02" style={rise(inn(t, 4700, 300), 6)}>
                ¿tienes un momento?
              </SlackMsg>
              <small style={{ color: BAD, fontWeight: 700, ...rise(inn(t, 5300, 300), 6) }}>✕ Priya lo lee a las 14:32 en Bangalore y no sabe de qué va.</small>
            </>
          ) : (
            <>
              <SlackMsg p={SAM} name="Sam Ortega" time="Programado · lun 9:00" style={rise(inn(t, 6500, 300), 6)}>
                {"Hola, Priya. Para el análisis de activación necesito acceso de lectura al warehouse de producción (esquema product_events). Ticket DATA-412.\n¿Me lo puedes dar antes del miércoles? Si no es posible, ¿quién lo aprueba?"}
              </SlackMsg>
              <div style={{ marginLeft: 44, padding: "8px 12px", borderLeft: "3px solid #ddd", fontSize: 12.5, color: "#555", ...rise(inn(t, 11500, 300), 6) }}>
                <b>1 respuesta</b> · Priya Nair: «Hecho. Te he dado acceso de lectura.»
              </div>
            </>
          )}
        </SlackShell>
      </AppWindow>
      {[
        { at: 4000, k: "Un tema, un hilo", v: "Y el primer mensaje con todo el contexto." },
        { at: 10000, k: "Programa para su horario", v: "Lunes 9:00 Madrid = 13:30 en Bangalore." },
        { at: 15500, k: "El update, en el canal", v: "No por privado: que lo vea quien tiene que verlo." },
      ].map((r, i) => (
        <div key={r.k} style={{ ...panel, left: 890, top: 80 + i * 170, width: 340, padding: 20, ...rise(inn(t, r.at, 500), 16), ...ring(t >= r.at && t < r.at + 4500) }}>
          <small style={{ color: C, fontWeight: 800 }}>NORMA {i + 1}</small>
          <b style={{ display: "block", fontSize: 18, margin: "4px 0 4px" }}>{r.k}</b>
          <span style={{ fontSize: 14, color: "#3d3950" }}>{r.v}</span>
        </div>
      ))}
    </div>
  );
}

// ── 17 · Estado, horario y envío programado ──────────────
function SlackEstado({ t }: SceneProps) {
  const statusModal = t >= 3500 && t < 9500;
  const notif = t >= 9500 && t < 14500;
  const sched = t >= 14500;
  const status = t >= 8500 ? "Foco hasta las 11:00" : "Activo";
  const update = UPDATE_EJEMPLO.split("\n").slice(0, 6).join("\n") + "\n…";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={630} url="fjord-analytics.slack.com" style={rise(inn(t, 0, 600), 30)}>
        <SlackShell
          channel="producto-updates"
          status={status}
          composer={sched ? update : undefined}
          overlay={
            <>
              {statusModal && (
                <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.35)", display: "grid", placeItems: "center" }}>
                  <div style={{ width: 440, background: "#fff", borderRadius: 10, padding: 20, ...pop(inn(t, 3500, 300)) }}>
                    <b style={{ fontSize: 17 }}>Establecer un estado</b>
                    <div style={{ marginTop: 12, padding: "10px 12px", border: "1px solid #1264a3", borderRadius: 6, boxShadow: "0 0 0 3px #d4e6f6" }}>
                      {typed("Foco hasta las 11:00", t, 4200, 18)}
                      <Caret t={t} />
                    </div>
                    <div style={{ marginTop: 12, fontSize: 13 }}>
                      <span style={{ color: "#555" }}>Borrar después de: </span>
                      <b style={{ padding: "4px 10px", borderRadius: 4, background: t > 6200 ? "#e0f2fe" : "#f1f1f1" }}>{t > 6200 ? "Hoy a las 11:00" : "No borrar"}</b>
                    </div>
                    <div style={{ marginTop: 16, textAlign: "right" }}>
                      <span style={{ padding: "7px 16px", borderRadius: 4, background: "#007a5a", color: "#fff", fontWeight: 700 }}>Guardar</span>
                    </div>
                  </div>
                </div>
              )}
              {notif && (
                <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.35)", display: "grid", placeItems: "center" }}>
                  <div style={{ width: 520, background: "#fff", borderRadius: 10, padding: 20, ...pop(inn(t, 9500, 300)) }}>
                    <b style={{ fontSize: 17 }}>Preferencias › Notificaciones</b>
                    <div style={{ marginTop: 14, fontWeight: 700 }}>Horario de notificaciones</div>
                    <small style={{ color: "#555" }}>Sólo recibirás notificaciones en el horario que elijas.</small>
                    <div style={{ display: "flex", gap: 8, marginTop: 10, fontSize: 13 }}>
                      <span style={{ padding: "6px 10px", border: "1px solid #ccc", borderRadius: 4 }}>Días laborables</span>
                      <span style={{ padding: "6px 10px", border: "1px solid #ccc", borderRadius: 4, background: t > 11000 ? "#e0f2fe" : undefined }}>9:00</span>
                      <span>a</span>
                      <span style={{ padding: "6px 10px", border: "1px solid #ccc", borderRadius: 4, background: t > 11800 ? "#e0f2fe" : undefined }}>17:30</span>
                    </div>
                  </div>
                </div>
              )}
              {sched && (
                <div style={{ position: "absolute", right: 22, bottom: 64, width: 300, background: "#fff", borderRadius: 8, boxShadow: "0 10px 30px rgba(0,0,0,.25)", padding: 12, fontSize: 13, ...pop(inn(t, 16000, 300)) }}>
                  <b>Programar mensaje</b>
                  {["Mañana a las 9:00", "Lunes a las 9:00", "Hora personalizada"].map((x) => (
                    <div key={x} style={{ padding: "7px 8px", borderRadius: 4, marginTop: 4, background: x === "Hora personalizada" && t > 17200 ? "#1264a3" : undefined, color: x === "Hora personalizada" && t > 17200 ? "#fff" : undefined }}>
                      {x}
                    </div>
                  ))}
                  {t > 17500 && <div style={{ marginTop: 6, padding: "6px 8px", background: "#f1f1f1", borderRadius: 4, fontWeight: 700 }}>Viernes 22 ene · 14:30</div>}
                </div>
              )}
            </>
          }
        >
          <SlackMsg p={P.Ingrid} name="Ingrid Holm" time="9:12">
            Recordatorio: los updates, antes de las 15:00 del viernes. Gracias.
          </SlackMsg>
        </SlackShell>
      </AppWindow>
      <Toast t={t} at={18500} until={23500} x={480} y={600} tone="ok">
        ✓ Mensaje programado para el viernes a las 14:30
      </Toast>
      <Cursor
        t={t}
        path={[
          [2800, [400, 680]],
          [3400, [150, 545]],
          [6000, [660, 395]],
          [8200, [800, 445]],
          [9400, [150, 545]],
          [11000, [640, 430]],
          [15500, [1210, 600]],
          [17200, [1080, 520]],
          [19000, [1000, 680]],
        ]}
        clicks={[3500, 6200, 8300, 9600, 11000, 15800, 17300]}
      />
      <Turn t={t} at={19500} min={3} />
    </div>
  );
}

// ── 18 · El guion de la demo ──────────────────────────────
function LoomGuion({ t }: SceneProps) {
  const parts = [
    { k: "Resultado", s: 15, v: "«Os propongo una única definición de cuenta activada.»", at: 4000, c: OK },
    { k: "Contexto", s: 30, v: "Producto y CS miden distinto: 3 de 14 métricas no cuadran.", at: 6500, c: C },
    { k: "Demo", s: 150, v: "El panel: cómo cambia la activación con cada definición.", at: 9000, c: "#5b4bf5" },
    { k: "Decide / pido", s: 30, v: "«Ingrid y Tomás: ¿os vale? Respuesta en el hilo antes del martes.»", at: 11500, c: "#e08a00" },
  ];
  const total = parts.reduce((a, p) => a + p.s, 0);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Una demo de <em>menos de 5 minutos</em>
      </h2>
      <div style={{ position: "absolute", left: 60, right: 60, top: 170, height: 56, display: "flex", borderRadius: 12, overflow: "hidden" }}>
        {parts.map((p) => (
          <div key={p.k} style={{ flex: p.s, background: p.c, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 15, opacity: inn(t, p.at, 400) }}>
            {p.k} · {p.s >= 60 ? `${Math.floor(p.s / 60)}:${String(p.s % 60).padStart(2, "0")}` : `${p.s} s`}
          </div>
        ))}
      </div>
      {parts.map((p, i) => (
        <div key={p.k} style={{ ...panel, left: 60 + i * 295, top: 260, width: 275, height: 190, padding: 20, ...rise(inn(t, p.at, 500), 16) }}>
          <b style={{ color: p.c, fontSize: 18 }}>{p.k}</b>
          <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.45 }}>{p.v}</p>
        </div>
      ))}
      <div style={{ ...panel, left: 340, top: 490, width: 600, padding: 20, textAlign: "center", ...pop(inn(t, 14500, 500)) }}>
        <b style={{ fontSize: 40, color: LOOM }}>{Math.floor(total / 60)}:{String(total % 60).padStart(2, "0")}</b>
        <div style={{ fontSize: 15, color: "#3d3950" }}>Cabe en el plan gratuito de Loom (5 min) y se ve entera.</div>
      </div>
    </div>
  );
}

// ── 19 · Grabar en Loom ───────────────────────────────────
function LoomGraba({ t }: SceneProps) {
  const recording = t < 5000;
  const secs = recording ? Math.floor(prog(t, 800, 4800) * 250) : 250;
  const trimmed = t >= 7000;
  const title = "Demo: definición de cuenta activada · 4 min";
  const summary = "Propongo una única definición de «cuenta activada» (1 integración + 3 informes). Con ella, la activación de diciembre pasa del 41 % al 33 %: lo vemos en el panel. Ingrid y Tomás: ¿os vale? Respuesta en el hilo antes del martes.";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={760} h={630} url={recording ? "Loom · grabando" : "loom.com/share/…"} style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#1c1c28", fontSize: 13 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", borderBottom: "1px solid #eee" }}>
            <Glyph k="loom" size={24} />
            <b>{t < 10000 ? "Vídeo sin título" : typed(title, t, 10000, 30)}</b>
            <span style={{ marginLeft: "auto", padding: "6px 12px", borderRadius: 6, background: LOOM, color: "#fff", fontWeight: 700 }}>Copiar enlace</span>
          </div>
          <div style={{ margin: 16, height: 330, borderRadius: 10, background: "#0f172a", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 20, top: 20, right: 20, bottom: 50, background: "#fff", borderRadius: 6, padding: 14 }}>
              <b style={{ fontSize: 13 }}>Panel · activación por definición</b>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 160, marginTop: 14 }}>
                {[41, 37, 33].map((v, i) => (
                  <div key={v} style={{ flex: 1, textAlign: "center" }}>
                    <div style={{ height: v * 3.2, background: i === 2 ? C : "#cbd5e1", borderRadius: 4 }} />
                    <small>{["Def. CS", "Def. Producto", "Propuesta"][i]} · {v} %</small>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ position: "absolute", right: 14, bottom: 60, width: 84, height: 84, borderRadius: "50%", background: SAM.col, border: "3px solid #fff", display: "grid", placeItems: "center", color: "#fff", fontWeight: 800, fontSize: 24 }}>SO</div>
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 40, background: "rgba(0,0,0,.6)", display: "flex", alignItems: "center", gap: 12, padding: "0 14px", color: "#fff" }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: recording ? "#ef4444" : "#fff" }} />
              <b>{Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}</b>
              <i style={{ flex: 1, height: 4, borderRadius: 2, background: "rgba(255,255,255,.3)", position: "relative" }}>
                <i style={{ position: "absolute", left: trimmed ? "6%" : 0, top: 0, bottom: 0, width: trimmed ? "94%" : `${(secs / 250) * 100}%`, background: LOOM, borderRadius: 2 }} />
              </i>
              <small>{trimmed ? "4:10 · recortado" : recording ? "Pantalla + cámara" : "4:25"}</small>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, padding: "0 16px" }}>
            {["Recortar", "Título", "Miniatura", "Comentarios"].map((x) => (
              <span key={x} style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid #e5e5ee", background: (x === "Recortar" && t >= 5000 && t < 10000) || (x === "Título" && t >= 10000 && t < 15000) ? "#ecebff" : "#fff", fontWeight: 600 }}>
                {x}
              </span>
            ))}
          </div>
        </div>
      </AppWindow>
      <AppWindow x={830} y={90} w={410} h={420} url="Slack · #producto-updates" style={rise(inn(t, 15000, 600), 20)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: 16, fontSize: 13, color: "#1d1c1d" }}>
          <SlackMsg p={SAM} name="Sam Ortega" time="11:20">
            <span>{typed(summary, t, 15800, 60)}</span>
            {t > 19000 && (
              <div style={{ marginTop: 8, display: "flex", gap: 10, padding: 8, borderRadius: 6, border: "1px solid #e8e8e8", ...pop(inn(t, 19000, 400)) }}>
                <span style={{ width: 70, height: 44, borderRadius: 4, background: "#0f172a", display: "grid", placeItems: "center", color: "#fff" }}>▶</span>
                <span style={{ lineHeight: 1.3 }}>
                  <b style={{ fontSize: 12 }}>{title}</b>
                  <br />
                  <small style={{ color: "#777" }}>loom.com</small>
                </span>
              </div>
            )}
          </SlackMsg>
        </div>
      </AppWindow>
      <Rule t={t} at={15500} until={21000} label="Truco" style={{ left: 830, top: 540, width: 410 }}>
        El resumen de 3 líneas, encima del enlace.
      </Rule>
      <Turn t={t} at={21000} min={4} />
    </div>
  );
}

// ── 20 · Impact log ───────────────────────────────────────
const LOG: [string, string, string, string, string][] = [
  ["22/01", "Mapa de métricas de activación", "0 → 1 documento de referencia", "Producto y CS", "Ejecución"],
  ["29/01", "Definición única de «cuenta activada»", "3 definiciones → 1", "Producto, CS y Ventas", "Impacto"],
  ["05/02", "10 conversaciones de escucha", "Mapa de 3 dolores priorizados", "Ingrid", "Colaboración"],
];

function Impacto({ t }: SceneProps) {
  const showFormula = t >= 16000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={500} url="notion.so · Impact log" style={rise(inn(t, 0, 600), 30)}>
        <NotionShell crumbs="Privado / Mis primeros 90 días / Impact log" title="Impact log">
          <div style={{ border: "1px solid #e9e9e7", borderRadius: 6, overflow: "hidden", fontSize: 12.5 }}>
            <div style={{ display: "grid", gridTemplateColumns: `70px 220px 180px 150px 110px ${showFormula ? "1fr" : "0px"}`, background: "#f7f7f5", color: "#787774", fontWeight: 600 }}>
              {["Fecha", "Qué hice", "Resultado", "Quién se benefició", "Competencia", "Línea para la evaluación"].map((h, i) => (
                <span key={h} style={{ padding: "7px 8px", borderRight: "1px solid #e9e9e7", overflow: "hidden", whiteSpace: "nowrap", background: i === 2 && t >= 5000 && t < 11000 ? "#fff4dc" : i === 4 && t >= 11000 && t < 16000 ? "#fff4dc" : undefined }}>
                  {h}
                </span>
              ))}
            </div>
            {LOG.map((r, i) => (
              <div key={r[1]} style={{ display: "grid", gridTemplateColumns: `70px 220px 180px 150px 110px ${showFormula ? "1fr" : "0px"}`, borderTop: "1px solid #f1f1ef", ...rise(inn(t, 5000 + i * 1200, 400), 6) }}>
                <span style={{ padding: "9px 8px" }}>{r[0]}</span>
                <b style={{ padding: "9px 8px" }}>{r[1]}</b>
                <span style={{ padding: "9px 8px" }}>{r[2]}</span>
                <span style={{ padding: "9px 8px" }}>{r[3]}</span>
                <span style={{ padding: "6px 8px" }}>
                  <span style={{ padding: "2px 8px", borderRadius: 4, background: ["#dbeddb", "#fdecc8", "#d3e5ef"][i], fontSize: 12 }}>{r[4]}</span>
                </span>
                <span style={{ padding: "9px 8px", color: "#37352f", overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", opacity: inn(t, 17000 + i * 400, 300) }}>
                  {r[1]} → {r[2]} ({r[3]})
                </span>
              </div>
            ))}
          </div>
          {showFormula && (
            <div style={{ marginTop: 14, padding: "10px 12px", borderRadius: 6, background: "#f7f7f5", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12, ...pop(inn(t, 16000, 400)) }}>
              Fórmula: {typed(IMPACT_FORMULA, t, 16200, 70)}
            </div>
          )}
        </NotionShell>
      </AppWindow>
      <div style={{ ...panel, left: 40, top: 555, width: 760, padding: 18, display: "flex", gap: 16, alignItems: "center", ...rise(inn(t, 11000, 500), 12) }}>
        <b>Competencias:</b>
        {["Impacto", "Ejecución", "Colaboración", "Comunicación", "Liderazgo"].map((x) => (
          <Tag key={x} tone="info">
            {x}
          </Tag>
        ))}
      </div>
      <div style={{ ...panel, left: 830, top: 555, width: 410, padding: 18, ...rise(inn(t, 21000, 500), 12) }}>
        <b>Viernes · 10 minutos</b> <span style={{ color: MUTED }}>justo después del update</span>
      </div>
      <Turn t={t} at={21500} min={3} />
    </div>
  );
}

// ── 21 · El ritmo ─────────────────────────────────────────
function Ritmo({ t }: SceneProps) {
  const days = ["Lun", "Mar", "Mié", "Jue", "Vie"];
  const blocks: { d: number | "all"; k: string; at: number; c: string }[] = [
    { d: 0, k: "3 prioridades en el canal", at: 3500, c: C },
    { d: "all", k: "Estado al empezar y al terminar", at: 7500, c: "#64748b" },
    { d: 4, k: "Update + impact log · 20 min", at: 11500, c: OK },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        El ritmo que <em>te hace visible</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 150, width: 1160, height: 320, padding: 0, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", height: "100%" }}>
          {days.map((d, i) => (
            <div key={d} style={{ borderRight: i < 4 ? `1px solid ${LINE}` : undefined, padding: 16, position: "relative" }}>
              <b style={{ fontSize: 18, color: MUTED }}>{d}</b>
              {blocks
                .filter((b) => b.d === i || b.d === "all")
                .map((b, j) => (
                  <div key={b.k} style={{ marginTop: 12 + (b.d === "all" ? 70 : 0) * (j === 0 ? 0 : 0), padding: "10px 12px", borderRadius: 10, background: `${b.c}1f`, borderLeft: `4px solid ${b.c}`, fontSize: 13.5, fontWeight: 700, ...pop(inn(t, b.at + i * 120, 400)) }}>
                    {b.k}
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 290, top: 500, width: 700, padding: 22, display: "flex", alignItems: "center", gap: 16, ...pop(inn(t, 15500, 500)) }}>
        <Glyph k="notion" size={44} />
        <span>
          <b style={{ fontSize: 18 }}>Una vez al mes · 30 min con tu manager</b>
          <br />
          <span style={{ color: "#3d3950" }}>Revisáis el plan 30-60-90: qué está hecho, qué cambia y qué sigue.</span>
        </span>
      </div>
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
        { at: 3500, title: "Trabajar en silencio", fix: "Update cada viernes", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Si hago buen trabajo, ya se notará.»</span>, good: <span style={{ fontSize: 13.5 }}>Hecho / Siguiente / Bloqueos / Pido, en el canal, cada viernes.</span> },
        { at: 8500, title: "Contar actividad", fix: "Resultados, antes → después", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«He tenido 12 reuniones y he revisado datos.»</span>, good: <span style={{ fontSize: 13.5 }}>«3 definiciones → 1. Producto y CS ya miden igual.»</span> },
        { at: 13500, title: "Datos de clientes en tu IA personal", fix: "Herramienta aprobada", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Exportación de clientes pegada en una cuenta personal.</span>, good: <span style={{ fontSize: 13.5 }}>La cuenta de empresa, sin datos personales y con tu revisión.</span> },
        {
          at: 19500,
          title: "Logros de memoria",
          fix: "Impact log semanal",
          bad: <b style={{ fontSize: 15, color: BAD }}>«¿Qué hice en enero…?»</b>,
          good: (
            <div style={{ textAlign: "center" }}>
              <b style={{ fontSize: 30, color: OK }}>8</b>
              <div style={{ fontSize: 13, color: MUTED }}>logros con evidencia</div>
            </div>
          ),
        },
      ]}
    />
  );
}

// ── 23 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 0, x: 60, y: 110, title: "Plan 30-60-90", body: <span>3 fases · hitos 05/02, 05/03 y 09/04 · <Tag tone="ok">compartido con Ingrid</Tag></span>, k: "notion" as GlyphKind },
    { at: 5000, x: 660, y: 110, title: "Mapa y escucha", body: <span><b style={{ fontSize: 28 }}>8</b> personas en su cuadrante · 8 conversaciones en el calendario</span>, k: "map" as GlyphKind },
    { at: 9500, x: 60, y: 350, title: "Manual y update", body: <span>Manual enlazado en el canal · update programado el viernes a las 14:30</span>, k: "slack" as GlyphKind },
    { at: 14000, x: 660, y: 350, title: "Demo e impact log", body: <span>Demo de 4:10 en Loom · 3 filas en el impact log con evidencia</span>, k: "loom" as GlyphKind },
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

// ── 24 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Plan acordado, personas mapeadas, update enviado e impact log en marcha"],
        ["El kit", "Hoja del plan, Notion, 2 CSV, manual de mí y prompts"],
        ["Checklist", "1:1, plan, escucha, manual, update, IA, demo e impact log"],
      ]}
      next="Vuelve al catálogo y elige tu próximo challenge"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  caso: Caso,
  cuentas: Cuentas,
  descargables: Descargables,
  "notion-plantilla": NotionPlantilla,
  "primer-1a1": Primer1a1,
  "plan-fases": PlanFases,
  "plan-hoja": PlanHoja,
  stakeholders: Stakeholders,
  escucha: Escucha,
  manual: Manual,
  "update-formato": UpdateFormato,
  "update-claude": UpdateClaude,
  "slack-normas": SlackNormas,
  "slack-estado": SlackEstado,
  "loom-guion": LoomGuion,
  "loom-graba": LoomGraba,
  impacto: Impacto,
  ritmo: Ritmo,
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

type GlyphKind = "notion" | "gdocs" | "confluence" | "claude" | "chatgpt" | "gemini" | "slack" | "teams" | "gchat" | "loom" | "vidyard" | "mac" | "sheets" | "map";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "notion":
      return tile(
        "#fff",
        <>
          <rect x="9" y="8" width="22" height="24" rx="3" fill="#fff" stroke="#111" strokeWidth="2.2" />
          <path d="M15 27V14l10 13V14" stroke="#111" strokeWidth="2.4" fill="none" strokeLinejoin="round" />
        </>,
      );
    case "gdocs":
      return tile(
        "#e8f0fe",
        <>
          <rect x="11" y="7" width="18" height="26" rx="3" fill="#4285f4" />
          <path d="M15 15h10M15 20h10M15 25h7" stroke="#fff" strokeWidth="1.8" />
        </>,
      );
    case "confluence":
      return tile(
        "#e9f2ff",
        <>
          <path d="M9 26c5-6 9-6 14-3l8 4" stroke="#0c66e4" strokeWidth="3.4" fill="none" strokeLinecap="round" />
          <path d="M31 14c-5 6-9 6-14 3l-8-4" stroke="#1d7afc" strokeWidth="3.4" fill="none" strokeLinecap="round" />
        </>,
      );
    case "claude":
      return tile("#f6efe6", <path d="M20 8v24M8 20h24M11.5 11.5l17 17M28.5 11.5l-17 17" stroke={CLAUDE} strokeWidth="3" strokeLinecap="round" />);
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
    case "slack":
      return tile(
        "#fff",
        <>
          <rect x="17" y="6" width="6" height="14" rx="3" fill="#36c5f0" />
          <rect x="20" y="17" width="14" height="6" rx="3" fill="#2eb67d" />
          <rect x="17" y="20" width="6" height="14" rx="3" fill="#ecb22e" />
          <rect x="6" y="17" width="14" height="6" rx="3" fill="#e01e5a" />
        </>,
      );
    case "teams":
      return tile(
        "#eef0fb",
        <>
          <rect x="7" y="11" width="18" height="18" rx="3" fill="#5b5fc7" />
          <path d="M12 16h8M16 16v9" stroke="#fff" strokeWidth="2.4" />
          <circle cx="30" cy="15" r="4" fill="#7b83eb" />
        </>,
      );
    case "gchat":
      return tile(
        "#e6f4ea",
        <path d="M9 12a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H17l-6 5v-5a3 3 0 0 1-2-3z" fill="#34a853" />,
      );
    case "loom":
      return tile(
        "#ecebff",
        <>
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2;
            const x = r2(20 + Math.cos(a) * 7);
            const y = r2(20 + Math.sin(a) * 7);
            return <ellipse key={i} cx={x} cy={y} rx="5" ry="2.4" fill={LOOM} transform={`rotate(${i * 45} ${x} ${y})`} />;
          })}
          <circle cx="20" cy="20" r="4" fill="#fff" />
        </>,
      );
    case "vidyard":
      return tile(
        "#e9fbf3",
        <>
          <path d="M10 12l6 16h8l6-16" stroke="#0aa66d" strokeWidth="3" fill="none" strokeLinejoin="round" />
        </>,
      );
    case "mac":
      return tile(
        "#f1f1f4",
        <>
          <rect x="7" y="10" width="26" height="17" rx="2.5" fill="none" stroke="#333" strokeWidth="2.2" />
          <path d="M15 31h10" stroke="#333" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="20" cy="18.5" r="3.4" fill="#e4462f" />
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
    case "map":
      return tile(
        "#e0f2fe",
        <>
          <path d="M8 32V8h24" stroke={C_DARK} strokeWidth="2.4" fill="none" />
          <circle cx="16" cy="16" r="3.2" fill={C} />
          <circle cx="26" cy="13" r="3.2" fill="#7c3aed" />
          <circle cx="24" cy="25" r="3.2" fill="#15803d" />
        </>,
      );
  }
}

function TitleIntro({ t, d, title }: { t: number; d: number; title: string }) {
  const ringP = ease.inOut(prog(t, 600, d - 1600));
  const Cn = 2 * Math.PI * 120;
  const words = title.split(" ");
  const out = 1 - prog(t, d - 700, d);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#p90-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={Cn} strokeDashoffset={Cn * (1 - ringP)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="p90-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#67e8f9" />
            <stop offset="1" stopColor="#0891b2" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ringP * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#a5f3fc" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Remote Professional
        </span>
        <h1 style={{ fontSize: 64 }}>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 140, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills">
          {["30 · Aprender", "60 · Contribuir", "90 · Liderar"].map((p, i) => (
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
    <div className="axr-vs__rule" style={{ ...rise(inn(t, at)), opacity: o, bottom: "auto", maxWidth: "none", ...style }}>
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
            <span style={{ fontSize: 30, fontWeight: 800, color: "#a5f3fc" }}>0{i + 1}</span>
            <b>{k}</b>
            <small>{v}</small>
            <i style={{ opacity: inn(t, 5600 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small>Siguiente paso</small>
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

function Grid({ cols, rows, t, at = 0, every = 110, hl, rowH = 34, font = 12.5, numbers, firstRow = 2 }: { cols: GridCol[]; rows: ReactNode[][]; t: number; at?: number; every?: number; hl?: number[]; rowH?: number; font?: number; numbers?: boolean; firstRow?: number }) {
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
      <div style={{ display: "grid", gridTemplateColumns: tpl, height: 30, background: "#f7f6fb", fontWeight: 700, color: MUTED, fontSize: font - 1, borderBottom: `1px solid ${LINE}` }}>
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
          <div key={i} style={{ display: "grid", gridTemplateColumns: tpl, height: rowH, borderBottom: `1px solid ${LINE}`, background: hl?.includes(i) ? "#fff4dc" : "#fff", opacity: p, transform: `translateY(${(1 - p) * 8}px)` }}>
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

/** Redondeo a 2 decimales: Math.sin/cos no da el mismo último decimal en el servidor y en el navegador. */
function r2(n: number): number {
  return Math.round(n * 100) / 100;
}

function count(t: number, a: number, b: number, from: number, to: number): number {
  return Math.round(from + (to - from) * ease.out(prog(t, a, b)));
}
