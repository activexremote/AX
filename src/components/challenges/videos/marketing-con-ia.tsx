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
import { AppWindow, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { BRAND_EXAMPLE, ESTADOS, NOTION_PROPS } from "@/lib/challenges/videos/marketing-con-ia";

// ══════════════════════════════════════════════════════════
//  Challenge 14 · Tu departamento de marketing con IA en 45 minutos
//  Las 16 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/marketing-con-ia.ts: los instantes de aquí van atados
//  a esos subtítulos, así que si se mueve uno hay que mover el otro.
//
//  ChatGPT, Notion y Canva se dibujan con nuestro propio trazo: la
//  distribución y los nombres de los botones, no sus logotipos ni capturas.
// ══════════════════════════════════════════════════════════

const TEAL = "#0f9d8a";
const NAVY = "#12263a";
const AMBER = "#f2b84b";
const INK = "#37352f";
const GRAY = "#787774";
const LINE = "#e9e9e7";
const CANAL: Record<string, string> = { LinkedIn: "#2f6fb0", Instagram: "#b8407a" };
const ESTADO_C: Record<string, [string, string]> = {
  Idea: ["#e9e8e5", "#5f5e5b"],
  Borrador: ["#fadec9", "#8a4a12"],
  Revisado: ["#dbeddb", "#2b6a3a"],
  Programado: ["#d3e5ef", "#1f5577"],
  Publicado: ["#e8deee", "#5b3a78"],
};

// ── El caso: «Faro» ───────────────────────────────────────
const PILARES = [
  { n: "Errores de marca", short: "Errores", obj: "Educar: lo que hace que una startup parezca pequeña.", c: "#e4462f" },
  { n: "Del boceto a la marca", short: "Proceso", obj: "Enseñar el proceso, paso a paso.", c: "#5b4bf5" },
  { n: "El estudio por dentro", short: "Estudio", obj: "Cercanía: cómo se trabaja en remoto.", c: "#d97706" },
  { n: "Herramientas sin diseñador", short: "Herramientas", obj: "Utilidad: lo que el equipo puede hacer solo.", c: TEAL },
] as const;

const IDEAS: { p: number; title: string; f: string; keep: boolean }[] = [
  { p: 0, title: "5 señales de que tu logo te resta seriedad", f: "Carrusel", keep: true },
  { p: 0, title: "El error de usar cuatro tipografías", f: "Imagen", keep: false },
  { p: 0, title: "Tu deck y tu web, ¿la misma empresa?", f: "Texto", keep: true },
  { p: 1, title: "Cómo elijo una paleta en una tarde", f: "Carrusel", keep: true },
  { p: 1, title: "Tres bocetos descartados y por qué", f: "Carrusel", keep: false },
  { p: 1, title: "Qué pregunto antes de dibujar nada", f: "Texto", keep: true },
  { p: 2, title: "Mi semana de trabajo en remoto", f: "Texto", keep: false },
  { p: 2, title: "Cómo presento una marca por videollamada", f: "Texto", keep: true },
  { p: 2, title: "Mi escritorio, sin filtros", f: "Imagen", keep: false },
  { p: 3, title: "Plantillas que el equipo no rompe", f: "Carrusel", keep: true },
  { p: 3, title: "Guía de marca en una página", f: "Imagen", keep: true },
  { p: 3, title: "Revisar un diseño sin saber de diseño", f: "Texto", keep: true },
];

type Post = { w: number; d: number; day: number; title: string; canal: "LinkedIn" | "Instagram"; p: number };
const POSTS: Post[] = [
  { w: 0, d: 1, day: 2, title: "Tu deck y tu web, ¿la misma empresa?", canal: "LinkedIn", p: 0 },
  { w: 0, d: 3, day: 4, title: "Dos colores, siempre los mismos", canal: "Instagram", p: 3 },
  { w: 1, d: 1, day: 9, title: "Qué pregunto antes de dibujar nada", canal: "LinkedIn", p: 1 },
  { w: 1, d: 3, day: 11, title: "5 señales de que tu logo te resta", canal: "Instagram", p: 0 },
  { w: 2, d: 1, day: 16, title: "Cómo presento una marca por videollamada", canal: "LinkedIn", p: 2 },
  { w: 2, d: 3, day: 18, title: "Una paleta en una tarde", canal: "Instagram", p: 1 },
  { w: 3, d: 1, day: 23, title: "Revisar un diseño sin saber de diseño", canal: "LinkedIn", p: 3 },
  { w: 3, d: 3, day: 25, title: "Plantillas que el equipo no rompe", canal: "Instagram", p: 3 },
];

const LI_COPY = [
  "Tu web dice una cosa. Tu deck, otra.",
  "Y quien invierte lo nota en diez segundos.",
  "El 80 % de los inversores descarta un deck por su diseño.",
  "No hace falta un rebranding. Hace falta un sistema: dos colores, una tipografía y una plantilla que use todo el equipo.",
  "En este artículo exploraremos cómo conseguirlo.",
  "¿Cuántas versiones de tu logo hay ahora mismo en tu Drive?",
  "Si quieres que lo miremos juntos, reserva una revisión de marca de 30 minutos.",
];
const LI_FIX = "En el carrusel del jueves te enseño cómo, paso a paso.";
const SLIDES = [
  "Tu deck y tu web no parecen la misma empresa",
  "Dos colores. Siempre los mismos.",
  "Una tipografía para todo",
  "Una plantilla que usa todo el equipo",
  "Revisión de marca: 30 minutos",
];

// ── Iconos (trazo propio, no logotipos) ───────────────────
function Glyph({ tool, size = 40 }: { tool: "chat" | "notion" | "canva" | "faro"; size?: number }) {
  switch (tool) {
    case "chat":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill="#202123" />
          <path d="M10 13.5a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-7l-5.5 4.5V25.5H14a4 4 0 0 1-4-4z" fill="#fff" />
          <path d="M20 12.5l1.2 3.3 3.3 1.2-3.3 1.2L20 21.5l-1.2-3.3-3.3-1.2 3.3-1.2z" fill="#202123" />
        </svg>
      );
    case "notion":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect x="7" y="5" width="26" height="30" rx="4" fill="#fff" stroke="#2b2b2b" strokeWidth="2.4" />
          <path d="M12 13h16M12 19h16M12 25h10" stroke="#2b2b2b" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="25" y="23" width="5" height="5" rx="1" fill="#2b2b2b" />
        </svg>
      );
    case "canva":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <defs>
            <linearGradient id="mk-canva" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#1fb7c9" />
              <stop offset="1" stopColor="#6f4cf0" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="17" fill="url(#mk-canva)" />
          <path d="M11 25c4-1 6-7 10-10s7-1 6 2-6 4-9 7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          <circle cx="28" cy="27" r="2.4" fill="#fff" />
        </svg>
      );
    case "faro":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <path d="M16 14h8l2 20H14z" fill={AMBER} />
          <path d="M15.2 22h9.6M14.6 28h10.8" stroke={NAVY} strokeWidth="2" />
          <rect x="15" y="8" width="10" height="6" rx="1.5" fill={AMBER} />
          <path d="M25 10l11-4v10zM15 10L4 6v10z" fill={AMBER} opacity=".35" />
        </svg>
      );
  }
}

// ── La publicación de Faro (lo que sale de Canva) ─────────
function FaroPost({ title, size = 300, page, style }: { title: string; size?: number; page?: string; style?: CSSProperties }) {
  const k = size / 300;
  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        background: NAVY,
        color: "#fff",
        borderRadius: 6 * k,
        overflow: "hidden",
        flex: "none",
        boxShadow: "0 10px 30px rgba(0,0,0,.25)",
        ...style,
      }}
    >
      <div style={{ position: "absolute", left: 22 * k, top: 22 * k, width: 46 * k, height: 6 * k, borderRadius: 3 * k, background: AMBER }} />
      <div style={{ position: "absolute", left: 22 * k, right: 22 * k, top: 46 * k, fontSize: 27 * k, fontWeight: 800, lineHeight: 1.12, letterSpacing: "-0.02em" }}>{title}</div>
      <div style={{ position: "absolute", left: 22 * k, bottom: 20 * k, display: "flex", alignItems: "center", gap: 6 * k, fontSize: 12 * k, fontWeight: 700, color: AMBER }}>
        <Glyph tool="faro" size={22 * k} /> faro · estudio de marca
      </div>
      {page && <div style={{ position: "absolute", right: 18 * k, bottom: 22 * k, fontSize: 11 * k, color: "#9fb3c6" }}>{page}</div>}
      <div style={{ position: "absolute", right: -40 * k, top: -40 * k, width: 140 * k, height: 140 * k, borderRadius: "50%", background: `${AMBER}22` }} />
    </div>
  );
}

