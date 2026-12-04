"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import {
  COMPETENCIES,
  FAROLA,
  FAROLA_DRAFT_WORDS,
  GMAIL_SEARCH,
  NORVIA,
  PROJECT_INSTRUCTIONS,
  QUESTIONS,
  STORIES,
  WPM,
  mmss,
  storySeconds,
  storyWords,
  words,
  type CompKey,
  type Story,
} from "@/lib/challenges/videos/historias-star";

// ══════════════════════════════════════════════════════════
//  Challenge 33 · Tu banco de 12 historias STAR
//  Versión PRO · 23 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/historias-star.ts: los instantes de aquí van atados
//  a esos subtítulos.
//
//  Caso INVENTADO: Noa Prats, CSM en «Tándem Software», y sus 12 historias
//  (las mismas que la hoja del kit: build.py las lee del guion). Duraciones,
//  porcentajes y la matriz se calculan aquí con los mismos datos.
// ══════════════════════════════════════════════════════════

const CL = "#d97757";
const CL_BG = "#faf9f5";
const NO_INK = "#37352f";
const XL = "#107c41";
const YO = "#5b3df5";
const GM = "#ea4335";
const SL = "#4a154b";
const INPUT_BG = "#fff4dc";
const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#ebe9f4";
const OK = "#0f9d8a";
const BAD = "#e4462f";

const NOA = { ini: "NP", col: "#5b4bf5" };

const C2 = "#1f4e79";
const C1 = "#9cc2e5";

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

const compEs = (k: string) => COMPETENCIES.find((c) => c.k === k)?.es ?? k;

/** Estado de cobertura de una competencia con las historias dadas (igual que la hoja). */
function coverage(list: Story[], k: CompKey): { main: number; total: number; state: "Cubierta" | "Débil" | "HUECO" } {
  const main = list.filter((s) => s.c[k] === 2).length;
  const total = list.filter((s) => (s.c[k] ?? 0) > 0).length;
  return { main, total, state: total === 0 ? "HUECO" : main === 0 || total < 2 ? "Débil" : "Cubierta" };
}
const stateTone = (s: string) => (s === "Cubierta" ? "ok" : s === "Débil" ? "warn" : "bad");

