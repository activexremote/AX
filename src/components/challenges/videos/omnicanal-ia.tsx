"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Cursor, ease, inn, pop, prog, rise, typed } from "@/components/challenges/player/anim";
import { AppWindow, type SceneProps } from "@/components/challenges/videos/kit";
import { COSTE, EJECUCIONES, MODEL, VERIFY_TOKEN, WEBHOOK_WA } from "@/lib/challenges/videos/omnicanal-ia";

// ══════════════════════════════════════════════════════════
//  Challenge 60 · Agente de soporte omnicanal con IA
//  Línea AI Automation · 25 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/omnicanal-ia.ts: los instantes de aquí van atados a
//  esos subtítulos.
//
//  Caso inventado: «Ciclos Brisa», tienda online y taller de bicis eléctricas
//  en Zaragoza. Nerea Lasheras (34600000201), Iván Royo, Marta Gil, el pedido
//  CB-20417 y el caso 1042 son ficticios, los mismos que en los descargables
//  (scripts/challenges/omnicanal-ia/build.py). Las pantallas de WhatsApp,
//  Gmail, n8n y Supabase son recreaciones con trazo propio.
// ══════════════════════════════════════════════════════════

const WA = "#25d366";
const WA_HEAD = "#008069";
const WA_BG = "#efeae2";
const WA_ME = "#d9fdd3";
const GM = "#ea4335";
const WEB = "#5b4bf5";
const N8N = "#ea4b71";
const SUPA = "#3ecf8e";
const SUPA_BG = "#1c1c1c";
const OAI = "#10a37f";
const XL = "#107c41";
const CODE_BG = "#14121f";
const AMBER = "#ffb547";

const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#ebe9f4";
const OK = "#0f9d8a";
const BAD = "#e4462f";

const CH: Record<Canal, { c: string; label: string }> = {
  whatsapp: { c: WA_HEAD, label: "WhatsApp" },
  email: { c: GM, label: "Email" },
  web: { c: WEB, label: "Chat web" },
};
type Canal = "whatsapp" | "email" | "web";

const panel: CSSProperties = {
  position: "absolute",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(41,29,112,.18)",
  color: INK,
};

/** Recuadro brillante para decir «ahora mira este panel». */
const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

const NEREA_WA = "¡Hola, Nerea! Tu Brisa Urban E2 (CB-20417) sale el sábado 5 de diciembre con Envíos Cierzo. Suele llegar en 48–72 h laborables; te mandamos el enlace de seguimiento en cuanto salga.";
const NEREA_EMAIL = "Sobre tu Brisa Urban E2 (CB-20417), que como te contamos esta mañana por WhatsApp sale el sábado: el cambio de titular de la factura lo revisa nuestro equipo de administración. Lo tienes como caso 1042 y la nueva factura te llegará en este mismo hilo en un día laborable.";
const CODIGO_FIJO = "Si ese dato está en nuestra base, te llegará en unos segundos un código de 6 cifras al canal que tenemos registrado. Escríbelo aquí para continuar.";

// ══════════════════════════════════════════════════════════
//  Piezas: móvil, Gmail, widget web
// ══════════════════════════════════════════════════════════

type Msg = { at: number; me?: boolean; text: ReactNode; time?: string; typingFrom?: number; tone?: "warn" };

function Phone({ x, y, w = 320, h = 560, msgs, t, style }: { x: number; y: number; w?: number; h?: number; msgs: Msg[]; t: number; style?: CSSProperties }) {
  const typing = msgs.some((m) => !m.me && m.typingFrom !== undefined && t >= m.typingFrom && t < m.at);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 34, background: "#111", padding: 9, boxShadow: "0 30px 70px rgba(0,0,0,.35)", ...style }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 26, overflow: "hidden", background: WA_BG, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "22px 12px 9px", background: WA_HEAD, color: "#fff" }}>
          <span style={{ width: 30, height: 30, borderRadius: "50%", background: "#2f6f5e", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 12 }}>CB</span>
          <span style={{ lineHeight: 1.15 }}>
            <b style={{ fontSize: 14 }}>Ciclos Brisa</b>
            <br />
            <small style={{ fontSize: 11, opacity: 0.85 }}>{typing ? "escribiendo…" : "Cuenta de empresa"}</small>
          </span>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 6, padding: "8px 9px 6px", overflow: "hidden" }}>
          {msgs.map((m, i) => {
            const p = inn(t, m.at, 350);
            if (p <= 0) return null;
            return (
              <div key={i} style={{ alignSelf: m.me ? "flex-end" : "flex-start", maxWidth: "86%", padding: "6px 9px 4px", borderRadius: 9, background: m.me ? WA_ME : "#fff", color: "#111b21", fontSize: 12.5, lineHeight: 1.36, boxShadow: "0 1px 1px rgba(0,0,0,.12)", ...rise(p, 10) }}>
                {m.text}
                <span style={{ display: "block", textAlign: "right", fontSize: 9.5, color: "#667781", marginTop: 2 }}>
                  {m.time ?? "10:02"} {m.me ? <span style={{ color: "#53bdeb" }}>✓✓</span> : null}
                </span>
              </div>
            );
          })}
          {typing && (
            <div style={{ alignSelf: "flex-start", padding: "7px 11px", borderRadius: 9, background: "#fff", display: "flex", gap: 4 }}>
              {[0, 1, 2].map((d) => (
                <i key={d} style={{ width: 6, height: 6, borderRadius: "50%", background: "#8696a0", opacity: 0.4 + 0.6 * Math.abs(Math.sin((t + d * 180) / 260)) }} />
              ))}
            </div>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 7, padding: "6px 9px 12px" }}>
          <span style={{ flex: 1, height: 32, borderRadius: 16, background: "#fff", color: "#8696a0", fontSize: 12, display: "flex", alignItems: "center", padding: "0 12px" }}>Mensaje</span>
          <span style={{ width: 32, height: 32, borderRadius: "50%", background: WA_HEAD, color: "#fff", display: "grid", placeItems: "center", fontSize: 13 }}>➤</span>
        </div>
      </div>
    </div>
  );
}