// ── ChatGPT (recreación) ──────────────────────────────────
function ChatShell({ children, input, focus, tall }: { children: ReactNode; input: ReactNode; focus?: boolean; tall?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: "#1f1f1f", fontSize: 14 }}>
      <aside style={{ width: 210, background: "#f7f7f8", padding: "16px 12px", display: "grid", alignContent: "start", gap: 10 }}>
        <span style={{ padding: "9px 12px", borderRadius: 10, background: "#ececec", fontWeight: 600, fontSize: 13 }}>+ Nuevo chat</span>
        <small style={{ color: "#8e8ea0", fontSize: 11, marginTop: 8 }}>Hoy</small>
        <span style={{ padding: "7px 10px", borderRadius: 8, background: "#e7e7e7", fontSize: 12 }}>Contenido de Faro</span>
        {[80, 64, 72].map((w, i) => (
          <i key={i} style={{ display: "block", height: 9, width: `${w}%`, borderRadius: 5, background: "#e3e3e6" }} />
        ))}
      </aside>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 22px" }}>
          <b style={{ fontSize: 17, fontWeight: 600 }}>
            ChatGPT <span style={{ color: "#8e8ea0", fontWeight: 500, fontSize: 13 }}>· plan gratuito</span>
          </b>
          <span style={{ width: 28, height: 28, borderRadius: "50%", background: TEAL, color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700 }}>F</span>
        </div>
        <div style={{ flex: 1, overflow: "hidden", padding: "6px 80px 0", display: "flex", flexDirection: "column", gap: 14 }}>{children}</div>
        <div
          style={{
            margin: "8px 80px 6px",
            minHeight: tall ? 150 : 52,
            padding: "14px 20px",
            borderRadius: tall ? 20 : 26,
            border: "1px solid #e3e3e6",
            background: focus ? "#fff" : "#f7f7f8",
            boxShadow: focus ? "0 0 0 2px #cfe8e2, 0 6px 20px rgba(0,0,0,.06)" : "0 4px 14px rgba(0,0,0,.04)",
            whiteSpace: "pre-wrap",
            lineHeight: 1.45,
            fontSize: 13,
            transition: "min-height .3s",
          }}
        >
          {input}
        </div>
        <small style={{ textAlign: "center", color: "#8e8ea0", fontSize: 10.5, paddingBottom: 8 }}>ChatGPT puede cometer errores. Revisa la información importante.</small>
      </div>
    </div>
  );
}

const ph = <span style={{ color: "#8e8ea0" }}>Pregunta lo que quieras</span>;

function UserMsg({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ alignSelf: "flex-end", maxWidth: "72%", padding: "10px 16px", borderRadius: 18, background: "#f0f0f0", fontSize: 13, lineHeight: 1.45, ...style }}>
      {children}
    </div>
  );
}

function Answer({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-start", ...style }}>
      <Glyph tool="chat" size={26} />
      <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
    </div>
  );
}

