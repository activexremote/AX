"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Camera, Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Keys, Toast, ToolGlyph, type SceneProps } from "@/components/challenges/videos/kit";
import { ENCUESTA_EJEMPLO, IDEA_EXAMPLE, MENSAJE_TEMPLATE, PROMPT_SUPUESTOS } from "@/lib/challenges/videos/valida-tu-idea";

// ══════════════════════════════════════════════════════════
//  Challenge 01 · Valida tu idea en 45 minutos
//  Las 17 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/valida-tu-idea.ts: los instantes de aquí van atados
//  a esos subtítulos, así que si se mueve uno hay que mover el otro.
//
//  ChatGPT, Reddit y Google Forms salen como recreaciones simplificadas con
//  nuestro propio trazo: ni logotipos ni capturas. Los hilos y las frases de
//  la comunidad son de ejemplo, como todo el caso «Delega».
// ══════════════════════════════════════════════════════════

const VIOLET = "#5b4bf5";
const INK = "#161326";
const MUTED = "#6c6880";
const CHAT = "#1f8f6a";
const FORMS = "#6f3fd0";
const FORUM = "#ff5a1f";
const SHEET = "#1e8e3e";
const OK = "#0f9d8a";
const AMBER = "#ffb547";

// ── Iconos propios (no son logotipos) ─────────────────────
type GlyphKind = "chat" | "forms" | "forum" | "sheet";

function Glyph({ g, size = 40 }: { g: GlyphKind; size?: number }) {
  switch (g) {
    case "chat":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill={CHAT} />
          <path d="M13 8h14a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-8l-6 5v-5a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4z" fill="#fff" />
          <circle cx="15" cy="16.5" r="1.8" fill={CHAT} />
          <circle cx="20" cy="16.5" r="1.8" fill={CHAT} />
          <circle cx="25" cy="16.5" r="1.8" fill={CHAT} />
        </svg>
      );
    case "forms":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill={FORMS} />
          <rect x="11" y="7" width="18" height="26" rx="3" fill="#fff" />
          <rect x="14.5" y="11.5" width="4" height="4" rx="1" fill="none" stroke={FORMS} strokeWidth="1.6" />
          <path d="M15.3 13.5l1.1 1.1 2.1-2.4" stroke={FORMS} strokeWidth="1.4" fill="none" />
          <rect x="20.5" y="12.6" width="5.5" height="1.8" rx=".9" fill="#c9b8f0" />
          <rect x="14.5" y="19" width="4" height="4" rx="1" fill="none" stroke={FORMS} strokeWidth="1.6" />
          <rect x="20.5" y="20.1" width="5.5" height="1.8" rx=".9" fill="#c9b8f0" />
          <rect x="14.5" y="26.5" width="11.5" height="2" rx="1" fill="#c9b8f0" />
        </svg>
      );
    case "forum":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <circle cx="20" cy="20" r="19" fill={FORUM} />
          <path d="M10 15a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-6l-5 4v-4h-1a4 4 0 0 1-4-4z" fill="#fff" />
          <path d="M20 22v-7M16.8 18l3.2-3.2 3.2 3.2" stroke={FORUM} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "sheet":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="10" fill={SHEET} />
          <rect x="9" y="10" width="22" height="20" rx="2.5" fill="#fff" />
          <path d="M9 17h22M9 23.5h22M17 10v20" stroke={SHEET} strokeWidth="1.6" />
        </svg>
      );
  }
}

const bar = (w: number, c = "#e6e6ec"): CSSProperties => ({ display: "block", height: 9, width: `${w}%`, borderRadius: 6, background: c });

// ── Chat genérico (ChatGPT) ───────────────────────────────
function ChatShell({ children, input, focus }: { children: ReactNode; input: ReactNode; focus?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", fontSize: 14, color: INK }}>
      <aside style={{ width: 200, flex: "none", background: "#f7f7f8", padding: "16px 12px", display: "grid", alignContent: "start", gap: 10, borderRight: "1px solid #ececf1" }}>
        <span style={{ padding: "9px 12px", borderRadius: 10, border: "1px solid #e3e3e8", fontWeight: 600, fontSize: 13, background: "#fff" }}>＋ Nuevo chat</span>
        <small style={{ color: "#8e8ea0", fontSize: 11, marginTop: 8 }}>Hoy</small>
        <i style={bar(82)} />
        <i style={bar(64)} />
        <small style={{ color: "#8e8ea0", fontSize: 11, marginTop: 8 }}>Ayer</small>
        <i style={bar(74)} />
        <i style={bar(50)} />
      </aside>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ padding: "12px 22px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #f0f0f3" }}>
          <b style={{ fontSize: 16 }}>
            ChatGPT <span style={{ color: "#8e8ea0", fontWeight: 500 }}>▾</span>
          </b>
          <span style={{ display: "grid", placeItems: "center", width: 30, height: 30, borderRadius: "50%", background: VIOLET, color: "#fff", fontSize: 13, fontWeight: 700 }}>O</span>
        </div>
        <div style={{ flex: 1, overflow: "hidden", padding: "18px 56px 0", display: "flex", flexDirection: "column", gap: 12 }}>{children}</div>
        <div
          style={{
            margin: "8px 56px 18px",
            padding: "13px 18px",
            borderRadius: 24,
            border: `1px solid ${focus ? "#b4b4c0" : "#e3e3e8"}`,
            boxShadow: focus ? "0 6px 22px rgba(0,0,0,.08)" : "none",
            minHeight: 48,
            maxHeight: 120,
            overflow: "hidden",
            fontSize: 13,
            lineHeight: 1.45,
            whiteSpace: "pre-wrap",
          }}
        >
          {input}
        </div>
      </div>
    </div>
  );
}

function UserMsg({ children, style, small }: { children: ReactNode; style?: CSSProperties; small?: boolean }) {
  return (
    <div style={{ alignSelf: "flex-end", maxWidth: "72%", padding: small ? "8px 14px" : "11px 16px", borderRadius: 18, background: "#f2f2f5", fontSize: small ? 12 : 13.5, lineHeight: 1.45, opacity: small ? 0.6 : 1, ...style }}>
      {children}
    </div>
  );
}

function Answer({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 13.5, lineHeight: 1.5, ...style }}>
      <Glyph g="chat" size={24} />
      <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
    </div>
  );
}

const ChatPh = () => <span style={{ color: "#8e8ea0" }}>Pregunta lo que quieras</span>;

