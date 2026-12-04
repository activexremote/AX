"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { ANSWER_PARTS, CLARIFY_EXAMPLE, LOOM_OUTLINE, PLAN_BLOCKS, VIDEO_QUESTIONS } from "@/lib/challenges/videos/prueba-tecnica-video";

// ══════════════════════════════════════════════════════════
//  Challenge 34 · Gana la prueba de trabajo y la entrevista asíncrona en vídeo
//  Remote Professional · versión PRO · 23 escenas. El guion (tiempos y
//  narración) está en lib/challenges/videos/prueba-tecnica-video.ts: los
//  instantes de aquí van atados a esos subtítulos.
//
//  Caso INVENTADO: Dani Ferrán (analista de datos de producto) y Lumo
//  Analytics (empresa ficticia). Los datos son los mismos que los del kit
//  (scripts/challenges/prueba-tecnica-video/build.py). Las pantallas de las
//  plataformas de entrevista son recreaciones genéricas, sin logotipos.
// ══════════════════════════════════════════════════════════

const LOOM = "#625df5";
const NOTION = "#191919";
const CLAUDE = "#d97757";
const YOODLI = "#2563eb";
const ONEWAY = "#0e6e7e";
const XL = "#107c41";
const GH = "#1f2328";
const INPUT_BG = "#fff4dc";
const CALC_BG = "#f3f2f8";
const PHASE: Record<string, string> = { Arranque: "#7c6cf6", Núcleo: "#2f6bff", Entrega: "#0f9d8a", Colchón: "#e08a00" };
const PART_C = ["#625df5", "#e08a00", "#0f9d8a"];

const DANI = { ini: "DF", col: "#3f4c8a" };
const IRENE = { ini: "IM", col: "#0e6e7e" };

/** Hora del reloj a partir de las 9:00 y los minutos transcurridos. */
function hhmm(min: number): string {
  const h = 9 + Math.floor(min / 60);
  const m = Math.round(min % 60);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}
const STARTS = PLAN_BLOCKS.map((_, i) => PLAN_BLOCKS.slice(0, i).reduce((a, p) => a + p.m, 0));
const TOTAL = PLAN_BLOCKS.reduce((a, p) => a + p.m, 0);
const BUFFER = PLAN_BLOCKS.filter((p) => p.k === "Colchón").reduce((a, p) => a + p.m, 0);