// ── Claude ────────────────────────────────────────────────
function ClaudeShell({ children, project, crumb }: { children: ReactNode; project?: boolean; crumb?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: CL_BG, color: "#1f1e1d", fontSize: 14 }}>
      <aside style={{ width: 220, background: "#f3f1ea", padding: 14, display: "grid", alignContent: "start", gap: 8, fontSize: 13, borderRight: "1px solid #e6e1d6" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 15 }}>
          <Glyph k="claude" size={22} /> Claude
        </span>
        <span style={{ padding: "7px 10px", borderRadius: 8, background: "#fff", border: "1px solid #e6e1d6", fontWeight: 600 }}>＋ Nuevo chat</span>
        <span style={{ padding: "6px 10px", color: "#555" }}>Chats</span>
        <span style={{ padding: "6px 10px", borderRadius: 8, background: project ? "#e9e4d8" : undefined, fontWeight: 600 }}>Proyectos</span>
        {project && (
          <span style={{ padding: "6px 10px 6px 20px", color: CL, fontWeight: 700 }}>▣ Banco STAR</span>
        )}
        <small style={{ color: "#8a857a", marginTop: 8 }}>Recientes</small>
        {[78, 62, 70, 55].map((w, i) => (
          <i key={i} style={{ display: "block", height: 9, width: `${w}%`, borderRadius: 5, background: "#e6e1d6", margin: "4px 10px" }} />
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", minWidth: 0 }}>
        {crumb && <div style={{ padding: "12px 24px", fontSize: 13, color: "#6b665c" }}>{crumb}</div>}
        {children}
      </div>
    </div>
  );
}

// ── Hoja de cálculo ──────────────────────────────────────
function SheetShell({ active, cell, formula, children }: { active: string; cell: string; formula: ReactNode; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={22} />
        <b>banco-historias-star.xlsx</b>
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
const TABS = ["Instrucciones", "Supuestos", "Inventario", "Historias", "Matriz", "Preguntas", "Cuantificar"];

// ── Matriz (la pestaña Matriz, dibujada) ──────────────────
function MatrixGrid({ t, rows, fillAt, every = 90, statusAt, focus, extraRow }: { t: number; rows: { s: Story; at: number }[]; fillAt: (i: number) => number; every?: number; statusAt: number; focus?: CompKey[]; extraRow?: number }) {
  // La cobertura cuenta solo las filas que ya tienen sus números puestos.
  const list = rows.filter((r, i) => t >= r.at && t >= fillAt(i) + 300).map((r) => r.s);
  const cw = 74;
  const lw = 200;
  return (
    <div style={{ fontSize: 12, color: INK }}>
      <div style={{ display: "grid", gridTemplateColumns: `${lw}px repeat(12, ${cw}px) 60px`, height: 58, background: "#f7f6fb", borderBottom: `1px solid ${LINE}` }}>
        <span style={{ padding: "0 10px", display: "flex", alignItems: "flex-end", paddingBottom: 6, fontWeight: 800, color: MUTED }}>Historia</span>
        {COMPETENCIES.map((c) => (
          <span key={c.k} style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "0 2px 6px", textAlign: "center", fontWeight: 700, fontSize: 10.5, lineHeight: 1.15, color: focus?.includes(c.k) ? "#b3261e" : MUTED, background: focus?.includes(c.k) ? "#fff4f2" : undefined }}>
            {c.es.replace("Responsabilidad", "Responsa\u00ADbilidad").replace("Ambigüedad", "Ambigüe\u00ADdad")}
          </span>
        ))}
        <span style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 6, fontWeight: 700, fontSize: 10.5, color: MUTED, textAlign: "center" }}>Sirve para</span>
      </div>
      {rows.map((r, i) => {
        const p = inn(t, r.at, 400);
        if (p <= 0) return null;
        const n = Object.keys(r.s.c).length;
        return (
          <div key={r.s.id} style={{ display: "grid", gridTemplateColumns: `${lw}px repeat(12, ${cw}px) 60px`, height: 26, borderBottom: `1px solid ${LINE}`, ...rise(p, 8), background: extraRow !== undefined && i >= extraRow ? "#f1fbf8" : "#fff" }}>
            <span style={{ padding: "0 10px", display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              <b style={{ color: MUTED, fontSize: 11 }}>{r.s.id}</b> {r.s.t}
            </span>
            {COMPETENCIES.map((c, j) => {
              const v = r.s.c[c.k];
              const shown = v && t >= fillAt(i) + j * 25;
              return (
                <span key={c.k} style={{ display: "grid", placeItems: "center", borderLeft: `1px solid ${LINE}`, background: focus?.includes(c.k) ? "#fffaf9" : INPUT_BG + "66" }}>
                  {shown ? (
                    <span style={{ width: 40, height: 22, borderRadius: 6, display: "grid", placeItems: "center", background: v === 2 ? C2 : C1, color: v === 2 ? "#fff" : C2, fontWeight: 800, ...pop(inn(t, fillAt(i) + j * 25, 260)) }}>{v}</span>
                  ) : null}
                </span>
              );
            })}
            <span style={{ display: "grid", placeItems: "center", borderLeft: `1px solid ${LINE}`, fontWeight: 800, color: n >= 4 ? OK : INK, opacity: t >= fillAt(i) + 300 ? 1 : 0 }}>{n}</span>
          </div>
        );
      })}
      {(["Principales", "Total", "Estado"] as const).map((lab, li) => {
        const p = inn(t, statusAt + li * 300, 400);
        if (p <= 0) return null;
        return (
          <div key={lab} style={{ display: "grid", gridTemplateColumns: `${lw}px repeat(12, ${cw}px) 60px`, height: li === 2 ? 30 : 24, background: li === 2 ? "#faf9fd" : "#fff", borderBottom: `1px solid ${LINE}`, borderTop: li === 0 ? `2px solid ${INK}` : undefined, opacity: p }}>
            <span style={{ padding: "0 10px", display: "flex", alignItems: "center", fontWeight: 800, color: li === 2 ? INK : MUTED }}>{lab}</span>
            {COMPETENCIES.map((c) => {
              const cv = coverage(list, c.k);
              return (
                <span key={c.k} style={{ display: "grid", placeItems: "center", borderLeft: `1px solid ${LINE}`, fontWeight: 700 }}>
                  {li === 0 ? cv.main : li === 1 ? cv.total : <Tag tone={stateTone(cv.state)} style={{ fontSize: 10, padding: "2px 5px" }}>{cv.state}</Tag>}
                </span>
              );
            })}
            <span style={{ borderLeft: `1px solid ${LINE}` }} />
          </div>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Tu banco de 12 historias STAR para cualquier pregunta" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 260, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  const head = (k: GlyphKind, title: string, right: ReactNode, bg: string) => (
    <div style={{ padding: "10px 16px", background: bg, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
      <Glyph k={k} size={20} />
      <b>{title}</b>
      <span style={{ marginLeft: "auto", fontSize: 13 }}>{right}</span>
    </div>
  );
  const secs = storySeconds(NORVIA);
  const tick = Math.min(secs, Math.round(prog(t, 16800, 21000) * secs));
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 36, 0, t < 5500)}>
        {head("sheets", "Historias · 12 STAR-L", <>{count(t, 300, 3500, 0, 12)} / 12 listas</>, XL)}
        {STORIES.slice(0, 5).map((s, i) => (
          <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", borderBottom: `1px solid ${LINE}`, fontSize: 13, ...rise(inn(t, 500 + i * 300, 400), 8) }}>
            <b style={{ color: MUTED, width: 32 }}>{s.id}</b>
            <span style={{ flex: 1, minWidth: 0 }}>
              <b>{s.t}</b>
              <br />
              <small style={{ color: "#0b7a6b" }}>{s.m}</small>
            </span>
            <code style={{ fontSize: 12 }}>{mmss(storySeconds(s))}</code>
            <Tag tone="ok">Lista</Tag>
          </div>
        ))}
      </div>
      <div style={box(660, 36, 5300, t >= 5500 && t < 11000)}>
        {head("sheets", "Matriz de cobertura", <>{count(t, 6500, 9500, 0, 12)} / 12 cubiertas</>, C2)}
        <div style={{ padding: "14px 16px", display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 4 }}>
          {STORIES.map((s, i) =>
            COMPETENCIES.map((c, j) => {
              const v = s.c[c.k];
              return <span key={`${i}${j}`} style={{ height: 11, borderRadius: 3, background: v === 2 ? C2 : v === 1 ? C1 : "#f0eef7", opacity: inn(t, 5800 + (i * 12 + j) * 18, 200) }} />;
            }),
          )}
          {COMPETENCIES.map((c, j) => (
            <span key={c.k} style={{ height: 16, marginTop: 4, borderRadius: 4, background: OK, opacity: inn(t, 8800 + j * 80, 250) }} />
          ))}
        </div>
      </div>
      <div style={box(60, 330, 10800, t >= 11000 && t < 16500)}>
        {head("sheets", "Preguntas · 30 asignadas", "principal · reserva", "#3d3950")}
        {[QUESTIONS[6], QUESTIONS[13], QUESTIONS[9], QUESTIONS[19]].map((q, i) => {
          const main = STORIES.find((s) => s.c[q.c] === 2);
          return (
            <div key={q.es} style={{ padding: "8px 14px", borderBottom: `1px solid ${LINE}`, fontSize: 12.5, ...rise(inn(t, 11300 + i * 350, 400), 8) }}>
              <b>{q.es}</b>
              <div style={{ color: MUTED, marginTop: 2 }}>
                → {main?.id} {main?.t}
              </div>
            </div>
          );
        })}
      </div>
      <div style={box(660, 330, 16300, t >= 16500)}>
        {head("yoodli", "Ensayo en voz alta", "objetivo ≤ 2:00", YO)}
        <div style={{ display: "flex", alignItems: "center", gap: 26, padding: "18px 26px" }}>
          <svg width="150" height="150" viewBox="0 0 150 150" aria-hidden>
            <circle cx="75" cy="75" r="62" stroke="#eceaf6" strokeWidth="12" fill="none" />
            <circle cx="75" cy="75" r="62" stroke={YO} strokeWidth="12" fill="none" strokeLinecap="round" strokeDasharray={2 * Math.PI * 62} strokeDashoffset={2 * Math.PI * 62 * (1 - tick / 120)} transform="rotate(-90 75 75)" />
            <text x="75" y="84" textAnchor="middle" fontSize="30" fontWeight="800" fill={INK}>
              {mmss(tick)}
            </text>
          </svg>
          <div style={{ flex: 1 }}>
            <b style={{ fontSize: 15 }}>{NORVIA.t}</b>
            <div style={{ display: "flex", gap: 3, alignItems: "center", height: 50, marginTop: 10 }}>
              {Array.from({ length: 34 }, (_, i) => (
                <i key={i} style={{ width: 5, borderRadius: 3, background: YO, opacity: 0.7, height: 8 + Math.abs(Math.sin(i * 1.7 + t / 160)) * 38 * (t > 16800 && t < 21200 ? 1 : 0.2) }} />
              ))}
            </div>
            <small style={{ color: MUTED }}>{storyWords(NORVIA)} palabras · {WPM} por minuto</small>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 03 · Por qué historias ────────────────────────────────
function PorQue({ t }: SceneProps) {
  const rows = ["Responsabilidad", "Cliente difícil", "Trabajo remoto y asíncrono", "Decisiones con datos"];
  const bad = t >= 16500 && t < 19500;
  const good = t >= 19500;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 70, width: 520, padding: 24, ...rise(inn(t, 0, 500), 20) }}>
        <small style={{ color: MUTED, fontWeight: 800, letterSpacing: ".08em" }}>LA PREGUNTA</small>
        <p style={{ margin: "8px 0 0", fontSize: 26, fontWeight: 800, lineHeight: 1.25, letterSpacing: "-0.01em" }}>«Cuéntame una vez que un cliente importante estuvo a punto de irse.»</p>
        <p style={{ margin: "10px 0 0", fontSize: 16, color: MUTED, fontStyle: "italic" }}>Tell me about a time a key customer was about to churn.</p>
      </div>
      <div style={{ ...panel, left: 60, top: 330, width: 520, padding: 22, ...rise(inn(t, 11000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Lo único que se puede puntuar</b>
        <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
          {["Qué pasó", "Qué hiciste tú", "Qué salió"].map((x, i) => (
            <span key={x} style={{ flex: 1, padding: "14px 10px", borderRadius: 12, background: i === 1 ? "#ecebff" : "#f6f5fb", textAlign: "center", fontWeight: 800, fontSize: 15, color: i === 1 ? "#4a3bd6" : INK, ...pop(inn(t, 11600 + i * 500, 400)) }}>
              {x}
            </span>
          ))}
        </div>
        <div style={{ marginTop: 16, display: "grid", gap: 8, fontSize: 14 }}>
          <div style={{ padding: "10px 14px", borderRadius: 12, background: bad ? "#fdecea" : "#f6f5fb", opacity: inn(t, 16500, 400), textDecoration: good ? "line-through" : undefined, color: good ? MUTED : INK }}>
            «Soy una persona muy orientada al cliente.» {t >= 17500 && <Tag tone="bad">Sin evidencia</Tag>}
          </div>
          <div style={{ padding: "10px 14px", borderRadius: 12, background: "#e7f6f3", opacity: inn(t, 19500, 400) }}>
            «En 2024, Norvía avisó de que no renovaría… hablé con seis personas usuarias…» <Tag tone="ok">Evidencia</Tag>
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 640, top: 70, width: 580, padding: 0, overflow: "hidden", ...rise(inn(t, 5500, 600), 24), ...ring(t >= 5500 && t < 11000) }}>
        <div style={{ padding: "14px 20px", background: "#24292f", color: "#fff", display: "flex", justifyContent: "space-between" }}>
          <b>Ficha de entrevista · Senior CSM (remoto)</b>
          <small style={{ opacity: 0.7 }}>Kestrel Cloud · ejemplo</small>
        </div>
        <div style={{ padding: "10px 20px" }}>
          {rows.map((r, i) => {
            const score = r === "Cliente difícil" ? (good ? 4 : bad ? 1 : 0) : 0;
            return (
              <div key={r} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 0", borderBottom: `1px solid ${LINE}`, ...rise(inn(t, 6200 + i * 300, 400), 8) }}>
                <span style={{ flex: 1, fontWeight: 700, fontSize: 15 }}>{r}</span>
                {[1, 2, 3, 4].map((n) => (
                  <span key={n} style={{ width: 34, height: 34, borderRadius: 8, display: "grid", placeItems: "center", fontWeight: 800, border: `2px solid ${score === n ? (n >= 3 ? OK : BAD) : LINE}`, background: score === n ? (n >= 3 ? OK : BAD) : "#fff", color: score === n ? "#fff" : MUTED }}>
                    {n}
                  </span>
                ))}
              </div>
            );
          })}
          <div style={{ padding: "14px 0 6px" }}>
            <small style={{ color: MUTED, fontWeight: 700 }}>Notas de evidencia</small>
            <div style={{ marginTop: 6, minHeight: 64, padding: 10, borderRadius: 10, background: "#f6f5fb", fontSize: 13.5, lineHeight: 1.45 }}>
              {bad && <span style={{ color: BAD }}>Afirmación general. No describe ninguna situación.</span>}
              {good && <span>{typed("Entrevistó a 6 usuarios, plan de 30 días, renovación +12 %. Lo hizo la persona candidata.", t, 20000, 40)}</span>}
            </div>
          </div>
        </div>
      </div>
      <Rule t={t} at={5500} until={11000} style={{ left: 640, top: 560, width: 580 }}>
        Muchas empresas remotas usan entrevistas estructuradas: mismas preguntas y la misma escala para cada candidatura.
      </Rule>
    </div>
  );
}

// ── 04 · Herramientas ─────────────────────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const JOBS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Redactar y pulir",
    at: 4000,
    pickAt: 8000,
    opts: [
      { k: "claude", name: "Claude", plan: "Gratis (5 proyectos) · Pro 17 $/mes anual" },
      { k: "chatgpt", name: "ChatGPT", plan: "Gratis · Plus 20 $/mes" },
      { k: "gemini", name: "Gemini", plan: "Gratis · AI Pro 21,99 €/mes" },
    ],
    reason: "Un Proyecto guarda tus reglas y tu CV; español natural.",
  },
  {
    job: "Guardar y consultar el banco",
    at: 14500,
    pickAt: 16500,
    opts: [
      { k: "notion", name: "Notion", plan: "Gratis · Plus gratis con correo universitario" },
      { k: "docs", name: "Google Docs", plan: "Gratis" },
      { k: "sheets", name: "Google Sheets", plan: "Gratis" },
    ],
    reason: "Base de datos con etiquetas: filtras por competencia en un clic.",
  },
  {
    job: "Ensayar en voz alta",
    at: 20000,
    pickAt: 22000,
    opts: [
      { k: "yoodli", name: "Yoodli", plan: "5 sesiones gratis · Pro 8 $/mes anual" },
      { k: "warmup", name: "Interview Warmup", plan: "Gratis · en inglés" },
      { k: "biginterview", name: "Big Interview", plan: "Desde 39 $/mes" },
    ],
    reason: "Mide duración, ritmo y muletillas en entrevistas simuladas.",
  },
];

function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 trabajos · 3 candidatas · <em>elegimos la mejor</em>
      </h2>
      {JOBS.map((j, ji) => (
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
    </div>
  );
}

// ── 05 · Enlaces y cuentas ────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number; deal?: boolean }[] = [
    { k: "claude", name: "Claude", url: "claude.ai/login", plan: "Gratis · hasta 5 proyectos", at: 3500 },
    { k: "notion", name: "Notion", url: "notion.com/signup", plan: "Gratis", at: 7500, deal: true },
    { k: "yoodli", name: "Yoodli", url: "app.yoodli.ai", plan: "5 sesiones gratis", at: 13500 },
    { k: "gmail", name: "Gmail o Slack", url: "mail.google.com · tu espacio de Slack", plan: "Para minar historias", at: 16200 },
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
                  <code style={{ fontSize: 13, color: "#4a3bd6" }}>{r.url}</code>
                </span>
                {r.deal && <Tag tone="info">Plus gratis estudiando</Tag>}
                <Tag tone="ok">{r.plan}</Tag>
              </div>
            );
          })}
        </div>
        <p style={{ margin: "16px 0 0", fontSize: 14, color: MUTED }}>Todos los enlaces exactos están en la ficha del challenge, en «Herramientas».</p>
      </div>
      <div style={{ ...panel, left: 910, top: 110, width: 310, padding: 20, ...pop(inn(t, 9500, 500)) }}>
        <Glyph k="notion" size={30} />
        <b style={{ display: "block", fontSize: 16, marginTop: 8 }}>Plan Education de Notion</b>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 13.5, lineHeight: 1.4 }}>
          {["Plus gratis, un solo miembro", "Correo de tu universidad como correo principal", "Ajustes › Mejorar plan › plan educativo", "Se verifica cada año"].map((x, i) => (
            <div key={x} style={{ display: "flex", gap: 8, ...rise(inn(t, 10000 + i * 400, 400), 8) }}>
              <b style={{ color: OK }}>✓</b>
              <span>{x}</span>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED }}>Sin correo universitario, el plan Free basta para este challenge.</small>
      </div>
      <Cursor
        t={t}
        path={[
          [2500, [700, 640]],
          [3300, [600, 235]],
          [7300, [600, 320]],
          [13300, [600, 405]],
          [16000, [600, 490]],
          [18500, [700, 600]],
        ]}
        clicks={[3500, 7500, 13500, 16200]}
      />
    </div>
  );
}