// ── Notion (recreación) ───────────────────────────────────
function NotionShell({ children, active = "Calendario de contenido" }: { children: ReactNode; active?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: INK, fontSize: 14 }}>
      <aside style={{ width: 200, background: "#f7f7f5", padding: "14px 10px", display: "grid", alignContent: "start", gap: 4, borderRight: `1px solid ${LINE}` }}>
        <b style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 8px 12px", fontSize: 14 }}>
          <span style={{ width: 20, height: 20, borderRadius: 5, background: NAVY, color: AMBER, display: "grid", placeItems: "center", fontSize: 11 }}>F</span>
          Faro
        </b>
        <small style={{ color: GRAY, fontSize: 11, padding: "6px 8px" }}>Privado</small>
        {["Brief de marca", "Calendario de contenido", "Banco de ideas"].map((p) => (
          <span key={p} style={{ padding: "5px 8px", borderRadius: 6, fontSize: 13, background: p === active ? "#ebebea" : undefined, fontWeight: p === active ? 600 : 400 }}>
            ▸ {p}
          </span>
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", padding: "26px 44px", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function Chip({ label, bg, fg, style }: { label: string; bg?: string; fg?: string; style?: CSSProperties }) {
  const [b, f] = ESTADO_C[label] ?? [bg ?? "#eee", fg ?? INK];
  return (
    <span style={{ display: "inline-block", padding: "1px 8px", borderRadius: 4, background: bg ?? b, color: fg ?? f, fontSize: 12, fontWeight: 500, whiteSpace: "nowrap", ...style }}>
      {label}
    </span>
  );
}

function ViewTabs({ on, appear = 1 }: { on: "Tabla" | "Calendario" | "Tablero"; appear?: number }) {
  const tabs: ("Tabla" | "Calendario" | "Tablero")[] = ["Tabla", "Calendario", "Tablero"];
  return (
    <div style={{ display: "flex", gap: 16, borderBottom: `1px solid ${LINE}`, margin: "14px 0 0", fontSize: 13 }}>
      {tabs.map((v, i) => (
        <span
          key={v}
          style={{
            padding: "6px 2px",
            color: v === on ? INK : GRAY,
            fontWeight: v === on ? 600 : 400,
            borderBottom: v === on ? `2px solid ${INK}` : "2px solid transparent",
            opacity: i === 0 ? 1 : appear,
          }}
        >
          {v}
        </span>
      ))}
      <span style={{ color: GRAY, padding: "6px 2px" }}>+</span>
    </div>
  );
}

function NotionCal({ statusOf, hl, compact }: { statusOf: (i: number) => string; hl?: number; compact?: boolean }) {
  const rowH = compact ? 78 : 96;
  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: GRAY, marginBottom: 6 }}>
        <b style={{ color: INK }}>Febrero</b>
        <span>‹ Hoy ›</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", borderTop: `1px solid ${LINE}`, borderLeft: `1px solid ${LINE}` }}>
        {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((d) => (
          <span key={d} style={{ padding: "4px 8px", fontSize: 11, color: GRAY, borderRight: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}` }}>
            {d}
          </span>
        ))}
        {Array.from({ length: 28 }, (_, k) => {
          const w = Math.floor(k / 7);
          const d = k % 7;
          const pi = POSTS.findIndex((p) => p.w === w && p.d === d);
          const post = pi >= 0 ? POSTS[pi] : undefined;
          return (
            <div key={k} style={{ height: rowH, padding: 5, borderRight: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}`, position: "relative" }}>
              <small style={{ fontSize: 10.5, color: GRAY }}>{k + 1}</small>
              {post && (
                <div
                  style={{
                    marginTop: 3,
                    padding: "5px 6px",
                    borderRadius: 5,
                    background: "#fff",
                    boxShadow: hl === pi ? `0 0 0 2px ${TEAL}, 0 4px 12px rgba(0,0,0,.12)` : "0 1px 3px rgba(0,0,0,.14)",
                    borderLeft: `3px solid ${CANAL[post.canal]}`,
                    fontSize: 10.5,
                    lineHeight: 1.25,
                    display: "grid",
                    gap: 3,
                  }}
                >
                  <b style={{ fontWeight: 600 }}>{post.title}</b>
                  <Chip label={statusOf(pi)} style={{ fontSize: 9.5, justifySelf: "start" }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function NotionBoard({ appear }: { appear: number }) {
  const cols: [string, number[]][] = [
    ["Idea", []],
    ["Borrador", [4, 5, 6, 7]],
    ["Revisado", [2, 3]],
    ["Programado", [0, 1]],
    ["Publicado", []],
  ];
  return (
    <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
      {cols.map(([c, ids], ci) => (
        <div key={c} style={{ width: 160, display: "grid", alignContent: "start", gap: 8, ...rise(inn(appear, ci * 120, 400), 10) }}>
          <span>
            <Chip label={c} /> <small style={{ color: GRAY }}>{ids.length}</small>
          </span>
          {ids.map((i) => (
            <div key={i} style={{ padding: "8px 9px", borderRadius: 6, boxShadow: "0 1px 3px rgba(0,0,0,.16)", fontSize: 11.5, lineHeight: 1.3, display: "grid", gap: 4 }}>
              <b style={{ fontWeight: 600 }}>{POSTS[i].title}</b>
              <small style={{ color: CANAL[POSTS[i].canal], fontWeight: 600 }}>{POSTS[i].canal}</small>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ── Canva (recreación) ────────────────────────────────────
function CanvaShell({ children, panel, share }: { children: ReactNode; panel?: ReactNode; share?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#ebecf0", color: "#0d1216", fontSize: 13 }}>
      <div style={{ height: 48, flex: "none", display: "flex", alignItems: "center", gap: 18, padding: "0 16px", background: "linear-gradient(90deg, #1a8fa0, #5b46d6)", color: "#fff" }}>
        <b>Inicio</b>
        <span>Archivo</span>
        <span>Cambiar tamaño</span>
        <span style={{ margin: "0 auto", fontWeight: 600 }}>Faro · Plantilla de publicación</span>
        <span
          style={{
            padding: "7px 14px",
            borderRadius: 8,
            background: "#fff",
            color: "#3b2bb0",
            fontWeight: 700,
            transform: share ? "scale(.94)" : undefined,
          }}
        >
          Compartir
        </span>
      </div>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <div style={{ width: 70, background: "#fff", borderRight: "1px solid #e2e4ea", display: "grid", alignContent: "start", justifyItems: "center", gap: 18, paddingTop: 16, fontSize: 10.5, color: "#4b5563" }}>
          {["Diseño", "Elementos", "Texto", "Marca", "Subidos"].map((x) => (
            <span key={x} style={{ display: "grid", justifyItems: "center", gap: 4 }}>
              <i style={{ width: 22, height: 22, borderRadius: 6, background: "#e8eaf0", display: "block" }} />
              {x}
            </span>
          ))}
        </div>
        {panel && <div style={{ width: 250, background: "#fff", borderRight: "1px solid #e2e4ea", padding: 16, display: "grid", alignContent: "start", gap: 10 }}>{panel}</div>}
        <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Tu departamento de marketing con IA en 45 minutos".split(" ");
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
          stroke="url(#mk-ring)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - ring)}
          transform="rotate(-90 150 150)"
        />
        <defs>
          <linearGradient id="mk-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#3fd3bd" />
            <stop offset="1" stopColor="#8d7dff" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#9fe6da" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · IA
        </span>
        <h1>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 130, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills">
          {["Ideas", "Textos", "Diseños", "Calendario"].map((p, i) => (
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
  const peek = inn(t, 5600, 600);
  const statusSeq = ["Idea", "Borrador", "Revisado", "Programado"];
  const st = t < 15000 ? "Revisado" : statusSeq[Math.min(3, Math.floor((t - 15000) / 1300))];
  const status = (i: number) => (i === 0 ? st : i < 2 ? "Programado" : i < 4 ? "Revisado" : "Borrador");
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [4800, [640, 360, 1]],
          [5800, [760, 360, 1.12]],
          [20000, [760, 360, 1.12]],
        ]}
      >
        <AppWindow x={70} y={34} w={1140} h={600} url="notion.so/faro/calendario-de-contenido" style={rise(inn(t, 0, 700), 40)}>
          <NotionShell>
            <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700 }}>Calendario de contenido</h1>
            <ViewTabs on="Calendario" />
            <div style={{ width: 600 + (1 - peek) * 240 }}>
              <NotionCal statusOf={status} hl={t > 5000 ? 0 : undefined} compact />
            </div>
            {peek > 0 && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: 0,
                  bottom: 0,
                  width: 330,
                  padding: "22px 22px",
                  background: "#fff",
                  borderLeft: `1px solid ${LINE}`,
                  boxShadow: "-12px 0 30px rgba(0,0,0,.08)",
                  transform: `translateX(${(1 - peek) * 340}px)`,
                  display: "grid",
                  alignContent: "start",
                  gap: 9,
                  fontSize: 12.5,
                }}
              >
                <b style={{ fontSize: 17 }}>{POSTS[0].title}</b>
                {[
                  ["Fecha", "2 de febrero"],
                  ["Canal", "LinkedIn"],
                  ["Pilar", "Errores de marca"],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", gap: 10 }}>
                    <span style={{ width: 60, color: GRAY }}>{k}</span>
                    <span>{v}</span>
                  </div>
                ))}
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <span style={{ width: 60, color: GRAY }}>Estado</span>
                  <Chip label={st} style={t > 15000 ? { boxShadow: `0 0 0 2px ${AMBER}` } : undefined} />
                </div>
                <div style={{ marginTop: 6, padding: 10, borderRadius: 6, background: "#f7f7f5", lineHeight: 1.45, minHeight: 96 }}>
                  {LI_COPY.slice(0, 2).concat(LI_COPY[3]).map((l, i) => (
                    <p key={i} style={{ margin: "0 0 4px" }}>
                      {typed(l, t, 6200 + i * 1100, 70)}
                    </p>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 10, alignItems: "center", ...rise(inn(t, 10600, 500), 12) }}>
                  <span style={{ width: 60, color: GRAY }}>Diseño</span>
                  <FaroPost title={SLIDES[0]} size={130} />
                </div>
              </div>
            )}
          </NotionShell>
        </AppWindow>
      </Camera>
      <div className="axr-vs__badge" style={{ left: 30, top: 560, ...pop(inn(t, 6000, 520)) }}>
        <Glyph tool="chat" size={30} />
        <span>
          <b>Texto</b>
          <small>con IA · revisado por ti</small>
        </span>
        <i>✓</i>
      </div>
      <div className="axr-vs__badge" style={{ left: 290, top: 560, ...pop(inn(t, 10800, 520)) }}>
        <Glyph tool="canva" size={30} />
        <span>
          <b>Diseño</b>
          <small>plantilla de tu marca</small>
        </span>
        <i>✓</i>
      </div>
      <div className="axr-vs__badge" style={{ left: 550, top: 560, ...pop(inn(t, 15200, 520)) }}>
        <Glyph tool="notion" size={30} />
        <span>
          <b>Estado</b>
          <small>siempre sabes qué toca</small>
        </span>
        <i>✓</i>
      </div>
    </div>
  );
}

// ── 03 · Las herramientas ─────────────────────────────────
function Herramientas({ t }: SceneProps) {
  const tools = [
    { tool: "chat" as const, name: "ChatGPT", role: "Ideas y textos", at: 4000, x: 230 },
    { tool: "notion" as const, name: "Notion", role: "Calendario y sistema", at: 7500, x: 560 },
    { tool: "canva" as const, name: "Canva", role: "Diseños con tu marca", at: 11000, x: 890 },
  ];
  const flow = prog(t, 4600, 12500);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 herramientas · <em>0 € para empezar</em>
      </h2>
      <svg className="axr-vs__flow" width="1280" height="720" aria-hidden>
        <path
          d="M370 380 C 450 300, 520 300, 600 380 S 760 460, 900 380"
          stroke="rgba(159,230,218,.5)"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 10"
          strokeDashoffset={-t / 30}
          style={{ clipPath: `inset(0 ${(1 - flow) * 100}% 0 0)` }}
        />
      </svg>
      {tools.map((x) => (
        <div key={x.name} className="axr-vs__tool" style={{ left: x.x, ...pop(inn(t, x.at, 600)) }}>
          <Glyph tool={x.tool} size={64} />
          <b>{x.name}</b>
          <span>{x.role}</span>
          <small>Plan gratuito</small>
        </div>
      ))}
      <div className="axr-vs__rule" style={{ left: 440, right: 440, bottom: 90, maxWidth: "none", textAlign: "center", ...rise(inn(t, 13200)) }}>
        <b>El sistema</b> Idea → texto → diseño → calendario
      </div>
    </div>
  );
}

// ── 04 · Las cuentas ──────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { tool: "chat" as const, title: "ChatGPT (gratuito)", detail: "chatgpt.com · límites de uso en los mejores modelos", at: 3000 },
    { tool: "notion" as const, title: "Notion (plan Free)", detail: "notion.so · suficiente para una persona", at: 8000 },
    { tool: "canva" as const, title: "Canva (gratis)", detail: "canva.com · plantillas y diseños", at: 11500 },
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
                <Glyph tool={it.tool} size={34} />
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
          [1500, [900, 620]],
          [2800, [392, 268]],
          [7700, [392, 268]],
          [8100, [392, 356]],
          [11300, [392, 356]],
          [11700, [392, 444]],
          [14000, [620, 560]],
        ]}
        clicks={[3000, 8200, 11700]}
      />
    </div>
  );
}

// ── 05 · El brief de marca ────────────────────────────────
function Marca({ t }: SceneProps) {
  const lines = BRAND_EXAMPLE.split("\n").map((l) => {
    const [k, ...v] = l.split(":");
    return { k, v: v.join(":").trim() };
  });
  const starts = [4600, 6700, 8500, 10200, 12000, 13800];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__note" style={{ top: 80, ...rise(inn(t, 0, 600), 30) }}>
        <div className="axr-vs__note-head">
          <span>Brief de marca · Faro</span>
          <small>6 líneas · 4 minutos</small>
        </div>
        {lines.map((l, i) => {
          const txt = typed(l.v, t, starts[i], 46);
          const active = t >= starts[i] && !typingDone(l.v, t, starts[i], 46);
          const hl = (i === 4 && t > 16000 && t < 20000) || (i === 3 && t > 16000 && t < 20000);
          return (
            <div key={l.k} className={`axr-vs__note-row${t >= starts[i] ? " is-on" : ""}`} style={{ fontSize: 17, background: hl ? "#fff4dc" : undefined }}>
              <b>{l.k}</b>
              <span>
                {txt}
                {active && <Caret t={t} color={TEAL} />}
              </span>
            </div>
          );
        })}
      </div>
      <div className="axr-vs__arrow" style={{ ...rise(inn(t, 16000)), left: 960, top: 300 }}>
        <span>se lo damos a</span>
        <Glyph tool="chat" size={44} />
        <b>ChatGPT</b>
      </div>
      <div className="axr-vs__rule" style={{ left: 940, bottom: 150, ...rise(inn(t, 17000)) }}>
        <b>Voz</b> La IA copia tu forma de hablar si se la das escrita.
      </div>
      <div className="axr-vs__turn" style={pop(inn(t, 20500, 500))}>
        Tu turno <span>4 min</span>
      </div>
    </div>
  );
}

// ── 06 · Pilares ──────────────────────────────────────────
const PROMPT_SHORT =
  "Actúa como estratega de contenido para redes profesionales. Con el brief de marca de abajo, propón 4 pilares de contenido: los temas de los que esta marca hablará siempre. Para cada pilar dame nombre, objetivo y por qué le importa a la persona del brief. Después, un banco de 12 ideas… No inventes datos, cifras ni casos de clientes.\n\nBRIEF DE MARCA: identidad de marca para startups remotas…";

function Pilares({ t }: SceneProps) {
  const sent = t > 17400;
  const txt = typed(PROMPT_SHORT, t, 2200, 42);
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [5200, [640, 360, 1]],
          [6400, [720, 480, 1.45]],
          [16800, [720, 480, 1.45]],
          [18000, [640, 360, 1]],
          [22200, [640, 360, 1]],
          [23400, [720, 330, 1.2]],
        ]}
      >
        <AppWindow x={90} y={36} w={1100} h={590} url="chatgpt.com" style={rise(inn(t, 0, 600), 30)}>
          <ChatShell
            focus={t > 1700 && !sent}
            tall={!sent && t > 2200}
            input={
              sent || !txt ? (
                ph
              ) : (
                <span>
                  {txt}
                  <Caret t={t} color={TEAL} />
                </span>
              )
            }
          >
            {!sent && (
              <div style={{ marginTop: 110, textAlign: "center", fontSize: 28, fontWeight: 600, opacity: 1 - prog(t, 1800, 2400) }}>¿En qué puedo ayudarte?</div>
            )}
            {sent && (
              <>
                <UserMsg style={rise(inn(t, 17500, 400))}>Actúa como estratega de contenido para redes profesionales. Con el brief de marca de abajo, propón 4 pilares…</UserMsg>
                <Answer style={rise(inn(t, 18000, 400))}>
                  <p style={{ margin: "2px 0 12px" }}>{typed("Estos son los 4 pilares de contenido para Faro:", t, 18100, 60)}</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    {PILARES.map((p, i) => {
                      const at = 18900 + i * 850;
                      if (t < at) return null;
                      return (
                        <div key={p.n} style={{ padding: "12px 14px", borderRadius: 12, border: "1px solid #e6e6ea", borderLeft: `4px solid ${p.c}`, ...rise(inn(t, at, 350), 8) }}>
                          <b style={{ display: "block", fontSize: 14 }}>
                            {i + 1} · {p.n}
                          </b>
                          <small style={{ color: "#5f5f6b", fontSize: 12.5 }}>{typed(p.obj, t, at + 200, 70)}</small>
                        </div>
                      );
                    })}
                  </div>
                </Answer>
              </>
            )}
          </ChatShell>
        </AppWindow>
        <Spot t={t} at={12600} until={16600} x={370} y={540} w={740} h={64} r={10} />
      </Camera>
      <div className="axr-vs__rule" style={{ opacity: window_(t, 12800, 17200) }}>
        <b>La regla</b> «No inventes datos, cifras ni casos de clientes.»
      </div>
      <Cursor
        t={t}
        path={[
          [800, [1000, 650]],
          [1700, [700, 590]],
          [16900, [700, 590]],
          [17300, [1120, 600]],
          [20000, [1180, 660]],
        ]}
        clicks={[1700, 17300]}
        hidden={t > 6000 && t < 16900}
      />
    </div>
  );
}

// ── 07 · Banco de ideas ───────────────────────────────────
function Ideas({ t }: SceneProps) {
  const fmtHl = t > 5500 && t < 10800;
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={90} y={36} w={1100} h={590} url="chatgpt.com">
        <ChatShell input={ph}>
          <Answer style={{ opacity: 0.45, fontSize: 12 }}>
            <p style={{ margin: 0 }}>Estos son los 4 pilares de contenido para Faro: 1 · Errores de marca · 2 · Del boceto a la marca · 3 · El estudio por dentro · 4 · Herramientas…</p>
          </Answer>
          <Answer style={rise(inn(t, 300, 400))}>
            <p style={{ margin: "2px 0 10px" }}>
              <b>Banco de ideas</b> · 3 por pilar
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
              {[0, 1, 2, 3].map((p) => (
                <div key={p} style={{ display: "grid", alignContent: "start", gap: 8 }}>
                  <small style={{ color: PILARES[p].c, fontWeight: 700, fontSize: 11.5, ...rise(inn(t, 500 + p * 200, 300), 6) }}>{PILARES[p].n}</small>
                  {IDEAS.map((idea, i) => {
                    if (idea.p !== p) return null;
                    const at = 800 + i * 360;
                    const markAt = 11200 + i * 420;
                    const marked = t > markAt;
                    const dim = marked && !idea.keep;
                    return (
                      <div
                        key={i}
                        style={{
                          position: "relative",
                          padding: "9px 10px",
                          borderRadius: 10,
                          border: `1px solid ${marked && idea.keep ? TEAL : "#e6e6ea"}`,
                          background: marked && idea.keep ? "#ecf8f5" : "#fff",
                          fontSize: 12,
                          lineHeight: 1.3,
                          minHeight: 70,
                          opacity: dim ? 0.35 : 1,
                          textDecoration: dim ? "line-through" : undefined,
                          ...rise(inn(t, at, 350), 8),
                        }}
                      >
                        <b style={{ fontWeight: 600 }}>{idea.title}</b>
                        <span
                          style={{
                            display: "block",
                            marginTop: 6,
                            fontSize: 10.5,
                            fontWeight: 700,
                            color: fmtHl ? "#8a4a12" : "#8e8ea0",
                            background: fmtHl ? "#fff1d6" : undefined,
                            padding: fmtHl ? "1px 6px" : 0,
                            borderRadius: 4,
                            justifySelf: "start",
                            width: "fit-content",
                          }}
                        >
                          {idea.f}
                        </span>
                        {marked && idea.keep && (
                          <i style={{ position: "absolute", right: 6, top: 6, width: 18, height: 18, borderRadius: "50%", background: TEAL, color: "#fff", fontStyle: "normal", fontSize: 11, display: "grid", placeItems: "center", ...pop(inn(t, markAt, 300)) }}>✓</i>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </Answer>
        </ChatShell>
      </AppWindow>
      <Toast t={t} at={16400} until={21600} x={480} y={640} tone="ok">
        ✓ 8 ideas elegidas · 4 descartadas
      </Toast>
      <div className="axr-vs__rule" style={{ opacity: window_(t, 11400, 16400), bottom: 60 }}>
        <b>El filtro</b> ¿Lo sabrías contar sin inventarte nada? Si no, fuera.
      </div>
      <Cursor
        t={t}
        path={[
          [10600, [1100, 660]],
          [11200, [470, 210]],
          [12800, [650, 300]],
          [14400, [830, 260]],
          [16000, [1010, 330]],
          [17000, [1100, 600]],
        ]}
        clicks={[11300, 12900, 14500, 16000]}
      />
      <div className="axr-vs__turn" style={pop(inn(t, 17500, 500))}>
        Tu turno <span>6 min</span>
      </div>
    </div>
  );
}

// ── 08 · Copies por canal ─────────────────────────────────
const COPY_PROMPT_LINES = [
  "Escribe la publicación de esta idea siguiendo la voz del brief de marca.",
  "Canal: LinkedIn y carrusel de Instagram",
  "- LinkedIn: gancho en la primera línea, 120–180 palabras, cierra con una pregunta.",
  "- Instagram: 60–90 palabras y 5 diapositivas de máximo 12 palabras.",
  "Una sola llamada a la acción: reservar una revisión de marca de 30 minutos.",
  "No inventes cifras ni clientes. Si hace falta un dato, deja [DATO].",
  "IDEA: Tu deck y tu web, ¿la misma empresa?",
];

function Copies({ t }: SceneProps) {
  const sent = t > 17000;
  const starts = COPY_PROMPT_LINES.map((_, i) => 1400 + i * 1500);
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [3000, [640, 360, 1]],
          [4200, [700, 470, 1.35]],
          [16600, [700, 470, 1.35]],
          [17600, [640, 360, 1]],
        ]}
      >
        <AppWindow x={90} y={36} w={1100} h={590} url="chatgpt.com">
          <ChatShell
            focus={!sent}
            tall={!sent}
            input={
              sent ? (
                ph
              ) : (
                <div style={{ display: "grid", gap: 2 }}>
                  {COPY_PROMPT_LINES.map((l, i) => {
                    if (t < starts[i]) return null;
                    const tx = typed(l, t, starts[i], 70);
                    const isDato = i === 5 && t > 12500;
                    return (
                      <span key={i} style={{ fontWeight: i >= 2 && i <= 4 && t > 5500 && t < 12000 ? 600 : 400, background: isDato ? "#fff1d6" : undefined }}>
                        {tx}
                        {t < starts[i] + 1600 && i === Math.min(6, Math.floor((t - 1400) / 1500)) && <Caret t={t} color={TEAL} />}
                      </span>
                    );
                  })}
                </div>
              )
            }
          >
            {!sent && (
              <Answer style={{ opacity: 0.45, fontSize: 12 }}>
                <p style={{ margin: 0 }}>Banco de ideas · 3 por pilar: 5 señales de que tu logo te resta seriedad · Tu deck y tu web, ¿la misma empresa?…</p>
              </Answer>
            )}
            {sent && (
              <>
                <UserMsg style={{ ...rise(inn(t, 17100, 400)), fontSize: 12 }}>Escribe la publicación de esta idea… IDEA: Tu deck y tu web, ¿la misma empresa?</UserMsg>
                <Answer style={rise(inn(t, 17700, 400))}>
                  <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 14 }}>
                    <div style={{ padding: "12px 14px", borderRadius: 12, border: "1px solid #e6e6ea", fontSize: 12, lineHeight: 1.45 }}>
                      <b style={{ color: CANAL.LinkedIn, fontSize: 12.5 }}>LinkedIn</b>
                      {LI_COPY.map((l, i) => {
                        const at = 18600 + i * 700;
                        if (t < at) return null;
                        return (
                          <p key={i} style={{ margin: "5px 0 0", ...rise(inn(t, at, 300), 6) }}>
                            {typed(l, t, at, 110)}
                          </p>
                        );
                      })}
                    </div>
                    <div style={{ padding: "12px 14px", borderRadius: 12, border: "1px solid #e6e6ea" }}>
                      <b style={{ color: CANAL.Instagram, fontSize: 12.5 }}>Instagram · carrusel</b>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6, marginTop: 8 }}>
                        {SLIDES.map((s, i) => (
                          <div
                            key={s}
                            style={{ aspectRatio: "1", padding: 7, borderRadius: 6, background: "#f4f4f6", fontSize: 10, fontWeight: 600, lineHeight: 1.25, ...pop(inn(t, 19400 + i * 600, 400)) }}
                          >
                            <small style={{ display: "block", color: "#8e8ea0", fontSize: 9 }}>{i + 1}/5</small>
                            {s}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Answer>
              </>
            )}
          </ChatShell>
        </AppWindow>
        <Spot t={t} at={5600} until={11800} x={370} y={468} w={740} h={66} r={8} />
        <Spot t={t} at={12600} until={16400} x={370} y={534} w={520} h={22} r={6} />
      </Camera>
      <Keys t={t} at={16500} label="↵" x={640} y={620} />
    </div>
  );
}

// ── 09 · Revisión humana ──────────────────────────────────
function Revision({ t }: SceneProps) {
  const strike = prog(t, 5400, 7400);
  const gone = prog(t, 7600, 8600);
  const fixTyping = t > 11000;
  const reviewed = t > 13500;
  return (
    <div className="axr-vs axr-vs--soft">
      <div
        style={{
          position: "absolute",
          left: 180,
          top: 70,
          width: 640,
          padding: "26px 32px",
          borderRadius: 20,
          background: "#fff",
          boxShadow: "0 30px 80px rgba(41,29,112,.16)",
          fontSize: 17,
          lineHeight: 1.5,
          color: "#1f1f1f",
          ...rise(inn(t, 0, 600), 30),
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <b style={{ color: CANAL.LinkedIn }}>Borrador · LinkedIn</b>
          <Chip label={reviewed ? "Revisado" : "Borrador"} style={{ fontSize: 13, ...(reviewed ? pop(inn(t, 13500, 400)) : {}) }} />
        </div>
        {LI_COPY.map((l, i) => {
          if (i === 2) {
            if (gone >= 1) return null;
            return (
              <p
                key={i}
                style={{
                  margin: "0 0 8px",
                  overflow: "hidden",
                  maxHeight: 60 * (1 - gone),
                  opacity: 1 - gone,
                  background: t > 4000 ? "#fdecea" : undefined,
                  color: t > 4000 ? "#b3261e" : undefined,
                  borderRadius: 6,
                  padding: t > 4000 ? "2px 6px" : 0,
                  backgroundImage: "linear-gradient(#b3261e, #b3261e)",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "0 55%",
                  backgroundSize: `${strike * 100}% 2px`,
                }}
              >
                {l}
              </p>
            );
          }
          if (i === 4) {
            return (
              <p key={i} style={{ margin: "0 0 8px", background: t > 9500 && t < 13000 ? "#fff4dc" : undefined, borderRadius: 6 }}>
                {fixTyping ? (
                  <>
                    {typed(LI_FIX, t, 11200, 34)}
                    {!typingDone(LI_FIX, t, 11200, 34) && <Caret t={t} color={TEAL} />}
                  </>
                ) : (
                  l
                )}
              </p>
            );
          }
          return (
            <p key={i} style={{ margin: "0 0 8px" }}>
              {l}
            </p>
          );
        })}
      </div>
      <div className="axr-vs__side-card" style={{ right: 70, top: 110, opacity: window_(t, 4200, 9400) }}>
        <small>Cifra sin fuente</small>
        <div>
          «El 80 % de los inversores…» <i style={{ color: "#b3261e" }}>✕ fuera</i>
        </div>
        <small>Si no lo puedes demostrar, no lo publicas.</small>
      </div>
      <div className="axr-vs__side-card" style={{ right: 70, top: 300, opacity: window_(t, 9700, 15000) }}>
        <small>Suena a texto de IA</small>
        <div>
          «En este artículo exploraremos…» <i>→ tu voz</i>
        </div>
        <small>Léelo en voz alta. Si no lo dirías, cámbialo.</small>
      </div>
      <Keys t={t} at={7400} label="⌫" x={500} y={600} />
      <div className="axr-vs__turn" style={pop(inn(t, 15500, 500))}>
        Tu turno <span>7 min</span>
      </div>
    </div>
  );
}

// ── 10 · La base de datos en Notion ───────────────────────
const PROP_ICON: Record<string, string> = { Título: "Aa", Fecha: "▦", Selección: "◉", Estado: "◐", Texto: "≡", URL: "⌁" };

function NotionBase({ t }: SceneProps) {
  const menu = window_(t, 1400, 3900, 250);
  const table = t > 3900;
  const title = t > 6000 ? typed("Calendario de contenido", t, 6200, 18) : "";
  const cols = NOTION_PROPS.slice(1);
  const estadoMenu = window_(t, 18000, 25600, 300);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={70} y={34} w={1140} h={600} url="notion.so/faro" style={rise(inn(t, 0, 600), 30)}>
        <NotionShell active={table ? "Calendario de contenido" : "Sin título"}>
          <h1 style={{ margin: 0, fontSize: 30, fontWeight: 700, color: title ? INK : "#c7c6c3" }}>
            {title || "Sin título"}
            {t > 6000 && !typingDone("Calendario de contenido", t, 6200, 18) && <Caret t={t} />}
          </h1>
          {!table && (
            <p style={{ color: GRAY, marginTop: 18 }}>
              {typed("/base de datos", t, 800, 14) || "Escribe «/» para ver los comandos"}
              <Caret t={t} />
            </p>
          )}
          {menu > 0 && (
            <div style={{ position: "absolute", left: 44, top: 120, width: 280, padding: 8, borderRadius: 8, background: "#fff", boxShadow: "0 8px 30px rgba(0,0,0,.16)", display: "grid", gap: 2, opacity: menu }}>
              <small style={{ color: GRAY, padding: "4px 8px", fontSize: 11 }}>Bases de datos</small>
              {["Tabla", "Tablero", "Calendario", "Lista", "Galería"].map((o) => (
                <span key={o} style={{ padding: "7px 8px", borderRadius: 5, background: o === "Tabla" && t > 2800 ? "#ebebea" : undefined }}>
                  ▦ {o}
                </span>
              ))}
            </div>
          )}
          {table && (
            <div style={rise(inn(t, 3900, 400), 10)}>
              <ViewTabs on="Tabla" appear={0} />
              <div style={{ display: "flex", marginTop: 8, borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}`, fontSize: 12.5, color: GRAY }}>
                <span style={{ width: 210, padding: "8px 8px", borderRight: `1px solid ${LINE}` }}>Aa Título</span>
                {cols.map((c, i) => {
                  const at = 11500 + i * 1000;
                  const p = inn(t, at, 400);
                  if (p <= 0) return null;
                  return (
                    <span key={c.name} style={{ width: 112, padding: "8px 8px", borderRight: `1px solid ${LINE}`, opacity: p, background: t < at + 900 ? "#eaf6f3" : undefined }}>
                      {PROP_ICON[c.type]} {c.name}
                    </span>
                  );
                })}
                <span style={{ padding: "8px 10px" }}>+</span>
              </div>
              {[0, 1, 2].map((r) => (
                <div key={r} style={{ height: 34, borderBottom: `1px solid ${LINE}` }} />
              ))}
              <div style={{ display: "flex", gap: 18, marginTop: 16, flexWrap: "wrap" }}>
                {cols.map((c, i) => (
                  <small key={c.name} style={{ color: GRAY, fontSize: 11.5, opacity: inn(t, 11800 + i * 1000, 400) }}>
                    <b style={{ color: INK }}>{c.name}</b> · {c.type}
                  </small>
                ))}
              </div>
            </div>
          )}
          {estadoMenu > 0 && (
            <div style={{ position: "absolute", left: 600, top: 168, width: 220, padding: 10, borderRadius: 8, background: "#fff", boxShadow: "0 8px 30px rgba(0,0,0,.18)", display: "grid", gap: 6, opacity: estadoMenu }}>
              <small style={{ color: GRAY, fontSize: 11 }}>Opciones de Estado</small>
              {ESTADOS.map((e, i) => (
                <span key={e} style={rise(inn(t, 18500 + i * 650, 300), 6)}>
                  <Chip label={e} />
                </span>
              ))}
            </div>
          )}
        </NotionShell>
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [400, [700, 500]],
          [1000, [420, 200]],
          [2600, [420, 200]],
          [3000, [380, 222]],
          [5600, [380, 222]],
          [6000, [420, 120]],
          [10800, [420, 120]],
          [11400, [1080, 256]],
          [17000, [1080, 256]],
          [17800, [700, 256]],
          [24000, [760, 420]],
        ]}
        clicks={[3100, 6000, 11500, 12500, 13500, 14500, 15500, 16500, 17900]}
      />
    </div>
  );
}

// ── 11 · El calendario ────────────────────────────────────
function NotionCalendario({ t }: SceneProps) {
  const view: "Tabla" | "Calendario" | "Tablero" = t < 12600 ? "Tabla" : t < 15200 ? "Calendario" : "Tablero";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={70} y={34} w={1140} h={600} url="notion.so/faro/calendario-de-contenido">
        <NotionShell>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700 }}>Calendario de contenido</h1>
          <ViewTabs on={view} appear={inn(t, 11800, 500)} />
          {view === "Tabla" && (
            <div style={{ fontSize: 12, marginTop: 6 }}>
              <div style={{ display: "grid", gridTemplateColumns: "250px 70px 82px 100px 96px 1fr", color: GRAY, borderBottom: `1px solid ${LINE}`, padding: "7px 0" }}>
                {["Aa Título", "Fecha", "Canal", "Pilar", "Estado", "Copy"].map((h) => (
                  <span key={h} style={{ padding: "0 6px" }}>
                    {h}
                  </span>
                ))}
              </div>
              {POSTS.map((p, i) => {
                const at = 900 + i * 600;
                if (t < at) return null;
                return (
                  <div
                    key={i}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "250px 70px 82px 100px 96px 1fr",
                      alignItems: "center",
                      borderBottom: `1px solid ${LINE}`,
                      padding: "7px 0",
                      background: t > 6000 && t < 11200 && p.w % 2 === 0 ? "#f3faf8" : undefined,
                      ...rise(inn(t, at, 300), 6),
                    }}
                  >
                    <b style={{ padding: "0 6px", fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.title}</b>
                    <span style={{ padding: "0 6px" }}>{p.day} feb</span>
                    <span style={{ padding: "0 6px" }}>
                      <Chip label={p.canal} bg={`${CANAL[p.canal]}22`} fg={CANAL[p.canal]} />
                    </span>
                    <span style={{ padding: "0 6px" }}>
                      <Chip label={PILARES[p.p].short} bg={`${PILARES[p.p].c}1f`} fg={PILARES[p.p].c} />
                    </span>
                    <span style={{ padding: "0 6px" }}>
                      <Chip label={i < 4 ? "Revisado" : "Borrador"} />
                    </span>
                    <span style={{ padding: "0 6px", color: GRAY, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {i === 0 ? LI_COPY[0] : "Texto pegado desde ChatGPT…"}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
          {view === "Calendario" && (
            <div style={{ width: 820, ...rise(inn(t, 12600, 400), 10) }}>
              <NotionCal statusOf={(i) => (i < 4 ? "Revisado" : "Borrador")} compact />
            </div>
          )}
          {view === "Tablero" && <NotionBoard appear={t - 15200} />}
          {t > 11500 && t < 12600 && (
            <div style={{ position: "absolute", left: 230, top: 96, width: 200, padding: 8, borderRadius: 8, background: "#fff", boxShadow: "0 8px 30px rgba(0,0,0,.16)", display: "grid", gap: 2 }}>
              <small style={{ color: GRAY, fontSize: 11, padding: "2px 6px" }}>Nueva vista</small>
              {["Tabla", "Tablero", "Calendario", "Lista"].map((o) => (
                <span key={o} style={{ padding: "6px 6px", borderRadius: 5, background: o === "Calendario" ? "#ebebea" : undefined }}>
                  ▦ {o}
                </span>
              ))}
            </div>
          )}
        </NotionShell>
      </AppWindow>
      <div className="axr-vs__rule" style={{ opacity: window_(t, 6100, 11300), bottom: 70 }}>
        <b>El ritmo</b> 2 publicaciones por semana × 4 semanas. Mejor constante que mucho.
      </div>
      <Keys t={t} at={1000} label="⌘ V" x={640} y={612} />
      <Cursor
        t={t}
        path={[
          [10800, [900, 600]],
          [11400, [437, 140]],
          [12200, [437, 140]],
          [12400, [380, 196]],
          [14600, [380, 196]],
          [15000, [404, 140]],
          [17000, [700, 400]],
        ]}
        clicks={[11450, 12400, 15000]}
      />
      <div className="axr-vs__turn" style={pop(inn(t, 17500, 500))}>
        Tu turno <span>6 min</span>
      </div>
    </div>
  );
}

// ── 12 · Canva ────────────────────────────────────────────
function Canva({ t }: SceneProps) {
  const editor = t > 2200;
  const bg = t > 3000;
  const head = t > 4200 ? typed(SLIDES[0], t, 4400, 30) : "";
  const pages = t < 13000 ? 1 : Math.min(4, 1 + Math.floor((t - 13000) / 1100));
  const menu = window_(t, 18000, 20400, 250);
  const paste = t > 20600;
  const swatch = (hex: string, at: number) => (
    <div style={{ display: "flex", alignItems: "center", gap: 10, ...rise(inn(t, at, 400), 8) }}>
      <i style={{ width: 34, height: 34, borderRadius: 8, background: hex, display: "block", border: "1px solid #dfe1e6" }} />
      <b style={{ fontFamily: "var(--axr-code, monospace)", fontSize: 13 }}>{typed(hex, t, at + 200, 14)}</b>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="canva.com/design/faro-plantilla" style={rise(inn(t, 0, 600), 30)}>
        {!editor ? (
          <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "40px 50px", display: "grid", alignContent: "start", gap: 18 }}>
            <b style={{ fontSize: 26 }}>¿Qué vas a diseñar hoy?</b>
            <div style={{ display: "flex", gap: 14 }}>
              {["Publicación de Instagram", "Publicación de LinkedIn", "Presentación", "Historia"].map((x, i) => (
                <span
                  key={x}
                  style={{
                    width: 190,
                    height: 150,
                    borderRadius: 12,
                    background: i === 0 ? "#efeafd" : "#f2f3f5",
                    boxShadow: i === 0 && t > 1600 ? "0 0 0 2px #6f4cf0" : undefined,
                    display: "grid",
                    alignItems: "end",
                    padding: 12,
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                >
                  {x}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <CanvaShell
            share={t > 17800 && t < 18200}
            panel={
              t > 6400 ? (
                <>
                  <b style={{ fontSize: 14 }}>Colores del documento</b>
                  {swatch(NAVY.toUpperCase(), 6800)}
                  {swatch(AMBER.toUpperCase(), 8000)}
                  {swatch("#FFFFFF", 9200)}
                  <small style={{ color: "#6b7280", fontSize: 11.5, lineHeight: 1.4, opacity: inn(t, 10200, 400) }}>
                    Kit de marca completo: en planes de pago. Aquí los colores quedan guardados en la propia plantilla.
                  </small>
                  <b style={{ fontSize: 14, marginTop: 8, opacity: inn(t, 10800, 400) }}>Fuente</b>
                  <span style={{ padding: "8px 10px", borderRadius: 6, border: "1px solid #dfe1e6", fontWeight: 700, opacity: inn(t, 11000, 400) }}>Sans · Negrita</span>
                </>
              ) : undefined
            }
          >
            <div style={{ position: "absolute", left: 0, right: 0, top: 26, display: "flex", justifyContent: "center" }}>
              {bg ? (
                <FaroPost title={pages > 1 ? SLIDES[pages - 1] : head || " "} size={330} page={pages > 1 ? `${pages}/4` : undefined} style={pop(inn(t, 3000, 400))} />
              ) : (
                <div style={{ width: 330, height: 330, background: "#fff", borderRadius: 6 }} />
              )}
            </div>
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 14, display: "flex", justifyContent: "center", gap: 10 }}>
              {Array.from({ length: pages }, (_, i) => (
                <div key={i} style={{ display: "grid", justifyItems: "center", gap: 3, ...pop(inn(t, i === 0 ? 3000 : 13000 + (i - 1) * 1100, 400)) }}>
                  <FaroPost title={SLIDES[i]} size={64} style={{ boxShadow: i === pages - 1 ? "0 0 0 2px #6f4cf0" : undefined }} />
                  <small style={{ fontSize: 10, color: "#4b5563" }}>Página {i + 1}</small>
                </div>
              ))}
              {pages < 4 && t > 12400 && (
                <span style={{ alignSelf: "center", padding: "6px 10px", borderRadius: 6, background: "#fff", fontSize: 11, fontWeight: 600 }}>⧉ Duplicar página</span>
              )}
            </div>
            {menu > 0 && (
              <div style={{ position: "absolute", right: 14, top: 8, width: 290, padding: 16, borderRadius: 12, background: "#fff", boxShadow: "0 12px 40px rgba(0,0,0,.2)", display: "grid", gap: 10, opacity: menu }}>
                <b>Compartir este diseño</b>
                <small style={{ color: "#6b7280" }}>Cualquiera con el enlace · Puede ver</small>
                <span style={{ padding: "9px 12px", borderRadius: 8, background: "#5b46d6", color: "#fff", fontWeight: 700, textAlign: "center" }}>Copiar enlace</span>
              </div>
            )}
          </CanvaShell>
        )}
      </AppWindow>
      {paste && (
        <div
          style={{
            position: "absolute",
            left: 210,
            right: 210,
            top: 560,
            zIndex: 20,
            padding: "12px 16px",
            borderRadius: 12,
            background: "#fff",
            color: INK,
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 13,
            boxShadow: "0 20px 50px rgba(0,0,0,.4)",
            ...rise(inn(t, 20600, 400), 16),
          }}
        >
          <Glyph tool="notion" size={24} />
          <b style={{ width: 230, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{POSTS[0].title}</b>
          <span style={{ color: GRAY }}>Diseño</span>
          <span style={{ color: "#1f5577", textDecoration: "underline" }}>{typed("canva.com/design/…/view", t, 21000, 26)}</span>
        </div>
      )}
      <Toast t={t} at={19800} until={21800} x={880} y={110} tone="ok">
        ✓ Enlace copiado
      </Toast>
      <Keys t={t} at={20900} label="⌘ V" x={640} y={480} />
      <Cursor
        t={t}
        path={[
          [400, [900, 560]],
          [1700, [210, 230]],
          [2400, [210, 230]],
          [3000, [640, 300]],
          [6200, [640, 300]],
          [6800, [190, 160]],
          [12400, [190, 160]],
          [12800, [770, 605]],
          [16600, [770, 605]],
          [17600, [1120, 102]],
          [18800, [1120, 102]],
          [19500, [1060, 196]],
          [22000, [900, 400]],
        ]}
        clicks={[1800, 6900, 13000, 14100, 15200, 17900, 19600]}
      />
      <div className="axr-vs__turn" style={pop(inn(t, 22000, 500))}>
        Tu turno <span>6 min</span>
      </div>
    </div>
  );
}

// ── 13 · La rutina semanal ────────────────────────────────
function Rutina({ t }: SceneProps) {
  const blocks = [
    { day: "Lunes", at: 4500, what: "Eliges 2 ideas y generas los textos", tools: ["chat"] as const },
    { day: "Martes", at: 9500, what: "Revisas los textos y haces los diseños", tools: ["canva"] as const },
    { day: "Miércoles", at: 14000, what: "Programas y mueves el estado", tools: ["notion"] as const },
  ];
  const mins = Math.round(track(t, [
    [4500, 0],
    [5500, 20],
    [9500, 20],
    [10500, 40],
    [14000, 40],
    [15000, 60],
  ]));
  const C = 2 * Math.PI * 80;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        El sistema en <em>1 hora a la semana</em>
      </h2>
      <svg width="220" height="220" viewBox="0 0 220 220" style={{ position: "absolute", left: 90, top: 250, ...pop(inn(t, 600, 600)) }} aria-hidden>
        <circle cx="110" cy="110" r="80" stroke="rgba(255,255,255,.12)" strokeWidth="14" fill="none" />
        <circle cx="110" cy="110" r="80" stroke="#3fd3bd" strokeWidth="14" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - mins / 60)} transform="rotate(-90 110 110)" />
        <text x="110" y="120" textAnchor="middle" fontSize="44" fontWeight="800" fill="#fff">
          {mins}
        </text>
        <text x="110" y="148" textAnchor="middle" fontSize="13" fill="#9fe6da" letterSpacing="3">
          MIN
        </text>
      </svg>
      {blocks.map((b, i) => {
        const p = inn(t, b.at, 600);
        return (
          <div
            key={b.day}
            style={{
              position: "absolute",
              left: 370 + i * 290,
              top: 220,
              width: 260,
              height: 300,
              padding: 22,
              borderRadius: 22,
              background: "#fff",
              color: "#161326",
              display: "grid",
              alignContent: "start",
              gap: 12,
              boxShadow: "0 24px 60px rgba(0,0,0,.35)",
              ...pop(p),
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 800, color: TEAL, letterSpacing: ".08em", textTransform: "uppercase" }}>{b.day}</span>
            <b style={{ fontSize: 34, letterSpacing: "-0.03em" }}>20 min</b>
            <span style={{ fontSize: 17, lineHeight: 1.35 }}>{b.what}</span>
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              {b.tools.map((x) => (
                <Glyph key={x} tool={x} size={34} />
              ))}
            </div>
            <div style={{ height: 8, borderRadius: 4, background: "#ecebf3", overflow: "hidden", marginTop: 10 }}>
              <i style={{ display: "block", height: "100%", width: `${prog(t, b.at + 400, b.at + 1400) * 100}%`, background: TEAL }} />
            </div>
          </div>
        );
      })}
      <div className="axr-vs__rule" style={{ left: 370, bottom: 70, maxWidth: 560, ...rise(inn(t, 16500)) }}>
        <b>Consejo</b> Ponlo en tu agenda como una reunión contigo. Lo que no está en el calendario, no pasa.
      </div>
    </div>
  );
}

// ── 14 · Errores habituales ───────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "Texto sin revisar", fix: "Lo lees antes de publicar" },
    { at: 8500, title: "30 días y abandonas", fix: "2 por semana, sostenible" },
    { at: 13000, title: "Un diseño por post", fix: "Una sola plantilla" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 errores que vemos <em>siempre</em>
      </h2>
      {cards.map((c, i) => {
        const p = inn(t, c.at, 600);
        const fixed = prog(t, c.at + 2600, c.at + 3400);
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 90 + i * 380, ...pop(p) }}>
            <span className="axr-vs__err-n" style={{ color: TEAL }}>
              0{i + 1}
            </span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock">
              {i === 0 && (
                <p style={{ fontSize: 17, color: fixed > 0.5 ? "#161326" : "#8a8597" }}>
                  {fixed > 0.5 ? "«¿Cuántas versiones de tu logo hay en tu Drive?»" : "«En el dinámico mundo actual, la marca es clave…»"}
                </p>
              )}
              {i === 1 && (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 14px)", gap: 6 }}>
                  {Array.from({ length: 30 }, (_, k) => {
                    const keep = [1, 3, 8, 10, 15, 17, 22, 24].includes(k);
                    const abandoned = k > 12;
                    const o = fixed > 0.5 ? (keep ? 1 : 0.12) : abandoned ? 0.15 : 1;
                    return <i key={k} style={{ display: "block", width: 14, height: 14, borderRadius: 4, background: fixed > 0.5 && keep ? TEAL : "#8d7dff", opacity: o }} />;
                  })}
                </div>
              )}
              {i === 2 && (
                <div style={{ display: "flex", gap: 8 }}>
                  {["#e4462f", "#5b4bf5", "#ffb547"].map((col, k) => (
                    <div key={k} style={{ width: 70, height: 70, borderRadius: 6, background: fixed > 0.5 ? NAVY : col, position: "relative", transition: "background .3s" }}>
                      <i style={{ position: "absolute", left: 8, top: 10, width: 24, height: 4, borderRadius: 2, background: fixed > 0.5 ? AMBER : "#fff" }} />
                      <i style={{ position: "absolute", left: 8, top: 22, width: 50, height: 6, borderRadius: 2, background: "#fff", opacity: 0.8 }} />
                    </div>
                  ))}
                </div>
              )}
            </div>
            <span className={`axr-vs__err-tag${fixed > 0.5 ? " is-ok" : ""}`}>{fixed > 0.5 ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
      <div className="axr-vs__rule" style={{ left: 390, right: 390, bottom: 40, maxWidth: "none", textAlign: "center", ...rise(inn(t, 17000)) }}>
        Revisión humana · ritmo realista · una sola plantilla
      </div>
    </div>
  );
}

// ── 15 · La prueba final ──────────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { k: "Fecha · Canal · Pilar", at: 5300 },
    { k: "Copy dentro, revisado", at: 8800 },
    { k: "Enlace al diseño abre", at: 13600 },
    { k: "Estado: Programado", at: 16800 },
    { k: "4 semanas planificadas", at: 19000 },
  ];
  const estado = t > 16800 ? "Programado" : "Revisado";
  const canva = window_(t, 12700, 16400, 350);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={34} w={700} h={600} url="notion.so/faro/tu-deck-y-tu-web" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, padding: "30px 40px", background: "#fff", color: INK, fontSize: 14, display: "grid", alignContent: "start", gap: 12 }}>
          <h1 style={{ margin: "0 0 6px", fontSize: 26 }}>{POSTS[0].title}</h1>
          {[
            ["Fecha", "2 de febrero"],
            ["Canal", "LinkedIn"],
            ["Pilar", "Errores de marca"],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "flex", gap: 14, padding: "3px 6px", borderRadius: 6, background: t > 5000 && t < 8400 ? "#eaf6f3" : undefined }}>
              <span style={{ width: 80, color: GRAY }}>{k}</span>
              <span>{v}</span>
            </div>
          ))}
          <div style={{ display: "flex", gap: 14, padding: "3px 6px", alignItems: "center" }}>
            <span style={{ width: 80, color: GRAY }}>Estado</span>
            <Chip label={estado} style={t > 16800 ? pop(inn(t, 16800, 400)) : undefined} />
          </div>
          <div style={{ display: "flex", gap: 14, padding: "3px 6px", borderRadius: 6, background: t > 12500 && t < 16400 ? "#eaf6f3" : undefined }}>
            <span style={{ width: 80, color: GRAY }}>Diseño</span>
            <span style={{ color: "#1f5577", textDecoration: "underline" }}>canva.com/design/…/view</span>
          </div>
          <div style={{ marginTop: 8, padding: 14, borderRadius: 8, background: t > 8500 && t < 12300 ? "#eaf6f3" : "#f7f7f5", lineHeight: 1.5, fontSize: 13 }}>
            {LI_COPY.filter((_, i) => i !== 2).map((l, i) => (
              <p key={i} style={{ margin: "0 0 4px" }}>
                {i === 3 ? LI_FIX : l}
              </p>
            ))}
          </div>
        </div>
      </AppWindow>
      {canva > 0 && (
        <div style={{ position: "absolute", left: 300, top: 150, zIndex: 25, opacity: canva, transform: `scale(${0.92 + canva * 0.08})` }}>
          <FaroPost title={SLIDES[0]} size={340} />
        </div>
      )}
      <div className="axr-vs__rt" style={{ width: 430, top: 60 }}>
        <div className="axr-vs__rt-card">
          <div className="axr-vs__rt-head">
            <Glyph tool="notion" size={22} /> <b>Comprobación</b> <small>una publicación de principio a fin</small>
          </div>
          <ul>
            {checks.map((c) => (
              <li key={c.k} className={t > c.at && t < c.at + 1800 ? "is-hl" : undefined}>
                <span>{c.k}</span>
                <b className="is-ok">{t > c.at ? "✓" : "…"}</b>
              </li>
            ))}
          </ul>
        </div>
        <div className="axr-vs__rt-card" style={rise(inn(t, 18600, 500), 16)}>
          <div className="axr-vs__rt-head">
            <b>Febrero</b> <small>2 por semana</small>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginTop: 10 }}>
            {Array.from({ length: 28 }, (_, k) => {
              const on = POSTS.some((p) => p.w * 7 + p.d === k);
              return <i key={k} style={{ display: "block", height: 18, borderRadius: 4, background: on ? TEAL : "#ecebf3", ...(on ? pop(inn(t, 18800 + k * 40, 300)) : {}) }} />;
            })}
          </div>
        </div>
      </div>
      <Cursor
        t={t}
        path={[
          [0, [900, 600]],
          [11600, [520, 300]],
          [12400, [420, 263]],
          [16000, [420, 263]],
          [16500, [190, 230]],
          [18000, [600, 500]],
        ]}
        clicks={[12500, 16600]}
      />
    </div>
  );
}

// ── 16 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { k: "Resultado", v: "Ideas, textos, diseños y 4 semanas planificadas", icon: "notion" as const },
    { k: "Plantilla", v: "Brief de marca, calendario, rutina y los prompts", icon: "chat" as const },
    { k: "Checklist", v: "Voz, revisión, privacidad, Notion, Canva y cadencia", icon: "canva" as const },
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
            <span>
              <Glyph tool={it.icon} size={40} />
            </span>
            <b>{it.k}</b>
            <small>{it.v}</small>
            <i style={{ opacity: inn(t, 5600 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>Crea una newsletter profesional desde cero →</b>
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
  marca: Marca,
  pilares: Pilares,
  ideas: Ideas,
  copies: Copies,
  revision: Revision,
  "notion-base": NotionBase,
  "notion-calendario": NotionCalendario,
  canva: Canva,
  rutina: Rutina,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};
