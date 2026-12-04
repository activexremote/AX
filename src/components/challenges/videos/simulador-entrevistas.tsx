"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { REMOTE_QUESTIONS, STRONG_ANSWER, SYSTEM_PROMPT, WEAK_ANSWER } from "@/lib/challenges/videos/simulador-entrevistas";

// ══════════════════════════════════════════════════════════
//  Challenge 32 · Simulador de entrevistas con IA
//  Versión PRO · 23 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/simulador-entrevistas.ts: los instantes de aquí van
//  atados a esos subtítulos.
//
//  Caso INVENTADO: Dani Ortega, Customer Success Manager ficticio, y la
//  oferta de Lumora (empresa ficticia); «Sam» es el personaje que interpreta
//  la IA. Notas y métricas: las mismas que la hoja del kit
//  (scripts/challenges/simulador-entrevistas/build.py). Las pantallas de
//  ChatGPT, OBS, Yoodli, PowerPoint e Interview Warmup son recreaciones con
//  nuestro trazo.
// ══════════════════════════════════════════════════════════

const GPT = "#0d0d0d";
const VOICE = "#4f8cff";
const OBS = "#26262f";
const YOO = "#6b4eff";
const PPT = "#c43e1c";
const GOO = "#1a73e8";
const XL = "#107c41";
const INPUT_BG = "#fff4dc";

const DANI = { ini: "DO", col: "#00838f" };
const SAM = { ini: "S", col: "#5b4bf5" };

const CRIT = ["Estructura", "Evidencia", "Encaje", "Remoto", "Claridad"];
const PESOS = [25, 25, 20, 20, 10];
// Las cinco sesiones del ejemplo (pestaña Sesiones del kit).
const SESSIONS = [
  [2, 2, 3, 2, 2],
  [3, 2, 3, 3, 3],
  [3, 3, 4, 3, 3],
  [4, 3, 4, 4, 4],
  [4, 4, 4, 4, 5],
];
const nota = (s: number[]) => Math.round(s.reduce((a, x, i) => a + x * PESOS[i], 0) / 5);
const EXPR = [
  { m: 9.0, w: 182, s: 155 },
  { m: 6.4, w: 170, s: 132 },
  { m: 4.5, w: 161, s: 112 },
  { m: 3.3, w: 153, s: 98 },
  { m: 2.5, w: 148, s: 90 },
];
const JUSTIFY = [
  "«Empecé en 2019… bueno, antes estuve en ventas…» (el resultado llega al minuto 3)",
  "«Mejoré mucho la retención» (sin cifra hasta la repregunta)",
  "Nombra onboarding y retención, como la oferta",
  "«Siempre estoy disponible en Slack»",
  "Respuestas de 2–3 min, «o sea» y «bueno» constantes",
];

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});
const es1 = (n: number) => n.toFixed(1).replace(".", ",");

// ── ChatGPT ──────────────────────────────────────────────
function ChatShell({ input, children, voiceBtn }: { input: ReactNode; children: ReactNode; voiceBtn?: CSSProperties }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: GPT, fontSize: 14 }}>
      <aside style={{ width: 210, background: "#f9f9f9", padding: 14, display: "grid", alignContent: "start", gap: 8, fontSize: 13 }}>
        <span style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 700 }}>
          <Glyph k="chatgpt" size={22} /> ChatGPT
        </span>
        <span style={{ padding: "8px 10px", borderRadius: 8, background: "#ececec", fontWeight: 600 }}>✎ Nuevo chat</span>
        <small style={{ color: "#8e8e8e", marginTop: 8 }}>Chats</small>
        <span style={{ padding: "6px 10px", fontWeight: 600 }}>Entrevista Lumora · S1</span>
        {[70, 58, 64].map((w, i) => (
          <i key={i} style={{ display: "block", height: 9, width: `${w}%`, borderRadius: 5, background: "#e5e5e5", margin: "4px 10px" }} />
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ padding: "12px 20px", fontWeight: 700 }}>ChatGPT</div>
        <div style={{ flex: 1, overflow: "hidden", padding: "0 48px", display: "grid", alignContent: "start", gap: 12 }}>{children}</div>
        <div style={{ margin: "0 48px 18px", padding: "10px 12px 10px 18px", borderRadius: 26, border: "1px solid #e5e5e5", boxShadow: "0 2px 10px rgba(0,0,0,.05)", minHeight: 46, fontSize: 13, color: "#555", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ flex: 1, minWidth: 0, maxHeight: 60, overflow: "hidden" }}>{input}</span>
          <span style={{ padding: "8px 14px", borderRadius: 999, background: GPT, color: "#fff", fontWeight: 700, fontSize: 12.5, whiteSpace: "nowrap", ...voiceBtn }}>▮▮▮ Start Voice</span>
        </div>
      </div>
    </div>
  );
}

function UserMsg({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ justifySelf: "end", maxWidth: "78%", padding: "10px 14px", borderRadius: 18, background: "#f1f1f1", fontSize: 12.5, lineHeight: 1.45, ...style }}>{children}</div>;
}