// ── 06 · El kit ───────────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "banco-historias-star.xlsx", use: "Duración, diagnóstico, matriz de cobertura y preguntas. 6 pestañas.", at: 3500 },
  { ext: "DOCX", color: "#2b579a", file: "guia-historias-star.docx", use: "La fórmula, los repartos, las repreguntas y una plantilla por historia.", at: 8500 },
  { ext: "MD", color: "#3d3950", file: "prompts-historias-star.md", use: "Instrucciones del proyecto y 7 prompts.", at: 10000 },
  { ext: "CSV", color: "#c2410c", file: "30-preguntas-comportamiento.csv", use: "Las 30 preguntas en español y en inglés, con repregunta.", at: 11500 },
  { ext: "CSV", color: NO_INK, file: "notion-banco-historias.csv", use: "Tus 12 historias, listas para importar en Notion.", at: 14000 },
  { ext: "PNG", color: YO, file: "chuleta-ensayo-12-historias.png", use: "Tres palabras por historia para ensayar sin leer.", at: 16000 },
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

// ── 07 · Inventario de momentos ───────────────────────────
const MAILS = [
  { from: "Marta (Norvía)", sub: "Gracias por el plan de estas semanas", when: "jun. 2024" },
  { from: "Equipo de ventas", sub: "Re: plantilla de traspaso, buen trabajo", when: "oct. 2024" },
  { from: "Dirección de CS", sub: "Gracias por cubrir las renovaciones", when: "mar. 2025" },
  { from: "Cliente Farola Retail", sub: "Gracias por avisar tan rápido", when: "feb. 2024" },
  { from: "People Team", sub: "Evaluación anual: comentarios", when: "dic. 2024" },
];
const SLACKS = [
  { from: "Jordi · Ingeniería", msg: "gracias por coordinar el rollback anoche, Noa", ch: "#incidencias" },
  { from: "Alba · Datos", msg: "gracias, tus consultas ya las usa todo el equipo", ch: "#cs-datos" },
  { from: "Lucas · CS México", msg: "gracias por los vídeos de onboarding", ch: "#latam" },
];
const MOMENTS = ["Norvía: no iba a renovar", "Onboarding en tres husos", "Informe con la fórmula mal", "Bug de sincronización", "Plantilla de traspaso", "Tres renovaciones en una semana", "Panel de salud de clientes", "Mentoría en remoto", "SQL en tres semanas", "Cliente furioso, 60 entregas", "Portugal sin manual", "Migración del viernes"];

