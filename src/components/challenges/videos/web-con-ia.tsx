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
import { AppWindow, CodeLines, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { BRIEF_EXAMPLE, SQL_REFERENCIA } from "@/lib/challenges/videos/web-con-ia";

// ══════════════════════════════════════════════════════════
//  Challenge 13 · Crea una web profesional con IA sin saber programar
//  Las 16 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/web-con-ia.ts: los instantes de aquí van atados a
//  esos subtítulos, así que si se mueve uno hay que mover el otro.
//
//  Lovable y Supabase se dibujan con trazo propio: la distribución (chat a la
//  izquierda, vista previa a la derecha; editor de tablas y políticas) basta
//  para reconocerlas, sin logotipos ni capturas.
// ══════════════════════════════════════════════════════════

const TEAL = "#0f9d8a";
const VIOLET = "#5b4bf5";
/** El color que pone Lovable por defecto en la primera versión. */
const GEN_COLOR = "#6366f1";
/** El color de marca de Pausa (terracota). */
const PAUSA = "#d9774a";
const SUPA = "#34c38f";

const HEADLINE_GEN = "Fisioterapia online para tu espalda";
const HEADLINE = "Trabaja sin dolor de espalda desde casa";

// ── Iconos propios (no logotipos) ─────────────────────────
type GlyphTool = "lovable" | "supabase" | "doc";
function Glyph({ tool, size = 40 }: { tool: GlyphTool; size?: number }) {
  switch (tool) {
    case "lovable":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <defs>
            <linearGradient id="wci-lov" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ff8a5c" />
              <stop offset="1" stopColor="#a66cff" />
            </linearGradient>
          </defs>
          <rect width="40" height="40" rx="11" fill="url(#wci-lov)" />
          <path d="M10 13h20a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-9l-6 5v-5h-5a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3z" fill="#fff" />
          <circle cx="15" cy="20" r="1.8" fill="#a66cff" />
          <circle cx="20" cy="20" r="1.8" fill="#d97ab0" />
          <circle cx="25" cy="20" r="1.8" fill="#ff8a5c" />
        </svg>
      );
    case "supabase":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="11" fill="#1d1f1e" />
          <ellipse cx="20" cy="12" rx="10" ry="4" fill="none" stroke={SUPA} strokeWidth="2.4" />
          <path d="M10 12v16c0 2.2 4.5 4 10 4s10-1.8 10-4V12M10 20c0 2.2 4.5 4 10 4s10-1.8 10-4" fill="none" stroke={SUPA} strokeWidth="2.4" />
        </svg>
      );
    case "doc":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <path d="M10 5h14l7 7v23H10z" fill="#fff" stroke="#cfcbe3" strokeWidth="1.6" />
          <path d="M24 5v7h7" fill="none" stroke="#cfcbe3" strokeWidth="1.6" />
          <path d="M14 18h13M14 23h13M14 28h8" stroke={PAUSA} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
}

/** Varias líneas que se teclean una detrás de otra. */
function typedLines(lines: readonly string[], t: number, at: number, cps: number): string[] {
  let start = at;
  return lines.map((l) => {
    const s = typed(l, t, start, cps);
    start += (l.length / cps) * 1000 + 120;
    return s;
  });
}

// ── La web que se construye: «Pausa» ──────────────────────
type FormState = { nombre?: string; email?: string; motivo?: string; consent?: boolean; sent?: "no" | "sending" | "ok" };
type PausaState = {
  color: string;
  headline: string;
  /** 0..1: lo que se ha generado (de esqueleto a contenido). */
  built?: number;
  scroll?: number;
  /** Los huecos [PENDIENTE] de la sección Sobre. */
  pending?: boolean;
  /** Textos reales de Sobre (cuando se rellenan a mano). */
  sobreA?: string;
  sobreB?: string;
  form?: FormState;
  mobile?: boolean;
  t?: number;
};

const SKEL: CSSProperties = { color: "transparent", background: "#ecebf3", borderRadius: 6 };

function PausaSite(s: PausaState) {
  const built = s.built ?? 1;
  const p = (i: number) => prog(built, i * 0.17, i * 0.17 + 0.32);
  const sk = (i: number): CSSProperties => (p(i) < 1 ? SKEL : {});
  const op = (i: number) => 0.2 + p(i) * 0.8;
  const m = s.mobile;
  const sc = s.scroll ?? 0;
  const active = sc < 200 ? 0 : sc < 400 ? 1 : sc < 560 ? 2 : 3;
  const f = s.form ?? {};
  const t = s.t ?? 0;
  const pend = (txt: string): ReactNode => (
    <span style={{ padding: "2px 8px", borderRadius: 6, border: "1.5px dashed #e0a030", background: "#fff7e6", color: "#9a6a10", fontStyle: "normal", fontWeight: 600 }}>
      {txt}
    </span>
  );
  const field = (label: string, value: string | undefined, wide?: boolean): ReactNode => (
    <label style={{ display: "grid", gap: 4, fontSize: 11, fontWeight: 600, color: "#6b5d55", gridColumn: wide || m ? "1 / -1" : undefined }}>
      {label}
      <span style={{ minHeight: 32, padding: "7px 10px", borderRadius: 9, border: "1px solid #e6dcd5", background: "#fff", fontSize: 13, fontWeight: 400, color: "#2a2320" }}>
        {value}
        {value !== undefined && f.sent === "no" && <Caret t={t} color={s.color} />}
      </span>
    </label>
  );
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: "100%", background: "#fffdfb", color: "#2a2320", transform: `translateY(${-sc}px)`, fontSize: 13 }}>
      {/* Navegación */}
      <header style={{ height: 46, display: "flex", alignItems: "center", gap: 14, padding: "0 22px", borderBottom: "1px solid #f1e9e3", opacity: op(0) }}>
        <b style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 16, letterSpacing: "-0.02em" }}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
            <rect x="4" y="3" width="3" height="12" rx="1.5" fill={s.color} style={{ transition: "fill .5s" }} />
            <rect x="11" y="3" width="3" height="12" rx="1.5" fill={s.color} style={{ transition: "fill .5s" }} />
          </svg>
          Pausa
        </b>
        <span style={{ flex: 1 }} />
        {!m &&
          ["Inicio", "Servicios", "Sobre", "Contacto"].map((l, i) => (
            <span key={l} style={{ width: 58, textAlign: "center", fontSize: 12, color: i === active ? s.color : "#7a6d66", fontWeight: i === active ? 700 : 500 }}>
              {l}
            </span>
          ))}
        {m ? (
          <span style={{ width: 22, height: 12, borderTop: "2px solid #2a2320", borderBottom: "2px solid #2a2320" }} />
        ) : (
          <span style={{ padding: "6px 12px", borderRadius: 999, background: s.color, color: "#fff", fontSize: 11, fontWeight: 700, transition: "background .5s" }}>Pide tu cita</span>
        )}
      </header>

      {/* Inicio */}
      <section style={{ height: m ? 260 : 230, display: "flex", alignItems: "center", gap: 20, padding: m ? "20px 18px" : "0 30px", background: `${s.color}12`, opacity: op(0), transition: "background .5s" }}>
        <div style={{ flex: 1, display: "grid", gap: 10 }}>
          <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: s.color, ...sk(0) }}>
            Para quien trabaja desde casa
          </span>
          <h1 style={{ margin: 0, fontSize: m ? 23 : 30, lineHeight: 1.08, letterSpacing: "-0.03em", ...sk(0) }}>{s.headline}</h1>
          <p style={{ margin: 0, color: "#6b5d55", lineHeight: 1.45, ...sk(0) }}>Valoración por videollamada y un plan de ejercicios que cabe en tu jornada.</p>
          <span style={{ justifySelf: "start", padding: "9px 16px", borderRadius: 999, background: s.color, color: "#fff", fontWeight: 700, fontSize: 12, transition: "background .5s" }}>Pide tu primera valoración →</span>
        </div>
        {!m && (
          <svg width="200" height="170" viewBox="0 0 200 170" aria-hidden style={{ opacity: p(0) }}>
            <circle cx="110" cy="80" r="70" fill={s.color} opacity=".12" />
            <rect x="30" y="118" width="150" height="8" rx="4" fill="#cdbfb6" />
            <rect x="120" y="86" width="46" height="32" rx="4" fill="#3d3330" />
            <circle cx="84" cy="48" r="13" fill="#3d3330" />
            <path d="M84 62v40M84 102l-14 26M84 102l16 26" stroke="#3d3330" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path
              d={`M84 70 L${66 - Math.sin(t / 700) * 6} ${44 - Math.cos(t / 700) * 8} M84 70 L${102 + Math.sin(t / 700) * 6} ${44 - Math.cos(t / 700) * 8}`}
              stroke={s.color}
              strokeWidth="6"
              strokeLinecap="round"
              style={{ transition: "stroke .5s" }}
            />
          </svg>
        )}
      </section>

      {/* Servicios */}
      <section style={{ height: m ? 330 : 190, padding: m ? "18px" : "24px 30px", opacity: op(1) }}>
        <h2 style={{ margin: "0 0 12px", fontSize: 19, letterSpacing: "-0.02em", ...sk(1) }}>Servicios</h2>
        <div style={{ display: "grid", gridTemplateColumns: m ? "1fr" : "repeat(3, 1fr)", gap: 10 }}>
          {[
            ["Valoración online", "Si te duele y no sabes por qué", "30 min"],
            ["Plan de ejercicios", "Para moverte cada día sin salir de casa", "45 min"],
            ["Revisión de tu puesto", "Silla, pantalla y postura", "20 min"],
          ].map(([n, w, d]) => (
            <div key={n} style={{ padding: 12, borderRadius: 12, border: "1px solid #f0e6df", background: "#fff", display: "grid", gap: 4 }}>
              <b style={{ fontSize: 13, ...sk(1) }}>{n}</b>
              <span style={{ color: "#7a6d66", fontSize: 11.5, ...sk(1) }}>{w}</span>
              <span style={{ justifySelf: "start", padding: "2px 8px", borderRadius: 999, background: `${s.color}1f`, color: s.color, fontSize: 10.5, fontWeight: 700, ...sk(1) }}>{d}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Sobre */}
      <section style={{ height: m ? 220 : 150, padding: m ? "18px" : "22px 30px", background: "#faf5f1", opacity: op(2), display: "grid", alignContent: "start", gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 19, letterSpacing: "-0.02em", ...sk(2) }}>Sobre Pausa</h2>
        <p style={{ margin: 0, lineHeight: 1.5, ...sk(2) }}>
          <b>Quiénes somos: </b>
          {s.sobreA !== undefined ? s.sobreA : s.pending ? pend("[PENDIENTE: formación del equipo]") : "Equipo de fisioterapia y ergonomía."}
        </p>
        <p style={{ margin: 0, lineHeight: 1.5, ...sk(2) }}>
          <b>Cómo trabajamos: </b>
          {s.sobreB !== undefined ? s.sobreB : s.pending ? pend("[PENDIENTE: cómo trabajáis]") : "Primera valoración por videollamada."}
        </p>
      </section>

      {/* Contacto */}
      <section style={{ height: 340, padding: m ? "18px" : "22px 30px", opacity: op(3) }}>
        <h2 style={{ margin: "0 0 4px", fontSize: 19, letterSpacing: "-0.02em", ...sk(3) }}>Pide tu cita</h2>
        <p style={{ margin: "0 0 12px", color: "#7a6d66", ...sk(3) }}>Te respondemos en 24 horas laborables.</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, maxWidth: 520 }}>
          {field("Nombre", f.nombre)}
          {field("Email", f.email)}
          {field("Motivo de la consulta", f.motivo, true)}
          {field("Preferencia horaria", f.nombre !== undefined ? "Mañanas" : undefined)}
          <label style={{ gridColumn: "1 / -1", display: "flex", alignItems: "center", gap: 8, fontSize: 11.5, color: "#6b5d55" }}>
            <span
              style={{
                width: 16,
                height: 16,
                borderRadius: 4,
                border: `2px solid ${f.consent ? s.color : "#d7cbc3"}`,
                background: f.consent ? s.color : "#fff",
                color: "#fff",
                display: "grid",
                placeItems: "center",
                fontSize: 11,
                fontWeight: 800,
              }}
            >
              {f.consent ? "✓" : ""}
            </span>
            He leído y acepto la <u>política de privacidad</u>
          </label>
          <span
            style={{
              gridColumn: "1 / -1",
              padding: 11,
              borderRadius: 999,
              textAlign: "center",
              background: f.sent === "ok" ? TEAL : s.color,
              color: "#fff",
              fontWeight: 700,
              transition: "background .4s",
            }}
          >
            {f.sent === "sending" ? "Enviando…" : f.sent === "ok" ? "✓ Solicitud recibida, te escribimos en 24 h" : "Enviar solicitud"}
          </span>
        </div>
      </section>
    </div>
  );
}