/** mm:ss */
function clock(s: number): string {
  const v = Math.max(0, Math.round(s));
  return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, "0")}`;
}

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

/** Recuadro brillante para decir «ahora mira este panel». */
const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

/** Rotulador fosforito que se pinta de izquierda a derecha. */
function Mark({ t, at, children, color = "#ffe27a" }: { t: number; at: number; children: ReactNode; color?: string }) {
  const p = ease.out(prog(t, at, at + 700));
  return (
    <span style={{ backgroundImage: `linear-gradient(${color}, ${color})`, backgroundRepeat: "no-repeat", backgroundSize: `${p * 100}% 100%`, borderRadius: 3, padding: "0 2px" }}>
      {children}
    </span>
  );
}

// ── Hoja de cálculo ───────────────────────────────────────
const TABS = ["Instrucciones", "Plan", "Respuestas", "Rúbrica"];
function SheetShell({ active, cell, formula, children, file = "planificador-take-home.xlsx" }: { active: string; cell: string; formula: ReactNode; children: ReactNode; file?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={22} />
        <b>{file}</b>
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
      <div style={{ flex: 1, position: "relative", overflow: "hidden", background: "#fff" }}>{children}</div>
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

// ── Claude con un proyecto ────────────────────────────────
function ClaudeShell({ input, children }: { input: ReactNode; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#faf9f5", color: "#1f1e1d", fontSize: 13.5 }}>
      <aside style={{ width: 200, background: "#f3f1ea", padding: 14, display: "grid", alignContent: "start", gap: 8, fontSize: 12.5, borderRight: "1px solid #e6e2d6" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700 }}>
          <Glyph k="claude" size={22} /> Claude
        </span>
        <span style={{ padding: "6px 10px", borderRadius: 8, background: "#fff", border: "1px solid #e6e2d6", fontWeight: 600 }}>＋ Nuevo chat</span>
        <small style={{ color: "#8a8578", marginTop: 6 }}>Proyectos</small>
        <span style={{ padding: "6px 10px", borderRadius: 8, background: "#e9e5d9", fontWeight: 700 }}>▣ Prueba y vídeo</span>
        <small style={{ color: "#8a8578", marginTop: 6 }}>Conocimiento</small>
        <span style={{ fontSize: 11.5, color: "#5d5a52" }}>enunciado-lumo.txt</span>
        <span style={{ fontSize: 11.5, color: "#5d5a52" }}>plantillas-take-home.md</span>
      </aside>
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "10px 22px", fontWeight: 700, borderBottom: "1px solid #ece8dc" }}>Prueba y vídeo</div>
        <div style={{ flex: 1, overflow: "hidden", padding: "14px 26px", display: "grid", alignContent: "start", gap: 10 }}>{children}</div>
        <div style={{ margin: "0 26px 14px", padding: "11px 16px", borderRadius: 14, border: "1px solid #ddd8ca", background: "#fff", minHeight: 44, fontSize: 12.5, color: "#5d5a52", overflow: "hidden", maxHeight: 74 }}>{input}</div>
      </div>
    </div>
  );
}

function UserMsg({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ justifySelf: "end", maxWidth: "84%", padding: "9px 13px", borderRadius: 14, background: "#ece8dc", fontSize: 12.5, lineHeight: 1.45, whiteSpace: "pre-wrap", ...style }}>{children}</div>;
}

// ── Notion ────────────────────────────────────────────────
function NotionShell({ title, icon, children }: { title: string; icon: string; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: "#37352f", fontSize: 13.5 }}>
      <aside style={{ width: 190, background: "#f7f7f5", padding: "12px 10px", display: "grid", alignContent: "start", gap: 6, fontSize: 12.5, color: "#5f5e5b" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, color: "#37352f" }}>
          <Avatar p={DANI} size={20} /> Espacio de Dani
        </span>
        <span>⌕ Buscar</span>
        <span>⌂ Inicio</span>
        <small style={{ marginTop: 8, color: "#9b9a97" }}>Privado</small>
        <span>▸ Búsqueda de empleo</span>
        <span style={{ paddingLeft: 12, background: "#ebebea", borderRadius: 5, padding: "3px 6px 3px 14px", color: "#37352f", fontWeight: 600 }}>▾ Prueba Lumo</span>
        <span style={{ paddingLeft: 26 }}>{icon} {title}</span>
        <span style={{ paddingLeft: 26 }}>▤ Plan de 4 h</span>
      </aside>
      <div style={{ flex: 1, minWidth: 0, padding: "18px 44px", overflow: "hidden" }}>
        <small style={{ color: "#9b9a97" }}>Búsqueda de empleo / Prueba Lumo / {title}</small>
        <div style={{ fontSize: 30, margin: "10px 0 2px" }}>{icon}</div>
        <b style={{ display: "block", fontSize: 28, letterSpacing: "-0.01em", marginBottom: 10 }}>{title}</b>
        {children}
      </div>
    </div>
  );
}

function NTable({ head, rows, t, at, every = 500, widths, hl }: { head: string[]; rows: string[][]; t: number; at: number; every?: number; widths: string; hl?: (i: number) => boolean }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: widths, border: "1px solid #e9e9e7", borderRadius: 4, fontSize: 12.5, overflow: "hidden" }}>
      {head.map((h) => (
        <span key={h} style={{ padding: "6px 8px", background: "#f7f7f5", color: "#787774", fontWeight: 600, borderBottom: "1px solid #e9e9e7" }}>
          {h}
        </span>
      ))}
      {rows.map((r, i) => {
        const p = inn(t, at + i * every, 350);
        return r.map((c, j) => (
          <span key={`${i}${j}`} style={{ padding: "6px 8px", borderBottom: "1px solid #f0f0ee", opacity: p, background: hl?.(i) ? "#fdf3d6" : undefined, lineHeight: 1.35 }}>
            {c}
          </span>
        ));
      })}
    </div>
  );
}

// ── La plataforma de entrevista asíncrona (genérica) ─────
function Ring({ r = 46, p, color, label, sub, size = 120 }: { r?: number; p: number; color: string; label: string; sub: string; size?: number }) {
  const C = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden>
      <circle cx="60" cy="60" r={r} stroke="#e6eef0" strokeWidth="9" fill="none" />
      <circle cx="60" cy="60" r={r} stroke={color} strokeWidth="9" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} transform="rotate(-90 60 60)" />
      <text x="60" y="62" textAnchor="middle" fontSize="24" fontWeight="800" fill={INK}>
        {label}
      </text>
      <text x="60" y="82" textAnchor="middle" fontSize="11" fill={MUTED}>
        {sub}
      </text>
    </svg>
  );
}

/** La cara de Dani en la cámara (dibujo propio). */
function Face({ w, h, light = 1, eyes = 0 }: { w: number; h: number; light?: number; eyes?: number }) {
  return (
    <svg width={w} height={h} viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden style={{ display: "block" }}>
      <rect width="320" height="200" fill={`rgb(${150 + light * 70},${160 + light * 66},${170 + light * 60})`} />
      <rect x="0" y="120" width="320" height="80" fill={`rgba(80,70,60,${0.25 - light * 0.1})`} />
      <rect x="230" y="30" width="56" height="70" rx="4" fill="rgba(255,255,255,.35)" />
      <path d="M100 200c4-44 30-64 60-64s56 20 60 64z" fill="#3f4c8a" />
      <circle cx="160" cy="88" r="38" fill={`rgb(${190 + light * 40},${150 + light * 40},${120 + light * 35})`} />
      <path d="M122 82c2-26 18-40 38-40s36 14 38 40c-10-14-24-18-38-18s-28 4-38 18z" fill="#3b2a20" />
      <circle cx={146 + eyes * 3} cy="90" r="3.4" fill="#222" />
      <circle cx={174 + eyes * 3} cy="90" r="3.4" fill="#222" />
      <path d="M148 108c6 5 18 5 24 0" stroke="#7a3d2b" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Gana la prueba de trabajo y la entrevista en vídeo" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 262, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  const head = (bg: string, k: GlyphKind, title: string, right: ReactNode) => (
    <div style={{ padding: "10px 16px", background: bg, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
      <Glyph k={k} size={20} />
      <b>{title}</b>
      <span style={{ marginLeft: "auto", fontSize: 13 }}>{right}</span>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 36, 0, t < 6000)}>
        {head(XL, "sheets", "Plan · 4 horas", "09:00 → 13:00")}
        <div style={{ padding: "18px 18px 0" }}>
          <div style={{ display: "flex", height: 34, borderRadius: 8, overflow: "hidden" }}>
            {PLAN_BLOCKS.map((b, i) => (
              <span key={i} title={b.b} style={{ width: `${(b.m / TOTAL) * 100 * inn(t, 400 + i * 160, 400)}%`, background: PHASE[b.k], borderRight: "2px solid #fff" }} />
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: MUTED, marginTop: 6 }}>
            <span>09:00</span>
            <span>Entrega cerrada 12:35</span>
            <span>13:00</span>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
            {Object.entries(PHASE).map(([k, c]) => (
              <Tag key={k} tone="mute" style={{ color: c }}>
                ● {k}
              </Tag>
            ))}
          </div>
          <div style={{ marginTop: 14, padding: "10px 12px", borderRadius: 10, background: "#f4fbf9", fontSize: 14, ...pop(inn(t, 2600, 400)) }}>
            ✓ Email de preguntas enviado a las <b>09:24</b> · colchón <b>25 min (10 %)</b>
          </div>
        </div>
      </div>
      <div style={box(660, 36, 5600, t >= 6000 && t < 11500)}>
        {head(GH, "github", "dani-ferran / lumo-retencion", "README.md")}
        <div style={{ padding: "14px 18px", fontSize: 13, lineHeight: 1.45 }}>
          <b style={{ fontSize: 16, display: "block" }}>La retención del mes 2 cae por el onboarding de 3 pasos</b>
          <div style={{ marginTop: 8, padding: "8px 10px", borderLeft: `4px solid ${LOOM}`, background: "#f6f5ff" }}>
            <b>TL;DR</b> · Las cohortes con el onboarding nuevo retienen menos en el mes 2.
            <br />
            1. Onboarding de 1 paso · 2. Email el día 3 · 3. Separar impagos
          </div>
          <div style={{ marginTop: 8, color: MUTED }}>▶ Vídeo de 4:40 · Tiempo invertido: 3 h 50 min (recomendado: 4 h)</div>
          <code style={{ display: "inline-block", marginTop: 8, padding: "3px 8px", background: "#f6f8fa", borderRadius: 6 }}>make report</code>
        </div>
      </div>
      <div style={box(60, 330, 11100, t >= 11500 && t < 16500)}>
        {head(LOOM, "loom", "Walkthrough · Prueba Lumo", "4:40")}
        <div style={{ position: "relative", height: 150, margin: "12px 16px 0", borderRadius: 10, background: "#eef0f6", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 14, top: 12, right: 120, display: "grid", gap: 6 }}>
            {[80, 60, 70, 45].map((w, i) => (
              <i key={i} style={{ height: 9, width: `${w}%`, borderRadius: 5, background: i === 0 ? "#9aa3c7" : "#cfd5e6" }} />
            ))}
          </div>
          <div style={{ position: "absolute", left: 14, bottom: 10, width: 76, height: 76, borderRadius: "50%", overflow: "hidden", border: `3px solid ${LOOM}` }}>
            <Face w={120} h={76} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 3, margin: "10px 16px 0" }}>
          {LOOM_OUTLINE.map((l, i) => (
            <span key={l.k} style={{ flex: l.d + 25, height: 22, whiteSpace: "nowrap", borderRadius: 4, background: i === 1 ? LOOM : "#d9d7fb", color: i === 1 ? "#fff" : "#3d3950", fontSize: 10.5, fontWeight: 700, display: "grid", placeItems: "center", overflow: "hidden" }}>
              {l.k === "Siguiente paso" ? "Siguiente" : l.k}
            </span>
          ))}
        </div>
      </div>
      <div style={box(660, 330, 16100, t >= 16500)}>
        {head(ONEWAY, "oneway", "Entrevista en vídeo · Lumo", "Pregunta 1 de 3")}
        <div style={{ display: "flex", gap: 16, padding: 16, alignItems: "center" }}>
          <div style={{ width: 210, height: 150, borderRadius: 10, overflow: "hidden", position: "relative" }}>
            <Face w={210} h={150} light={1} />
            <span style={{ position: "absolute", left: 8, top: 8, padding: "2px 8px", borderRadius: 999, background: BAD, color: "#fff", fontSize: 11, fontWeight: 800 }}>● GRABANDO</span>
          </div>
          <div style={{ flex: 1, display: "grid", gap: 8 }}>
            {ANSWER_PARTS.map((a, i) => (
              <div key={a.k} style={{ display: "flex", alignItems: "center", gap: 8, ...rise(inn(t, 16800 + i * 400, 400), 8) }}>
                <span style={{ width: 70, padding: "3px 0", borderRadius: 999, background: PART_C[i], color: "#fff", fontSize: 11.5, fontWeight: 800, textAlign: "center" }}>{a.k}</span>
                <b style={{ fontSize: 14 }}>{VIDEO_QUESTIONS[0].card[i]}</b>
              </div>
            ))}
            <small style={{ color: MUTED }}>Termina en 1:52 de 2:00</small>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 03 · Herramientas ─────────────────────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const JOBS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Grabar el walkthrough",
    at: 4000,
    pickAt: 5600,
    opts: [
      { k: "loom", name: "Loom", plan: "Gratis · 5 min por vídeo" },
      { k: "screenity", name: "Screenity", plan: "Gratis · Pro 10 $/mes" },
      { k: "tella", name: "Tella", plan: "Prueba 7 días · 13 $/mes" },
    ],
    reason: "Enlace, cara y pantalla. Su corte de 5 min es tu alarma.",
  },
  {
    job: "Plan y supuestos",
    at: 10000,
    pickAt: 11500,
    opts: [
      { k: "notion", name: "Notion", plan: "Gratis · Educación gratis" },
      { k: "docs", name: "Google Docs", plan: "Gratis" },
      { k: "github", name: "GitHub", plan: "Gratis · README" },
    ],
    reason: "Tablas de supuestos y decisiones que reutilizas.",
  },
  {
    job: "Preparar y revisar",
    at: 15500,
    pickAt: 17000,
    opts: [
      { k: "claude", name: "Claude", plan: "Gratis · Pro 17 $/mes anual" },
      { k: "chatgpt", name: "ChatGPT", plan: "Gratis · Plus 20 $/mes" },
      { k: "gemini", name: "Gemini", plan: "Gratis · AI Plus 4,99 €" },
    ],
    reason: "Proyecto con tus reglas: no inventa cifras.",
  },
  {
    job: "Ensayar el vídeo",
    at: 20500,
    pickAt: 22000,
    opts: [
      { k: "yoodli", name: "Yoodli", plan: "5 sesiones gratis · 8 $/mes" },
      { k: "oneway", name: "HireVue · práctica", plan: "Gratis en la invitación" },
      { k: "sparkhire", name: "Spark Hire Boot Camp", plan: "Gratis" },
    ],
    reason: "Transcripción y muletillas de cada toma.",
  },
];

function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        4 trabajos · 3 candidatas · <em>elegimos una</em>
      </h2>
      {JOBS.map((j, ji) => (
        <div key={j.job} style={{ ...panel, left: 40 + ji * 302, top: 150, width: 286, height: 430, padding: 16, ...rise(inn(t, j.at - 300, 500), 20), opacity: t < j.at - 300 ? 0.12 : 1 }}>
          <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>TRABAJO {ji + 1}</small>
          <b style={{ display: "block", fontSize: 18, margin: "4px 0 12px" }}>{j.job}</b>
          <div style={{ display: "grid", gap: 8 }}>
            {j.opts.map((o, oi) => {
              const picked = t >= j.pickAt && oi === 0;
              const dim = t >= j.pickAt && oi > 0;
              return (
                <div key={o.name} style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 10px", borderRadius: 12, border: `2px solid ${picked ? OK : LINE}`, background: picked ? "#effaf7" : "#fff", opacity: dim ? 0.55 : 1, ...rise(inn(t, j.at + oi * 350, 400), 10) }}>
                  <Glyph k={o.k} size={30} />
                  <span style={{ flex: 1, minWidth: 0, lineHeight: 1.25 }}>
                    <b style={{ fontSize: 14 }}>{o.name}</b>
                    <br />
                    <small style={{ color: MUTED, fontSize: 11.5 }}>{o.plan}</small>
                  </span>
                  {picked && <Tag tone="ok">✓</Tag>}
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 12, background: "#f6f5fb", fontSize: 13.5, lineHeight: 1.4, ...rise(inn(t, j.pickAt + 300, 500), 8) }}>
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
    { k: "notion", name: "Notion", url: "notion.com/signup", plan: "Gratis", at: 4500 },
    { k: "loom", name: "Loom · Starter", url: "loom.com/signup", plan: "Gratis · 25 vídeos de 5 min", at: 10000 },
    { k: "claude", name: "Claude", url: "claude.ai/login", plan: "Gratis · hasta 5 Proyectos", at: 14500 },
    { k: "yoodli", name: "Yoodli", url: "app.yoodli.ai", plan: "Gratis · 5 sesiones", at: 18000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 70, width: 820, height: 470, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>PREPARACIÓN · ENLACES Y CUENTAS</small>
        <h3 style={{ margin: "6px 0 16px", fontSize: 28, letterSpacing: "-0.02em" }}>Abre estas 4 pestañas · ninguna pide tarjeta</h3>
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
                  <code style={{ fontSize: 13, color: LOOM }}>{r.url}</code>
                </span>
                <Tag tone="ok">{r.plan}</Tag>
              </div>
            );
          })}
        </div>
        <p style={{ margin: "16px 0 0", fontSize: 14, color: MUTED }}>Todos los enlaces exactos están en la ficha del challenge, en «Herramientas».</p>
      </div>
      <div style={{ ...panel, left: 910, top: 90, width: 310, padding: 20, ...pop(inn(t, 6500, 500)) }}>
        <Tag tone="info">Descuento real</Tag>
        <b style={{ display: "block", fontSize: 16, marginTop: 8 }}>Notion · plan de educación</b>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 13.5, lineHeight: 1.4 }}>
          {["Plus gratis, espacio de 1 miembro", "Email de una universidad acreditada", "Configuración › Mejorar plan › Obtener plan de educación gratis"].map((x, i) => (
            <span key={x} style={{ display: "flex", gap: 8, ...rise(inn(t, 7000 + i * 500, 400), 8) }}>
              <b style={{ color: OK }}>✓</b> {x}
            </span>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 910, top: 360, width: 310, padding: 20, ...pop(inn(t, 18600, 500)) }}>
        <b style={{ fontSize: 15 }}>Yoodli gratis = 5 sesiones en total</b>
        <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>Primero ensaya con Loom o el móvil. Gasta las sesiones cuando ya tengas la tarjeta.</p>
      </div>
      <Cursor
        t={t}
        path={[
          [3400, [700, 640]],
          [4300, [600, 245]],
          [9800, [600, 330]],
          [14300, [600, 415]],
          [17800, [600, 500]],
          [20500, [700, 620]],
        ]}
        clicks={[4500, 10000, 14500, 18000]}
      />
    </div>
  );
}

// ── 05 · El kit ───────────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "planificador-take-home.xlsx", use: "Time-box, cronómetro de respuestas y rúbrica con nota.", at: 3500 },
  { ext: "DOCX", color: "#2b579a", file: "playbook-prueba-y-video.docx", use: "El método entero y el caso de ejemplo.", at: 9000 },
  { ext: "MD", color: "#3d3950", file: "plantillas-take-home.md", use: "Email, supuestos, README y guion del Loom.", at: 10600 },
  { ext: "MD", color: CLAUDE, file: "prompts-claude-prueba-video.md", use: "Instrucciones del proyecto y 5 prompts.", at: 12200 },
  { ext: "PNG", color: "#7c4dff", file: "tarjeta-respuestas-video.png", use: "Tarjetas de 3 palabras para imprimir.", at: 14500 },
  { ext: "MD", color: ONEWAY, file: "checklist-camara-luz-audio.md", use: "Plató, invitación y los 10 minutos antes.", at: 16300 },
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
        const on = t >= f.at && t < f.at + 2400;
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

// ── 06 · El enunciado ─────────────────────────────────────
function Enunciado({ t }: SceneProps) {
  const four: [string, string, number][] = [
    ["Qué entregas", "Repositorio o carpeta + vídeo", 10500],
    ["Cómo te evalúan", "Claridad, criterio y comunicación", 12400],
    ["Tiempo", "Unas 4 horas · plazo 5 días", 14200],
    ["Formato", "Vídeo de 5 min como máximo", 16000],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 330, padding: 22, ...rise(inn(t, 0, 500), 16) }}>
        <small style={{ color: LOOM, fontWeight: 800, letterSpacing: ".1em", fontSize: 11.5 }}>CASO DE EJEMPLO (INVENTADO)</small>
        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "10px 0 8px" }}>
          <Avatar p={DANI} size={46} />
          <span>
            <b style={{ fontSize: 19 }}>Dani Ferrán</b>
            <br />
            <small style={{ color: MUTED }}>Analista de datos de producto · Valencia</small>
          </span>
        </div>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Busca un puesto remoto en la UE. Ha pasado el primer filtro de Lumo Analytics (empresa ficticia).</p>
      </div>
      <AppWindow x={420} y={40} w={800} h={500} url="mail.google.com · Bandeja de entrada" style={rise(inn(t, 4600, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: "18px 26px", fontSize: 14 }}>
          <b style={{ fontSize: 19 }}>Siguiente paso: prueba para Product Data Analyst</b>
          <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "12px 0 14px" }}>
            <Avatar p={IRENE} size={34} />
            <span style={{ lineHeight: 1.3 }}>
              <b>Irene Mora</b> <small style={{ color: MUTED }}>· Talent, Lumo Analytics</small>
              <br />
              <small style={{ color: MUTED }}>para mí · adjunto: suscripciones.csv</small>
            </span>
          </div>
          <div style={{ lineHeight: 1.7, fontSize: 14.5 }}>
            Hola, Dani: te adjuntamos suscripciones.csv (12.000 filas, enero–junio).
            <br />
            1. ¿Qué explica la caída de retención del mes 2?
            <br />
            2. Propón tres acciones priorizadas.
            <br />
            <Mark t={t} at={14200}>Tiempo recomendado: unas 4 horas.</Mark> Entrega en 5 días naturales:
            <br />
            <Mark t={t} at={10500}>un repositorio o carpeta con tu análisis</Mark> y <Mark t={t} at={16000}>un vídeo de 5 minutos como máximo.</Mark>
            <br />
            <Mark t={t} at={12400}>Valoramos: claridad, criterio y comunicación.</Mark>
            <br />
            Un saludo, Irene
          </div>
          <div style={{ marginTop: 16, display: "inline-flex", gap: 10, alignItems: "center", padding: "8px 12px", border: `1px solid ${LINE}`, borderRadius: 8 }}>
            <FileIcon ext="CSV" color={XL} size={26} />
            <span>
              <b>suscripciones.csv</b>
              <br />
              <small style={{ color: MUTED }}>12.000 filas</small>
            </span>
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 60, top: 300, width: 330, padding: 20, ...rise(inn(t, 10200, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Las 4 cosas que subrayas</b>
        <div style={{ display: "grid", gap: 9, marginTop: 12 }}>
          {four.map(([k, v, at]) => (
            <div key={k} style={{ display: "flex", gap: 10, alignItems: "flex-start", opacity: t >= at ? 1 : 0.35 }}>
              <span style={{ width: 20, height: 20, borderRadius: 6, background: t >= at + 500 ? OK : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800, flex: "none" }}>✓</span>
              <span style={{ fontSize: 13.5, lineHeight: 1.35 }}>
                <b>{k}</b>
                <br />
                <span style={{ color: "#3d3950" }}>{v}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <Rule t={t} at={17200} until={24500} label="Es un contrato" style={{ left: 420, top: 556, width: 800 }}>
        4 horas pedidas son 4 horas. Lo que no quepa, al README como «Con más tiempo haría».
      </Rule>
    </div>
  );
}

// ── 07 · El time-box ──────────────────────────────────────
function Timebox({ t }: SceneProps) {
  const phaseOn = (k: string) => (k === "Arranque" && t >= 6000 && t < 11500) || ((k === "Núcleo" || k === "Entrega") && t >= 11500 && t < 17000) || (k === "Colchón" && t >= 17000);
  const cell = t < 6000 ? "C4" : t < 17000 ? "H13" : t < 22500 ? "C24" : "C25";
  const fx = t < 6000 ? "09:00" : t < 17000 ? "=SUM($D$9:D13)" : t < 22500 ? "=IF(D18=0,0,C23/D18)" : "=$C$4+(D18-C23)/1440";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={790} h={600} url="planificador-take-home.xlsx · Plan" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Plan" cell={cell} formula={fx}>
          <div style={{ padding: "8px 12px", display: "flex", gap: 18, fontSize: 13, borderBottom: `1px solid ${LINE}` }}>
            <span>
              Inicio <b style={{ background: INPUT_BG, padding: "2px 8px", boxShadow: t < 6000 ? "inset 0 0 0 2px #e08a00" : undefined }}>09:00</b>
            </span>
            <span>
              Horas recomendadas <b style={{ background: INPUT_BG, padding: "2px 8px" }}>4</b>
            </span>
            <span>
              Colchón mínimo <b style={{ background: INPUT_BG, padding: "2px 8px" }}>10 %</b>
            </span>
          </div>
          <Grid
            t={t}
            at={1200}
            every={320}
            rowH={33}
            font={12.5}
            numbers
            firstRow={9}
            cols={[
              { h: "Bloque", w: 340 },
              { h: "Fase", w: 92 },
              { h: "Min", w: 56, align: "right" },
              { h: "Inicio", w: 66, align: "center" },
              { h: "Fin", w: 66, align: "center" },
              { h: "%", w: 64, align: "right" },
            ]}
            rows={PLAN_BLOCKS.map((b, i) => [
              b.b,
              <span key="f" style={{ color: PHASE[b.k], fontWeight: 700 }}>{b.k}</span>,
              <b key="m">{b.m}</b>,
              hhmm(STARTS[i]),
              hhmm(STARTS[i] + b.m),
              `${((b.m / TOTAL) * 100).toFixed(1).replace(".", ",")} %`,
            ])}
            rowStyle={(i) => (phaseOn(PLAN_BLOCKS[i].k) ? { background: "#fffaf0", boxShadow: `inset 4px 0 0 ${PHASE[PLAN_BLOCKS[i].k]}` } : undefined)}
          />
          <div style={{ display: "grid", gridTemplateColumns: "34px 340px 92px 56px 196px", height: 34, alignItems: "center", fontWeight: 800, borderBottom: `1px solid ${LINE}`, opacity: inn(t, 4400, 400) }}>
            <span />
            <span style={{ padding: "0 10px" }}>Total</span>
            <span />
            <span style={{ textAlign: "right", padding: "0 10px" }}>{TOTAL}</span>
            <span style={{ padding: "0 10px" }}>
              <Tag tone="ok">✓ Cuadra con 4 h</Tag>
            </span>
          </div>
          <div style={{ padding: "10px 14px", display: "grid", gap: 6, fontSize: 13 }}>
            <span style={{ opacity: inn(t, 17000, 400) }}>
              Colchón: <b>{BUFFER} min · 10,4 %</b> <Tag tone="ok">✓ Colchón suficiente</Tag>
            </span>
            <span style={{ opacity: inn(t, 22500, 400) }}>
              Entrega cerrada a las <b style={{ fontSize: 15 }}>12:35</b> · Email como tarde a las <b>09:25</b> <Tag tone="ok">✓ Primeros 30 min</Tag>
            </span>
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 860, top: 100, width: 380, padding: 20, ...rise(inn(t, 3000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Tus 4 horas, de un vistazo</b>
        <div style={{ position: "relative", marginTop: 14 }}>
          {PLAN_BLOCKS.map((b, i) => {
            const on = phaseOn(b.k);
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, height: 30, opacity: inn(t, 1200 + i * 320, 300) }}>
                <small style={{ width: 40, color: MUTED }}>{hhmm(STARTS[i])}</small>
                <span style={{ height: 18, width: b.m * 1.6, borderRadius: 5, background: PHASE[b.k], opacity: on || t < 6000 ? 1 : 0.35 }} />
                <small style={{ fontWeight: on ? 800 : 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", flex: 1, minWidth: 0 }}>{b.m} min</small>
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
          {(["Arranque", "Núcleo", "Entrega", "Colchón"] as const).map((k) => (
            <span key={k} style={{ fontSize: 11.5, fontWeight: 700, color: PHASE[k] }}>
              ● {k} {PLAN_BLOCKS.filter((p) => p.k === k).reduce((a, p) => a + p.m, 0)}
            </span>
          ))}
        </div>
      </div>
      <Rule t={t} at={22800} until={28500} label="La regla" style={{ left: 860, top: 520, width: 380 }}>
        A las 12:35 la entrega está cerrada. Desde ahí solo revisas, no añades.
      </Rule>
      <Turn t={t} at={23300} min={4} />
    </div>
  );
}

// ── 08 · El email de preguntas ────────────────────────────
function Email({ t }: SceneProps) {
  const body = CLARIFY_EXAMPLE.split("\n").slice(2).join("\n");
  const shown = typed(body, t, 1200, 70);
  const lines = shown.split("\n");
  const sent = t >= 20000;
  const hlSup = t >= 5500 && t < 16500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={820} h={610} url="mail.google.com · Mensaje nuevo" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 13.5, display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "10px 18px", background: "#f2f6fc", fontWeight: 700 }}>Mensaje nuevo</div>
          {[
            ["Para", "irene.mora@lumo-analytics.example"],
            ["Asunto", "Prueba de Product Data Analyst · 3 preguntas rápidas antes de empezar"],
          ].map(([k, v]) => (
            <div key={k} style={{ padding: "8px 18px", borderBottom: `1px solid ${LINE}` }}>
              <span style={{ color: MUTED, marginRight: 10 }}>{k}</span>
              {v}
            </div>
          ))}
          <div style={{ flex: 1, padding: "12px 18px", lineHeight: 1.55, whiteSpace: "pre-wrap", fontSize: 13.5 }}>
            {lines.map((l, i) => {
              const m = l.match(/^(.*?)(\(Supongo[^)]*\)?\.?\)?)(.*)$/);
              const isClose = l.startsWith("Mantendré");
              return (
                <div key={i} style={{ minHeight: "1.55em" }}>
                  {m ? (
                    <>
                      {m[1]}
                      <span style={{ background: hlSup ? "#fff1c2" : undefined, fontWeight: hlSup ? 700 : 400, borderRadius: 3 }}>{m[2]}</span>
                      {m[3]}
                    </>
                  ) : isClose ? (
                    <span style={{ background: t >= 16500 && t < 21500 ? "#e7f6f3" : undefined, borderRadius: 3 }}>{l}</span>
                  ) : (
                    l
                  )}
                  {i === lines.length - 1 && shown.length < body.length && <Caret t={t} />}
                </div>
              );
            })}
          </div>
          <div style={{ padding: "10px 18px", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ padding: "8px 22px", borderRadius: 999, background: sent ? OK : "#0b57d0", color: "#fff", fontWeight: 700 }}>{sent ? "✓ Enviado" : "Enviar"}</span>
            <small style={{ color: MUTED }}>Programado: no · enviado en el minuto 24 de 240</small>
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 890, top: 60, width: 340, padding: 20, ...rise(inn(t, 5500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Por qué funciona</b>
        <div style={{ display: "grid", gap: 10, marginTop: 12, fontSize: 13.5, lineHeight: 1.4 }}>
          {[
            ["3 preguntas, numeradas", "Se responden en un minuto.", 5500],
            ["Cada una con su supuesto", "Si no contestan, ya has dicho cómo sigues.", 7500],
            ["No esperas", "Sigues trabajando desde el minuto 25.", 11000],
            ["Prometes el tiempo", "4 horas y «con más tiempo haría».", 16500],
          ].map(([k, v, at]) => (
            <div key={k as string} style={{ display: "flex", gap: 10, ...rise(inn(t, at as number, 400), 8) }}>
              <b style={{ color: OK }}>✓</b>
              <span>
                <b>{k}</b>
                <br />
                <span style={{ color: "#3d3950" }}>{v}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 890, top: 400, width: 340, padding: 18, display: "flex", alignItems: "center", gap: 14, ...pop(inn(t, 19500, 500)) }}>
        <Ring p={24 / 30} color={OK} label="24'" sub="de 30" size={86} />
        <span style={{ fontSize: 14, lineHeight: 1.4 }}>
          <b>Enviado a las 09:24</b>
          <br />
          Dentro de la primera media hora.
        </span>
      </div>
      <Cursor t={t} path={[[18600, [400, 700]], [19700, [110, 596]]]} clicks={[19900]} />
      <Turn t={t} at={22200} min={3} />
    </div>
  );
}

// ── 09 · Supuestos y decisiones (Notion) ──────────────────
function Supuestos({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={24} w={1160} h={620} url="notion.so · Supuestos y decisiones" style={rise(inn(t, 0, 600), 30)}>
        <NotionShell title="Supuestos y decisiones" icon="◆">
          <b style={{ display: "block", fontSize: 17, margin: "0 0 8px", opacity: inn(t, 4000, 300) }}>Supuestos (si alguno es falso, cambia esto)</b>
          <NTable
            t={t}
            at={4500}
            widths="44px 300px 230px 1fr"
            head={["#", "Supuesto", "Por qué", "Si es falso…"]}
            rows={[
              ["S1", "Retención mes 2 = activo a los 60 días del alta", "Definición habitual en suscripción", "Recalculo con la de Lumo"],
              ["S2", "Las bajas por impago no son voluntarias", "Otra causa, otra solución", "Las sumo y lo digo en Limitaciones"],
              ["S3", "Entrego notebook + README en un repositorio", "Se puede reproducir", "Exporto a PDF"],
            ]}
          />
          <b style={{ display: "block", fontSize: 17, margin: "16px 0 8px", opacity: inn(t, 9600, 300) }}>Registro de decisiones</b>
          <NTable
            t={t}
            at={10000}
            every={1800}
            widths="64px 290px 210px 1fr"
            head={["Hora", "Decisión", "Descartada", "Motivo"]}
            hl={(i) => i === 1 && t >= 15500}
            rows={[
              ["09:40", "Analizo por cohorte de alta mensual", "Retención global por mes", "La caída solo aparece de marzo a junio"],
              ["10:15", "Separo las bajas por impago (S2)", "Tratarlas como voluntarias", "Mezclarlas esconde el efecto del onboarding"],
              ["11:30", "Dejo fuera el modelo predictivo", "Entrenar un modelo", "No cabe en 4 h · «con más tiempo»"],
            ]}
          />
        </NotionShell>
      </AppWindow>
      <Rule t={t} at={20000} until={24500} label="Para el vídeo" style={{ left: 300, top: 600, width: 680 }}>
        La parte «Decisiones» del Loom se lee de esta tabla: hora, qué y por qué.
      </Rule>
    </div>
  );
}

// ── 10 · Qué recortar ─────────────────────────────────────
function Recorte({ t }: SceneProps) {
  const cols: { k: string; c: string; items: string[]; at: number }[] = [
    { k: "Imprescindible", c: OK, items: ["Responder a las 2 preguntas", "3 acciones priorizadas", "README + vídeo < 5 min"], at: 4500 },
    { k: "Deseable", c: "#e08a00", items: ["Panel interactivo", "Tests de la limpieza"], at: 9000 },
    { k: "Fuera de alcance", c: BAD, items: ["Modelo predictivo de bajas", "Cruce con soporte"], at: 11000 },
  ];
  const fly = ease.inOut(prog(t, 14000, 15600));
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        Decide <em>qué recortas</em> antes de que falte tiempo
      </h2>
      {cols.map((c, ci) => (
        <div key={c.k} style={{ ...panel, left: 60 + ci * 300, top: 150, width: 280, height: 330, padding: 16, ...rise(inn(t, c.at - 400, 500), 16) }}>
          <b style={{ color: c.c, fontSize: 16 }}>● {c.k}</b>
          {ci === 2 && t > 15600 && <small style={{ position: "absolute", left: 16, top: 60, color: MUTED, fontSize: 13, ...rise(inn(t, 15600, 400), 6) }}>→ Movido al README: «Con más tiempo haría»</small>}
          <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
            {c.items.map((x, i) => {
              const moving = ci === 2;
              const style: CSSProperties = moving ? { transform: `translate(${fly * (930 - 60 - ci * 300 - 16)}px, ${fly * (230 - 150 - 44 - i * 52 + 90 + i * 40)}px) scale(${1 - fly * 0.12})`, opacity: t > 15600 ? 0 : 1 } : {};
              return (
                <div key={x} style={{ padding: "10px 12px", borderRadius: 10, border: `1px solid ${LINE}`, background: "#fff", fontSize: 13.5, ...rise(inn(t, c.at + i * 400, 400), 8), ...style }}>
                  {x}
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <div style={{ ...panel, left: 960, top: 150, width: 260, height: 330, padding: 16, ...rise(inn(t, 13600, 500), 16) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>README.md</small>
        <b style={{ display: "block", fontSize: 16, margin: "6px 0 10px" }}>## Con más tiempo haría</b>
        {["1. Un modelo predictivo de bajas", "2. Cruzar con los tiques de soporte"].map((x, i) => (
          <div key={x} style={{ fontSize: 13.5, lineHeight: 1.5, ...rise(inn(t, 15400 + i * 300, 400), 6) }}>
            {x}
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 60, top: 500, width: 1160, height: 110, padding: "16px 24px", display: "flex", alignItems: "center", gap: 30, ...rise(inn(t, 18500, 500), 16) }}>
        <div style={{ flex: 1 }}>
          <small style={{ color: MUTED }}>Lo pedido</small>
          <div style={{ height: 22, width: `${(4 / 12) * 100}%`, borderRadius: 6, background: OK, color: "#fff", fontSize: 12, fontWeight: 800, display: "grid", placeItems: "center" }}>4 h ✓</div>
          <small style={{ color: MUTED }}>Lo que entregan algunas candidaturas</small>
          <div style={{ height: 22, width: `${inn(t, 19000, 1200) * 100}%`, borderRadius: 6, background: BAD, color: "#fff", fontSize: 12, fontWeight: 800, display: "grid", placeItems: "center" }}>12 h ✕</div>
        </div>
        <b style={{ width: 330, fontSize: 17, lineHeight: 1.35 }}>Entregar el triple no suma: se lee como falta de criterio para priorizar.</b>
      </div>
    </div>
  );
}

// ── 11 · El README ────────────────────────────────────────
function Readme({ t }: SceneProps) {
  const sec = (at: number, on: boolean, children: ReactNode) => (
    <div style={{ opacity: inn(t, at, 400), padding: "6px 10px", borderRadius: 8, background: on ? "#fff8e1" : undefined, boxShadow: on ? "inset 0 0 0 2px #ffb547" : undefined, marginBottom: 6 }}>{children}</div>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={30} y={30} w={500} h={600} url="claude.ai · Prueba y vídeo" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell input={t < 2600 ? <span>{typed("Rellena la plantilla de README con mis notas…", t, 700, 30)}<Caret t={t} /></span> : <span style={{ color: "#a19d90" }}>Responde a Claude…</span>}>
          {t >= 2600 && <UserMsg style={rise(inn(t, 2600, 400), 8)}>Prompt 4 · README desde mis notas. No añadas ningún número que no esté en ellas.</UserMsg>}
          {t >= 3400 && (
            <div style={{ fontSize: 12.5, lineHeight: 1.5, ...rise(inn(t, 3400, 400), 8) }}>
              <b>Aquí tienes el README.</b> He usado solo tus notas; el impacto de cada acción queda en [CORCHETES] porque no lo tienes medido.
              <div style={{ marginTop: 8, padding: "8px 10px", borderRadius: 8, background: "#fff", border: "1px solid #e6e2d6", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 11.5, lineHeight: 1.55 }}>
                # La retención del mes 2 cae por…
                <br />
                **TL;DR** · …
                <br />
                ## Cómo ejecutarlo
                <br />
                ## Decisiones y supuestos
                <br />
                ## Con más tiempo haría
              </div>
            </div>
          )}
        </ClaudeShell>
      </AppWindow>
      <AppWindow x={550} y={30} w={700} h={600} url="github.com/dani-ferran/lumo-retencion" style={rise(inn(t, 1500, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: GH, fontSize: 13 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", background: "#f6f8fa", borderBottom: "1px solid #d0d7de" }}>
            <Glyph k="github" size={22} />
            <span>
              dani-ferran / <b>lumo-retencion</b>
            </span>
            <Tag tone="mute">Privado</Tag>
          </div>
          <div style={{ padding: "6px 16px", fontSize: 12, color: "#59636e", borderBottom: "1px solid #d0d7de" }}>analisis.ipynb · Makefile · requirements.txt · README.md</div>
          <div style={{ padding: "12px 16px", lineHeight: 1.5 }}>
            {sec(3800, false, <b style={{ fontSize: 18 }}>La retención del mes 2 cae por el onboarding de 3 pasos de las cohortes de marzo a junio</b>)}
            {sec(
              5500,
              t >= 5500 && t < 11000,
              <>
                <b>TL;DR</b> · Las cohortes con el onboarding nuevo retienen menos en el mes 2.
                <br />
                1. Onboarding de 1 paso para el plan mensual · 2. Email el día 3 · 3. Separar los impagos
              </>,
            )}
            {sec(
              8000,
              t >= 13500 && t < 16500,
              <>
                ▶ Vídeo de 5 minutos: loom.com/share/… · <b>Tiempo invertido: 3 h 50 min (recomendado: 4 h)</b>
              </>,
            )}
            {sec(
              11000,
              t >= 11000 && t < 13500,
              <>
                <b>Cómo ejecutarlo</b> · Python 3.12 ·{" "}
                <code style={{ padding: "1px 6px", background: "#f6f8fa", borderRadius: 5 }}>make report</code> → output/retencion.html
              </>,
            )}
            {sec(
              16500,
              t >= 16500,
              <>
                <b>Decisiones y supuestos</b> · S1 retención = 60 días · S2 impagos aparte · D3 modelo fuera
                <br />
                <b>Limitaciones</b> · Solo 6 meses de datos
                <br />
                <b>Con más tiempo haría</b> · 1. Modelo predictivo de bajas · 2. Cruce con soporte
              </>,
            )}
          </div>
        </div>
      </AppWindow>
      <Turn t={t} at={22000} min={6} />
    </div>
  );
}

// ── 12 · El guion del Loom ────────────────────────────────
function LoomGuion({ t }: SceneProps) {
  const ats = [4500, 7200, 10000, 13000, 15500];
  const x0 = 80;
  const W = 1120;
  const scale = W / 300;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        El walkthrough: <em>5 partes</em>, menos de 5 minutos
      </h2>
      <div style={{ position: "absolute", left: x0, top: 190, width: W, height: 56, borderRadius: 12, background: "rgba(255,255,255,.08)", border: "1px dashed rgba(255,255,255,.3)" }} />
      {LOOM_OUTLINE.map((l, i) => {
        const start = LOOM_OUTLINE.slice(0, i).reduce((a, x) => a + x.d, 0);
        const p = inn(t, ats[i], 700);
        return (
          <div key={l.k}>
            <div style={{ position: "absolute", left: x0 + start * scale, top: 190, width: l.d * scale * p - 4, height: 56, borderRadius: 10, background: i === 1 ? LOOM : ["#8f8af7", LOOM, "#4a8cf7", "#e08a00", "#0f9d8a"][i], display: "grid", placeItems: "center", color: "#fff", fontWeight: 800, fontSize: 15, overflow: "hidden", whiteSpace: "nowrap" }}>
              {p > 0.6 ? l.k : ""}
            </div>
            <small style={{ position: "absolute", left: x0 + start * scale, top: 160, color: "rgba(255,255,255,.7)", fontWeight: 700, opacity: p }}>{l.t}</small>
            <div style={{ ...panel, left: x0 + i * 228, top: 300, width: 212, height: 200, padding: 16, ...rise(inn(t, ats[i] + 200, 500), 16) }}>
              <b style={{ color: ["#6f69f0", LOOM, "#2f6bff", "#c27400", OK][i], fontSize: 13 }}>
                {l.t} · {l.d} s
              </b>
              <b style={{ display: "block", fontSize: 18, margin: "4px 0 6px" }}>{l.k}</b>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.4, color: "#3d3950" }}>{l.txt}</p>
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: x0 + 280 * scale - 1, top: 176, width: 2, height: 84, background: "#ffb547", opacity: inn(t, 19500, 400) }} />
      <div style={{ position: "absolute", left: x0 + W - 2, top: 176, width: 2, height: 84, background: BAD, opacity: inn(t, 19500, 400) }} />
      <div style={{ position: "absolute", left: x0 + 280 * scale - 420, top: 262, width: 410, textAlign: "right", color: "#fff", fontSize: 15, ...rise(inn(t, 19700, 500), 8) }}>
        <b style={{ color: "#ffb547" }}>4:40</b> · 20 s antes del corte de <b style={{ color: "#ff9a8a" }}>5:00</b>
      </div>
      <Rule t={t} at={4800} until={10000} label="La regla" style={{ left: 300, top: 530, width: 680 }}>
        El resultado se dice antes del segundo 30. Lo primero, no lo último.
      </Rule>
    </div>
  );
}

// ── 13 · Grabar con Loom ──────────────────────────────────
function LoomGraba({ t }: SceneProps) {
  const rec = t >= 5000 && t < 16000;
  const secs = rec ? track3(t) : t >= 16000 ? 280 : 0;
  const editing = t >= 16000;
  const title = "Dani Ferrán · Prueba Product Data Analyst · Lumo";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={900} h={600} url={editing ? "loom.com/share/… · Editar" : "github.com/dani-ferran/lumo-retencion"} style={rise(inn(t, 0, 600), 30)}>
        {!editing ? (
          <div style={{ position: "absolute", inset: 0, background: "#fff", color: GH }}>
            <div style={{ display: "flex", gap: 2, padding: "6px 10px 0", background: "#eef0f4" }}>
              {["1 · README", "2 · Análisis", "3 · Gráfico clave", "4 · Supuestos"].map((x, i) => (
                <span key={x} style={{ padding: "6px 14px", borderRadius: "8px 8px 0 0", background: i === 0 ? "#fff" : "transparent", fontSize: 12.5, fontWeight: i === 0 ? 700 : 500, boxShadow: t >= 5000 && t < 10500 ? "inset 0 -2px 0 #ffb547" : undefined }}>
                  {x}
                </span>
              ))}
            </div>
            <div style={{ padding: "18px 22px", lineHeight: 1.55 }}>
              <b style={{ fontSize: 20 }}>La retención del mes 2 cae por el onboarding de 3 pasos</b>
              <p style={{ fontSize: 14 }}>
                <b>TL;DR</b> · Las cohortes con el onboarding nuevo retienen menos en el mes 2.
              </p>
              {[90, 70, 80, 55, 65].map((w, i) => (
                <i key={i} style={{ display: "block", height: 10, width: `${w}%`, borderRadius: 5, background: "#e6e9ef", margin: "10px 0" }} />
              ))}
            </div>
            <div style={{ position: "absolute", left: 20, bottom: 20, width: 150, height: 150, borderRadius: "50%", overflow: "hidden", border: `4px solid ${LOOM}`, ...pop(inn(t, 1200, 500)) }}>
              <Face w={240} h={150} />
            </div>
            {rec && (
              <div style={{ position: "absolute", left: 200, bottom: 24, display: "flex", alignItems: "center", gap: 12, padding: "8px 14px", borderRadius: 999, background: "#1d1b33", color: "#fff", fontWeight: 700 }}>
                <span style={{ width: 12, height: 12, borderRadius: "50%", background: BAD, opacity: Math.floor(t / 500) % 2 ? 0.4 : 1 }} />
                {clock(secs)} / 5:00
                <span style={{ width: 140, height: 6, borderRadius: 3, background: "rgba(255,255,255,.2)", overflow: "hidden" }}>
                  <i style={{ display: "block", height: 6, width: `${(secs / 300) * 100}%`, background: secs > 270 ? "#ffb547" : "#8f8af7" }} />
                </span>
                ❚❚ ■
              </div>
            )}
          </div>
        ) : (
          <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: 20 }}>
            <div style={{ fontSize: 13, color: MUTED }}>Título</div>
            <b style={{ fontSize: 19 }}>
              {typed(title, t, 16400, 28)}
              {t < 19500 && <Caret t={t} />}
            </b>
            <div style={{ position: "relative", height: 300, marginTop: 12, borderRadius: 12, background: "#eef0f6", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 16, bottom: 16, width: 110, height: 110, borderRadius: "50%", overflow: "hidden", border: `3px solid ${LOOM}` }}>
                <Face w={176} h={110} />
              </div>
              <div style={{ position: "absolute", left: 160, top: 30, right: 30, display: "grid", gap: 10 }}>
                {[80, 60, 70].map((w, i) => (
                  <i key={i} style={{ height: 10, width: `${w}%`, borderRadius: 5, background: "#cfd5e6" }} />
                ))}
              </div>
            </div>
            <div style={{ position: "relative", height: 44, marginTop: 14, borderRadius: 8, background: "#e9e8fd" }}>
              <div style={{ position: "absolute", left: `${track2(t, 16200, 17600, 0, 3)}%`, right: `${track2(t, 17600, 19000, 0, 4)}%`, top: 0, bottom: 0, borderRadius: 8, background: "#c9c6fb", border: `3px solid ${LOOM}` }} />
              <small style={{ position: "absolute", right: 10, top: 12, fontWeight: 800 }}>4:40</small>
            </div>
            <small style={{ display: "block", marginTop: 6, color: MUTED }}>Recortar: inicio y final</small>
            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
              <span style={{ padding: "9px 18px", borderRadius: 8, background: LOOM, color: "#fff", fontWeight: 700 }}>Copiar enlace</span>
              <span style={{ padding: "9px 18px", borderRadius: 8, border: `1px solid ${LINE}`, fontWeight: 700 }}>Compartir</span>
            </div>
          </div>
        )}
      </AppWindow>
      <div style={{ ...panel, left: 970, top: 60, width: 270, padding: 18, ...rise(inn(t, 600, 500), 12) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph k="loom" size={26} />
          <b>Loom</b>
        </div>
        <div style={{ display: "grid", gap: 8, marginTop: 12, fontSize: 13 }}>
          {[
            ["Pantalla y cámara", true],
            ["Pestaña actual", false],
            ["Micrófono: auriculares", true],
            ["Cámara: integrada", true],
          ].map(([k, on]) => (
            <span key={k as string} style={{ padding: "7px 10px", borderRadius: 8, border: `1px solid ${on ? LOOM : LINE}`, background: on ? "#f1f0ff" : "#fff", fontWeight: on ? 700 : 500 }}>
              {k as string}
            </span>
          ))}
          <span style={{ padding: "9px 10px", borderRadius: 8, background: rec ? BAD : LOOM, color: "#fff", fontWeight: 800, textAlign: "center" }}>{rec ? "Grabando…" : editing ? "✓ Grabado" : "Empezar a grabar"}</span>
        </div>
      </div>
      <div style={{ ...panel, left: 970, top: 380, width: 270, padding: 18, ...pop(inn(t, 10500, 500)) }}>
        <b style={{ fontSize: 15 }}>Starter: 5:00 por vídeo</b>
        <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.4, color: "#3d3950" }}>Si te corta, al guion le sobra algo. 25 vídeos por persona en el plan gratuito.</p>
      </div>
      <Toast t={t} at={20800} until={25500} x={300} y={600} tone="ok">
        ✓ Enlace copiado · pégalo arriba del README
      </Toast>
      <Cursor t={t} path={[[3600, [1100, 600]], [4700, [1100, 330]], [19800, [600, 560]], [20500, [128, 520]]]} clicks={[4900, 20700]} />
      <Turn t={t} at={22000} min={5} />
    </div>
  );
}

/** El contador de la grabación: acelera para que se vea pasar el vídeo entero. */
function track3(t: number): number {
  return Math.min(280, Math.round(ease.inOut(prog(t, 5000, 15500)) * 280));
}
function track2(t: number, a: number, b: number, from: number, to: number): number {
  return from + (to - from) * ease.out(prog(t, a, b));
}

// ── 14 · La entrevista asíncrona ──────────────────────────
function Plataformas({ t }: SceneProps) {
  const think = prog(t, 1500, 5500);
  const answering = t >= 5500 && t < 17000;
  const practice = t >= 17000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={800} h={600} url="Invitación · Entrevista en vídeo · Lumo Analytics" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f5f9fa", color: INK, padding: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Glyph k="oneway" size={26} />
            <b>Entrevista en vídeo · Product Data Analyst</b>
            <span style={{ marginLeft: "auto" }}>{practice ? <Tag tone="info">Pregunta de práctica · la empresa no la ve</Tag> : <Tag tone="mute">Pregunta 1 de 3</Tag>}</span>
          </div>
          <div style={{ marginTop: 14, padding: "14px 18px", borderRadius: 12, background: "#fff", border: `1px solid ${LINE}`, fontSize: 18, fontWeight: 700 }}>
            {practice ? "Práctica: preséntate en 30 segundos." : VIDEO_QUESTIONS[0].q}
          </div>
          <div style={{ display: "flex", gap: 18, marginTop: 16, alignItems: "center" }}>
            <div style={{ position: "relative", width: 420, height: 300, borderRadius: 14, overflow: "hidden" }}>
              <Face w={420} h={300} light={practice && t >= 21500 ? 1 : 0.85} />
              {answering && <span style={{ position: "absolute", left: 10, top: 10, padding: "3px 10px", borderRadius: 999, background: BAD, color: "#fff", fontSize: 12, fontWeight: 800 }}>● GRABANDO</span>}
              {t >= 21500 && (
                <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "8px 12px", background: "rgba(0,0,0,.55)", color: "#fff", fontSize: 13, display: "flex", gap: 12 }}>
                  ▶ Ver mi práctica <span style={{ marginLeft: "auto" }}>Luz ✓ · Sonido ✓ · Encuadre ✓</span>
                </div>
              )}
            </div>
            <div style={{ display: "grid", gap: 10, justifyItems: "center" }}>
              <Ring p={1 - think} color="#e08a00" label={clock(30 * (1 - think))} sub="para pensar" />
              <Ring p={answering ? 1 - prog(t, 5500, 17000) : practice ? 1 : 1} color={ONEWAY} label={answering ? clock(120 * (1 - prog(t, 5500, 17000))) : "2:00"} sub="para responder" />
              <Tag tone="mute">Repeticiones: 1</Tag>
            </div>
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 870, top: 50, width: 360, padding: 18, ...rise(inn(t, 6000, 500), 12) }}>
        <b style={{ fontSize: 15 }}>Plataformas muy usadas</b>
        <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
          {[
            ["oneway", "HireVue"],
            ["sparkhire", "Spark Hire"],
          ].map(([k, n]) => (
            <span key={n} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 10px", borderRadius: 10, border: `1px solid ${LINE}`, fontWeight: 700 }}>
              <Glyph k={k as GlyphKind} size={24} /> {n}
            </span>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>Cada empresa fija sus reglas en la invitación.</small>
      </div>
      <div style={{ ...panel, left: 870, top: 210, width: 360, padding: 18, ...rise(inn(t, 11500, 500), 12) }}>
        <b style={{ fontSize: 15 }}>Lee en la invitación</b>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 14 }}>
          {[
            ["Tiempo para pensar", "30 s"],
            ["Tiempo de respuesta", "2:00"],
            ["Repeticiones", "1"],
          ].map(([k, v], i) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 10px", borderRadius: 8, background: "#f4f9fa", ...rise(inn(t, 11800 + i * 600, 400), 6) }}>
              <span>{k}</span>
              <b>{v}</b>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 870, top: 430, width: 360, padding: 18, ...pop(inn(t, 17200, 500)) }}>
        <b style={{ fontSize: 15 }}>Práctica de HireVue (On-Demand)</b>
        <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>Genéricas, ilimitadas y la empresa no las ve. Vuelve a verlas: tu única prueba de luz y sonido en la plataforma real.</p>
      </div>
    </div>
  );
}

// ── 15 · El plató ─────────────────────────────────────────
function Setup({ t }: SceneProps) {
  const books = inn(t, 1200, 800);
  const lap = 34 * books;
  const light = inn(t, 5500, 900);
  const frame = inn(t, 10500, 700);
  const audio = inn(t, 15500, 700);
  const post = inn(t, 21000, 500);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 40, top: 30, width: 760, height: 600, overflow: "hidden", ...rise(inn(t, 0, 600), 24) }}>
        <svg width="760" height="600" viewBox="0 0 760 600" aria-hidden>
          <rect width="760" height="600" fill="#f7f6fb" />
          {/* ventana delante (a la derecha, frente a la persona) */}
          <g opacity={0.25 + light * 0.75}>
            <rect x="640" y="90" width="90" height="220" rx="6" fill="#dff1ff" stroke="#9cc3e6" strokeWidth="3" />
            <path d="M685 90v220M640 200h90" stroke="#9cc3e6" strokeWidth="3" />
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M635 ${130 + i * 45}L${440 - light * 40} ${180 + i * 30}`} stroke="#ffd36b" strokeWidth="3" strokeDasharray="8 8" opacity={light} />
            ))}
          </g>
          <text x="685" y="335" textAnchor="middle" fontSize="15" fontWeight="700" fill={INK} opacity={light}>
            Luz delante
          </text>
          {/* mesa */}
          <rect x="300" y="420" width="400" height="14" rx="4" fill="#b98b5e" />
          <rect x="320" y="434" width="12" height="150" fill="#a77b50" />
          <rect x="668" y="434" width="12" height="150" fill="#a77b50" />
          {/* libros */}
          <g opacity={books}>
            <rect x="470" y={420 - 17} width="150" height="17" rx="2" fill="#625df5" />
            <rect x="476" y={420 - 34} width="140" height="17" rx="2" fill="#e08a00" />
          </g>
          {/* portátil */}
          <g transform={`translate(0 ${-lap})`}>
            <rect x="470" y="410" width="150" height="10" rx="3" fill="#565b6b" />
            <path d="M478 410L455 300" stroke="#565b6b" strokeWidth="8" strokeLinecap="round" />
            <circle cx="457" cy="309" r="5" fill="#0e6e7e" />
            {post > 0 && (
              <g opacity={post}>
                <rect x="428" y="318" width="40" height="36" fill="#ffe27a" />
                <path d="M436 342l12-12M448 330h-9M448 330v9" stroke={INK} strokeWidth="2.6" fill="none" />
              </g>
            )}
          </g>
          {/* persona */}
          <circle cx="250" cy={300} r="46" fill="#e2b48e" />
          <path d="M204 290c2-34 22-52 46-52s44 18 46 52c-12-16-28-22-46-22s-34 6-46 22z" fill="#3b2a20" />
          <circle cx="282" cy="296" r="4" fill="#222" />
          <path d="M150 600c6-130 46-210 100-210s94 80 100 210z" fill="#3f4c8a" />
          {/* línea de mirada */}
          <path d={`M286 296L455 ${309 - lap}`} stroke={books > 0.95 ? OK : BAD} strokeWidth="3" strokeDasharray="7 6" />
          <text x="360" y={262 - lap / 2} fontSize="15" fontWeight="800" fill={books > 0.95 ? OK : BAD}>
            {books > 0.95 ? "Lente a la altura de los ojos ✓" : "Cámara por debajo ✕"}
          </text>
          {/* auriculares con micro */}
          <g opacity={audio}>
            <path d="M206 290c0-40 88-40 88 0" stroke={INK} strokeWidth="5" fill="none" />
            <path d="M292 300c8 18 0 34-14 38" stroke={INK} strokeWidth="3" fill="none" />
            <circle cx="276" cy="338" r="5" fill={INK} />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${292 + i * 12} ${330 - i * 4}q8 8 0 16`} stroke={LOOM} strokeWidth="2.5" fill="none" opacity={0.4 + 0.6 * Math.abs(Math.sin((t + i * 200) / 300))} />
            ))}
          </g>
          {/* textiles */}
          <g opacity={audio}>
            <path d="M30 40v360M50 40q-10 180 0 360M70 40q-10 180 0 360" stroke="#c9b6e8" strokeWidth="10" opacity=".7" />
            <rect x="30" y="560" width="300" height="20" rx="8" fill="#d8cfe9" />
            <text x="60" y="548" fontSize="14" fontWeight="700" fill={INK}>
              Cortinas y alfombra: menos eco
            </text>
          </g>
        </svg>
      </div>
      <div style={{ ...panel, left: 830, top: 100, width: 410, padding: 16, ...rise(inn(t, 10200, 500), 16) }}>
        <b style={{ fontSize: 15 }}>Encuadre: cabeza y hombros</b>
        <div style={{ position: "relative", marginTop: 10, width: 378, height: 236, borderRadius: 10, overflow: "hidden", transform: "scale(.8)", transformOrigin: "top left", marginBottom: -47 }}>
          <Face w={378} h={236} light={0.5 + light * 0.5} />
          <svg style={{ position: "absolute", inset: 0 }} width="378" height="236" viewBox="0 0 378 236" aria-hidden>
            <path d="M126 0v236M252 0v236M0 79h378M0 157h378" stroke="#fff" strokeWidth="1.5" strokeDasharray="5 5" opacity={frame} />
            <rect x="140" y="96" width="98" height="16" rx="8" fill="none" stroke="#ffb547" strokeWidth="3" opacity={frame} />
          </svg>
        </div>
        <small style={{ display: "block", marginTop: 8, color: "#3d3950", fontSize: 13 }}>Ojos en el tercio superior · un palmo de aire sobre la cabeza</small>
      </div>
      <div style={{ ...panel, left: 830, top: 440, width: 410, padding: 18, ...rise(inn(t, 1000, 500), 12) }}>
        <b style={{ fontSize: 15 }}>Checklist del plató</b>
        <div style={{ display: "grid", gap: 7, marginTop: 10, fontSize: 13.5 }}>
          {[
            ["Portátil sobre 2 libros", 2000],
            ["Ventana delante, nunca detrás", 6500],
            ["Cabeza y hombros · tercio superior", 11500],
            ["Micro cerca · sala con textiles", 16500],
            ["Pósit con flecha junto a la lente", 21300],
          ].map(([k, at]) => (
            <span key={k as string} style={{ display: "flex", gap: 8, opacity: t >= (at as number) ? 1 : 0.35 }}>
              <b style={{ color: t >= (at as number) ? OK : MUTED }}>✓</b> {k as string}
            </span>
          ))}
        </div>
      </div>
      <Turn t={t} at={21800} min={3} />
    </div>
  );
}

// ── 16 · La respuesta en tres partes ─────────────────────
function TresPartes({ t }: SceneProps) {
  const ats = [4500, 9500, 15000];
  const secs = [15, 75, 30];
  const x0 = 80;
  const W = 1120;
  const examples = [
    "«Mi análisis del onboarding hizo que pasáramos de tres pasos a uno.»",
    "«En mi empresa anterior, la activación caía en el paso 2. Lo medí por cohortes, propuse quitar dos pasos y, tras el cambio, la activación subió nueve puntos.»",
    "«Es lo mismo que veo en vuestra caída del mes 2, y es lo que haría en Lumo en el primer trimestre.»",
  ];
  const head = Math.min(120, Math.max(0, ((t - 4500) / 15500) * 120));
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        En 3 partes: <em>Titular · Prueba · Puente</em>
      </h2>
      {ANSWER_PARTS.map((a, i) => {
        const start = secs.slice(0, i).reduce((s, x) => s + x, 0);
        const p = inn(t, ats[i], 700);
        return (
          <div key={a.k}>
            <div style={{ position: "absolute", left: x0 + (start / 120) * W, top: 170, width: (secs[i] / 120) * W * p - 4, height: 60, borderRadius: 10, background: PART_C[i], color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontWeight: 800, fontSize: 16, overflow: "hidden", whiteSpace: "nowrap" }}>
              {p > 0.5 && (
                <>
                  {a.k} <span style={{ opacity: 0.85 }}>{secs[i]} s</span>
                </>
              )}
            </div>
            <div style={{ ...panel, left: x0 + i * 380, top: 280, width: 360, height: 220, padding: 18, ...rise(inn(t, ats[i] + 300, 500), 16) }}>
              <b style={{ color: PART_C[i], fontSize: 13 }}>
                {String(Math.round(a.pct * 1000) / 10).replace(".", ",")} % · {secs[i]} s de 2:00
              </b>
              <b style={{ display: "block", fontSize: 19, margin: "4px 0 6px" }}>{a.k}</b>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.4, color: "#3d3950" }}>{a.txt}</p>
              <p style={{ margin: "8px 0 0", fontSize: 13, lineHeight: 1.4, color: INK, fontStyle: "italic" }}>{examples[i]}</p>
            </div>
          </div>
        );
      })}
      {t >= 4500 && <div style={{ position: "absolute", left: x0 + (head / 120) * W, top: 160, width: 3, height: 80, background: "#fff", boxShadow: "0 0 10px #fff" }} />}
      <div style={{ position: "absolute", left: x0 + (112 / 120) * W - 200, width: 200, textAlign: "right", top: 244, color: "#ffb547", fontWeight: 800, fontSize: 13, opacity: inn(t, 20000, 400) }}>termina aquí · 1:52 ↑</div>
      <div style={{ ...panel, left: 80, top: 520, width: 1120, height: 90, padding: "14px 22px", display: "flex", alignItems: "center", gap: 30, ...rise(inn(t, 20000, 500), 16) }}>
        <b style={{ fontSize: 15 }}>La hoja lo reparte:</b>
        {[
          [60, 8, 38, 14],
          [90, 11, 56, 23],
          [120, 15, 75, 30],
        ].map(([s, a, b, c]) => (
          <span key={s} style={{ fontSize: 15 }}>
            <b>{s} s</b> → {a} · {b} · {c}
          </span>
        ))}
        <Tag tone="warn">Termina 5–10 s antes del corte</Tag>
      </div>
    </div>
  );
}

// ── 17 · La tarjeta ───────────────────────────────────────
function Tarjeta({ t }: SceneProps) {
  const q = VIDEO_QUESTIONS[0];
  const stick = inn(t, 16500, 900);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={620} h={600} url="claude.ai · Prueba y vídeo" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell input={<span style={{ color: "#a19d90" }}>Responde a Claude…</span>}>
          {t >= 4500 && (
            <UserMsg style={rise(inn(t, 4500, 400), 8)}>
              Prompt 2 · «{q.q}» · 120 s · pensar 30 s. Mi material: onboarding de 3 pasos a 1, activación +9 puntos (dato real de mi empresa anterior).
            </UserMsg>
          )}
          {t >= 6200 && (
            <div style={{ fontSize: 12.5, lineHeight: 1.5, ...rise(inn(t, 6200, 400), 8) }}>
              <b>A) Respuesta</b> · Titular (0–15 s) · Prueba (15–90 s) · Puente (90–120 s)…
              <div style={{ marginTop: 8, padding: "10px 12px", borderRadius: 10, background: "#fff", border: "1px solid #e6e2d6" }}>
                <b>B) Tarjeta</b>
                {q.card.map((w, i) => (
                  <div key={w} style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 6, ...rise(inn(t, 7000 + i * 400, 300), 6) }}>
                    <span style={{ width: 64, padding: "2px 0", borderRadius: 999, background: PART_C[i], color: "#fff", fontSize: 11, fontWeight: 800, textAlign: "center" }}>{ANSWER_PARTS[i].k}</span>
                    <b>{w}</b>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 8, color: "#5d5a52" }}>C) Repreguntas probables: ¿cómo mediste la activación? ¿Qué harías distinto?</div>
            </div>
          )}
        </ClaudeShell>
      </AppWindow>
      {/* la tarjeta */}
      <div
        style={{
          ...panel,
          left: 700 + stick * 207,
          top: 60 + stick * 272,
          width: 300,
          padding: 16,
          transformOrigin: "top left",
          transform: `scale(${1 - stick * 0.5}) rotate(${-2 + stick * 2}deg)`,
          ...(t < 10200 ? { opacity: 0 } : { opacity: inn(t, 10200, 400) }),
          zIndex: 3,
        }}
      >
        <small style={{ color: MUTED, fontWeight: 700 }}>PREGUNTA 1 · 120 s</small>
        {q.card.map((w, i) => (
          <div key={w} style={{ marginTop: 10 }}>
            <span style={{ display: "inline-block", padding: "2px 10px", borderRadius: 999, background: PART_C[i], color: "#fff", fontSize: 11, fontWeight: 800 }}>{ANSWER_PARTS[i].k.toUpperCase()}</span>
            <b style={{ display: "block", fontSize: 20, marginTop: 4 }}>{typed(w, t, 10600 + i * 1500, 18)}</b>
          </div>
        ))}
      </div>
      {/* el portátil al que se pega */}
      <div style={{ position: "absolute", left: 720, top: 300, width: 500, height: 330, opacity: inn(t, 15800, 500) }}>
        <div style={{ position: "absolute", left: 20, top: 0, width: 460, height: 280, borderRadius: 14, background: "#2b2f3a", padding: 12 }}>
          <div style={{ width: "100%", height: "100%", borderRadius: 6, overflow: "hidden" }}>
            <Face w={436} h={256} />
          </div>
          <i style={{ position: "absolute", left: 226, top: 3, width: 8, height: 8, borderRadius: "50%", background: "#0e6e7e" }} />
        </div>
        <div style={{ position: "absolute", left: 0, top: 280, width: 500, height: 16, borderRadius: 6, background: "#565b6b" }} />
      </div>
      <Rule t={t} at={18500} until={24000} label="Si te bloqueas" style={{ left: 700, top: 30, width: 540 }}>
        Miras una palabra un instante y vuelves a la lente. Nunca frases para leer.
      </Rule>
    </div>
  );
}

// ── 18 · El ensayo con Yoodli + Claude ────────────────────
function Ensayo({ t }: SceneProps) {
  const take2 = t >= 21000;
  const m = take2 ? { head: "0:06", fill: 3, ppm: 141 } : { head: "0:34", fill: 9, ppm: 158 };
  const transcript = take2
    ? [["0:00", "Mi análisis del onboarding hizo que pasáramos de tres pasos a uno.", true], ["0:06", "En mi empresa anterior, la activación caía en el paso 2…", false]]
    : [["0:00", "Bueno, pues, a ver, en mi anterior trabajo teníamos un equipo de producto bastante grande y…", false], ["0:34", "…y al final pasamos de tres pasos a uno.", true]];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={760} h={600} url="app.yoodli.ai · Práctica de entrevista" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Glyph k="yoodli" size={26} />
            <b>Práctica de entrevista · Product Data Analyst</b>
            <Tag tone={take2 ? "ok" : "warn"} style={{ marginLeft: "auto" }}>
              {take2 ? "Toma 2" : "Toma 1"}
            </Tag>
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 14 }}>
            <div style={{ position: "relative", width: 300, height: 190, borderRadius: 12, overflow: "hidden" }}>
              <Face w={300} h={190} />
              {t < 5500 && <span style={{ position: "absolute", left: 8, top: 8, padding: "3px 10px", borderRadius: 999, background: BAD, color: "#fff", fontSize: 12, fontWeight: 800 }}>● {clock(Math.min(120, (t / 5500) * 120))}</span>}
            </div>
            <div style={{ flex: 1, display: "grid", gap: 10, alignContent: "start", opacity: inn(t, 5500, 500) }}>
              {[
                ["Titular en", m.head, take2 ? "ok" : "bad"],
                ["Muletillas", String(m.fill), take2 ? "ok" : "warn"],
                ["Ritmo (palabras/min)", String(m.ppm), take2 ? "ok" : "warn"],
              ].map(([k, v, tone]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", borderRadius: 10, border: `1px solid ${LINE}`, boxShadow: k === "Titular en" && t >= 10500 && t < 16000 ? "0 0 0 3px #ffb547" : undefined }}>
                  <span>{k}</span>
                  <Tag tone={tone as "ok"} style={{ fontSize: 15 }}>
                    {v}
                  </Tag>
                </div>
              ))}
            </div>
          </div>
          <b style={{ display: "block", marginTop: 16, opacity: inn(t, 5800, 400) }}>Transcripción</b>
          <div style={{ marginTop: 6, display: "grid", gap: 6, fontSize: 13.5, lineHeight: 1.45, opacity: inn(t, 6000, 400) }}>
            {transcript.map(([ts, txt, hl]) => (
              <div key={ts as string} style={{ display: "flex", gap: 10 }}>
                <small style={{ color: MUTED, width: 34 }}>{ts as string}</small>
                <span style={{ background: hl ? "#fff1c2" : undefined, borderRadius: 3 }}>{txt as string}</span>
              </div>
            ))}
          </div>
          <small style={{ display: "block", marginTop: 12, color: MUTED }}>Valores del caso de ejemplo (inventado).</small>
        </div>
      </AppWindow>
      <AppWindow x={820} y={30} w={420} h={600} url="claude.ai · Prueba y vídeo" style={rise(inn(t, 15600, 600), 30)}>
        <ClaudeShell input={<span style={{ color: "#a19d90" }}>Responde a Claude…</span>}>
          {t >= 16300 && <UserMsg style={rise(inn(t, 16300, 400), 8)}>Prompt 3 · transcripción de la toma 1 (118 s).</UserMsg>}
          {t >= 17300 && (
            <div style={{ fontSize: 12.5, lineHeight: 1.5, ...rise(inn(t, 17300, 400), 8) }}>
              Estructura 3/5 · Prueba con dato 4/5 · Tiempo 3/5.
              <br />9 muletillas («bueno», «pues», «a ver»). El titular llega en el segundo 34.
              <div style={{ marginTop: 8, padding: "8px 10px", borderRadius: 8, background: "#fff", border: `2px solid ${CLAUDE}` }}>
                <b>Una mejora:</b> empieza por la frase «pasamos de tres pasos a uno».
              </div>
            </div>
          )}
        </ClaudeShell>
      </AppWindow>
      <Turn t={t} at={21600} min={6} />
    </div>
  );
}

// ── 19 · Pensar y repetir ─────────────────────────────────
function Repeticiones({ t }: SceneProps) {
  const think = prog(t, 600, 4800);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Tiempo para pensar, repeticiones y <em>el corte</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 150, width: 360, height: 400, padding: 20, ...rise(inn(t, 0, 500), 16) }}>
        <b style={{ fontSize: 16 }}>30 s para pensar = 3 palabras</b>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
          <Ring p={1 - think} color="#e08a00" label={clock(30 * (1 - think))} sub="para pensar" size={130} />
        </div>
        {VIDEO_QUESTIONS[0].card.map((w, i) => (
          <div key={w} style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 10, opacity: think > (i + 1) * 0.28 ? 1 : 0.15 }}>
            <span style={{ width: 70, padding: "2px 0", borderRadius: 999, background: PART_C[i], color: "#fff", fontSize: 11.5, fontWeight: 800, textAlign: "center" }}>{ANSWER_PARTS[i].k}</span>
            <b style={{ fontSize: 15 }}>{w}</b>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 460, top: 150, width: 360, height: 400, padding: 20, ...rise(inn(t, 5000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>¿Repito? Decídelo antes</b>
        <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
          {[
            ["Me quedé en blanco", true, 9500],
            ["Me cortó el tiempo", true, 10700],
            ["Un tropiezo con una palabra", false, 11900],
            ["«Podría decirlo mejor»", false, 13100],
          ].map(([k, yes, at]) => (
            <div key={k as string} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", borderRadius: 10, border: `1px solid ${LINE}`, ...rise(inn(t, at as number, 400), 8) }}>
              <span style={{ fontSize: 14 }}>{k as string}</span>
              <Tag tone={yes ? "ok" : "bad"}>{yes ? "Repito" : "Sigo"}</Tag>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED, lineHeight: 1.4 }}>Si solo hay una repetición, guárdala para la pregunta que más te importa.</small>
      </div>
      <div style={{ ...panel, left: 860, top: 150, width: 360, height: 400, padding: 20, ...rise(inn(t, 15000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Termina antes del corte</b>
        {[
          ["Termina en 1:52", 112, OK, "✓ Frase cerrada"],
          ["Sigue hasta 2:00", 120, BAD, "✕ Cortado: «y lo que haría en…»"],
        ].map(([k, s, c, note], i) => (
          <div key={k as string} style={{ marginTop: 18, ...rise(inn(t, 15500 + i * 1200, 400), 8) }}>
            <small style={{ color: MUTED }}>{k as string}</small>
            <div style={{ position: "relative", height: 20, borderRadius: 6, background: "#eeedf5", marginTop: 4 }}>
              <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${((s as number) / 120) * 100 * inn(t, 15700 + i * 1200, 1000)}%`, borderRadius: 6, background: c as string }} />
            </div>
            <small style={{ color: c as string, fontWeight: 700 }}>{note as string}</small>
          </div>
        ))}
        <p style={{ margin: "22px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950", ...rise(inn(t, 18000, 400), 6) }}>La pestaña Respuestas resta un margen de 8 s y te dice en qué segundo terminar y cuántas palabras caben a tu ritmo.</p>
      </div>
    </div>
  );
}