function Inventario({ t }: SceneProps) {
  const slack = t >= 11000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={40} w={800} h={600} url={slack ? "app.slack.com · Tándem" : "mail.google.com"} style={rise(inn(t, 0, 600), 30)}>
        {!slack ? (
          <div style={{ position: "absolute", inset: 0, background: "#f6f8fc", color: "#202124", fontSize: 13 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 16px" }}>
              <Glyph k="gmail" size={28} />
              <b style={{ fontSize: 17, color: "#5f6368" }}>Gmail</b>
              <div style={{ flex: 1, padding: "10px 16px", borderRadius: 24, background: t >= 5500 ? "#fff" : "#e9eef6", boxShadow: t >= 5500 ? "0 1px 4px rgba(0,0,0,.15)" : undefined, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12, overflow: "hidden", whiteSpace: "nowrap" }}>
                ⌕ {typed(GMAIL_SEARCH, t, 5800, 40) || <span style={{ color: "#777" }}>Buscar en el correo</span>}
                {t >= 5800 && t < 9500 && <Caret t={t} />}
              </div>
            </div>
            <div style={{ margin: "4px 16px", background: "#fff", borderRadius: 14, overflow: "hidden" }}>
              {MAILS.map((m, i) => (
                <div key={m.sub} style={{ display: "flex", gap: 14, padding: "13px 16px", borderBottom: "1px solid #eee", alignItems: "center", ...rise(inn(t, 9000 + i * 250, 300), 6), background: t > 9800 + i * 300 && t < 11000 ? "#fffbe6" : undefined }}>
                  <span style={{ width: 16, height: 16, border: "2px solid #c4c7c5", borderRadius: 3 }} />
                  <b style={{ width: 190 }}>{m.from}</b>
                  <span style={{ flex: 1 }}>{m.sub}</span>
                  <small style={{ color: "#5f6368" }}>{m.when}</small>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: "#1d1c1d", fontSize: 13 }}>
            <aside style={{ width: 200, background: SL, color: "#e9dbe9", padding: 14, display: "grid", alignContent: "start", gap: 8 }}>
              <b style={{ color: "#fff", fontSize: 15 }}>Tándem</b>
              {["# general", "# cs-datos", "# incidencias", "# latam", "# ventas"].map((c) => (
                <span key={c}>{c}</span>
              ))}
            </aside>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ padding: "12px 16px", borderBottom: "1px solid #ddd", background: "#f8f8f8" }}>
                <div style={{ padding: "8px 12px", borderRadius: 8, border: `2px solid ${SL}`, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12.5 }}>
                  ⌕ {typed('"gracias" to:@noa during:2025', t, 11500, 26)}
                  {t < 13500 && <Caret t={t} />}
                </div>
              </div>
              <div style={{ padding: "8px 16px", color: "#616061" }}>{t >= 13600 ? "3 resultados de mensajes" : ""}</div>
              {SLACKS.map((m, i) => (
                <div key={m.msg} style={{ display: "flex", gap: 10, padding: "12px 16px", borderBottom: "1px solid #eee", ...rise(inn(t, 13800 + i * 300, 300), 6) }}>
                  <span style={{ width: 34, height: 34, borderRadius: 6, background: ["#2eb67d", "#36c5f0", "#ecb22e"][i] }} />
                  <span>
                    <b>{m.from}</b> <small style={{ color: "#616061" }}>{m.ch}</small>
                    <br />
                    {m.msg}
                  </span>
                </div>
              ))}
              <div style={{ margin: "14px 16px", padding: 14, borderRadius: 10, background: "#f8f4ff", ...rise(inn(t, 16500, 400), 10) }}>
                <b>Otras minas</b>
                <div style={{ display: "grid", gap: 4, marginTop: 6 }}>
                  {["Evaluaciones de desempeño (lo que te elogiaron y lo que te pidieron mejorar)", "Tus OKR u objetivos: cada uno con su resultado", "Tu calendario de hace 12 meses: proyectos, crisis, lanzamientos"].map((x, i) => (
                    <span key={x} style={rise(inn(t, 17000 + i * 500, 300), 6)}>
                      · {x}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </AppWindow>
      <div style={{ ...panel, left: 880, top: 40, width: 350, height: 600, padding: 20, ...rise(inn(t, 2000, 500), 16) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>INVENTARIO · NOA PRATS (EJEMPLO)</small>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, margin: "6px 0 10px" }}>
          <b style={{ fontSize: 40 }}>{count(t, 9500, 24000, 0, 20)}</b>
          <span style={{ color: MUTED }}>/ 20 momentos</span>
        </div>
        <div style={{ display: "grid", gap: 5, fontSize: 13 }}>
          {MOMENTS.map((m, i) => (
            <span key={m} style={{ padding: "5px 10px", borderRadius: 8, background: "#f6f5fb", ...rise(inn(t, 9800 + i * 900, 300), 6) }}>
              {m}
            </span>
          ))}
          {t > 21000 && <span style={{ color: MUTED, fontSize: 12.5 }}>+ 8 más en bruto…</span>}
        </div>
      </div>
      <Turn t={t} at={22500} min={5} />
    </div>
  );
}

// ── 08 · La fórmula STAR-L ────────────────────────────────
const PARTS: { k: string; name: string; sec: number; col: string; at: number; tip: string }[] = [
  { k: "S", name: "Situación", sec: 15, col: "#8e8aa6", at: 1000, tip: "Una frase con un dato de escala." },
  { k: "T", name: "Tarea", sec: 15, col: "#a8a4bf", at: 2000, tip: "Qué te tocaba a ti." },
  { k: "A", name: "Acción", sec: 60, col: "#5b4bf5", at: 3000, tip: "3–5 pasos en primera persona y una decisión tuya." },
  { k: "R", name: "Resultado", sec: 18, col: OK, at: 4000, tip: "Con un número, o «≈» y cómo lo estimaste." },
  { k: "L", name: "Aprendizaje", sec: 12, col: "#e08a00", at: 5000, tip: "Qué haces distinto desde entonces." },
];

function StarL({ t }: SceneProps) {
  const hl = (k: string) => (t >= 6000 && t < 12000 && (k === "S" || k === "T")) || (t >= 12000 && t < 17500 && k === "A") || (t >= 17500 && t < 22500 && (k === "R" || k === "L"));
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        STAR<em>-L</em>: el reparto importa más que las letras
      </h2>
      <div style={{ position: "absolute", left: 80, top: 170, width: 1120, display: "flex", gap: 14 }}>
        {PARTS.map((p) => (
          <div key={p.k} style={{ flex: p.k === "A" ? 1.7 : 1, ...panel, position: "relative", padding: 18, minHeight: 230, ...pop(inn(t, p.at, 500)), ...ring(hl(p.k)) }}>
            <span style={{ display: "grid", placeItems: "center", width: 54, height: 54, borderRadius: 14, background: p.col, color: "#fff", fontWeight: 900, fontSize: 28 }}>{p.k}</span>
            <b style={{ display: "block", fontSize: 20, marginTop: 12 }}>{p.name}</b>
            <p style={{ margin: "8px 0 0", fontSize: 14.5, lineHeight: 1.4, color: "#3d3950" }}>{p.tip}</p>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 80, top: 440, width: 1120, ...rise(inn(t, 6000, 500), 16) }}>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#cfc9ff", fontSize: 14, marginBottom: 8 }}>
          <span>0:00</span>
          <b style={{ color: "#fff" }}>Una historia de 2 minutos</b>
          <span>2:00</span>
        </div>
        <div style={{ display: "flex", height: 64, borderRadius: 14, overflow: "hidden", fontWeight: 800, color: "#fff", fontSize: 15 }}>
          {PARTS.map((p) => {
            const grow = t >= 22500 ? 1 : prog(t, 6000 + PARTS.indexOf(p) * 600, 6600 + PARTS.indexOf(p) * 600);
            return (
              <span key={p.k} style={{ width: `${(p.sec / 120) * 100 * grow}%`, background: p.col, display: "grid", placeItems: "center", whiteSpace: "nowrap", overflow: "hidden", outline: hl(p.k) ? "3px solid #ffb547" : undefined, outlineOffset: -3 }}>
                {p.k} · {p.sec} s
              </span>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 14, fontSize: 16, color: "#fff" }}>
          <span style={{ ...rise(inn(t, 6500, 400), 8) }}>
            <b style={{ color: "#ffb547" }}>S + T ≤ 30 %</b> · contexto
          </span>
          <span style={{ ...rise(inn(t, 12000, 400), 8) }}>
            <b style={{ color: "#ffb547" }}>A ≥ 45 %</b> · lo que harías en su empresa
          </span>
          <span style={{ ...rise(inn(t, 17500, 400), 8) }}>
            <b style={{ color: "#ffb547" }}>R con número</b> · L con un cambio
          </span>
        </div>
      </div>
      <Rule t={t} at={22500} until={26500} style={{ left: 330, top: 625, width: 620 }} label="2 minutos">
        ≈ 30 segundos de contexto y 1 minuto de acción. Nunca más de 280 palabras.
      </Rule>
    </div>
  );
}

// ── 09 · El proyecto de Claude ────────────────────────────
function ClaudeProyecto({ t }: SceneProps) {
  const modal = t < 5000;
  const lines = PROJECT_INSTRUCTIONS.split("\n");
  const name = typed("Banco STAR", t, 1500, 12);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={640} url="claude.ai/projects" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell project={!modal} crumb={modal ? "Proyectos" : "Proyectos › Banco STAR"}>
          {modal ? (
            <>
              <div style={{ padding: "0 24px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                {["Prospección LinkedIn", "Preparar entrevistas", "Notas de clientes"].map((x) => (
                  <div key={x} style={{ padding: 16, borderRadius: 12, border: "1px solid #e6e1d6", background: "#fff", color: "#8a857a" }}>
                    {x}
                  </div>
                ))}
              </div>
              <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.18)", display: "grid", placeItems: "center", opacity: inn(t, 600, 300) }}>
                <div style={{ width: 460, background: "#fff", borderRadius: 16, padding: 22, boxShadow: "0 20px 60px rgba(0,0,0,.2)" }}>
                  <b style={{ fontSize: 18 }}>Crear un proyecto personal</b>
                  <small style={{ display: "block", color: MUTED, marginTop: 10 }}>¿En qué estás trabajando?</small>
                  <div style={{ marginTop: 6, padding: "10px 12px", borderRadius: 8, border: `2px solid ${CL}` }}>
                    {name}
                    {t < 3400 && <Caret t={t} />}
                  </div>
                  <small style={{ display: "block", color: MUTED, marginTop: 10 }}>¿Qué intentas conseguir?</small>
                  <div style={{ marginTop: 6, padding: "10px 12px", borderRadius: 8, border: "1px solid #ddd", minHeight: 40, fontSize: 13 }}>{typed("12 historias STAR-L para entrevistas remotas", t, 2600, 30)}</div>
                  <div style={{ textAlign: "right", marginTop: 14 }}>
                    <span style={{ padding: "8px 16px", borderRadius: 8, background: "#1f1e1d", color: "#fff", fontWeight: 700, fontSize: 13, ...ring(t > 4300) }}>Crear proyecto</span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div style={{ display: "flex", gap: 18, padding: "0 24px" }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <b style={{ fontSize: 22 }}>Banco STAR</b>
                <div style={{ marginTop: 14, padding: "14px 18px", borderRadius: 16, border: "1px solid #e6e1d6", background: "#fff", color: "#8a857a" }}>¿Cómo puedo ayudarte hoy?</div>
                <div style={{ marginTop: 14, color: "#8a857a", fontSize: 13 }}>Los chats de este proyecto aparecerán aquí.</div>
              </div>
              <div style={{ width: 470, display: "grid", gap: 12, alignContent: "start" }}>
                <div style={{ borderRadius: 14, border: `1px solid ${t < 15500 ? CL : "#e6e1d6"}`, background: "#fff", padding: 14, height: 360, overflow: "hidden" }}>
                  <b>Instrucciones del proyecto</b>
                  <pre style={{ margin: "8px 0 0", whiteSpace: "pre-wrap", fontFamily: "inherit", fontSize: 11.5, lineHeight: 1.4, color: "#3d3950" }}>
                    {lines.map((l, i) => {
                      const p = inn(t, 5600 + i * 170, 220);
                      if (p <= 0) return null;
                      const rule = l.startsWith("1.");
                      return (
                        <div key={i} style={{ opacity: p, background: rule && t >= 11000 ? "#fff1e8" : undefined, fontWeight: rule && t >= 11000 ? 700 : 400, color: rule && t >= 11000 ? "#9a3412" : undefined }}>
                          {l || " "}
                        </div>
                      );
                    })}
                  </pre>
                </div>
                <div style={{ borderRadius: 14, border: `1px solid ${t >= 15500 ? CL : "#e6e1d6"}`, background: "#fff", padding: 14 }}>
                  <b>Conocimiento del proyecto</b>
                  <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
                    {["CV-Noa-Prats.pdf", "inventario-momentos.xlsx"].map((f, i) => (
                      <span key={f} style={{ display: "flex", gap: 8, alignItems: "center", padding: "8px 10px", borderRadius: 8, background: "#f6f3ec", fontSize: 13, ...rise(inn(t, 16000 + i * 900, 400), 8) }}>
                        <FileIcon ext={i ? "XLSX" : "PDF"} color={i ? XL : "#c2410c"} size={18} />
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </ClaudeShell>
      </AppWindow>
      <Toast t={t} at={20000} until={24000} x={520} y={600} tone="ok">
        ✓ Cada chat del proyecto ya conoce tu CV y tus reglas
      </Toast>
    </div>
  );
}

// ── 10 · Primer borrador ──────────────────────────────────
function Borrador({ t }: SceneProps) {
  const prompt = "Momento: Norvía, nuestro mayor cliente, avisó de que no renovaría (84.000 €/año). Detalles: hablé con 6 usuarios, solo usaban 2 de 8 funciones, plan de 30 días, formaciones grabadas, integración adelantada. Renovaron con +12 %. Escribe la historia en STAR-L.";
  const parts: [string, string, string][] = [
    ["S", "Situación", NORVIA.s],
    ["T", "Tarea", NORVIA.ta],
    ["A", "Acción", NORVIA.a],
    ["R", "Resultado", NORVIA.r],
    ["L", "Aprendizaje", NORVIA.l],
  ];
  const sent = t >= 11000;
  const nw = storyWords(NORVIA);
  const ctx = Math.round(((words(NORVIA.s) + words(NORVIA.ta)) / nw) * 100);
  const acc = Math.round((words(NORVIA.a) / nw) * 100);
  const scroll = Math.max(0, (prog(t, 14500, 18500) * 250));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={880} h={640} url="claude.ai/project/banco-star" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell project crumb="Banco STAR › Rescate de la cuenta Norvía">
          <div style={{ position: "absolute", left: 0, right: 0, top: 44, bottom: 86, overflow: "hidden", padding: "0 30px" }}>
            <div style={{ transform: `translateY(${-scroll}px)`, display: "grid", gap: 12 }}>
              {sent && (
                <div style={{ justifySelf: "end", maxWidth: "80%", padding: "10px 14px", borderRadius: 14, background: "#efe9dd", fontSize: 12.5, lineHeight: 1.45 }}>{prompt}</div>
              )}
              {t >= 11500 && (
                <div style={{ fontSize: 12.5, lineHeight: 1.5 }}>
                  <b style={{ fontSize: 14 }}>Titular: {NORVIA.m}.</b>
                  {parts.map(([k, n, txt], i) => {
                    const at = 12000 + i * 700;
                    if (t < at) return null;
                    return (
                      <div key={k} style={{ display: "flex", gap: 8, marginTop: 6, ...rise(inn(t, at, 300), 6) }}>
                        <b style={{ flex: "none", width: 20, color: CL }}>{k}</b>
                        <span>
                          <b>{n}.</b> {txt}
                        </span>
                      </div>
                    );
                  })}
                  {t >= 15800 && (
                    <div style={{ marginTop: 8, color: "#6b665c", fontWeight: 700, ...rise(inn(t, 15800, 300), 6) }}>
                      (S+T {ctx} % · A {acc} % · total {nw} palabras)
                    </div>
                  )}
                  {t >= 17500 && (
                    <div style={{ marginTop: 12, padding: 12, borderRadius: 10, background: "#fff", border: "1px solid #e6e1d6", ...rise(inn(t, 17500, 400), 8) }}>
                      <b>3 repreguntas que te harán</b>
                      {["¿Qué te dijeron exactamente esas seis personas usuarias?", "¿Cómo convenciste a producto de adelantar la integración?", "¿Qué habrías hecho si no hubieran renovado?"].map((q, i) => (
                        <div key={q} style={{ marginTop: 5, ...rise(inn(t, 18000 + i * 700, 300), 6) }}>
                          {i + 1}. {q}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          <div style={{ position: "absolute", left: 30, right: 30, bottom: 16, padding: "12px 16px", borderRadius: 16, border: `1px solid ${t >= 6000 && !sent ? CL : "#e6e1d6"}`, background: "#fff", fontSize: 12.5, color: "#3d3950", height: 62, overflow: "hidden" }}>
            {!sent ? (
              <>
                {typed(prompt, t, 6300, 60)}
                {t >= 6300 && <Caret t={t} />}
              </>
            ) : (
              <span style={{ color: "#8a857a" }}>Responde a Claude…</span>
            )}
          </div>
        </ClaudeShell>
      </AppWindow>
      <div style={{ ...panel, left: 970, top: 60, width: 260, padding: 20, ...rise(inn(t, 300, 500), 16) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em", fontSize: 11 }}>CASO DE EJEMPLO (INVENTADO)</small>
        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "10px 0 8px" }}>
          <Avatar p={NOA} size={40} />
          <span>
            <b style={{ fontSize: 17 }}>Noa Prats</b>
            <br />
            <small style={{ color: MUTED }}>CSM · Tándem Software</small>
          </span>
        </div>
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>SaaS de rutas para logística, Barcelona. Aspira a Senior CSM en remoto en Kestrel Cloud (empresa ficticia).</p>
      </div>
      <div style={{ ...panel, left: 970, top: 300, width: 260, padding: 20, ...rise(inn(t, 15800, 500), 16) }}>
        <b>Recuento</b>
        {[
          ["S + T", `${ctx} %`, ctx <= 30],
          ["Acción", `${acc} %`, acc >= 45],
          ["Palabras", `${nw}`, nw <= 280],
          ["Duración", mmss(storySeconds(NORVIA)), true],
        ].map(([k, v, ok]) => (
          <div key={String(k)} style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 14 }}>
            <span>{k}</span>
            <b style={{ color: ok ? OK : BAD }}>{v} {ok ? "✓" : "✕"}</b>
          </div>
        ))}
      </div>
      <Turn t={t} at={22500} min={7} />
    </div>
  );
}

// ── 11 · Cuantificar sin números ──────────────────────────
function Cuantificar({ t }: SceneProps) {
  const proxies: [string, string][] = [
    ["Tiempo", "de 41 a 23 días"],
    ["Volumen", "de 40 a 6 tickets al mes"],
    ["Antes → después", "de 2 a 6 funciones en uso"],
    ["Frecuencia", "cada lunes, sin pedirlo"],
    ["Alcance", "3 países, 35 cuentas"],
    ["Ranking", "la satisfacción más alta del equipo"],
  ];
  const v1 = t >= 11500 ? "3" : "";
  const v2 = t >= 12800 ? "4" : "";
  const v3 = t >= 14100 ? "46" : "";
  const res = t >= 15500 ? count(t, 15500, 17000, 0, 552) : 0;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 60, top: 50, width: 520 }}>
        <h3 style={{ margin: "0 0 14px", fontSize: 28, letterSpacing: "-0.02em", color: INK, ...rise(inn(t, 0)) }}>Sin euros, pero con números</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {proxies.map(([k, v], i) => (
            <div key={k} style={{ ...panel, position: "relative", padding: 16, ...pop(inn(t, 5000 + i * 450, 400)) }}>
              <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".06em" }}>{k.toUpperCase()}</small>
              <b style={{ display: "block", fontSize: 16, marginTop: 6 }}>{v}</b>
            </div>
          ))}
        </div>
      </div>
      <AppWindow x={620} y={50} w={610} h={440} url="banco-historias-star.xlsx · Cuantificar" style={rise(inn(t, 9800, 600), 24)}>
        <SheetShell active="Cuantificar" cell={t < 15500 ? (t < 12800 ? "C5" : t < 14100 ? "C6" : "C7") : "C8"} formula={t < 15500 ? (t < 12800 ? v1 : t < 14100 ? v2 : v3) : "=C5*C6*C7"}>
          <div style={{ padding: 14, display: "grid", gap: 0, fontSize: 13 }}>
            <b style={{ color: C2, marginBottom: 8 }}>A · Tiempo ahorrado</b>
            {[
              ["Horas ahorradas por persona y semana", v1, true],
              ["Personas que lo usan", v2, true],
              ["Semanas de trabajo al año", v3, true],
              ["Horas al año (≈)", res ? String(res) : "", false],
            ].map(([k, v, input], i) => (
              <div key={String(k)} style={{ display: "grid", gridTemplateColumns: "34px 1fr 110px", height: 34, borderBottom: `1px solid ${LINE}` }}>
                <span style={{ display: "grid", placeItems: "center", color: "#9a96ad", background: "#faf9fd" }}>{i + 5}</span>
                <span style={{ display: "flex", alignItems: "center", padding: "0 10px", fontWeight: input ? 400 : 800 }}>{k}</span>
                <span style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 10px", background: input ? INPUT_BG : "#f3f2f8", fontWeight: 800, fontSize: input ? 13 : 16, boxShadow: !input && res ? `inset 0 0 0 2px ${OK}` : undefined }}>{v}</span>
              </div>
            ))}
            <div style={{ marginTop: 14, padding: 12, borderRadius: 10, background: "#e7f6f3", fontSize: 14, lineHeight: 1.45, opacity: inn(t, 17000, 400) }}>
              <b>Frase para la historia:</b> «≈ 550 horas al año: 3 horas por semana × 4 personas × 46 semanas.»
            </div>
          </div>
        </SheetShell>
      </AppWindow>
      <Rule t={t} at={22500} until={26500} style={{ left: 620, top: 520, width: 610 }} label="Nunca inventes">
        Cada número te lo pueden repreguntar. Si es una estimación, «≈» y el cálculo en una frase.
      </Rule>
      <Cursor t={t} path={[[10500, [1100, 600]], [11200, [1150, 200]], [12500, [1150, 234]], [13800, [1150, 268]], [15200, [1150, 302]]]} clicks={[11300, 12600, 13900]} />
    </div>
  );
}

// ── 12 · Medir y recortar (pestaña Historias) ─────────────
function Tensar({ t }: SceneProps) {
  const fixed = t >= 21000;
  const fw = storyWords(FAROLA);
  const row = (s: Story) => {
    const n = storyWords(s);
    const ctx = Math.round(((words(s.s) + words(s.ta)) / n) * 100);
    const acc = Math.round((words(s.a) / n) * 100);
    return { n, sec: storySeconds(s), ctx, acc };
  };
  const draft = { n: FAROLA_DRAFT_WORDS, sec: Math.round((FAROLA_DRAFT_WORDS / WPM) * 60), ctx: 31, acc: 38 };
  const list = STORIES.slice(0, 8);
  const shown = t >= 5500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={420} url="banco-historias-star.xlsx · Historias" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Historias" cell={t < 10500 ? "N5" : "U7"} formula={t < 10500 ? "=SUMA(I5:M5)  ·  palabras de S + T + A + R + L" : '=SI(O7>Supuestos!$C$6;"Recorta: pasa de 2 min";SI(O7<Supuestos!$C$7;"Corta: añade acción o resultado";SI(Q7>Supuestos!$C$8;"Mucho contexto";…)))'}>
          <Grid
            t={t}
            at={600}
            every={140}
            rowH={34}
            font={12.5}
            numbers
            firstRow={5}
            hl={t >= 10500 ? [2] : undefined}
            cols={[
              { h: "#", w: 50 },
              { h: "Título", w: 300 },
              { h: "S · T · A · R · L", w: 170 },
              { h: "Palabras", w: 90, align: "right" },
              { h: "Duración", w: 90, align: "right" },
              { h: "% S+T", w: 80, align: "right" },
              { h: "% Acción", w: 90, align: "right" },
              { h: "Diagnóstico", w: 220 },
            ]}
            rows={list.map((s, i) => {
              const r = i === 2 && !fixed ? draft : row(s);
              const diag = i === 2 && !fixed ? <Tag tone="bad">Recorta: pasa de 2 min</Tag> : <Tag tone="ok">Lista</Tag>;
              return [
                <b key="i">{s.id}</b>,
                s.t,
                <span key="p" style={{ color: MUTED }}>pegado en C–G ✓</span>,
                shown ? <b key="n" style={{ color: i === 2 && fixed ? OK : undefined }}>{r.n}</b> : "",
                shown ? mmss(r.sec) : "",
                shown ? `${r.ctx} %` : "",
                shown ? `${r.acc} %` : "",
                shown ? diag : "",
              ];
            })}
          />
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 40, top: 470, width: 560, height: 210, padding: 18, ...rise(inn(t, 10500, 500), 16), ...ring(t >= 10500 && t < 16500) }}>
        <b>H03 · borrador</b> <Tag tone="bad">{FAROLA_DRAFT_WORDS} palabras · {mmss(draft.sec)}</Tag>
        <p style={{ margin: "10px 0 0", fontSize: 13.5, lineHeight: 1.5, color: "#3d3950" }}>
          Bueno, esto fue en mi segundo año, cuando <s style={{ color: BAD, opacity: t > 17500 ? 1 : 0.3 }}>nosotros</s> llevábamos varias cuentas de retail y <s style={{ color: BAD, opacity: t > 18200 ? 1 : 0.3 }}>teníamos</s> un proceso de informes que, la verdad, era bastante manual, y <s style={{ color: BAD, opacity: t > 18900 ? 1 : 0.3 }}>hicimos</s> el trimestral de Farola…
        </p>
      </div>
      <div style={{ ...panel, left: 630, top: 470, width: 610, height: 210, padding: 18, ...rise(inn(t, 16500, 500), 16), ...ring(t >= 16500) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph k="claude" size={24} />
          <b>Recortada sin perder hechos</b>
          {fixed && <Tag tone="ok" style={{ marginLeft: "auto" }}>{fw} palabras · {mmss(storySeconds(FAROLA))} · Lista</Tag>}
        </div>
        <p style={{ margin: "10px 0 0", fontSize: 13.5, lineHeight: 1.5, color: "#3d3950" }}>
          <b>A · </b>
          {typed(FAROLA.a, t, 17200, 55)}
        </p>
      </div>
      <Turn t={t} at={23500} min={5} />
    </div>
  );
}

// ── 13 · Así suena una historia terminada ─────────────────
function Escucha({ t }: SceneProps) {
  const secs = storySeconds(NORVIA);
  const clock = Math.min(secs, Math.round(prog(t, 1000, 21500) * secs));
  const verbs = ["hablé", "descubrí", "preparé", "Organicé", "negocié", "enviaba"];
  const paint = (txt: string) =>
    txt.split(/(\s+)/).map((w, i) => {
      const bare = w.replace(/[.,:;]/g, "");
      const isVerb = t >= 10000 && verbs.includes(bare);
      return (
        <span key={i} style={isVerb ? { background: "#ecebff", color: "#4a3bd6", fontWeight: 800, borderRadius: 4, padding: "0 2px" } : undefined}>
          {w}
        </span>
      );
    });
  const block = (k: string, label: string, txt: string, at: number, on: boolean, col: string) => (
    <div style={{ display: "flex", gap: 12, padding: "8px 12px", borderRadius: 12, background: on ? "#fffaf0" : undefined, opacity: t >= at ? 1 : 0.25, transition: "none" }}>
      <span style={{ flex: "none", width: 32, height: 32, borderRadius: 9, background: col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 900 }}>{k}</span>
      <span style={{ fontSize: 14.5, lineHeight: 1.5 }}>
        <b>{label}. </b>
        {paint(txt)}
      </span>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 36, width: 860, height: 640, padding: 24, ...rise(inn(t, 0, 500), 20) }}>
        <small style={{ color: MUTED, fontWeight: 800, letterSpacing: ".08em" }}>H01 · CASO INVENTADO</small>
        <h3 style={{ margin: "6px 0 12px", fontSize: 24, letterSpacing: "-0.01em" }}>«Es la historia de cómo salvé una renovación de 84.000 € en 28 días.»</h3>
        <div style={{ display: "grid", gap: 4 }}>
          {block("S", "Situación", NORVIA.s, 5500, t >= 5500 && t < 10000, "#8e8aa6")}
          {block("T", "Tarea", NORVIA.ta, 7500, t >= 5500 && t < 10000, "#a8a4bf")}
          {block("A", "Acción", NORVIA.a, 10000, t >= 10000 && t < 17000, "#5b4bf5")}
          {block("R", "Resultado", NORVIA.r, 17000, t >= 17000 && t < 22000, OK)}
          {block("L", "Aprendizaje", NORVIA.l, 19000, t >= 17000 && t < 22000, "#e08a00")}
        </div>
        <div style={{ marginTop: 10, padding: "10px 14px", borderRadius: 12, background: "#e7f6f3", fontSize: 15, fontWeight: 700, ...rise(inn(t, 22000, 400), 8) }}>«Si quieres, te cuento cómo lo medí.»</div>
      </div>
      <div style={{ ...panel, left: 950, top: 36, width: 280, padding: 22, textAlign: "center", ...rise(inn(t, 500, 500), 20) }}>
        <svg width="200" height="200" viewBox="0 0 200 200" aria-hidden>
          <circle cx="100" cy="100" r="84" stroke="#eceaf6" strokeWidth="14" fill="none" />
          <circle cx="100" cy="100" r="84" stroke={clock > 120 ? BAD : YO} strokeWidth="14" fill="none" strokeLinecap="round" strokeDasharray={2 * Math.PI * 84} strokeDashoffset={2 * Math.PI * 84 * (1 - clock / 120)} transform="rotate(-90 100 100)" />
          <text x="100" y="108" textAnchor="middle" fontSize="40" fontWeight="800" fill={INK}>
            {mmss(clock)}
          </text>
          <text x="100" y="134" textAnchor="middle" fontSize="13" fill={MUTED}>
            de 2:00
          </text>
        </svg>
        <div style={{ display: "grid", gap: 6, marginTop: 10, fontSize: 14, textAlign: "left" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Palabras</span>
            <b>{storyWords(NORVIA)}</b>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Ritmo de ejemplo</span>
            <b>{WPM} /min</b>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Verbos en «yo»</span>
            <b style={{ color: "#4a3bd6" }}>{t >= 10000 ? verbs.length : "–"}</b>
          </div>
        </div>
      </div>
      <Rule t={t} at={22500} until={26000} style={{ left: 950, top: 420, width: 280 }} label="El cierre">
        Ofrece profundizar: eliges tú la repregunta.
      </Rule>
    </div>
  );
}

// ── 14 · La matriz ────────────────────────────────────────
const TEN = STORIES.slice(0, 10);

function Matriz({ t }: SceneProps) {
  const focus: CompKey[] | undefined = t >= 17000 ? ["Amb", "Frac", "Lid"] : undefined;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={20} y={20} w={1240} h={600} url="banco-historias-star.xlsx · Matriz" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Matriz" cell={t < 11500 ? "C5" : "C20"} formula={t < 11500 ? "2" : '=SI(C19=0;"HUECO";SI(O(C18=0;C19<Supuestos!$C$10);"Débil";"Cubierta"))'}>
          <MatrixGrid t={t} rows={TEN.map((s, i) => ({ s, at: 800 + i * 150 }))} fillAt={(i) => 6200 + i * 350} statusAt={11500} focus={focus} />
        </SheetShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 20, top: 632, width: 1240, display: "flex", gap: 14, ...rise(inn(t, 6000, 400), 8) }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, color: INK, fontSize: 14 }}>
          <span style={{ width: 30, height: 20, borderRadius: 5, background: C2, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>2</span> historia principal
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 8, color: INK, fontSize: 14 }}>
          <span style={{ width: 30, height: 20, borderRadius: 5, background: C1, color: C2, display: "grid", placeItems: "center", fontWeight: 800 }}>1</span> también sirve
        </span>
        {t >= 22000 && (
          <span style={{ marginLeft: "auto", padding: "6px 14px", borderRadius: 999, background: "#fff4dc", color: "#8a5a00", fontWeight: 800, fontSize: 14, ...pop(inn(t, 22000, 400)) }}>Débil = una sola historia · Hueco = ninguna</span>
        )}
      </div>
    </div>
  );
}

// ── 15 · Llenar los huecos ────────────────────────────────
function Huecos({ t }: SceneProps) {
  const rows = STORIES.map((s, i) => ({ s, at: i < 10 ? -1 : 5200 + (i - 10) * 900 }));
  const fillAt = (i: number) => (i < 10 ? -1000 : 11000 + (i - 10) * 900);
  const cov = COMPETENCIES.filter((c) => coverage(t >= 12200 ? STORIES : t >= 11300 ? STORIES.slice(0, 11) : TEN, c.k).state === "Cubierta").length;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={20} y={20} w={1240} h={600} url="banco-historias-star.xlsx · Matriz">
        <SheetShell active="Matriz" cell={t < 16500 ? "C15" : "O15"} formula={t < 16500 ? "2" : '=CONTAR.SI(C15:N15;">0")'}>
          <MatrixGrid t={t} rows={rows} fillAt={fillAt} statusAt={-1000} extraRow={10} />
        </SheetShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 20, top: 632, width: 1240, display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ padding: "8px 16px", borderRadius: 999, background: cov === 12 ? OK : "#fff4dc", color: cov === 12 ? "#fff" : "#8a5a00", fontWeight: 800, fontSize: 16 }}>{cov} / 12 competencias cubiertas</span>
        {t >= 16500 && (
          <span style={{ padding: "8px 16px", borderRadius: 999, background: "#fff", color: INK, fontWeight: 700, fontSize: 15, ...pop(inn(t, 16500, 400)) }}>
            Más versátil: H11 · {Object.keys(STORIES[10].c).length} competencias
          </span>
        )}
        <Rule t={t} at={500} until={5000} style={{ position: "static", marginLeft: "auto" }}>
          Historias nuevas, no estiradas.
        </Rule>
      </div>
      <Spot t={t} at={16800} until={21000} x={1108} y={441} w={60} h={26} />
      <Turn t={t} at={21500} min={4} />
    </div>
  );
}

// ── 16 · Las 30 preguntas ─────────────────────────────────
const FX_MAIN = '=SI(J11=0;0;SI.ERROR(COINCIDIR(2;INDICE(Matriz!$C$5:$N$16;0;J11);0);SI.ERROR(COINCIDIR(1;INDICE(Matriz!$C$5:$N$16;0;J11);0);0)))';

function Preguntas({ t }: SceneProps) {
  const rowsQ = QUESTIONS.slice(3, 13);
  const sel = 3; // «Cuéntame un error importante» (pregunta 7)
  const flash = t >= 17500 && t < 19000;
  const main = (c: CompKey) => STORIES.find((s) => s.c[c] === 2);
  const reserve = (c: CompKey) => STORIES.find((s) => (s.c[c] ?? 0) > 0 && s !== main(c));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={20} y={20} w={1240} h={620} url="banco-historias-star.xlsx · Preguntas" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Preguntas" cell={t < 5500 ? "B5" : "K11"} formula={t < 5500 ? QUESTIONS[0].es : FX_MAIN}>
          <Grid
            t={t}
            at={500}
            every={120}
            rowH={46}
            font={12}
            numbers
            firstRow={8}
            hl={t >= 12000 ? [sel] : undefined}
            rowStyle={() => (flash ? { background: "#f1fbf8" } : undefined)}
            cols={[
              { h: "Pregunta", w: 290 },
              { h: "Question (EN)", w: 250 },
              { h: "Competencia", w: 150 },
              { h: "Principal", w: 150 },
              { h: "Reserva", w: 150 },
              { h: "Repregunta", w: 190 },
            ]}
            rows={rowsQ.map((q) => {
              const m = main(q.c);
              const r = reserve(q.c);
              const ok = t >= 6500;
              return [
                <span key="es" style={{ whiteSpace: "normal", lineHeight: 1.25 }}>{q.es}</span>,
                <span key="en" style={{ whiteSpace: "normal", lineHeight: 1.25, color: MUTED, fontStyle: "italic" }}>{q.en}</span>,
                <Tag key="c" tone="info">{compEs(q.c)}</Tag>,
                ok ? <b key="m" style={{ whiteSpace: "normal", lineHeight: 1.2 }}>{m?.id} · {m?.t}</b> : "",
                ok ? <span key="r" style={{ whiteSpace: "normal", lineHeight: 1.2 }}>{r ? `${r.id} · ${r.t}` : "Sin reserva"}</span> : "",
                <span key="f" style={{ whiteSpace: "normal", lineHeight: 1.2, color: t >= 21500 ? "#9a3412" : MUTED, fontWeight: t >= 21500 ? 700 : 400 }}>{q.f}</span>,
              ];
            })}
          />
        </SheetShell>
      </AppWindow>
      <Toast t={t} at={17500} until={21000} x={900} y={650} tone="ok">
        ↻ Cambias la matriz y las 30 se recalculan
      </Toast>
    </div>
  );
}