// ── Lovable (recreación propia) ───────────────────────────
function ChatMsg({ who, children, style }: { who: "user" | "ai"; children: ReactNode; style?: CSSProperties }) {
  if (who === "user")
    return (
      <div style={{ alignSelf: "flex-end", maxWidth: "88%", padding: "9px 12px", borderRadius: "14px 14px 4px 14px", background: "#ece6f7", fontSize: 12, lineHeight: 1.45, ...style }}>
        {children}
      </div>
    );
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 12, lineHeight: 1.5, color: "#3b3640", ...style }}>
      <Glyph tool="lovable" size={20} />
      <div style={{ flex: 1, display: "grid", gap: 4 }}>{children}</div>
    </div>
  );
}

function LovableShell({
  chat,
  input,
  children,
  publish,
  supa,
  supaOn,
  edit,
  top,
}: {
  chat: ReactNode;
  input?: ReactNode;
  children: ReactNode;
  publish?: boolean;
  supa?: boolean;
  supaOn?: boolean;
  edit?: boolean;
  top?: ReactNode;
}) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#fbfaf8", fontSize: 13 }}>
      <div style={{ flex: "none", height: 44, display: "flex", alignItems: "center", gap: 10, padding: "0 14px", borderBottom: "1px solid #ece9e4", background: "#fff" }}>
        <Glyph tool="lovable" size={22} />
        <b style={{ fontSize: 13 }}>pausa-fisio</b>
        <span style={{ padding: "3px 9px", borderRadius: 999, background: "#f3f1ee", color: "#6f6a74", fontSize: 11 }}>Plan Free</span>
        <span style={{ flex: 1 }} />
        {top}
        <span style={{ padding: "6px 11px", borderRadius: 8, border: "1px solid #e4e0da", fontSize: 12, fontWeight: 600, background: edit ? "#efe9ff" : "#fff", color: edit ? VIOLET : "#3b3640" }}>
          Editar
        </span>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "6px 11px",
            borderRadius: 8,
            border: `1px solid ${supa ? SUPA : "#e4e0da"}`,
            fontSize: 12,
            fontWeight: 600,
            transform: `scale(${supa ? 0.94 : 1})`,
          }}
        >
          <i style={{ width: 8, height: 8, borderRadius: "50%", background: supaOn ? SUPA : "#c9c4bd" }} />
          Supabase
        </span>
        <span style={{ padding: "7px 14px", borderRadius: 8, background: "#1d1b20", color: "#fff", fontWeight: 700, fontSize: 12, transform: `scale(${publish ? 0.92 : 1})` }}>Publish</span>
      </div>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <div style={{ width: 340, flex: "none", display: "flex", flexDirection: "column", borderRight: "1px solid #ece9e4" }}>
          <div style={{ flex: 1, overflow: "hidden", padding: 14, display: "flex", flexDirection: "column", gap: 12, justifyContent: "flex-end" }}>{chat}</div>
          <div style={{ margin: 12, minHeight: 48, padding: "10px 12px", borderRadius: 14, border: "1px solid #e4e0da", background: "#fff", fontSize: 12, color: "#3b3640", display: "flex", alignItems: "flex-end", gap: 8 }}>
            <span style={{ flex: 1 }}>{input ?? <span style={{ color: "#a19ba6" }}>Pide un cambio a Lovable…</span>}</span>
            <i style={{ width: 24, height: 24, borderRadius: "50%", background: "#1d1b20", color: "#fff", fontStyle: "normal", display: "grid", placeItems: "center", fontSize: 12 }}>↑</i>
          </div>
        </div>
        <div style={{ position: "relative", flex: 1, padding: 12, background: "#f1efeb" }}>
          <div style={{ position: "relative", height: "100%", borderRadius: 10, overflow: "hidden", background: "#fff", boxShadow: "0 0 0 1px #e4e0da" }}>
            <div style={{ height: 26, display: "flex", alignItems: "center", gap: 8, padding: "0 10px", background: "#f7f6f3", borderBottom: "1px solid #ece9e4", fontSize: 10.5, color: "#8a8590" }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#d6d2cc" }} />
              Vista previa
            </div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 26, bottom: 0, overflow: "hidden" }}>{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Supabase (recreación propia) ──────────────────────────
function SupaShell({ section, children }: { section: string; children: ReactNode }) {
  const nav = ["Inicio", "Editor de tablas", "SQL", "Autenticación", "Políticas", "Ajustes de API"];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#171717", color: "#ededed", fontSize: 13 }}>
      <div style={{ width: 190, flex: "none", padding: "14px 10px", borderRight: "1px solid #2a2a2a", display: "grid", alignContent: "start", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <Glyph tool="supabase" size={22} />
          <b style={{ fontSize: 12 }}>pausa-web</b>
          <span style={{ padding: "1px 6px", borderRadius: 999, border: "1px solid #3a3a3a", color: "#9a9a9a", fontSize: 10 }}>Free</span>
        </div>
        {nav.map((n) => (
          <span key={n} style={{ padding: "6px 8px", borderRadius: 6, color: n === section ? "#fff" : "#9a9a9a", background: n === section ? "#2a2a2a" : "transparent", fontSize: 12 }}>
            {n}
          </span>
        ))}
      </div>
      <div style={{ flex: 1, position: "relative", padding: 18 }}>{children}</div>
    </div>
  );
}

const COLS = ["id", "created_at", "nombre", "email", "motivo", "preferencia", "consentimiento"];

function SupaTable({ rows, hl, fade = 0 }: { rows: string[][]; hl?: boolean; fade?: number }) {
  return (
    <div style={{ borderRadius: 8, border: "1px solid #2e2e2e", overflow: "hidden" }}>
      <div style={{ display: "grid", gridTemplateColumns: "60px 110px 80px 130px 1fr 90px 110px", background: "#202020", fontSize: 11, color: "#a8a8a8" }}>
        {COLS.map((c) => (
          <span key={c} style={{ padding: "8px 8px", borderRight: "1px solid #2e2e2e" }}>
            {c}
          </span>
        ))}
      </div>
      {rows.length === 0 ? (
        <div style={{ padding: "40px 0", textAlign: "center", color: "#8a8a8a", fontSize: 12 }}>Esta tabla está vacía</div>
      ) : (
        rows.map((r, i) => (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: "60px 110px 80px 130px 1fr 90px 110px",
              fontSize: 11,
              background: hl ? "rgba(52,195,143,.16)" : "transparent",
              boxShadow: hl ? `inset 3px 0 0 ${SUPA}` : undefined,
              opacity: 1 - fade,
            }}
          >
            {r.map((c, k) => (
              <span key={k} style={{ padding: "8px 8px", borderRight: "1px solid #2a2a2a", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {c}
              </span>
            ))}
          </div>
        ))
      )}
    </div>
  );
}

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Crea una web profesional con IA sin saber programar".split(" ");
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
          stroke="url(#wci-ring)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - ring)}
          transform="rotate(-90 150 150)"
        />
        <defs>
          <linearGradient id="wci-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#3fd1b9" />
            <stop offset="1" stopColor="#8d7dff" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#9fe7da" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · IA
        </span>
        <h1 style={{ fontSize: 56 }}>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 130, 520), 26), marginRight: "0.24em" }}>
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
  const scroll = track(t, [
    [0, 0],
    [5200, 0],
    [6400, 230],
    [7400, 230],
    [8400, 420],
    [9300, 420],
    [10300, 570],
  ]);
  const badges = [
    { at: 10600, g: "supabase" as const, b: "Supabase", s: "cada solicitud, guardada" },
    { at: 12000, g: "lovable" as const, b: "Publicada", s: "pausa-fisio.lovable.app" },
    { at: 15200, g: "doc" as const, b: "Sin código", s: "todo con prompts y clics" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={140} y={44} w={830} h={590} url="pausa-fisio.lovable.app" style={rise(inn(t, 0, 700), 40)}>
        <PausaSite color={PAUSA} headline={HEADLINE} scroll={scroll} t={t} sobreA="Equipo de fisioterapia y ergonomía." sobreB="Valoración por videollamada y un plan diario de 10 minutos." />
      </AppWindow>
      <Spot t={t} at={1200} until={4800} x={170} y={130} w={500} h={200} />
      <Spot t={t} at={10600} until={14600} x={170} y={190} w={560} h={250} />
      {badges.map((x, i) => (
        <div key={x.b} className="axr-vs__badge" style={{ left: 1000, top: 150 + i * 90, ...pop(inn(t, x.at, 520)) }}>
          <Glyph tool={x.g} size={30} />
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
    { g: "lovable" as const, name: "Lovable", role: "Construir la web hablando", at: 3500, x: 380 },
    { g: "supabase" as const, name: "Supabase", role: "Guardar las solicitudes", at: 7500, x: 740 },
  ];
  const flow = prog(t, 4200, 8200);
  const meter = inn(t, 11000, 500);
  const used = Math.floor(prog(t, 11800, 14200) * 3);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        2 herramientas · <em>0 € para empezar</em>
      </h2>
      <svg className="axr-vs__flow" width="1280" height="720" aria-hidden>
        <path
          d="M540 360 C 600 300, 680 300, 740 360"
          stroke="rgba(159,231,218,.6)"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 10"
          strokeDashoffset={-t / 30}
          style={{ clipPath: `inset(0 ${(1 - flow) * 100}% 0 0)` }}
        />
        <text x="640" y="300" textAnchor="middle" fill="#9fe7da" fontSize="14" fontWeight="700" opacity={flow}>
          formulario → tabla
        </text>
      </svg>
      {tools.map((x) => (
        <div key={x.name} className="axr-vs__tool" style={{ left: x.x, ...pop(inn(t, x.at, 600)) }}>
          <Glyph tool={x.g} size={64} />
          <b>{x.name}</b>
          <span>{x.role}</span>
          <small>Plan gratuito</small>
        </div>
      ))}
      <div
        style={{
          position: "absolute",
          left: 390,
          top: 540,
          width: 500,
          padding: "14px 18px",
          borderRadius: 16,
          background: "#fff",
          color: "#161326",
          display: "flex",
          alignItems: "center",
          gap: 14,
          boxShadow: "0 20px 50px rgba(0,0,0,.35)",
          ...rise(meter, 16),
        }}
      >
        <b style={{ fontSize: 14 }}>Mensajes de hoy (Free)</b>
        <span style={{ display: "flex", gap: 6 }}>
          {[0, 1, 2, 3, 4].map((k) => (
            <i key={k} style={{ width: 22, height: 10, borderRadius: 5, background: k < 5 - used ? "#ffb547" : "#ecebf3", transition: "background .3s" }} />
          ))}
        </span>
        <small style={{ marginLeft: "auto", color: "#6c6880", fontSize: 12 }}>cada prompt cuenta</small>
      </div>
    </div>
  );
}

// ── 04 · Las cuentas ──────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { g: "lovable" as const, title: "Lovable (plan Free)", detail: "lovable.dev → registro con tu email o Google", at: 3500 },
    { g: "supabase" as const, title: "Supabase (plan Free)", detail: "supabase.com → entra con GitHub o con tu email", at: 7000 },
    { g: "doc" as const, title: "Tus datos reales", detail: "Servicios, formación y cómo trabajas", at: 11000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={rise(inn(t, 0, 600), 30)}>
        <span className="axr-vs__card-kicker" style={{ color: TEAL }}>
          Preparación · 1 de 2
        </span>
        <h3>Ten esto preparado</h3>
        <ul>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={rise(inn(t, 500 + i * 300), 12)} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                <Glyph tool={it.g} size={34} />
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
          [3300, [392, 268]],
          [6700, [392, 268]],
          [7100, [392, 356]],
          [10700, [392, 356]],
          [11100, [392, 444]],
          [14000, [620, 560]],
        ]}
        clicks={[3500, 7200, 11200]}
      />
    </div>
  );
}