/** La pantalla de voz: la esfera que respira con quien habla y la transcripción en vivo. */
function VoiceScreen({ t, speaking, lines }: { t: number; speaking: "ai" | "me" | "none"; lines: { who: "ai" | "me"; text: string; at: number }[] }) {
  const amp = speaking === "none" ? 0.02 : 0.08 + Math.abs(Math.sin(t / 180)) * 0.08 + Math.abs(Math.sin(t / 77)) * 0.05;
  const visible = lines.filter((l) => t >= l.at).slice(-3);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: GPT, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ marginTop: 40, width: 190, height: 190, borderRadius: "50%", background: `radial-gradient(circle at 35% 30%, #cfe1ff, ${VOICE} 55%, #2a5bd7)`, transform: `scale(${1 + amp})`, boxShadow: `0 0 ${40 + amp * 300}px rgba(79,140,255,.35)` }} />
      <small style={{ marginTop: 18, color: "#8e8e8e", fontWeight: 700 }}>{speaking === "ai" ? "Sam está hablando…" : speaking === "me" ? "Escuchando…" : "En pausa"}</small>
      <div style={{ marginTop: 16, width: "78%", display: "grid", gap: 8 }}>
        {visible.map((l) => (
          <div key={l.at} style={{ justifySelf: l.who === "me" ? "end" : "start", maxWidth: "86%", padding: "9px 14px", borderRadius: 16, background: l.who === "me" ? "#f1f1f1" : "#eef4ff", fontSize: 13.5, lineHeight: 1.45, ...rise(inn(t, l.at, 300), 6) }}>
            {typed(l.text, t, l.at, 48)}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", bottom: 22, display: "flex", gap: 16 }}>
        {["🎙", "⏸", "✕"].map((x, i) => (
          <span key={x} style={{ width: 52, height: 52, borderRadius: "50%", background: i === 2 ? "#fdecea" : "#f1f1f1", display: "grid", placeItems: "center", fontSize: 18, color: i === 2 ? BAD : GPT }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Hoja de cálculo ──────────────────────────────────────
const TABS = ["Instrucciones", "Oferta", "Rúbrica", "Sesiones", "Expresión", "Preguntas"];

function SheetShell({ active, cell, formula, children }: { active: string; cell: string; formula: ReactNode; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={22} />
        <b>simulador-entrevistas.xlsx</b>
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

const th = (extra?: CSSProperties): CSSProperties => ({ height: 34, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 10px", background: "#1f4e79", color: "#fff", fontWeight: 800, ...extra });
const td = (extra?: CSSProperties): CSSProperties => ({ height: 38, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 10px", borderBottom: `1px solid ${LINE}`, ...extra });

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Simulador de entrevistas con IA que te puntúa" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 250, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  const amp = 1 + Math.abs(Math.sin(t / 200)) * 0.12;
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t < 5500)}>
        <div style={{ padding: "10px 16px", background: GPT, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="chatgpt" size={20} />
          <b>Voz · Entrevista Lumora</b>
          <span style={{ marginLeft: "auto", fontSize: 12.5, opacity: 0.8 }}>● 12:40</span>
        </div>
        <div style={{ display: "flex", gap: 18, padding: 18, alignItems: "center" }}>
          <div style={{ width: 110, height: 110, borderRadius: "50%", background: `radial-gradient(circle at 35% 30%, #cfe1ff, ${VOICE} 55%, #2a5bd7)`, transform: `scale(${amp})`, flex: "none" }} />
          <div style={{ fontSize: 14, lineHeight: 1.45 }}>
            <b>Sam (hiring manager, IA):</b>
            <br />
            «You said retention improved. By how much, and what did <i>you</i> do?»
          </div>
        </div>
      </div>
      <div style={box(660, 40, 5300, t >= 5500 && t < 11000)}>
        <div style={{ padding: "10px 16px", background: "#f2f2f2", fontWeight: 800 }}>Rúbrica · sesión 1</div>
        {CRIT.map((c, i) => (
          <div key={c} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 16px", borderBottom: `1px solid ${LINE}`, fontSize: 13, ...rise(inn(t, 5800 + i * 250, 300), 6) }}>
            <b style={{ width: 90 }}>{c}</b>
            <span style={{ display: "flex", gap: 3 }}>
              {[1, 2, 3, 4, 5].map((k) => (
                <i key={k} style={{ width: 14, height: 14, borderRadius: 4, background: k <= SESSIONS[0][i] ? "#ffb547" : "#eee" }} />
              ))}
            </span>
            <small style={{ flex: 1, color: MUTED, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{JUSTIFY[i]}</small>
          </div>
        ))}
      </div>
      <div style={box(60, 310, 10800, t >= 11000 && t < 16500)}>
        <div style={{ padding: "10px 16px", background: YOO, color: "#fff", fontWeight: 800 }}>Cómo hablas · tu grabación</div>
        <div style={{ display: "flex", justifyContent: "space-around", padding: 24 }}>
          {[
            ["Muletillas/min", es1(EXPR[0].m)],
            ["Palabras/min", String(EXPR[0].w)],
            ["Respuesta media", "2:35"],
          ].map(([k, v], i) => (
            <div key={k} style={{ textAlign: "center", ...pop(inn(t, 11300 + i * 300, 500)) }}>
              <b style={{ fontSize: 40, color: i === 0 ? BAD : INK }}>{v}</b>
              <div style={{ color: MUTED, fontSize: 13 }}>{k}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={box(660, 310, 16300, t >= 16500)}>
        <div style={{ padding: "10px 16px", background: XL, color: "#fff", fontWeight: 800 }}>Hoja · Sesiones</div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 18, height: 160, padding: "16px 30px" }}>
          {SESSIONS.map((s, i) => {
            const n = nota(s);
            return (
              <div key={i} style={{ flex: 1, display: "grid", justifyItems: "center", gap: 4 }}>
                <b style={{ fontSize: 13 }}>{t >= 16800 + i * 300 ? n : ""}</b>
                <i style={{ display: "block", width: "100%", height: n * 1.4 * inn(t, 16800 + i * 300, 500), borderRadius: 6, background: n >= 75 ? OK : "#ffb547" }} />
                <small style={{ color: MUTED }}>S{i + 1}</small>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 290, top: 590, width: 700, padding: "10px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 19, textAlign: "center", ...pop(inn(t, 18500, 600)) }}>Caso inventado: Dani Ortega, Customer Success Manager.</div>
    </div>
  );
}

// ── 03 · Comparativa de herramientas ──────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const PICKS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "El entrevistador por voz",
    at: 4500,
    pickAt: 9000,
    opts: [
      { k: "chatgpt", name: "ChatGPT (voz)", plan: "Gratis limitado · Plus 20 $/mes" },
      { k: "gemini", name: "Gemini Live", plan: "Gratis · AI Pro 21,99 €/mes" },
      { k: "claude", name: "Claude (voz)", plan: "Gratis · Pro 17 $/mes anual" },
    ],
    reason: "Aguanta un guion largo, repregunta y deja la transcripción.",
  },
  {
    job: "Medir cómo hablas",
    at: 15000,
    pickAt: 17000,
    opts: [
      { k: "yoodli", name: "Yoodli", plan: "5 sesiones gratis · Pro 8 $/mes anual" },
      { k: "ppt", name: "Entrenador de PowerPoint", plan: "Gratis · sin límite · ES/EN" },
      { k: "warmup", name: "Interview Warmup", plan: "Gratis · en inglés" },
    ],
    reason: "Muletillas, ritmo y pausas, sesión a sesión.",
  },
  {
    job: "Grabarte",
    at: 20500,
    pickAt: 22200,
    opts: [
      { k: "obs", name: "OBS Studio", plan: "Gratis · sin límite" },
      { k: "loom", name: "Loom", plan: "Gratis: vídeos de 5 min" },
      { k: "qt", name: "QuickTime (Mac)", plan: "Incluido en macOS" },
    ],
    reason: "La sesión entera, en tu ordenador, sin cortes.",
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
    { k: "chatgpt", name: "ChatGPT · modo voz", url: "chatgpt.com/auth/login", plan: "Gratis limitado · Plus 3 h/día", at: 4000 },
    { k: "yoodli", name: "Yoodli", url: "app.yoodli.ai/signup", plan: "5 sesiones gratis en total", at: 9000, warn: true },
    { k: "ppt", name: "PowerPoint en la web · Entrenador", url: "powerpoint.cloud.microsoft", plan: "Gratis · sin límite", at: 13500 },
    { k: "obs", name: "OBS Studio", url: "obsproject.com/download", plan: "Gratis · instálalo antes", at: 17500 },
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
                  <code style={{ fontSize: 13, color: "#4a3bd6" }}>{r.url}</code>
                </span>
                <Tag tone={r.warn ? "warn" : "ok"}>{r.plan}</Tag>
              </div>
            );
          })}
        </div>
        <p style={{ margin: "16px 0 0", fontSize: 14, color: MUTED }}>Todos los enlaces exactos están en la ficha del challenge, en «Herramientas».</p>
      </div>
      <div style={{ ...panel, left: 910, top: 110, width: 310, padding: 20, ...pop(inn(t, 1000, 500)) }}>
        <b style={{ fontSize: 16 }}>Tu puesto para la sesión</b>
        <div style={{ display: "grid", gap: 10, marginTop: 12, fontSize: 13.5, lineHeight: 1.4 }}>
          {[
            ["Auriculares con micro", "La IA no se oye a sí misma"],
            ["Cámara a la altura de los ojos", "Como en una videollamada real"],
            ["Luz de frente", "Ventana delante, no detrás"],
            ["25 minutos sin interrupciones", "Una ronda entera"],
          ].map(([a, b], i) => (
            <div key={a} style={{ display: "flex", gap: 10, ...rise(inn(t, 1400 + i * 400, 400), 8) }}>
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
          [8800, [600, 322]],
          [13300, [600, 406]],
          [17300, [600, 490]],
          [20000, [700, 600]],
        ]}
        clicks={[4000, 9000, 13500, 17500]}
      />
    </div>
  );
}

// ── 05 · El kit de descargables ───────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "simulador-entrevistas.xlsx", use: "Oferta, rúbrica, sesiones, expresión y preguntas. 6 pestañas.", at: 4500 },
  { ext: "MD", color: "#3d3950", file: "prompt-entrevistador-ia.md", use: "El prompt largo, variantes y comandos de voz.", at: 9000 },
  { ext: "DOCX", color: "#2b579a", file: "banco-10-preguntas-remoto.docx", use: "Las 10 de remoto, qué miden y cómo responder.", at: 11500 },
  { ext: "MD", color: "#3d3950", file: "guion-grabacion-y-revision.md", use: "Cámara, luz, sonido y 15 puntos de revisión.", at: 14000 },
  { ext: "CSV", color: "#00897b", file: "plan-7-sesiones.csv", use: "5 entrevistas y 2 repasos en dos semanas.", at: 15500 },
  { ext: "PNG", color: "#7c4dff", file: "rubrica-entrevista-a4.png", use: "La rúbrica en una página, para imprimir.", at: 17000 },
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

// ── 06 · La oferta en una ficha ───────────────────────────
function Oferta({ t }: SceneProps) {
  const mark = (at: number, txt: string, color = "#fff1b8") => (
    <span style={{ background: t >= at ? color : "transparent", borderRadius: 3, transition: "none", padding: "0 2px" }}>{txt}</span>
  );
  const sheet = t >= 16500;
  const rows: [string, string][] = [
    ["Puesto", "Senior Customer Success Manager · Lumora (ficticia)"],
    ["Modalidad", "Remoto EMEA · async-first · 10:00–15:00 CET"],
    ["Competencia 1", "Retención y expansión de ~40 cuentas (NRR)"],
    ["Competencia 2", "Onboarding de clientes en 30 días"],
    ["Competencia 3", "Comunicación escrita y asíncrona"],
    ["Competencia 4", "Autonomía: priorizar sin supervisión"],
    ["Competencia 5", "Colaborar con Producto y Ventas en otros husos"],
    ["Herramientas", "HubSpot, Notion, Loom, Slack"],
    ["Les preocupa", "Que funcione sin reuniones y escriba claro"],
    ["Ronda · idioma", "Hiring manager (45 min) · inglés"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={sheet ? 560 : 1160} h={600} url="jobs.lumora.example/senior-csm-remote" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: "24px 32px", fontSize: sheet ? 12.5 : 14.5, lineHeight: 1.6, overflow: "hidden" }}>
          <small style={{ color: MUTED, fontWeight: 700 }}>LUMORA · CUSTOMER SUCCESS · REMOTE (EMEA)</small>
          <b style={{ display: "block", fontSize: sheet ? 20 : 26, margin: "4px 0 10px" }}>Senior Customer Success Manager</b>
          <p style={{ margin: "0 0 10px" }}>
            You&apos;ll own a portfolio of {mark(5200, "~40 clinic accounts")} and drive {mark(5600, "retention and expansion (NRR)")}. You&apos;ll lead {mark(6200, "onboarding in the first 30 days")} and work closely with {mark(9000, "Product and Sales across time zones", "#dff3ff")}.
          </p>
          <p style={{ margin: "0 0 10px" }}>
            We are {mark(11200, "async-first", "#ffe1d6")}: {mark(6800, "weekly written updates", "#fff1b8")}, decisions in Notion, few meetings. We need someone who can {mark(7600, "prioritise without supervision")} and {mark(11800, "write clearly", "#ffe1d6")}.
          </p>
          <p style={{ margin: 0 }}>
            Tools: {mark(11000, "HubSpot, Notion, Loom, Slack", "#dff3ff")}. Core hours {mark(11000, "10:00–15:00 CET", "#dff3ff")}.
          </p>
          <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
            <Tag tone="warn">Competencias</Tag>
            <Tag tone="info">Herramientas y husos</Tag>
            <Tag tone="bad">Lo que les preocupa</Tag>
          </div>
        </div>
      </AppWindow>
      {sheet && (
        <AppWindow x={650} y={30} w={570} h={600} url="simulador-entrevistas.xlsx · Oferta" style={rise(inn(t, 16500, 500), 20)}>
          <SheetShell active="Oferta" cell="C4" formula="Retención y expansión de ~40 cuentas (NRR)">
            {rows.map(([k, v], i) => (
              <div key={k} style={{ display: "grid", gridTemplateColumns: "30px 130px 1fr", height: 40, borderBottom: `1px solid ${LINE}`, fontSize: 12.5, ...rise(inn(t, 16800 + i * 180, 300), 6) }}>
                <span style={{ display: "grid", placeItems: "center", color: "#9a96ad", background: "#faf9fd" }}>{2 + i}</span>
                <b style={{ display: "flex", alignItems: "center", padding: "0 8px" }}>{k}</b>
                <span style={{ display: "flex", alignItems: "center", padding: "0 8px", background: INPUT_BG }}>{v}</span>
              </div>
            ))}
          </SheetShell>
        </AppWindow>
      )}
      <Rule t={t} at={12000} until={16300} label="Léelo entre líneas" style={{ left: 700, bottom: 110 }}>
        «Async-first» + «write clearly» = te van a preguntar cómo comunicas sin reuniones.
      </Rule>
      <Turn t={t} at={21000} min={4} />
    </div>
  );
}

// ── 07 · Anatomía del prompt ──────────────────────────────
function PromptSistema({ t }: SceneProps) {
  const blocks = [
    { k: "LA OFERTA", at: 5000, until: 10000, from: 2, to: 6, c: "#fff1b8" },
    { k: "TU PERSONAJE", at: 10000, until: 16000, from: 7, to: 10, c: "#dff3ff" },
    { k: "CÓMO LLEVAS LA ENTREVISTA", at: 16000, until: 22000, from: 11, to: 20, c: "#e7f6f3" },
    { k: "FIN DE LA ENTREVISTA", at: 22000, until: 28000, from: 21, to: 33, c: "#ffe1d6" },
  ];
  const lines = SYSTEM_PROMPT.split("\n");
  const scroll = t < 16000 ? 0 : t < 22000 ? 110 : 330;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={760} h={600} url="prompt-entrevistador-ia.md" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fbfaf6", padding: "14px 22px", overflow: "hidden" }}>
          <div style={{ transform: `translateY(${-track3(t, scroll)}px)`, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 11.2, lineHeight: 1.55, color: "#2a2838" }}>
            {lines.map((l, i) => {
              const b = blocks.find((x) => i >= x.from && i <= x.to && t >= x.at && t < x.until);
              return (
                <div key={i} style={{ minHeight: 10, padding: "0 6px", borderRadius: 4, background: b ? b.c : undefined, fontWeight: /^[A-ZÁÉÍÓÚ ]{6,}/.test(l) ? 800 : 400, opacity: inn(t, 200 + i * 60, 200) }}>
                  {l}
                </div>
              );
            })}
          </div>
        </div>
      </AppWindow>
      <div style={{ position: "absolute", left: 850, top: 40, width: 370, display: "grid", gap: 14 }}>
        {blocks.map((b, i) => {
          const on = t >= b.at && t < b.until;
          return (
            <div key={b.k} style={{ ...panel, position: "relative", padding: "16px 18px", ...rise(inn(t, b.at - 200, 500), 14), opacity: t >= b.at - 200 ? 1 : 0.15, ...ring(on) }}>
              <span style={{ display: "inline-block", width: 26, height: 26, borderRadius: 8, background: b.c, textAlign: "center", lineHeight: "26px", fontWeight: 900 }}>{i + 1}</span> <b style={{ fontSize: 15 }}>{b.k}</b>
              <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>
                {["Pegada entera: de ahí salen las preguntas y la rúbrica.", "Hiring manager, amable pero exigente, con poco tiempo.", "Una pregunta cada vez, 2 repreguntas, sin feedback hasta el final.", "Rúbrica con frase que justifica, 3 mejoras y tu peor respuesta reescrita."][i]}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Desplazamiento suave hacia un objetivo que cambia por tramos. */
function track3(t: number, target: number): number {
  const at = target === 0 ? 0 : target === 110 ? 16000 : 22000;
  const from = target === 0 ? 0 : target === 110 ? 0 : 110;
  return from + (target - from) * ease.inOut(prog(t, at, at + 900));
}

// ── 08 · Las tres reglas ──────────────────────────────────
function PromptReglas({ t }: SceneProps) {
  const rules = [
    { at: 4000, n: "1", h: "Termino con «listo»", b: "En voz, un silencio de dos segundos no es el final de tu respuesta.", demo: "…y por eso cambiamos el proceso. Listo." },
    { at: 9500, n: "2", h: "Ejemplo concreto", b: "Si respondes en general, te pide una vez real.", demo: "«Normalmente yo…» → «Give me a specific time.»" },
    { at: 14500, n: "3", h: "Te interrumpe a los 2 min", b: "Como una persona con prisa. Mejor aquí que en la real.", demo: "«Sorry to stop you there — what was the result?»" },
  ];
  const sending = t >= 19000;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 reglas que lo hacen <em>realista</em>
      </h2>
      {rules.map((r, i) => (
        <div key={r.n} style={{ ...panel, left: 60 + i * 395, top: 160, width: 370, height: 300, padding: 22, ...pop(inn(t, r.at, 600)), opacity: t >= r.at ? 1 : 0.12, ...ring(t >= r.at && t < r.at + 5000) }}>
          <b style={{ fontSize: 44, color: "#ffb4a0" }}>{r.n}</b>
          <b style={{ display: "block", fontSize: 21, marginTop: 4 }}>{r.h}</b>
          <p style={{ margin: "8px 0 0", fontSize: 14.5, lineHeight: 1.45, color: "#3d3950" }}>{r.b}</p>
          <div style={{ marginTop: 16, padding: "10px 14px", borderRadius: 12, background: "#eef4ff", fontSize: 14, lineHeight: 1.4 }}>{typed(r.demo, t, r.at + 800, 40)}</div>
        </div>
      ))}
      <div style={{ ...panel, left: 240, top: 500, width: 800, padding: "14px 20px", display: "flex", alignItems: "center", gap: 12, ...rise(inn(t, 19000, 500), 12) }}>
        <Glyph k="chatgpt" size={30} />
        <span style={{ flex: 1, fontSize: 13.5, color: "#555", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Vas a ser mi entrevistador o entrevistadora en una simulación realista por voz…</span>
        <span style={{ padding: "8px 16px", borderRadius: 999, background: sending ? GPT : "#ddd", color: "#fff", fontWeight: 700 }}>Enviar por texto ↑</span>
      </div>
      <Turn t={t} at={19500} min={4} />
    </div>
  );
}

// ── 09 · Empieza la entrevista por voz ────────────────────
function VozInicio({ t }: SceneProps) {
  const voice = t >= 6200;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="chatgpt.com/c/entrevista-lumora" style={rise(inn(t, 0, 600), 30)}>
        {!voice ? (
          <ChatShell input="Pregunta lo que quieras" voiceBtn={t >= 5000 ? { boxShadow: "0 0 0 4px #ffb547" } : undefined}>
            <UserMsg style={rise(inn(t, 200, 400), 8)}>Vas a ser mi entrevistador o entrevistadora en una simulación realista por voz. No eres mi coach durante la entrevista… [oferta de Lumora pegada]</UserMsg>
            <div style={{ fontSize: 13.5, lineHeight: 1.55, maxWidth: "80%", ...rise(inn(t, 1800, 400), 8) }}>{typed("Hi Dani, I'm Sam, I lead Customer Success at Lumora. Thanks for making the time today. To start: tell me a bit about yourself and what brings you to this role.", t, 2000, 60)}</div>
          </ChatShell>
        ) : (
          <VoiceScreen
            t={t}
            speaking={t < 15000 ? "ai" : t < 20000 ? "me" : "ai"}
            lines={[
              { who: "ai", text: "Hi Dani, I'm Sam, I lead Customer Success at Lumora. Tell me about yourself.", at: 10000 },
              { who: "me", text: "Sure. I've been a CSM in B2B SaaS for six years, now with a portfolio of 38 accounts… Listo.", at: 15500 },
              { who: "ai", text: "Thanks. Why remote, and why Lumora?", at: 20500 },
            ]}
          />
        )}
      </AppWindow>
      <Rule t={t} at={1000} until={6000} label="El truco" style={{ left: 760, bottom: 120 }}>
        Prompt por texto; entrevista por voz, en el mismo chat.
      </Rule>
      <Rule t={t} at={20000} until={24000} label="En el móvil" style={{ left: 80, bottom: 110 }}>
        El icono de voz, en la barra del mensaje.
      </Rule>
      <Cursor t={t} path={[[3500, [700, 400]], [5200, [1110, 590]]]} clicks={[5800]} hidden={t > 6200} />
    </div>
  );
}

// ── 10 · La repregunta ────────────────────────────────────
function VozRepregunta({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={760} h={600} url="chatgpt.com · Voz" style={rise(inn(t, 0, 600), 30)}>
        <VoiceScreen
          t={t}
          speaking={t < 5000 ? "me" : t < 8000 ? "ai" : t < 11000 ? "me" : t < 14000 ? "ai" : t < 16500 ? "me" : "ai"}
          lines={[
            { who: "me", text: "…and I improved retention in my portfolio a lot. Listo.", at: 300 },
            { who: "ai", text: "How much exactly? From what to what?", at: 5600 },
            { who: "me", text: "Gross retention went from 86% to 93% in a year. Listo.", at: 8200 },
            { who: "ai", text: "What did you do yourself, not the team?", at: 11200 },
            { who: "me", text: "I set up a health score and called every red account in week one… Listo.", at: 14200 },
            { who: "ai", text: "Next one: how do you keep people updated when nobody asks?", at: 16800 },
          ]}
        />
      </AppWindow>
      <div style={{ position: "absolute", left: 850, top: 40, width: 370, display: "grid", gap: 14 }}>
        {[
          { at: 5500, h: "Repregunta 1 · la cifra", b: "«Mejoré mucho» → «de 86 % a 93 %». Sin cifra no hay evidencia." },
          { at: 11000, h: "Repregunta 2 · tu papel", b: "«¿Qué hiciste tú?» Si dices «nosotros», no puntúa." },
          { at: 16500, h: "Pregunta de remoto", b: "Busca hábitos y herramientas, no buenas intenciones." },
          { at: 21500, h: "6–8 preguntas · ~25 min", b: "Lo que dura una ronda real con hiring manager." },
        ].map((c) => (
          <div key={c.h} style={{ ...panel, position: "relative", padding: "14px 18px", ...rise(inn(t, c.at, 500), 14), opacity: t >= c.at ? 1 : 0.12, ...ring(t >= c.at && t < c.at + 5000) }}>
            <b style={{ fontSize: 15.5 }}>{c.h}</b>
            <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>{c.b}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 11 · Grabarte con OBS ─────────────────────────────────
function Grabar({ t }: SceneProps) {
  const rec = t >= 5500;
  const secs = rec ? Math.floor((t - 5500) / 1000) : 0;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="OBS Studio" dark style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: OBS, color: "#e8e8f0", fontSize: 12.5 }}>
          <div style={{ position: "absolute", left: 20, top: 16, right: 20, height: 360, borderRadius: 6, background: "#111", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 35%, #3b4a63, #151a24 70%)" }} />
            <div style={{ position: "absolute", left: "50%", top: 70, width: 130, height: 130, marginLeft: -65, borderRadius: "50%", background: "#c58f6b", opacity: inn(t, 600, 500) }} />
            <div style={{ position: "absolute", left: "50%", top: 210, width: 300, height: 180, marginLeft: -150, borderRadius: "140px 140px 0 0", background: "#2f5f7a", opacity: inn(t, 600, 500) }} />
            {t >= 10000 && t < 15500 && (
              <>
                <i style={{ position: "absolute", left: 0, right: 0, top: 135, height: 1, background: "#ffb547" }} />
                <span style={{ position: "absolute", right: 12, top: 118, color: "#ffb547", fontWeight: 800 }}>ojos ≈ 1/3 superior</span>
                <span style={{ position: "absolute", left: 12, top: 12, color: "#ffb547", fontWeight: 800 }}>☀ luz de frente</span>
              </>
            )}
            {rec && (
              <span style={{ position: "absolute", left: 12, bottom: 12, padding: "4px 10px", borderRadius: 6, background: "rgba(228,70,47,.9)", color: "#fff", fontWeight: 800 }}>
                ● REC {String(Math.floor(secs / 60)).padStart(2, "0")}:{String(secs % 60).padStart(2, "0")}
              </span>
            )}
          </div>
          <div style={{ position: "absolute", left: 20, right: 20, bottom: 16, height: 170, display: "grid", gridTemplateColumns: "1fr 1fr 1.4fr 1fr", gap: 10 }}>
            <div style={{ background: "#1c1c24", borderRadius: 6, padding: 10 }}>
              <b>Escenas</b>
              <div style={{ marginTop: 8, padding: "4px 8px", background: "#3a3a4a", borderRadius: 4 }}>Entrevista</div>
            </div>
            <div style={{ background: "#1c1c24", borderRadius: 6, padding: 10, boxShadow: t >= 1000 && t < 5000 ? "0 0 0 2px #ffb547" : undefined }}>
              <b>Fuentes</b>
              {t >= 1500 && <div style={{ marginTop: 8, padding: "4px 8px", background: "#3a3a4a", borderRadius: 4, ...pop(inn(t, 1500, 300)) }}>📷 Dispositivo de captura de vídeo</div>}
              <div style={{ marginTop: 6, color: "#9a9ab0" }}>＋ − ⚙</div>
            </div>
            <div style={{ background: "#1c1c24", borderRadius: 6, padding: 10, boxShadow: t >= 3000 && t < 5000 ? "0 0 0 2px #ffb547" : undefined }}>
              <b>Mezclador de audio</b>
              {["Mic/Aux", "Audio del escritorio"].map((m, i) => (
                <div key={m} style={{ marginTop: 10 }}>
                  <small>{m}</small>
                  <div style={{ height: 8, borderRadius: 4, background: "#333", overflow: "hidden" }}>
                    <i style={{ display: "block", height: 8, width: `${(i === 0 ? 40 + Math.abs(Math.sin(t / 150)) * 40 : 20 + Math.abs(Math.sin(t / 230)) * 30) * inn(t, 3000, 300)}%`, background: "linear-gradient(90deg,#4caf50,#ffeb3b)" }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background: "#1c1c24", borderRadius: 6, padding: 10, display: "grid", gap: 8, alignContent: "start" }}>
              <b>Controles</b>
              <span style={{ padding: "6px 10px", borderRadius: 4, background: rec ? "#e4462f" : "#3a3a4a", textAlign: "center", fontWeight: 700, boxShadow: t >= 4500 && t < 6000 ? "0 0 0 2px #ffb547" : undefined }}>{rec ? "Detener grabación" : "Iniciar grabación"}</span>
              <span style={{ padding: "6px 10px", borderRadius: 4, background: "#3a3a4a", textAlign: "center" }}>Ajustes</span>
            </div>
          </div>
        </div>
      </AppWindow>
      <Toast t={t} at={6500} until={9800} x={470} y={470} tone="ok">
        Se guarda en tu ordenador: Vídeos › 2026-12-04 18-02-11.mkv
      </Toast>
      <Cursor t={t} path={[[800, [600, 300]], [1300, [430, 560]], [2800, [620, 590]], [4600, [1050, 515]]]} clicks={[1500, 5400]} hidden={t > 7000} />
      <Turn t={t} at={15500} min={8} />
    </div>
  );
}

// ── 12 · La rúbrica de la IA ──────────────────────────────
function RubricaIa({ t }: SceneProps) {
  const s = SESSIONS[0];
  const n = nota(s);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="chatgpt.com/c/entrevista-lumora" style={rise(inn(t, 0, 600), 30)}>
        <ChatShell input={t < 2500 ? <span>{typed("FIN DE LA ENTREVISTA. Dame la evaluación por escrito con el formato A–E…", t, 300, 40)}<Caret t={t} /></span> : "Pregunta lo que quieras"}>
          {t >= 2600 && <UserMsg style={rise(inn(t, 2600, 300), 6)}>FIN DE LA ENTREVISTA. Dame la evaluación por escrito con el formato A–E de tus instrucciones…</UserMsg>}
          {t >= 4000 && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 330px", gap: 16 }}>
              <div style={{ border: "1px solid #e5e5e5", borderRadius: 12, overflow: "hidden", fontSize: 12.5 }}>
                <div style={{ display: "grid", gridTemplateColumns: "110px 70px 1fr", background: "#f6f6f6", fontWeight: 800, padding: "8px 10px" }}>
                  <span>Criterio</span>
                  <span>Nota</span>
                  <span>Frase que lo justifica</span>
                </div>
                {CRIT.map((c, i) => (
                  <div key={c} style={{ display: "grid", gridTemplateColumns: "110px 70px 1fr", padding: "9px 10px", borderTop: "1px solid #eee", background: t >= 11000 && t < 16000 ? "#fffaf0" : undefined, ...rise(inn(t, 5800 + i * 600, 300), 6) }}>
                    <b>{c}</b>
                    <b style={{ color: s[i] <= 2 ? BAD : "#b45309" }}>{s[i]} / 5</b>
                    <span style={{ color: "#444" }}>{JUSTIFY[i]}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gap: 10, alignContent: "start" }}>
                <div style={{ border: "1px solid #e5e5e5", borderRadius: 12, padding: 14, ...pop(inn(t, 16000, 500)) }}>
                  <small style={{ color: MUTED, fontWeight: 700 }}>B · Nota ponderada</small>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <b style={{ fontSize: 44 }}>{t >= 16000 ? count(t, 16000, 17500, 0, n) : 0}</b>
                    <span style={{ color: MUTED }}>/ 100</span>
                    <Tag tone="warn" style={{ fontSize: 13 }}>Dudoso</Tag>
                  </div>
                  <small style={{ color: "#444" }}>Sin cifras hasta que se piden; respuestas de 2–3 min.</small>
                </div>
                <div style={{ border: "1px solid #e5e5e5", borderRadius: 12, padding: 14, fontSize: 12.5, lineHeight: 1.45, ...pop(inn(t, 21000, 500)) }}>
                  <small style={{ color: MUTED, fontWeight: 700 }}>D · Tu respuesta más floja, reescrita</small>
                  <div style={{ marginTop: 6 }}>{typed("«Every Friday I send a five-line written update: what I closed, what's at risk and what I need. With Product in [city], it replaced a weekly 45-minute call…»", t, 21400, 45)}</div>
                </div>
              </div>
            </div>
          )}
        </ChatShell>
      </AppWindow>
      <Rule t={t} at={21500} until={26000} label="La regla" style={{ left: 120, bottom: 70 }}>
        Si falta un dato, [CORCHETES]. No inventa cifras.
      </Rule>
    </div>
  );
}

// ── 13 · La rúbrica en la hoja ────────────────────────────
function RubricaHoja({ t }: SceneProps) {
  const weak = (s: number[]) => CRIT[s.indexOf(Math.min(...s))];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="simulador-entrevistas.xlsx · Sesiones" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Sesiones" cell={t < 5000 ? "C5" : t < 10500 ? "H5" : "I5"} formula={t < 5000 ? "2" : t < 10500 ? '=IF(COUNT(C5:G5)<5;"";ROUND(SUMPRODUCT(C5:G5;$C$4:$G$4)/5;0))' : '=IF(H5="";"";INDEX($C$3:$G$3;MATCH(MIN(C5:G5);C5:G5;0)))'}>
          <div style={{ display: "grid", gridTemplateColumns: "34px 110px repeat(5, 110px) 120px 170px 1fr", fontSize: 13.5 }}>
            {["", "Sesión", ...CRIT, "Nota /100", "Criterio más flojo", "Objetivo"].map((h, i) => (
              <span key={i} style={th({ justifyContent: i > 1 ? "center" : "flex-start" })}>
                {h}
              </span>
            ))}
            <span style={td({ color: "#9a96ad", background: "#faf9fd" })}>4</span>
            <span style={td({ justifyContent: "flex-start", color: MUTED })}>Peso</span>
            {PESOS.map((p, i) => (
              <span key={i} style={td({ fontWeight: 700, background: t >= 5000 && t < 10500 ? "#fff1b8" : CALC_BG })}>
                {p}
              </span>
            ))}
            <span style={td()} />
            <span style={td()} />
            <span style={td()} />
            {SESSIONS.slice(0, 1).map((s, ri) => (
              <div key={ri} style={{ display: "contents" }}>
                <span style={td({ color: "#9a96ad", background: "#faf9fd" })}>5</span>
                <span style={td({ justifyContent: "flex-start", fontWeight: 700, background: INPUT_BG })}>S1 · 04/12</span>
                {s.map((x, ci) => (
                  <span key={ci} style={td({ fontWeight: 800, background: INPUT_BG, ...pop(inn(t, 1200 + ci * 250, 300)) })}>
                    {t >= 1200 + ci * 250 ? x : ""}
                  </span>
                ))}
                <span style={td({ fontWeight: 900, fontSize: 18, background: CALC_BG, color: "#b45309" })}>{t >= 6500 ? count(t, 6500, 8000, 0, nota(s)) : ""}</span>
                <span style={td({ fontWeight: 800, background: t >= 10500 ? "#fdecea" : CALC_BG, color: BAD })}>{t >= 10500 ? weak(s) : ""}</span>
                <span style={td({ justifyContent: "flex-start", background: INPUT_BG, fontSize: 12.5 })}>{t >= 12000 ? typed("Una cifra en cada respuesta", t, 12000, 30) : ""}</span>
              </div>
            ))}
            {[2, 3, 4, 5].map((k) => (
              <div key={k} style={{ display: "contents" }}>
                <span style={td({ color: "#9a96ad", background: "#faf9fd" })}>{4 + k}</span>
                <span style={td({ justifyContent: "flex-start", background: INPUT_BG, color: MUTED })}>S{k}</span>
                {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
                  <span key={c} style={td({ background: c < 5 || c === 7 ? INPUT_BG : CALC_BG })} />
                ))}
              </div>
            ))}
          </div>
          <div style={{ position: "absolute", left: 30, bottom: 20, display: "flex", gap: 14, ...rise(inn(t, 15500, 500), 10) }}>
            <Tag tone="info" style={{ fontSize: 13, padding: "6px 12px" }}>La IA orienta</Tag>
            <Tag tone="ok" style={{ fontSize: 13, padding: "6px 12px" }}>Tu grabación es la prueba</Tag>
          </div>
        </SheetShell>
      </AppWindow>
      <Turn t={t} at={19500} min={4} />
    </div>
  );
}

// ── 14 · Yoodli ───────────────────────────────────────────
function Yoodli({ t }: SceneProps) {
  const e = EXPR[0];
  const words = "So, um, I've been a CSM for, like, six years and, um, basically I, you know, I own a portfolio of, um, 38 accounts and, like…".split(" ");
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.yoodli.ai · Análisis" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f7f5ff", color: INK, display: "flex" }}>
          <aside style={{ width: 200, background: "#fff", borderRight: "1px solid #ece8ff", padding: 16, display: "grid", gap: 10, alignContent: "start", fontSize: 13 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800 }}>
              <Glyph k="yoodli" size={24} /> Yoodli
            </span>
            {["Inicio", "Roleplays", "Subir grabación", "Progreso"].map((x) => (
              <span key={x} style={{ padding: "6px 8px", borderRadius: 8, background: x === "Subir grabación" ? "#ece8ff" : undefined, fontWeight: x === "Subir grabación" ? 700 : 500 }}>
                {x}
              </span>
            ))}
            <div style={{ marginTop: 10, padding: 10, borderRadius: 10, background: t >= 5000 && t < 15000 ? "#fff4dc" : "#f7f5ff", fontSize: 12, lineHeight: 1.4 }}>
              <b>Starter</b>: {t >= 10500 ? "4" : "5"} de 5 sesiones
              <br />
              <span style={{ color: MUTED }}>Subir grabaciones: Pro</span>
            </div>
          </aside>
          <div style={{ flex: 1, padding: 20, display: "grid", gridTemplateRows: "auto auto 1fr", gap: 14, minWidth: 0 }}>
            <b style={{ fontSize: 18 }}>Sesión 1 · «Tell me about yourself» · 2:35</b>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
              {[
                { k: "Muletillas", v: `${es1(e.m)}/min`, bad: true, at: 15500 },
                { k: "Ritmo", v: `${e.w} ppm`, bad: true, at: 16500 },
                { k: "Pausas", v: "Pocas", bad: false, at: 17500 },
              ].map((m) => (
                <div key={m.k} style={{ background: "#fff", borderRadius: 14, padding: 16, border: `2px solid ${t >= m.at ? (m.bad ? "#ffb4a0" : "#ece8ff") : "#ece8ff"}`, ...pop(inn(t, m.at, 500)) }}>
                  <small style={{ color: MUTED, fontWeight: 700 }}>{m.k}</small>
                  <b style={{ display: "block", fontSize: 30, color: m.bad ? BAD : INK }}>{t >= m.at ? m.v : "—"}</b>
                </div>
              ))}
            </div>
            <div style={{ background: "#fff", borderRadius: 14, padding: 16, fontSize: 15, lineHeight: 1.8 }}>
              <small style={{ color: MUTED, fontWeight: 700 }}>Transcripción con muletillas marcadas</small>
              <div>
                {words.map((w, i) => {
                  const filler = /^(um,?|like,?|basically|you|know,?|So,)$/.test(w);
                  return (
                    <span key={i} style={{ background: filler && t >= 15800 ? "#ffe1d6" : undefined, color: filler && t >= 15800 ? BAD : undefined, borderRadius: 4, padding: "0 2px", opacity: inn(t, 1000 + i * 70, 200) }}>
                      {w}{" "}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </AppWindow>
      <Rule t={t} at={10500} until={15300} label="Truco" style={{ left: 700, bottom: 110 }}>
        5 sesiones gratis: úsalas en la S1 y la S5. Antes y después.
      </Rule>
      <Toast t={t} at={21000} until={24500} x={480} y={566} tone="ok">
        ✓ Apuntado en la pestaña Expresión
      </Toast>
    </div>
  );
}

// ── 15 · El Entrenador de discursos de PowerPoint ─────────
function SpeakerCoach({ t }: SceneProps) {
  const report = t >= 10000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="powerpoint.cloud.microsoft · Ensayar con el entrenador" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f3f2f1", color: "#252423", fontSize: 13 }}>
          <div style={{ display: "flex", gap: 18, alignItems: "center", padding: "8px 18px", background: PPT, color: "#fff" }}>
            <Glyph k="ppt" size={22} />
            <b>Ensayo pregunta 2</b>
            <span style={{ marginLeft: 20, display: "flex", gap: 14, fontSize: 12.5 }}>
              {["Inicio", "Insertar", "Diseño", "Presentación", "Revisar"].map((x) => (
                <span key={x} style={{ fontWeight: x === "Presentación" ? 800 : 400, borderBottom: x === "Presentación" ? "2px solid #fff" : undefined }}>
                  {x}
                </span>
              ))}
            </span>
          </div>
          <div style={{ display: "flex", gap: 10, padding: "8px 18px", background: "#fff", borderBottom: "1px solid #e1dfdd" }}>
            {["Desde el principio", "Ensayar con el entrenador", "Grabar"].map((x, i) => (
              <span key={x} style={{ padding: "5px 12px", borderRadius: 4, border: "1px solid #e1dfdd", background: i === 1 && t >= 5000 ? "#fde7e1" : "#fff", fontWeight: i === 1 ? 700 : 400, boxShadow: i === 1 && t >= 5000 && t < 7000 ? `0 0 0 2px ${PPT}` : undefined }}>
                {x}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", gap: 18, padding: 18 }}>
            <div style={{ flex: 1, aspectRatio: "16/9", background: "#fff", borderRadius: 4, boxShadow: "0 2px 8px rgba(0,0,0,.08)", display: "grid", placeItems: "center", padding: 30, textAlign: "center" }}>
              <b style={{ fontSize: 26, lineHeight: 1.3 }}>How do you keep people updated when nobody asks?</b>
            </div>
            <div style={{ width: 360, background: "#fff", borderRadius: 6, padding: 16, boxShadow: "0 2px 8px rgba(0,0,0,.08)", opacity: report ? 1 : 0.2, ...rise(inn(t, 10000, 500), 10) }}>
              <b style={{ fontSize: 16 }}>Informe del ensayo</b>
              {[
                ["Ritmo", "Un poco rápido", "warn"],
                ["Muletillas", "«bueno» ×4 · «o sea» ×3", "bad"],
                ["Lenguaje repetitivo", "«siempre» ×5", "warn"],
                ["Duración", "1:48", "ok"],
              ].map(([k, v, tone], i) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #eee", ...rise(inn(t, 10500 + i * 500, 300), 6) }}>
                  <span>{k}</span>
                  <Tag tone={tone as "ok"}>{v}</Tag>
                </div>
              ))}
              <small style={{ display: "block", marginTop: 10, color: MUTED }}>Gratis, sin límite de ensayos. Entiende español e inglés.</small>
            </div>
          </div>
        </div>
      </AppWindow>
      <Cursor t={t} path={[[3500, [700, 300]], [4800, [330, 158]]]} clicks={[5200]} hidden={t > 7000} />
      <Rule t={t} at={15500} until={22000} label="Truco" style={{ left: 120, bottom: 80 }}>
        La misma respuesta, tres veces seguidas. La tercera ya suena tuya.
      </Rule>
    </div>
  );
}

// ── 16 · Interview Warmup ─────────────────────────────────
function Warmup({ t }: SceneProps) {
  const fields = ["Data Analytics", "E-commerce", "IT Support", "Project Management", "UX Design", "General"];
  const answer = t >= 5000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="grow.google/interview-warmup" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#202124", padding: "26px 36px", fontSize: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Glyph k="warmup" size={28} />
            <b style={{ fontSize: 18 }}>Interview Warmup</b>
            <small style={{ marginLeft: 8, color: "#5f6368" }}>Grow with Google</small>
          </div>
          {!answer ? (
            <div style={{ marginTop: 24 }}>
              <b style={{ fontSize: 22 }}>Choose a field to practise</b>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 16 }}>
                {fields.map((f, i) => (
                  <span key={f} style={{ padding: "12px 18px", borderRadius: 12, border: `2px solid ${f === "Project Management" && t >= 3000 ? GOO : "#dadce0"}`, fontWeight: 600, ...pop(inn(t, 600 + i * 150, 300)) }}>
                    {f}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 20, marginTop: 18 }}>
              <div>
                <small style={{ color: GOO, fontWeight: 800 }}>QUESTION 3 OF 5 · BACKGROUND</small>
                <b style={{ display: "block", fontSize: 20, margin: "6px 0 12px" }}>Tell me about a time you had to manage competing priorities.</b>
                <div style={{ padding: 14, borderRadius: 12, background: "#f8f9fa", lineHeight: 1.6, minHeight: 150 }}>
                  {typed("Last quarter I had three onboardings starting the same week and a renewal at risk. I ranked them by revenue and risk, moved one kickoff by two days with the client's agreement, and sent a written plan to my manager…", t, 5600, 45)}
                </div>
              </div>
              <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
                <div style={{ padding: 14, borderRadius: 12, border: "1px solid #dadce0", ...pop(inn(t, 10000, 400)) }}>
                  <b>Talking points</b>
                  {["Experience", "Lessons learned", "Skills"].map((x, i) => (
                    <div key={x} style={{ display: "flex", gap: 8, marginTop: 8, ...rise(inn(t, 10300 + i * 300, 300), 6) }}>
                      <span style={{ color: i < 2 ? "#188038" : "#9aa0a6" }}>{i < 2 ? "●" : "○"}</span> {x}
                    </div>
                  ))}
                </div>
                <div style={{ padding: 14, borderRadius: 12, border: "1px solid #dadce0", ...pop(inn(t, 11500, 400)) }}>
                  <b>Most used words</b>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
                    {["priorities ×3", "client ×3", "basically ×2"].map((x, i) => (
                      <span key={x} style={{ padding: "4px 10px", borderRadius: 999, background: i === 2 ? "#fce8e6" : "#e8f0fe", color: i === 2 ? "#c5221f" : GOO, fontWeight: 700, fontSize: 12.5 }}>
                        {x}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </AppWindow>
      <Rule t={t} at={14500} until={18000} label="Ojo" style={{ left: 120, bottom: 70 }}>
        Desde España puede redirigir a la portada de Grow with Google. Si te pasa, salta este paso.
      </Rule>
      <Cursor t={t} path={[[1500, [600, 400]], [2800, [610, 196]]]} clicks={[3000]} hidden={t > 5000} />
      <Turn t={t} at={18000} min={4} />
    </div>
  );
}

// ── 17 · Las 10 preguntas de remoto ───────────────────────
function PreguntasRemoto({ t }: SceneProps) {
  const at = [5000, 6500, 8000, 11000, 12500, 14000, 17000, 18300, 19600, 20900];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Las 10 que salen <em>siempre</em> en remoto
      </h2>
      {REMOTE_QUESTIONS.map((q, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        return (
          <div key={q.q} style={{ ...panel, left: 60 + col * 590, top: 140 + row * 92, width: 570, height: 80, padding: "10px 16px", display: "flex", gap: 12, alignItems: "center", ...rise(inn(t, at[i], 400), 10), opacity: t >= at[i] ? 1 : 0.1 }}>
            <b style={{ fontSize: 24, color: "#ffb4a0", width: 34 }}>{String(i + 1).padStart(2, "0")}</b>
            <span style={{ flex: 1, minWidth: 0 }}>
              <b style={{ fontSize: 14.5, lineHeight: 1.3, display: "block" }}>{q.q}</b>
              <small style={{ color: t >= 22500 ? "#0b7a6b" : MUTED, fontWeight: t >= 22500 ? 700 : 400 }}>{t >= 22500 ? `Mide: ${q.mide}` : q.en}</small>
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ── 18 · De respuesta floja a fuerte ──────────────────────
function RespuestaModelo({ t }: SceneProps) {
  const parts = [
    { k: "H · Hábito", txt: "Cada viernes envío un update escrito de cinco líneas: qué cerré, qué está en riesgo y qué necesito.", at: 11000, c: "#fff1b8" },
    { k: "E · Ejemplo", txt: "Con 38 cuentas y Producto en Bangalore, ese update sustituyó una reunión semanal de 45 minutos.", at: 13500, c: "#dff3ff" },
    { k: "R · Razón", txt: "En remoto, el silencio se lee como problema.", at: 16500, c: "#e7f6f3" },
    { k: "R · Recurso", txt: "Plantilla en Notion y, si es visual, un Loom de dos minutos.", at: 18500, c: "#ffe1d6" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 520, height: 260, padding: 24, ...rise(inn(t, 0, 500), 20), opacity: t >= 11000 ? 0.55 : 1 }}>
        <Tag tone="bad">✕ Respuesta floja · Remoto 2/5</Tag>
        <p style={{ margin: "14px 0 0", fontSize: 17, lineHeight: 1.5 }}>«{typed(WEAK_ANSWER, t, 400, 70)}»</p>
      </div>
      <div style={{ ...panel, left: 60, top: 340, width: 520, height: 300, padding: 24, ...rise(inn(t, 5500, 500), 20) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>LA FÓRMULA PARA REMOTO</small>
        <b style={{ display: "block", fontSize: 40, letterSpacing: ".1em", margin: "6px 0 10px" }}>H · E · R · R</b>
        {["Hábito: qué haces siempre", "Ejemplo: una vez concreta, con cifra", "Razón: qué evita o qué permite", "Recurso: la herramienta o plantilla"].map((x, i) => (
          <div key={x} style={{ fontSize: 15, marginTop: 6, ...rise(inn(t, 6200 + i * 500, 300), 6) }}>
            {x}
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 620, top: 50, width: 600, height: 590, padding: 24, ...rise(inn(t, 10500, 500), 20) }}>
        <Tag tone="ok">✓ Respuesta fuerte · Remoto 5/5 (caso inventado)</Tag>
        <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
          {parts.map((p) => (
            <div key={p.k} style={{ padding: "12px 14px", borderRadius: 12, background: t >= p.at ? p.c : "#f6f5fb", ...rise(inn(t, p.at, 400), 8), opacity: t >= p.at ? 1 : 0.2 }}>
              <b style={{ fontSize: 13 }}>{p.k}</b>
              <div style={{ fontSize: 15.5, lineHeight: 1.45, marginTop: 4 }}>{p.txt}</div>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 14, color: MUTED }}>{STRONG_ANSWER.split(" ").length} palabras · unos 35 segundos en voz alta</small>
      </div>
      <Turn t={t} at={21000} min={3} />
    </div>
  );
}

// ── 19 · El progreso en cinco sesiones ────────────────────
function Progreso({ t }: SceneProps) {
  const notes = SESSIONS.map(nota);
  const X = (i: number) => 80 + i * 120;
  const Y = (v: number) => 330 - v * 3;
  const pts = notes.map((n, i) => `${X(i)},${Y(n)}`).join(" ");
  const len = prog(t, 5000, 9500);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 700, height: 580, padding: 24, ...rise(inn(t, 0, 500), 20) }}>
        <small style={{ color: XL, fontWeight: 800, letterSpacing: ".08em" }}>HOJA · SESIONES · NOTA PONDERADA</small>
        <svg width="650" height="400" viewBox="0 0 650 400" style={{ marginTop: 10 }} aria-hidden>
          {[25, 50, 75, 100].map((v) => (
            <g key={v}>
              <path d={`M60 ${Y(v)}H620`} stroke={v === 75 ? "#ffb547" : LINE} strokeWidth={v === 75 ? 2 : 1} strokeDasharray={v === 75 ? "6 6" : undefined} />
              <text x={30} y={Y(v) + 4} fontSize="12" fill={MUTED}>
                {v}
              </text>
            </g>
          ))}
          <text x={560} y={Y(75) - 8} fontSize="12" fill="#b45309" fontWeight="700">
            objetivo 75
          </text>
          <polyline points={pts} fill="none" stroke={OK} strokeWidth="4" strokeDasharray="1000" strokeDashoffset={1000 * (1 - len)} />
          {notes.map((n, i) => (
            <g key={i} style={{ opacity: inn(t, 5000 + i * 900, 300) }}>
              <circle cx={X(i)} cy={Y(n)} r="8" fill={n >= 75 ? OK : "#ffb547"} />
              <text x={X(i)} y={Y(n) - 16} textAnchor="middle" fontSize="16" fontWeight="800" fill={INK}>
                {n}
              </text>
              <text x={X(i)} y={370} textAnchor="middle" fontSize="13" fill={MUTED}>
                S{i + 1}
              </text>
            </g>
          ))}
        </svg>
        <small style={{ color: MUTED }}>Cifras del caso de ejemplo (inventado).</small>
      </div>
      <div style={{ ...panel, left: 790, top: 50, width: 430, height: 340, padding: 22, ...rise(inn(t, 10500, 500), 20) }}>
        <small style={{ color: YOO, fontWeight: 800, letterSpacing: ".08em" }}>PESTAÑA EXPRESIÓN</small>
        {[
          ["Muletillas/min", es1(EXPR[0].m), es1(EXPR[4].m)],
          ["Palabras/min", String(EXPR[0].w), String(EXPR[4].w)],
          ["Respuesta media", "2:35", "1:30"],
        ].map(([k, a, b], i) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 0", borderBottom: `1px solid ${LINE}`, ...rise(inn(t, 11000 + i * 600, 400), 8) }}>
            <span style={{ flex: 1, fontSize: 15 }}>{k}</span>
            <b style={{ color: BAD, fontSize: 20 }}>{a}</b>
            <span style={{ color: MUTED }}>→</span>
            <b style={{ color: OK, fontSize: 24 }}>{b}</b>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 790, top: 420, width: 430, height: 210, padding: 22, ...rise(inn(t, 16000, 500), 20) }}>
        <b style={{ fontSize: 17 }}>Una mejora por sesión</b>
        {["S1 → Evidencia: una cifra por respuesta", "S2 → Remoto: fórmula HERR", "S3 → Claridad: 90 segundos", "S4 → Estructura: resultado antes"].map((x, i) => (
          <div key={x} style={{ fontSize: 14, marginTop: 7, ...rise(inn(t, 16400 + i * 400, 300), 6) }}>
            {x}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 20 · Trucos para que apriete ──────────────────────────
function Trucos({ t }: SceneProps) {
  const cards = [
    { at: 4000, h: "«Más difícil»", b: "Sube el nivel: más repreguntas y menos paciencia.", say: "Make it harder." },
    { at: 9000, h: "Cambia de personaje", b: "Recruiter, hiring manager o panel técnico: tres rondas, tres prompts.", say: "Now you are the recruiter screen." },
    { at: 14500, h: "Practica en inglés", b: "Si la oferta es internacional, alguna ronda será en inglés.", say: "Switch to English, please." },
    { at: 19000, h: "Cámara encendida", b: "La última sesión, como si fuera Zoom: mirada, luz y fondo.", say: "Final dress rehearsal." },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        4 trucos para que <em>apriete</em>
      </h2>
      {cards.map((c, i) => (
        <div key={c.h} style={{ ...panel, left: 60 + (i % 2) * 590, top: 150 + Math.floor(i / 2) * 230, width: 570, height: 205, padding: 22, ...pop(inn(t, c.at, 600)), opacity: t >= c.at ? 1 : 0.1, ...ring(t >= c.at && t < c.at + 4500) }}>
          <b style={{ fontSize: 22 }}>{c.h}</b>
          <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.45, color: "#3d3950" }}>{c.b}</p>
          <div style={{ marginTop: 14, display: "inline-flex", gap: 8, alignItems: "center", padding: "8px 14px", borderRadius: 999, background: "#eef4ff", fontSize: 14 }}>
            🎙 «{typed(c.say, t, c.at + 700, 30)}»
          </div>
        </div>
      ))}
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
          4 errores que hacen <em>inútil</em> el simulador
        </>
      }
      cards={[
        { at: 3500, title: "Prompt sin oferta", fix: "Pega la oferta entera", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Hazme una entrevista de trabajo»</span>, good: <span style={{ fontSize: 13.5 }}>Prompt + oferta + personaje + rúbrica</span> },
        { at: 8500, title: "Feedback a cada paso", fix: "Rúbrica solo al final", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«¡Muy buena respuesta! Un consejo…»</span>, good: <span style={{ fontSize: 13.5 }}>«Entiendo. Siguiente pregunta…»</span> },
        { at: 13500, title: "Fiarte de la nota", fix: "Tu grabación manda", bad: <b style={{ fontSize: 34, color: BAD }}>95/100</b>, good: <span style={{ fontSize: 13.5 }}>Nota de la IA + muletillas medidas + hoja</span> },
        { at: 19000, title: "Memorizar frases", fix: "Estructura y cifras", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Respuesta recitada, palabra por palabra</span>, good: <span style={{ fontSize: 13.5 }}>Hábito · ejemplo · razón · recurso + tu cifra</span> },
      ]}
    />
  );
}

// ── 22 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 0, x: 60, y: 110, title: "Chat del entrevistador", body: <span>Prompt con la oferta de Lumora · sesión 1 completa · transcripción guardada</span>, k: "chatgpt" as GlyphKind },
    { at: 4500, x: 660, y: 110, title: "Grabación y expresión", body: <span>Vídeo de 24 min · {es1(EXPR[0].m)} muletillas/min · {EXPR[0].w} ppm</span>, k: "obs" as GlyphKind },
    { at: 9000, x: 60, y: 350, title: "Hoja · Sesiones", body: <span><b style={{ fontSize: 30 }}>44</b>/100 · criterio más flojo: <Tag tone="bad">Estructura</Tag></span>, k: "sheets" as GlyphKind },
    { at: 13500, x: 660, y: 350, title: "Preguntas de remoto", body: <span>3 respuestas con HERR · 60–120 s · plan de 7 sesiones listo para el calendario</span>, k: "sheets" as GlyphKind },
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
      <Turn t={t} at={17500} min={3} />
    </div>
  );
}

// ── 23 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Entrevistador de IA con tu oferta, sesión 1 grabada y puntuada"],
        ["El kit", "Hoja, prompt, banco de preguntas, guion, plan y rúbrica A4"],
        ["Checklist", "Oferta, prompt, voz, grabación, rúbrica, muletillas y plan"],
      ]}
      next="Tu banco de 12 historias STAR"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  oferta: Oferta,
  "prompt-sistema": PromptSistema,
  "prompt-reglas": PromptReglas,
  "voz-inicio": VozInicio,
  "voz-repregunta": VozRepregunta,
  grabar: Grabar,
  "rubrica-ia": RubricaIa,
  "rubrica-hoja": RubricaHoja,
  yoodli: Yoodli,
  "speaker-coach": SpeakerCoach,
  warmup: Warmup,
  "preguntas-remoto": PreguntasRemoto,
  "respuesta-modelo": RespuestaModelo,
  progreso: Progreso,
  trucos: Trucos,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};

// ══════════════════════════════════════════════════════════
//  Piezas comunes de la escena
// ══════════════════════════════════════════════════════════

type GlyphKind = "chatgpt" | "gemini" | "claude" | "yoodli" | "ppt" | "warmup" | "obs" | "loom" | "qt" | "sheets";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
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
    case "claude":
      return tile("#f6efe6", <path d="M20 8v24M8 20h24M11.5 11.5l17 17M28.5 11.5l-17 17" stroke="#d97757" strokeWidth="3" strokeLinecap="round" />);
    case "yoodli":
      return tile("#efeaff", <path d="M8 22c2-6 4-6 6 0s4 6 6 0 4-6 6 0 4 6 6 0" stroke={YOO} strokeWidth="3" fill="none" strokeLinecap="round" />);
    case "ppt":
      return tile(
        "#fde7e1",
        <>
          <rect x="8" y="10" width="24" height="18" rx="3" fill={PPT} />
          <path d="M20 28v5M14 33h12" stroke={PPT} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="20" cy="19" r="4" fill="#fff" />
        </>,
      );
    case "warmup":
      return tile(
        "#e8f0fe",
        <>
          <rect x="15" y="7" width="10" height="16" rx="5" fill={GOO} />
          <path d="M11 19a9 9 0 0 0 18 0M20 28v5" stroke={GOO} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </>,
      );
    case "obs":
      return tile(
        "#26262f",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke="#e8e8f0" strokeWidth="2.4" />
          <circle cx="20" cy="20" r="4.5" fill="#e4462f" />
        </>,
      );
    case "loom":
      return tile("#f1edff", <path d="M20 7v8M20 25v8M7 20h8M25 20h8M11 11l5.5 5.5M23.5 23.5L29 29M29 11l-5.5 5.5M16.5 23.5L11 29" stroke="#625df5" strokeWidth="3" strokeLinecap="round" />);
    case "qt":
      return tile(
        "#eef2f7",
        <>
          <circle cx="19" cy="19" r="10" fill="none" stroke="#3d5a80" strokeWidth="3" />
          <path d="M17 15l6 4-6 4zM26 26l5 5" stroke="#3d5a80" strokeWidth="2.6" fill="#3d5a80" strokeLinecap="round" />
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
        <circle cx="150" cy="150" r="120" stroke="url(#se-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - r)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="se-ring" x1="0" x2="1">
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