// ── 17 · Notion ───────────────────────────────────────────
function Notion({ t }: SceneProps) {
  const importing = t < 6500;
  const multi = t >= 12500;
  const filtered = t >= 18000;
  const list = filtered ? STORIES.filter((s) => s.c.Frac) : STORIES.slice(0, 9);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={640} url="notion.so · Banco de historias" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: NO_INK, fontSize: 13.5 }}>
          <aside style={{ width: 220, background: "#f7f7f5", padding: 12, display: "grid", alignContent: "start", gap: 6, fontSize: 13 }}>
            <b style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Avatar p={NOA} size={20} /> Espacio de Noa
            </b>
            <span style={{ color: "#787774" }}>⌕ Buscar</span>
            <span style={{ color: "#787774" }}>⌂ Inicio</span>
            <span style={{ padding: "4px 6px", borderRadius: 6, background: importing && t > 1500 ? "#e8e7e4" : undefined }}>⤓ Importar</span>
            <small style={{ color: "#91918e", marginTop: 8 }}>Privado</small>
            {!importing && <span style={{ padding: "4px 6px", borderRadius: 6, background: "#e8e7e4", fontWeight: 600 }}>▦ Banco de historias</span>}
          </aside>
          <div style={{ flex: 1, minWidth: 0, padding: "26px 40px", position: "relative" }}>
            {importing ? (
              <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", background: "rgba(15,15,15,.08)" }}>
                <div style={{ width: 520, padding: 22, borderRadius: 12, background: "#fff", boxShadow: "0 12px 40px rgba(0,0,0,.18)", ...pop(inn(t, 1800, 400)) }}>
                  <b style={{ fontSize: 16 }}>Importar</b>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 14 }}>
                    {["Evernote", "Trello", "Word", "Google Docs", "CSV", "Text & Markdown"].map((x) => (
                      <span key={x} style={{ padding: "12px 8px", borderRadius: 8, border: `1px solid ${x === "CSV" && t > 3200 ? "#2383e2" : "#e9e9e7"}`, background: x === "CSV" && t > 3200 ? "#e7f3fd" : undefined, textAlign: "center", fontWeight: 600 }}>
                        {x}
                      </span>
                    ))}
                  </div>
                  {t > 4500 && (
                    <div style={{ marginTop: 14, padding: "10px 12px", borderRadius: 8, background: "#f7f7f5", display: "flex", gap: 8, alignItems: "center", ...rise(inn(t, 4500, 300), 6) }}>
                      <FileIcon ext="CSV" color={NO_INK} size={18} /> notion-banco-historias.csv
                      <small style={{ marginLeft: "auto", color: OK, fontWeight: 700 }}>{t > 5600 ? "Importado ✓" : "Subiendo…"}</small>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <>
                <b style={{ fontSize: 30, display: "block", ...rise(inn(t, 6500, 400), 8) }}>Banco de historias</b>
                <div style={{ display: "flex", gap: 14, margin: "14px 0 8px", fontSize: 13, color: "#787774", borderBottom: "1px solid #e9e9e7" }}>
                  {["▦ Tabla", "Error o fracaso", "Cliente difícil", "Trabajo remoto"].map((v, i) => {
                    const on = filtered ? i === 1 : i === 0;
                    const show = i === 0 || t >= 17000;
                    if (!show) return null;
                    return (
                      <span key={v} style={{ paddingBottom: 6, color: on ? NO_INK : undefined, fontWeight: on ? 700 : 400, borderBottom: on ? `2px solid ${NO_INK}` : undefined, ...pop(inn(t, i === 0 ? 6500 : 17000 + i * 200, 300)) }}>
                        {v}
                      </span>
                    );
                  })}
                  {filtered && <span style={{ marginLeft: "auto", padding: "0 8px 6px", color: "#2383e2", fontWeight: 600 }}>Filtro: Competencias contiene «Error o fracaso»</span>}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "260px 1fr 260px 70px", fontSize: 13, borderTop: "1px solid #e9e9e7" }}>
                  {["Aa Nombre", "≡ Competencias", "≡ Resultado", "# Seg."].map((h, i) => (
                    <span key={h} style={{ padding: "8px", color: "#787774", borderBottom: "1px solid #e9e9e7", borderRight: "1px solid #e9e9e7", background: i === 1 && t >= 11000 && t < 13500 ? "#e7f3fd" : undefined }}>
                      {i === 1 && multi ? "☰ Competencias" : h}
                    </span>
                  ))}
                  {list.map((s, i) => (
                    <div key={s.id} style={{ display: "contents" }}>
                      <span style={{ padding: "7px 8px", borderBottom: "1px solid #e9e9e7", borderRight: "1px solid #e9e9e7", fontWeight: 600, ...rise(inn(t, filtered ? 18000 + i * 150 : 7000 + i * 120, 300), 6) }}>{s.t}</span>
                      <span style={{ padding: "5px 8px", borderBottom: "1px solid #e9e9e7", borderRight: "1px solid #e9e9e7", display: "flex", gap: 4, flexWrap: "nowrap", overflow: "hidden" }}>
                        {Object.keys(s.c).map((k, j) =>
                          multi ? (
                            <span key={k} style={{ padding: "1px 7px", borderRadius: 4, fontSize: 12, whiteSpace: "nowrap", background: ["#e3e2e0", "#fadec9", "#dbeddb", "#d3e5ef", "#e8deee"][j % 5], ...pop(inn(t, 12500 + i * 80, 260)) }}>
                              {compEs(k)}
                            </span>
                          ) : (
                            <span key={k} style={{ whiteSpace: "nowrap", color: "#555" }}>
                              {compEs(k)}
                              {j < Object.keys(s.c).length - 1 ? "," : ""}
                            </span>
                          ),
                        )}
                      </span>
                      <span style={{ padding: "7px 8px", borderBottom: "1px solid #e9e9e7", borderRight: "1px solid #e9e9e7", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.m}</span>
                      <span style={{ padding: "7px 8px", borderBottom: "1px solid #e9e9e7", textAlign: "right" }}>{storySeconds(s)}</span>
                    </div>
                  ))}
                </div>
                {t >= 11000 && t < 13500 && (
                  <div style={{ position: "absolute", left: 340, top: 150, width: 250, padding: 10, borderRadius: 10, background: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,.18)", fontSize: 13, ...pop(inn(t, 11000, 300)) }}>
                    <small style={{ color: "#787774" }}>Tipo</small>
                    {["Texto", "Número", "Selección", "Selección múltiple", "Fecha"].map((x) => (
                      <div key={x} style={{ padding: "6px 8px", borderRadius: 6, background: x === "Selección múltiple" && t > 11800 ? "#e7f3fd" : undefined, fontWeight: x === "Selección múltiple" ? 700 : 400 }}>
                        {x}
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [800, [600, 650]],
          [1400, [130, 190]],
          [2800, [720, 310]],
          [4200, [720, 330]],
          [10500, [560, 220]],
          [11800, [470, 290]],
          [16500, [420, 175]],
          [20000, [700, 600]],
        ]}
        clicks={[1500, 3200, 10800, 11900, 17600]}
      />
      <Turn t={t} at={21500} min={4} />
    </div>
  );
}

// ── 18 · Ensayo en voz alta ───────────────────────────────
function Ensayo({ t }: SceneProps) {
  const rec = t >= 1500 && t < 5000;
  const used = t >= 11000 ? count(t, 11000, 14500, 0, 5) : 0;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={760} h={560} url="app.yoodli.ai" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f7f6ff", color: INK, fontSize: 13.5, padding: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Glyph k="yoodli" size={28} />
            <b style={{ fontSize: 16 }}>Práctica de entrevista</b>
            <span style={{ marginLeft: "auto" }}>
              <Tag tone="info">Ejemplo de sesión</Tag>
            </span>
          </div>
          <div style={{ marginTop: 14, padding: 16, borderRadius: 14, background: "#fff", border: "1px solid #e4e0fb" }}>
            <small style={{ color: MUTED }}>Pregunta</small>
            <b style={{ display: "block", fontSize: 18, marginTop: 4 }}>Tell me about a significant mistake you made.</b>
            <div style={{ display: "flex", gap: 3, alignItems: "center", height: 56, marginTop: 12 }}>
              {Array.from({ length: 60 }, (_, i) => (
                <i key={i} style={{ width: 5, borderRadius: 3, background: rec ? YO : "#cfc8f6", height: 6 + Math.abs(Math.sin(i * 1.3 + t / 140)) * 40 * (rec ? 1 : 0.25) }} />
              ))}
            </div>
            <small style={{ color: rec ? BAD : MUTED, fontWeight: 700 }}>{rec ? "● Grabando" : "Grabación terminada"}</small>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 14 }}>
            {[
              ["Duración", "1:08", "objetivo 1:00–2:00", OK],
              ["Ritmo", "142 ppm", "cómodo para entender", OK],
              ["Muletillas", "3", "«eh» ×2 · «o sea» ×1", "#e08a00"],
            ].map(([k, v, s, c], i) => (
              <div key={String(k)} style={{ padding: 14, borderRadius: 12, background: "#fff", border: "1px solid #e4e0fb", ...pop(inn(t, 5200 + i * 400, 400)) }}>
                <small style={{ color: MUTED }}>{k}</small>
                <b style={{ display: "block", fontSize: 26, color: String(c) }}>{v}</b>
                <small style={{ color: MUTED }}>{s}</small>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14, padding: 14, borderRadius: 12, background: "#fff", border: "1px solid #e4e0fb", ...rise(inn(t, 11000, 400), 8) }}>
            <b>Sesiones gratis usadas</b>
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} style={{ flex: 1, height: 14, borderRadius: 7, background: i < used ? YO : "#e4e0fb" }} />
              ))}
            </div>
            <small style={{ color: MUTED }}>{used} / 5 · úsalas en tus 5 preguntas más probables</small>
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 840, top: 30, width: 190, height: 330, padding: 0, overflow: "hidden", borderRadius: 26, border: "6px solid #1d1b2a", ...rise(inn(t, 16000, 500), 16) }}>
        <div style={{ padding: 14, textAlign: "center", fontSize: 13 }}>
          <b>Grabadora</b>
          <div style={{ fontSize: 30, fontWeight: 800, marginTop: 30 }}>{mmss(Math.round(prog(t, 16500, 20500) * 71))}</div>
          <small style={{ color: MUTED }}>H07 · Panel de salud</small>
          <div style={{ width: 54, height: 54, borderRadius: "50%", background: BAD, margin: "40px auto 0", border: "5px solid #fde0dc" }} />
        </div>
      </div>
      <div style={{ ...panel, left: 1050, top: 30, width: 190, height: 330, padding: 14, ...rise(inn(t, 17000, 500), 16) }}>
        <b style={{ fontSize: 13 }}>Cronómetro</b>
        <div style={{ fontSize: 34, fontWeight: 800, marginTop: 30, textAlign: "center" }}>{mmss(Math.round(prog(t, 16500, 20500) * 71))}</div>
        <small style={{ display: "block", textAlign: "center", color: MUTED }}>límite 2:00</small>
      </div>
      <div style={{ ...panel, left: 840, top: 390, width: 400, padding: 18, ...rise(inn(t, 20500, 500), 16), ...ring(t >= 20500) }}>
        <small style={{ color: YO, fontWeight: 800, letterSpacing: ".08em" }}>LA CHULETA · 3 PALABRAS</small>
        {[
          ["H01", "6 usuarios · plan 30 días · +12 %"],
          ["H03", "fórmula · llamé esa tarde · checklist"],
          ["H07", "3 señales · probé con 12 · 5 de 6"],
        ].map(([k, v], i) => (
          <div key={k} style={{ display: "flex", gap: 10, marginTop: 8, fontSize: 14, ...rise(inn(t, 21000 + i * 400, 300), 6) }}>
            <b style={{ width: 40, color: MUTED }}>{k}</b>
            <span>{v}</span>
          </div>
        ))}
      </div>
      <Turn t={t} at={22500} min={4} />
    </div>
  );
}