// ── 05 · El brief ─────────────────────────────────────────
function Brief({ t }: SceneProps) {
  const lines = BRIEF_EXAMPLE.split("\n").map((l) => {
    const [k, ...v] = l.split(":");
    return { k, v: v.join(":").trim() };
  });
  const starts = [4600, 6300, 8000, 10200, 12400];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__note" style={rise(inn(t, 0, 600), 30)}>
        <div className="axr-vs__note-head">
          <span>Brief de Pausa</span>
          <small>5 líneas · 3 minutos</small>
        </div>
        {lines.map((l, i) => {
          const txt = typed(l.v, t, starts[i], 48);
          const active = t >= starts[i] && !typingDone(l.v, t, starts[i], 48);
          return (
            <div key={l.k} className={`axr-vs__note-row${t >= starts[i] ? " is-on" : ""}`}>
              <b>{l.k}</b>
              <span>
                {txt}
                {active && <Caret t={t} color={PAUSA} />}
              </span>
            </div>
          );
        })}
      </div>
      <div className="axr-vs__rule" style={{ left: 960, top: 430, bottom: "auto", maxWidth: 270, opacity: window_(t, 15500, 21000) }}>
        <b>Por qué</b>
        Brief claro, menos mensajes corrigiendo.
      </div>
      <div className="axr-vs__arrow" style={{ ...rise(inn(t, 16200)), left: 980, top: 230 }}>
        <span>se lo damos a</span>
        <Glyph tool="lovable" size={44} />
        <b>Lovable</b>
      </div>
      <div className="axr-vs__turn" style={pop(inn(t, 20000, 500))}>
        Tu turno <span>3 min</span>
      </div>
    </div>
  );
}