// ── Foro genérico (Reddit) ────────────────────────────────
function ForumShell({ children, search, focus }: { children: ReactNode; search: ReactNode; focus?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#dae0e6", display: "flex", flexDirection: "column", color: "#1a1a1b" }}>
      <div style={{ height: 52, flex: "none", background: "#fff", display: "flex", alignItems: "center", gap: 14, padding: "0 18px", borderBottom: "1px solid #edeff1" }}>
        <Glyph g="forum" size={30} />
        <b style={{ fontSize: 18, letterSpacing: "-0.02em" }}>reddit</b>
        <div
          style={{
            marginLeft: 30,
            flex: 1,
            maxWidth: 520,
            height: 36,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "0 14px",
            borderRadius: 999,
            background: "#f6f7f8",
            border: `1px solid ${focus ? "#0079d3" : "#edeff1"}`,
            fontSize: 13,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
            <circle cx="6" cy="6" r="4.5" stroke="#878a8c" strokeWidth="1.6" fill="none" />
            <path d="M9.5 9.5l3 3" stroke="#878a8c" strokeWidth="1.6" />
          </svg>
          {search}
        </div>
        <span style={{ marginLeft: "auto", padding: "7px 16px", borderRadius: 999, background: FORUM, color: "#fff", fontWeight: 700, fontSize: 13 }}>Iniciar sesión</span>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

const THREADS = [
  { title: "How many hours a week do you lose on admin?", votes: 412, com: 184 },
  { title: "Chasing late invoices is killing me", votes: 268, com: 97 },
  { title: "Anyone tried a virtual assistant? Worth it?", votes: 151, com: 63 },
  { title: "Best invoicing app for multiple currencies?", votes: 88, com: 41 },
];

function ThreadRow({ th, style, hl }: { th: (typeof THREADS)[number]; style?: CSSProperties; hl?: boolean }) {
  return (
    <div style={{ display: "flex", gap: 12, padding: "12px 14px", borderRadius: 8, background: "#fff", border: `1px solid ${hl ? FORUM : "#ccc"}`, boxShadow: hl ? `0 0 0 2px ${FORUM}55` : "none", ...style }}>
      <div style={{ width: 40, display: "grid", justifyItems: "center", alignContent: "start", gap: 2, color: "#878a8c", fontSize: 12, fontWeight: 700 }}>
        <span>▲</span>
        <span style={{ color: "#1a1a1b" }}>{th.votes}</span>
        <span>▼</span>
      </div>
      <div style={{ display: "grid", gap: 6, flex: 1 }}>
        <small style={{ color: "#787c7e", fontSize: 11 }}>r/freelance · Publicado por u/ejemplo · hace 3 días</small>
        <b style={{ fontSize: 16, fontWeight: 600 }}>{th.title}</b>
        <small style={{ color: "#878a8c", fontSize: 12, fontWeight: 700 }}>{th.com} comentarios · Compartir · Guardar</small>
      </div>
    </div>
  );
}

// ── Formularios (Google Forms) ────────────────────────────
function FormsShell({
  title,
  tab,
  children,
  sendPress,
  responses,
}: {
  title: string;
  tab: "q" | "r";
  children: ReactNode;
  sendPress?: boolean;
  responses?: number;
}) {
  const tabs: [string, string][] = [
    ["q", "Preguntas"],
    ["r", responses ? `Respuestas  ${responses}` : "Respuestas"],
    ["c", "Configuración"],
  ];
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f0ebf8", display: "flex", flexDirection: "column", color: "#202124" }}>
      <div style={{ height: 54, flex: "none", background: "#fff", display: "flex", alignItems: "center", gap: 12, padding: "0 18px" }}>
        <Glyph g="forms" size={26} />
        <b style={{ fontSize: 16, fontWeight: 500 }}>{title}</b>
        <span style={{ marginLeft: "auto", color: "#5f6368", fontSize: 13 }}>Vista previa</span>
        <span style={{ padding: "8px 22px", borderRadius: 6, background: FORMS, color: "#fff", fontWeight: 600, fontSize: 13, transform: `scale(${sendPress ? 0.92 : 1})` }}>Enviar</span>
        <span style={{ display: "grid", placeItems: "center", width: 30, height: 30, borderRadius: "50%", background: VIOLET, color: "#fff", fontSize: 13, fontWeight: 700 }}>O</span>
      </div>
      <div style={{ height: 38, flex: "none", background: "#fff", display: "flex", justifyContent: "center", gap: 34, fontSize: 13, borderBottom: "1px solid #e0e0e0" }}>
        {tabs.map(([k, l]) => (
          <span
            key={k}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "0 4px",
              color: tab === k ? FORMS : "#5f6368",
              fontWeight: tab === k ? 600 : 500,
              borderBottom: `3px solid ${tab === k ? FORMS : "transparent"}`,
              whiteSpace: "pre",
            }}
          >
            {l}
          </span>
        ))}
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

type Q = (typeof ENCUESTA_EJEMPLO)[number];

function QCard({ q, active, style, optsShown, required = true, children }: { q: Q; active?: boolean; style?: CSSProperties; optsShown?: number; required?: boolean; children?: ReactNode }) {
  const n = optsShown ?? q.opts.length;
  return (
    <div
      style={{
        position: "relative",
        padding: "16px 22px 14px",
        borderRadius: 8,
        background: "#fff",
        borderLeft: `6px solid ${active ? "#4285f4" : "transparent"}`,
        boxShadow: active ? "0 6px 20px rgba(0,0,0,.12)" : "0 1px 2px rgba(0,0,0,.12)",
        display: "grid",
        gap: 8,
        ...style,
      }}
    >
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <b style={{ flex: 1, fontSize: 14.5, fontWeight: 500, lineHeight: 1.35 }}>
          {q.q}
          {required && <span style={{ color: "#d93025" }}> *</span>}
        </b>
        {active && (
          <span style={{ flex: "none", padding: "6px 10px", borderRadius: 4, border: "1px solid #dadce0", fontSize: 11.5, color: "#3c4043" }}>{q.type} ▾</span>
        )}
      </div>
      {q.opts.slice(0, n).map((o) => (
        <span key={o} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "#3c4043" }}>
          <i style={{ width: 14, height: 14, flex: "none", borderRadius: q.type === "Casillas" ? 3 : "50%", border: "2px solid #9aa0a6" }} />
          {o}
        </span>
      ))}
      {q.opts.length === 0 && (
        <span style={{ fontSize: 12.5, color: "#80868b", borderBottom: "1px dotted #bdc1c6", paddingBottom: 4, width: q.type === "Párrafo" ? "80%" : "50%" }}>
          {q.type === "Párrafo" ? "Texto de respuesta largo" : "Texto de respuesta corta"}
        </span>
      )}
      {children}
    </div>
  );
}

// ── «Tu turno» ────────────────────────────────────────────
function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Valida tu idea de negocio en 45 minutos".split(" ");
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
          stroke="url(#vti-ring)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - ring)}
          transform="rotate(-90 150 150)"
        />
        <defs>
          <linearGradient id="vti-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#8d7dff" />
            <stop offset="1" stopColor="#ff6a4d" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#b9b2ff" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE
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
const QUOTES = ["Sunday nights are for invoices.", "I'd pay someone just to handle client emails.", "Took longer to explain than to do it myself."];

function Resultado({ t }: SceneProps) {
  const col = (i: number, at: number): CSSProperties => ({
    position: "absolute",
    left: 70 + i * 390,
    top: 150,
    width: 360,
    height: 330,
    padding: "22px 22px",
    borderRadius: 22,
    background: "#fff",
    boxShadow: "0 24px 60px rgba(0,0,0,.35)",
    display: "grid",
    alignContent: "start",
    gap: 12,
    ...rise(inn(t, at, 600), 30),
  });
  const head = (g: GlyphKind, k: string, s: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <Glyph g={g} size={32} />
      <span style={{ display: "grid" }}>
        <b style={{ fontSize: 19 }}>{k}</b>
        <small style={{ color: MUTED, fontSize: 12 }}>{s}</small>
      </span>
    </div>
  );
  const bars = [
    { k: "Más de 4 h a la semana", v: 62 },
    { k: "Lo resuelven a ratos", v: 47 },
    { k: "Marcan 90–150 €", v: 41 },
  ];
  const emails = Math.round(track(t, [
    [13600, 0],
    [15400, 9],
  ]));
  const verdict = inn(t, 16600, 600);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 52, fontSize: 38 }}>
        Tablero de validación · <em>Delega</em> <small style={{ fontSize: 16, color: "#b9b2ff", fontWeight: 600 }}>(ejemplo)</small>
      </h2>
      <div style={col(0, 1200)}>
        {head("forum", "Lo que dicen", "Frases reales de su comunidad")}
        {QUOTES.map((q, i) => (
          <p key={q} style={{ margin: 0, padding: "10px 12px", borderRadius: 10, background: "#fff4ec", fontSize: 14.5, fontStyle: "italic", lineHeight: 1.35, ...rise(inn(t, 5600 + i * 1200, 500), 10) }}>
            «{q}»
          </p>
        ))}
      </div>
      <div style={col(1, 1600)}>
        {head("forms", "Lo que responden", "34 respuestas a la encuesta")}
        {bars.map((b, i) => {
          const p = ease.out(prog(t, 10000 + i * 900, 11400 + i * 900));
          return (
            <div key={b.k} style={{ display: "grid", gap: 5, marginTop: 6 }}>
              <span style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                {b.k} <b>{Math.round(b.v * p)} %</b>
              </span>
              <i style={{ display: "block", height: 12, borderRadius: 6, background: "#ece8fb" }}>
                <i style={{ display: "block", height: "100%", width: `${b.v * p}%`, borderRadius: 6, background: FORMS }} />
              </i>
            </div>
          );
        })}
      </div>
      <div style={col(2, 2000)}>
        {head("sheet", "Lo que hacen", "Dejan su email para probarlo")}
        <div style={{ marginTop: 18, display: "grid", justifyItems: "center" }}>
          <b style={{ fontSize: 110, lineHeight: 1, letterSpacing: "-0.05em", color: t > 13600 ? INK : "#d8d5e6" }}>{emails}</b>
          <span style={{ color: MUTED, fontSize: 15 }}>emails · {Math.round((emails / 34) * 100)} % de quien responde</span>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 290,
          top: 510,
          width: 700,
          display: "flex",
          gap: 14,
          justifyContent: "center",
          ...rise(verdict, 20),
        }}
      >
        {["Seguir", "Ajustar", "Descartar"].map((v, i) => (
          <span
            key={v}
            style={{
              padding: "12px 26px",
              borderRadius: 999,
              fontWeight: 800,
              fontSize: 18,
              background: i === 0 ? OK : "rgba(255,255,255,.08)",
              color: i === 0 ? "#fff" : "#b9b2ff",
              border: i === 0 ? "none" : "1px solid rgba(255,255,255,.2)",
              transform: `scale(${i === 0 ? 1 + inn(t, 17400, 400) * 0.08 : 1})`,
            }}
          >
            {i === 0 && t > 17400 ? "✓ " : ""}
            {v}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── 03 · Las herramientas ─────────────────────────────────
function Herramientas({ t }: SceneProps) {
  const tools = [
    { g: "chat" as const, name: "ChatGPT", role: "Pensar la idea y las preguntas", at: 3500, x: 230 },
    { g: "forum" as const, name: "Reddit", role: "Escuchar a tu cliente", at: 7500, x: 560 },
    { g: "forms" as const, name: "Google Forms", role: "Encuesta y respuestas", at: 11000, x: 890 },
  ];
  const flow = prog(t, 4000, 12000);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 herramientas · <em>0 € para empezar</em>
      </h2>
      <svg className="axr-vs__flow" width="1280" height="720" aria-hidden>
        <path
          d="M310 380 C 400 300, 470 300, 640 380 S 860 460, 970 380"
          stroke="rgba(185,178,255,.5)"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 10"
          strokeDashoffset={-t / 30}
          style={{ clipPath: `inset(0 ${(1 - flow) * 100}% 0 0)` }}
        />
      </svg>
      {tools.map((x) => (
        <div key={x.name} className="axr-vs__tool" style={{ left: x.x, ...pop(inn(t, x.at, 600)) }}>
          <Glyph g={x.g} size={64} />
          <b>{x.name}</b>
          <span>{x.role}</span>
          <small>Plan gratuito</small>
        </div>
      ))}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 520,
          textAlign: "center",
          color: "#b9b2ff",
          fontSize: 16,
          fontWeight: 600,
          ...rise(inn(t, 12500)),
        }}
      >
        Pensar → escuchar → preguntar → decidir
      </div>
    </div>
  );
}

// ── 04 · Las cuentas ──────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items: { icon: ReactNode; title: string; detail: string; at: number }[] = [
    { icon: <ToolGlyph tool="google" size={34} />, title: "Cuenta de Google", detail: "Para Google Forms y Hojas de cálculo", at: 3000 },
    { icon: <Glyph g="chat" size={34} />, title: "ChatGPT (plan gratuito)", detail: "chatgpt.com → Registrarse", at: 7000 },
    { icon: <Glyph g="forum" size={34} />, title: "Reddit", detail: "reddit.com · para leer no hace falta; para publicar, sí", at: 10000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={rise(inn(t, 0, 600), 30)}>
        <span className="axr-vs__card-kicker">Preparación · 1 de 2</span>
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
      <Cursor
        t={t}
        path={[
          [1200, [900, 620]],
          [2800, [392, 268]],
          [6700, [392, 268]],
          [7100, [392, 356]],
          [9700, [392, 356]],
          [10100, [392, 444]],
          [12500, [620, 560]],
        ]}
        clicks={[3000, 7200, 10100]}
      />
    </div>
  );
}