// ── 19 · Repreguntas ──────────────────────────────────────
function Repreguntas({ t }: SceneProps) {
  const qs = [
    { at: 4500, q: "¿Qué hiciste tú exactamente?", a: "Llamé esa misma tarde y envié el cálculo paso a paso." },
    { at: 7000, q: "¿Qué alternativa descartaste?", a: "Corregirlo sin decir nada en el siguiente informe." },
    { at: 9500, q: "¿Cómo sabes que funcionó?", a: "Mantuvieron las 15 licencias; 14 meses sin errores." },
    { at: 12000, q: "¿Qué harías distinto hoy?", a: "Probar con datos de muestra antes del primer envío." },
  ];
  const scores: [string, number][] = [
    ["Claridad", 4],
    ["Protagonismo (yo)", 4],
    ["Resultado medible", 4],
    ["Aprendizaje", 3],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 640, height: 630, padding: 22, ...rise(inn(t, 0, 500), 20) }}>
        <small style={{ color: MUTED, fontWeight: 800, letterSpacing: ".08em" }}>DESPUÉS DE TU HISTORIA · H03</small>
        <b style={{ display: "block", fontSize: 20, margin: "4px 0 14px" }}>{FAROLA.t}</b>
        <div style={{ display: "grid", gap: 12 }}>
          {qs.map((x) => (
            <div key={x.q} style={rise(inn(t, x.at, 400), 10)}>
              <div style={{ padding: "10px 14px", borderRadius: "14px 14px 14px 4px", background: "#24292f", color: "#fff", fontSize: 15, fontWeight: 700, display: "inline-block" }}>{x.q}</div>
              <div style={{ margin: "6px 0 0 30px", padding: "9px 14px", borderRadius: "14px 14px 4px 14px", background: "#ecebff", color: "#2d2580", fontSize: 14, opacity: inn(t, x.at + 1200, 400) }}>{x.a}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 730, top: 40, width: 490, padding: 20, ...rise(inn(t, 14500, 500), 16), ...ring(t >= 14500 && t < 19500) }}>
        <b style={{ fontSize: 17 }}>Capa 2: tres detalles de reserva</b>
        {[
          ["Herramienta", "La hoja de uso trimestral y su fórmula de rango"],
          ["Fecha", "Informe del segundo trimestre; llamada esa misma tarde"],
          ["Objeción", "Pidieron revisar el siguiente informe: lo revisó otra persona"],
        ].map(([k, v], i) => (
          <div key={k} style={{ display: "flex", gap: 10, marginTop: 10, fontSize: 14, ...rise(inn(t, 15000 + i * 600, 300), 6) }}>
            <Tag tone="info" style={{ width: 92, justifyContent: "center" }}>{k}</Tag>
            <span>{v}</span>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 730, top: 330, width: 490, padding: 20, ...rise(inn(t, 19500, 500), 16) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph k="claude" size={24} />
          <b>Claude te puntúa de 1 a 4</b>
        </div>
        {scores.map(([k, v], i) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 12, fontSize: 14 }}>
            <span style={{ width: 160 }}>{k}</span>
            {[1, 2, 3, 4].map((n) => (
              <span key={n} style={{ width: 30, height: 22, borderRadius: 5, background: n <= v && t >= 20000 + i * 400 ? (v === 4 ? OK : "#e08a00") : "#eceaf6" }} />
            ))}
          </div>
        ))}
        <small style={{ display: "block", marginTop: 12, color: MUTED, opacity: inn(t, 22000, 400) }}>Mejora: di en una frase qué cambió en el proceso del equipo.</small>
      </div>
    </div>
  );
}