// ── 06 · El prompt en Lovable ─────────────────────────────
const PROMPT_LINES = [
  "Crea una web profesional para mi negocio.",
  "Brief: fisioterapia y ergonomía online para quien trabaja en casa…",
  "Cuatro secciones con menú: Inicio, Servicios, Sobre y Contacto.",
  "Contacto: formulario de cita con nombre, email, motivo y consentimiento.",
  "Diseño limpio y adaptado al móvil, en terracota y blanco.",
  "No inventes testimonios, cifras ni titulaciones: escribe [PENDIENTE].",
];

const PLAN = ["Navegación y estilo", "Inicio", "Servicios", "Sobre", "Contacto con formulario"];

function LovablePrompt({ t }: SceneProps) {
  const sent = t > 17600;
  const lines = typedLines(PROMPT_LINES, t, 1400, 70);
  const hlA = t > 6000 && t < 11800;
  const hlB = t > 12000 && t < 17400;
  const built = prog(t, 19600, 27400);
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [5200, [640, 360, 1]],
          [6400, [640, 400, 1.4]],
          [17000, [640, 400, 1.4]],
          [18000, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url={sent ? "lovable.dev/projects/pausa-fisio" : "lovable.dev"} style={rise(inn(t, 0, 600), 30)}>
          {!sent ? (
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 110%, #ffd9c6 0, #f6e6ff 40%, #fbfaf8 75%)", display: "grid", justifyItems: "center", alignContent: "start", paddingTop: 110 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                <Glyph tool="lovable" size={34} />
                <b style={{ fontSize: 30, letterSpacing: "-0.03em", color: "#1d1b20" }}>¿Qué quieres crear hoy?</b>
              </div>
              <div style={{ width: 680, minHeight: 190, padding: "16px 18px 50px", borderRadius: 18, background: "#fff", boxShadow: t > 1200 ? "0 0 0 2px #d8c8ff, 0 20px 50px rgba(80,40,120,.12)" : "0 20px 50px rgba(80,40,120,.12)", position: "relative", fontSize: 13, lineHeight: 1.6, color: "#2b2730" }}>
                {lines.every((l) => !l) && <span style={{ color: "#a19ba6" }}>Describe la web que quieres crear…</span>}
                {lines.map((l, i) =>
                  l ? (
                    <div
                      key={i}
                      style={{
                        borderRadius: 4,
                        background: (hlA && (i === 2 || i === 3 || i === 4)) || (hlB && i === 5) ? "#fff0c2" : "transparent",
                        transition: "background .3s",
                      }}
                    >
                      {l}
                      {l.length < PROMPT_LINES[i].length && <Caret t={t} color={VIOLET} />}
                    </div>
                  ) : null,
                )}
                <i
                  style={{
                    position: "absolute",
                    right: 14,
                    bottom: 12,
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    background: "#1d1b20",
                    color: "#fff",
                    fontStyle: "normal",
                    display: "grid",
                    placeItems: "center",
                    transform: `scale(${t > 17300 && t < 17600 ? 0.85 : 1})`,
                  }}
                >
                  ↑
                </i>
              </div>
            </div>
          ) : (
            <LovableShell
              chat={
                <>
                  <ChatMsg who="user" style={rise(inn(t, 17700, 400))}>
                    Crea una web profesional para mi negocio. Brief: fisioterapia y ergonomía online…
                  </ChatMsg>
                  <ChatMsg who="ai" style={rise(inn(t, 18400, 400))}>
                    <span>{typed("Voy a crear la web de Pausa con cuatro secciones y un formulario de cita. Plan:", t, 18600, 60)}</span>
                    {PLAN.map((p, i) => {
                      const at = 19800 + i * 1500;
                      if (t < at) return null;
                      const done = t > at + 1400;
                      return (
                        <span key={p} style={{ display: "flex", gap: 6, alignItems: "center", ...rise(inn(t, at, 300), 6) }}>
                          <i style={{ fontStyle: "normal", width: 16, color: done ? TEAL : "#a19ba6" }}>{done ? "✓" : "…"}</i>
                          {p}
                        </span>
                      );
                    })}
                  </ChatMsg>
                </>
              }
            >
              <PausaSite color={GEN_COLOR} headline={HEADLINE_GEN} built={built} pending t={t} />
              {built > 0 && built < 1 && (
                <div style={{ position: "absolute", left: 0, right: 0, top: `${built * 100}%`, height: 60, marginTop: -30, background: "linear-gradient(transparent, rgba(166,108,255,.22), transparent)", display: "grid", placeItems: "center" }}>
                  <span style={{ padding: "4px 10px", borderRadius: 999, background: "#a66cff", color: "#fff", fontSize: 11, fontWeight: 700 }}>Construyendo…</span>
                </div>
              )}
            </LovableShell>
          )}
        </AppWindow>
        <Keys t={t} at={1100} label="⌘ V" x={640} y={520} />
        <Cursor
          t={t}
          path={[
            [400, [900, 640]],
            [1000, [640, 330]],
            [5200, [640, 330]],
            [16600, [640, 330]],
            [17300, [928, 394]],
            [18600, [1000, 600]],
          ]}
          clicks={[1000, 17400]}
          hidden={t > 5400 && t < 16400}
        />
      </Camera>
      {sent && (
        <>
          <div className="axr-vs__badge" style={{ left: 110, top: 640, width: 200, ...pop(inn(t, 23000, 500)) }}>
            <span>
              <b>Chat</b>
              <small>pides los cambios aquí</small>
            </span>
          </div>
          <div className="axr-vs__badge" style={{ left: 720, top: 640, width: 220, ...pop(inn(t, 24400, 500)) }}>
            <span>
              <b>Vista previa</b>
              <small>la web, en directo</small>
            </span>
          </div>
        </>
      )}
    </div>
  );
}

// ── 07 · La primera versión ───────────────────────────────
function LovableGenerado({ t }: SceneProps) {
  const scroll = track(t, [
    [0, 0],
    [4400, 0],
    [5400, 230],
    [5900, 230],
    [6900, 420],
    [7400, 420],
    [8400, 570],
    [9000, 570],
    [10000, 420],
  ]);
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [10000, [640, 360, 1]],
          [11000, [760, 300, 1.5]],
          [16000, [760, 300, 1.5]],
          [17000, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url="lovable.dev/projects/pausa-fisio">
          <LovableShell
            chat={
              <>
                <ChatMsg who="user" style={{ opacity: 0.55 }}>
                  Crea una web profesional para mi negocio…
                </ChatMsg>
                <ChatMsg who="ai">
                  <span>Listo. He creado la web de Pausa con Inicio, Servicios, Sobre y Contacto.</span>
                  <span style={rise(inn(t, 9800, 400), 6)}>
                    He dejado <b>2 huecos [PENDIENTE]</b> en Sobre: no tenía datos de vuestra formación ni de vuestro método.
                  </span>
                </ChatMsg>
              </>
            }
          >
            <PausaSite color={GEN_COLOR} headline={HEADLINE_GEN} pending scroll={scroll} t={t} />
          </LovableShell>
        </AppWindow>
        <Spot t={t} at={10400} until={15600} x={500} y={262} w={560} h={84} r={8} />
        <Cursor
          t={t}
          path={[
            [0, [900, 500]],
            [3800, [920, 175]],
            [5200, [920, 175]],
            [5600, [985, 175]],
            [6700, [985, 175]],
            [7100, [1050, 175]],
            [9000, [1050, 175]],
            [10200, [820, 420]],
          ]}
          clicks={[4200, 5700, 7200]}
          hidden={t > 10600}
        />
      </Camera>
      <div className="axr-vs__rule" style={{ opacity: window_(t, 15000, 21600) }}>
        <b>La regla</b>
        Mejor un hueco que un dato inventado.
      </div>
      <div className="axr-vs__turn" style={pop(inn(t, 18000, 500))}>
        Tu turno <span>7 min</span>
      </div>
    </div>
  );
}

