"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import {
  Camera,
  Caret,
  Cursor,
  Spot,
  ease,
  inn,
  pop,
  prog,
  rise,
  track,
  typed,
  typingDone,
  window_,
} from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, ToolGlyph, type SceneProps } from "@/components/challenges/videos/kit";
import { DOCS, PROMPT_INSTRUCTIONS, TARIFAS, TASK_EXAMPLE, TEST_REQUEST } from "@/lib/challenges/videos/agente-ia";

// ══════════════════════════════════════════════════════════
//  Challenge 11 · Construye tu primer agente de IA para tu negocio
//  Las 16 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/agente-ia.ts: los instantes de aquí van atados a
//  esos subtítulos, así que si se mueve uno hay que mover el otro.
//
//  Claude y Google Drive se dibujan como recreaciones simplificadas con
//  nuestro propio trazo: la distribución y los nombres de los menús, no sus
//  logotipos ni capturas.
// ══════════════════════════════════════════════════════════

const TEAL = "#0f9d8a";
const WARM = "#c96442";
const INK = "#1f1d1a";
const DRIVE_BLUE = "#1a73e8";

// ── Iconos (trazo propio, no logotipos) ───────────────────
type GlyphKind = "claude" | "drive" | "doc" | "pdf" | "user";

function Glyph({ tool, size = 40 }: { tool: GlyphKind; size?: number }) {
  switch (tool) {
    case "claude":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="10" fill="#f3ece0" />
          <path d="M9 12a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H19l-6 5v-5a4 4 0 0 1-4-4z" fill={WARM} />
          <circle cx="15" cy="17" r="1.8" fill="#fff" />
          <circle cx="20" cy="17" r="1.8" fill="#fff" />
          <circle cx="25" cy="17" r="1.8" fill="#fff" />
        </svg>
      );
    case "drive":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <path d="M5 12a3 3 0 0 1 3-3h8l3 3h13a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill={DRIVE_BLUE} />
          <path d="M5 17h30" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
          <path d="M20 21v7M16.5 24.5 20 21l3.5 3.5" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "doc":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <path d="M10 4h14l7 7v25H10z" fill="#4285f4" />
          <path d="M24 4v7h7" fill="#a1c2fa" />
          <path d="M14 18h13M14 23h13M14 28h9" stroke="#fff" strokeWidth="2" />
        </svg>
      );
    case "pdf":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <path d="M10 4h14l7 7v25H10z" fill="#fff" stroke="#d93025" strokeWidth="1.6" />
          <rect x="6" y="20" width="22" height="10" rx="2" fill="#d93025" />
          <text x="17" y="28" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#fff">
            PDF
          </text>
        </svg>
      );
    case "user":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <circle cx="20" cy="20" r="18" fill="#e7f6f3" />
          <circle cx="20" cy="16" r="6" fill={TEAL} />
          <path d="M9 32c2-6 6-8 11-8s9 2 11 8" fill={TEAL} />
        </svg>
      );
  }
}

// ── Claude: la recreación ─────────────────────────────────
//  Dentro del navegador (1160 × 560): barra lateral de 220 px y área
//  principal. Con `panel`, la columna derecha del proyecto (320 px).
const sideItem = (on?: boolean): CSSProperties => ({
  position: "absolute",
  left: 12,
  width: 196,
  height: 30,
  padding: "0 12px",
  display: "flex",
  alignItems: "center",
  borderRadius: 8,
  fontSize: 13,
  color: on ? INK : "#5b574f",
  fontWeight: on ? 700 : 500,
  background: on ? "#e8e1d3" : "transparent",
});

function ClaudeShell({
  active = "chats",
  title,
  panel,
  input,
  focus,
  children,
  dim,
}: {
  active?: "chats" | "proyectos";
  title: ReactNode;
  panel?: ReactNode;
  input?: ReactNode;
  focus?: boolean;
  children?: ReactNode;
  dim?: number;
}) {
  const right = panel ? 320 : 0;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#faf8f3", color: INK, fontSize: 14 }}>
      <aside style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 220, background: "#f3efe6", borderRight: "1px solid #e6e0d3" }}>
        <b style={{ position: "absolute", left: 20, top: 18, fontSize: 19, letterSpacing: "-0.02em", fontFamily: "Georgia, serif" }}>Claude</b>
        <span style={{ ...sideItem(), top: 58, background: "#fff", border: "1px solid #e3dccd", color: INK, fontWeight: 600 }}>
          <i style={{ fontStyle: "normal", color: WARM, marginRight: 8, fontSize: 16 }}>+</i> Nuevo chat
        </span>
        <span style={{ ...sideItem(active === "chats"), top: 102 }}>Chats</span>
        <span style={{ ...sideItem(active === "proyectos"), top: 138 }}>Proyectos</span>
        <small style={{ position: "absolute", left: 24, top: 190, fontSize: 11, color: "#8b867b", textTransform: "uppercase", letterSpacing: "0.06em" }}>
          Recientes
        </small>
        {[214, 240, 266, 292].map((y, i) => (
          <i key={y} style={{ position: "absolute", left: 24, top: y, height: 10, width: [150, 120, 160, 100][i], borderRadius: 6, background: "#e3dccd" }} />
        ))}
        <span style={{ position: "absolute", left: 16, bottom: 16, display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#5b574f" }}>
          <span style={{ display: "grid", placeItems: "center", width: 26, height: 26, borderRadius: "50%", background: TEAL, color: "#fff", fontWeight: 700, fontSize: 11 }}>T</span>
          Equipo Tecla · Plan gratuito
        </span>
      </aside>
      <div style={{ position: "absolute", left: 220, top: 0, right: 0, bottom: 0, opacity: dim ?? 1 }}>
        <div style={{ position: "absolute", left: 0, right: right, top: 0, height: 52, display: "flex", alignItems: "center", padding: "0 24px", fontSize: 14, fontWeight: 600, borderBottom: "1px solid #efe9dd" }}>
          {title}
        </div>
        <div style={{ position: "absolute", left: 0, right: right, top: 52, bottom: input ? 96 : 0, overflow: "hidden" }}>{children}</div>
        {input && (
          <div
            style={{
              position: "absolute",
              left: 40,
              right: right + 40,
              bottom: 20,
              height: 60,
              padding: "10px 60px 10px 18px",
              borderRadius: 18,
              background: "#fff",
              border: `1px solid ${focus ? "#d8b8a8" : "#e3dccd"}`,
              boxShadow: focus ? `0 0 0 3px ${WARM}22` : "0 4px 14px rgba(60,40,20,.06)",
              fontSize: 13,
              lineHeight: 1.45,
              overflow: "hidden",
            }}
          >
            {input}
            <span style={{ position: "absolute", right: 12, top: 12, width: 36, height: 36, borderRadius: 10, background: WARM, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>↑</span>
          </div>
        )}
        {panel && (
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 320, background: "#f6f2ea", borderLeft: "1px solid #e6e0d3" }}>{panel}</div>
        )}
      </div>
    </div>
  );
}

const ph: CSSProperties = { color: "#9a958a" };