// ── 20 · Puestos remotos ──────────────────────────────────
function Remoto({ t }: SceneProps) {
  const sig = [
    { k: "Escribe con claridad", s: STORIES[1], at: 5000 },
    { k: "Decide sin esperar a una reunión", s: STORIES[11], at: 7000 },
    { k: "Trabaja entre husos", s: STORIES[4], at: 9000 },
  ];
  const vals = ["Write it down", "Own the outcome", "Customer first"];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Si el puesto es <em>remoto</em>, demuéstralo con historias
      </h2>
      {sig.map((x, i) => (
        <div key={x.k} style={{ ...panel, left: 60 + i * 395, top: 160, width: 370, height: 200, padding: 20, ...pop(inn(t, x.at, 500)) }}>
          <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>SEÑAL {i + 1}</small>
          <b style={{ display: "block", fontSize: 21, marginTop: 6 }}>{x.k}</b>
          <div style={{ marginTop: 16, padding: "10px 12px", borderRadius: 10, background: "#f6f5fb", fontSize: 14, ...rise(inn(t, 11000 + i * 500, 400), 8) }}>
            <b>{x.s.id}</b> · {x.s.t}
          </div>
        </div>
      ))}
      <div style={{ ...panel, left: 60, top: 400, width: 1160, padding: 20, ...rise(inn(t, 16000, 500), 16) }}>
        <b style={{ fontSize: 17 }}>Matriz + valores públicos de la empresa</b>
        <small style={{ marginLeft: 10, color: MUTED }}>Kestrel Cloud es una empresa inventada: usa la página de valores de la tuya.</small>
        <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
          {COMPETENCIES.slice(0, 6).map((c) => (
            <span key={c.k} style={{ flex: 1, padding: "10px 6px", borderRadius: 8, background: "#f6f5fb", fontSize: 12, fontWeight: 700, textAlign: "center", color: MUTED }}>
              {c.es}
            </span>
          ))}
          <span style={{ color: MUTED, alignSelf: "center" }}>…</span>
          {vals.map((v, i) => (
            <span key={v} style={{ flex: 1, padding: "10px 6px", borderRadius: 8, background: "#ecebff", color: "#4a3bd6", fontSize: 13, fontWeight: 800, textAlign: "center", ...pop(inn(t, 17000 + i * 500, 400)) }}>
              {v}
            </span>
          ))}
        </div>
      </div>
      <Rule t={t} at={20500} until={24000} style={{ left: 340, top: 580, width: 600 }} label="Ojo">
        Muchas empresas preguntan exactamente por sus valores publicados.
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
        { at: 3500, title: "Hablar en plural", fix: "Di qué hiciste tú", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Nosotros decidimos rehacer el onboarding y lo lanzamos…»</span>, good: <span style={{ fontSize: 13.5 }}>«Analicé 20 clientes, convertí 6 sesiones en 12 vídeos y…»</span> },
        { at: 8500, title: "El falso fracaso", fix: "Un error real con prueba", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Mi mayor defecto es que soy perfeccionista.»</span>, good: <span style={{ fontSize: 13.5 }}>«Recomendé migrar un viernes y falló. Desde entonces, 11 sin incidencias.»</span> },
        {
          at: 14000,
          title: "3 minutos de contexto",
          fix: "Dos frases y a la acción",
          bad: <b style={{ fontSize: 40, color: BAD }}>2:48</b>,
          good: (
            <div style={{ textAlign: "center" }}>
              <b style={{ fontSize: 40, color: OK }}>{mmss(storySeconds(FAROLA))}</b>
              <div style={{ fontSize: 13, color: MUTED }}>S+T ≤ 30 %</div>
            </div>
          ),
        },
        { at: 19000, title: "Final sin resultado", fix: "Un número honesto", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«…y al final salió bastante bien.»</span>, good: <span style={{ fontSize: 13.5 }}>«Renovaron a los 28 días, con un 12 % más.»</span> },
      ]}
    />
  );
}