// ── 08 · Iterar por chat ──────────────────────────────────
const MSG_COLOR = "Cambia el color principal a terracota (#D9774A). No cambies nada más.";
const MSG_TITLE = "Cambia el titular por: «Trabaja sin dolor de espalda desde casa».";

function Iterar({ t }: SceneProps) {
  const m1 = typed(MSG_COLOR, t, 5600, 34);
  const sent1 = t > 8200;
  const m2 = typed(MSG_TITLE, t, 10600, 34);
  const sent2 = t > 13400;
  const color = t > 9200 ? PAUSA : GEN_COLOR;
  const headline = t > 14400 ? typed(HEADLINE, t, 14400, 30) || HEADLINE_GEN : HEADLINE_GEN;
  const hist = window_(t, 16500, 25600, 300);
  const input = !sent1 && m1 ? m1 : sent1 && !sent2 && m2 ? m2 : "";
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="lovable.dev/projects/pausa-fisio">
        <LovableShell
          input={
            input ? (
              <span>
                {input}
                <Caret t={t} color={VIOLET} />
              </span>
            ) : undefined
          }
          top={
            <span style={{ padding: "6px 11px", borderRadius: 8, border: "1px solid #e4e0da", fontSize: 12, fontWeight: 600, background: hist > 0 ? "#f3f1ee" : "#fff" }}>Historial</span>
          }
          chat={
            <>
              <ChatMsg who="ai" style={{ opacity: 0.55 }}>
                Listo. He creado la web de Pausa…
              </ChatMsg>
              {sent1 && (
                <ChatMsg who="user" style={rise(inn(t, 8200, 300))}>
                  {MSG_COLOR}
                </ChatMsg>
              )}
              {sent1 && (
                <ChatMsg who="ai" style={rise(inn(t, 8800, 300))}>
                  {typed("Hecho: botones, enlaces y detalles en terracota.", t, 9000, 60)}
                </ChatMsg>
              )}
              {sent2 && (
                <ChatMsg who="user" style={rise(inn(t, 13400, 300))}>
                  {MSG_TITLE}
                </ChatMsg>
              )}
              {sent2 && (
                <ChatMsg who="ai" style={rise(inn(t, 14000, 300))}>
                  {typed("Titular actualizado. El resto, sin cambios.", t, 14200, 60)}
                </ChatMsg>
              )}
            </>
          }
        >
          <PausaSite color={color} headline={headline} pending t={t} />
        </LovableShell>
      </AppWindow>
      {hist > 0 && (
        <div
          style={{
            position: "absolute",
            left: 690,
            top: 120,
            width: 300,
            padding: 14,
            borderRadius: 14,
            background: "#fff",
            boxShadow: "0 24px 60px rgba(0,0,0,.35)",
            display: "grid",
            gap: 8,
            fontSize: 13,
            zIndex: 20,
            ...rise(hist, 10),
          }}
        >
          <small style={{ color: "#6c6880", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", fontSize: 11 }}>Versiones</small>
          {[
            ["v3", "Titular nuevo", "ahora"],
            ["v2", "Color terracota", "hace 1 min"],
            ["v1", "Primera versión", "hace 4 min"],
          ].map(([v, n, w], i) => (
            <div key={v} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 10, border: "1px solid #ece9e4", background: i === 1 && t > 18500 ? "#f4f0ff" : "#fff" }}>
              <b style={{ width: 24 }}>{v}</b>
              <span style={{ flex: 1 }}>{n}</span>
              {i === 1 && t > 18500 ? (
                <span style={{ padding: "3px 8px", borderRadius: 999, background: VIOLET, color: "#fff", fontSize: 11, fontWeight: 700 }}>Restaurar</span>
              ) : (
                <small style={{ color: "#8a8597" }}>{w}</small>
              )}
            </div>
          ))}
        </div>
      )}
      <div className="axr-vs__rule" style={{ opacity: window_(t, 800, 5200) }}>
        <b>Cómo pedir</b>
        Un cambio por mensaje, y di qué no debe cambiar.
      </div>
      <Toast t={t} at={21600} until={25600} x={420} y={660} tone="ok">
        ✓ Cada versión se puede restaurar: no pierdes trabajo ni mensajes
      </Toast>
      <Cursor
        t={t}
        path={[
          [4600, [600, 650]],
          [5300, [230, 588]],
          [7900, [230, 588]],
          [8100, [380, 588]],
          [10300, [380, 588]],
          [10500, [230, 588]],
          [13100, [230, 588]],
          [13300, [380, 588]],
          [16000, [380, 588]],
          [16400, [915, 92]],
          [18300, [915, 92]],
          [18700, [950, 222]],
          [21000, [1000, 300]],
        ]}
        clicks={[5400, 8150, 10600, 13350, 16450, 19100]}
      />
    </div>
  );
}

// ── 09 · Editar textos a mano ─────────────────────────────
const SOBRE_A = "Equipo de fisioterapia y ergonomía; la formación de cada perfil, detallada.";
const SOBRE_B = "Valoración por videollamada y un plan de 10 minutos al día.";

function EditarTextos({ t }: SceneProps) {
  const selA = t > 2400 && t < 9000;
  const a = t > 6200 ? typed(SOBRE_A, t, 6400, 40) : undefined;
  const b = t > 9000 ? typed(SOBRE_B, t, 9200, 40) : undefined;
  const checks = ["¿Es verdad?", "¿Lo entiende tu cliente?", "¿Sobra?"];
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [2000, [640, 360, 1]],
          [3000, [800, 300, 1.45]],
          [11000, [800, 300, 1.45]],
          [12000, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url="lovable.dev/projects/pausa-fisio">
          <LovableShell
            edit={t > 900}
            chat={
              <>
                <ChatMsg who="ai" style={{ opacity: 0.55 }}>
                  Titular actualizado. El resto, sin cambios.
                </ChatMsg>
                {t > 900 && (
                  <ChatMsg who="ai" style={rise(inn(t, 1000, 300))}>
                    Modo de edición visual: selecciona un elemento de la vista previa para cambiarlo.
                  </ChatMsg>
                )}
              </>
            }
          >
            <PausaSite color={PAUSA} headline={HEADLINE} scroll={420} sobreA={a} sobreB={b} pending t={t} />
            {selA && (
              <div style={{ position: "absolute", left: 24, top: 86, width: 500, height: 26, border: "2px solid #a66cff", borderRadius: 4, boxShadow: t > 6000 ? "0 0 0 4px #a66cff33" : undefined }}>
                <span style={{ position: "absolute", left: -2, top: -19, padding: "2px 6px", background: "#a66cff", color: "#fff", fontSize: 10, borderRadius: "3px 3px 0 0" }}>Texto</span>
              </div>
            )}
            {t > 9000 && t < 11400 && (
              <div style={{ position: "absolute", left: 24, top: 116, width: 500, height: 26, border: "2px solid #a66cff", borderRadius: 4 }} />
            )}
          </LovableShell>
        </AppWindow>
        <Cursor
          t={t}
          path={[
            [300, [800, 400]],
            [800, [1000, 92]],
            [1800, [1000, 92]],
            [2400, [720, 268]],
            [8800, [720, 268]],
            [9100, [720, 296]],
            [11800, [900, 420]],
          ]}
          clicks={[900, 2500, 2800, 9100]}
        />
      </Camera>
      <Keys t={t} at={5600} label="⌘ A" x={640} y={600} />
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 150,
          width: 280,
          padding: 18,
          borderRadius: 16,
          background: "#fff",
          boxShadow: "0 24px 60px rgba(0,0,0,.35)",
          display: "grid",
          gap: 10,
          zIndex: 20,
          ...rise(inn(t, 11600, 500), 14),
        }}
      >
        <b style={{ fontSize: 16 }}>Antes de seguir, repasa</b>
        {checks.map((c, i) => (
          <span key={c} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 15, ...rise(inn(t, 12200 + i * 700, 400), 8) }}>
            <i style={{ fontStyle: "normal", width: 22, height: 22, borderRadius: 6, background: TEAL, color: "#fff", display: "grid", placeItems: "center", fontSize: 12 }}>✓</i>
            {c}
          </span>
        ))}
      </div>
      <div className="axr-vs__turn" style={pop(inn(t, 16000, 500))}>
        Tu turno <span>6 min</span>
      </div>
    </div>
  );
}