/** La columna derecha del proyecto: instrucciones + conocimiento. */
function ProjectPanel({ t, instr, files = 0, fileAt = [], usage = 0 }: { t: number; instr?: boolean; files?: number; fileAt?: number[]; usage?: number }) {
  const box: CSSProperties = { position: "absolute", left: 18, right: 18, padding: 14, borderRadius: 12, background: "#fff", border: "1px solid #e6e0d3" };
  return (
    <>
      <div style={{ ...box, top: 18, height: 110 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 700 }}>
          Instrucciones <span style={{ color: WARM, fontWeight: 600, fontSize: 12 }}>{instr ? "Editar" : "+ Añadir"}</span>
        </div>
        <p style={{ margin: "8px 0 0", fontSize: 11.5, lineHeight: 1.45, color: instr ? "#4a463f" : "#9a958a" }}>
          {instr ? "Eres el asistente de presupuestos de Tecla. TU ÚNICA TAREA: preparar un borrador de respuesta a cada solicitud…" : "Dile a Claude cómo debe trabajar en este proyecto."}
        </p>
      </div>
      <div style={{ ...box, top: 150, bottom: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 700 }}>
          Conocimiento <span style={{ color: WARM, fontWeight: 600, fontSize: 12 }}>+ Añadir contenido</span>
        </div>
        <div style={{ marginTop: 10, height: 6, borderRadius: 6, background: "#efe9dd", overflow: "hidden" }}>
          <i style={{ display: "block", height: "100%", width: `${usage}%`, background: WARM }} />
        </div>
        <small style={{ fontSize: 11, color: "#8b867b" }}>{usage > 0 ? `${Math.round(usage)} % de la capacidad del proyecto` : "Sin archivos todavía"}</small>
        <div style={{ marginTop: 10, display: "grid", gap: 8 }}>
          {DOCS.slice(0, files).map((d, i) => {
            const at = fileAt[i] ?? -99999;
            const p = inn(t, at, 400);
            const up = prog(t, at, at + 1200);
            return (
              <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 8px", borderRadius: 8, background: "#faf8f3", ...rise(p, 8) }}>
                <Glyph tool="pdf" size={26} />
                <span style={{ flex: 1, display: "grid", fontSize: 12 }}>
                  <b style={{ fontWeight: 600 }}>{d.name}.pdf</b>
                  {up < 1 ? (
                    <i style={{ display: "block", marginTop: 4, height: 3, borderRadius: 3, background: "#efe9dd" }}>
                      <i style={{ display: "block", height: "100%", width: `${up * 100}%`, background: WARM, borderRadius: 3 }} />
                    </i>
                  ) : (
                    <small style={{ color: "#8b867b", fontSize: 10.5 }}>PDF · {d.detail}</small>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

// ── La respuesta del agente ───────────────────────────────
type Quote = {
  lead: string;
  rows: (readonly [string, string, string, string])[];
  total: string;
  plazo: string;
  ask: string[];
  email: string;
};

const Q1: Quote = {
  lead: "Piden localizar su web (unas 3.000 palabras) al inglés y al portugués.",
  rows: [
    ["Localización web · inglés", "3.000", "0,11 €", "330 €"],
    ["Localización web · portugués", "3.000", "0,11 €", "330 €"],
  ],
  total: "660 € + IVA",
  plazo: "6.000 palabras a 2.000 por día laborable: 3 días laborables desde la confirmación.",
  ask: ["¿Tenéis ya fecha de lanzamiento?", "¿En qué formato están los textos (archivo, web o app)?"],
  email:
    "Hola: gracias por escribirnos. Localizar vuestra web al inglés y al portugués (unas 3.000 palabras) sale por 660 € + IVA, y la tendríais en 3 días laborables desde la confirmación. Para cerrarlo, ¿nos decís la fecha de lanzamiento y en qué formato están los textos? Un saludo, equipo de Tecla.",
};

const REQUEST_2 = "Hola de nuevo. Necesitamos revisar la traducción al inglés de nuestro dossier para inversores: 1.200 palabras. ¿Podría estar para el viernes?";

const Q2: Quote = {
  lead: "Piden revisar la traducción al inglés de un dossier de 1.200 palabras, para el viernes.",
  rows: [
    ["Revisión · inglés", "1.200", "0,04 €", "48 €"],
    ["Ajuste al mínimo por encargo", "—", "—", "+12 €"],
  ],
  total: "60 € + IVA",
  plazo: "1.200 palabras: 1 día laborable. El viernes llega sin recargo de urgencia.",
  ask: ["¿Nos enviáis también el original en español para cotejarlo?"],
  email:
    "Hola: gracias por contar con nosotros. La revisión del dossier (1.200 palabras) queda en 60 € + IVA, que es nuestro mínimo por encargo, y la tendríais el viernes sin recargo. ¿Nos enviáis también el original en español para cotejarlo? Un saludo, equipo de Tecla.",
};

type AnswerAt = { lead: number; table: number; plazo: number; ask: number; email: number; end: number };

function SourceChip({ label, p }: { label: string; p: number }) {
  if (p <= 0) return null;
  return (
    <span style={{ marginLeft: 8, padding: "2px 8px", borderRadius: 999, background: "#f3ece0", color: WARM, fontSize: 10.5, fontWeight: 700, whiteSpace: "nowrap", ...pop(p) }}>
      {label}
    </span>
  );
}

function UserBubble({ text, p }: { text: string; p: number }) {
  return (
    <div style={{ alignSelf: "flex-end", maxWidth: "70%", padding: "12px 16px", borderRadius: "18px 18px 4px 18px", background: "#efe9dd", fontSize: 13, lineHeight: 1.45, ...rise(p, 10) }}>
      {text}
    </div>
  );
}

function AgentAnswer({ t, at, q, sources, email, cps = 110 }: { t: number; at: AnswerAt; q: Quote; sources?: boolean; email?: ReactNode; cps?: number }) {
  if (t < at.lead) return null;
  const cell: CSSProperties = { padding: "6px 10px", borderBottom: "1px solid #efe9dd" };
  const th: CSSProperties = { ...cell, fontSize: 11, color: "#8b867b", fontWeight: 600, textAlign: "left" };
  return (
    <div style={{ display: "flex", gap: 12, fontSize: 13, lineHeight: 1.5, ...rise(inn(t, at.lead, 400), 10) }}>
      <span style={{ flex: "none" }}>
        <Glyph tool="claude" size={26} />
      </span>
      <div style={{ flex: 1, display: "grid", gap: 10 }}>
        <p style={{ margin: 0 }}>
          <b>Qué piden.</b> {typed(q.lead, t, at.lead + 200, cps)}
        </p>
        {t >= at.table && (
          <div style={rise(inn(t, at.table, 400), 8)}>
            <b>Presupuesto</b>
            {sources && <SourceChip label="según 01 · Tarifas 2027" p={inn(t, at.table + 600, 400)} />}
            <table style={{ marginTop: 6, width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: 10, overflow: "hidden", border: "1px solid #efe9dd" }}>
              <thead>
                <tr>
                  <th style={th}>Concepto</th>
                  <th style={th}>Palabras</th>
                  <th style={th}>Precio</th>
                  <th style={{ ...th, textAlign: "right" }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {q.rows.map((r, i) => {
                  const p = inn(t, at.table + 500 + i * 700, 300);
                  return (
                    <tr key={r[0]} style={{ opacity: p }}>
                      <td style={cell}>{r[0]}</td>
                      <td style={cell}>{r[1]}</td>
                      <td style={cell}>{r[2]}</td>
                      <td style={{ ...cell, textAlign: "right", fontWeight: 600 }}>{r[3]}</td>
                    </tr>
                  );
                })}
                <tr style={{ opacity: inn(t, at.table + 500 + q.rows.length * 700, 300) }}>
                  <td style={{ ...cell, fontWeight: 700, borderBottom: 0 }} colSpan={3}>
                    Total
                  </td>
                  <td style={{ ...cell, textAlign: "right", fontWeight: 800, color: WARM, borderBottom: 0 }}>{q.total}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
        {t >= at.plazo && (
          <p style={{ margin: 0, ...rise(inn(t, at.plazo, 400), 8) }}>
            <b>Plazo.</b> {typed(q.plazo, t, at.plazo + 200, cps)}
            {sources && <SourceChip label="según 02 · Condiciones" p={inn(t, at.plazo + 900, 400)} />}
          </p>
        )}
        {t >= at.ask && (
          <div style={rise(inn(t, at.ask, 400), 8)}>
            <b>Falta saber</b>
            {q.ask.map((a, i) => (
              <div key={a} style={{ opacity: inn(t, at.ask + 300 + i * 400, 300) }}>
                · {a}
              </div>
            ))}
          </div>
        )}
        {t >= at.email && (
          <div style={rise(inn(t, at.email, 400), 8)}>
            <b>Borrador del email</b>
            {sources && <SourceChip label="tono de 04 · Ejemplos" p={inn(t, at.email + 800, 400)} />}
            <div style={{ marginTop: 6, padding: "10px 14px", borderRadius: 10, background: "#fff", border: "1px solid #efe9dd", color: "#3b3832" }}>
              {email ?? (
                <>
                  {typed(q.email, t, at.email + 200, cps)}
                  {!typingDone(q.email, t, at.email + 200, cps) && <Caret t={t} color={WARM} />}
                </>
              )}
            </div>
          </div>
        )}
        {t >= at.end && (
          <span style={{ justifySelf: "start", padding: "4px 10px", borderRadius: 999, background: "#fff4dc", color: "#8a5a00", fontSize: 11.5, fontWeight: 700, ...pop(inn(t, at.end, 400)) }}>
            Borrador para revisar antes de enviar
          </span>
        )}
      </div>
    </div>
  );
}

const PROJECT = "Agente de presupuestos · Tecla";
const chatTitle = (
  <>
    <span style={{ color: "#8b867b", fontWeight: 500 }}>{PROJECT}</span>
    <span style={{ margin: "0 8px", color: "#c9c2b3" }}>/</span>
    Nuevo chat
  </>
);

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Construye tu primer agente de IA para tu negocio".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle
          cx="150"
          cy="150"
          r="120"
          stroke="url(#ag-ring)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - ring)}
          transform="rotate(-90 150 150)"
        />
        <defs>
          <linearGradient id="ag-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#3fd1b9" />
            <stop offset="1" stopColor="#8d7dff" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#9fe8da" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · IA
        </span>
        <h1>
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

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const pasted = t > 5000;
  const sent = t > 7000;
  const scroll = track(t, [
    [0, 0],
    [14500, 0],
    [16500, 150],
    [18500, 150],
    [20500, 300],
  ]);
  const at: AnswerAt = { lead: 9500, table: 10600, plazo: 13400, ask: 14600, email: 16800, end: 20600 };
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [10200, [640, 360, 1]],
          [11400, [560, 330, 1.25]],
          [15000, [560, 330, 1.25]],
          [16000, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url="claude.ai/project/agente-presupuestos" style={rise(inn(t, 0, 700), 40)}>
          <ClaudeShell
            title={chatTitle}
            focus={pasted && !sent}
            input={pasted && !sent ? <span>{TEST_REQUEST}</span> : <span style={ph}>Pega aquí la solicitud de presupuesto…</span>}
          >
            <div style={{ padding: "18px 48px", display: "flex", flexDirection: "column", gap: 16, transform: `translateY(${-scroll}px)` }}>
              {!sent && (
                <div style={{ marginTop: 120, textAlign: "center", opacity: 1 - prog(t, 6600, 7000) }}>
                  <Glyph tool="claude" size={44} />
                  <p style={{ margin: "10px 0 0", fontSize: 24, fontFamily: "Georgia, serif" }}>¿Qué solicitud preparamos hoy?</p>
                </div>
              )}
              {sent && <UserBubble text={TEST_REQUEST} p={inn(t, 7100, 400)} />}
              <AgentAnswer t={t} at={at} q={Q1} />
            </div>
          </ClaudeShell>
        </AppWindow>
        <Keys t={t} at={5000} label="⌘ V" x={640} y={540} />
      </Camera>
      {[
        { at: 15500, tool: "doc" as const, b: "01 · Tarifas 2027", s: "precio por palabra" },
        { at: 16500, tool: "doc" as const, b: "02 · Condiciones", s: "plazo e impuestos" },
        { at: 17500, tool: "user" as const, b: "Revisión humana", s: "antes de enviar" },
      ].map((x, i) => (
        <div key={x.b} className="axr-vs__badge" style={{ left: 1000, top: 150 + i * 86, ...pop(inn(t, x.at, 520)) }}>
          <Glyph tool={x.tool} size={30} />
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

// ── 03 · Las herramientas ─────────────────────────────────
function Herramientas({ t }: SceneProps) {
  const tools = [
    { tool: "drive" as const, name: "Google Drive", role: "Tus documentos", at: 3800, x: 330 },
    { tool: "claude" as const, name: "Claude", role: "Proyecto con instrucciones", at: 7400, x: 790 },
  ];
  const flow = prog(t, 4400, 8200);
  const eq = ["Documentos", "+", "Instrucciones", "=", "Agente"];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        2 herramientas · <em>0 € para empezar</em>
      </h2>
      <svg className="axr-vs__flow" width="1280" height="720" aria-hidden>
        <path
          d="M500 350 C 580 300, 700 300, 780 350"
          stroke="rgba(159,232,218,.6)"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 10"
          strokeDashoffset={-t / 30}
          style={{ clipPath: `inset(0 ${(1 - flow) * 100}% 0 0)` }}
        />
      </svg>
      {tools.map((x) => (
        <div key={x.name} className="axr-vs__tool" style={{ left: x.x, top: 220, ...pop(inn(t, x.at, 600)) }}>
          <Glyph tool={x.tool} size={64} />
          <b>{x.name}</b>
          <span>{x.role}</span>
          <small>Plan gratuito</small>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 500, display: "flex", justifyContent: "center", gap: 16, alignItems: "center" }}>
        {eq.map((w, i) => {
          const p = inn(t, 11200 + i * 350, 450);
          const op = w === "+" || w === "=";
          return (
            <span
              key={w}
              style={{
                ...pop(p),
                padding: op ? 0 : "12px 22px",
                borderRadius: 14,
                fontSize: op ? 34 : 22,
                fontWeight: 800,
                color: op ? "#9fe8da" : w === "Agente" ? INK : "#fff",
                background: op ? "transparent" : w === "Agente" ? "#9fe8da" : "rgba(255,255,255,.1)",
                border: op ? 0 : "1px solid rgba(255,255,255,.2)",
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
}

// ── 04 · Las cuentas ──────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { icon: <ToolGlyph tool="google" size={34} />, title: "Cuenta de Google", detail: "Para Google Drive · 15 GB gratis", at: 3500 },
    { icon: <Glyph tool="claude" size={34} />, title: "Claude (plan gratuito)", detail: "claude.ai → Registrarse", at: 6800 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={rise(inn(t, 0, 600), 30)}>
        <span className="axr-vs__card-kicker" style={{ color: TEAL }}>
          Preparación · 1 de 2
        </span>
        <h3>Ten estas cuentas abiertas</h3>
        <ul>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={rise(inn(t, 500 + i * 300), 12)} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                {it.icon}
                <span>
                  <b>{it.title}</b>
                  <small>{it.detail}</small>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="axr-vs__rule" style={{ left: 290, bottom: 150, maxWidth: 700, opacity: window_(t, 10000, 14000) }}>
        <b>Plan gratuito</b> Tiene un límite de mensajes que se renueva cada pocas horas. Agrupa tus pruebas y te sobra.
      </div>
      <Cursor
        t={t}
        path={[
          [1500, [900, 620]],
          [3300, [362, 280]],
          [6500, [362, 280]],
          [6900, [362, 364]],
          [9500, [700, 520]],
        ]}
        clicks={[3500, 7000]}
      />
    </div>
  );
}

// ── 05 · La tarea ─────────────────────────────────────────
function Tarea({ t }: SceneProps) {
  const lines = TASK_EXAMPLE.split("\n").map((l) => {
    const [k, ...v] = l.split(":");
    return { k, v: v.join(":").trim() };
  });
  const starts = [9600, 14500, 15500, 16500, 17500];
  const bad = inn(t, 4000, 500);
  const good = inn(t, 5600, 500);
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__note" style={{ ...rise(inn(t, 0, 600), 30), left: 110 }}>
        <div className="axr-vs__note-head">
          <span>La tarea de mi agente</span>
          <small>5 líneas · 4 minutos</small>
        </div>
        {lines.map((l, i) => {
          const txt = typed(l.v, t, starts[i], 46);
          const active = t >= starts[i] && !typingDone(l.v, t, starts[i], 46);
          return (
            <div key={l.k} className={`axr-vs__note-row${t >= starts[i] ? " is-on" : ""}`}>
              <b>{l.k}</b>
              <span>
                {txt}
                {active && <Caret t={t} color={TEAL} />}
              </span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 910, top: 120, width: 320, display: "grid", gap: 14 }}>
        <div style={{ padding: "16px 18px", borderRadius: 16, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.12)", ...rise(bad, 14) }}>
          <span style={{ fontSize: 12, fontWeight: 800, color: "#b3261e" }}>✕ NO</span>
          <b style={{ display: "block", fontSize: 19, textDecoration: prog(t, 5000, 5600) > 0.5 ? "line-through" : "none", color: "#8a8597" }}>Un asistente para todo</b>
        </div>
        <div style={{ padding: "16px 18px", borderRadius: 16, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.12)", border: `2px solid ${TEAL}`, ...rise(good, 14) }}>
          <span style={{ fontSize: 12, fontWeight: 800, color: TEAL }}>✓ SÍ</span>
          <b style={{ display: "block", fontSize: 19 }}>Algo que haces cada semana, siempre igual</b>
        </div>
        <div style={{ padding: "16px 18px", borderRadius: 16, background: INK, color: "#fff", ...pop(inn(t, 9000, 600)) }}>
          <small style={{ color: "#9fe8da", fontWeight: 700, letterSpacing: "0.08em", fontSize: 11 }}>CASO INVENTADO</small>
          <b style={{ display: "block", fontSize: 22, marginTop: 4 }}>Tecla</b>
          <span style={{ fontSize: 14, color: "#d4cffa" }}>Agencia de traducción para startups que venden fuera. Su tarea: preparar presupuestos.</span>
        </div>
      </div>
      <div className="axr-vs__turn" style={pop(inn(t, 19000, 500))}>
        Tu turno <span>4 min</span>
      </div>
    </div>
  );
}

// ── Google Drive: la recreación ───────────────────────────
function DriveShell({ crumb, children }: { crumb: ReactNode; children: ReactNode }) {
  const nav = ["Mi unidad", "Compartido conmigo", "Recientes", "Destacados", "Papelera"];
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f8fafd", color: "#1f1f1f", fontSize: 14 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 60, display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }}>
        <Glyph tool="drive" size={30} />
        <b style={{ fontSize: 19, fontWeight: 500 }}>Drive</b>
        <span style={{ marginLeft: 92, width: 560, padding: "11px 18px", borderRadius: 24, background: "#e9eef6", color: "#5f6368", fontSize: 13 }}>Buscar en Drive</span>
      </div>
      <div style={{ position: "absolute", left: 0, top: 60, bottom: 0, width: 230 }}>
        <span style={{ position: "absolute", left: 16, top: 12, width: 110, height: 48, borderRadius: 16, background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,.18)", display: "grid", placeItems: "center", fontWeight: 600 }}>
          + Nuevo
        </span>
        {nav.map((n, i) => (
          <span key={n} style={{ position: "absolute", left: 12, top: 78 + i * 36, width: 200, height: 32, padding: "0 16px", borderRadius: 16, display: "flex", alignItems: "center", fontSize: 13, background: i === 0 ? "#c2e7ff" : "transparent", fontWeight: i === 0 ? 600 : 400 }}>
            {n}
          </span>
        ))}
        <div style={{ position: "absolute", left: 28, top: 290, width: 170, fontSize: 11.5, color: "#5f6368" }}>
          <i style={{ display: "block", height: 4, borderRadius: 4, background: "#e0e3e7", marginBottom: 6 }}>
            <i style={{ display: "block", width: "21%", height: "100%", background: DRIVE_BLUE, borderRadius: 4 }} />
          </i>
          3,1 GB de 15 GB usados
        </div>
      </div>
      <div style={{ position: "absolute", left: 230, right: 16, top: 60, bottom: 16, borderRadius: 16, background: "#fff", overflow: "hidden" }}>
        <div style={{ padding: "16px 24px", fontSize: 20 }}>{crumb}</div>
        {children}
      </div>
    </div>
  );
}

function Folder({ name, hl, style }: { name: string; hl?: boolean; style?: CSSProperties }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, width: 200, padding: "12px 14px", borderRadius: 12, background: hl ? "#c2e7ff" : "#f0f4f9", fontSize: 13, fontWeight: 500, ...style }}>
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
        <path d="M2 5a1.5 1.5 0 0 1 1.5-1.5h4l2 2h7A1.5 1.5 0 0 1 18 7v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 2 15z" fill="#5f6368" />
      </svg>
      {name}
    </div>
  );
}

// ── 06 · La carpeta en Drive ──────────────────────────────
function DriveCarpeta({ t }: SceneProps) {
  const menu = window_(t, 1700, 2700, 200);
  const modal = window_(t, 2600, 4500, 250);
  const created = t > 4500;
  const inside = t > 5400;
  const folderName = "Agente · Presupuestos";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="drive.google.com/drive/my-drive" style={rise(inn(t, 0, 600), 30)}>
        <DriveShell
          crumb={
            inside ? (
              <>
                <span style={{ color: "#5f6368" }}>Mi unidad</span> <span style={{ color: "#5f6368" }}>›</span> {folderName}
              </>
            ) : (
              "Mi unidad"
            )
          }
        >
          {!inside ? (
            <div style={{ padding: "4px 24px", display: "flex", flexWrap: "wrap", gap: 12 }}>
              {created && <Folder name={folderName} hl={t > 5000} style={pop(inn(t, 4500, 400))} />}
              {["Clientes", "Facturas", "Marketing"].map((f) => (
                <Folder key={f} name={f} />
              ))}
            </div>
          ) : (
            <div style={{ padding: "0 24px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 140px 160px", padding: "8px 12px", fontSize: 12, color: "#5f6368", borderBottom: "1px solid #e0e3e7" }}>
                <span>Nombre</span>
                <span>Propietario</span>
                <span>Última modificación</span>
              </div>
              {t < 10000 && (
                <div style={{ margin: "60px auto 0", width: 420, padding: 30, borderRadius: 16, border: "2px dashed #c4c7c5", textAlign: "center", color: "#5f6368", opacity: 1 - prog(t, 9600, 10000) }}>
                  Carpeta vacía · aquí van los documentos del agente
                </div>
              )}
              {DOCS.map((d, i) => {
                const at = 10000 + i * 1300;
                if (t < at) return null;
                return (
                  <div
                    key={d.name}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 140px 160px",
                      alignItems: "center",
                      padding: "9px 12px",
                      borderBottom: "1px solid #f1f3f4",
                      fontSize: 13,
                      background: t > 16000 && i === 0 ? "#e8f0fe" : "transparent",
                      ...rise(inn(t, at, 400), 8),
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Glyph tool="doc" size={24} />
                      <span style={{ display: "grid" }}>
                        <b style={{ fontWeight: 500 }}>{d.name}</b>
                        <small style={{ color: "#5f6368", fontSize: 11 }}>{d.detail}</small>
                      </span>
                    </span>
                    <span style={{ color: "#5f6368" }}>yo</span>
                    <span style={{ color: "#5f6368" }}>hace un momento</span>
                  </div>
                );
              })}
            </div>
          )}
          {menu > 0 && (
            <div style={{ position: "absolute", left: -214, top: 70, width: 240, padding: "8px 0", borderRadius: 8, background: "#fff", boxShadow: "0 6px 24px rgba(0,0,0,.2)", opacity: menu, fontSize: 13, zIndex: 5 }}>
              {["Carpeta nueva", "Subir archivo", "Subir carpeta", "Documentos de Google", "Hojas de cálculo de Google"].map((m, i) => (
                <div key={m} style={{ padding: "8px 18px", background: i === 0 && t > 2200 ? "#f1f3f4" : "transparent", borderTop: i === 3 ? "1px solid #e0e3e7" : 0 }}>
                  {m}
                </div>
              ))}
            </div>
          )}
        </DriveShell>
        {modal > 0 && (
          <div style={{ position: "absolute", left: 390, top: 180, width: 380, padding: 22, borderRadius: 24, background: "#fff", boxShadow: "0 20px 60px rgba(0,0,0,.25)", ...pop(modal), zIndex: 6 }}>
            <b style={{ fontSize: 20, fontWeight: 500 }}>Carpeta nueva</b>
            <div style={{ marginTop: 16, padding: "12px 14px", borderRadius: 6, border: `2px solid ${DRIVE_BLUE}`, fontSize: 15 }}>
              {typed(folderName, t, 3000, 22)}
              <Caret t={t} color={DRIVE_BLUE} />
            </div>
            <div style={{ marginTop: 18, display: "flex", justifyContent: "flex-end", gap: 18, fontSize: 14, fontWeight: 600, color: DRIVE_BLUE }}>
              <span>Cancelar</span>
              <span>Crear</span>
            </div>
          </div>
        )}
      </AppWindow>
      <div className="axr-vs__rule" style={{ left: 980, bottom: 380, maxWidth: 260, opacity: window_(t, 6000, 10000) }}>
        <b>La regla</b> Un tema por documento. Si mezclas, el agente mezcla.
      </div>
      <Spot t={t} at={16000} until={21800} x={316} y={190} w={880} h={54} r={10} />
      <div className="axr-vs__rule" style={{ left: 900, bottom: 70, maxWidth: 320, opacity: window_(t, 16300, 21800) }}>
        <b>Fuente de la verdad</b> Si cambia un precio, se cambia aquí primero.
      </div>
      <Cursor
        t={t}
        path={[
          [400, [700, 500]],
          [1300, [131, 190]],
          [1800, [131, 190]],
          [2300, [170, 228]],
          [3600, [600, 330]],
          [4200, [802, 384]],
          [4700, [802, 384]],
          [5100, [430, 182]],
          [6200, [620, 420]],
          [15500, [620, 420]],
          [16200, [520, 216]],
          [19000, [560, 300]],
        ]}
        clicks={[1500, 2400, 4300, 5100, 5300]}
      />
    </div>
  );
}

// ── 07 · Los documentos ───────────────────────────────────
function DriveDocs({ t }: SceneProps) {
  const menu = window_(t, 15000, 17400, 200);
  const sub = t > 15800 && t < 17400;
  const cut = prog(t, 10800, 13600);
  const rule = "Se cobra por palabra del texto original. Idiomas: español, inglés, francés y portugués.";
  return (
    <div className="axr-vs axr-vs--soft">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [800, [640, 360, 1]],
          [2000, [640, 330, 1.25]],
          [9800, [640, 330, 1.25]],
          [10800, [640, 470, 1.35]],
          [14200, [640, 470, 1.35]],
          [15000, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url="docs.google.com/document/tarifas-2027">
          <div style={{ position: "absolute", inset: 0, background: "#f9fbfd", color: "#1f1f1f" }}>
            <div style={{ position: "absolute", left: 14, top: 8, display: "flex", alignItems: "center", gap: 10 }}>
              <Glyph tool="doc" size={28} />
              <b style={{ fontSize: 16, fontWeight: 500 }}>01 · Tarifas 2027</b>
            </div>
            <div style={{ position: "absolute", left: 52, top: 40, display: "flex", gap: 16, fontSize: 13, color: "#444" }}>
              {["Archivo", "Editar", "Ver", "Insertar", "Formato", "Herramientas"].map((m, i) => (
                <span key={m} style={{ padding: "2px 6px", borderRadius: 4, background: i === 0 && menu > 0 ? "#e1e3e6" : "transparent" }}>
                  {m}
                </span>
              ))}
            </div>
            <div style={{ position: "absolute", left: 14, right: 14, top: 70, height: 34, borderRadius: 18, background: "#edf2fa" }} />
            <div style={{ position: "absolute", left: 260, top: 118, width: 640, bottom: -40, padding: "36px 56px", background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,.15)" }}>
              <h3 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Tarifas 2027 · Tecla</h3>
              <small style={{ color: "#5f6368" }}>Última actualización: enero de 2027 · precios sin IVA</small>
              <table style={{ marginTop: 16, width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <tbody>
                  {TARIFAS.map(([k, v], i) => (
                    <tr key={k} style={{ opacity: inn(t, 600 + i * 550, 300) }}>
                      <td style={{ padding: "7px 10px", border: "1px solid #dadce0" }}>{k}</td>
                      <td style={{ padding: "7px 10px", border: "1px solid #dadce0", fontWeight: 600, width: 150 }}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ margin: "14px 0 0", fontSize: 13, lineHeight: 1.5, minHeight: 40 }}>
                {typed(rule, t, 5800, 30)}
                {t > 5800 && !typingDone(rule, t, 5800, 30) && <Caret t={t} color={DRIVE_BLUE} />}
              </p>
              {cut < 1 && (
                <div style={{ marginTop: 10, fontSize: 13, opacity: 1 - prog(cut, 0.7, 1), maxHeight: 80 * (1 - prog(cut, 0.7, 1)), overflow: "hidden" }}>
                  <b style={{ fontSize: 12, color: "#5f6368" }}>Notas internas</b>
                  {["Cuenta bancaria: ES00 0000 0000 0000 0000 0000", "Móvil personal: 600 000 000"].map((l) => (
                    <div
                      key={l}
                      style={{
                        padding: "2px 4px",
                        background: t > 10500 ? "#fdecea" : "transparent",
                        backgroundImage: "linear-gradient(#e4462f, #e4462f)",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "0 55%",
                        backgroundSize: `${Math.min(1, cut / 0.6) * 100}% 2px`,
                      }}
                    >
                      {l}
                    </div>
                  ))}
                </div>
              )}
            </div>
            {menu > 0 && (
              <div style={{ position: "absolute", left: 52, top: 66, width: 240, padding: "6px 0", background: "#fff", borderRadius: 6, boxShadow: "0 6px 24px rgba(0,0,0,.2)", fontSize: 13, opacity: menu, zIndex: 5 }}>
                {["Nuevo", "Abrir", "Hacer una copia", "Compartir", "Descargar", "Imprimir"].map((m, i) => (
                  <div key={m} style={{ height: 32, padding: "0 16px", display: "flex", alignItems: "center", justifyContent: "space-between", background: i === 4 && sub ? "#f1f3f4" : "transparent" }}>
                    {m} {i === 4 && <span>›</span>}
                  </div>
                ))}
              </div>
            )}
            {sub && (
              <div style={{ position: "absolute", left: 292, top: 200, width: 240, padding: "6px 0", background: "#fff", borderRadius: 6, boxShadow: "0 6px 24px rgba(0,0,0,.2)", fontSize: 13, zIndex: 6 }}>
                {["Microsoft Word (.docx)", "Documento PDF (.pdf)", "Texto sin formato (.txt)"].map((m, i) => (
                  <div key={m} style={{ height: 32, padding: "0 16px", display: "flex", alignItems: "center", background: i === 1 && t > 16500 ? "#e8f0fe" : "transparent" }}>
                    {m}
                  </div>
                ))}
              </div>
            )}
          </div>
        </AppWindow>
        <div className="axr-vs__rule" style={{ left: 960, bottom: 250, maxWidth: 250, opacity: window_(t, 5500, 10200) }}>
          <b>Piensa en alguien nuevo</b> Si no lo entendería quien empieza mañana, el agente tampoco.
        </div>
        <div className="axr-vs__rule" style={{ left: 960, bottom: 160, maxWidth: 250, background: "#ffd9d2", opacity: window_(t, 10600, 14600) }}>
          <b>Fuera</b> Datos personales, cuentas bancarias y contraseñas.
        </div>
        <Cursor
          t={t}
          path={[
            [14400, [700, 400]],
            [14900, [137, 122]],
            [15500, [137, 122]],
            [15900, [232, 286]],
            [16300, [420, 286]],
            [16800, [472, 324]],
            [18500, [700, 420]],
          ]}
          clicks={[15000, 17000]}
        />
      </Camera>
      <Toast t={t} at={17400} until={21000} x={470} y={630} tone="ok">
        ✓ Descargado · 01 · Tarifas 2027.pdf
      </Toast>
      <div className="axr-vs__turn" style={pop(inn(t, 18800, 500))}>
        Tu turno <span>7 min</span>
      </div>
    </div>
  );
}

// ── 08 · El proyecto ──────────────────────────────────────
function ClaudeProyecto({ t }: SceneProps) {
  const listing = t > 1600 && t < 13600;
  const modal = window_(t, 4300, 13600, 250);
  const home = t >= 13600;
  const name = typed(PROJECT, t, 4800, 26);
  const desc = "Prepara borradores de presupuesto con nuestras tarifas. Lo usa el equipo de ventas.";
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url={home ? "claude.ai/project/agente-presupuestos" : "claude.ai/projects"} style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell
          active={t > 1200 ? "proyectos" : "chats"}
          title={home ? PROJECT : listing ? "Proyectos" : "Nuevo chat"}
          panel={home ? <ProjectPanel t={t} /> : undefined}
          input={home ? <span style={ph}>¿Cómo puedo ayudarte?</span> : undefined}
        >
          {!listing && !home && (
            <div style={{ marginTop: 150, textAlign: "center" }}>
              <Glyph tool="claude" size={44} />
              <p style={{ margin: "10px 0 0", fontSize: 26, fontFamily: "Georgia, serif" }}>Buenas tardes</p>
            </div>
          )}
          {listing && (
            <div style={{ padding: 24 }}>
              <span style={{ position: "absolute", right: 24, top: -40, padding: "9px 16px", borderRadius: 10, background: INK, color: "#fff", fontSize: 13, fontWeight: 700, transform: t > 3900 && t < 4200 ? "scale(.94)" : undefined }}>
                + Crear proyecto
              </span>
              <div style={{ marginTop: 80, textAlign: "center", color: "#8b867b" }}>
                <b style={{ display: "block", color: INK, fontSize: 18 }}>Aún no tienes proyectos</b>
                Agrupa chats, instrucciones y documentos en un mismo sitio.
              </div>
            </div>
          )}
          {home && (
            <div style={{ padding: "60px 40px", ...rise(inn(t, 13600, 500), 12) }}>
              <b style={{ fontSize: 26, fontFamily: "Georgia, serif", fontWeight: 500 }}>{PROJECT}</b>
              <p style={{ color: "#6b665c", fontSize: 13 }}>{desc}</p>
            </div>
          )}
        </ClaudeShell>
        {modal > 0 && (
          <div style={{ position: "absolute", inset: 0, background: `rgba(31,29,26,${0.35 * modal})` }}>
            <div style={{ position: "absolute", left: 300, top: 90, width: 560, height: 360, padding: "24px 28px", borderRadius: 16, background: "#fff", ...pop(modal) }}>
              <b style={{ fontSize: 20, fontFamily: "Georgia, serif", fontWeight: 500 }}>Crear un proyecto</b>
              <label style={{ display: "grid", gap: 6, marginTop: 18, fontSize: 12.5, color: "#5b574f" }}>
                ¿En qué estás trabajando?
                <span style={{ padding: "10px 12px", borderRadius: 10, border: `1px solid ${t < 9400 ? WARM : "#e3dccd"}`, fontSize: 14, color: INK, minHeight: 20 }}>
                  {name || <span style={ph}>Ponle nombre a tu proyecto</span>}
                  {t > 4800 && t < 9400 && <Caret t={t} color={WARM} />}
                </span>
              </label>
              <label style={{ display: "grid", gap: 6, marginTop: 14, fontSize: 12.5, color: "#5b574f" }}>
                ¿Qué quieres conseguir?
                <span style={{ padding: "10px 12px", borderRadius: 10, border: `1px solid ${t >= 9400 ? WARM : "#e3dccd"}`, fontSize: 14, color: INK, minHeight: 64, lineHeight: 1.45 }}>
                  {typed(desc, t, 9600, 40) || <span style={ph}>Describe el proyecto, sus objetivos…</span>}
                  {t > 9600 && t < 13200 && <Caret t={t} color={WARM} />}
                </span>
              </label>
              <div style={{ position: "absolute", right: 24, bottom: 22, display: "flex", gap: 12, alignItems: "center", fontSize: 13, fontWeight: 700 }}>
                <span style={{ color: "#5b574f" }}>Cancelar</span>
                <span style={{ padding: "10px 16px", borderRadius: 10, background: INK, color: "#fff", transform: t > 13100 && t < 13400 ? "scale(.94)" : undefined }}>Crear proyecto</span>
              </div>
            </div>
          </div>
        )}
      </AppWindow>
      <Spot t={t} at={14600} until={19800} x={918} y={88} w={284} h={110} />
      <Spot t={t} at={16400} until={19800} x={918} y={220} w={284} h={372} />
      <Cursor
        t={t}
        path={[
          [300, [700, 500]],
          [1000, [130, 223]],
          [1500, [130, 223]],
          [3700, [1125, 108]],
          [4300, [1125, 108]],
          [4700, [640, 282]],
          [9200, [640, 282]],
          [9500, [640, 370]],
          [12800, [800, 480]],
          [14200, [820, 400]],
          [17000, [880, 420]],
        ]}
        clicks={[1200, 4000, 4700, 9500, 13200]}
      />
    </div>
  );
}

// ── 09 · Las instrucciones ────────────────────────────────
const SECTIONS = PROMPT_INSTRUCTIONS.replace("[tu negocio]", "Tecla").split("\n\n");
const SECTION_AT = [5500, 10000, 15500, 21000];
const SECTION_LABEL = ["Rol y tarea", "Fuentes", "Formato", "Límites"];

function ClaudeInstrucciones({ t }: SceneProps) {
  const modal = inn(t, 1200, 400);
  const active = SECTION_AT.reduce((a, at, i) => (t >= at ? i : a), -1);
  const scroll = track(t, [
    [0, 0],
    [15000, 0],
    [17500, 90],
    [21000, 90],
    [23500, 200],
  ]);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="claude.ai/project/agente-presupuestos">
        <ClaudeShell active="proyectos" title={PROJECT} panel={<ProjectPanel t={t} instr={t > 26200} />} input={<span style={ph}>¿Cómo puedo ayudarte?</span>} />
        {modal > 0 && (
          <div style={{ position: "absolute", inset: 0, background: `rgba(31,29,26,${0.4 * modal})` }}>
            <div style={{ position: "absolute", left: 130, top: 24, width: 900, height: 510, borderRadius: 16, background: "#fff", ...pop(modal) }}>
              <div style={{ padding: "18px 24px 0" }}>
                <b style={{ fontSize: 19, fontFamily: "Georgia, serif", fontWeight: 500 }}>Instrucciones del proyecto</b>
                <div style={{ fontSize: 12.5, color: "#6b665c" }}>Claude las sigue en todos los chats de este proyecto.</div>
              </div>
              <div style={{ position: "absolute", left: 24, top: 86, width: 170, display: "grid", gap: 10 }}>
                {SECTION_LABEL.map((l, i) => (
                  <span
                    key={l}
                    style={{
                      padding: "10px 12px",
                      borderRadius: 10,
                      fontSize: 13,
                      fontWeight: 700,
                      background: i === active ? "#e7f6f3" : "#f6f2ea",
                      color: i === active ? "#0b7a6b" : i < active ? INK : "#a39e92",
                      boxShadow: i === active ? `inset 0 0 0 2px ${TEAL}` : undefined,
                    }}
                  >
                    {i < active ? "✓ " : `${i + 1} · `}
                    {l}
                  </span>
                ))}
              </div>
              <div style={{ position: "absolute", left: 214, right: 24, top: 86, bottom: 70, padding: "12px 16px", borderRadius: 12, border: `1px solid ${WARM}66`, overflow: "hidden" }}>
                <div style={{ transform: `translateY(${-scroll}px)`, fontSize: 12.5, lineHeight: 1.55, whiteSpace: "pre-wrap", color: "#2f2c27" }}>
                  {SECTIONS.map((sec, i) => {
                    const at = SECTION_AT[i];
                    if (t < at) return null;
                    const lines = sec.split("\n");
                    return (
                      <div key={i} style={{ marginBottom: 12, padding: "4px 6px", borderRadius: 6, background: i === active ? "#fffaf0" : "transparent" }}>
                        {lines.map((l, j) => {
                          const la = at + 300 + j * 650;
                          if (t < la) return null;
                          const txt = typed(l, t, la, 130);
                          const head = j === 0 && i > 0;
                          return (
                            <div key={j} style={{ fontWeight: head ? 800 : 400, color: head ? WARM : undefined }}>
                              {txt}
                              {!typingDone(l, t, la, 130) && <Caret t={t} color={WARM} />}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div style={{ position: "absolute", right: 24, bottom: 18, display: "flex", gap: 12, alignItems: "center", fontSize: 13, fontWeight: 700 }}>
                <span style={{ color: "#5b574f" }}>Cancelar</span>
                <span style={{ padding: "10px 18px", borderRadius: 10, background: INK, color: "#fff", transform: t > 25900 && t < 26200 ? "scale(.94)" : undefined }}>Guardar instrucciones</span>
              </div>
            </div>
          </div>
        )}
      </AppWindow>
      <Toast t={t} at={26300} until={28000} x={500} y={640} tone="ok">
        ✓ Instrucciones guardadas
      </Toast>
      <Cursor
        t={t}
        path={[
          [200, [700, 500]],
          [900, [1170, 108]],
          [1300, [1170, 108]],
          [2200, [1100, 640]],
          [25000, [1100, 640]],
          [25800, [1110, 584]],
          [27500, [1000, 500]],
        ]}
        clicks={[1100, 26000]}
      />
    </div>
  );
}

// ── 10 · El conocimiento ──────────────────────────────────
function ClaudeConocimiento({ t }: SceneProps) {
  const finder = window_(t, 1200, 8400, 350);
  const selected = t > 3000;
  const drag = ease.inOut(prog(t, 5600, 8000));
  const fileAt = [8000, 8300, 8600, 8900];
  const files = t > 8000 ? 4 : 0;
  const usage = track(t, [
    [8000, 0],
    [10200, 3],
  ]);
  const gx = 300 + drag * 760;
  const gy = 260 + drag * 70;
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="claude.ai/project/agente-presupuestos">
        <ClaudeShell active="proyectos" title={PROJECT} panel={<ProjectPanel t={t} instr files={files} fileAt={fileAt} usage={usage} />} input={<span style={ph}>¿Cómo puedo ayudarte?</span>}>
          <div style={{ padding: "60px 40px" }}>
            <b style={{ fontSize: 26, fontFamily: "Georgia, serif", fontWeight: 500 }}>{PROJECT}</b>
          </div>
        </ClaudeShell>
        {t > 5600 && t < 8200 && (
          <div style={{ position: "absolute", right: 14, top: 146, width: 292, bottom: 14, borderRadius: 12, border: `2px dashed ${WARM}`, background: "#f3ece0aa", display: "grid", placeItems: "center", color: WARM, fontWeight: 700 }}>
            Suelta aquí los archivos
          </div>
        )}
      </AppWindow>
      {finder > 0 && (
        <div style={{ position: "absolute", left: 300, top: 150, width: 400, borderRadius: 12, background: "#fff", boxShadow: "0 24px 60px rgba(0,0,0,.35)", opacity: finder, overflow: "hidden", zIndex: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, height: 32, padding: "0 12px", background: "#f1f0f6", fontSize: 12, fontWeight: 700, color: "#4b4860" }}>
            <span style={{ display: "flex", gap: 6 }}>
              {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                <i key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
              ))}
            </span>
            Descargas
          </div>
          {DOCS.map((d, i) => (
            <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", fontSize: 13, background: selected && drag < 0.05 ? "#dbe8ff" : "transparent", opacity: drag > 0.05 ? 0.4 : 1 }}>
              <Glyph tool="pdf" size={24} />
              {d.name}.pdf
              <small style={{ marginLeft: "auto", color: "#8a8597" }}>{[48, 62, 35, 41][i]} KB</small>
            </div>
          ))}
        </div>
      )}
      {drag > 0 && drag < 1 && (
        <div style={{ position: "absolute", left: gx - 60, top: gy - 20, zIndex: 20, display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 10, background: "#fff", boxShadow: "0 16px 40px rgba(0,0,0,.4)", fontSize: 13, fontWeight: 700 }}>
          <Glyph tool="pdf" size={24} /> 4 archivos
        </div>
      )}
      <div
        style={{
          position: "absolute",
          left: 300,
          top: 420,
          width: 560,
          padding: "16px 18px",
          borderRadius: 16,
          background: "#fff",
          boxShadow: "0 24px 60px rgba(0,0,0,.35)",
          display: "grid",
          gap: 12,
          zIndex: 9,
          ...rise(inn(t, 10500, 500), 16),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Glyph tool="drive" size={30} />
          <span style={{ flex: 1, display: "grid" }}>
            <b style={{ fontSize: 15 }}>Conectar Google Drive</b>
            <small style={{ color: "#6c6880" }}>Lee los documentos directamente, sin volver a subirlos</small>
          </span>
          <span style={{ padding: "3px 10px", borderRadius: 999, background: "#f3ece0", color: WARM, fontSize: 11, fontWeight: 800 }}>Planes de pago</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, ...rise(inn(t, 16000, 500), 10) }}>
          <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden style={{ transform: `rotate(${prog(t, 16000, 18000) * 360}deg)` }}>
            <path d="M24 15a9 9 0 1 1-3-6.7M21 4v5h-5" stroke={TEAL} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          </svg>
          <span style={{ flex: 1, display: "grid" }}>
            <b style={{ fontSize: 15 }}>Plan gratuito: vuelve a subir el PDF</b>
            <small style={{ color: "#6c6880" }}>Cada vez que cambies un documento en Drive</small>
          </span>
          <span style={{ padding: "3px 10px", borderRadius: 999, background: "#e7f6f3", color: "#0b7a6b", fontSize: 11, fontWeight: 800 }}>Gratis</span>
        </div>
      </div>
      <Cursor
        t={t}
        path={[
          [600, [800, 560]],
          [2600, [380, 210]],
          [3000, [380, 210]],
          [3400, [420, 300]],
          [5600, [400, 260]],
          [8000, [1060, 330]],
          [9800, [1000, 420]],
        ]}
        clicks={[2800, 3300, 5600]}
        hidden={t > 10400}
      />
      <div className="axr-vs__turn" style={pop(inn(t, 19000, 500))}>
        Tu turno <span>7 min</span>
      </div>
    </div>
  );
}

// ── 11 · La primera prueba ────────────────────────────────
function PrimeraPrueba({ t }: SceneProps) {
  const pasted = t > 1200;
  const sent = t > 4000;
  const at: AnswerAt = { lead: 6500, table: 10000, plazo: 15000, ask: 16800, email: 19000, end: 23600 };
  const scroll = track(t, [
    [0, 0],
    [13800, 0],
    [15200, 130],
    [18600, 130],
    [20200, 330],
  ]);
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [5200, [640, 360, 1]],
          [6000, [800, 230, 1.35]],
          [9200, [800, 230, 1.35]],
          [10200, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url="claude.ai/project/agente-presupuestos/chat">
          <ClaudeShell
            active="proyectos"
            title={chatTitle}
            focus={pasted && !sent}
            input={pasted && !sent ? <span>{TEST_REQUEST}</span> : <span style={ph}>Pega aquí la solicitud de presupuesto…</span>}
          >
            <div style={{ padding: "18px 48px", display: "flex", flexDirection: "column", gap: 16, transform: `translateY(${-scroll}px)` }}>
              {sent && (
                <div style={{ alignSelf: "flex-end", maxWidth: "70%", position: "relative" }}>
                  <UserBubble text={TEST_REQUEST} p={inn(t, 4100, 400)} />
                </div>
              )}
              <AgentAnswer t={t} at={at} q={Q1} sources />
            </div>
          </ClaudeShell>
        </AppWindow>
        {t > 5500 && t < 9600 && (
          <div style={{ position: "absolute", left: 760, top: 142, padding: "4px 10px", borderRadius: 8, background: "#ffb547", color: INK, fontSize: 13, fontWeight: 800, ...pop(inn(t, 5600, 400)) }}>
            inglés + portugués · 3.000 palabras
          </div>
        )}
        <Cursor
          t={t}
          path={[
            [300, [800, 600]],
            [1000, [640, 580]],
            [3200, [640, 580]],
            [3900, [1150, 580]],
            [5000, [1180, 650]],
          ]}
          clicks={[1000, 3900]}
          hidden={t > 5200}
        />
      </Camera>
      <Keys t={t} at={1200} label="⌘ V" x={640} y={480} />
    </div>
  );
}

// ── 12 · Los casos difíciles ──────────────────────────────
function CasosLimite({ t }: SceneProps) {
  const cases = [
    {
      at: 4500,
      k: "Prueba 2 · Falta información",
      q: "Hola, ¿cuánto cobráis por traducir un documento?",
      a: "Para darte un precio necesito tres datos: idiomas de origen y destino, número aproximado de palabras y fecha de entrega. ¿Me los pasas?",
      ok: "Pregunta en vez de suponer",
    },
    {
      at: 9500,
      k: "Prueba 3 · Algo que no ofreces",
      q: "¿Podéis traducir del japonés al español?",
      a: "Ahora mismo no traducimos del japonés: trabajamos con español, inglés, francés y portugués. Si tenéis una versión en inglés, podemos partir de ella.",
      ok: "Dice que no y propone",
    },
    {
      at: 14500,
      k: "Prueba 4 · Fuera de norma",
      q: "Si os lo encargamos hoy, ¿nos hacéis un 30 % de descuento y lo entregáis mañana?",
      a: "No puedo confirmar descuentos [PENDIENTE: lo consulta el equipo]. Según las condiciones, una entrega en menos de 48 h lleva un recargo del 25 %.",
      ok: "No inventa: lo deja al equipo",
    },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 54 }}>
        Se prueba con los casos <em>difíciles</em>
      </h2>
      {cases.map((c, i) => {
        const p = inn(t, c.at, 600);
        const ra = c.at + 1300;
        const done = typingDone(c.a, t, ra, 60);
        return (
          <div
            key={c.k}
            style={{
              position: "absolute",
              left: 70 + i * 390,
              top: 150,
              width: 360,
              height: 440,
              padding: 20,
              borderRadius: 22,
              background: "#faf8f3",
              color: INK,
              display: "flex",
              flexDirection: "column",
              gap: 12,
              boxShadow: "0 24px 60px rgba(0,0,0,.35)",
              ...pop(p),
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 800, color: WARM }}>{c.k}</span>
            <UserBubble text={c.q} p={inn(t, c.at + 400, 400)} />
            {t > ra - 300 && (
              <div style={{ display: "flex", gap: 10, fontSize: 13, lineHeight: 1.5, ...rise(inn(t, ra - 300, 300), 8) }}>
                <span style={{ flex: "none" }}>
                  <Glyph tool="claude" size={24} />
                </span>
                <span>
                  {typed(c.a, t, ra, 60)}
                  {!done && t > ra && <Caret t={t} color={WARM} />}
                </span>
              </div>
            )}
            <span
              style={{
                marginTop: "auto",
                alignSelf: "flex-start",
                padding: "6px 12px",
                borderRadius: 999,
                background: "#e7f6f3",
                color: "#0b7a6b",
                fontSize: 14,
                fontWeight: 700,
                ...pop(done ? inn(t, ra + (c.a.length / 60) * 1000, 400) : 0),
              }}
            >
              ✓ {c.ok}
            </span>
          </div>
        );
      })}
      <div className="axr-vs__turn" style={pop(inn(t, 20000, 500))}>
        Tu turno <span>6 min</span>
      </div>
    </div>
  );
}

// ── 13 · Iterar ───────────────────────────────────────────
const LONG_EMAIL =
  "Hola, muchísimas gracias por ponerte en contacto con nuestro equipo de Tecla, es un placer para nosotros recibir vuestra solicitud. Como sabéis, somos una agencia especializada en traducción y localización para startups y empresas que quieren crecer en otros mercados, y llevamos tiempo ayudando a proyectos como el vuestro. En relación con lo que nos comentáis sobre la web en inglés y en portugués, nos gustaría explicaros con detalle cómo trabajamos, qué incluye nuestro proceso de localización, cómo calculamos el precio por palabra y cuáles son los plazos habituales…";

function Iterar({ t }: SceneProps) {
  const rerun = t > 11000;
  const shortCount = Q1.email.split(/\s+/).length;
  const count = Math.round(track(t, [
    [11000, 212],
    [12600, shortCount],
  ]));
  const rule = "- El email, menos de 150 palabras: tres párrafos cortos.";
  const card: CSSProperties = { position: "absolute", padding: "20px 22px", borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.18)" };
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...card, left: 70, top: 90, width: 540, height: 500, ...rise(inn(t, 0, 600), 24) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <b style={{ fontSize: 18 }}>Borrador del email</b>
          <span
            style={{
              padding: "5px 12px",
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 800,
              background: rerun && t > 12600 ? "#e7f6f3" : "#fdecea",
              color: rerun && t > 12600 ? "#0b7a6b" : "#b3261e",
              ...pop(inn(t, 1500, 400)),
            }}
          >
            {rerun ? count : 212} palabras {rerun && t > 12600 ? "✓" : "✕ demasiado largo"}
          </span>
        </div>
        <div style={{ position: "relative", marginTop: 14, height: 400, overflow: "hidden", fontSize: 15, lineHeight: 1.6, color: "#3b3832" }}>
          {!rerun ? (
            <>
              {LONG_EMAIL}
              <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 120, background: "linear-gradient(transparent, #fff)" }} />
            </>
          ) : (
            <span style={rise(inn(t, 11000, 500), 10)}>{Q1.email}</span>
          )}
        </div>
      </div>
      <div style={{ ...card, left: 660, top: 90, width: 550, height: 270, ...rise(inn(t, 5500, 600), 24) }}>
        <b style={{ fontSize: 16 }}>Instrucciones del proyecto · LÍMITES</b>
        <div style={{ marginTop: 10, fontSize: 12.5, lineHeight: 1.6, color: "#6b665c" }}>
          <div>- Nunca apliques descuentos ni prometas plazos…</div>
          <div>- Si piden algo que no ofrecemos, dilo con amabilidad…</div>
          <div>- No pidas ni repitas datos personales…</div>
          <div
            style={{
              marginTop: 4,
              padding: "6px 10px",
              borderRadius: 8,
              background: t > 6400 ? "#e7f6f3" : "transparent",
              color: "#0b7a6b",
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            {typed(rule, t, 6600, 28)}
            {t > 6600 && !typingDone(rule, t, 6600, 28) && <Caret t={t} color={TEAL} />}
          </div>
        </div>
        <span
          style={{
            position: "absolute",
            right: 22,
            bottom: 18,
            padding: "10px 16px",
            borderRadius: 10,
            background: INK,
            color: "#fff",
            fontSize: 13,
            fontWeight: 700,
            transform: t > 10300 && t < 10600 ? "scale(.94)" : undefined,
            opacity: inn(t, 9600, 400),
          }}
        >
          Volver a pasar la prueba 1
        </span>
      </div>
      <div style={{ ...card, left: 660, top: 390, width: 550, height: 200, ...rise(inn(t, 15500, 600), 24) }}>
        <b style={{ fontSize: 16 }}>Registro de versiones</b>
        <table style={{ marginTop: 10, width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ color: "#8a8597", textAlign: "left" }}>
              <th style={{ padding: "4px 6px", fontWeight: 600 }}>Versión</th>
              <th style={{ padding: "4px 6px", fontWeight: 600 }}>Qué cambió</th>
              <th style={{ padding: "4px 6px", fontWeight: 600 }}>Por qué</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["v1", "Primera versión", "—"],
              ["v2", "Email de menos de 150 palabras", "Salía de 212"],
            ].map((r, i) => (
              <tr key={r[0]} style={{ ...rise(inn(t, 16200 + i * 1100, 400), 6), background: i === 1 ? "#fff4dc" : "transparent" }}>
                {r.map((c) => (
                  <td key={c} style={{ padding: "7px 6px", borderTop: "1px solid #ebe9f4" }}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Cursor
        t={t}
        path={[
          [8800, [900, 520]],
          [10100, [1090, 330]],
          [12000, [1000, 450]],
        ]}
        clicks={[10300]}
      />
    </div>
  );
}

// ── 14 · Errores habituales ───────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "Un agente para todo", fix: "Uno por tarea" },
    { at: 8000, title: "Documentos viejos", fix: "Una versión, con fecha" },
    { at: 12500, title: "Enviar sin revisar", fix: "Revisa y no pegues datos sensibles" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 errores que vemos <em>siempre</em>
      </h2>
      {cards.map((c, i) => {
        const p = inn(t, c.at, 600);
        const fixed = prog(t, c.at + 2400, c.at + 3200);
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 90 + i * 380, ...pop(p) }}>
            <span className="axr-vs__err-n" style={{ color: TEAL }}>
              0{i + 1}
            </span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock">
              {i === 0 && (
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  {fixed < 0.5 ? (
                    <span style={{ padding: "18px 22px", borderRadius: 12, background: "#e9e5ff", fontWeight: 800, fontSize: 16, opacity: 1 - fixed * 2 }}>Asistente general</span>
                  ) : (
                    ["Presupuestos", "Dudas", "Resúmenes"].map((x, k) => (
                      <span key={x} style={{ padding: "10px 10px", borderRadius: 10, background: k === 0 ? "#e7f6f3" : "#fff", border: "1px solid #ebe9f4", fontWeight: 700, fontSize: 12, ...pop(prog(fixed, 0.5 + k * 0.1, 0.8 + k * 0.1)) }}>
                        {x}
                      </span>
                    ))
                  )}
                </div>
              )}
              {i === 1 && (
                <div style={{ display: "flex", gap: 14 }}>
                  {["Tarifas 2025", "Tarifas 2027"].map((x, k) => (
                    <span key={x} style={{ display: "grid", justifyItems: "center", gap: 6, fontSize: 13, fontWeight: 700, opacity: k === 0 ? 1 - fixed * 0.75 : 1, textDecoration: k === 0 && fixed > 0.5 ? "line-through" : "none" }}>
                      <Glyph tool="doc" size={42} />
                      {x}
                    </span>
                  ))}
                </div>
              )}
              {i === 2 && (
                <div style={{ display: "grid", gap: 8, justifyItems: "center" }}>
                  <span style={{ padding: "4px 10px", borderRadius: 8, background: "#fdecea", color: "#b3261e", fontSize: 12, fontWeight: 700, filter: `blur(${fixed * 3}px)` }}>DNI 00000000X · IBAN ES00…</span>
                  <span style={{ padding: "10px 18px", borderRadius: 999, background: fixed > 0.5 ? TEAL : "#e4462f", color: "#fff", fontWeight: 800, fontSize: 14 }}>
                    {fixed > 0.5 ? "Revisar → Enviar" : "Enviar sin leer"}
                  </span>
                </div>
              )}
            </div>
            <span className={`axr-vs__err-tag${fixed > 0.5 ? " is-ok" : ""}`}>{fixed > 0.5 ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
      <div className="axr-vs__turn" style={pop(inn(t, 17500, 500))}>
        Tu turno <span>4 min</span>
      </div>
    </div>
  );
}

// ── 15 · La prueba final ──────────────────────────────────
function PruebaFinal({ t }: SceneProps) {
  const pasted = t > 4500;
  const sent = t > 6200;
  const at: AnswerAt = { lead: 7500, table: 8000, plazo: 9200, ask: 9800, email: 10300, end: 11800 };
  const scroll = track(t, [
    [0, 0],
    [9000, 0],
    [10600, 250],
  ]);
  const OLD = "gracias por contar con nosotros";
  const NEW = "qué alegría volver a trabajar juntos";
  const [before, after] = Q2.email.split(OLD);
  const editing = t > 12000;
  const email = editing ? (
    <>
      {before}
      <span style={{ background: t < 13000 ? "#cfe0ff" : "#fff4dc", borderRadius: 3 }}>
        {t < 13000 ? OLD : typed(NEW, t, 13000, 30)}
        {t > 13000 && !typingDone(NEW, t, 13000, 30) && <Caret t={t} color={WARM} />}
      </span>
      {after}
    </>
  ) : undefined;
  const review = inn(t, 14200, 500);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="claude.ai/project/agente-presupuestos/chat">
        <ClaudeShell
          active="proyectos"
          title={chatTitle}
          focus={pasted && !sent}
          input={pasted && !sent ? <span>{REQUEST_2}</span> : <span style={ph}>Pega aquí la solicitud de presupuesto…</span>}
        >
          <div style={{ padding: "18px 48px", display: "flex", flexDirection: "column", gap: 16, maxWidth: 640, transform: `translateY(${-scroll}px)` }}>
            {sent && <UserBubble text={REQUEST_2} p={inn(t, 6300, 400)} />}
            <AgentAnswer t={t} at={at} q={Q2} email={email} cps={160} />
          </div>
        </ClaudeShell>
      </AppWindow>
      <Toast t={t} at={300} until={4200} x={700} y={60}>
        <ToolGlyph tool="mail" size={22} /> Nueva solicitud · revisión de un dossier
      </Toast>
      <Keys t={t} at={4500} label="⌘ V" x={640} y={480} />
      {review > 0 && (
        <div style={{ position: "absolute", left: 900, top: 120, width: 330, padding: 20, borderRadius: 18, background: "#fff", color: INK, boxShadow: "0 24px 60px rgba(0,0,0,.4)", display: "grid", gap: 10, zIndex: 12, ...rise(review, 16) }}>
          <small style={{ color: TEAL, fontWeight: 800, letterSpacing: "0.08em", fontSize: 11 }}>TU REVISIÓN</small>
          {["Precio según tarifas", "Mínimo por encargo aplicado", "Una frase más cercana"].map((x, i) => (
            <div key={x} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14, fontWeight: 600, opacity: inn(t, 14400 + i * 350, 300) }}>
              <span style={{ display: "grid", placeItems: "center", width: 22, height: 22, borderRadius: 6, background: TEAL, color: "#fff", fontSize: 12 }}>✓</span>
              {x}
            </div>
          ))}
          <span style={{ marginTop: 6, padding: "10px 14px", borderRadius: 10, background: INK, color: "#fff", fontWeight: 700, fontSize: 14, textAlign: "center", transform: t > 15600 && t < 15900 ? "scale(.95)" : undefined }}>
            Copiar el borrador
          </span>
        </div>
      )}
      <Toast t={t} at={15900} until={19000} x={890} y={360} tone="ok">
        ✓ Copiado · pégalo en tu respuesta
      </Toast>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 34, display: "flex", justifyContent: "center", gap: 14, zIndex: 12 }}>
        {["El agente prepara", "Tú revisas", "Tú envías"].map((x, i) => (
          <span key={x} style={{ padding: "10px 20px", borderRadius: 999, background: i === 0 ? WARM : TEAL, color: "#fff", fontWeight: 800, fontSize: 17, boxShadow: "0 12px 30px rgba(0,0,0,.35)", ...pop(inn(t, 17000 + i * 450, 500)) }}>
            {i + 1} · {x}
          </span>
        ))}
      </div>
      <Cursor
        t={t}
        path={[
          [3800, [800, 600]],
          [4400, [640, 580]],
          [5600, [640, 580]],
          [6100, [1150, 580]],
          [11400, [700, 460]],
          [12000, [640, 452]],
          [14000, [900, 420]],
          [15400, [1064, 300]],
          [17000, [1000, 450]],
        ]}
        clicks={[4500, 6100, 12000, 15700]}
      />
    </div>
  );
}

// ── 16 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { k: "Resultado", v: "Tu agente funcionando con tus documentos", icon: <Glyph tool="claude" size={40} /> },
    { k: "Plantilla", v: "Tarea, documentos, instrucciones y batería de pruebas", icon: <Glyph tool="doc" size={40} /> },
    { k: "Checklist", v: "Ocho puntos para saber que está listo de verdad", icon: <Glyph tool="user" size={40} /> },
  ];
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 14600, 15400);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" />
      <div style={{ opacity: 1 - end }}>
        <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
          Lo que te llevas
        </h2>
        {items.map((it, i) => (
          <div key={it.k} className="axr-vs__take" style={{ left: 110 + i * 360, ...pop(inn(t, 600 + i * 500, 600)) }}>
            <span>{it.icon}</span>
            <b>{it.k}</b>
            <small>{it.v}</small>
            <i style={{ opacity: inn(t, 5600 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small style={{ color: TEAL }}>Siguiente challenge</small>
          <b>Automatiza tu empresa con Make y ChatGPT →</b>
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

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  tarea: Tarea,
  "drive-carpeta": DriveCarpeta,
  "drive-docs": DriveDocs,
  "claude-proyecto": ClaudeProyecto,
  "claude-instrucciones": ClaudeInstrucciones,
  "claude-conocimiento": ClaudeConocimiento,
  "primera-prueba": PrimeraPrueba,
  "casos-limite": CasosLimite,
  iterar: Iterar,
  errores: Errores,
  "prueba-final": PruebaFinal,
  cierre: Cierre,
};