// ── 05 · La idea en cinco líneas ──────────────────────────
function Hipotesis({ t }: SceneProps) {
  const lines = IDEA_EXAMPLE.split("\n").map((l) => {
    const [k, ...v] = l.split(":");
    return { k, v: v.join(":").trim() };
  });
  const starts = [8800, 10600, 12300, 14100, 16000];
  const risky = inn(t, 17600, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__note" style={{ ...rise(inn(t, 0, 600), 30), left: 90, width: 800 }}>
        <div className="axr-vs__note-head">
          <span>Mi idea</span>
          <small>5 líneas · 4 minutos</small>
        </div>
        {lines.map((l, i) => {
          const txt = typed(l.v, t, starts[i], 46);
          const active = t >= starts[i] && !typingDone(l.v, t, starts[i], 46);
          return (
            <div key={l.k} className={`axr-vs__note-row${t >= starts[i] ? " is-on" : ""}`} style={{ gridTemplateColumns: "200px 1fr" }}>
              <b>{l.k}</b>
              <span>
                {txt}
                {active && <Caret t={t} color={VIOLET} />}
              </span>
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          left: 930,
          top: 130,
          width: 290,
          padding: "18px 20px",
          borderRadius: 18,
          background: "#fff",
          boxShadow: "0 20px 50px rgba(41,29,112,.18)",
          display: "grid",
          gap: 6,
          ...pop(inn(t, 4000, 600)),
        }}
      >
        <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: "0.1em", fontSize: 11 }}>CASO DE EJEMPLO</small>
        <b style={{ fontSize: 26, letterSpacing: "-0.03em" }}>Delega</b>
        <span style={{ color: MUTED, fontSize: 14, lineHeight: 1.4 }}>Asistencia administrativa compartida para freelance. Inventado para este challenge.</span>
      </div>
      <div className="axr-vs__rule" style={{ left: 930, top: 330, bottom: "auto", width: 290, transform: `rotate(${(1 - risky) * -4}deg)`, opacity: risky }}>
        <b>La suposición más arriesgada</b>
        ¿Pagará alguien 190 € al mes por delegar su administración?
      </div>
      <Turn t={t} at={20000} min={4} />
    </div>
  );
}

// ── 06 · ChatGPT: las suposiciones ────────────────────────
const SUP = [
  { h: "Les duele lo bastante como para pagar", risk: 0.9, lvl: "Alto", s: "Dedican más de 4 h a la semana y ya han intentado resolverlo.", via: "Encuesta" },
  { h: "Se fían de delegar en alguien de fuera", risk: 0.7, lvl: "Alto", s: "Cuentan que han probado una gestoría o una asistencia.", via: "Reddit" },
  { h: "Puedes llegar a ellos sin anuncios caros", risk: 0.45, lvl: "Medio", s: "Hay comunidades donde hablan del problema a menudo.", via: "Reddit + email" },
];