// ── 10 · Conectar Supabase ────────────────────────────────
function SupabaseConectar({ t }: SceneProps) {
  const step = t < 2000 ? 0 : t < 10500 ? 1 : t < 13600 ? 2 : t < 15800 ? 3 : 4;
  const ok = t > 20400;
  const pick = t > 6600;
  const modal = window_(t, 2000, 20400, 300);
  const modalBox: CSSProperties = {
    position: "absolute",
    left: "50%",
    top: "50%",
    width: 520,
    padding: 24,
    borderRadius: 16,
    background: "#fff",
    color: "#1d1b20",
    boxShadow: "0 30px 80px rgba(0,0,0,.4)",
    display: "grid",
    gap: 14,
    zIndex: 25,
    opacity: modal,
    transform: `translate(-50%, -50%) scale(${0.95 + modal * 0.05})`,
  };
  const opt = (on: boolean): CSSProperties => ({
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 12,
    border: `1.5px solid ${on ? SUPA : "#e4e0da"}`,
    background: on ? "#eefbf5" : "#fff",
    transition: "all .2s",
  });
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="lovable.dev/projects/pausa-fisio">
        <LovableShell
          supa={t > 1300 && t < 1700}
          supaOn={ok}
          chat={
            <ChatMsg who="ai" style={{ opacity: 0.55 }}>
              Texto actualizado en Sobre.
            </ChatMsg>
          }
        >
          <PausaSite color={PAUSA} headline={HEADLINE} scroll={570} sobreA={SOBRE_A} sobreB={SOBRE_B} t={t} />
        </LovableShell>
      </AppWindow>
      {modal > 0 && step === 1 && (
        <div style={modalBox}>
          <b style={{ fontSize: 19 }}>¿Dónde guardamos los datos?</b>
          <div style={opt(false)}>
            <Glyph tool="lovable" size={30} />
            <span style={{ display: "grid" }}>
              <b>Nube integrada</b>
              <small style={{ color: "#6c6880" }}>la opción que propone por defecto</small>
            </span>
          </div>
          <div style={opt(pick)}>
            <Glyph tool="supabase" size={30} />
            <span style={{ display: "grid" }}>
              <b>Conectar Supabase</b>
              <small style={{ color: "#6c6880" }}>tu propia cuenta, plan gratuito</small>
            </span>
            {pick && <i style={{ marginLeft: "auto", fontStyle: "normal", color: SUPA, fontWeight: 800 }}>✓</i>}
          </div>
        </div>
      )}
      {modal > 0 && step === 2 && (
        <div style={modalBox}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Glyph tool="supabase" size={30} />
            <b style={{ fontSize: 18 }}>Autorizar acceso</b>
          </div>
          <span style={{ color: "#4b4860", lineHeight: 1.5 }}>Lovable quiere acceder a tu organización de Supabase para crear y gestionar la base de datos de este proyecto.</span>
          <span style={{ justifySelf: "end", padding: "9px 16px", borderRadius: 8, background: SUPA, color: "#0b2a1e", fontWeight: 800, transform: `scale(${t > 12000 && t < 12300 ? 0.92 : 1})` }}>Autorizar</span>
        </div>
      )}
      {modal > 0 && step === 3 && (
        <div style={modalBox}>
          <b style={{ fontSize: 18 }}>Elige un proyecto</b>
          <div style={opt(false)}>
            <span style={{ color: "#8a8597" }}>Sin proyectos todavía</span>
          </div>
          <div style={opt(t > 14600)}>
            <b>＋ Nuevo proyecto</b>
          </div>
        </div>
      )}
      {modal > 0 && step === 4 && (
        <div style={modalBox}>
          <b style={{ fontSize: 18 }}>Nuevo proyecto de Supabase</b>
          {[
            ["Nombre", typed("pausa-web", t, 16000, 18)],
            ["Contraseña de la base de datos", "•".repeat(Math.floor(prog(t, 17000, 18200) * 18))],
            ["Región", t > 18600 ? "Europa (Fráncfort)" : ""],
          ].map(([k, v]) => (
            <label key={k} style={{ display: "grid", gap: 5, fontSize: 12, color: "#6c6880" }}>
              {k}
              <span style={{ minHeight: 36, padding: "8px 12px", borderRadius: 8, border: "1px solid #d8d5e6", fontSize: 14, color: "#1d1b20" }}>{v}</span>
            </label>
          ))}
          <div style={{ height: 6, borderRadius: 6, background: "#ecebf3", overflow: "hidden" }}>
            <i style={{ display: "block", height: "100%", width: `${prog(t, 17000, 18200) * 100}%`, background: SUPA }} />
          </div>
          <small style={{ color: "#0b7a6b", fontWeight: 700 }}>Contraseña fuerte · guárdala en tu gestor de contraseñas</small>
        </div>
      )}
      <Toast t={t} at={20500} until={24000} x={470} y={650} tone="ok">
        ✓ Supabase conectado · proyecto pausa-web
      </Toast>
      <Cursor
        t={t}
        path={[
          [300, [800, 400]],
          [1300, [1083, 92]],
          [2400, [1083, 92]],
          [6300, [640, 410]],
          [9800, [640, 410]],
          [11700, [820, 410]],
          [13800, [820, 410]],
          [14400, [640, 420]],
          [15800, [640, 420]],
          [16000, [640, 330]],
          [20000, [900, 500]],
        ]}
        clicks={[1400, 6600, 12100, 14500, 16000]}
      />
    </div>
  );
}

// ── 11 · Formulario → tabla ───────────────────────────────
const MSG_SUPA = "Conecta el formulario de Contacto a Supabase: tabla «solicitudes», RLS activado y sólo inserción pública…";