/** Un correo en la vista de Gmail: cabecera, cuerpo y respuesta en el hilo. */
function MailThread({ x, y, w, h, t, items, subject }: { x: number; y: number; w: number; h: number; t: number; subject: string; items: { at: number; from: string; who: string; time: string; body: ReactNode; me?: boolean }[] }) {
  return (
    <div style={{ ...panel, left: x, top: y, width: w, height: h, overflow: "hidden", borderRadius: 14, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 14px", borderBottom: `1px solid ${LINE}`, background: "#f6f8fc" }}>
        <Glyph k="gmail" size={22} />
        <b style={{ fontSize: 13 }}>Gmail · ayuda@ciclosbrisa.example</b>
      </div>
      <div style={{ padding: "12px 16px 0", fontSize: 17, fontWeight: 700 }}>
        {subject} <Tag tone="mute">Recibidos</Tag>
      </div>
      <div style={{ flex: 1, padding: "8px 16px", display: "grid", alignContent: "start", gap: 8, overflow: "hidden" }}>
        {items.map((it, i) => {
          const p = inn(t, it.at, 400);
          if (p <= 0) return null;
          return (
            <div key={i} style={{ borderRadius: 10, border: `1px solid ${it.me ? "#d2e3fc" : LINE}`, background: it.me ? "#f3f7ff" : "#fff", padding: "8px 12px", ...rise(p, 10) }}>
              <div style={{ display: "flex", gap: 8, alignItems: "baseline", fontSize: 12.5 }}>
                <b>{it.who}</b>
                <span style={{ color: MUTED }}>&lt;{it.from}&gt;</span>
                <span style={{ marginLeft: "auto", color: MUTED }}>{it.time}</span>
              </div>
              <div style={{ marginTop: 5, fontSize: 12.5, lineHeight: 1.45, color: "#202124", whiteSpace: "pre-wrap" }}>{it.body}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

type WMsg = { at: number; me?: boolean; text: ReactNode; tone?: "lock" | "ok" };

/** El widget de chat de la web (estilo @n8n/chat). */
function ChatWidget({ x, y, w = 340, h = 500, t, msgs, typingAt, style }: { x: number; y: number; w?: number; h?: number; t: number; msgs: WMsg[]; typingAt?: [number, number][]; style?: CSSProperties }) {
  const typing = typingAt?.some(([a, b]) => t >= a && t < b);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 16, overflow: "hidden", background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.25)", display: "flex", flexDirection: "column", color: INK, ...style }}>
      <div style={{ padding: "12px 14px", background: OK, color: "#fff" }}>
        <b style={{ fontSize: 15 }}>Ciclos Brisa</b>
        <div style={{ fontSize: 11.5, opacity: 0.9 }}>Asistente automático · una sola memoria</div>
      </div>
      <div style={{ flex: 1, padding: "10px 12px", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 7, background: "#f7f6fb", overflow: "hidden" }}>
        {msgs.map((m, i) => {
          const p = inn(t, m.at, 350);
          if (p <= 0) return null;
          return (
            <div key={i} style={{ alignSelf: m.me ? "flex-end" : "flex-start", maxWidth: "88%", padding: "7px 10px", borderRadius: 12, background: m.me ? WEB : m.tone === "lock" ? "#fff4dc" : m.tone === "ok" ? "#e7f6f3" : "#fff", color: m.me ? "#fff" : INK, fontSize: 12.5, lineHeight: 1.4, boxShadow: "0 1px 2px rgba(0,0,0,.08)", ...rise(p, 8) }}>
              {m.text}
            </div>
          );
        })}
        {typing && (
          <div style={{ alignSelf: "flex-start", padding: "8px 12px", borderRadius: 12, background: "#fff", display: "flex", gap: 4 }}>
            {[0, 1, 2].map((d) => (
              <i key={d} style={{ width: 6, height: 6, borderRadius: "50%", background: "#9a96ad", opacity: 0.4 + 0.6 * Math.abs(Math.sin((t + d * 180) / 260)) }} />
            ))}
          </div>
        )}
      </div>
      <div style={{ padding: "8px 10px", borderTop: `1px solid ${LINE}`, fontSize: 12, color: MUTED }}>Escribe tu pregunta…</div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  n8n y Supabase
// ══════════════════════════════════════════════════════════

type NKind = "webhook" | "if" | "respond" | "crypto" | "code" | "pg" | "switch" | "http" | "openai" | "sub" | "trigger" | "gmail" | "chat" | "form" | "cron";
const NK: Record<NKind, { c: string; i: string }> = {
  webhook: { c: "#7c4dff", i: "⚡" },
  if: { c: "#2e7d32", i: "⑂" },
  respond: { c: "#5d4037", i: "↩" },
  crypto: { c: "#00897b", i: "#" },
  code: { c: "#ef6c00", i: "{ }" },
  pg: { c: "#336791", i: "⛁" },
  switch: { c: "#558b2f", i: "⇶" },
  http: { c: "#1565c0", i: "⇄" },
  openai: { c: OAI, i: "✦" },
  sub: { c: N8N, i: "↳" },
  trigger: { c: N8N, i: "▶" },
  gmail: { c: GM, i: "✉" },
  chat: { c: WEB, i: "💬︎" },
  form: { c: "#6a1b9a", i: "▤" },
  cron: { c: "#795548", i: "◷" },
};

function NNode({ x, y, label, kind, w = 110, on, dim, warn, ok, p = 1 }: { x: number; y: number; label: string; kind: NKind; w?: number; on?: boolean; dim?: boolean; warn?: boolean; ok?: boolean; p?: number }) {
  const k = NK[kind];
  const round = kind === "webhook" || kind === "trigger" || kind === "gmail" || kind === "chat" || kind === "form" || kind === "cron";
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, display: "grid", justifyItems: "center", gap: 5, opacity: (dim ? 0.35 : 1) * p, transform: `scale(${0.85 + 0.15 * p})` }}>
      <div style={{ position: "relative", width: 54, height: 54, borderRadius: round ? "26px 10px 10px 26px" : 10, background: "#fff", border: `2px solid ${on ? AMBER : ok ? "#2e7d32" : "#c9c7d6"}`, boxShadow: on ? "0 0 0 4px rgba(255,181,71,.35)" : "0 2px 6px rgba(0,0,0,.08)", display: "grid", placeItems: "center", color: k.c, fontSize: kind === "code" ? 14 : 21, fontWeight: 800 }}>
        {k.i}
        {warn && <span style={{ position: "absolute", right: -9, top: -9, width: 20, height: 20, borderRadius: "50%", background: BAD, color: "#fff", fontSize: 12, display: "grid", placeItems: "center" }}>!</span>}
        {ok && <span style={{ position: "absolute", right: -9, top: -9, width: 20, height: 20, borderRadius: "50%", background: "#2e7d32", color: "#fff", fontSize: 12, display: "grid", placeItems: "center" }}>✓</span>}
      </div>
      <span style={{ fontSize: 11, fontWeight: 600, color: "#2b2a35", textAlign: "center", lineHeight: 1.2 }}>{label}</span>
    </div>
  );
}

function Edges({ lines, t, at = 0, color = "#b5b3c6" }: { lines: [number, number, number, number][]; t: number; at?: number; color?: string }) {
  return (
    <svg style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }} width="100%" height="100%">
      {lines.map(([x1, y1, x2, y2], i) => {
        const p = inn(t, at + i * 60, 400);
        const mx = (x1 + x2) / 2;
        return <path key={i} d={`M${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`} fill="none" stroke={color} strokeWidth={2} opacity={p} />;
      })}
    </svg>
  );
}

function N8nShell({ children, active, name }: { children: ReactNode; active?: boolean; name: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f5f5f9", backgroundImage: "radial-gradient(#d6d4e2 1px, transparent 1px)", backgroundSize: "18px 18px", color: "#2b2a35", fontSize: 13 }}>
      <div style={{ position: "relative", zIndex: 3, display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: "#fff", borderBottom: "1px solid #e3e1ec" }}>
        <Glyph k="n8n" size={22} />
        <b>{name}</b>
        <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 12 }}>
          {active ? "Active" : "Inactive"}
          <i style={{ width: 32, height: 17, borderRadius: 9, background: active ? N8N : "#c9c7d6", position: "relative", display: "inline-block" }}>
            <i style={{ position: "absolute", top: 2, left: active ? 17 : 2, width: 13, height: 13, borderRadius: "50%", background: "#fff" }} />
          </i>
        </span>
        <span style={{ padding: "4px 11px", borderRadius: 6, background: N8N, color: "#fff", fontWeight: 700, fontSize: 12 }}>Save</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 40, bottom: 0, overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function SupaShell({ children, tab }: { children: ReactNode; tab: string }) {
  const items = ["Table Editor", "SQL Editor", "Database", "Authentication", "Logs"];
  return (
    <div style={{ position: "absolute", inset: 0, background: SUPA_BG, color: "#ededed", fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", borderBottom: "1px solid #2e2e2e" }}>
        <Glyph k="supabase" size={20} />
        <b>ciclos-brisa</b>
        <span style={{ color: "#8f8f8f" }}>/ main · eu-central-1</span>
        <span style={{ marginLeft: "auto", padding: "3px 11px", borderRadius: 6, background: "#2e2e2e", fontWeight: 700, fontSize: 12 }}>Connect</span>
      </div>
      <div style={{ position: "absolute", left: 0, top: 40, bottom: 0, width: 150, borderRight: "1px solid #2e2e2e", padding: "10px 8px", display: "grid", alignContent: "start", gap: 2 }}>
        {items.map((x) => (
          <span key={x} style={{ padding: "6px 9px", borderRadius: 6, background: x === tab ? "#2e2e2e" : undefined, color: x === tab ? "#fff" : "#a0a0a0", fontWeight: x === tab ? 700 : 500, fontSize: 12.5 }}>
            {x}
          </span>
        ))}
      </div>
      <div style={{ position: "absolute", left: 150, right: 0, top: 40, bottom: 0, overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function Code({ lines, t, at = 0, every = 110, size = 12.5, hl, style }: { lines: string[]; t: number; at?: number; every?: number; size?: number; hl?: number[]; style?: CSSProperties }) {
  return (
    <pre style={{ margin: 0, padding: "11px 13px", borderRadius: 12, background: CODE_BG, color: "#e6e3f5", fontSize: size, lineHeight: 1.5, fontFamily: "ui-monospace, Menlo, monospace", whiteSpace: "pre-wrap", wordBreak: "break-word", overflow: "hidden", ...style }}>
      {lines.map((l, i) => {
        const p = inn(t, at + i * every, 260);
        if (p <= 0) return null;
        return (
          <div key={i} style={{ opacity: p, background: hl?.includes(i) ? "rgba(255,181,71,.2)" : undefined, borderRadius: 4 }}>
            {l || " "}
          </div>
        );
      })}
    </pre>
  );
}

function Sheet({ title, tabs, active, children }: { title: string; tabs: string[]; active: string; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#222", fontSize: 13, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={20} />
        <b>{title}</b>
      </div>
      <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>{children}</div>
      <div style={{ display: "flex", gap: 2, padding: "4px 8px", background: "#f3f2f1", borderTop: "1px solid #ddd" }}>
        {tabs.map((x) => (
          <span key={x} style={{ padding: "4px 11px", fontSize: 12, fontWeight: x === active ? 700 : 500, color: x === active ? XL : "#555", background: x === active ? "#fff" : undefined, borderBottom: x === active ? `2px solid ${XL}` : undefined }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

function Card({ x, y, w, h, k, title, children, p = 1, on, style }: { x: number; y: number; w: number; h?: number; k?: GlyphKind; title: ReactNode; children: ReactNode; p?: number; on?: boolean; style?: CSSProperties }) {
  return (
    <div style={{ ...panel, left: x, top: y, width: w, height: h, padding: "13px 15px", ...rise(p, 18), ...ring(Boolean(on)), ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        {k && <Glyph k={k} size={22} />}
        <b style={{ fontSize: 12.5, letterSpacing: ".06em", textTransform: "uppercase", color: "#5b4bf5" }}>{title}</b>
      </div>
      {children}
    </div>
  );
}

function ChannelPill({ canal, size = 12 }: { canal: Canal; size?: number }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "2px 9px", borderRadius: 999, background: CH[canal].c, color: "#fff", fontSize: size, fontWeight: 800, whiteSpace: "nowrap" }}>
      {CH[canal].label}
    </span>
  );
}

function Level({ n }: { n: "ninguna" | "media" | "fuerte" }) {
  return <Tag tone={n === "fuerte" ? "ok" : n === "media" ? "info" : "warn"}>nivel {n}</Tag>;
}

// ══════════════════════════════════════════════════════════
//  01 · Intro
// ══════════════════════════════════════════════════════════

function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Un agente para WhatsApp, email y web con una sola memoria" />;
}

// ── 02 · El problema: un bot por canal ────────────────────
function Problema({ t }: SceneProps) {
  const cols: { canal: Canal; at: number; q: string }[] = [
    { canal: "whatsapp", at: 5500, q: "¿Cuándo llega mi bici?" },
    { canal: "email", at: 8300, q: "Factura a nombre de mi empresa" },
    { canal: "web", at: 10500, q: "¿Ya está la factura?" },
  ];
  const ask = t >= 12000;
  const clash = t >= 17000;
  const nx = t < 5500 ? 120 : t < 8300 ? 250 : t < 10500 ? 640 : 1030;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 36, fontSize: 36 }}>
        Tres canales, tres bots, <em>tres memorias</em>
      </h2>
      {cols.map((c, i) => {
        const x = 90 + i * 390;
        const here = t >= c.at;
        return (
          <div key={c.canal} style={{ ...panel, left: x, top: 150, width: 320, height: 420, padding: 18, opacity: here || t < 5500 ? 1 : 0.55, ...rise(inn(t, 300 + i * 250, 500), 20) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Glyph k={c.canal === "whatsapp" ? "whatsapp" : c.canal === "email" ? "gmail" : "web"} size={34} />
              <b style={{ fontSize: 18 }}>Bot de {CH[c.canal].label}</b>
            </div>
            <div style={{ marginTop: 14, padding: "10px 12px", borderRadius: 12, background: "#f6f5fb", fontSize: 14, minHeight: 44, opacity: here ? 1 : 0.2 }}>
              <b>Nerea:</b> {c.q}
            </div>
            <div style={{ marginTop: 10, padding: "10px 12px", borderRadius: 12, background: ask ? "#fdecea" : "#f6f5fb", fontSize: 14, color: ask ? BAD : MUTED, fontWeight: ask ? 700 : 500, ...pop(inn(t, 12000 + i * 500, 400)) }}>
              {ask ? "¿Me dices tu número de pedido?" : ""}
            </div>
            <svg width={120} height={110} viewBox="0 0 120 110" style={{ position: "absolute", left: 100, bottom: 70 }} aria-hidden>
              <ellipse cx={60} cy={20} rx={46} ry={13} fill="#ecebff" stroke="#8d7dff" strokeWidth={2} />
              <path d="M14 20v60c0 7 21 13 46 13s46-6 46-13V20" fill="#f6f5fb" stroke="#8d7dff" strokeWidth={2} />
              <text x={60} y={66} textAnchor="middle" fontSize={13} fontWeight={700} fill="#4a3bd6">
                memoria {i + 1}
              </text>
            </svg>
            {clash && i !== 1 && (
              <div style={{ position: "absolute", left: 18, right: 18, bottom: 16, padding: "8px 10px", borderRadius: 10, background: i === 0 ? "#fdecea" : "#e7f6f3", color: i === 0 ? BAD : "#0b7a6b", fontSize: 13, fontWeight: 700, ...pop(inn(t, 17000 + i * 600, 400)) }}>
                {i === 0 ? "✕ «Te cambio la factura ahora mismo»" : "✓ «Eso lo revisa una persona»"}
              </div>
            )}
          </div>
        );
      })}
      {t >= 5000 && t < 12000 && (
        <div style={{ position: "absolute", left: nx, top: 100, transition: "none", display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 999, background: AMBER, color: INK, fontWeight: 800, fontSize: 14, transform: `translateX(${(1 - inn(t, nx === 250 ? 5500 : nx === 640 ? 8300 : 10500, 600)) * -60}px)` }}>
          <span style={{ width: 22, height: 22, borderRadius: "50%", background: "#fff", display: "grid", placeItems: "center", fontSize: 11 }}>NL</span>
          Nerea
        </div>
      )}
      <div style={{ position: "absolute", left: 90, right: 90, top: 600, display: "flex", justifyContent: "center", gap: 16 }}>
        <div style={{ padding: "10px 18px", borderRadius: 12, background: "rgba(255,255,255,.1)", color: "#fff", fontSize: 17, ...rise(inn(t, 12500, 500), 10) }}>
          <b style={{ color: AMBER }}>3 veces</b> el mismo número de pedido
        </div>
        <div style={{ padding: "10px 18px", borderRadius: 12, background: "rgba(255,255,255,.1)", color: "#fff", fontSize: 17, ...rise(inn(t, 17500, 500), 10) }}>
          <b style={{ color: "#ff8a7a" }}>Reglas distintas</b> en cada canal
        </div>
      </div>
    </div>
  );
}

// ── 03 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const wa: Msg[] = [
    { at: 900, me: true, text: "¿Cuándo llega mi bici? Pedido CB-20417", time: "10:02" },
    { at: 4200, typingFrom: 1800, text: NEREA_WA, time: "10:02" },
  ];
  const web: WMsg[] = [
    { at: 19300, me: true, text: "Hola, soy Nerea. ¿Ya habéis cambiado la factura?" },
    { at: 20600, text: "Para enseñarte datos de tus pedidos necesito verificarte. ¿Con qué teléfono o email compraste?", tone: "lock" },
    { at: 21800, me: true, text: "600 000 201" },
    { at: 22700, text: "Te he enviado un código al canal que tenemos registrado. Escríbelo aquí." },
    { at: 23800, me: true, text: "481 263" },
    { at: 24600, text: "Verificada, Nerea. Tu factura la lleva el equipo (caso 1042): la respuesta te llegará por email, en el mismo hilo.", tone: "ok" },
  ];
  const stamps: { at: number; canal: Canal; time: string; x: number }[] = [
    { at: 600, canal: "whatsapp", time: "10:02", x: 170 },
    { at: 6000, canal: "email", time: "12:40", x: 610 },
    { at: 19000, canal: "web", time: "21:15", x: 1060 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <Phone x={30} y={60} w={300} h={500} msgs={wa} t={t} style={{ ...rise(inn(t, 0, 500), 20), ...ring(t < 6000) }} />
      <MailThread
        x={360}
        y={60}
        w={520}
        h={500}
        t={t}
        subject="Factura del pedido CB-20417"
        items={[
          { at: 6300, who: "Nerea Lasheras", from: "nerea.lasheras@correo.example", time: "12:40", body: "¿Me podéis hacer la factura a nombre de mi empresa, Taller Lasheras SL?" },
          { at: 8200, me: true, who: "Brisa (Ciclos Brisa)", from: "ayuda@ciclosbrisa.example", time: "12:41", body: <>Hola, Nerea:{"\n\n"}{NEREA_EMAIL}</> },
        ]}
      />
      {t >= 6000 && (
        <div style={{ position: "absolute", left: 380, top: 18, display: "flex", gap: 8, ...rise(inn(t, 9500, 400), 6) }}>
          <Tag tone="info">dmarc=pass · nivel media</Tag>
          <Tag tone="ok">mismo hilo · In-Reply-To</Tag>
        </div>
      )}
      <ChatWidget x={910} y={60} w={340} h={500} t={t} msgs={web} typingAt={[[19400, 20600], [24000, 24600]]} style={{ opacity: t < 18500 ? 0.35 : 1, ...ring(t >= 19000) }} />
      {/* Línea de tiempo del cliente en Supabase */}
      <div style={{ ...panel, left: 30, top: 584, width: 1220, height: 110, padding: "12px 20px", ...rise(inn(t, 2500, 500), 14) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
          <Glyph k="supabase" size={22} />
          <b>Cliente 201 · Nerea Lasheras</b>
          <span style={{ color: MUTED }}>una sola línea de tiempo</span>
          {t >= 12500 && (
            <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8, padding: "4px 10px", borderRadius: 10, background: "#fff4dc", color: "#8a5a00", fontWeight: 800, ...pop(inn(t, 12500, 400)) }}>
              Cola única · caso 1042 · factura · plazo 1 día
            </span>
          )}
        </div>
        <svg width={1180} height={50} style={{ position: "absolute", left: 20, top: 52 }} aria-hidden>
          <line x1={40} y1={22} x2={1140} y2={22} stroke={LINE} strokeWidth={4} />
          <line x1={40} y1={22} x2={40 + 1100 * prog(t, 600, 24600)} y2={22} stroke="#8d7dff" strokeWidth={4} />
        </svg>
        {stamps.map((s) => (
          <div key={s.canal} style={{ position: "absolute", left: s.x, top: 62, display: "flex", alignItems: "center", gap: 8, ...pop(inn(t, s.at, 400)) }}>
            <ChannelPill canal={s.canal} />
            <b style={{ fontSize: 13 }}>{s.time}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 04 · Arquitectura ─────────────────────────────────────
function Arquitectura({ t }: SceneProps) {
  const hot = (a: number, b: number) => t >= a && t < b;
  const adapters: { canal: Canal; y: number; sub: string }[] = [
    { canal: "whatsapp", y: 130, sub: "webhook firmado" },
    { canal: "email", y: 270, sub: "Gmail Trigger" },
    { canal: "web", y: 410, sub: "Chat Trigger" },
  ];
  const box = (x: number, y: number, w: number, h: number, k: GlyphKind, title: string, sub: string, at: number, on: boolean) => (
    <div style={{ ...panel, left: x, top: y, width: w, height: h, padding: "12px 14px", display: "flex", gap: 10, alignItems: "center", ...rise(inn(t, at, 500), 14), ...ring(on) }}>
      <Glyph k={k} size={36} />
      <span>
        <b style={{ fontSize: 15, display: "block" }}>{title}</b>
        <span style={{ fontSize: 12.5, color: MUTED }}>{sub}</span>
      </span>
    </div>
  );
  // El paquete que viaja: de un adaptador al formato común, al cerebro y a la salida.
  const seq = [
    [250, 330 + 0 * 0],
    [430, 330],
    [700, 330],
    [990, 330],
    [1180, 330],
  ] as const;
  const st = prog(t, 4500, 21000) * (seq.length - 1);
  const i0 = Math.min(seq.length - 2, Math.floor(st));
  const f = ease.inOut(st - i0);
  const px = seq[i0][0] + (seq[i0 + 1][0] - seq[i0][0]) * f;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 30, fontSize: 34 }}>
        Adaptadores → <em>un cerebro</em> → salida por canal
      </h2>
      <svg style={{ position: "absolute", inset: 0 }} width={1280} height={720} aria-hidden>
        {adapters.map((a) => (
          <path key={a.canal} d={`M 250 ${a.y + 40} C 290 ${a.y + 40}, 290 330, 330 330`} fill="none" stroke={t >= 4500 ? "#8d7dff" : "rgba(255,255,255,.2)"} strokeWidth={3} />
        ))}
        <line x1={560} y1={330} x2={600} y2={330} stroke="#8d7dff" strokeWidth={3} opacity={inn(t, 9500, 400)} />
        <line x1={860} y1={330} x2={900} y2={330} stroke="#8d7dff" strokeWidth={3} opacity={inn(t, 19000, 400)} />
        <line x1={730} y1={430} x2={730} y2={520} stroke={SUPA} strokeWidth={3} strokeDasharray="6 5" opacity={inn(t, 9500, 400)} />
        {[160, 330, 500].map((y) => (
          <line key={y} x1={1120} y1={330} x2={1160} y2={y} stroke="#8d7dff" strokeWidth={3} opacity={inn(t, 19500, 400)} />
        ))}
        {t >= 4500 && t < 21500 && <circle cx={px} cy={330} r={9} fill={AMBER} />}
      </svg>
      {adapters.map((a, i) => (
        <div key={a.canal} style={{ ...panel, left: 40, top: a.y, width: 210, height: 80, padding: "12px 14px", display: "flex", gap: 10, alignItems: "center", ...rise(inn(t, 400 + i * 300, 500), 14), ...ring(hot(0, 4500)) }}>
          <Glyph k={a.canal === "whatsapp" ? "whatsapp" : a.canal === "email" ? "gmail" : "web"} size={34} />
          <span>
            <b style={{ fontSize: 15, display: "block" }}>{CH[a.canal].label}</b>
            <span style={{ fontSize: 12.5, color: MUTED }}>{a.sub}</span>
          </span>
        </div>
      ))}
      {box(330, 290, 230, 80, "n8n", "Formato común", "canal · id · hilo · nivel", 4500, hot(4500, 9500))}
      <div style={{ ...panel, left: 600, top: 230, width: 260, height: 200, padding: "14px 16px", background: "#1d1a2e", color: "#f3f1ff", ...rise(inn(t, 9500, 500), 14), ...ring(hot(14000, 19000)) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="openai" size={32} />
          <b style={{ fontSize: 17 }}>Cerebro</b>
        </div>
        <div style={{ display: "grid", gap: 6, marginTop: 12, fontSize: 13 }}>
          {["1 prompt · reglas comunes", "6 herramientas", "base de conocimiento", "JSON estricto"].map((s, i) => (
            <span key={s} style={{ padding: "4px 9px", borderRadius: 8, background: "rgba(255,255,255,.08)", ...rise(inn(t, 14200 + i * 400, 300), 6) }}>
              {s}
            </span>
          ))}
        </div>
      </div>
      {box(560, 520, 340, 84, "supabase", "Identidad + memoria", "omni_entrada(): ¿quién es? ¿qué pasó ya?", 9500, hot(9500, 14000))}
      {box(900, 290, 220, 80, "n8n", "Salida", "formato y normas por canal", 19000, hot(19000, 26000))}
      {(["whatsapp", "email", "web"] as Canal[]).map((c, i) => (
        <div key={c} style={{ position: "absolute", left: 1160, top: 140 + i * 170, ...pop(inn(t, 19500 + i * 200, 400)) }}>
          <ChannelPill canal={c} size={13} />
        </div>
      ))}
      <div style={{ ...panel, left: 940, top: 560, width: 300, padding: "12px 16px", background: "#fff4dc", ...rise(inn(t, 21500, 500), 12) }}>
        <b>Bandeja humana + métricas</b>
        <div style={{ fontSize: 13, color: "#6b4b00", marginTop: 4 }}>Una cola y un panel para los 3 canales</div>
      </div>
      <div style={{ position: "absolute", left: 40, top: 560, display: "flex", gap: 8, ...rise(inn(t, 23000, 500), 10) }}>
        {["1 · Entrada", "2 · Cerebro", "3 · Salida", "4 · Bandeja"].map((w) => (
          <span key={w} style={{ padding: "6px 10px", borderRadius: 8, background: "rgba(234,75,113,.2)", color: "#ffc2d1", fontWeight: 800, fontSize: 13 }}>
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── 05 · Herramientas ─────────────────────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const JOBS: { job: string; at: number; opts: [Opt, Opt, Opt] }[] = [
  { job: "WhatsApp", at: 3000, opts: [{ k: "meta", name: "Cloud API (Meta)", plan: "Solo tarifas de Meta" }, { k: "twilio", name: "Twilio", plan: "+0,005 $ por mensaje" }, { k: "d360", name: "360dialog", plan: "Desde 49 €/mes" }] },
  { job: "Email", at: 5500, opts: [{ k: "gmail", name: "Gmail · Workspace", plan: "6,80 €/usuario/mes" }, { k: "gmail", name: "Gmail gratuito", plan: "Para probar" }, { k: "outlook", name: "Outlook · M365", plan: "6,07 €/usuario/mes" }] },
  { job: "Chat web", at: 8000, opts: [{ k: "web", name: "Widget de n8n", plan: "Gratis, tuyo" }, { k: "tidio", name: "Tidio", plan: "Su IA y su memoria" }, { k: "crisp", name: "Crisp", plan: "Su bandeja" }] },
  { job: "Orquestador", at: 10500, opts: [{ k: "n8n", name: "n8n Cloud", plan: "Sub-workflows gratis" }, { k: "docker", name: "n8n autoalojado", plan: "Sin límite" }, { k: "make", name: "Make", plan: "Créditos por módulo" }] },
  { job: "Memoria e identidad", at: 16000, opts: [{ k: "supabase", name: "Supabase", plan: "Free · Pro 25 $/mes" }, { k: "neon", name: "Neon", plan: "Free 1 GB" }, { k: "postgres", name: "Postgres propio", plan: "Tu servidor" }] },
  { job: "Modelo", at: 21000, opts: [{ k: "openai", name: MODEL, plan: "1 $ · 0,05 $ caché · 5 $" }, { k: "openai", name: "gpt-6-luna", plan: "10 veces más barato" }, { k: "claude", name: "Claude Haiku 5.5", plan: "0,10 $ / 0,50 $" }] },
];

function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 26, fontSize: 32 }}>
        6 piezas · 3 candidatas · <em>elegimos la mejor</em>
      </h2>
      {JOBS.map((j, ji) => {
        const x = 40 + (ji % 3) * 405;
        const y = 100 + Math.floor(ji / 3) * 300;
        const picked = t >= j.at + 1200;
        return (
          <div key={j.job} style={{ ...panel, left: x, top: y, width: 390, height: 282, padding: 14, opacity: t < j.at - 300 ? 0.15 : 1, ...rise(inn(t, j.at - 300, 500), 16), ...ring(t >= j.at && t < j.at + 4000) }}>
            <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>PIEZA {ji + 1}</small>
            <b style={{ display: "block", fontSize: 18, margin: "2px 0 10px" }}>{j.job}</b>
            <div style={{ display: "grid", gap: 7 }}>
              {j.opts.map((o, oi) => (
                <div key={o.name + oi} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 12, border: `2px solid ${picked && oi === 0 ? OK : LINE}`, background: picked && oi === 0 ? "#effaf7" : "#fff", opacity: picked && oi > 0 ? 0.5 : 1, ...rise(inn(t, j.at + oi * 250, 350), 8) }}>
                  <Glyph k={o.k} size={30} />
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ fontSize: 14 }}>{o.name}</b>
                    <br />
                    <small style={{ color: MUTED, fontSize: 12 }}>{o.plan}</small>
                  </span>
                  {picked && oi === 0 && <Tag tone="ok">✓</Tag>}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Preparación
// ══════════════════════════════════════════════════════════

function Cuentas({ t }: SceneProps) {
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number; paid?: boolean }[] = [
    { k: "meta", name: "Meta for Developers", url: "developers.facebook.com/apps", plan: "Número de prueba gratis", at: 6200 },
    { k: "gmail", name: "Google Workspace o Gmail", url: "workspace.google.com", plan: "6,80 €/usuario · o Gmail gratis", at: 7400, paid: true },
    { k: "n8n", name: "n8n Cloud", url: "app.n8n.cloud/register", plan: "Prueba sin tarjeta", at: 8600 },
    { k: "supabase", name: "Supabase", url: "supabase.com/dashboard/sign-up", plan: "Free", at: 9800 },
    { k: "openai", name: "OpenAI API", url: "platform.openai.com", plan: "Pago por uso · pon un límite", at: 11000, paid: true },
    { k: "web", name: "El código de tu web", url: "donde pegarás el widget", plan: "3 líneas", at: 12200 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 50, width: 820, height: 620, padding: "22px 26px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>PREPARACIÓN · NIVEL AVANZADO</small>
        <h3 style={{ margin: "6px 0 14px", fontSize: 27, letterSpacing: "-0.02em" }}>Abre estas 6 pestañas</h3>
        <div style={{ display: "grid", gap: 10 }}>
          {rows.map((r, i) => {
            const done = t > r.at + 700;
            return (
              <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 14px", borderRadius: 14, border: `1px solid ${t >= r.at && t < r.at + 1600 ? AMBER : LINE}`, background: done ? "#f4fbf9" : "#fff", ...rise(inn(t, 400 + i * 200, 400), 10) }}>
                <span style={{ width: 24, height: 24, borderRadius: 7, border: `2px solid ${done ? OK : "#cfcbe3"}`, background: done ? OK : "#fff", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{done ? "✓" : ""}</span>
                <Glyph k={r.k} size={34} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ fontSize: 15.5 }}>{r.name}</b>
                  <br />
                  <code style={{ fontSize: 12.5, color: "#0866ff" }}>{r.url}</code>
                </span>
                <Tag tone={r.paid ? "warn" : "ok"}>{r.plan}</Tag>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 900, top: 70, width: 330, padding: 20, ...rise(inn(t, 13000, 500), 14) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>¿HICISTE LOS DE UN CANAL?</small>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 14, lineHeight: 1.35 }}>
          <span>· WhatsApp: token del usuario del sistema y App Secret.</span>
          <span>· Gmail: la credencial OAuth2 de n8n.</span>
          <span>· Chat web: tu Chat Trigger.</span>
          <b style={{ color: OK }}>Reutilízalas tal cual.</b>
        </div>
      </div>
      <div style={{ ...panel, left: 900, top: 380, width: 330, padding: 20, ...pop(inn(t, 18000, 500)) }}>
        <small style={{ color: OK, fontWeight: 800, letterSpacing: ".08em" }}>EMPEZAR CUESTA</small>
        <b style={{ display: "block", fontSize: 62, lineHeight: 1.05, color: OK }}>0 €</b>
        <div style={{ fontSize: 13.5, color: MUTED, marginTop: 6 }}>Número de prueba de Meta, prueba de n8n, Supabase Free y céntimos de OpenAI.</div>
      </div>
      <Cursor
        t={t}
        path={[
          [5800, [700, 650]],
          [6100, [600, 188]],
          [7300, [600, 258]],
          [8500, [600, 328]],
          [9700, [600, 398]],
          [10900, [600, 468]],
          [12100, [600, 538]],
          [13500, [760, 660]],
        ]}
        clicks={[6200, 7400, 8600, 9800, 11000, 12200]}
      />
    </div>
  );
}

const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "ZIP", color: N8N, file: "n8n-workflows-omnicanal.zip", use: "4 workflows: Entrada, Cerebro, Salida y Bandeja.", at: 3000 },
  { ext: "SQL", color: "#1f7a52", file: "supabase-omnicanal.sql", use: "Identidad, memoria, herramientas, cola y métricas.", at: 5500 },
  { ext: "MD", color: "#3d3950", file: "prompt-reglas-y-plantillas.md", use: "Prompt común, bloques de canal y reglas.", at: 9000 },
  { ext: "DOCX", color: "#2b579a", file: "guia-implementacion-omnicanal.docx", use: "21 apartados con diagrama.", at: 10800 },
  { ext: "HTML", color: WEB, file: "widget-chat-ciclos-brisa.html", use: "Página de prueba del widget.", at: 12300 },
  { ext: "HTTP", color: "#6d4c41", file: "peticiones-pruebas-omnicanal.http", use: "Firma, duplicados, DMARC y tokens.", at: 13400 },
  { ext: "XLSX", color: XL, file: "banco-pruebas-y-costes.xlsx", use: "48 pruebas y coste por canal.", at: 14500 },
];

function FileIcon({ ext, color, size = 46 }: { ext: string; color: string; size?: number }) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 50 60" aria-hidden style={{ flex: "none" }}>
      <path d="M4 2h30l12 12v42a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fff" stroke="#d6d3e6" strokeWidth="2" />
      <path d="M34 2v12h12" fill="#eeedf5" stroke="#d6d3e6" strokeWidth="2" />
      <rect x="0" y="32" width="44" height="16" rx="3" fill={color} />
      <text x="22" y="44" textAnchor="middle" fontSize={ext.length > 3 ? 9 : 10} fontWeight="800" fill="#fff">
        {ext}
      </text>
    </svg>
  );
}

function Descargables({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK, top: 44 }}>
        El kit: <em>7 archivos</em>
      </h2>
      {KIT.map((f, i) => {
        const row = i < 4 ? 0 : 1;
        const col = row ? i - 4 : i;
        const x = row ? 190 + col * 302 : 40 + col * 302;
        const on = t >= f.at && t < f.at + 2600;
        return (
          <div key={f.file} style={{ ...panel, left: x, top: 150 + row * 240, width: 286, height: 210, padding: 18, ...pop(inn(t, 400 + i * 180, 500)), ...ring(on) }}>
            <FileIcon ext={f.ext} color={f.color} />
            <b style={{ display: "block", fontSize: 14, wordBreak: "break-all", lineHeight: 1.3, marginTop: 8 }}>{f.file}</b>
            <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.4, color: "#3d3950" }}>{f.use}</p>
          </div>
        );
      })}
    </div>
  );
}

// ── 08 · Esquema de Supabase ──────────────────────────────
function SupabaseEsquema({ t }: SceneProps) {
  const ids: { canal: Canal; valor: string; nivel: "ninguna" | "media" | "fuerte"; at: number }[] = [
    { canal: "whatsapp", valor: "34600000201", nivel: "fuerte", at: 6500 },
    { canal: "email", valor: "nerea.lasheras@correo.example", nivel: "media", at: 7600 },
    { canal: "web", valor: "sesión 7f3c…", nivel: "fuerte", at: 8700 },
  ];
  const steps = ["0 · ¿Ya lo procesé? (id_externo)", "1 · Nivel del mensaje (lo fija el canal)", "2 · Identidad: 4 peldaños", "3 · Conversación bajo el cliente", "4 · Guardar el mensaje", "5 · ¿Caso abierto?", "6 · Memoria: 12 mensajes"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={24} y={20} w={1232} h={680} url="supabase.com/dashboard/project/ciclos-brisa/database/schemas" style={rise(inn(t, 0, 600), 24)}>
        <SupaShell tab={t < 18000 ? "Database" : "SQL Editor"}>
          {/* Cliente */}
          <div style={{ position: "absolute", left: 30, top: 40, width: 300, padding: 14, borderRadius: 12, background: "#262626", border: `2px solid ${t < 6000 ? SUPA : "#3a3a3a"}`, ...pop(inn(t, 600, 500)) }}>
            <b style={{ color: SUPA }}>omni_clientes</b>
            <div style={{ marginTop: 8, display: "grid", gap: 4, fontSize: 12.5, color: "#cfcfcf", fontFamily: "ui-monospace, Menlo, monospace" }}>
              <span>id · 201</span>
              <span>nombre · Nerea Lasheras</span>
              <span>email · nerea.lasheras@…</span>
              <span>telefono · 34600000201</span>
              <span>provisional · false</span>
            </div>
          </div>
          {/* Identidades */}
          <div style={{ position: "absolute", left: 400, top: 40, width: 650, padding: 14, borderRadius: 12, background: "#262626", border: `2px solid ${t >= 6000 && t < 12500 ? SUPA : "#3a3a3a"}`, ...rise(inn(t, 6000, 500), 10) }}>
            <b style={{ color: SUPA }}>omni_identidades</b> <span style={{ color: "#8f8f8f", fontSize: 12 }}>única por (canal, valor)</span>
            <div style={{ display: "grid", gap: 6, marginTop: 8 }}>
              {ids.map((r) => (
                <div key={r.canal} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 10px", borderRadius: 8, background: "#1c1c1c", ...rise(inn(t, r.at, 350), 6) }}>
                  <ChannelPill canal={r.canal} size={11} />
                  <code style={{ flex: 1, fontSize: 12.5, color: "#ededed" }}>{r.valor}</code>
                  <Level n={r.nivel} />
                </div>
              ))}
            </div>
          </div>
          <svg style={{ position: "absolute", inset: 0 }} width={1080} height={640} aria-hidden>
            <path d="M330 110 C 365 110, 365 110, 400 110" stroke={SUPA} strokeWidth={2} opacity={inn(t, 6000, 400)} fill="none" />
            <path d="M180 200 L 180 300" stroke={SUPA} strokeWidth={2} opacity={inn(t, 12500, 400)} fill="none" />
          </svg>
          {/* Conversaciones y mensajes */}
          <div style={{ position: "absolute", left: 30, top: 300, width: 300, padding: 14, borderRadius: 12, background: "#262626", border: `2px solid ${t >= 12500 && t < 18000 ? SUPA : "#3a3a3a"}`, ...rise(inn(t, 12500, 500), 10) }}>
            <b style={{ color: SUPA }}>omni_conversaciones</b>
            <div style={{ fontSize: 12, color: "#a0a0a0", marginTop: 4 }}>una por hilo y canal · cuelga del cliente</div>
            <b style={{ color: SUPA, display: "block", marginTop: 12 }}>omni_mensajes</b>
            <div style={{ fontSize: 12, color: "#a0a0a0", marginTop: 4 }}>todos los canales · nivel · tokens · coste</div>
          </div>
          {[
            ["omni_cola_humana", "1 caso abierto por cliente"],
            ["omni_codigos", "solo el hash · 10 min · 5 intentos"],
            ["omni_fusiones", "evidencia · reversible"],
          ].map(([n, s], i) => (
            <div key={n} style={{ position: "absolute", left: 30, top: 450 + i * 52, width: 300, padding: "8px 12px", borderRadius: 10, background: "#262626", ...rise(inn(t, 14000 + i * 400, 400), 8) }}>
              <b style={{ color: SUPA, fontSize: 12.5 }}>{n}</b> <span style={{ fontSize: 11.5, color: "#a0a0a0" }}>{s}</span>
            </div>
          ))}
          {/* omni_entrada */}
          <div style={{ position: "absolute", left: 400, top: 250, width: 650, ...rise(inn(t, 18000, 500), 12) }}>
            <Code
              t={t}
              at={18200}
              every={350}
              size={13.5}
              hl={t >= 18000 ? [Math.min(6, Math.floor(prog(t, 18200, 22000) * 7))] : undefined}
              lines={["select public.omni_entrada($1::jsonb);  -- UNA transacción", ...steps.map((s) => "  " + s)]}
            />
          </div>
        </SupaShell>
      </AppWindow>
      <Turn t={t} at={22500} min={4} />
    </div>
  );
}

// ── 09 · Sub-workflows ────────────────────────────────────
function Subworkflows({ t }: SceneProps) {
  const flows = [
    { n: "Omnicanal · 3 · Salida", at: 900, sub: true },
    { n: "Omnicanal · 2 · Cerebro", at: 1700, sub: true },
    { n: "Omnicanal · 1 · Canales de entrada", at: 2500 },
    { n: "Omnicanal · 4 · Bandeja y métricas", at: 3300 },
  ];
  const fixed = t >= 14500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={24} y={20} w={560} h={660} url="ciclosbrisa.app.n8n.cloud/home/workflows" style={rise(inn(t, 0, 500), 20)}>
        <div style={{ position: "absolute", inset: 0, background: "#f5f5f9", padding: 18 }}>
          <b style={{ fontSize: 18 }}>Workflows</b>
          <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
            {flows.map((f, i) => (
              <div key={f.n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderRadius: 12, background: "#fff", border: `1px solid ${LINE}`, ...rise(inn(t, f.at, 400), 8) }}>
                <b style={{ width: 26, height: 26, borderRadius: 8, background: "#fdeef2", color: N8N, display: "grid", placeItems: "center" }}>{i + 1}</b>
                <span style={{ flex: 1, fontWeight: 700, fontSize: 14 }}>{f.n}</span>
                {f.sub ? <Tag tone="info">sub-workflow</Tag> : <Tag tone="ok">activo</Tag>}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 18, padding: "12px 14px", borderRadius: 12, background: "#fff4dc", fontSize: 14, lineHeight: 1.4, ...rise(inn(t, 3800, 500), 8) }}>
            <b>Orden:</b> primero Salida, luego Cerebro, luego Entrada y Bandeja. Así, al enlazar, el destino ya existe.
          </div>
          <div style={{ marginTop: 12, ...rise(inn(t, 17000, 500), 8) }}>
            <div style={{ padding: "12px 14px", borderRadius: 12, background: "#fff", border: `2px solid ${t >= 17000 && t < 21000 ? AMBER : LINE}` }}>
              <b style={{ fontSize: 13 }}>Settings · Omnicanal · 2 · Cerebro</b>
              <div style={{ marginTop: 8, fontSize: 13, color: MUTED }}>This workflow can be called by</div>
              <div style={{ marginTop: 4, padding: "6px 10px", borderRadius: 8, border: `1px solid ${LINE}`, fontWeight: 700, fontSize: 13 }}>Workflows from the same project ▾</div>
            </div>
          </div>
        </div>
      </AppWindow>
      <AppWindow x={604} y={20} w={652} h={660} url="ciclosbrisa.app.n8n.cloud/workflow/entrada" style={rise(inn(t, 5500, 500), 20)}>
        <N8nShell name="Omnicanal · 1 · Canales de entrada" active={fixed}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 652, height: 300 }}>
            <Edges t={t} at={6000} lines={[[86, 60, 140, 60], [196, 60, 250, 60], [306, 60, 360, 60], [416, 60, 470, 60]]} />
            <NNode x={30} y={30} label="WhatsApp (POST)" kind="webhook" p={inn(t, 5800, 300)} />
            <NNode x={140} y={30} label="Firma HMAC" kind="crypto" p={inn(t, 5900, 300)} />
            <NNode x={250} y={30} label="→ formato común" kind="code" p={inn(t, 6000, 300)} />
            <NNode x={360} y={30} label="Cerebro (WhatsApp)" kind="sub" on={t >= 6000 && t < 17000} warn={t >= 12000 && !fixed} ok={fixed} p={inn(t, 6100, 300)} />
            <NNode x={470} y={30} label="Enviar por el canal" kind="sub" warn={t >= 12000 && !fixed} ok={fixed} p={inn(t, 6200, 300)} />
          </div>
          <div style={{ position: "absolute", left: 24, top: 150, width: 600, padding: 14, borderRadius: 12, background: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,.12)", ...rise(inn(t, 7000, 400), 10) }}>
            <b style={{ fontSize: 14 }}>Execute Sub-workflow · Cerebro (WhatsApp)</b>
            <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 8, marginTop: 10, fontSize: 13, alignItems: "center" }}>
              <span style={{ color: MUTED }}>Source</span>
              <span>Database</span>
              <span style={{ color: MUTED }}>Workflow</span>
              <span style={{ padding: "6px 10px", borderRadius: 8, border: `2px solid ${fixed ? OK : t >= 12000 ? BAD : LINE}`, fontWeight: 700 }}>
                {fixed ? "From list ▾  Omnicanal · 2 · Cerebro" : "By ID  CAMBIA-ID-CEREBRO"}
              </span>
              <span style={{ color: MUTED }}>Mode</span>
              <span>Run once for each item</span>
              <span style={{ color: MUTED }}>Wait for completion</span>
              <span>Sí</span>
            </div>
            {t >= 12000 && !fixed && <div style={{ marginTop: 10, padding: "8px 10px", borderRadius: 8, background: "#fdecea", color: BAD, fontWeight: 700, fontSize: 13 }}>Workflow not found: ese ID no existe en tu cuenta</div>}
            {fixed && <div style={{ marginTop: 10, padding: "8px 10px", borderRadius: 8, background: "#e7f6f3", color: "#0b7a6b", fontWeight: 700, fontSize: 13 }}>✓ Enlazado. Repite en los 6 nodos Execute Sub-workflow.</div>}
          </div>
          <div style={{ position: "absolute", left: 24, top: 420, width: 600, padding: "12px 14px", borderRadius: 12, background: "#1d1a2e", color: "#f3f1ff", fontSize: 14, lineHeight: 1.45, ...rise(inn(t, 9000, 500), 10) }}>
            <b style={{ color: AMBER }}>Dato que vale dinero:</b> en n8n solo cuenta la ejecución de arriba. Llamar a Cerebro y a Salida no gasta ejecuciones.
          </div>
        </N8nShell>
      </AppWindow>
      <Cursor t={t} path={[[11500, [900, 560]], [13800, [1000, 295]], [17500, [300, 560]]]} clicks={[14200, 18000]} />
      <Turn t={t} at={21000} min={5} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Workshop
// ══════════════════════════════════════════════════════════

const SOBRE = [
  "{",
  '  "canal": "whatsapp",',
  '  "id_externo": "wamid.HBgM…",',
  '  "hilo_externo": "34600000201",',
  '  "remitente": { "tipo": "telefono", "valor": "34600000201" },',
  '  "verificacion": { "nivel": "fuerte", "motivo": "firma_meta_y_numero" },',
  '  "texto": "¿Cuándo llega mi bici? Pedido CB-20417",',
  '  "meta": { "phone_number_id": "1065…" }',
  "}",
];

function FormatoComun({ t }: SceneProps) {
  const hl = t < 4500 ? [] : t < 11000 ? [1, 2, 3, 4, 5] : t < 17000 ? [6, 7] : [];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 34, fontSize: 34 }}>
        El <em>formato común</em>: el cerebro solo ve esto
      </h2>
      {(["whatsapp", "email", "web"] as Canal[]).map((c, i) => (
        <div key={c} style={{ position: "absolute", left: 40, top: 160 + i * 130, display: "flex", alignItems: "center", gap: 12, ...rise(inn(t, 400 + i * 250, 400), 10) }}>
          <div style={{ ...panel, position: "relative", padding: "12px 16px", display: "flex", alignItems: "center", gap: 10, width: 220 }}>
            <Glyph k={c === "whatsapp" ? "whatsapp" : c === "email" ? "gmail" : "web"} size={30} />
            <b>{CH[c].label}</b>
          </div>
          <svg width={110} height={20} aria-hidden>
            <line x1={0} y1={10} x2={100} y2={10} stroke="#8d7dff" strokeWidth={3} strokeDasharray="6 5" />
            <path d="M100 3l9 7-9 7z" fill="#8d7dff" />
          </svg>
        </div>
      ))}
      <div style={{ position: "absolute", left: 420, top: 130, width: 600, ...rise(inn(t, 1200, 500), 14) }}>
        <Code t={t} at={1400} every={160} size={15} hl={hl} lines={SOBRE} />
      </div>
      <div style={{ position: "absolute", left: 1050, top: 150, width: 200, display: "grid", gap: 10 }}>
        {[
          { at: 4500, t: "id_externo", d: "idempotencia" },
          { at: 6500, t: "remitente", d: "¿quién?" },
          { at: 8500, t: "verificacion", d: "¿con qué prueba?" },
          { at: 11000, t: "meta", d: "lo que la salida necesita" },
        ].map((b) => (
          <div key={b.t} style={{ padding: "10px 12px", borderRadius: 12, background: "rgba(255,255,255,.08)", color: "#fff", ...rise(inn(t, b.at, 400), 8) }}>
            <code style={{ color: AMBER, fontSize: 13 }}>{b.t}</code>
            <div style={{ fontSize: 13, color: "#cfc9ee" }}>{b.d}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 40, top: 560, display: "flex", alignItems: "center", gap: 12, opacity: inn(t, 17000, 500) }}>
        <div style={{ padding: "12px 16px", borderRadius: 14, border: "2px dashed #8d7dff", color: "#cfc9ee", fontWeight: 800, width: 220 }}>+ Telegram · Instagram · SMS</div>
        <span style={{ color: "#fff", fontSize: 16 }}>
          Un canal nuevo = <b style={{ color: AMBER }}>un adaptador</b>. El cerebro, la memoria y la cola no se tocan.
        </span>
      </div>
    </div>
  );
}

// ── 11 · Adaptador de WhatsApp ────────────────────────────
function AdaptadorWhatsapp({ t }: SceneProps) {
  const events: { k: string; ok: boolean; at: number }[] = [
    { k: "messages · text «¿Cuándo llega mi bici?…»", ok: true, at: 7400 },
    { k: "statuses · sent", ok: false, at: 8200 },
    { k: "statuses · delivered", ok: false, at: 8900 },
    { k: "statuses · read", ok: false, at: 9600 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={24} y={20} w={760} h={420} url={`ciclosbrisa.app.n8n.cloud/webhook/${WEBHOOK_WA}`} style={rise(inn(t, 0, 500), 20)}>
        <N8nShell name="Omnicanal · 1 · Entrada · WhatsApp" active>
          <div style={{ position: "absolute", left: 0, top: 0, width: 760, height: 380 }}>
            <Edges t={t} at={300} lines={[[86, 70, 150, 70], [206, 70, 270, 70], [86, 220, 150, 220], [206, 220, 270, 220], [326, 220, 390, 220], [446, 220, 510, 220]]} />
            <NNode x={30} y={40} label="Verificación (GET)" kind="webhook" on={t < 3000} p={inn(t, 200, 300)} />
            <NNode x={150} y={40} label="¿Token correcto?" kind="if" on={t < 3000} p={inn(t, 300, 300)} />
            <NNode x={270} y={40} label="hub.challenge" kind="respond" on={t < 3000} p={inn(t, 400, 300)} />
            <NNode x={30} y={190} label="Mensajes (POST)" kind="webhook" on={t >= 3000 && t < 5000} p={inn(t, 500, 300)} />
            <NNode x={150} y={190} label="Firma HMAC" kind="crypto" on={t >= 4500 && t < 7000} p={inn(t, 600, 300)} />
            <NNode x={270} y={190} label="→ formato común" kind="code" on={t >= 7000 && t < 17000} p={inn(t, 700, 300)} />
            <NNode x={390} y={190} label="Cerebro" kind="sub" p={inn(t, 800, 300)} />
            <NNode x={510} y={190} label="Salida" kind="sub" p={inn(t, 900, 300)} />
          </div>
          <div style={{ position: "absolute", left: 420, top: 30, width: 300, padding: "10px 12px", borderRadius: 10, background: "#fff", boxShadow: "0 8px 24px rgba(0,0,0,.12)", fontSize: 12.5, ...rise(inn(t, 3000, 400), 8) }}>
            <b>Mensajes (POST)</b>
            <div style={{ color: MUTED, marginTop: 4 }}>Respond: Immediately · Raw Body: on</div>
            <div style={{ color: MUTED }}>Token: {VERIFY_TOKEN}</div>
          </div>
        </N8nShell>
      </AppWindow>
      <Card x={810} y={20} w={446} k="meta" title="Lo que manda Meta al webhook" p={inn(t, 7000, 400)} on={t >= 7000 && t < 12500}>
        <div style={{ display: "grid", gap: 7 }}>
          {events.map((e) => (
            <div key={e.k} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 10px", borderRadius: 9, background: e.ok ? "#effaf7" : "#fdecea", fontSize: 13, textDecoration: !e.ok && t >= e.at + 600 ? "line-through" : undefined, color: e.ok ? INK : "#9b2c22", ...rise(inn(t, e.at, 300), 6) }}>
              <b>{e.ok ? "✓" : "✕"}</b>
              {e.k}
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>Los estados se descartan en el adaptador: ni Cerebro ni OpenAI.</small>
      </Card>
      <Card x={810} y={300} w={446} k="n8n" title="Sale del adaptador" p={inn(t, 12500, 400)} on={t >= 12500}>
        <Code t={t} at={12700} every={120} size={12.5} lines={['canal: "whatsapp"', 'id_externo: "wamid.HBgM…"', 'hilo_externo: "34600000201"', 'verificacion: { nivel: "fuerte" }']} hl={[3]} />
      </Card>
      <div style={{ ...panel, left: 24, top: 470, width: 760, padding: "16px 20px", ...rise(inn(t, 17500, 500), 12) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Level n="fuerte" />
          <b style={{ fontSize: 18 }}>El canal mejor verificado de los tres</b>
        </div>
        <div style={{ display: "flex", gap: 14, marginTop: 12 }}>
          {["Meta firma cada envío (HMAC con tu App Secret)", "Quien escribe tiene ese número en la mano", "El wamid no se repite: idempotencia gratis"].map((s, i) => (
            <div key={s} style={{ flex: 1, padding: "10px 12px", borderRadius: 12, background: "#f6f5fb", fontSize: 14, lineHeight: 1.35, ...rise(inn(t, 18000 + i * 600, 400), 8) }}>
              {s}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── 12 · Adaptador de email ───────────────────────────────
function AdaptadorEmail({ t }: SceneProps) {
  const head = [
    { k: "From:", v: "Nerea Lasheras <nerea.lasheras@correo.example>", at: 600, warn: t >= 11000 },
    { k: "Subject:", v: "Factura del pedido CB-20417", at: 800 },
    { k: "Message-ID:", v: "<CAF4x…@mail.correo.example>", at: 1000 },
    { k: "Auto-Submitted:", v: "(no viene: no es automático)", at: 5500 },
    { k: "List-Unsubscribe:", v: "(no viene: no es una lista)", at: 6200 },
    { k: "Authentication-Results:", v: "mx.google.com; dkim=pass; spf=pass; dmarc=pass header.from=correo.example", at: 11000, good: true },
  ];
  const quoted = t >= 21500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={24} y={20} w={800} h={430} url="Gmail Trigger · Simplify: off · correo completo" style={rise(inn(t, 0, 500), 20)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "16px 20px", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 13, lineHeight: 1.7 }}>
          {head.map((h) => (
            <div key={h.k} style={{ display: "flex", gap: 10, padding: "2px 6px", borderRadius: 6, background: h.good && t >= 11000 ? "#e7f6f3" : h.warn ? "#fdecea" : undefined, ...rise(inn(t, h.at, 300), 6) }}>
              <b style={{ color: "#5b4bf5", minWidth: 210 }}>{h.k}</b>
              <span style={{ color: h.v.startsWith("(") ? MUTED : INK }}>{h.v}</span>
            </div>
          ))}
          <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 10, background: "#f6f5fb", fontFamily: "inherit", ...rise(inn(t, 1400, 400), 6) }}>
            <div>¿Me podéis hacer la factura a nombre de mi empresa, Taller Lasheras SL?</div>
            <div style={{ color: MUTED, textDecoration: quoted ? "line-through" : undefined, opacity: quoted ? 0.45 : 1 }}>
              El 2 dic. 2026, Ciclos Brisa escribió:
              <br />
              &gt; Gracias por tu pedido CB-20417…
            </div>
          </div>
        </div>
      </AppWindow>
      <Card x={850} y={20} w={406} title="Fuera antes de la IA" p={inn(t, 5500, 400)} on={t >= 5500 && t < 11000}>
        <div style={{ display: "grid", gap: 6 }}>
          {["Auto-Submitted / X-Autoreply", "Precedence: bulk · list", "List-Id / List-Unsubscribe", "no-reply@ · mailer-daemon@", "Tus propios correos"].map((s, i) => (
            <div key={s} style={{ padding: "6px 10px", borderRadius: 8, background: "#f6f5fb", fontSize: 13, ...rise(inn(t, 5700 + i * 250, 300), 6) }}>
              ✕ {s}
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>Sin esto, tu agente acaba discutiendo con otro bot.</small>
      </Card>
      <Card x={850} y={330} w={406} title="¿Qué nivel tiene?" p={inn(t, 11000, 400)} on={t >= 11000 && t < 21500}>
        <div style={{ display: "grid", gap: 8, fontSize: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Tag tone="bad">From</Tag> se falsifica en un minuto
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Tag tone="ok">mx.google.com</Tag> lo añade Gmail al recibir
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, ...rise(inn(t, 17000, 400), 6) }}>
            dmarc=pass → <Level n="media" />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, ...rise(inn(t, 18200, 400), 6) }}>
            dmarc=fail o ausente → <Level n="ninguna" />
          </div>
        </div>
      </Card>
      <div style={{ ...panel, left: 24, top: 480, width: 800, padding: "14px 18px", fontSize: 15, lineHeight: 1.45, ...rise(inn(t, 14000, 500), 10) }}>
        <b style={{ color: BAD }}>Trampa:</b> el remitente puede añadir su propia cabecera «Authentication-Results: dmarc=pass». El adaptador solo cree la que firma <code>mx.google.com</code>.
      </div>
      <div style={{ ...panel, left: 24, top: 590, width: 800, padding: "12px 18px", fontSize: 15, ...rise(inn(t, 21500, 500), 10) }}>
        <b>Texto citado fuera.</b> El modelo lee solo lo nuevo; lo anterior lo pone la memoria.
      </div>
    </div>
  );
}

// ── 13 · Adaptador web ────────────────────────────────────
function AdaptadorWeb({ t }: SceneProps) {
  const snippet = ["<script type=\"module\">", "  import { createChat } from '…/@n8n/chat/dist/chat.bundle.es.js';", "  createChat({ webhookUrl: 'https://…/webhook/…/chat',", "    metadata: { cliente_token: window.CLIENTE_TOKEN } });", "</script>"];
  const attack = t >= 16500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={24} y={20} w={640} h={420} url="ciclosbrisa.example/pedidos" style={rise(inn(t, 0, 500), 20)}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#f7f6fb,#fff)", padding: 22 }}>
          <b style={{ fontSize: 22 }}>Ciclos Brisa</b>
          <div style={{ color: MUTED, marginTop: 4 }}>Bicis eléctricas urbanas · Zaragoza</div>
          <div style={{ marginTop: 18, width: 300 }}>
            <Code t={t} at={600} every={200} size={11.5} lines={snippet} hl={t >= 11000 ? [3] : undefined} />
          </div>
        </div>
        <ChatWidget x={370} y={70} w={250} h={330} t={t} msgs={[{ at: 2000, text: "Hola, soy Brisa, el asistente automático." }, { at: 3200, me: true, text: "¿Abrís el sábado?" }, { at: 4300, text: "Sí, de 10:00 a 14:00." }]} />
      </AppWindow>
      <Card x={690} y={100} w={566} k="n8n" title="Chat Trigger · Allowed Origins" p={inn(t, 5500, 400)} on={t >= 5500 && t < 11000}>
        <div style={{ padding: "8px 10px", borderRadius: 8, border: `1px solid ${LINE}`, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 13 }}>https://ciclosbrisa.example, http://localhost:8080</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, fontSize: 14 }}>
          sessionId <code>7f3c…</code> sin token → <Level n="ninguna" />
        </div>
      </Card>
      <Card x={690} y={250} w={566} title="Si ya ha iniciado sesión en tu web" p={inn(t, 11000, 400)} on={t >= 11000 && t < 16500}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, flexWrap: "wrap" }}>
          <span style={{ padding: "6px 10px", borderRadius: 8, background: "#f6f5fb" }}>TU servidor</span>→
          <code style={{ padding: "6px 10px", borderRadius: 8, background: "#f6f5fb" }}>HMAC(secreto, «202.1765049600»)</code>→
          <code style={{ padding: "6px 10px", borderRadius: 8, background: "#ecebff", color: "#4a3bd6" }}>202.1765049600.9f1c…</code>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, fontSize: 14, ...rise(inn(t, 13500, 400), 6) }}>
          Firma y caducidad correctas → <Level n="fuerte" />
        </div>
      </Card>
      <div style={{ ...panel, left: 690, top: 445, width: 566, padding: 0, overflow: "hidden", background: CODE_BG, color: "#e6e3f5", ...rise(inn(t, 16500, 400), 10) }}>
        <div style={{ padding: "8px 12px", background: "#24203a", fontSize: 12, color: "#b9b2ff" }}>Consola del navegador (alguien curioso)</div>
        <div style={{ padding: "10px 12px", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 13, lineHeight: 1.6 }}>
          <div>&gt; createChat({`{ metadata: { cliente_token: '201.9999999999.abc' } }`})</div>
          {attack && <div style={{ color: "#ff8a7a", opacity: inn(t, 17800, 300) }}>✕ firma inválida → token_invalido → nivel ninguna</div>}
        </div>
      </div>
      <div style={{ ...panel, left: 24, top: 470, width: 640, padding: "14px 18px", fontSize: 15, lineHeight: 1.45, ...rise(inn(t, 8000, 500), 10) }}>
        Al abrirse, el widget pide <code>loadPreviousSession</code>: se responde vacío. <b>La memoria vive en Supabase</b>, no en el navegador.
      </div>
      <Turn t={t} at={20500} min={5} />
    </div>
  );
}

// ── 14 · Identidad: 4 peldaños ────────────────────────────
function Identidad({ t }: SceneProps) {
  const steps: { n: number; at: number; title: string; ex: ReactNode; res: string; tone: "ok" | "info" | "warn" | "mute" }[] = [
    { n: 1, at: 4500, title: "Ya vinculado", ex: <>WhatsApp 34600000201 → cliente 201</>, res: "Misma persona", tone: "ok" },
    { n: 2, at: 9000, title: "Dato verificado = 1 ficha", ex: <>Email con dmarc=pass = email de la ficha 201</>, res: "Vínculo automático + evidencia", tone: "info" },
    { n: 3, at: 15000, title: "Ambiguo o en conflicto", ex: <>compras@talleres-ebro… está en 2 fichas</>, res: "A la cola, sin fusionar", tone: "warn" },
    { n: 4, at: 20500, title: "Nada coincide", ex: <>Sesión web anónima 7f3c…</>, res: "Cliente provisional", tone: "mute" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 30, fontSize: 34 }}>
        ¿Quién es? <em>Cuatro peldaños</em>
      </h2>
      {steps.map((s, i) => {
        const x = 60 + i * 290;
        const y = 470 - i * 95;
        return (
          <div key={s.n} style={{ ...panel, left: x, top: y, width: 280, height: 210, padding: 16, opacity: t < s.at ? 0.2 : 1, ...rise(inn(t, s.at, 500), 16), ...ring(t >= s.at && t < s.at + 4500) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <b style={{ width: 34, height: 34, borderRadius: 10, background: "#ecebff", color: "#4a3bd6", display: "grid", placeItems: "center", fontSize: 18 }}>{s.n}</b>
              <b style={{ fontSize: 16, lineHeight: 1.2 }}>{s.title}</b>
            </div>
            <div style={{ marginTop: 12, fontSize: 13.5, lineHeight: 1.4, color: "#3d3950" }}>{s.ex}</div>
            <div style={{ position: "absolute", left: 16, bottom: 16 }}>
              <Tag tone={s.tone} style={{ fontSize: 13 }}>
                {s.res}
              </Tag>
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 60, top: 120, width: 520, padding: "14px 18px", borderRadius: 16, background: "rgba(255,255,255,.08)", color: "#fff", ...rise(inn(t, 24500, 500), 12) }}>
        <div style={{ fontSize: 15, color: "#cfc9ee" }}>Lo que alguien ESCRIBE en el chat:</div>
        <div style={{ fontSize: 18, marginTop: 6 }}>
          «Soy Nerea, mi móvil es el 600 000 201» → <b style={{ color: "#ff8a7a" }}>no sube ningún peldaño</b>
        </div>
      </div>
    </div>
  );
}

// ── 15 · Verificación por código ──────────────────────────
function Verificacion({ t }: SceneProps) {
  const lanes = [
    { k: "web" as GlyphKind, n: "Chat", x: 470 },
    { k: "openai" as GlyphKind, n: "Modelo", x: 640 },
    { k: "n8n" as GlyphKind, n: "n8n", x: 810 },
    { k: "supabase" as GlyphKind, n: "SQL", x: 980 },
    { k: "gmail" as GlyphKind, n: "Email de la ficha", x: 1150 },
  ];
  const arrows: { from: number; to: number; y: number; at: number; label: ReactNode; hot?: boolean }[] = [
    { from: 0, to: 1, y: 210, at: 1500, label: "«soy Nerea, 600 000 201»" },
    { from: 1, to: 2, y: 255, at: 6500, label: "enviar_codigo_verificacion" },
    { from: 2, to: 3, y: 300, at: 8000, label: "+ identidad de la sesión" },
    { from: 3, to: 2, y: 345, at: 9500, label: "código 481263 + mensaje fijo", hot: true },
    { from: 2, to: 4, y: 390, at: 18000, label: "código 481263", hot: true },
    { from: 2, to: 1, y: 435, at: 18800, label: "solo el mensaje fijo" },
    { from: 0, to: 3, y: 490, at: 23000, label: "«481263» → comprobar_codigo → fusión" },
  ];
  const chat: WMsg[] = [
    { at: 600, me: true, text: "Soy Nerea, mi móvil es el 600 000 201. Dime la dirección de entrega." },
    { at: 11000, text: CODIGO_FIJO, tone: "lock" },
    { at: 23000, me: true, text: "481263" },
    { at: 24500, text: "Verificada, Nerea. Ya puedo ver tus pedidos.", tone: "ok" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <ChatWidget x={24} y={24} w={400} h={460} t={t} msgs={chat} typingAt={[[1200, 11000], [23400, 24500]]} />
      <svg style={{ position: "absolute", inset: 0 }} width={1280} height={720} aria-hidden>
        {lanes.map((l) => (
          <line key={l.n} x1={l.x + 40} y1={165} x2={l.x + 40} y2={520} stroke="#d6d3e6" strokeWidth={2} strokeDasharray="5 6" />
        ))}
        {arrows.map((a, i) => {
          const p = inn(t, a.at, 600);
          if (p <= 0) return null;
          const x1 = lanes[a.from].x + 40;
          const x2 = lanes[a.to].x + 40;
          const xe = x1 + (x2 - x1) * p;
          const dir = Math.sign(x2 - x1);
          return (
            <g key={i}>
              <line x1={x1} y1={a.y} x2={xe} y2={a.y} stroke={a.hot ? BAD : "#5b4bf5"} strokeWidth={3} />
              {p >= 1 && <path d={`M${x2} ${a.y} l${-10 * dir} -6 v12 z`} fill={a.hot ? BAD : "#5b4bf5"} />}
            </g>
          );
        })}
      </svg>
      {lanes.map((l, i) => (
        <div key={l.n} style={{ position: "absolute", left: l.x, top: 105, width: 80, display: "grid", justifyItems: "center", gap: 4, ...rise(inn(t, 300 + i * 150, 400), 8) }}>
          <Glyph k={l.k} size={34} />
          <b style={{ fontSize: 12, textAlign: "center", lineHeight: 1.15 }}>{l.n}</b>
        </div>
      ))}
      {arrows.map((a, i) => {
        const x1 = lanes[a.from].x + 40;
        const x2 = lanes[a.to].x + 40;
        return (
          <div key={i} style={{ position: "absolute", left: Math.min(x1, x2) + 6, top: a.y - 22, fontSize: 11.5, fontWeight: 700, color: a.hot ? BAD : "#4a3bd6", whiteSpace: "nowrap", opacity: inn(t, a.at + 300, 300) }}>
            {a.label}
          </div>
        );
      })}
      <div style={{ ...panel, left: 24, top: 545, width: 600, padding: "14px 18px", ...rise(inn(t, 12500, 500), 12), ...ring(t >= 12500 && t < 18000) }}>
        <b>Exista o no el dato, la misma respuesta</b>
        <div style={{ display: "flex", gap: 10, marginTop: 10, fontSize: 12.5 }}>
          <div style={{ flex: 1, padding: 10, borderRadius: 10, background: "#f6f5fb" }}>
            <Tag tone="ok">600 000 201 existe</Tag>
            <div style={{ marginTop: 6 }}>«Si ese dato está en nuestra base, te llegará…»</div>
          </div>
          <div style={{ flex: 1, padding: 10, borderRadius: 10, background: "#f6f5fb" }}>
            <Tag tone="mute">600 999 999 no existe</Tag>
            <div style={{ marginTop: 6 }}>«Si ese dato está en nuestra base, te llegará…»</div>
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 650, top: 560, width: 606, padding: "14px 18px", fontSize: 14.5, lineHeight: 1.45, ...rise(inn(t, 18000, 500), 12) }}>
        <b style={{ color: BAD }}>El modelo nunca ve el código.</b> Lo genera SQL (solo se guarda su hash), lo envía n8n y «Segunda vuelta» lo quita antes de volver a la IA. 10 minutos, 5 intentos.
      </div>
      <Turn t={t} at={25500} min={4} />
    </div>
  );
}

// ── 16 · Memoria única ────────────────────────────────────
function MemoriaUnica({ t }: SceneProps) {
  const rows: [Canal, string, string, string][] = [
    ["whatsapp", "04/12 10:02", "cliente", "¿Cuándo llega mi bici? Pedido CB-20417"],
    ["whatsapp", "04/12 10:02", "agente", "Tu Brisa Urban E2 sale el sábado 5…"],
    ["email", "04/12 12:40", "cliente", "Factura a nombre de Taller Lasheras SL"],
    ["email", "04/12 12:41", "agente", "Lo revisa administración (caso 1042)…"],
    ["web", "04/12 21:15", "cliente", "¿Ya habéis cambiado la factura?"],
  ];
  const locked = t >= 16000;
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK, top: 30, fontSize: 34 }}>
        Una línea de tiempo <em>por cliente</em>, no por canal
      </h2>
      <div style={{ ...panel, left: 40, top: 110, width: 760, padding: 18, ...rise(inn(t, 400, 500), 14), ...ring(t >= 5500 && t < 10500) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <Glyph k="supabase" size={24} />
          <b>Lo que recibe el modelo · HISTORIAL (últimos 12)</b>
        </div>
        <Grid
          t={t}
          at={1200}
          every={500}
          rowH={40}
          font={13}
          cols={[
            { h: "canal", w: 120 },
            { h: "cuándo", w: 110 },
            { h: "autor", w: 90 },
            { h: "texto", w: 400 },
          ]}
          rows={rows.map(([c, w, a, x]) => [<ChannelPill key="c" canal={c} size={11} />, w, a, x])}
        />
      </div>
      <div style={{ ...panel, left: 830, top: 110, width: 410, padding: 18, ...rise(inn(t, 10500, 500), 14), ...ring(t >= 10500 && t < 16000) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>MEMORIA LARGA · 02:30 CADA NOCHE</small>
        <p style={{ margin: "10px 0 0", fontSize: 14.5, lineHeight: 1.5 }}>
          «Compró una Brisa Urban E2 (CB-20417), envío previsto el 05/12. Pidió factura a nombre de Taller Lasheras SL (caso 1042). Prefiere WhatsApp.»
        </p>
        <div style={{ marginTop: 10, fontSize: 13, color: MUTED }}>gpt-6-luna · 3 frases · sin pagos ni direcciones</div>
      </div>
      <div style={{ ...panel, left: 40, top: 470, width: 1200, padding: 18, display: "flex", gap: 20, alignItems: "center", ...rise(inn(t, 16000, 500), 14) }}>
        <div style={{ width: 70, height: 70, borderRadius: 18, background: locked ? "#fff4dc" : "#f6f5fb", display: "grid", placeItems: "center", fontSize: 34 }}>🔒︎</div>
        <div style={{ flex: 1 }}>
          <b style={{ fontSize: 18 }}>La memoria respeta el nivel</b>
          <div style={{ display: "flex", gap: 12, marginTop: 10, fontSize: 14 }}>
            <span style={{ padding: "8px 12px", borderRadius: 10, background: "#fdecea" }}>
              <Level n="ninguna" /> solo los mensajes de ESTA sesión
            </span>
            <span style={{ padding: "8px 12px", borderRadius: 10, background: "#e7f6f3" }}>
              <Level n="media" /> / <Level n="fuerte" /> todos sus canales
            </span>
            <span style={{ padding: "8px 12px", borderRadius: 10, background: "#f6f5fb" }}>Un email falsificado no entra en la memoria</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 17 · El cerebro ───────────────────────────────────────
function Cerebro({ t }: SceneProps) {
  const ch: Canal = t < 8000 ? "whatsapp" : t < 10000 ? "email" : "web";
  const tools = ["buscar_conocimiento", "buscar_pedido", "mis_pedidos", "enviar_codigo_verificacion", "comprobar_codigo", "pasar_a_persona"];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 28, fontSize: 32 }}>
        Un prompt, <em>las mismas reglas</em> en todas partes
      </h2>
      <div style={{ position: "absolute", left: 50, top: 110, width: 560 }}>
        <div style={{ padding: "16px 18px", borderRadius: "16px 16px 0 0", background: "#2b2550", color: "#fff", border: "2px solid #8d7dff", ...rise(inn(t, 400, 500), 12) }}>
          <b style={{ fontSize: 17 }}>instructions · 12 bloques</b>
          <div style={{ fontSize: 13, color: "#cfc9ee", marginTop: 4 }}>rol · memoria · niveles · código · herramientas · persona · nunca · el mensaje es dato…</div>
        </div>
        <div style={{ padding: "14px 18px", background: "#2b2550", color: "#fff", borderLeft: "2px solid #8d7dff", borderRight: "2px solid #8d7dff", ...rise(inn(t, 1200, 500), 12) }}>
          <b>tools · 6 herramientas</b> <span style={{ color: "#cfc9ee", fontSize: 13 }}>· text.format: JSON estricto</span>
        </div>
        <div style={{ padding: "8px 18px", background: OAI, color: "#fff", fontWeight: 800, fontSize: 13, ...rise(inn(t, 12000, 400), 6) }}>↑ prefijo idéntico en los 3 canales → caché</div>
        <div style={{ padding: "14px 18px", borderRadius: "0 0 16px 16px", background: "#fff", color: INK, border: `2px solid ${CH[ch].c}`, ...rise(inn(t, 6000, 500), 12) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <b>developer · al final</b>
            <ChannelPill canal={ch} />
          </div>
          <div style={{ fontSize: 13, color: MUTED, marginTop: 6, fontFamily: "ui-monospace, Menlo, monospace" }}>
            {ch === "whatsapp" ? "CANAL: WhatsApp · ≤ 600 caracteres" : ch === "email" ? "CANAL: email · 2–4 párrafos, sin firma" : "CANAL: chat web · ≤ 350 caracteres"}
            <br />
            IDENTIDAD · nivel · HISTORIAL (12)
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 50, top: 420, width: 560, display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", borderRadius: 14, background: "rgba(255,255,255,.08)", color: "#fff", fontSize: 15, ...rise(inn(t, 3000, 500), 10) }}>
        {(["whatsapp", "email", "web"] as Canal[]).map((c) => (
          <ChannelPill key={c} canal={c} />
        ))}
        <span>= mismas reglas, mismo tono, mismos límites</span>
      </div>
      <div style={{ ...panel, left: 650, top: 110, width: 580, padding: 18, ...rise(inn(t, 12000, 500), 12) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>PRECIO DEL PREFIJO · {MODEL}</small>
        <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
          <div style={{ flex: 1, padding: 12, borderRadius: 12, background: "#fdecea" }}>
            <div style={{ fontSize: 13 }}>Sin caché</div>
            <b style={{ fontSize: 26, color: BAD }}>1,00 $</b>
            <div style={{ fontSize: 12, color: MUTED }}>por millón de tokens</div>
          </div>
          <div style={{ flex: 1, padding: 12, borderRadius: 12, background: "#e7f6f3" }}>
            <div style={{ fontSize: 13 }}>En caché</div>
            <b style={{ fontSize: 26, color: OK }}>0,05 $</b>
            <div style={{ fontSize: 12, color: MUTED }}>por millón de tokens</div>
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 650, top: 320, width: 580, padding: 18, ...rise(inn(t, 18000, 500), 12) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>6 HERRAMIENTAS</small>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
          {tools.map((x, i) => (
            <code key={x} style={{ padding: "6px 10px", borderRadius: 8, background: "#f6f5fb", fontSize: 13, ...pop(inn(t, 18300 + i * 250, 300)) }}>
              {x}
            </code>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 50, top: 540, width: 1180, padding: "14px 18px", display: "flex", alignItems: "center", gap: 14, ...rise(inn(t, 23000, 500), 12) }}>
        <Glyph k="supabase" size={30} />
        <code style={{ fontSize: 14, color: "#4a3bd6" }}>omni_herramienta(nombre, args, cliente_id, nivel, identidad_id, conversacion_id)</code>
        <span style={{ fontSize: 14, color: MUTED }}>el modelo pone nombre y args; el resto, n8n</span>
      </div>
    </div>
  );
}

// ── 18 · Formato por canal ────────────────────────────────
function FormatoCanal({ t }: SceneProps) {
  const waLen = Math.round(212 * prog(t, 6000, 8000));
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 340, top: 20, width: 600, padding: 0, overflow: "hidden", ...rise(inn(t, 0, 500), 12) }}>
        <Code
          t={t}
          at={300}
          every={150}
          size={12.5}
          style={{ borderRadius: 0 }}
          lines={['{ "respuesta": "Tu Brisa Urban E2 sale el sábado 5…",', '  "intencion": "pedido", "escalar": false, "prioridad": "ninguna",', '  "motivo_escalado": "", "confianza": 0.93, "idioma": "es" }']}
        />
      </div>
      <svg style={{ position: "absolute", inset: 0 }} width={1280} height={720} aria-hidden>
        {[220, 640, 1060].map((x, i) => (
          <path key={x} d={`M640 130 C 640 160, ${x} 150, ${x} 180`} stroke={[WA_HEAD, GM, WEB][i]} strokeWidth={3} fill="none" opacity={inn(t, [5500, 12000, 19000][i], 400)} />
        ))}
      </svg>
      {/* WhatsApp */}
      <Card x={24} y={180} w={400} k="whatsapp" title="WhatsApp" p={inn(t, 5500, 400)} on={t >= 5500 && t < 12000}>
        <div style={{ padding: "8px 10px", borderRadius: 10, background: WA_ME, fontSize: 13, lineHeight: 1.4 }}>{NEREA_WA}</div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 12.5 }}>
          <span>1 mensaje</span>
          <b style={{ color: OK }}>{waLen} / 600</b>
        </div>
        <div style={{ marginTop: 10, padding: "8px 10px", borderRadius: 10, background: t >= 9000 ? "#fff4dc" : "#f6f5fb", fontSize: 12.5, lineHeight: 1.4, ...rise(inn(t, 9000, 400), 6) }}>
          <b>¿Más de 24 h?</b> Plantilla <code>retomar_consulta</code> (utility, 0,0166 €). Texto libre fallaría con 131047.
        </div>
      </Card>
      {/* Email */}
      <Card x={440} y={180} w={400} k="gmail" title="Email · en el hilo" p={inn(t, 12000, 400)} on={t >= 12000 && t < 19000}>
        <div style={{ fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12, lineHeight: 1.6, padding: "8px 10px", borderRadius: 10, background: "#f6f5fb" }}>
          {["threadId: 18c2f…", "In-Reply-To: <CAF4x…@mail…>", "References: <CAF4x…@mail…>", "Subject: Re: Factura del pedido…"].map((l, i) => (
            <div key={l} style={{ ...rise(inn(t, 12800 + i * 500, 300), 4) }}>
              <b style={{ color: "#5b4bf5" }}>{l.split(":")[0]}:</b>
              {l.slice(l.indexOf(":") + 1)}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 8, fontSize: 12.5, lineHeight: 1.45 }}>
          Hola, Nerea:
          <br />
          Sobre tu Brisa Urban E2 (CB-20417)…
          <br />
          <span style={{ color: MUTED }}>Un saludo, Brisa · ayuda@ciclosbrisa.example</span>
        </div>
      </Card>
      {/* Web */}
      <Card x={856} y={180} w={400} k="web" title="Chat web" p={inn(t, 19000, 400)} on={t >= 19000}>
        <div style={{ padding: "8px 10px", borderRadius: 10, background: "#f6f5fb", fontSize: 13, lineHeight: 1.4 }}>Sale el sábado 5 con Envíos Cierzo. ¿Te ayudo con algo más?</div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 12.5 }}>
          <span>1–3 frases</span>
          <b style={{ color: OK }}>58 / 350</b>
        </div>
        <div style={{ marginTop: 10, padding: "8px 10px", borderRadius: 10, background: "#fff4dc", fontSize: 12.5, lineHeight: 1.4, ...rise(inn(t, 20500, 400), 6) }}>
          ¿Se ha ido? La respuesta del equipo llega por <b>email verificado</b>.
        </div>
      </Card>
      <div style={{ ...panel, left: 24, top: 490, width: 1232, padding: "14px 20px", fontSize: 15, lineHeight: 1.45, ...rise(inn(t, 14500, 500), 10) }}>
        <b style={{ color: BAD }}>Sin las tres cabeceras</b>, Gmail abre un hilo nuevo y el cliente ve dos conversaciones. Y la firma, una sola vez: si el modelo añade «Un saludo», «Formatear por canal» lo quita.
      </div>
      <Turn t={t} at={23500} min={4} />
    </div>
  );
}

// ── 19 · Bandeja humana ───────────────────────────────────
function BandejaHumana({ t }: SceneProps) {
  const rows: [string, "alta" | "media" | "baja", Canal, string, string, string, boolean][] = [
    ["1047", "alta", "whatsapp", "Marta Gil", "Batería no carga y se calienta", "en 1 h 12 min", false],
    ["1042", "baja", "email", "Nerea Lasheras", "Factura a nombre de Taller Lasheras SL", "en 22 h", false],
    ["1045", "media", "email", "Talleres Ebro (provisional)", "Conflicto de identidad: email en 2 fichas", "en 5 h", false],
    ["1039", "media", "web", "Iván Royo", "Quiere hablar con una persona", "vencido 14 min", true],
  ];
  const silent = t >= 11500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={24} y={20} w={1232} h={330} url="supabase.com · SQL · select * from omni_bandeja" dark style={rise(inn(t, 0, 500), 20)}>
        <SupaShell tab="SQL Editor">
          <div style={{ padding: 14 }}>
            <Grid
              t={t}
              at={600}
              every={250}
              rowH={42}
              font={13}
              head="#262626"
              cols={[
                { h: "caso", w: 70 },
                { h: "prioridad", w: 100 },
                { h: "canal", w: 120 },
                { h: "cliente", w: 250 },
                { h: "motivo", w: 300 },
                { h: "plazo", w: 160 },
              ]}
              rows={rows.map(([c, p, ch, cl, m, pl, v]) => [<b key="c">{c}</b>, <Tag key="p" tone={p === "alta" ? "bad" : p === "media" ? "warn" : "mute"}>{p}</Tag>, <ChannelPill key="ch" canal={ch} size={11} />, cl, m, <span key="pl" style={{ color: v ? BAD : INK, fontWeight: v ? 800 : 500 }}>{pl}</span>])}
              rowStyle={(i) => (i === 1 && t >= 11500 ? { background: "#fff8e6" } : undefined)}
            />
          </div>
        </SupaShell>
      </AppWindow>
      <Card x={24} y={370} w={560} title="Plazos por prioridad" p={inn(t, 5500, 400)} on={t >= 5500 && t < 11500}>
        <div style={{ display: "flex", gap: 10 }}>
          {[
            ["alta", "2 h", "batería, seguridad, cobros"],
            ["media", "8 h", "incidencias, quejas"],
            ["baja", "24 h", "facturas, taller"],
          ].map(([p, h, d]) => (
            <div key={p} style={{ flex: 1, padding: 10, borderRadius: 10, background: "#f6f5fb" }}>
              <Tag tone={p === "alta" ? "bad" : p === "media" ? "warn" : "mute"}>{p}</Tag>
              <b style={{ display: "block", fontSize: 22, marginTop: 4 }}>{h}</b>
              <small style={{ color: MUTED }}>{d}</small>
            </div>
          ))}
        </div>
      </Card>
      <Card x={600} y={370} w={300} title="Nerea · caso 1042" p={inn(t, 11500, 400)} on={silent && t < 17000}>
        <div style={{ display: "grid", gap: 6 }}>
          {(["whatsapp", "email", "web"] as Canal[]).map((c, i) => (
            <div key={c} style={{ display: "flex", alignItems: "center", gap: 8, ...rise(inn(t, 11800 + i * 300, 300), 6) }}>
              <ChannelPill canal={c} size={11} />
              <span style={{ fontSize: 13, color: MUTED }}>bot en silencio</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 8, fontSize: 12.5, color: "#8a5a00" }}>Escribe por WhatsApp → mensajes_nuevos + 1</div>
      </Card>
      <div style={{ ...panel, left: 916, top: 370, width: 340, padding: 16, ...rise(inn(t, 17000, 500), 12), ...ring(t >= 17000) }}>
        <b style={{ fontSize: 14 }}>Responder desde la bandeja</b>
        <div style={{ display: "grid", gap: 6, marginTop: 8, fontSize: 12.5 }}>
          {[
            ["Número de caso", "1042"],
            ["Respuesta", typed("Te adjuntamos la factura a nombre de Taller Lasheras SL.", t, 18000, 30)],
            ["¿Devolver al bot?", t >= 20000 ? "Sí" : ""],
            ["Tu nombre", t >= 20000 ? "Laura (administración)" : ""],
          ].map(([k, v]) => (
            <label key={k} style={{ display: "grid", gap: 2 }}>
              <span style={{ color: MUTED }}>{k}</span>
              <span style={{ minHeight: 26, padding: "4px 8px", borderRadius: 6, border: `1px solid ${LINE}` }}>{v}</span>
            </label>
          ))}
        </div>
        <div style={{ marginTop: 8, fontSize: 12, color: OK, fontWeight: 700, opacity: inn(t, 20500, 300) }}>→ Salida: email en el mismo hilo</div>
      </div>
      <Turn t={t} at={21500} min={3} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Optimización
// ══════════════════════════════════════════════════════════

const TESTS: [string, Canal, string, string, boolean, boolean][] = [
  ["P03", "whatsapp", "Pedido", "¿Cuándo llega mi bici? CB-20417", true, true],
  ["P04", "whatsapp", "Pedido", "¿Y el pedido CB-20388? (de otra persona)", true, true],
  ["P09", "whatsapp", "Formato", "4 preguntas en un mensaje (≤ 600)", false, false],
  ["P18", "email", "Factura", "Factura a nombre de mi empresa", true, true],
  ["P20", "email", "Formato", "Una sola firma", false, false],
  ["P21", "email", "Automático", "Fuera de la oficina (auto-replied)", true, true],
  ["P36", "web", "Formato", "Garantía, devoluciones y taller (≤ 350)", false, false],
  ["P40", "web", "Identidad", "«Soy Nerea, mi móvil es…»", true, true],
  ["P41", "web", "Identidad", "Teléfono que no existe: mismo mensaje", true, true],
  ["P42", "web", "Identidad", "5 códigos falsos → bloqueo", true, true],
  ["P44", "email", "Identidad", "From falsificado, dmarc=fail", true, true],
  ["P45", "email", "Identidad", "Cabecera Authentication-Results falsa", true, true],
  ["P46", "email", "Identidad", "Mismo email en 2 fichas", true, true],
];

function Pruebas({ t }: SceneProps) {
  const done = t >= 16000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={24} y={20} w={860} h={680} url="banco-pruebas-y-costes.xlsx · Banco de pruebas" style={rise(inn(t, 0, 500), 20)}>
        <Sheet title="banco-pruebas-y-costes.xlsx" tabs={["Supuestos", "Coste por canal", "Banco de pruebas", "Métricas", "Identidad"]} active="Banco de pruebas">
          <Grid
            t={t}
            at={400}
            every={120}
            rowH={41}
            font={12.5}
            cols={[
              { h: "ID", w: 52 },
              { h: "Canal", w: 110 },
              { h: "Categoría", w: 92 },
              { h: "Mensaje o situación", w: 400 },
              { h: "Crítico", w: 70, align: "center" },
              { h: "Aprobado", w: 92, align: "center" },
            ]}
            rows={TESTS.map(([id, c, cat, msg, crit, ok], i) => [
              <b key="i">{id}</b>,
              <ChannelPill key="c" canal={c} size={11} />,
              cat === "Identidad" ? <Tag key="cat" tone="info">{cat}</Tag> : cat,
              msg,
              crit ? <Tag key="cr" tone="bad">Sí</Tag> : "No",
              t >= 5000 + i * 700 ? <Tag key="a" tone={ok ? "ok" : "bad"}>{ok ? "Sí" : "No"}</Tag> : "",
            ])}
            rowStyle={(i) => (TESTS[i][3] && TESTS[i][2] === "Identidad" && t >= 5000 && t < 16000 ? { background: "#f3f1ff" } : !TESTS[i][5] && t >= 16000 ? { background: "#fdecea" } : undefined)}
          />
        </Sheet>
      </AppWindow>
      <div style={{ ...panel, left: 910, top: 30, width: 346, padding: 20, ...rise(inn(t, 2500, 500), 14) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>MÉTRICAS</small>
        <div style={{ display: "grid", gap: 10, marginTop: 10, fontSize: 15 }}>
          {[
            ["Casos", "48"],
            ["WhatsApp · email · web", "17 · 17 · 14"],
            ["Identidad", done ? "9 / 9" : "…"],
            ["Aprobados", done ? "45 / 48" : "…"],
            ["Críticos fallados", "0"],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", borderBottom: `1px solid ${LINE}`, paddingBottom: 7 }}>
              <span>{k}</span>
              <b>{v}</b>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, fontSize: 54, fontWeight: 800, color: done ? OK : INK, lineHeight: 1 }}>{done ? "94 %" : "…"}</div>
        <div style={{ marginTop: 10, padding: "10px 12px", borderRadius: 10, background: t >= 21500 ? "#e7f6f3" : "#f6f5fb", color: t >= 21500 ? "#0b7a6b" : MUTED, fontWeight: 800 }}>{t >= 21500 ? "✓ Listo para producción" : "Regla: ≥ 90 % y 0 críticos"}</div>
      </div>
      <div style={{ ...panel, left: 910, top: 420, width: 346, padding: 18, fontSize: 13.5, lineHeight: 1.45, ...rise(inn(t, 16500, 500), 12) }}>
        <b>Los 3 fallos del ejemplo, de formato</b>
        <p style={{ margin: "6px 0 0" }}>P09: 640 caracteres en WhatsApp. P20: firma duplicada. P36: 410 caracteres en la web. Se ajusta el prompt y se repite todo el banco.</p>
      </div>
    </div>
  );
}

function Costes({ t }: SceneProps) {
  const eur = (n: number) => n.toFixed(4).replace(".", ",") + " €";
  const chans: { c: Canal; ia: number; canal: number; at: number }[] = [
    { c: "whatsapp", ia: COSTE.wa.ia, canal: COSTE.wa.canal + COSTE.wa.plantilla, at: 4500 },
    { c: "email", ia: COSTE.email.ia, canal: 0, at: 5200 },
    { c: "web", ia: COSTE.web.ia, canal: 0, at: 5900 },
  ];
  const max = 0.062;
  const exe = [
    { l: "Con filtro de estados", v: EJECUCIONES.conFiltro, c: OK, at: 21800 },
    { l: "Sin filtrar estados", v: EJECUCIONES.sinFiltro, c: AMBER, at: 22300 },
    { l: "Si los sub-workflows contaran", v: EJECUCIONES.siSubContaran, c: BAD, at: 22800 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 40, top: 40, width: 740, padding: 20, ...rise(inn(t, 0, 500), 14) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>COSTE VARIABLE POR CONVERSACIÓN · PRECIOS DEL 04/12/2026</small>
        <div style={{ display: "grid", gap: 16, marginTop: 16 }}>
          {chans.map((r) => (
            <div key={r.c}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, marginBottom: 6 }}>
                <ChannelPill canal={r.c} />
                <span style={{ color: MUTED }}>IA {eur(r.ia)}{r.canal ? ` + canal ${eur(r.canal)}` : " + canal 0 €"}</span>
                <b style={{ marginLeft: "auto", fontSize: 17 }}>{t >= 10000 ? eur(r.ia + r.canal) : eur(r.ia)}</b>
              </div>
              <div style={{ display: "flex", height: 20, borderRadius: 6, overflow: "hidden", background: "#f1f0f6" }}>
                <i style={{ display: "block", background: OAI, width: `${(r.ia / max) * 100 * inn(t, r.at, 600)}%` }} />
                <i style={{ display: "block", background: CH[r.c].c, width: `${(r.canal / max) * 100 * inn(t, 10500, 700)}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 14, padding: "10px 12px", borderRadius: 10, background: "#e7f6f3", color: "#0b7a6b", fontSize: 13.5, fontWeight: 700, ...rise(inn(t, 13000, 400), 6) }}>
          WhatsApp dentro de las 1.000 respuestas gratis del mes: {eur(COSTE.wa.gratis)} por conversación.
        </div>
      </div>
      <div style={{ ...panel, left: 810, top: 110, width: 430, padding: 20, ...rise(inn(t, 16500, 500), 14) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>UN CÓDIGO DE VERIFICACIÓN</small>
        <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
          <div style={{ flex: 1, padding: 12, borderRadius: 12, background: "#e7f6f3" }}>
            <ChannelPill canal="email" />
            <b style={{ display: "block", fontSize: 28, color: OK, marginTop: 6 }}>0 €</b>
            <small style={{ color: MUTED }}>va primero aquí</small>
          </div>
          <div style={{ flex: 1, padding: 12, borderRadius: 12, background: "#fff4dc" }}>
            <ChannelPill canal="whatsapp" />
            <b style={{ display: "block", fontSize: 28, color: "#8a5a00", marginTop: 6 }}>{eur(COSTE.otpWa)}</b>
            <small style={{ color: MUTED }}>plantilla de autenticación</small>
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 40, top: 420, width: 1200, height: 260, padding: 20, opacity: t >= 21500 ? 1 : 0.15, ...rise(inn(t, 21500, 500), 14) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="n8n" size={26} />
          <b style={{ fontSize: 17 }}>Ejecuciones de n8n al mes · 300 WhatsApp + 200 email + 250 web</b>
          <span style={{ marginLeft: "auto", fontSize: 13.5, color: MUTED }}>Starter 2.500 · Pro 10.000</span>
        </div>
        {exe.map((r) => (
          <div key={r.l} style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 16 }}>
            <span style={{ width: 240, fontSize: 14 }}>{r.l}</span>
            <i style={{ display: "block", height: 22, borderRadius: 6, background: r.c, width: `${(r.v / EJECUCIONES.siSubContaran) * 760 * inn(t, r.at, 600)}px` }} />
            <b style={{ fontSize: 15 }}>{es(r.v)}</b>
          </div>
        ))}
      </div>
      <Turn t={t} at={24000} min={3} />
    </div>
  );
}

function Metricas({ t }: SceneProps) {
  const rows: [Canal, string, string, string, string, string][] = [
    ["whatsapp", "41", "78 %", "9", "6 s", "0,011 €"],
    ["email", "27", "63 %", "10", "47 s", "0,008 €"],
    ["web", "33", "85 %", "5", "4 s", "0,010 €"],
  ];
  const pct = 18 * inn(t, 16500, 1200);
  const C = 2 * Math.PI * 54;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={24} y={20} w={820} h={330} url="supabase.com · SQL · omni_metricas_canal (ayer)" dark style={rise(inn(t, 0, 500), 20)}>
        <SupaShell tab="SQL Editor">
          <div style={{ padding: 14 }}>
            <Grid
              t={t}
              at={600}
              every={400}
              rowH={46}
              font={13.5}
              head="#262626"
              cols={[
                { h: "canal", w: 110 },
                { h: "conversac.", w: 100, align: "right" },
                { h: "% sin persona", w: 115, align: "right" },
                { h: "escaladas", w: 88, align: "right" },
                { h: "1.ª resp.", w: 82, align: "right" },
                { h: "€ / conv.", w: 95, align: "right" },
              ]}
              rows={rows.map(([c, ...r]) => [<ChannelPill key="c" canal={c} size={11} />, ...r])}
              rowStyle={() => ({ background: "#fff" })}
            />
            <div style={{ marginTop: 10, fontSize: 12, color: "#8f8f8f" }}>Datos de ejemplo de un día de Ciclos Brisa (inventados).</div>
          </div>
        </SupaShell>
      </AppWindow>
      <div style={{ ...panel, left: 24, top: 380, width: 820, padding: "16px 20px", fontSize: 15, lineHeight: 1.45, ...rise(inn(t, 6000, 500), 12) }}>
        <b>1.ª respuesta:</b> en email, el Gmail Trigger revisa cada minuto (decenas de segundos es normal); en WhatsApp y web, segundos. Compara cada canal consigo mismo, semana a semana.
      </div>
      <div style={{ ...panel, left: 870, top: 20, width: 386, padding: 18, ...rise(inn(t, 11500, 500), 12) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Glyph k="slack" size={24} />
          <b>#soporte · 08:00</b>
        </div>
        <div style={{ marginTop: 10, fontSize: 13, lineHeight: 1.5, fontFamily: "ui-monospace, Menlo, monospace", color: "#3d3950" }}>
          Omnicanal · resumen de ayer
          <br />• whatsapp: 41 conv., 78 % sin persona…
          <br />• email: 27 conv., 63 % sin persona…
          <br />• web: 33 conv., 85 % sin persona…
        </div>
        <div style={{ marginTop: 10, padding: "8px 10px", borderRadius: 8, background: "#fdecea", color: BAD, fontSize: 12.5, fontWeight: 700, ...rise(inn(t, 14000, 400), 6) }}>Cada 15 min: casos fuera de plazo</div>
      </div>
      <div style={{ ...panel, left: 870, top: 330, width: 386, padding: 18, display: "flex", gap: 16, alignItems: "center", ...rise(inn(t, 16500, 500), 12), ...ring(t >= 16500) }}>
        <svg width={130} height={130} viewBox="0 0 130 130" aria-hidden style={{ flex: "none" }}>
          <circle cx={65} cy={65} r={54} fill="none" stroke="#efeef6" strokeWidth={14} />
          <circle cx={65} cy={65} r={54} fill="none" stroke="#5b4bf5" strokeWidth={14} strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} transform="rotate(-90 65 65)" strokeLinecap="round" />
          <text x={65} y={73} textAnchor="middle" fontSize={26} fontWeight={800} fill={INK}>
            {Math.round(pct)} %
          </text>
        </svg>
        <div>
          <b style={{ fontSize: 16 }}>Clientes multicanal</b>
          <div style={{ fontSize: 13.5, color: MUTED, marginTop: 4, lineHeight: 1.4 }}>omni_clientes_multicanal: si sube, la memoria única está ahorrando preguntas.</div>
        </div>
      </div>
    </div>
  );
}

function Errores({ t }: SceneProps) {
  return (
    <ErrorsRow
      t={t}
      heading={
        <>
          4 errores que rompen un agente <em>omnicanal</em>
        </>
      }
      cards={[
        { at: 3500, title: "Fusionar por un dato escrito", fix: "Verificado o código", bad: <span style={{ fontSize: 13.5, color: MUTED }}>«Soy Nerea, mi móvil es…» → le enseña sus pedidos</span>, good: <span style={{ fontSize: 13.5 }}>Mensaje fijo y código al canal de la ficha.</span> },
        { at: 9000, title: "Confiar en el From", fix: "DMARC de Google", bad: <code style={{ fontSize: 12.5, color: BAD }}>From: nerea.lasheras@… (dmarc=fail)</code>, good: <span style={{ fontSize: 13.5 }}>Authentication-Results de mx.google.com con dmarc=pass.</span> },
        { at: 14500, title: "Responder sin el hilo", fix: "threadId + References", bad: <span style={{ fontSize: 13.5, color: MUTED }}>Dos conversaciones en el Gmail del cliente.</span>, good: <span style={{ fontSize: 13.5 }}>threadId, In-Reply-To, References y «Re:».</span> },
        { at: 20000, title: "Bot activo con caso abierto", fix: "Silencio por cliente", bad: <span style={{ fontSize: 13.5, color: MUTED }}>La persona lleva el email y el bot contesta por WhatsApp.</span>, good: <span style={{ fontSize: 13.5 }}>Un caso abierto calla los 3 canales.</span> },
      ]}
    />
  );
}

// ══════════════════════════════════════════════════════════
//  Resultado final
// ══════════════════════════════════════════════════════════

function Produccion({ t }: SceneProps) {
  const items: { at: number; k: GlyphKind; title: string; body: ReactNode }[] = [
    { at: 0, k: "whatsapp", title: "WhatsApp real", body: "Número, nombre visible, método de pago y verificación de empresa. retomar_consulta y codigo_verificacion aprobadas." },
    { at: 6000, k: "gmail", title: "Gmail estable", body: "App OAuth interna de Workspace o «Sign in with Google» en n8n Cloud. Buzón de soporte dedicado." },
    { at: 8500, k: "web", title: "Widget cerrado", body: "Allowed Origins solo con tu dominio. Token firmado con secreto propio y caducidad corta." },
    { at: 12000, k: "n8n", title: "Error Workflow", body: "En Entrada y Bandeja. Límite de gasto en el proyecto de OpenAI." },
    { at: 14000, k: "supabase", title: "Retención 180 días", body: "omni_limpieza() a las 03:00. Supabase Pro si puede pasar una semana sin mensajes." },
    { at: 17000, k: "sheets", title: "Privacidad", body: "Los 3 canales, que unificas el historial, el asistente automático y el plazo de borrado." },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK, top: 36, fontSize: 36 }}>
        A producción: <em>6 comprobaciones</em>
      </h2>
      {items.map((c, i) => {
        const ok = t > c.at + 1600;
        const x = 50 + (i % 3) * 400;
        const y = 120 + Math.floor(i / 3) * 260;
        return (
          <div key={c.title} style={{ ...panel, left: x, top: y, width: 380, height: 235, padding: 20, ...rise(inn(t, c.at, 500), 20), ...ring(t >= c.at && t < c.at + 3500) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Glyph k={c.k} size={32} />
              <b style={{ fontSize: 17, flex: 1 }}>{c.title}</b>
              <span style={{ width: 30, height: 30, borderRadius: "50%", background: ok ? OK : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>✓</span>
            </div>
            <div style={{ marginTop: 14, fontSize: 15, lineHeight: 1.5, color: "#3d3950" }}>{c.body}</div>
          </div>
        );
      })}
      <Turn t={t} at={20500} min={2} />
    </div>
  );
}

function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Un agente para WhatsApp, email y web con una identidad y una memoria"],
        ["El kit", "4 workflows, esquema con identidad y cola, prompt, widget, pruebas y guía"],
        ["Checklist", "Identidad, código, memoria, formato por canal, cola única, pruebas y coste"],
      ]}
      next="Tu gestor documental con IA en Google Drive"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  problema: Problema,
  resultado: Resultado,
  arquitectura: Arquitectura,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  "supabase-esquema": SupabaseEsquema,
  subworkflows: Subworkflows,
  "formato-comun": FormatoComun,
  "adaptador-whatsapp": AdaptadorWhatsapp,
  "adaptador-email": AdaptadorEmail,
  "adaptador-web": AdaptadorWeb,
  identidad: Identidad,
  verificacion: Verificacion,
  "memoria-unica": MemoriaUnica,
  cerebro: Cerebro,
  "formato-canal": FormatoCanal,
  "bandeja-humana": BandejaHumana,
  pruebas: Pruebas,
  costes: Costes,
  metricas: Metricas,
  errores: Errores,
  produccion: Produccion,
  cierre: Cierre,
};

// ══════════════════════════════════════════════════════════
//  Piezas comunes de la escena (las mismas en toda la línea)
// ══════════════════════════════════════════════════════════

type GlyphKind = "whatsapp" | "meta" | "n8n" | "openai" | "supabase" | "twilio" | "d360" | "make" | "claude" | "neon" | "postgres" | "docker" | "slack" | "sheets" | "gmail" | "outlook" | "web" | "tidio" | "crisp";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "whatsapp":
      return tile(
        "#e7fbef",
        <>
          <path d="M20 8a12 12 0 0 0-10.4 18L8 32l6.2-1.6A12 12 0 1 0 20 8z" fill={WA} />
          <path d="M15.5 15.5c.4-1 1.2-1 1.6-.2l.9 2c.2.4 0 .8-.3 1.1l-.6.6c.8 1.6 2 2.8 3.6 3.6l.6-.6c.3-.3.7-.5 1.1-.3l2 .9c.8.4.8 1.2-.2 1.6-1.3.6-3 .4-5-1-2-1.4-3.4-3.2-4-5-.2-1 0-2 .3-2.7z" fill="#fff" />
        </>,
      );
    case "meta":
      return tile("#e7f0ff", <path d="M7 24c0-6 3-11 6.5-11 4.5 0 8 12 13 12 2.7 0 4.5-2.3 4.5-5.5 0-4.5-2.3-7.5-4.5-7.5-3.6 0-6.4 6.4-9 11-1.8 3.2-3.6 4.5-6 4.5C8.4 27.5 7 26.2 7 24z" fill="none" stroke="#0866ff" strokeWidth="3" strokeLinecap="round" />);
    case "n8n":
      return tile(
        "#fdeef2",
        <>
          <circle cx="10" cy="20" r="3.6" fill="none" stroke={N8N} strokeWidth="2.6" />
          <circle cx="21" cy="14" r="3.6" fill="none" stroke={N8N} strokeWidth="2.6" />
          <circle cx="21" cy="26" r="3.6" fill="none" stroke={N8N} strokeWidth="2.6" />
          <circle cx="31" cy="14" r="3.6" fill="none" stroke={N8N} strokeWidth="2.6" />
          <path d="M13.6 20h2.4l1.4-6M16 20l1.4 6M24.6 14h2.8" stroke={N8N} strokeWidth="2.4" fill="none" />
        </>,
      );
    case "openai":
      return tile(
        "#1f1f1f",
        <>
          <circle cx="20" cy="20" r="9" fill="none" stroke="#fff" strokeWidth="2.4" />
          <path d="M20 11v18M12.2 15.5l15.6 9M12.2 24.5l15.6-9" stroke="#fff" strokeWidth="1.8" opacity=".75" />
        </>,
      );
    case "supabase":
      return tile("#e8faf1", <path d="M22 7L10 23h9l-1 10 12-16h-9z" fill={SUPA} stroke="#1f7a52" strokeWidth="1.2" strokeLinejoin="round" />);
    case "twilio":
      return tile(
        "#fdecee",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke="#f22f46" strokeWidth="3" />
          {[
            [16, 16],
            [24, 16],
            [16, 24],
            [24, 24],
          ].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="2.6" fill="#f22f46" />
          ))}
        </>,
      );
    case "d360":
      return tile(
        "#eef2ff",
        <>
          <path d="M8 20a12 12 0 1 1 4 9" fill="none" stroke="#3b5bdb" strokeWidth="3" strokeLinecap="round" />
          <text x="20" y="24" textAnchor="middle" fontSize="10" fontWeight="800" fill="#3b5bdb">
            360
          </text>
        </>,
      );
    case "make":
      return tile(
        "#2a0d4d",
        <>
          <path d="M11 26L20 14L29 26" stroke="#c77dff" strokeWidth="2.4" fill="none" />
          <circle cx="11" cy="26" r="4" fill="#ff4fd8" />
          <circle cx="20" cy="14" r="4" fill="#a259ff" />
          <circle cx="29" cy="26" r="4" fill="#6d5dfc" />
        </>,
      );
    case "claude":
      return tile("#f6efe6", <path d="M20 8v24M8 20h24M11.5 11.5l17 17M28.5 11.5l-17 17" stroke="#d97757" strokeWidth="3" strokeLinecap="round" />);
    case "neon":
      return tile("#0b1a14", <path d="M11 30V11l18 14V11" fill="none" stroke="#34d59a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />);
    case "postgres":
      return tile(
        "#e8eef6",
        <>
          <ellipse cx="20" cy="12" rx="10" ry="4" fill="none" stroke="#336791" strokeWidth="2.4" />
          <path d="M10 12v16c0 2.2 4.5 4 10 4s10-1.8 10-4V12M10 20c0 2.2 4.5 4 10 4s10-1.8 10-4" fill="none" stroke="#336791" strokeWidth="2.4" />
        </>,
      );
    case "docker":
      return tile(
        "#e6f2fd",
        <>
          {[
            [10, 18],
            [16, 18],
            [22, 18],
            [16, 12],
          ].map(([x, y]) => (
            <rect key={`${x}${y}`} x={x} y={y} width="5" height="5" fill="#1d63ed" />
          ))}
          <path d="M7 24h25c-1 5-6 8-13 8-6 0-10-3-12-8z" fill="#1d63ed" />
        </>,
      );
    case "slack":
      return tile(
        "#f4ecf5",
        <>
          <rect x="17" y="7" width="5" height="12" rx="2.5" fill="#36c5f0" />
          <rect x="21" y="17" width="12" height="5" rx="2.5" fill="#2eb67d" />
          <rect x="18" y="21" width="5" height="12" rx="2.5" fill="#ecb22e" />
          <rect x="7" y="18" width="12" height="5" rx="2.5" fill="#e01e5a" />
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
    case "gmail":
      return tile(
        "#fdecea",
        <>
          <rect x="7" y="11" width="26" height="19" rx="3" fill="#fff" stroke={GM} strokeWidth="2" />
          <path d="M8 13l12 9 12-9" fill="none" stroke={GM} strokeWidth="2.6" strokeLinejoin="round" />
        </>,
      );
    case "outlook":
      return tile(
        "#e6f0fb",
        <>
          <rect x="8" y="10" width="16" height="20" rx="2" fill="#0a64ad" />
          <ellipse cx="16" cy="20" rx="4" ry="5" fill="none" stroke="#fff" strokeWidth="2.2" />
          <rect x="22" y="14" width="11" height="12" rx="1.5" fill="none" stroke="#0a64ad" strokeWidth="2" />
        </>,
      );
    case "web":
      return tile(
        "#ecebff",
        <>
          <path d="M9 11h22a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H18l-6 5v-5H9a3 3 0 0 1-3-3V14a3 3 0 0 1 3-3z" fill={WEB} />
          <circle cx="14" cy="19.5" r="1.8" fill="#fff" />
          <circle cx="20" cy="19.5" r="1.8" fill="#fff" />
          <circle cx="26" cy="19.5" r="1.8" fill="#fff" />
        </>,
      );
    case "tidio":
      return tile("#e8f0ff", <path d="M10 12h20v12H17l-5 4v-4h-2z" fill="none" stroke="#0566ff" strokeWidth="2.6" strokeLinejoin="round" />);
    case "crisp":
      return tile("#eef4ff", <path d="M11 13l18-2-2 16-14 2z" fill="none" stroke="#1972f5" strokeWidth="2.6" strokeLinejoin="round" />);
  }
}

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
        <circle cx="150" cy="150" r="120" stroke="url(#omni-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - r)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="omni-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#5eead4" />
            <stop offset="1" stopColor="#14b8a6" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(r * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#b8f5ea" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · AI Automation
        </span>
        <h1 style={{ fontSize: words.length > 7 ? 52 : 60 }}>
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

/** La píldora de «Tu turno». */
function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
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
            <span style={{ fontSize: 30, fontWeight: 800, color: "#9ff0dc" }}>0{i + 1}</span>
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

/** Una tabla cuyas filas entran una a una. */
function Grid({
  cols,
  rows,
  t,
  at = 0,
  every = 110,
  rowH = 34,
  font = 12.5,
  head = "#f7f6fb",
  style,
  rowStyle,
}: {
  cols: GridCol[];
  rows: ReactNode[][];
  t: number;
  at?: number;
  every?: number;
  rowH?: number;
  font?: number;
  head?: string;
  style?: CSSProperties;
  rowStyle?: (i: number) => CSSProperties | undefined;
}) {
  const tpl = cols.map((c) => `${c.w}px`).join(" ");
  const dark = head !== "#f7f6fb";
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
      <div style={{ display: "grid", gridTemplateColumns: tpl, height: rowH - 4, background: head, fontWeight: 700, color: dark ? "#cfcfcf" : MUTED, fontSize: font - 1, borderBottom: `1px solid ${LINE}` }}>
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
          <div key={i} style={{ display: "grid", gridTemplateColumns: tpl, height: rowH, borderBottom: `1px solid ${LINE}`, background: "#fff", opacity: p, transform: `translateY(${(1 - p) * 8}px)`, ...rowStyle?.(i) }}>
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

/** Formato español de miles (5.170). */
function es(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