function ChatgptSupuestos({ t }: SceneProps) {
  const prompt = PROMPT_SUPUESTOS.replace("[pega aquí tus cinco líneas]", IDEA_EXAMPLE);
  const sent = t > 13200;
  const txt = typed(prompt, t, 7000, 130);
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [6200, [640, 360, 1]],
          [7200, [740, 480, 1.45]],
          [12600, [740, 480, 1.45]],
          [13600, [640, 360, 1]],
        ]}
      >
        <AppWindow x={90} y={36} w={1100} h={590} url="chatgpt.com" style={rise(inn(t, 0, 600), 30)}>
          <ChatShell
            focus={t > 6000 && !sent}
            input={
              sent || !txt ? (
                <ChatPh />
              ) : (
                <span>
                  {txt.length > 260 ? `…${txt.slice(-260)}` : txt}
                  <Caret t={t} color={CHAT} />
                </span>
              )
            }
          >
            {!sent && (
              <div style={{ marginTop: 140, textAlign: "center", fontSize: 30, fontWeight: 600, color: "#2f2f3a", opacity: 1 - prog(t, 6800, 7400) }}>
                ¿En qué estás pensando hoy?
              </div>
            )}
            {sent && (
              <>
                <UserMsg style={rise(inn(t, 13300, 400))}>Actúa como inversor escéptico y experto en validar ideas de negocio. Dime las 3 suposiciones que, si son falsas…</UserMsg>
                <Answer style={rise(inn(t, 13800, 400))}>
                  <p style={{ margin: "0 0 10px" }}>{typed("Estas son las tres suposiciones que pueden tumbar «Delega», de más a menos arriesgada:", t, 13900, 70)}</p>
                  <div style={{ display: "grid", gap: 9 }}>
                    {SUP.map((s, i) => {
                      const at = 14800 + i * 1200;
                      if (t < at) return null;
                      const sig = inn(t, 19200 + i * 1000, 500);
                      const tag = inn(t, 24000 + i * 500, 400);
                      return (
                        <div key={s.h} style={{ padding: "10px 14px", borderRadius: 12, border: "1px solid #ececf1", display: "grid", gap: 5, ...rise(inn(t, at, 400), 8) }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <b style={{ width: 20, color: CHAT }}>{i + 1}</b>
                            <b style={{ flex: 1 }}>{s.h}</b>
                            <span style={{ width: 90, height: 8, borderRadius: 4, background: "#f0eef6", overflow: "hidden" }}>
                              <i style={{ display: "block", height: "100%", width: `${s.risk * 100 * inn(t, at + 200, 700)}%`, background: s.risk > 0.6 ? "#e4462f" : AMBER }} />
                            </span>
                            <small style={{ width: 44, color: MUTED, fontSize: 11.5 }}>{s.lvl}</small>
                          </div>
                          {sig > 0 && (
                            <span style={{ paddingLeft: 30, color: "#3d3a4d", fontSize: 12.5, opacity: sig }}>
                              <b style={{ color: CHAT }}>Señal:</b> {s.s}
                              {tag > 0 && (
                                <span style={{ marginLeft: 8, padding: "2px 8px", borderRadius: 999, background: "#efeaff", color: VIOLET, fontWeight: 700, fontSize: 11, opacity: tag }}>
                                  Lo comprobamos con: {s.via}
                                </span>
                              )}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </Answer>
              </>
            )}
          </ChatShell>
        </AppWindow>
      </Camera>
      <div className="axr-vs__rule" style={{ opacity: window_(t, 1600, 6200), transform: `translateY(${(1 - inn(t, 1600)) * 14}px)` }}>
        <b>La regla</b> Pídele que busque dónde falla, no que te anime.
      </div>
      <Keys t={t} at={6800} label="⌘ V" x={640} y={600} />
      <Cursor
        t={t}
        path={[
          [600, [1000, 640]],
          [6000, [700, 560]],
          [6900, [720, 570]],
        ]}
        clicks={[6100]}
        hidden={t > 6900}
      />
    </div>
  );
}

// ── 07 · ChatGPT: el cliente concreto ─────────────────────
const CLIENTES = [
  { o: "Desarrollo web freelance que cobra por proyecto", m: "Cuando cierra un proyecto y tiene que cobrarlo" },
  { o: "Diseño freelance con 3–8 clientes recurrentes en remoto", m: "A fin de mes: facturas, recordatorios y emails pendientes" },
  { o: "Redacción freelance que empieza a tener clientes fuera", m: "La primera vez que factura en otra moneda" },
];

function ChatgptCliente({ t }: SceneProps) {
  const ask = "Mi cliente es demasiado amplio: «freelance». Propón 3 versiones más concretas: oficio, situación y el momento en que el problema le duele más…";
  const sent = t > 7800;
  const picked = t > 13000;
  const where = inn(t, 14200, 600);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={36} w={730} h={590} url="chatgpt.com">
        <ChatShell
          focus={!sent}
          input={
            !sent && t > 3600 ? (
              <span>
                {typed(ask, t, 3700, 40)}
                <Caret t={t} color={CHAT} />
              </span>
            ) : (
              <ChatPh />
            )
          }
        >
          <UserMsg small>Actúa como inversor escéptico…</UserMsg>
          <Answer style={{ opacity: 0.45, fontSize: 12 }}>
            <span style={{ display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>1 · Les duele lo bastante como para pagar · 2 · Se fían de delegar… · 3 · Puedes llegar a ellos…</span>
          </Answer>
          {sent && (
            <>
              <UserMsg style={rise(inn(t, 7900, 400))}>Mi cliente es demasiado amplio: «freelance». Propón 3 versiones más concretas…</UserMsg>
              <Answer style={rise(inn(t, 8400, 400))}>
                <div style={{ display: "grid", gap: 8 }}>
                  {CLIENTES.map((c, i) => {
                    const at = 8700 + i * 1200;
                    if (t < at) return null;
                    const sel = picked && i === 1;
                    return (
                      <div
                        key={c.o}
                        style={{
                          display: "flex",
                          gap: 12,
                          alignItems: "center",
                          padding: "10px 14px",
                          borderRadius: 12,
                          border: `1px solid ${sel ? VIOLET : "#ececf1"}`,
                          background: sel ? "#f3f0ff" : "#fff",
                          opacity: picked && !sel ? 0.45 : 1,
                          ...rise(inn(t, at, 400), 8),
                        }}
                      >
                        <b style={{ color: CHAT }}>{i + 1}</b>
                        <span style={{ flex: 1, display: "grid" }}>
                          <b>{typed(c.o, t, at, 80)}</b>
                          <small style={{ color: MUTED }}>Le duele más: {c.m}</small>
                        </span>
                        {sel && <span style={{ padding: "4px 10px", borderRadius: 999, background: VIOLET, color: "#fff", fontSize: 12, fontWeight: 700 }}>Elegido ✓</span>}
                      </div>
                    );
                  })}
                </div>
              </Answer>
            </>
          )}
        </ChatShell>
      </AppWindow>
      {where > 0 && (
        <div
          style={{
            position: "absolute",
            left: 800,
            top: 140,
            width: 430,
            padding: "18px 20px",
            borderRadius: 18,
            background: "#fff",
            boxShadow: "0 24px 60px rgba(0,0,0,.4)",
            display: "grid",
            gap: 10,
            zIndex: 20,
            opacity: where,
            transform: `translateX(${(1 - where) * 40}px)`,
          }}
        >
          <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: "0.1em", fontSize: 11 }}>TU CLIENTE, CONCRETO</small>
          <b style={{ fontSize: 17 }}>Diseño freelance, 3–8 clientes en remoto</b>
          <div style={{ display: "grid", gap: 4, fontSize: 13.5 }}>
            <span style={{ color: MUTED }}>Dónde se reúne</span>
            <span>r/freelance · r/graphic_design · grupos de diseño en LinkedIn</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, fontSize: 13 }}>
            <span style={{ color: MUTED, width: "100%" }}>Cómo lo dice</span>
            {["admin", "chasing invoices", "unpaid hours", "client emails"].map((w, i) => (
              <span key={w} style={{ padding: "4px 10px", borderRadius: 999, background: "#fff4ec", color: "#b2410f", fontWeight: 700, ...pop(inn(t, 15200 + i * 300, 400)) }}>
                «{w}»
              </span>
            ))}
          </div>
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [2800, [1000, 660]],
          [3500, [505, 576]],
          [7300, [505, 576]],
          [7600, [700, 584]],
          [12400, [560, 420]],
          [12900, [505, 450]],
          [16000, [600, 500]],
        ]}
        clicks={[3550, 7700, 12950]}
      />
      <Turn t={t} at={18000} min={6} />
    </div>
  );
}

// ── 08 · Reddit: buscar ───────────────────────────────────
const COMMENTS = [
  { u: "u/pixel_ejemplo", txt: "Honestly a full day a week. ", hl: "Sunday nights are for invoices.", v: 214 },
  { u: "u/studio_ejemplo", txt: "", hl: "I'd pay someone just to handle client emails.", v: 167 },
  { u: "u/linea_ejemplo", txt: "Tried a VA once, it ", hl: "took longer to explain than to do it myself.", v: 98 },
  { u: "u/trazo_ejemplo", txt: "", hl: "Invoicing in three currencies is a nightmare.", v: 76 },
];

function RedditBuscar({ t }: SceneProps) {
  const phase = t < 9800 ? 0 : t < 15300 ? 1 : 2;
  const q1 = "admin hours invoices";
  const q2 = "site:reddit.com freelance admin invoices";
  return (
    <div className="axr-vs axr-vs--dark">
      {phase === 0 && (
        <AppWindow x={90} y={36} w={1100} h={590} url="reddit.com/r/freelance" style={rise(inn(t, 0, 600), 30)}>
          <ForumShell
            focus={t > 3800}
            search={
              t > 4000 ? (
                <span>
                  <b style={{ padding: "2px 8px", marginRight: 6, borderRadius: 999, background: "#e9f5fd", color: "#0079d3", fontSize: 11 }}>r/freelance</b>
                  {typed(q1, t, 4200, 18)}
                  {t < 6000 && <Caret t={t} color="#0079d3" />}
                </span>
              ) : (
                <span style={{ color: "#878a8c" }}>Buscar en Reddit</span>
              )
            }
          >
            <div style={{ height: 70, background: `linear-gradient(90deg, ${FORUM}, #ff8b4d)` }} />
            <div style={{ background: "#fff", padding: "10px 40px 14px", display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ marginTop: -30, width: 64, height: 64, borderRadius: "50%", border: "4px solid #fff", background: "#ffe5d6", display: "grid", placeItems: "center", fontWeight: 800, color: FORUM, fontSize: 22 }}>f</span>
              <b style={{ fontSize: 22 }}>r/freelance</b>
              <span style={{ marginLeft: 10, padding: "5px 14px", borderRadius: 999, border: "1px solid #0079d3", color: "#0079d3", fontWeight: 700, fontSize: 12 }}>Unirse</span>
              <small style={{ marginLeft: "auto", color: "#787c7e" }}>Normas de la comunidad →</small>
            </div>
            <div style={{ padding: "14px 120px", display: "grid", gap: 10 }}>
              {t < 6500
                ? [0, 1, 2].map((i) => (
                    <div key={i} style={{ height: 76, borderRadius: 8, background: "#fff", border: "1px solid #ccc", padding: 14, display: "grid", gap: 8 }}>
                      <i style={bar(30)} />
                      <i style={bar(70, "#d7d9dc")} />
                    </div>
                  ))
                : THREADS.map((th, i) => <ThreadRow key={th.title} th={th} style={rise(inn(t, 6500 + i * 450, 400), 10)} />)}
            </div>
          </ForumShell>
        </AppWindow>
      )}
      {phase === 1 && (
        <AppWindow x={90} y={36} w={1100} h={590} url="google.com/search" style={rise(inn(t, 9800, 500), 20)}>
          <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "28px 60px", color: "#202124" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <ToolGlyph tool="google" size={30} />
              <div style={{ flex: 1, maxWidth: 640, height: 44, display: "flex", alignItems: "center", padding: "0 20px", borderRadius: 999, boxShadow: "0 1px 6px rgba(32,33,36,.28)", fontSize: 15 }}>
                {typed(q2, t, 10400, 22)}
                {t < 12400 && <Caret t={t} color="#1a73e8" />}
              </div>
            </div>
            <div style={{ marginTop: 26, display: "grid", gap: 22, paddingLeft: 50 }}>
              {THREADS.slice(0, 3).map((th, i) => (
                <div key={th.title} style={{ display: "grid", gap: 3, ...rise(inn(t, 12700 + i * 400, 400), 8) }}>
                  <small style={{ color: "#4d5156", fontSize: 12 }}>reddit.com › r › freelance › comments</small>
                  <b style={{ color: "#1a0dab", fontSize: 19, fontWeight: 400 }}>{th.title} : r/freelance</b>
                  <small style={{ color: "#4d5156", fontSize: 13 }}>{th.com} comentarios · {th.votes} votos · hace 3 días</small>
                </div>
              ))}
            </div>
          </div>
        </AppWindow>
      )}
      {phase === 2 && (
        <AppWindow x={90} y={36} w={1100} h={590} url="reddit.com/r/freelance/comments/…" style={rise(inn(t, 15300, 500), 20)}>
          <ForumShell search={<span style={{ color: "#878a8c" }}>Buscar en r/freelance</span>}>
            <div style={{ padding: "16px 120px", display: "grid", gap: 10 }}>
              <ThreadRow th={THREADS[0]} hl />
              <div style={{ background: "#fff", borderRadius: 8, border: "1px solid #ccc", padding: "8px 18px", display: "grid", gap: 2 }}>
                {COMMENTS.map((c, i) => {
                  const at = 16300 + i * 700;
                  const mark = prog(t, 19800 + i * 1200, 20800 + i * 1200);
                  return (
                    <div key={c.u} style={{ padding: "10px 0 10px 14px", borderLeft: "2px solid #edeff1", display: "grid", gap: 4, ...rise(inn(t, at, 400), 8) }}>
                      <small style={{ color: "#787c7e", fontSize: 11.5 }}>
                        <b style={{ color: "#1a1a1b" }}>{c.u}</b> · hace 2 días · {c.v} votos
                      </small>
                      <span style={{ fontSize: 15 }}>
                        {c.txt}
                        <span
                          style={{
                            backgroundImage: `linear-gradient(${AMBER}88, ${AMBER}88)`,
                            backgroundRepeat: "no-repeat",
                            backgroundSize: `${mark * 100}% 100%`,
                            borderRadius: 3,
                          }}
                        >
                          {c.hl}
                        </span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </ForumShell>
        </AppWindow>
      )}
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 588,
          zIndex: 20,
          padding: "5px 12px",
          borderRadius: 999,
          background: "rgba(22,19,38,.82)",
          color: "#fff",
          fontSize: 12,
          fontWeight: 700,
          opacity: inn(t, 6800),
        }}
      >
        Hilos de ejemplo
      </div>
      <Toast t={t} at={10200} until={15000} x={150} y={520}>
        Truco: site:reddit.com + las palabras de tu cliente
      </Toast>
      <Cursor
        t={t}
        path={[
          [600, [1000, 620]],
          [3600, [520, 104]],
          [6200, [520, 104]],
          [8400, [560, 300]],
          [9800, [560, 300]],
          [10200, [560, 126]],
          [13600, [560, 126]],
          [14600, [520, 205]],
          [15300, [520, 205]],
          [18000, [1000, 600]],
        ]}
        clicks={[3800, 10300, 14800]}
        hidden={t > 18500}
      />
    </div>
  );
}

// ── 09 · Reddit: las frases a una tabla ───────────────────
const FRASES = [
  { f: "Sunday nights are for invoices.", tema: "Tiempo perdido", c: VIOLET },
  { f: "Chasing late invoices is killing me.", tema: "Cobros", c: "#e4462f" },
  { f: "I'd pay someone just to handle client emails.", tema: "Delegar", c: OK },
  { f: "Took longer to explain than to do it myself.", tema: "Objeción", c: "#d97706" },
  { f: "Invoicing in three currencies is a nightmare.", tema: "Cobros", c: "#e4462f" },
];
const TALLY = [
  { k: "Tiempo perdido", n: 5, c: VIOLET },
  { k: "Cobros", n: 4, c: "#e4462f" },
  { k: "Delegar", n: 3, c: OK },
  { k: "Objeción: explicar cuesta", n: 2, c: "#d97706" },
];

function RedditFrases({ t }: SceneProps) {
  const rowTop = (i: number) => 150 + i * 50;
  const tally = inn(t, 9000, 600);
  return (
    <div className="axr-vs axr-vs--soft">
      {/* Los comentarios, a la izquierda */}
      <div style={{ position: "absolute", left: 50, top: 60, width: 360, display: "grid", gap: 10, ...rise(inn(t, 0, 500), 20) }}>
        <small style={{ color: MUTED, fontWeight: 700, letterSpacing: "0.08em", fontSize: 12 }}>COMENTARIOS (EJEMPLO)</small>
        {FRASES.map((f, i) => {
          const gone = prog(t, 600 + i * 900, 1300 + i * 900);
          return (
            <div key={f.f} style={{ padding: "12px 14px", borderRadius: 12, background: "#fff", border: "1px solid #ebe9f4", fontSize: 14, display: "flex", gap: 10, alignItems: "center", opacity: 1 - gone * 0.55 }}>
              <Glyph g="forum" size={20} />
              <span style={{ fontStyle: "italic" }}>{f.f}</span>
            </div>
          );
        })}
      </div>
      {/* La tabla */}
      <div style={{ position: "absolute", left: 460, top: 60, width: 770, borderRadius: 18, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.18)", overflow: "hidden", ...rise(inn(t, 200, 600), 30) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 20px", borderBottom: "1px solid #ebe9f4" }}>
          <Glyph g="sheet" size={24} />
          <b style={{ fontSize: 17 }}>Frases reales · Delega</b>
          <small style={{ marginLeft: "auto", color: MUTED }}>{t > 8000 ? "14 frases · 2 comunidades" : `${Math.min(5, Math.floor(prog(t, 600, 5100) * 5 + 0.0001))} frases`}</small>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 170px 120px", padding: "8px 20px", fontSize: 12, color: MUTED, fontWeight: 700, background: "#f7f6fb" }}>
          <span>Frase (tal cual)</span>
          <span>Tema</span>
          <span>Fuente</span>
        </div>
        <div style={{ height: 262 }} />
        <div style={{ padding: "10px 20px 14px", color: MUTED, fontSize: 13, opacity: inn(t, 8000) }}>+ 9 frases más…</div>
      </div>
      {FRASES.map((f, i) => {
        const at = 600 + i * 900;
        const fly = ease.inOut(prog(t, at, at + 700));
        if (fly <= 0) return null;
        const x0 = 50;
        const y0 = 86 + i * 54;
        const x1 = 480;
        const y1 = rowTop(i);
        const landed = fly >= 1;
        const tag = inn(t, 4600 + i * 700, 400);
        return (
          <div
            key={f.f}
            style={{
              position: "absolute",
              left: x0 + (x1 - x0) * fly,
              top: y0 + (y1 - y0) * fly,
              width: 730,
              height: 46,
              display: "grid",
              gridTemplateColumns: "1fr 170px 120px",
              alignItems: "center",
              padding: "0 0 0 0",
              fontSize: 14.5,
              borderBottom: landed ? "1px solid #f0eef6" : "none",
              zIndex: landed ? 2 : 10,
              filter: landed ? "none" : "drop-shadow(0 10px 18px rgba(41,29,112,.25))",
            }}
          >
            <span style={{ fontStyle: "italic", padding: landed ? 0 : "8px 12px", background: landed ? "transparent" : "#fff", borderRadius: 10 }}>«{f.f}»</span>
            <span>
              {tag > 0 && (
                <span style={{ padding: "4px 10px", borderRadius: 999, background: `${f.c}1a`, color: f.c, fontWeight: 700, fontSize: 12.5, ...pop(tag) }}>{f.tema}</span>
              )}
            </span>
            <span style={{ color: "#0079d3", fontSize: 12.5, opacity: landed ? 1 : 0 }}>r/freelance →</span>
          </div>
        );
      })}
      {/* El recuento por tema */}
      <div style={{ position: "absolute", left: 460, top: 470, width: 770, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, ...rise(tally, 20) }}>
        {TALLY.map((x, i) => {
          const p = ease.out(prog(t, 9400 + i * 500, 10600 + i * 500));
          const isObj = i === 3 && t > 13000;
          return (
            <div key={x.k} style={{ padding: "12px 14px", borderRadius: 14, background: "#fff", boxShadow: isObj ? `0 0 0 3px ${AMBER}` : "0 10px 30px rgba(41,29,112,.12)", display: "grid", gap: 6 }}>
              <small style={{ color: MUTED, fontSize: 12, fontWeight: 600 }}>{x.k}</small>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
                <b style={{ fontSize: 28, lineHeight: 1 }}>{Math.round(x.n * p)}</b>
                <i style={{ flex: 1, height: 10, borderRadius: 5, background: "#f0eef6" }}>
                  <i style={{ display: "block", height: "100%", width: `${(x.n / 5) * 100 * p}%`, borderRadius: 5, background: x.c }} />
                </i>
              </div>
            </div>
          );
        })}
      </div>
      <div className="axr-vs__rule" style={{ left: 50, bottom: 110, opacity: window_(t, 13200, 21500), transform: `translateY(${(1 - inn(t, 13200)) * 14}px)` }}>
        <b>Las objeciones</b> Te dicen qué tendrá que resolver tu oferta: aquí, que delegar no cueste explicarlo.
      </div>
      <Turn t={t} at={18000} min={7} />
    </div>
  );
}

// ── 10 · La encuesta en Google Forms ──────────────────────
function FormsCrear({ t }: SceneProps) {
  const inChat = t < 10600;
  const title = t > 11800 ? typed("Tu administración como freelance", t, 11900, 26) : "";
  const desc = typed("2 minutos. Es una investigación: no vendo nada y compartiré los resultados.", t, 13600, 40);
  const qs = ENCUESTA_EJEMPLO.slice(0, 5);
  const scroll = track(t, [
    [0, 0],
    [21500, 0],
    [24500, 250],
    [28000, 250],
  ]);
  return (
    <div className="axr-vs axr-vs--dark">
      {inChat ? (
        <AppWindow x={90} y={36} w={1100} h={590} url="chatgpt.com" style={rise(inn(t, 0, 500), 20)}>
          <ChatShell input={<ChatPh />}>
            <UserMsg style={rise(inn(t, 300, 400))}>Escribe una encuesta de 7 preguntas para validar este problema… Pregunta por lo que la persona ya hace, nunca por lo que haría.</UserMsg>
            <Answer style={rise(inn(t, 1200, 400))}>
              <p style={{ margin: "0 0 8px" }}>{typed("Aquí tienes la encuesta, con el tipo de respuesta de cada pregunta:", t, 1400, 70)}</p>
              <div style={{ display: "grid", gap: 5 }}>
                {ENCUESTA_EJEMPLO.map((q, i) => {
                  const at = 4200 + i * 800;
                  if (t < at) return null;
                  return (
                    <div key={q.q} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 12.5, ...rise(inn(t, at, 300), 6) }}>
                      <b style={{ width: 14, color: CHAT }}>{i + 1}</b>
                      <span style={{ flex: 1 }}>{q.q}</span>
                      <span style={{ padding: "2px 8px", borderRadius: 999, background: "#efeaff", color: FORMS, fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>{q.type}</span>
                    </div>
                  );
                })}
              </div>
            </Answer>
          </ChatShell>
        </AppWindow>
      ) : (
        <AppWindow x={90} y={36} w={1100} h={590} url="docs.google.com/forms" style={rise(inn(t, 10600, 500), 20)}>
          <FormsShell title={title || "Formulario sin título"} tab="q">
            <div style={{ position: "absolute", left: "50%", width: 640, marginLeft: -340, top: 18 - scroll, display: "grid", gap: 12 }}>
              <div style={{ padding: "18px 22px", borderRadius: 8, background: "#fff", borderTop: `10px solid ${FORMS}`, boxShadow: "0 1px 2px rgba(0,0,0,.12)", display: "grid", gap: 8 }}>
                <b style={{ fontSize: 26, fontWeight: 400, minHeight: 34 }}>
                  {title || <span style={{ color: "#80868b" }}>Formulario sin título</span>}
                  {t > 11800 && t < 13500 && <Caret t={t} color={FORMS} />}
                </b>
                <span style={{ fontSize: 13.5, color: desc ? "#202124" : "#80868b", minHeight: 18 }}>
                  {desc || "Descripción del formulario"}
                  {t > 13600 && !typingDone("2 minutos. Es una investigación: no vendo nada y compartiré los resultados.", t, 13600, 40) && <Caret t={t} color={FORMS} />}
                </span>
              </div>
              {qs.map((q, i) => {
                const at = 17200 + i * 1300;
                if (t < at) return null;
                const last = t < at + 1300 || i === qs.length - 1;
                return <QCard key={q.q} q={q} active={last} style={rise(inn(t, at, 400), 14)} />;
              })}
            </div>
            {/* La barra flotante con el «+» */}
            <div style={{ position: "absolute", left: "50%", marginLeft: 320, top: 110, width: 40, padding: "10px 0", borderRadius: 8, background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,.2)", display: "grid", justifyItems: "center", gap: 14, color: "#5f6368", fontSize: 18, fontWeight: 700 }}>
              <span style={{ color: t > 16800 && t < 23500 && (t - 16800) % 1300 < 300 ? FORMS : "#5f6368" }}>＋</span>
              <span style={{ fontSize: 13 }}>Tt</span>
              <span style={{ fontSize: 13 }}>▭</span>
              <span style={{ fontSize: 13 }}>≡</span>
            </div>
          </FormsShell>
        </AppWindow>
      )}
      <div className="axr-vs__rule" style={{ opacity: window_(t, 4400, 10200), transform: `translateY(${(1 - inn(t, 4400)) * 14}px)` }}>
        <b>La regla</b> Pregunta por lo que ya hacen, no por lo que harían.
      </div>
      <Cursor
        t={t}
        path={[
          [10800, [900, 600]],
          [11600, [420, 215]],
          [13300, [420, 215]],
          [13500, [420, 252]],
          [16500, [420, 252]],
          [17000, [980, 290]],
          [23600, [980, 290]],
          [25000, [900, 500]],
        ]}
        clicks={[11700, 13500, 17100, 18400, 19700, 21000, 22300]}
        hidden={inChat}
      />
    </div>
  );
}

// ── 11 · Precio, email y enlace ───────────────────────────
function FormsPrecio({ t }: SceneProps) {
  const q6 = ENCUESTA_EJEMPLO[5];
  const q7 = ENCUESTA_EJEMPLO[6];
  const opts = Math.min(q6.opts.length, Math.floor(prog(t, 4000, 6800) * q6.opts.length + 0.0001));
  const required = t < 11600;
  const modal = inn(t, 14300, 350);
  const linkTab = t > 15300;
  const short = t > 16600;
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [3600, [640, 360, 1]],
          [4600, [620, 390, 1.3]],
          [8800, [620, 390, 1.3]],
          [9800, [700, 470, 1.3]],
          [13200, [700, 470, 1.3]],
          [14100, [640, 360, 1]],
        ]}
      >
        <AppWindow x={90} y={36} w={1100} h={590} url="docs.google.com/forms">
          <FormsShell title="Tu administración como freelance" tab="q" sendPress={t > 13900 && t < 14200}>
            <div style={{ position: "absolute", left: "50%", width: 640, marginLeft: -340, top: 18, display: "grid", gap: 12 }}>
              <QCard q={ENCUESTA_EJEMPLO[4]} style={{ opacity: 0.6 }} />
              <QCard q={q6} active={t < 9000} optsShown={opts}>
                {t > 4000 && t < 9000 && (
                  <span style={{ fontSize: 12, color: "#80868b" }}>Añadir opción o añadir «Otro»</span>
                )}
              </QCard>
              <QCard q={q7} active={t > 9000} required={required}>
                {t > 9000 && (
                  <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 10, paddingTop: 10, borderTop: "1px solid #e0e0e0", fontSize: 12.5, color: "#3c4043" }}>
                    Obligatoria
                    <span style={{ position: "relative", width: 34, height: 14, borderRadius: 7, background: required ? "#c6b3f0" : "#bdc1c6" }}>
                      <i style={{ position: "absolute", top: -3, left: required ? 16 : -2, width: 20, height: 20, borderRadius: "50%", background: required ? FORMS : "#fff", boxShadow: "0 1px 3px rgba(0,0,0,.3)", transition: "none" }} />
                    </span>
                  </div>
                )}
              </QCard>
            </div>
          </FormsShell>
        </AppWindow>
        <Spot t={t} at={9800} until={13000} x={800} y={568} w={130} h={38} r={8} />
        {/* Dentro de la cámara: el puntero va en coordenadas del escenario. */}
        <Cursor
          t={t}
          path={[
            [9000, [820, 640]],
            [11200, [900, 588]],
            [13000, [900, 588]],
            [13800, [1088, 103]],
            [14600, [1088, 103]],
            [15100, [600, 232]],
            [16200, [600, 232]],
            [16500, [375, 345]],
            [17300, [375, 345]],
            [17600, [864, 345]],
            [19000, [900, 520]],
          ]}
          clicks={[11500, 13900, 15200, 16600, 17700]}
          hidden={t < 9000}
        />
      </Camera>
      {modal > 0 && (
        <div style={{ position: "absolute", inset: 0, zIndex: 25, background: `rgba(22,19,38,${0.45 * modal})` }}>
          <div
            style={{
              position: "absolute",
              left: 340,
              top: 150,
              width: 600,
              padding: "22px 26px",
              borderRadius: 10,
              background: "#fff",
              boxShadow: "0 24px 60px rgba(0,0,0,.4)",
              display: "grid",
              gap: 16,
              ...pop(modal),
            }}
          >
            <b style={{ fontSize: 20, fontWeight: 500 }}>Enviar formulario</b>
            <div style={{ display: "flex", gap: 26, alignItems: "center", borderBottom: "1px solid #e0e0e0", fontSize: 13, color: "#5f6368" }}>
              <span>Enviar a través de</span>
              {["Correo", "Enlace", "Insertar"].map((k) => {
                const on = (k === "Enlace" && linkTab) || (k === "Correo" && !linkTab);
                return (
                  <span key={k} style={{ padding: "8px 4px", color: on ? FORMS : "#5f6368", fontWeight: on ? 700 : 500, borderBottom: `3px solid ${on ? FORMS : "transparent"}` }}>
                    {k}
                  </span>
                );
              })}
            </div>
            {linkTab ? (
              <>
                <div style={{ display: "grid", gap: 6 }}>
                  <small style={{ color: "#5f6368" }}>Enlace</small>
                  <span style={{ padding: "10px 0", borderBottom: `2px solid ${short ? FORMS : "#dadce0"}`, fontSize: 15, fontFamily: "var(--axr-code, monospace)" }}>
                    {short ? "https://forms.gle/Dk7Ejemplo2" : "https://docs.google.com/forms/d/e/1FAIpQLSe…/viewform?usp=sf_link"}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13.5 }}>
                  <span style={{ display: "grid", placeItems: "center", width: 18, height: 18, borderRadius: 3, background: short ? FORMS : "#fff", border: `2px solid ${short ? FORMS : "#5f6368"}`, color: "#fff", fontSize: 12, fontWeight: 800 }}>{short ? "✓" : ""}</span>
                  Acortar URL
                  <span style={{ marginLeft: "auto", padding: "8px 20px", borderRadius: 4, color: FORMS, fontWeight: 700, background: t > 17600 && t < 17900 ? "#efeaff" : "transparent" }}>Copiar</span>
                </div>
              </>
            ) : (
              <div style={{ display: "grid", gap: 8 }}>
                <i style={bar(60)} />
                <i style={bar(90)} />
                <i style={bar(40)} />
              </div>
            )}
          </div>
        </div>
      )}
      <Toast t={t} at={17800} until={21500} x={520} y={460} tone="ok">
        ✓ Enlace copiado
      </Toast>
      <Turn t={t} at={19500} min={8} />
    </div>
  );
}