function FormularioTabla({ t }: SceneProps) {
  const msg = typed(MSG_SUPA, t, 500, 26);
  const sent = t > 5900;
  const inSupa = t > 17500;
  const sql = SQL_REFERENCIA.split("\n");
  const hl = t < 12500 ? [] : t < 14000 ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : t < 15500 ? [10] : [12, 13, 14, 15];
  return (
    <div className="axr-vs axr-vs--dark">
      {!inSupa ? (
        <AppWindow x={60} y={30} w={1160} h={600} url="lovable.dev/projects/pausa-fisio">
          <LovableShell
            supaOn
            input={
              !sent && msg ? (
                <span>
                  {msg}
                  <Caret t={t} color={VIOLET} />
                </span>
              ) : undefined
            }
            chat={
              sent ? (
                <>
                  <ChatMsg who="user" style={rise(inn(t, 5900, 300))}>
                    {MSG_SUPA}
                  </ChatMsg>
                  <ChatMsg who="ai" style={rise(inn(t, 6800, 300))}>
                    <span>{typed("Para guardar las solicitudes necesito estos cambios en la base de datos:", t, 7000, 60)}</span>
                    {t > 8200 && (
                      <div style={{ padding: 10, borderRadius: 10, background: "#1d1b20", ...rise(inn(t, 8200, 300), 6) }}>
                        <CodeLines lines={sql} t={t} at={8300} every={110} hl={hl} />
                      </div>
                    )}
                    {t > 10600 && (
                      <span style={{ display: "flex", gap: 8, ...rise(inn(t, 10600, 300), 6) }}>
                        <i style={{ fontStyle: "normal", padding: "6px 12px", borderRadius: 8, background: "#1d1b20", color: "#fff", fontWeight: 700, transform: `scale(${t > 16500 && t < 16800 ? 0.9 : 1})` }}>Aplicar cambios</i>
                        <i style={{ fontStyle: "normal", padding: "6px 12px", borderRadius: 8, border: "1px solid #e4e0da" }}>Rechazar</i>
                      </span>
                    )}
                  </ChatMsg>
                </>
              ) : (
                <ChatMsg who="ai" style={{ opacity: 0.55 }}>
                  Supabase conectado al proyecto.
                </ChatMsg>
              )
            }
          >
            <PausaSite color={PAUSA} headline={HEADLINE} scroll={570} sobreA={SOBRE_A} sobreB={SOBRE_B} t={t} />
          </LovableShell>
        </AppWindow>
      ) : (
        <AppWindow x={60} y={30} w={1160} h={600} url="supabase.com/dashboard/project/pausa-web" dark style={rise(inn(t, 17500, 400), 20)}>
          <SupaShell section="Editor de tablas">
            <div style={{ display: "flex", gap: 16, height: "100%" }}>
              <div style={{ width: 170, display: "grid", alignContent: "start", gap: 6, fontSize: 12 }}>
                <small style={{ color: "#8a8a8a" }}>schema public</small>
                <span style={{ padding: "6px 8px", borderRadius: 6, background: "#2a2a2a", color: "#fff", boxShadow: t > 18600 ? `inset 3px 0 0 ${SUPA}` : undefined }}>solicitudes</span>
              </div>
              <div style={{ flex: 1, display: "grid", alignContent: "start", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <b style={{ fontSize: 16 }}>solicitudes</b>
                  <span style={{ padding: "2px 8px", borderRadius: 999, background: "rgba(52,195,143,.16)", color: SUPA, fontSize: 11, fontWeight: 700 }}>RLS activado</span>
                  <small style={{ marginLeft: "auto", color: "#8a8a8a" }}>0 filas</small>
                </div>
                <SupaTable rows={[]} />
              </div>
            </div>
          </SupaShell>
        </AppWindow>
      )}
      {!inSupa && <Spot t={t} at={12500} until={16400} x={80} y={250} w={320} h={250} r={10} />}
      <Toast t={t} at={16800} until={17500} x={500} y={650} tone="ok">
        ✓ Cambios aplicados
      </Toast>
      <Cursor
        t={t}
        path={[
          [0, [700, 500]],
          [400, [230, 588]],
          [5500, [230, 588]],
          [5800, [380, 588]],
          [7000, [500, 400]],
          [16100, [500, 400]],
          [16500, [125, 518]],
          [17400, [125, 518]],
          [18400, [330, 175]],
          [21000, [700, 420]],
        ]}
        clicks={[500, 5850, 16550, 18500]}
      />
      <div className="axr-vs__turn" style={pop(inn(t, 22500, 500))}>
        Tu turno <span>6 min</span>
      </div>
    </div>
  );
}

// ── 12 · Publicar ─────────────────────────────────────────
function Publicar({ t }: SceneProps) {
  const pop_ = window_(t, 1600, 8200, 300);
  const bar = prog(t, 2600, 4000);
  const live = t > 4000;
  const phone = inn(t, 8400, 700);
  const mScroll = track(t, [
    [9000, 0],
    [10600, 300],
    [11400, 300],
    [12600, 860],
  ]);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="lovable.dev/projects/pausa-fisio" style={{ opacity: 1 - phone * 0.75 }}>
        <LovableShell publish={t > 1300 && t < 1600} supaOn chat={<ChatMsg who="ai" style={{ opacity: 0.55 }}>Formulario conectado a la tabla solicitudes.</ChatMsg>}>
          <PausaSite color={PAUSA} headline={HEADLINE} sobreA={SOBRE_A} sobreB={SOBRE_B} t={t} />
        </LovableShell>
      </AppWindow>
      {pop_ > 0 && (
        <div
          style={{
            position: "absolute",
            left: 830,
            top: 130,
            width: 370,
            padding: 20,
            borderRadius: 14,
            background: "#fff",
            boxShadow: "0 24px 60px rgba(0,0,0,.35)",
            display: "grid",
            gap: 12,
            zIndex: 20,
            ...rise(pop_, 10),
          }}
        >
          <b style={{ fontSize: 17 }}>Publicar</b>
          <span style={{ padding: 12, borderRadius: 10, background: "#f3f1ee", fontSize: 15 }}>
            pausa-fisio<span style={{ color: "#8a8597" }}>.lovable.app</span>
          </span>
          <div style={{ height: 6, borderRadius: 6, background: "#ecebf3", overflow: "hidden" }}>
            <i style={{ display: "block", height: "100%", width: `${bar * 100}%`, background: VIOLET }} />
          </div>
          <span style={{ justifySelf: "start", padding: "8px 14px", borderRadius: 8, background: live ? TEAL : "#1d1b20", color: "#fff", fontWeight: 700 }}>{live ? "✓ Publicada" : "Publicando…"}</span>
        </div>
      )}
      {phone > 0 && (
        <div className="axr-vs__phone" style={{ marginLeft: -150, ...rise(phone, 60) }}>
          <div className="axr-vs__phone-screen">
            <PausaSite color={PAUSA} headline={HEADLINE} sobreA={SOBRE_A} sobreB={SOBRE_B} mobile scroll={mScroll} t={t} />
          </div>
        </div>
      )}
      {t > 13000 && (
        <div className="axr-vs__side-card" style={{ right: 60, top: 240, ...rise(inn(t, 13000, 500), 14) }}>
          <small>Dirección de tu web</small>
          <div>
            pausa-fisio.lovable.app <i>Gratis ✓</i>
          </div>
          <div className="is-custom">
            pausafisio.com <i>Plan de pago</i>
          </div>
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [200, [800, 400]],
          [1300, [1166, 92]],
          [4600, [1166, 92]],
          [7000, [1000, 400]],
        ]}
        clicks={[1400]}
        hidden={t > 8200}
      />
      <div className="axr-vs__turn" style={pop(inn(t, 16500, 500))}>
        Tu turno <span>3 min</span>
      </div>
    </div>
  );
}

// ── 13 · Seguridad ────────────────────────────────────────
function Seguridad({ t }: SceneProps) {
  const rls = t > 5200;
  const policy = inn(t, 9800, 500);
  const keys = inn(t, 15000, 600);
  const form = inn(t, 19500, 600);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 18, fontSize: 30, ...rise(inn(t, 0)) }}>
        Lo que no se ve <em>pero importa</em>
      </h2>
      <AppWindow x={60} y={80} w={760} h={560} url="supabase.com/dashboard/project/pausa-web" dark style={rise(inn(t, 400, 600), 30)}>
        <SupaShell section="Políticas">
          <div style={{ display: "grid", gap: 14 }}>
            <div style={{ padding: 16, borderRadius: 10, border: "1px solid #2e2e2e", background: "#1c1c1c", display: "grid", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <b style={{ fontSize: 15 }}>solicitudes</b>
                <span style={{ marginLeft: "auto", fontSize: 12, color: "#a8a8a8" }}>Row Level Security</span>
                <span style={{ width: 38, height: 20, borderRadius: 999, background: rls ? SUPA : "#3a3a3a", position: "relative", transition: "background .3s" }}>
                  <i style={{ position: "absolute", top: 2, left: rls ? 20 : 2, width: 16, height: 16, borderRadius: "50%", background: "#fff", transition: "left .3s" }} />
                </span>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center", padding: 10, borderRadius: 8, background: "#232323", ...rise(policy, 8) }}>
                <span style={{ padding: "2px 8px", borderRadius: 6, background: "rgba(52,195,143,.16)", color: SUPA, fontSize: 11, fontWeight: 800 }}>INSERT</span>
                <span style={{ flex: 1, fontSize: 13 }}>Cualquiera puede enviar una solicitud</span>
                <small style={{ color: "#8a8a8a" }}>anon · si hay consentimiento</small>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center", padding: 10, borderRadius: 8, border: "1px dashed #4a2a2a", opacity: inn(t, 11600, 500) }}>
                <span style={{ padding: "2px 8px", borderRadius: 6, background: "rgba(229,72,77,.16)", color: "#ff8a8a", fontSize: 11, fontWeight: 800 }}>SELECT</span>
                <span style={{ flex: 1, fontSize: 13, color: "#a8a8a8", textDecoration: "line-through" }}>Leer solicitudes desde la web</span>
                <small style={{ color: "#ff8a8a" }}>✕ no existe</small>
              </div>
            </div>
            <small style={{ color: "#8a8a8a", opacity: inn(t, 12600, 500) }}>Sin política de lectura, nadie de fuera puede ver las solicitudes de otras personas.</small>
          </div>
        </SupaShell>
      </AppWindow>
      <Spot t={t} at={4200} until={9200} x={590} y={174} w={90} h={36} r={10} />
      <div
        style={{
          position: "absolute",
          left: 860,
          top: 100,
          width: 360,
          padding: 18,
          borderRadius: 16,
          background: "#fff",
          boxShadow: "0 24px 60px rgba(0,0,0,.35)",
          display: "grid",
          gap: 10,
          ...rise(keys, 16),
        }}
      >
        <b style={{ fontSize: 16 }}>Claves de API</b>
        <div style={{ display: "grid", gap: 4, padding: 10, borderRadius: 10, background: "#e7f6f3" }}>
          <b style={{ fontSize: 13 }}>anon · pública</b>
          <small style={{ color: "#0b7a6b" }}>✓ Puede ir en la web (con RLS)</small>
        </div>
        <div style={{ display: "grid", gap: 4, padding: 10, borderRadius: 10, background: "#fdecea" }}>
          <b style={{ fontSize: 13 }}>service_role · secreta</b>
          <span style={{ fontFamily: "ui-monospace, monospace", fontSize: 12, filter: "blur(3px)" }}>eyJhbGciOi•••••••••••••</span>
          <small style={{ color: "#b3261e" }}>✕ Nunca en la web ni en el chat</small>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 860,
          top: 420,
          width: 360,
          padding: 18,
          borderRadius: 16,
          background: "#fff",
          boxShadow: "0 24px 60px rgba(0,0,0,.35)",
          display: "grid",
          gap: 10,
          ...rise(form, 16),
        }}
      >
        <b style={{ fontSize: 16 }}>En el formulario</b>
        <span style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13 }}>
          <i style={{ width: 16, height: 16, borderRadius: 4, background: PAUSA, color: "#fff", fontStyle: "normal", display: "grid", placeItems: "center", fontSize: 11 }}>✓</i>
          He leído y acepto la política de privacidad
        </span>
        <small style={{ color: "#6c6880", lineHeight: 1.4 }}>Aviso de privacidad: quién trata los datos, para qué y cómo pedir que se borren.</small>
      </div>
    </div>
  );
}