// ── 20 · La rúbrica ───────────────────────────────────────
function Rubrica({ t }: SceneProps) {
  const A: [string, number, number, number][] = [
    ["Resuelve lo que pide el enunciado", 30, 3, 5],
    ["README: TL;DR, ejecutar, tiempo", 20, 2, 5],
    ["Supuestos y decisiones explícitos", 15, 3, 4],
    ["Calidad técnica", 20, 4, 4],
    ["Walkthrough ≤ 5 min", 15, 3, 4],
  ];
  const B: [string, number, number, number][] = [
    ["Estructura en 3 partes", 30, 3, 5],
    ["Prueba con un dato real", 25, 4, 4],
    ["Tiempo: termina antes", 15, 3, 5],
    ["Mirada a la lente", 15, 3, 4],
    ["Sonido y luz", 15, 4, 4],
  ];
  const note = (rows: [string, number, number, number][], k: 2 | 3) => rows.reduce((a, r) => a + r[1] * r[k], 0) / 5;
  const show2 = t >= 15500;
  const block = (title: string, rows: [string, number, number, number][], at: number, on: boolean, v1: string, v2: string) => (
    <div style={{ padding: "8px 12px", opacity: inn(t, at, 400), background: on ? "#fffaf0" : undefined }}>
      <b style={{ color: "#5b4bf5" }}>{title}</b>
      <Grid
        t={t}
        at={at + 200}
        every={180}
        rowH={30}
        font={12.5}
        cols={[
          { h: "Criterio", w: 300 },
          { h: "Peso", w: 60, align: "right" },
          { h: v1, w: 80, align: "center" },
          { h: v2, w: 80, align: "center" },
        ]}
        rows={rows.map((r) => [r[0], r[1], <b key="a" style={{ background: INPUT_BG, padding: "0 8px" }}>{r[2]}</b>, <b key="b" style={{ background: INPUT_BG, padding: "0 8px", opacity: show2 ? 1 : 0.15 }}>{r[3]}</b>])}
      />
      <div style={{ display: "grid", gridTemplateColumns: "360px 80px 80px", height: 32, alignItems: "center", fontWeight: 800 }}>
        <span style={{ padding: "0 10px" }}>Nota</span>
        <span style={{ textAlign: "center", color: BAD }}>{count(t, at + 1400, at + 2400, 0, note(rows, 2))} %</span>
        <span style={{ textAlign: "center", color: OK, opacity: show2 ? 1 : 0 }}>{count(t, 15600, 17200, note(rows, 2), note(rows, 3))} %</span>
      </div>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={760} h={600} url="planificador-take-home.xlsx · Rúbrica" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Rúbrica" cell={t < 15500 ? "D13" : "E25"} formula={t < 15500 ? "=SUMPRODUCT($C$7:$C$11,D7:D11)/(5*SUM($C$7:$C$11))" : "=SUMPRODUCT($C$19:$C$23,E19:E23)/(5*SUM($C$19:$C$23))"}>
          {block("A · El take-home", A, 4500, t >= 4500 && t < 10500, "Borrador", "Final")}
          {block("B · Las respuestas en vídeo", B, 10500, t >= 10500 && t < 15500, "Toma 1", "Toma 2")}
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 830, top: 80, width: 400, padding: 20, ...rise(inn(t, 1000, 500), 12) }}>
        <b style={{ fontSize: 16 }}>Cómo se calcula</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Cada criterio de 1 a 5 por su peso, dividido entre el máximo posible. Los pesos suman 100.</p>
        <code style={{ display: "block", marginTop: 10, padding: "8px 10px", borderRadius: 8, background: CALC_BG, fontSize: 12 }}>SUMAPRODUCTO(pesos; notas) / (5 × 100)</code>
      </div>
      <div style={{ ...panel, left: 830, top: 300, width: 400, padding: 20, ...pop(inn(t, 15500, 500)) }}>
        <b style={{ fontSize: 16 }}>Dani · respuestas en vídeo</b>
        <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginTop: 8 }}>
          <b style={{ fontSize: 38, color: BAD }}>68 %</b>
          <span style={{ fontSize: 24 }}>→</span>
          <b style={{ fontSize: 38, color: OK }}>{count(t, 15600, 17200, 68, 89)} %</b>
        </div>
        <small style={{ color: MUTED }}>Toma 1 → toma 2 (caso de ejemplo)</small>
      </div>
      <Rule t={t} at={20500} until={24500} label="La regla" style={{ left: 830, top: 500, width: 400 }}>
        Por debajo del 80 %, la hoja te dice qué mejora pesa más. Una sola, y repites.
      </Rule>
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
          4 errores que <em>descartan</em> candidaturas
        </>
      }
      cards={[
        { at: 3500, title: "Entregar de más", fix: "4 h + «con más tiempo»", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>12 horas, un panel, un modelo y 30 páginas para una prueba de 4 h</span>, good: <span style={{ fontSize: 13.5 }}>«Tiempo invertido: 3 h 50 min (recomendado: 4 h)» y 2 mejoras para después</span> },
        { at: 8500, title: "Callar las dudas", fix: "Preguntas con supuesto", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Interpreta «retención» a su manera y no lo dice</span>, good: <span style={{ fontSize: 13.5 }}>«¿Es activo a los 60 días? (Supongo que sí.)» · minuto 24</span> },
        { at: 13500, title: "README sin resultado", fix: "TL;DR con número", bad: <span style={{ color: MUTED, fontSize: 13.5, fontFamily: "ui-monospace, Menlo, monospace" }}># Análisis{"\n"}Este repo contiene un notebook.</span>, good: <span style={{ fontSize: 13.5 }}>TL;DR: el hallazgo, las 3 acciones y <code>make report</code></span> },
        { at: 19000, title: "Leer mirando la pantalla", fix: "Tarjeta y lente", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Guion completo en pantalla, ojos que se mueven de lado a lado</span>, good: <span style={{ fontSize: 13.5 }}>3 palabras bajo la cámara y la mirada en la lente</span> },
      ]}
    />
  );
}