// ── 22 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 0, x: 60, y: 110, title: "Historias · 12 / 12 «Lista»", body: <span>{STORIES.slice(0, 4).map((s) => `${s.id} ${mmss(storySeconds(s))}`).join(" · ")} …</span>, k: "sheets" as GlyphKind },
    { at: 5000, x: 660, y: 110, title: "Matriz · 12 de 12 cubiertas", body: <span><b style={{ fontSize: 34 }}>12</b> / 12 competencias con principal y reserva</span>, k: "sheets" as GlyphKind },
    { at: 9000, x: 60, y: 350, title: "Preguntas · 30 asignadas", body: <span>30 con historia principal · 30 con reserva · repregunta preparada</span>, k: "docs" as GlyphKind },
    { at: 13000, x: 660, y: 350, title: "Notion y ensayo", body: <span>Vistas por competencia · <Tag tone="info">5 historias ensayadas</Tag> entre 1:00 y 2:00</span>, k: "notion" as GlyphKind },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      {checks.map((c) => {
        const ok = t > c.at + 1800;
        return (
          <div key={c.title} style={{ ...panel, left: c.x, top: c.y, width: 560, height: 210, padding: 22, ...rise(inn(t, c.at, 500), 20), ...ring(t >= c.at && t < c.at + 4000) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Glyph k={c.k} size={36} />
              <b style={{ fontSize: 18, flex: 1 }}>{c.title}</b>
              <span style={{ width: 34, height: 34, borderRadius: "50%", background: ok ? OK : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, ...pop(ok ? 1 : 0.6) }}>✓</span>
            </div>
            <div style={{ marginTop: 16, fontSize: 15, lineHeight: 1.5, color: "#3d3950" }}>{c.body}</div>
          </div>
        );
      })}
      <Turn t={t} at={17500} min={2} />
    </div>
  );
}

// ── 23 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "12 historias medibles, matriz sin huecos y 30 preguntas asignadas"],
        ["El kit", "Hoja, guía, prompts, 30 preguntas, CSV y chuleta"],
        ["Checklist", "Inventario, STAR-L, números, 2 minutos, matriz y ensayo"],
      ]}
      next="Gana la prueba de trabajo y la entrevista en vídeo"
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
  inventario: Inventario,
  "star-l": StarL,
  "claude-proyecto": ClaudeProyecto,
  borrador: Borrador,
  cuantificar: Cuantificar,
  tensar: Tensar,
  escucha: Escucha,
  matriz: Matriz,
  huecos: Huecos,
  preguntas: Preguntas,
  notion: Notion,
  ensayo: Ensayo,
  repreguntas: Repreguntas,
  remoto: Remoto,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};

// ══════════════════════════════════════════════════════════
//  Piezas comunes de la escena (copiadas de los challenges anteriores para
//  que este vídeo se pueda tocar sin mover los demás).
// ══════════════════════════════════════════════════════════


const panel: CSSProperties = {
  position: "absolute",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(41,29,112,.18)",
  color: INK,
};

type GlyphKind = "claude" | "chatgpt" | "gemini" | "notion" | "docs" | "sheets" | "yoodli" | "warmup" | "biginterview" | "gmail" | "slack";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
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
    case "notion":
      return tile(
        "#fff",
        <>
          <rect x="8" y="7" width="24" height="26" rx="3" fill="#fff" stroke={NO_INK} strokeWidth="2.4" />
          <path d="M14 27V14l12 13V14" stroke={NO_INK} strokeWidth="2.6" fill="none" strokeLinejoin="round" />
        </>,
      );
    case "docs":
      return tile(
        "#e8f0fe",
        <>
          <rect x="10" y="7" width="20" height="26" rx="3" fill="#4285f4" />
          <path d="M14 15h12M14 20h12M14 25h8" stroke="#e8f0fe" strokeWidth="1.8" />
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
    case "yoodli":
      return tile(
        "#efeaff",
        <>
          <rect x="16" y="8" width="8" height="15" rx="4" fill={YO} />
          <path d="M11 19a9 9 0 0 0 18 0M20 28v4" stroke={YO} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </>,
      );
    case "warmup":
      return tile(
        "#fff",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke="#4285f4" strokeWidth="4.4" strokeDasharray="52 18" />
          <path d="M20 20h11" stroke="#4285f4" strokeWidth="4.4" />
        </>,
      );
    case "biginterview":
      return tile(
        "#e8f6ff",
        <>
          <rect x="7" y="11" width="18" height="16" rx="3" fill="#0b6aa2" />
          <path d="M25 17l8-4v14l-8-4z" fill="#0b6aa2" />
        </>,
      );
    case "gmail":
      return tile(
        "#fff",
        <>
          <rect x="6" y="10" width="28" height="20" rx="4" fill="#fff" stroke="#d6d6e0" />
          <path d="M7 12l13 10 13-10" fill="none" stroke={GM} strokeWidth="2.4" />
        </>,
      );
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
  }
}

/** La portada: el anillo de 45 minutos y el título palabra a palabra. */
function TitleIntro({ t, d, title }: { t: number; d: number; title: string }) {
  const r = ease.inOut(prog(t, 600, d - 1600));
  const C = 2 * Math.PI * 120;
  const ws = title.split(" ");
  const out = 1 - prog(t, d - 700, d);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#gr-ring-star)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - r)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="gr-ring-star" x1="0" x2="1">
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
        <h1 style={{ fontSize: ws.length > 7 ? 54 : 64 }}>
          {ws.map((w, i) => (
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

type GridCol = { h: ReactNode; w: number; align?: "left" | "right" | "center" };

/** Una tabla (hoja, base de datos) cuyas filas entran una a una. */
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
      <div style={{ display: "grid", gridTemplateColumns: tpl, height: 30, background: head, fontWeight: 700, color: MUTED, fontSize: font - 1, borderBottom: `1px solid ${LINE}` }}>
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