// ── 12 · Los criterios ────────────────────────────────────
function Criterios({ t }: SceneProps) {
  const cards = [
    { k: "Respuestas", big: Math.round(track(t, [[5800, 0], [7400, 30]])), unit: "", pre: "≥ ", s: "para que no sea casualidad", at: 5500 },
    { k: "Dolor", big: Math.round(track(t, [[8000, 0], [9400, 50]])), unit: " %", pre: "≥ ", s: "dedica más de 4 h a la semana", at: 7700 },
    { k: "Compromiso", big: Math.round(track(t, [[11200, 0], [12600, 20]])), unit: " %", pre: "≥ ", s: "deja su email para probarlo", at: 11000 },
  ];
  const rule = inn(t, 13200, 600);
  const lock = inn(t, 15200, 500);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Tus criterios, <em>antes</em> de lanzar
      </h2>
      {cards.map((c, i) => (
        <div
          key={c.k}
          style={{
            position: "absolute",
            left: 110 + i * 360,
            top: 170,
            width: 330,
            padding: "24px 26px",
            borderRadius: 22,
            background: "#fff",
            boxShadow: "0 24px 60px rgba(0,0,0,.35)",
            display: "grid",
            gap: 6,
            ...pop(inn(t, c.at, 600)),
          }}
        >
          <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: "0.1em", fontSize: 12 }}>{c.k.toUpperCase()}</small>
          <b style={{ fontSize: 62, letterSpacing: "-0.04em", lineHeight: 1.05 }}>
            <span style={{ fontSize: 34, color: MUTED }}>{c.pre}</span>
            {c.big}
            {c.unit}
          </b>
          <span style={{ color: MUTED, fontSize: 15 }}>{c.s}</span>
        </div>
      ))}
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 420,
          width: 1050,
          padding: "18px 24px",
          borderRadius: 18,
          background: "rgba(255,255,255,.08)",
          border: "1px solid rgba(255,255,255,.16)",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          gap: 20,
          fontSize: 17,
          ...rise(rule, 20),
        }}
      >
        <b style={{ color: "#b9b2ff", fontSize: 13, letterSpacing: "0.1em" }}>DECISIÓN</b>
        <span>
          <b style={{ color: "#7ee0cf" }}>3 de 3</b> → sigo
        </span>
        <span>
          <b style={{ color: AMBER }}>2 de 3</b> → ajusto
        </span>
        <span>
          <b style={{ color: "#ff8a6a" }}>0–1</b> → descarto o cambio de cliente
        </span>
        <span
          style={{
            marginLeft: "auto",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 14px",
            borderRadius: 999,
            background: OK,
            fontWeight: 700,
            fontSize: 14,
            ...pop(lock),
          }}
        >
          <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden>
            <path d="M3 7V5a4 4 0 0 1 8 0v2M1.5 7h11v8h-11z" fill="none" stroke="#fff" strokeWidth="1.8" />
          </svg>
          Escrito · revisión en 7 días
        </span>
      </div>
    </div>
  );
}