// ── 14 · Errores habituales ───────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3000, title: "Todo en un mensaje", fix: "Un cambio por mensaje" },
    { at: 8000, title: "Datos inventados", fix: "Sólo datos reales" },
    { at: 12000, title: "Tabla sin seguridad", fix: "RLS: sólo insertar" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 errores que vemos <em>siempre</em>
      </h2>
      {cards.map((c, i) => {
        const p = inn(t, c.at, 600);
        const fixed = prog(t, c.at + 2600, c.at + 3400);
        const ok = fixed > 0.5;
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 90 + i * 380, ...pop(p) }}>
            <span className="axr-vs__err-n" style={{ color: TEAL }}>
              0{i + 1}
            </span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock">
              {i === 0 && (
                <div style={{ width: "100%", display: "grid", gap: 6, justifyItems: "end" }}>
                  {(ok ? [70] : [100, 96, 100, 88, 94, 60]).map((w, k) => (
                    <i key={k} style={{ display: "block", width: `${w}%`, height: 10, borderRadius: 5, background: ok ? TEAL : "#c9c4d8" }} />
                  ))}
                </div>
              )}
              {i === 1 && <p style={{ color: ok ? "#161326" : "#b3261e" }}>{ok ? "[dato real o nada]" : "«+500 pacientes felices»"}</p>}
              {i === 2 && (
                <svg width="90" height="90" viewBox="0 0 90 90" aria-hidden>
                  <rect x="18" y="40" width="54" height="40" rx="8" fill={ok ? TEAL : "#e4462f"} />
                  <path d={ok ? "M30 40V28a15 15 0 0 1 30 0v12" : "M30 40V28a15 15 0 0 1 28-7"} fill="none" stroke={ok ? TEAL : "#e4462f"} strokeWidth="7" strokeLinecap="round" />
                </svg>
              )}
            </div>
            <span className={`axr-vs__err-tag${ok ? " is-ok" : ""}`}>{ok ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
      <div className="axr-vs__turn" style={pop(inn(t, 16000, 500))}>
        Tu turno <span>5 min</span>
      </div>
    </div>
  );
}

// ── 15 · La prueba final ──────────────────────────────────
function Prueba({ t }: SceneProps) {
  const nombre = t > 5400 ? typed("Alex", t, 5600, 12) : undefined;
  const email = t > 6400 ? typed("alex@email.com", t, 6600, 18) : undefined;
  const motivo = t > 7600 ? typed("Dolor de cuello al final del día", t, 7800, 26) : undefined;
  const consent = t > 9500;
  const sent: "no" | "sending" | "ok" = t > 11200 ? "ok" : t > 10100 ? "sending" : "no";
  const split = inn(t, 13300, 800);
  const row = t > 14800;
  const del = prog(t, 21200, 22200);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60 - split * 20} y={30} w={1160 - split * 560} h={600} url="pausa-fisio.lovable.app">
        <PausaSite color={PAUSA} headline={HEADLINE} sobreA={SOBRE_A} sobreB={SOBRE_B} scroll={570} form={{ nombre, email, motivo, consent, sent }} t={t} />
      </AppWindow>
      {split > 0 && (
        <div style={{ position: "absolute", right: 40, top: 30, width: 620, height: 600, opacity: split, transform: `translateX(${(1 - split) * 60}px)` }}>
          <AppWindow x={0} y={0} w={620} h={600} url="supabase.com/dashboard/project/pausa-web" dark>
            <div style={{ position: "absolute", inset: 0, background: "#171717", color: "#ededed", padding: 18, display: "grid", alignContent: "start", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Glyph tool="supabase" size={22} />
                <b style={{ fontSize: 15 }}>solicitudes</b>
                <small style={{ marginLeft: "auto", color: "#8a8a8a" }}>{row && del < 1 ? "1 fila" : "0 filas"}</small>
              </div>
              <div style={{ overflow: "hidden" }}>
                <div style={{ width: 760, transform: "scale(.76)", transformOrigin: "0 0" }}>
                  <SupaTable rows={row && del < 1 ? [["1", "hace 2 s", "Alex", "alex@email.com", "Dolor de cuello al final del día", "Mañanas", "true"]] : []} hl={row && t < 19000} fade={del} />
                </div>
              </div>
              {t > 19400 && (
                <div style={{ display: "flex", gap: 10, alignItems: "center", ...rise(inn(t, 19400, 400), 8) }}>
                  <span style={{ padding: "7px 12px", borderRadius: 8, border: "1px solid #4a2a2a", color: "#ff8a8a", fontSize: 12, fontWeight: 700, transform: `scale(${t > 21000 && t < 21300 ? 0.92 : 1})` }}>Eliminar fila de prueba</span>
                  {del >= 1 && <small style={{ color: SUPA }}>✓ Lista para solicitudes reales</small>}
                </div>
              )}
            </div>
          </AppWindow>
        </div>
      )}
      <Toast t={t} at={11400} until={13200} x={420} y={660} tone="ok">
        ✓ Solicitud recibida en la web
      </Toast>
      <Cursor
        t={t}
        path={[
          [0, [900, 500]],
          [5200, [520, 312]],
          [6200, [520, 312]],
          [6400, [790, 312]],
          [7400, [790, 312]],
          [7600, [600, 372]],
          [9200, [600, 372]],
          [9500, [500, 488]],
          [9900, [500, 488]],
          [10100, [640, 530]],
          [12600, [700, 600]],
          [20400, [760, 640]],
          [20900, [760, 218]],
          [22800, [900, 320]],
        ]}
        clicks={[5300, 6500, 7700, 9550, 10150, 21050]}
        hidden={t > 12600 && t < 20400}
      />
    </div>
  );
}

// ── 16 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { k: "Resultado", v: "Web de cuatro secciones publicada, con formulario y base de datos", n: "01" },
    { k: "Plantilla", v: "Brief, estructura y los prompts de Lovable y Supabase", n: "02" },
    { k: "Checklist", v: "Secciones, formulario, RLS, claves, privacidad y móvil", n: "03" },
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
            <span style={{ fontWeight: 800, color: "#9fe7da" }}>{it.n}</span>
            <b>{it.k}</b>
            <small>{it.v}</small>
            <i style={{ opacity: inn(t, 5600 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>Tu departamento de marketing con IA en 45 minutos →</b>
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
  brief: Brief,
  "lovable-prompt": LovablePrompt,
  "lovable-generado": LovableGenerado,
  iterar: Iterar,
  "editar-textos": EditarTextos,
  "supabase-conectar": SupabaseConectar,
  "formulario-tabla": FormularioTabla,
  publicar: Publicar,
  seguridad: Seguridad,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};