// ── 22 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks: { at: number; x: number; y: number; title: string; body: ReactNode; k: GlyphKind }[] = [
    { at: 0, x: 60, y: 110, title: "Plan y email", body: <span>240 min · colchón 25 min · entrega cerrada 12:35 · <Tag tone="ok">Email enviado 09:24</Tag></span>, k: "sheets" },
    { at: 5000, x: 660, y: 110, title: "README", body: <span>TL;DR con número · <code>make report</code> · decisiones · «Con más tiempo haría» · enlace del Loom</span>, k: "github" },
    { at: 10000, x: 60, y: 350, title: "Walkthrough en Loom", body: <span><b style={{ fontSize: 34 }}>4:40</b> / 5:00 · 5 partes · resultado en el segundo 20</span>, k: "loom" },
    { at: 14000, x: 660, y: 350, title: "Respuestas en vídeo", body: <span>3 tarjetas · 2 tomas · rúbrica <Tag tone="ok">89 %</Tag> · titular en el segundo 6</span>, k: "yoodli" },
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
      <Turn t={t} at={19500} min={3} />
    </div>
  );
}

// ── 23 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Take-home en 4 h con README y Loom, y respuestas en vídeo ensayadas"],
        ["El kit", "Planificador, playbook, plantillas, prompts, tarjeta y checklist"],
        ["Checklist", "Time-box, email, supuestos, README, Loom, plató, 3 partes y rúbrica"],
      ]}
      next="Entrevista en inglés sin bloquearte"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  enunciado: Enunciado,
  timebox: Timebox,
  email: Email,
  supuestos: Supuestos,
  recorte: Recorte,
  readme: Readme,
  "loom-guion": LoomGuion,
  "loom-graba": LoomGraba,
  plataformas: Plataformas,
  setup: Setup,
  "tres-partes": TresPartes,
  tarjeta: Tarjeta,
  ensayo: Ensayo,
  repeticiones: Repeticiones,
  rubrica: Rubrica,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};

// ── Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo ──
type GlyphKind = "loom" | "screenity" | "tella" | "notion" | "docs" | "github" | "claude" | "chatgpt" | "gemini" | "yoodli" | "oneway" | "sparkhire" | "sheets";

function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "loom":
      return tile(
        "#625df5",
        <>
          {[0, 45, 90, 135].map((a) => (
            <ellipse key={a} cx="20" cy="20" rx="4" ry="12" fill="#fff" opacity=".9" transform={`rotate(${a} 20 20)`} />
          ))}
          <circle cx="20" cy="20" r="4.5" fill="#625df5" />
        </>,
      );
    case "screenity":
      return tile(
        "#eef2ff",
        <>
          <rect x="8" y="11" width="24" height="16" rx="3" fill="none" stroke="#3b5bdb" strokeWidth="2.6" />
          <circle cx="20" cy="19" r="4" fill="#e4462f" />
          <path d="M15 31h10" stroke="#3b5bdb" strokeWidth="2.6" strokeLinecap="round" />
        </>,
      );
    case "tella":
      return tile(
        "#111",
        <>
          <rect x="8" y="10" width="17" height="20" rx="3" fill="#fff" />
          <rect x="22" y="16" width="11" height="14" rx="3" fill="#ffb547" />
        </>,
      );
    case "notion":
      return tile(
        "#fff",
        <>
          <rect x="8" y="7" width="24" height="26" rx="3" fill="#fff" stroke={NOTION} strokeWidth="2.4" />
          <path d="M14 27V13l12 14V13" stroke={NOTION} strokeWidth="2.6" fill="none" strokeLinejoin="round" />
        </>,
      );
    case "docs":
      return tile(
        "#e8f0fe",
        <>
          <path d="M11 6h13l7 7v21H11z" fill="#4285f4" />
          <path d="M24 6v7h7" fill="#a1c2fa" />
          <path d="M15 19h12M15 23h12M15 27h8" stroke="#fff" strokeWidth="1.8" />
        </>,
      );
    case "github":
      return tile(
        GH,
        <>
          <circle cx="20" cy="19" r="9" fill="#fff" />
          <path d="M16 30v-5M24 30v-5" stroke="#fff" strokeWidth="3" />
          <circle cx="16.5" cy="18" r="1.6" fill={GH} />
          <circle cx="23.5" cy="18" r="1.6" fill={GH} />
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
    case "yoodli":
      return tile(
        "#e8efff",
        <>
          <rect x="16" y="7" width="8" height="15" rx="4" fill={YOODLI} />
          <path d="M11 19a9 9 0 0 0 18 0M20 28v5" stroke={YOODLI} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </>,
      );
    case "oneway":
      return tile(
        "#e3f4f6",
        <>
          <rect x="7" y="12" width="19" height="16" rx="3" fill={ONEWAY} />
          <path d="M26 17l7-4v14l-7-4z" fill={ONEWAY} />
          <circle cx="12" cy="17" r="2" fill="#ff6a5a" />
        </>,
      );
    case "sparkhire":
      return tile(
        "#fff4e5",
        <>
          <path d="M22 6l-9 16h7l-2 12 9-16h-7z" fill="#f08c00" />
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
  }
}