// ── 13 · Difundir ─────────────────────────────────────────
function Difundir({ t }: SceneProps) {
  const msg = MENSAJE_TEMPLATE.replace("[nombre]", "Alex")
    .replace("[tu cliente]", "quien diseña en freelance")
    .replace("[tu problema]", "su administración")
    .replace("[enlace]", "forms.gle/Dk7Ejemplo2");
  const sent = t > 8400;
  const dms = Math.round(track(t, [
    [14000, 0],
    [17600, 20],
  ]));
  const channels = [
    {
      k: "Comunidades",
      at: 9000,
      body: (
        <div style={{ display: "grid", gap: 6, fontSize: 13.5 }}>
          {["Normas leídas", "¿Encuestas? Sólo en el hilo semanal", "Pregunta por experiencias, sin vender"].map((r, i) => (
            <span key={r} style={{ display: "flex", gap: 8, alignItems: "center", ...rise(inn(t, 9800 + i * 900, 400), 8) }}>
              <i style={{ display: "grid", placeItems: "center", width: 18, height: 18, borderRadius: 5, background: OK, color: "#fff", fontStyle: "normal", fontSize: 11, fontWeight: 800 }}>✓</i>
              {r}
            </span>
          ))}
        </div>
      ),
    },
    {
      k: "Uno a uno",
      at: 13800,
      body: (
        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <b style={{ fontSize: 46, letterSpacing: "-0.04em" }}>{dms}</b>
          <span style={{ color: MUTED, fontSize: 14 }}>/ 20 mensajes a personas que encajan y no te conocen</span>
        </div>
      ),
    },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 70, top: 60, width: 560, borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.18)", overflow: "hidden", ...rise(inn(t, 0, 600), 30) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 18px", borderBottom: "1px solid #ebe9f4" }}>
          <span style={{ display: "grid", placeItems: "center", width: 34, height: 34, borderRadius: "50%", background: "#ffe5d6", color: FORUM, fontWeight: 800 }}>A</span>
          <span style={{ display: "grid" }}>
            <b style={{ fontSize: 15 }}>Alex · diseño freelance</b>
            <small style={{ color: MUTED, fontSize: 12 }}>Mensaje directo</small>
          </span>
        </div>
        <div style={{ height: 300, padding: 18, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
          {sent && (
            <div style={{ alignSelf: "flex-end", maxWidth: "88%", padding: "12px 16px", borderRadius: "18px 18px 4px 18px", background: VIOLET, color: "#fff", fontSize: 14, lineHeight: 1.45, whiteSpace: "pre-wrap", ...rise(inn(t, 8500, 400), 12) }}>
              {msg}
            </div>
          )}
          {sent && <small style={{ alignSelf: "flex-end", marginTop: 6, color: MUTED, fontSize: 11.5, opacity: inn(t, 9200) }}>Enviado ✓</small>}
        </div>
        <div style={{ margin: "0 14px 14px", padding: "12px 14px", minHeight: 96, borderRadius: 14, border: `1px solid ${!sent && t > 3200 ? VIOLET : "#e3e1ec"}`, fontSize: 13.5, lineHeight: 1.45, whiteSpace: "pre-wrap", color: INK }}>
          {!sent ? (
            t > 3400 ? (
              <>
                {typed(msg, t, 3500, 60)}
                <Caret t={t} color={VIOLET} />
              </>
            ) : (
              <span style={{ color: "#9a96ad" }}>Escribe un mensaje…</span>
            )
          ) : (
            <span style={{ color: "#9a96ad" }}>Escribe un mensaje…</span>
          )}
        </div>
      </div>
      <div className="axr-vs__rule" style={{ left: 70, bottom: 110, opacity: window_(t, 4200, 8600), transform: `translateY(${(1 - inn(t, 4200)) * 14}px)` }}>
        <b>El tono</b> Investigas, no vendes. Y prometes compartir lo que aprendas.
      </div>
      {channels.map((c, i) => (
        <div
          key={c.k}
          style={{
            position: "absolute",
            left: 680,
            top: 60 + i * 230,
            width: 530,
            padding: "20px 24px",
            borderRadius: 20,
            background: "#fff",
            boxShadow: "0 20px 60px rgba(41,29,112,.16)",
            display: "grid",
            gap: 12,
            ...rise(inn(t, c.at, 600), 24),
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {i === 0 ? <Glyph g="forum" size={28} /> : <ToolGlyph tool="mail" size={28} />}
            <b style={{ fontSize: 19 }}>{c.k}</b>
          </div>
          {c.body}
        </div>
      ))}
      <Turn t={t} at={18500} min={5} />
    </div>
  );
}

// ── 14 · Errores habituales ───────────────────────────────
function Persona({ c, x }: { c: string; x: number }) {
  return (
    <svg width="44" height="54" viewBox="0 0 44 54" style={{ position: "absolute", left: x, top: 46 }} aria-hidden>
      <circle cx="22" cy="15" r="11" fill={c} />
      <path d="M2 54c0-14 9-22 20-22s20 8 20 22z" fill={c} />
    </svg>
  );
}

function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "«¿Lo comprarías?»", fix: "«¿Qué hiciste la última vez?»" },
    { at: 9000, title: "Preguntar a tu entorno", fix: "Personas que encajan y no te conocen" },
    { at: 14000, title: "Defender tu solución", fix: "Enamórate del problema" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 errores que <em>tumban</em> una validación
      </h2>
      {cards.map((c, i) => {
        const p = inn(t, c.at, 600);
        const fixed = prog(t, c.at + 2600, c.at + 3400);
        const ok = fixed > 0.5;
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 90 + i * 380, ...pop(p) }}>
            <span className="axr-vs__err-n">0{i + 1}</span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock" style={{ position: "relative" }}>
              {i === 0 && <p style={{ color: ok ? INK : "#8a8597" }}>{ok ? "¿Qué hiciste la última vez que te pasó?" : "¿Lo comprarías?"}</p>}
              {i === 0 && !ok && (
                <span style={{ position: "absolute", right: 18, top: 16, padding: "4px 10px", borderRadius: 999, background: "#fff", fontWeight: 800, fontSize: 13, ...pop(inn(t, c.at + 1000, 400)) }}>«¡Sí, claro!»</span>
              )}
              {i === 1 && (
                <div style={{ position: "relative", width: 260, height: 120 }}>
                  {[0, 1, 2, 3].map((k) => (
                    <Persona key={k} x={20 + k * 58} c={ok ? ["#5b4bf5", "#0f9d8a", "#e4462f", "#d97706"][k] : "#c9c4dc"} />
                  ))}
                  <span style={{ position: "absolute", left: 0, right: 0, top: 4, textAlign: "center", fontSize: 13, fontWeight: 700, color: ok ? OK : "#8a8597" }}>
                    {ok ? "Tu cliente, de verdad" : "Familia y amistades"}
                  </span>
                </div>
              )}
              {i === 2 && (
                <div style={{ display: "grid", gap: 10, justifyItems: "center" }}>
                  <span style={{ padding: "8px 16px", borderRadius: 10, background: ok ? "#e8e6f2" : VIOLET, color: ok ? "#8a8597" : "#fff", fontWeight: 800, fontSize: 16, transform: `scale(${1 - fixed * 0.15})` }}>Mi solución</span>
                  <span style={{ padding: "8px 16px", borderRadius: 10, background: ok ? OK : "#e8e6f2", color: ok ? "#fff" : "#8a8597", fontWeight: 800, fontSize: 16, transform: `scale(${0.85 + fixed * 0.25})` }}>El problema</span>
                </div>
              )}
            </div>
            <span className={`axr-vs__err-tag${ok ? " is-ok" : ""}`}>{ok ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 570, textAlign: "center", color: "#b9b2ff", fontSize: 18, fontWeight: 700, ...rise(inn(t, 18500)) }}>
        Si el problema es real, la solución se puede cambiar.
      </div>
    </div>
  );
}

// ── 15 · La escalera de señales ───────────────────────────
function Senales({ t }: SceneProps) {
  const steps = [
    { k: "«Me encanta la idea»", s: "No cuesta nada", at: 3500 },
    { k: "Responde la encuesta", s: "2 minutos", at: 6000 },
    { k: "Deja su email", s: "Algo de confianza", at: 8000 },
    { k: "Acepta una llamada", s: "15 minutos de su tiempo", at: 9800 },
    { k: "Paga una reserva", s: "Dinero", at: 13000 },
  ];
  const climb = track(t, [
    [17000, 0],
    [19400, 4],
  ]);
  const W0 = 200;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        La escalera de <em>señales</em>
      </h2>
      <div style={{ position: "absolute", left: 110, top: 590, width: 1060, height: 2, background: "rgba(255,255,255,.2)" }} />
      {steps.map((s, i) => {
        const p = inn(t, s.at, 600);
        const h = 70 + i * 80;
        const weak = i === 0 && t > 5000;
        return (
          <div
            key={s.k}
            style={{
              position: "absolute",
              left: 110 + i * (W0 + 15),
              top: 590 - h * p,
              width: W0,
              height: h * p,
              borderRadius: "16px 16px 0 0",
              background: i === 4 ? `linear-gradient(180deg, ${OK}, #0b7a6b)` : `rgba(141,125,255,${0.18 + i * 0.14})`,
              overflow: "visible",
              opacity: Math.min(1, p * 1.4),
            }}
          >
            <div style={{ position: "absolute", left: 0, right: 0, top: -74, display: "grid", gap: 2, color: "#fff", textAlign: "center", opacity: p }}>
              <b style={{ fontSize: 17, textDecoration: weak ? "line-through" : "none", textDecorationColor: "#ff8a6a" }}>{s.k}</b>
              <small style={{ color: "#c9c3ff", fontSize: 13 }}>{s.s}</small>
            </div>
          </div>
        );
      })}
      <span style={{ position: "absolute", left: 110, top: 604, color: "#ff8a6a", fontWeight: 800, fontSize: 13, letterSpacing: "0.1em", opacity: inn(t, 4000) }}>SEÑAL DÉBIL</span>
      <span style={{ position: "absolute", right: 110, top: 604, color: "#7ee0cf", fontWeight: 800, fontSize: 13, letterSpacing: "0.1em", opacity: inn(t, 13400) }}>SEÑAL FUERTE</span>
      {t > 17000 && (
        <span
          style={{
            position: "absolute",
            left: 110 + climb * (W0 + 15) + W0 / 2 - 14,
            top: 590 - (70 + climb * 80) + 14 - Math.abs(Math.sin(climb * Math.PI)) * 30,
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: AMBER,
            boxShadow: "0 0 0 6px rgba(255,181,71,.25)",
            zIndex: 5,
          }}
        />
      )}
    </div>
  );
}

// ── 16 · El veredicto ─────────────────────────────────────
const Q3 = [
  { k: "Menos de 2", n: 4 },
  { k: "2–4", n: 9 },
  { k: "4–8", n: 15 },
  { k: "Más de 8", n: 6 },
];
const Q6 = [
  { k: "Nada", n: 3 },
  { k: "Hasta 90 €", n: 8 },
  { k: "90–150 €", n: 14 },
  { k: "150–250 €", n: 6 },
  { k: "Más de 250 €", n: 3 },
];

function HBars({ rows, t, at, hl, max }: { rows: { k: string; n: number }[]; t: number; at: number; hl: number[]; max: number }) {
  return (
    <div style={{ display: "grid", gap: 6 }}>
      {rows.map((r, i) => {
        const p = ease.out(prog(t, at + i * 200, at + 900 + i * 200));
        return (
          <div key={r.k} style={{ display: "grid", gridTemplateColumns: "100px 1fr 30px", alignItems: "center", gap: 10, fontSize: 12.5 }}>
            <span style={{ color: "#3c4043" }}>{r.k}</span>
            <i style={{ height: 16, borderRadius: 3, background: "#f1f3f4" }}>
              <i style={{ display: "block", height: "100%", width: `${(r.n / max) * 100 * p}%`, borderRadius: 3, background: hl.includes(i) ? FORMS : "#c9b8f0" }} />
            </i>
            <b style={{ textAlign: "right" }}>{Math.round(r.n * p)}</b>
          </div>
        );
      })}
    </div>
  );
}