// ══════════════════════════════════════════════════════════
//  Piezas comunes de la escena
//
//  Las mismas en todos los challenges de Remote Professional: portada, herramientas,
//  cuentas, «Tu turno», errores y cierre. Viven aquí (y no en kit.tsx) para
//  que cada vídeo se pueda tocar sin mover los demás.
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

/** La portada: el anillo de 45 minutos y el título palabra a palabra. */
function TitleIntro({ t, d, title }: { t: number; d: number; title: string }) {
  const ring = ease.inOut(prog(t, 600, d - 1600));
  const C = 2 * Math.PI * 120;
  const words = title.split(" ");
  const out = 1 - prog(t, d - 700, d);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle
          cx="150"
          cy="150"
          r="120"
          stroke="url(#gr-ring)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - ring)}
          transform="rotate(-90 150 150)"
        />
        <defs>
          <linearGradient id="gr-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#ff8a6a" />
            <stop offset="1" stopColor="#e4462f" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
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
    <div className="axr-vs__rule" style={{ ...rise(inn(t, at)), opacity: o, height: "auto", bottom: "auto", ...style }}>
      <b>{label}</b> {children}
    </div>
  );
}

type ErrCard = { at: number; title: string; fix: string; bad: ReactNode; good: ReactNode };

/** Los tres errores: cada tarjeta empieza mal y se corrige sola. */
function ErrorsRow({ t, heading, cards, turn }: { t: number; heading: ReactNode; cards: ErrCard[]; turn?: { at: number; min: number } }) {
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
      {turn && <Turn t={t} at={turn.at} min={turn.min} />}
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

type GridCol = { h: ReactNode; w: number; align?: "left" | "right" | "center" };

/** Una tabla (hoja, CRM, lista de prospectos) cuyas filas entran una a una. */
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

/** Un número que cuenta de `from` a `to` entre `a` y `b`. */
function count(t: number, a: number, b: number, from: number, to: number): number {
  return Math.round(from + (to - from) * ease.out(prog(t, a, b)));
}