function Veredicto({ t }: SceneProps) {
  const total = Math.round(track(t, [
    [800, 0],
    [3400, 34],
  ]));
  const sheet = inn(t, 10200, 600);
  const card = inn(t, 13500, 600);
  const crit = [
    { k: "Respuestas", v: "34", goal: "≥ 30", at: 14200 },
    { k: "Dolor: más de 4 h", v: "62 %", goal: "≥ 50 %", at: 15200 },
    { k: "Compromiso: email", v: "26 %", goal: "≥ 20 %", at: 16200 },
  ];
  const price = inn(t, 19000, 600);
  const verdict = inn(t, 23000, 500);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={760} h={600} url="docs.google.com/forms" style={rise(inn(t, 0, 500), 20)}>
        <FormsShell title="Tu administración como freelance" tab="r" responses={total}>
          <div style={{ position: "absolute", left: 30, right: 30, top: 16, display: "grid", gap: 12 }}>
            <div style={{ padding: "16px 20px", borderRadius: 8, background: "#fff", boxShadow: "0 1px 2px rgba(0,0,0,.12)", display: "flex", alignItems: "center", gap: 14 }}>
              <b style={{ fontSize: 28, fontWeight: 400 }}>{total} respuestas</b>
              <span
                style={{
                  marginLeft: "auto",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "7px 12px",
                  borderRadius: 6,
                  border: "1px solid #dadce0",
                  fontSize: 12.5,
                  color: SHEET,
                  fontWeight: 600,
                  background: t > 9800 && t < 10200 ? "#e6f4ea" : "#fff",
                }}
              >
                <Glyph g="sheet" size={18} /> Ver en Hojas de cálculo
              </span>
            </div>
            <div style={{ padding: "16px 20px", borderRadius: 8, background: "#fff", boxShadow: "0 1px 2px rgba(0,0,0,.12)", display: "grid", gap: 10 }}>
              <b style={{ fontSize: 14, fontWeight: 500 }}>{ENCUESTA_EJEMPLO[2].q}</b>
              <small style={{ color: "#5f6368" }}>34 respuestas</small>
              <HBars rows={Q3} t={t} at={4600} hl={[2, 3]} max={16} />
            </div>
            <div style={{ padding: "16px 20px", borderRadius: 8, background: "#fff", boxShadow: "0 1px 2px rgba(0,0,0,.12)", display: "grid", gap: 10 }}>
              <b style={{ fontSize: 14, fontWeight: 500 }}>{ENCUESTA_EJEMPLO[5].q}</b>
              <small style={{ color: "#5f6368" }}>34 respuestas</small>
              <HBars rows={Q6} t={t} at={6600} hl={[2]} max={16} />
            </div>
          </div>
        </FormsShell>
      </AppWindow>
      {sheet > 0 && (
        <div
          style={{
            position: "absolute",
            left: 120,
            top: 360,
            width: 600,
            zIndex: 12,
            borderRadius: 12,
            background: "#fff",
            boxShadow: "0 24px 60px rgba(41,29,112,.3)",
            overflow: "hidden",
            opacity: Math.min(sheet, 1 - prog(t, 13000, 13600)),
            transform: `translateY(${(1 - sheet) * 40}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: "#f8f9fa", borderBottom: "1px solid #e0e0e0", fontSize: 12.5 }}>
            <Glyph g="sheet" size={18} /> <b>Delega · respuestas</b>
          </div>
          {[
            ["Marca temporal", "Clientes", "Horas admin", "Precio", "Email"],
            ["03/12 10:14", "3–8", "4–8", "90–150 €", "—"],
            ["03/12 11:02", "3–8", "Más de 8", "150–250 €", "ejemplo@…"],
            ["04/12 09:37", "1–2", "2–4", "Hasta 90 €", "—"],
          ].map((r, i) => (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "1.3fr 0.8fr 1fr 1fr 1fr", fontSize: 12, borderBottom: "1px solid #eee", background: i === 0 ? "#f1f3f4" : "#fff", fontWeight: i === 0 ? 700 : 400 }}>
              {r.map((c, k) => (
                <span key={k} style={{ padding: "6px 8px", borderRight: "1px solid #eee" }}>
                  {c}
                </span>
              ))}
            </div>
          ))}
        </div>
      )}
      <div
        style={{
          position: "absolute",
          left: 830,
          top: 30,
          width: 410,
          padding: "20px 22px",
          borderRadius: 20,
          background: "#fff",
          boxShadow: "0 30px 80px rgba(41,29,112,.18)",
          display: "grid",
          gap: 10,
          opacity: card,
          transform: `translateX(${(1 - card) * 40}px)`,
        }}
      >
        <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: "0.1em", fontSize: 11 }}>EJEMPLO · DELEGA, DÍA 5</small>
        <b style={{ fontSize: 20 }}>Criterios escritos antes</b>
        {crit.map((c) => {
          const ok = t > c.at;
          return (
            <div key={c.k} style={{ display: "grid", gridTemplateColumns: "1fr auto auto", gap: 10, alignItems: "center", padding: "9px 12px", borderRadius: 10, background: ok ? "#f1fbf8" : "#f7f6fb", fontSize: 14 }}>
              <span>{c.k}</span>
              <b>
                {c.v} <small style={{ color: MUTED, fontWeight: 500 }}>/ {c.goal}</small>
              </b>
              <i style={{ display: "grid", placeItems: "center", width: 22, height: 22, borderRadius: "50%", background: ok ? OK : "#e3e1ec", color: "#fff", fontStyle: "normal", fontWeight: 800, fontSize: 12, ...pop(inn(t, c.at, 400)) }}>✓</i>
            </div>
          );
        })}
        {price > 0 && (
          <div style={{ marginTop: 4, padding: "12px 14px", borderRadius: 12, background: "#fff6e5", boxShadow: `inset 0 0 0 2px ${AMBER}`, fontSize: 14, lineHeight: 1.4, ...rise(price, 10) }}>
            <b style={{ display: "block", fontSize: 12, letterSpacing: "0.08em", color: "#a15c00" }}>LO QUE NO ESPERÁBAMOS</b>
            Imaginábamos 190 €. Lo más marcado: <b>90–150 €</b>.
          </div>
        )}
      </div>
      {verdict > 0 && (
        <div
          style={{
            position: "absolute",
            left: 830,
            top: 470,
            width: 410,
            padding: "18px 22px",
            borderRadius: 18,
            background: OK,
            color: "#fff",
            boxShadow: "0 20px 50px rgba(15,157,138,.45)",
            display: "grid",
            gap: 4,
            ...pop(verdict),
          }}
        >
          <small style={{ fontWeight: 800, letterSpacing: "0.1em", fontSize: 12, opacity: 0.85 }}>VEREDICTO</small>
          <b style={{ fontSize: 24, letterSpacing: "-0.02em" }}>Seguir</b>
          <span style={{ fontSize: 14.5 }}>y probar el precio con una preventa</span>
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [7600, [700, 500]],
          [9600, [660, 206]],
          [11000, [660, 206]],
          [12500, [760, 420]],
        ]}
        clicks={[9900]}
        hidden={t > 13000}
      />
    </div>
  );
}

// ── 17 · Cierre ───────────────────────────────────────────
function TakeIcon({ k }: { k: 0 | 1 | 2 }) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden>
      {k === 0 && (
        <>
          <circle cx="20" cy="20" r="16" fill="none" stroke="#b9b2ff" strokeWidth="3" />
          <circle cx="20" cy="20" r="9" fill="none" stroke="#ff8a6a" strokeWidth="3" />
          <circle cx="20" cy="20" r="3" fill="#ffb547" />
        </>
      )}
      {k === 1 && (
        <>
          <rect x="8" y="5" width="24" height="30" rx="4" fill="none" stroke="#b9b2ff" strokeWidth="3" />
          <path d="M13 14h14M13 20h14M13 26h9" stroke="#ff8a6a" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {k === 2 && (
        <>
          <rect x="6" y="6" width="28" height="28" rx="7" fill="none" stroke="#b9b2ff" strokeWidth="3" />
          <path d="M13 20l5 5 9-10" stroke="#7ee0cf" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}

function Cierre({ t }: SceneProps) {
  const items = [
    { k: "Resultado", v: "Tu idea puesta a prueba: cliente, encuesta en marcha y criterios" },
    { k: "Plantilla", v: "Idea en 5 líneas, tabla de frases y encuesta de 7 preguntas + los prompts" },
    { k: "Checklist", v: "Suposiciones, escucha, encuesta, hoja, criterios y difusión" },
  ];
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 14200, 15000);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" />
      <div style={{ opacity: 1 - end }}>
        <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
          Lo que te llevas
        </h2>
        {items.map((it, i) => (
          <div key={it.k} className="axr-vs__take" style={{ left: 110 + i * 360, ...pop(inn(t, 600 + i * 500, 600)) }}>
            <span>
              <TakeIcon k={i as 0 | 1 | 2} />
            </span>
            <b>{it.k}</b>
            <small>{it.v}</small>
            <i style={{ opacity: inn(t, 5200 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 10000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>Construye tu landing page en 45 minutos →</b>
        </div>
      </div>
      <div className="axr-vs__tagline">
        {tag.map((w, i) => (
          <span key={w} style={rise(inn(t, 14600 + i * 600, 600), 30)}>
            {w}
          </span>
        ))}
        <em style={{ opacity: inn(t, 16400, 600) }}>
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
  hipotesis: Hipotesis,
  "chatgpt-supuestos": ChatgptSupuestos,
  "chatgpt-cliente": ChatgptCliente,
  "reddit-buscar": RedditBuscar,
  "reddit-frases": RedditFrases,
  "forms-crear": FormsCrear,
  "forms-precio": FormsPrecio,
  criterios: Criterios,
  difundir: Difundir,
  errores: Errores,
  senales: Senales,
  veredicto: Veredicto,
  cierre: Cierre,
};
