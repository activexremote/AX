"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, typed, typingDone, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { SLACK_SETUP } from "@/lib/challenges/videos/gestion-empresa-remota";

// ══════════════════════════════════════════════════════════
//  Challenge 20 · Crea tu sistema de gestión de una empresa remota (PRO)
//  Las 21 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/gestion-empresa-remota.ts: los instantes de aquí van
//  atados a esos subtítulos.
//
//  Notion, Slack, Loom, Zapier y la hoja de cálculo se dibujan con trazo
//  propio y genérico: sin logotipos, sin colores de marca y sin capturas.
//  «Ruta Norte», su equipo y sus cifras son un ejemplo inventado; las cifras
//  de la hoja son las que calcula coste-reuniones-y-solape.xlsx del kit.
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#e9e9e7";
const VIOLET = "#5b4bf5";
const AMBER = "#d97706";
const TEAL = "#0f9d8a";
const CORAL = "#e4462f";
const SIDE = "#25223a";
const SHEET = "#1f8f5a";

// ── Utilidades ────────────────────────────────────────────
function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

function H({ t, children, top = 34 }: { t: number; children: ReactNode; top?: number }) {
  return (
    <h2 className="axr-vs__h" style={{ top, fontSize: 38, ...rise(inn(t, 0)) }}>
      {children}
    </h2>
  );
}

function Chip({ tone, children, style }: { tone: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 8px", borderRadius: 6, background: `${tone}1f`, color: tone, fontWeight: 700, fontSize: 12, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

function Pill({ children, tone = VIOLET, style }: { children: ReactNode; tone?: string; style?: CSSProperties }) {
  return <span style={{ display: "inline-block", padding: "8px 16px", borderRadius: 999, background: tone, color: "#fff", fontWeight: 800, fontSize: 16, ...style }}>{children}</span>;
}

// ── El equipo del ejemplo ─────────────────────────────────
type Person = { name: string; first: string; role: string; city: string; utc: number; dst: boolean; color: string };
const TEAM: Person[] = [
  { name: "Lucía Marín", first: "Lucía", role: "Dirección", city: "Madrid", utc: 1, dst: true, color: "#7b5cff" },
  { name: "Íñigo Larra", first: "Íñigo", role: "Marketing", city: "Madrid", utc: 1, dst: true, color: CORAL },
  { name: "Duarte Silva", first: "Duarte", role: "Operaciones", city: "Lisboa", utc: 0, dst: true, color: TEAL },
  { name: "Camila Rojas", first: "Camila", role: "Diseño de viajes", city: "Bogotá", utc: -5, dst: false, color: AMBER },
  { name: "Andrés Pineda", first: "Andrés", role: "Diseño de viajes", city: "Bogotá", utc: -5, dst: false, color: "#1a73e8" },
  { name: "Mariana Gómez", first: "Mariana", role: "Ventas y atención", city: "Ciudad de México", utc: -6, dst: false, color: "#9334e6" },
];
const P = (first: string) => TEAM.find((p) => p.first === first)!;

function Avatar({ who, size = 24 }: { who: Person; size?: number }) {
  return (
    <span style={{ display: "inline-grid", placeItems: "center", width: size, height: size, borderRadius: "50%", background: who.color, color: "#fff", fontWeight: 800, fontSize: size * 0.42, flex: "none" }}>
      {who.first[0]}
    </span>
  );
}

// ── Iconos propios (no son logotipos) ─────────────────────
function PagesGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="6" y="4" width="28" height="32" rx="5" fill="#fff" stroke={INK} strokeWidth="2.2" />
      <path d="M12 12h16M12 18h16M12 24h10" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <rect x="22" y="23" width="8" height="8" rx="2" fill={AMBER} />
    </svg>
  );
}
function ChatGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="4" y="4" width="32" height="32" rx="10" fill={SIDE} />
      <path d="M16 11l-3 18M26 11l-3 18M11 17h18M10 24h18" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
function VideoGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <circle cx="20" cy="20" r="16" fill="#efeaff" stroke={VIOLET} strokeWidth="2.2" />
      <circle cx="20" cy="20" r="6" fill={VIOLET} />
    </svg>
  );
}
function FlowGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="4" y="4" width="32" height="32" rx="9" fill="#fff1e6" stroke={CORAL} strokeWidth="2" />
      <path d="M22 8l-9 14h8l-3 10 10-15h-8z" fill={CORAL} />
    </svg>
  );
}
function GridGlyph({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="6" y="4" width="28" height="32" rx="4" fill="#e8f6ee" stroke={SHEET} strokeWidth="2" />
      <path d="M6 14h28M6 22h28M6 30h28M17 4v32M26 4v32" stroke={SHEET} strokeWidth="1.4" />
    </svg>
  );
}
function BoardGlyph({ size = 40, tone }: { size?: number; tone: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="4" y="4" width="32" height="32" rx="9" fill={`${tone}22`} stroke={tone} strokeWidth="2" />
      <rect x="10" y="11" width="6" height="18" rx="2" fill={tone} />
      <rect x="18" y="11" width="6" height="12" rx="2" fill={tone} opacity=".7" />
      <rect x="26" y="11" width="6" height="8" rx="2" fill={tone} opacity=".45" />
    </svg>
  );
}

// ── Notion (recreación genérica) ──────────────────────────
const PAGES = ["Ruta Norte OS", "Tareas", "Objetivos", "Reuniones", "Decisiones", "Rituales", "Cómo trabajamos"];

function PagesShell({ crumb, active, children, pages = PAGES, pagesShown = 99 }: { crumb: string; active: string; children: ReactNode; pages?: string[]; pagesShown?: number }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: INK, fontSize: 14 }}>
      <aside style={{ width: 190, flex: "none", padding: "14px 10px", background: "#f7f7f5", display: "grid", alignContent: "start", gap: 3 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 8px", fontWeight: 700 }}>
          <span style={{ width: 20, height: 20, borderRadius: 5, background: INK, color: "#fff", display: "grid", placeItems: "center", fontSize: 11 }}>R</span>
          Ruta Norte
        </span>
        <small style={{ color: "#8a8597", padding: "10px 8px 4px" }}>Espacio del equipo</small>
        {pages.slice(0, pagesShown).map((p, i) => (
          <span key={p} style={{ padding: "5px 8px", paddingLeft: i === 0 ? 8 : 22, borderRadius: 6, background: p === active ? "#ebebea" : undefined, fontWeight: p === active ? 700 : 500, color: "#37352f", fontSize: 13 }}>
            {i === 0 ? "▾ " : ""}
            {p}
          </span>
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <div style={{ height: 36, display: "flex", alignItems: "center", padding: "0 18px", color: "#8a8597", fontSize: 12 }}>{crumb}</div>
        <div style={{ padding: "4px 36px 0" }}>{children}</div>
      </div>
    </div>
  );
}

function PageTitle({ children, size = 28 }: { children: ReactNode; size?: number }) {
  return <h1 style={{ margin: "4px 0 12px", fontSize: size, fontWeight: 800, letterSpacing: "-0.02em" }}>{children}</h1>;
}

function Tabs({ items, active }: { items: string[]; active: string }) {
  return (
    <div style={{ display: "flex", gap: 14, borderBottom: `1px solid ${LINE}`, marginBottom: 12, fontSize: 13 }}>
      {items.map((x) => (
        <span key={x} style={{ padding: "6px 2px", borderBottom: x === active ? `2px solid ${INK}` : "2px solid transparent", fontWeight: x === active ? 700 : 500, color: x === active ? INK : MUTED }}>
          {x}
        </span>
      ))}
    </div>
  );
}

type Task = { k: string; who: string; due: string; col: 0 | 1 | 2 | 3; prio?: "Alta" | "Media" | "Baja"; late?: boolean };
const COLS = ["Por hacer", "En curso", "En revisión", "Hecho"];
const COL_TONE = ["#9a98ad", AMBER, VIOLET, TEAL];
const TASKS: Task[] = [
  { k: "Reservar 4×4 y cabañas · Islandia", who: "Duarte", due: "18 ene.", col: 0, prio: "Alta" },
  { k: "FAQ de #ayuda → manual", who: "Íñigo", due: "20 ene.", col: 0, prio: "Baja" },
  { k: "Configurar aviso de decisiones", who: "Duarte", due: "13 ene.", col: 0, prio: "Media", late: true },
  { k: "Propuesta Islandia · familia Ortega", who: "Camila", due: "14 ene.", col: 1, prio: "Alta" },
  { k: "Seguimiento de 12 propuestas", who: "Mariana", due: "16 ene.", col: 1, prio: "Alta" },
  { k: "Encuesta post-viaje con NPS", who: "Mariana", due: "19 ene.", col: 1, prio: "Media" },
  { k: "Itinerario Japón primavera · v2", who: "Andrés", due: "15 ene.", col: 2, prio: "Media" },
  { k: "Plantilla de propuesta en 48 h", who: "Camila", due: "12 ene.", col: 3, prio: "Media" },
  { k: "Revisar anticipo de reserva", who: "Lucía", due: "13 ene.", col: 3, prio: "Alta" },
];

function TaskCard({ task, style, hl, compact }: { task: Task; style?: CSSProperties; hl?: boolean; compact?: boolean }) {
  const p = P(task.who);
  return (
    <div style={{ padding: compact ? "7px 9px" : "8px 10px", borderRadius: 8, background: "#fff", border: `1px solid ${hl ? AMBER : LINE}`, boxShadow: hl ? `0 0 0 3px ${AMBER}44` : "0 1px 2px rgba(0,0,0,.06)", display: "grid", gap: 5, fontSize: 12.5, ...style }}>
      <b style={{ lineHeight: 1.25 }}>{task.k}</b>
      <span style={{ display: "flex", alignItems: "center", gap: 6, color: MUTED, fontSize: 11.5, flexWrap: "wrap" }}>
        <Avatar who={p} size={16} /> {p.first} · {task.due}
        {task.late && <Chip tone={CORAL}>⚠ Vencida</Chip>}
      </span>
    </div>
  );
}

// ── Slack (recreación genérica) ───────────────────────────
const CHANNELS = ["anuncios", "general", "urgente", "proy-islandia", "proy-japon", "ops-proveedores", "ayuda", "decisiones", "cafe"];

function ChatShell({ channels = CHANNELS, active, children, shown = 99, header, side = 190 }: { channels?: string[]; active: string; children: ReactNode; shown?: number; header?: ReactNode; side?: number }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: INK, fontSize: 14 }}>
      <aside style={{ width: side, flex: "none", padding: "14px 10px", background: SIDE, color: "#d6d3e6", display: "grid", alignContent: "start", gap: 2 }}>
        <b style={{ color: "#fff", padding: "4px 8px 12px" }}>Ruta Norte</b>
        <small style={{ padding: "4px 8px", color: "#a19dba" }}>Canales</small>
        {channels.slice(0, shown).map((c) => (
          <span key={c} style={{ padding: "4px 8px", borderRadius: 6, background: c === active ? "#4b45a0" : undefined, color: c === active ? "#fff" : undefined, fontWeight: c === active ? 700 : 500, fontSize: 13 }}>
            # {c}
          </span>
        ))}
      </aside>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ height: 42, display: "flex", alignItems: "center", gap: 10, padding: "0 16px", borderBottom: "1px solid #ececf0", fontWeight: 800 }}>
          # {active}
          {header}
        </div>
        <div style={{ flex: 1, padding: "12px 16px", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", alignContent: "start", gap: 10, overflow: "hidden", position: "relative" }}>{children}</div>
      </div>
    </div>
  );
}

function Msg({ who, name, color, time, children, style }: { who?: Person; name?: string; color?: string; time: string; children: ReactNode; style?: CSSProperties }) {
  const n = who ? who.first : name ?? "";
  return (
    <div style={{ display: "flex", gap: 10, minWidth: 0, ...style }}>
      {who ? (
        <Avatar who={who} size={30} />
      ) : (
        <span style={{ width: 30, height: 30, borderRadius: 8, background: color ?? "#8a8597", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13, flex: "none" }}>{n[0]}</span>
      )}
      <div style={{ display: "grid", gap: 2, minWidth: 0 }}>
        <span>
          <b>{n}</b> <small style={{ color: "#8a8597" }}>{time}</small>
        </span>
        <div style={{ lineHeight: 1.4, fontSize: 13.5 }}>{children}</div>
      </div>
    </div>
  );
}

// ── Hoja de cálculo (recreación genérica) ─────────────────
function SheetShell({ tabs, active, formula, cell, children }: { tabs: string[]; active: string; formula: string; cell: string; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#fff", color: INK, fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 10px", borderBottom: `1px solid ${LINE}`, fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 12 }}>
        <span style={{ width: 54, padding: "3px 6px", border: `1px solid ${LINE}`, borderRadius: 4, textAlign: "center", fontWeight: 700 }}>{cell}</span>
        <i style={{ fontStyle: "normal", color: MUTED }}>fx</i>
        <span style={{ flex: 1, padding: "3px 8px", border: `1px solid ${LINE}`, borderRadius: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{formula}</span>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
      <div style={{ display: "flex", gap: 2, padding: "4px 10px", borderTop: `1px solid ${LINE}`, background: "#f7f7f5", fontSize: 12 }}>
        {tabs.map((x) => (
          <span key={x} style={{ padding: "4px 12px", borderRadius: 4, background: x === active ? "#fff" : undefined, color: x === active ? SHEET : MUTED, fontWeight: x === active ? 800 : 500, boxShadow: x === active ? "0 1px 2px rgba(0,0,0,.1)" : undefined }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

function Grid({ cols, rows, widths, headTone = "#f1f0f6", style, bg }: { cols: ReactNode[]; rows: ReactNode[][]; widths: number[]; headTone?: string; style?: CSSProperties; bg?: (ri: number, ci: number) => string | undefined }) {
  const tpl = widths.map((w) => `${w}px`).join(" ");
  return (
    <div style={{ display: "grid", fontSize: 12.5, ...style }}>
      <div style={{ display: "grid", gridTemplateColumns: tpl, background: headTone, fontWeight: 700, color: "#4a4760" }}>
        {cols.map((c, i) => (
          <span key={i} style={{ height: 30, display: "flex", alignItems: "center", padding: "0 8px", borderRight: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}`, whiteSpace: "nowrap", overflow: "hidden" }}>
            {c}
          </span>
        ))}
      </div>
      {rows.map((r, ri) => (
        <div key={ri} style={{ display: "grid", gridTemplateColumns: tpl }}>
          {r.map((c, i) => (
            <span key={i} style={{ height: 34, display: "flex", alignItems: "center", padding: "0 8px", background: bg?.(ri, i), borderRight: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}`, whiteSpace: "nowrap", overflow: "hidden" }}>
              {c}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

const IN = "#fff4c2";
const CALC = "#f1f0f6";

function fmtN(n: number, d = 1) {
  return n.toLocaleString("es-ES", { minimumFractionDigits: d, maximumFractionDigits: d });
}
function eur(n: number) {
  return `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} €`;
}

// ══════════════════════════════════════════════════════════
// 01 · Intro
// ══════════════════════════════════════════════════════════
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Crea el sistema operativo de tu empresa remota".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#ger-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="ger-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#ffb547" />
            <stop offset="1" stopColor="#ff6a4d" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#ffcf7a" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · PRO
        </span>
        <h1 style={{ fontSize: 54 }}>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 140, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills">
          {["Notion", "Slack", "Loom", "Zapier"].map((p, i) => (
            <span key={p} style={pop(inn(t, 3600 + i * 380, 500))}>
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 02 · El resultado
// ══════════════════════════════════════════════════════════
function Tile({ title, children, p, tone = INK }: { title: string; children: ReactNode; p: number; tone?: string }) {
  return (
    <div style={{ padding: "12px 14px", borderRadius: 12, border: `1px solid ${LINE}`, background: "#fff", display: "grid", gap: 7, alignContent: "start", ...rise(p, 12) }}>
      <b style={{ fontSize: 14, color: tone }}>{title}</b>
      {children}
    </div>
  );
}

function Resultado({ t }: SceneProps) {
  const split = ease.inOut(prog(t, 11000, 12400));
  const objs = [
    { k: "O1 · Vender más sin crecer", v: 0.33 },
    { k: "O2 · Operar sin cuellos de botella", v: 0.49 },
    { k: "O3 · Que los clientes repitan", v: 0.2 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={36} w={1200 - split * 445} h={560} url="notion.so · Ruta Norte OS" style={rise(inn(t, 0, 700), 40)}>
        <PagesShell crumb="Ruta Norte / Ruta Norte OS" active="Ruta Norte OS">
          <PageTitle>Ruta Norte OS</PageTitle>
          <div style={{ padding: "6px 10px", borderRadius: 8, background: "#fbf3db", fontSize: 13, marginBottom: 10, ...rise(inn(t, 1500, 400), 6) }}>
            Regla de oro: <b>en Slack se habla; en Notion queda.</b> · Solape: 16:00–18:00 Madrid
          </div>
          <div style={{ display: "grid", gridTemplateColumns: split > 0.5 ? "1fr 1fr" : "1fr 1fr 1fr", gap: 10 }}>
            <Tile title="Tareas" p={inn(t, 5000, 500)}>
              {COLS.map((c, i) => (
                <span key={c} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5 }}>
                  <i style={{ width: 8, height: 8, borderRadius: "50%", background: COL_TONE[i] }} />
                  {c}
                  <b style={{ marginLeft: "auto" }}>{TASKS.filter((x) => x.col === i).length}</b>
                </span>
              ))}
              <Chip tone={CORAL}>1 vencida</Chip>
            </Tile>
            <Tile title="Objetivos · T1 2027" p={inn(t, 6000, 500)}>
              {objs.map((o, i) => (
                <div key={o.k} style={{ display: "grid", gap: 3 }}>
                  <small style={{ color: MUTED, fontSize: 11.5 }}>{o.k}</small>
                  <div style={{ height: 7, borderRadius: 6, background: "#ececea", overflow: "hidden" }}>
                    <i style={{ display: "block", height: "100%", width: `${o.v * 100 * ease.out(prog(t, 6400 + i * 300, 7800 + i * 300))}%`, background: TEAL }} />
                  </div>
                </div>
              ))}
            </Tile>
            <Tile title="Decisiones" p={inn(t, 7000, 500)}>
              <span style={{ fontSize: 12.5 }}>Anticipo de reserva al 40 %</span>
              <Chip tone={TEAL}>Decidida · Lucía</Chip>
              <span style={{ fontSize: 12.5 }}>Stand-up → check-in en hilo</span>
              <Chip tone={TEAL}>Decidida · Duarte</Chip>
            </Tile>
            <Tile title="Reuniones" p={inn(t, 8000, 500)}>
              <span style={{ fontSize: 12.5 }}>Semanal · martes 16:15 Madrid</span>
              <small style={{ color: MUTED }}>Acta con decisiones y acciones</small>
            </Tile>
            {split < 0.5 && <Tile title="Rituales" p={inn(t, 8800, 500)}>
              <small style={{ color: MUTED }}>Lun check-in · Mar semanal · Vie demo en vídeo</small>
            </Tile>}
            {split < 0.5 && <Tile title="Cómo trabajamos" p={inn(t, 9600, 500)}>
              <small style={{ color: MUTED }}>Carta de comunicación · ausencias · desconexión</small>
            </Tile>}
          </div>
        </PagesShell>
      </AppWindow>
      {split > 0 && (
        <AppWindow x={800} y={36} w={440} h={400} url="slack.com · Ruta Norte" style={{ opacity: split, transform: `translateX(${(1 - split) * 60}px)` }}>
          <ChatShell active="decisiones" side={130} channels={["general", "urgente", "proy-islandia", "decisiones", "cafe"]}>
            <Msg name="Notion" color={INK} time="mié 11:02" style={rise(inn(t, 12800, 400), 8)}>
              Nueva decisión: <b>Pasamos el anticipo de reserva del 30 % al 40 %</b> · decide Lucía
            </Msg>
            <Msg name="Recordatorio" color="#8a8597" time="lun 9:00" style={rise(inn(t, 14000, 400), 8)}>
              Check-in semanal: responde en el hilo.
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 3, marginTop: 6 }}>
                {TEAM.map((p) => (
                  <Avatar key={p.first} who={p} size={18} />
                ))}
                <small style={{ color: "#4b45a0", fontWeight: 700, marginLeft: 4 }}>6 respuestas</small>
              </div>
            </Msg>
          </ChatShell>
        </AppWindow>
      )}
      {t > 16800 && (
        <div style={{ boxSizing: "border-box", position: "absolute", left: 800, top: 452, width: 440, padding: "14px 18px", borderRadius: 14, background: "#fff", color: INK, display: "flex", alignItems: "center", gap: 14, boxShadow: "0 18px 40px rgba(0,0,0,.3)", ...pop(inn(t, 17000, 500)) }}>
          <GridGlyph size={38} />
          <span style={{ display: "grid", gap: 2 }}>
            <b>Rituales del mes: 73,7 h-persona · 2.081 €</b>
            <small style={{ color: MUTED }}>Propuesta asíncrona: 36,9 h · 1.049 € (−50 %)</small>
          </span>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 03 · Las herramientas: comparativa
// ══════════════════════════════════════════════════════════
function Herramientas({ t }: SceneProps) {
  const cols = [
    { name: "ClickUp", glyph: <BoardGlyph size={36} tone="#7b5cff" />, at: 600 },
    { name: "Asana", glyph: <BoardGlyph size={36} tone={CORAL} />, at: 900 },
    { name: "Notion", glyph: <PagesGlyph size={36} />, at: 1200 },
  ];
  const rows: [string, string[], number][] = [
    ["Wiki y documentos", ["Docs secundarios", "Básico", "Páginas y wiki nativas"], 5500],
    ["Bases de datos relacionadas", ["Sí", "Parcial", "Relaciones + rollups"], 7000],
    ["Importa CSV y Markdown", ["CSV", "CSV", "CSV + Markdown en un zip"], 12000],
    ["Proyectos complejos", ["Gantt, dependencias", "Portfolios", "Correcto"], 8500],
    ["Plan gratuito", ["Free Forever", "Personal", "Free"], 9500],
    ["De pago, desde", ["9 USD/usuario", "10,99 USD/usuario", "9,50 €/miembro"], 10500],
  ];
  const pick = inn(t, 12000, 600);
  const around = [
    { g: <ChatGlyph size={34} />, k: "Slack", v: "Conversación y rituales", at: 18500 },
    { g: <VideoGlyph size={34} />, k: "Loom", v: "Vídeo asíncrono", at: 19600 },
    { g: <FlowGlyph size={34} />, k: "Zapier", v: "Avisos entre herramientas", at: 20700 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        El centro del sistema · <em>3 candidatas</em>
      </H>
      <div style={{ position: "absolute", left: 110, top: 110, width: 1060, borderRadius: 18, background: "#fff", color: INK, overflow: "hidden", boxShadow: "0 30px 70px rgba(0,0,0,.35)", ...rise(inn(t, 300, 600), 30) }}>
        <div style={{ display: "grid", gridTemplateColumns: "250px 1fr 1fr 1fr", alignItems: "center", background: "#f6f5fb" }}>
          <span style={{ padding: "14px 18px", fontWeight: 700, color: MUTED, fontSize: 13 }}>Para un equipo de 6 en remoto</span>
          {cols.map((c, i) => (
            <span key={c.name} style={{ padding: "12px 16px", display: "flex", alignItems: "center", gap: 10, fontWeight: 800, fontSize: 18, background: i === 2 ? `rgba(91,75,245,${0.14 * pick})` : undefined, ...pop(inn(t, c.at, 500)) }}>
              {c.glyph}
              {c.name}
              {i === 2 && pick > 0.1 && <Chip tone={VIOLET} style={{ marginLeft: "auto", opacity: pick }}>Elegida</Chip>}
            </span>
          ))}
        </div>
        {rows.map(([k, v, at]) => (
          <div key={k} style={{ display: "grid", gridTemplateColumns: "250px 1fr 1fr 1fr", borderTop: `1px solid ${LINE}`, fontSize: 14.5, ...rise(inn(t, at, 400), 8) }}>
            <b style={{ padding: "11px 18px" }}>{k}</b>
            {v.map((x, i) => (
              <span key={i} style={{ padding: "11px 16px", background: i === 2 ? `rgba(91,75,245,${0.08 * pick})` : undefined, fontWeight: i === 2 ? 700 : 500 }}>
                {x}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 110, top: 470, width: 1060, display: "flex", gap: 16 }}>
        {around.map((a) => (
          <div key={a.k} style={{ flex: 1, display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: 14, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.18)", color: "#fff", ...pop(inn(t, a.at, 500)) }}>
            {a.g}
            <span style={{ display: "grid" }}>
              <b style={{ fontSize: 17 }}>{a.k}</b>
              <small style={{ color: "#d4cffa" }}>{a.v}</small>
            </span>
          </div>
        ))}
      </div>
      <small style={{ position: "absolute", left: 110, top: 560, color: "#a8a2d6", fontSize: 12, opacity: inn(t, 10500, 400) }}>Precios publicados el 2 dic. 2026, por usuario y mes. Pueden cambiar: revísalos en su página antes de pagar.</small>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 04 · Enlaces y cuentas
// ══════════════════════════════════════════════════════════
function Cuentas({ t }: SceneProps) {
  const items = [
    { icon: <PagesGlyph size={30} />, title: "Notion · Free", url: "notion.so/signup", note: "Con tu email de trabajo", at: 3500 },
    { icon: <ChatGlyph size={30} />, title: "Slack · espacio nuevo", url: "slack.com/get-started#/createnew", note: "−50 % 3 meses en Pro si pagas en 7 días", at: 8500, deal: true },
    { icon: <VideoGlyph size={30} />, title: "Loom · Starter", url: "loom.com/signup", note: "25 vídeos de hasta 5 min", at: 16000 },
    { icon: <FlowGlyph size={30} />, title: "Zapier · Free", url: "zapier.com/sign-up", note: "100 tareas/mes, zaps de 2 pasos", at: 17000 },
    { icon: <GridGlyph size={30} />, title: "El kit del challenge", url: "ruta-norte-os-notion.zip · 2 hojas .xlsx", note: "Descárgalo de la página del vídeo", at: 19500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ boxSizing: "border-box", position: "absolute", left: 200, top: 46, width: 880, padding: "24px 28px", borderRadius: 22, background: "#fff", boxShadow: "0 30px 70px rgba(41,29,112,.16)", ...rise(inn(t, 0, 600), 30) }}>
        <span className="axr-vs__card-kicker">Preparación · enlaces y cuentas</span>
        <h3 style={{ margin: "6px 0 14px", fontSize: 28, letterSpacing: "-0.03em" }}>Ábrelos ahora, en pestañas</h3>
        <div style={{ display: "grid", gap: 8 }}>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <div key={it.title} className={done ? "is-done" : undefined} style={{ display: "grid", gridTemplateColumns: "28px 34px 1fr auto", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 12, border: `1px solid ${done ? "#bfe7dc" : "#ebe9f4"}`, background: done ? "#f2fbf8" : "#fff", ...rise(inn(t, 500 + i * 250), 12) }}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                {it.icon}
                <span style={{ display: "grid", gap: 1 }}>
                  <b style={{ fontSize: 16 }}>{it.title}</b>
                  <code style={{ fontSize: 12.5, color: VIOLET }}>{it.url}</code>
                </span>
                <small style={{ fontSize: 12.5, color: it.deal ? "#8a5300" : MUTED, fontWeight: it.deal ? 700 : 500, background: it.deal ? "#fff1d6" : undefined, padding: it.deal ? "4px 8px" : undefined, borderRadius: 6, maxWidth: 260, textAlign: "right" }}>{it.note}</small>
              </div>
            );
          })}
        </div>
      </div>
      <Cursor
        t={t}
        path={[
          [1500, [1000, 640]],
          [3300, [300, 214]],
          [8000, [300, 214]],
          [8500, [300, 282]],
          [15700, [300, 282]],
          [16100, [300, 350]],
          [16700, [300, 350]],
          [17100, [300, 418]],
          [19100, [300, 418]],
          [19600, [300, 486]],
          [23000, [700, 600]],
        ]}
        clicks={[3500, 8700, 16200, 17200, 19700]}
      />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 05 · Equipo y husos: la hoja de solape
// ══════════════════════════════════════════════════════════
const HOURS = Array.from({ length: 13 }, (_, i) => 9 + i); // 9:00–21:00 Madrid

function available(p: Person, h: number, summer: boolean) {
  const ref = 1 + (summer ? 1 : 0);
  const off = p.utc + (summer && p.dst ? 1 : 0);
  const local = (((h - ref + off) % 24) + 24) % 24;
  return { local, ok: local >= 9 && local < 18 };
}

function EquipoHusos({ t }: SceneProps) {
  const summer = t > 18600;
  const fill = prog(t, 7000, 11000);
  const hl = summer ? [17] : [16, 17];
  const colW = 54;
  const x0 = 230;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={570} url="coste-reuniones-y-solape.xlsx · Solape" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell tabs={["Instrucciones", "Equipo", "Solape", "Rituales", "Escenarios", "Dashboard"]} active="Solape" cell={summer ? "B36" : "B6"} formula={summer ? '=IF(Equipo!$A$5="","",MOD($A36-(Equipo!$D$2+IF(Equipo!$E$2="Sí",1,0))+(Equipo!$D$5+IF(Equipo!$E$5="Sí",1,0)),24))' : '=IF(Equipo!$A$5="","",MOD($A6-Equipo!$D$2+Equipo!$D$5,24))'}>
          <div style={{ position: "absolute", left: 16, top: 12, display: "flex", gap: 10, alignItems: "center" }}>
            <b style={{ fontSize: 15 }}>{summer ? "VERANO · Europa con horario de verano" : "INVIERNO"}</b>
            <Chip tone={summer ? AMBER : TEAL}>Referencia: Madrid (UTC{summer ? "+2" : "+1"})</Chip>
            <small style={{ color: MUTED }}>{EJ}</small>
          </div>
          <div style={{ position: "absolute", left: 16, top: 50, display: "grid", gridTemplateColumns: `200px repeat(${HOURS.length}, ${colW}px)`, fontSize: 12 }}>
            <span style={{ padding: "6px 8px", fontWeight: 700, color: MUTED }}>Persona · ciudad · UTC</span>
            {HOURS.map((h) => (
              <span key={h} style={{ padding: "6px 0", textAlign: "center", fontWeight: 800, background: hl.includes(h) && t > 12800 ? "#e4e1ff" : "#f1f0f6", borderRight: "1px solid #fff" }}>
                {String(h).padStart(2, "0")}:00
              </span>
            ))}
            {TEAM.map((p, ri) => (
              <div key={p.first} style={{ display: "contents" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 8px", borderBottom: `1px solid ${LINE}`, ...rise(inn(t, 1200 + ri * 250, 400), 8) }}>
                  <Avatar who={p} size={22} />
                  <span style={{ display: "grid", lineHeight: 1.1 }}>
                    <b style={{ fontSize: 12.5 }}>{p.first}</b>
                    <small style={{ color: MUTED, fontSize: 11 }}>
                      {p.city} · {p.utc + (summer && p.dst ? 1 : 0) >= 0 ? "+" : ""}
                      {p.utc + (summer && p.dst ? 1 : 0)}
                    </small>
                  </span>
                </span>
                {HOURS.map((h, ci) => {
                  const a = available(p, h, summer);
                  const shown = fill * (HOURS.length + TEAM.length) > ci + ri;
                  return (
                    <span key={h} style={{ display: "grid", placeItems: "center", height: 36, borderBottom: `1px solid ${LINE}`, borderRight: `1px solid ${LINE}`, background: shown && a.ok ? (hl.includes(h) && t > 12800 ? "#9fe0cc" : "#cdefe6") : "#fff", color: a.ok ? "#0b5e52" : "#b3b0c2", fontWeight: a.ok ? 700 : 500, transition: "background .2s" }}>
                      {shown ? `${String(a.local).padStart(2, "0")}h` : ""}
                    </span>
                  );
                })}
              </div>
            ))}
            <span style={{ padding: "8px", fontWeight: 800, color: VIOLET }}>En horario / Todos</span>
            {HOURS.map((h) => {
              const n = TEAM.filter((p) => available(p, h, summer).ok).length;
              return (
                <span key={h} style={{ display: "grid", placeItems: "center", padding: "6px 0", fontWeight: 800, color: n === 6 ? "#fff" : MUTED, background: n === 6 && t > 12800 ? VIOLET : "transparent", borderRadius: 4, opacity: fill }}>
                  {n === 6 ? "Todos" : n}
                </span>
              );
            })}
          </div>
          <div style={{ position: "absolute", left: x0 - 214, top: 340, display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ padding: "12px 16px", borderRadius: 12, background: "#e4e1ff", display: "grid", gap: 2, ...pop(inn(t, 13000, 500)) }}>
              <small style={{ color: MUTED }}>Franja común · invierno</small>
              <b style={{ fontSize: 22, color: VIOLET }}>16:00–18:00</b>
            </div>
            <div style={{ padding: "12px 16px", borderRadius: 12, background: summer ? "#fff1d6" : "#f1f0f6", display: "grid", gap: 2, opacity: summer ? 1 : 0.45, ...pop(inn(t, 13400, 500)) }}>
              <small style={{ color: MUTED }}>Franja común · verano</small>
              <b style={{ fontSize: 22, color: summer ? "#8a5300" : MUTED }}>{summer ? "17:00–18:00" : "—"}</b>
            </div>
            <div style={{ maxWidth: 560, padding: "12px 16px", borderRadius: 12, background: "#fff8ea", border: "1px solid #f3d9a8", fontSize: 13.5, lineHeight: 1.4, ...rise(inn(t, 18200, 500), 8) }}>
              <b>Europa cambia la hora; Colombia y México, no.</b> En verano Bogotá y México quedan una hora «más lejos» y la franja común se reduce a una hora.
            </div>
          </div>
        </SheetShell>
      </AppWindow>
      <Spot t={t} at={13000} until={18000} x={40 + 16 + 200 + 7 * colW} y={30 + 34 + 33 + 50} w={2 * colW} h={276} r={6} />
      <Turn t={t} at={23000} min={5} />
    </div>
  );
}
const EJ = "Ejemplo ficticio";

// ══════════════════════════════════════════════════════════
// 06 · Importar el kit en Notion
// ══════════════════════════════════════════════════════════
function Importar({ t }: SceneProps) {
  const modal = window_(t, 3600, 9200, 300);
  const picked = t > 5600;
  const uploading = prog(t, 7000, 8800);
  const pagesShown = t < 9200 ? 1 : Math.min(PAGES.length, 1 + Math.floor((t - 9200) / 350));
  const typeMenu = window_(t, 19400, 25000, 300);
  const converted = t > 21800;
  const sources = ["Texto y Markdown", "CSV", "Word", "Google Docs", "HTML", "Confluence", "Asana", "Trello"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={570} url="notion.so · Configuración · Importar" style={rise(inn(t, 0, 600), 30)}>
        <PagesShell crumb={t < 9200 ? "Ruta Norte" : "Ruta Norte / Ruta Norte OS / Tareas"} active={t < 15000 ? "Ruta Norte OS" : "Tareas"} pagesShown={pagesShown}>
          {t < 15000 ? (
            <>
              <PageTitle>Ruta Norte OS</PageTitle>
              {t > 9200 && (
                <div style={{ display: "grid", gap: 6, fontSize: 14 }}>
                  {["Tareas · 16 filas", "Objetivos · 3 filas", "Reuniones · 4 filas", "Decisiones · 3 filas", "Rituales · 7 filas", "Cómo trabajamos · página"].map((x, i) => (
                    <span key={x} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 10px", borderRadius: 8, border: `1px solid ${LINE}`, width: 360, ...rise(inn(t, 9400 + i * 300, 300), 8) }}>
                      <span style={{ width: 18, height: 18, borderRadius: 4, background: i < 5 ? "#e4e1ff" : "#fbf3db", display: "grid", placeItems: "center", fontSize: 10 }}>{i < 5 ? "▦" : "≡"}</span>
                      {x}
                    </span>
                  ))}
                </div>
              )}
            </>
          ) : (
            <>
              <PageTitle size={24}>Tareas</PageTitle>
              <div style={{ display: "grid", gridTemplateColumns: "300px 150px 170px 110px 220px", fontSize: 12.5, border: `1px solid ${LINE}`, borderRadius: 8, overflow: "hidden" }}>
                {["Aa Nombre", "◎ Estado", converted ? "👤 Responsable" : "≡ Responsable", "▣ Fecha límite", converted ? "↗ Objetivo" : "≡ Objetivo"].map((c, i) => (
                  <span key={c} style={{ padding: "7px 10px", background: (i === 2 || i === 4) && t > 15000 && !converted ? "#fff1d6" : "#f7f7f5", fontWeight: 700, color: "#4a4760", borderRight: `1px solid ${LINE}` }}>
                    {c}
                  </span>
                ))}
                {TASKS.slice(0, 5).map((x) => (
                  <div key={x.k} style={{ display: "contents" }}>
                    <span style={{ padding: "7px 10px", borderTop: `1px solid ${LINE}`, whiteSpace: "nowrap", overflow: "hidden" }}>{x.k}</span>
                    <span style={{ padding: "7px 10px", borderTop: `1px solid ${LINE}` }}>
                      <Chip tone={COL_TONE[x.col]}>{COLS[x.col]}</Chip>
                    </span>
                    <span style={{ padding: "6px 10px", borderTop: `1px solid ${LINE}`, display: "flex", alignItems: "center", gap: 6 }}>
                      {converted && <Avatar who={P(x.who)} size={18} />}
                      {converted ? P(x.who).first : P(x.who).name}
                    </span>
                    <span style={{ padding: "7px 10px", borderTop: `1px solid ${LINE}` }}>{x.due}</span>
                    <span style={{ padding: "7px 10px", borderTop: `1px solid ${LINE}`, whiteSpace: "nowrap", overflow: "hidden", color: converted ? INK : MUTED, textDecoration: converted ? "underline" : undefined }}>
                      {x.col === 0 && x.who === "Íñigo" ? "Operar en remoto sin cuellos…" : "Vender más viajes a medida…"}
                    </span>
                  </div>
                ))}
              </div>
              <Chip tone={AMBER} style={{ marginTop: 10, opacity: window_(t, 15200, 21600) }}>
                El CSV entra como texto: hay que cambiar el tipo
              </Chip>
              {converted && (
                <Chip tone={TEAL} style={{ marginTop: 10 }}>
                  ✓ Persona y Relación: Notion ha enlazado por nombre
                </Chip>
              )}
            </>
          )}
        </PagesShell>
        {modal > 0 && (
          <div style={{ position: "absolute", inset: 0, background: `rgba(15,12,30,${0.35 * modal})`, display: "grid", placeItems: "center" }}>
            <div style={{ width: 620, padding: 22, borderRadius: 14, background: "#fff", boxShadow: "0 30px 60px rgba(0,0,0,.25)", opacity: modal, transform: `scale(${0.96 + modal * 0.04})` }}>
              <b style={{ fontSize: 18 }}>Importar</b>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 14 }}>
                {sources.map((s, i) => (
                  <span key={s} style={{ padding: "10px 12px", borderRadius: 8, border: `1px solid ${i === 0 && picked ? VIOLET : LINE}`, background: i === 0 && picked ? "#f0eeff" : "#fff", fontWeight: i === 0 ? 700 : 500, fontSize: 13.5 }}>
                    {s}
                  </span>
                ))}
              </div>
              {t > 6600 && (
                <div style={{ marginTop: 14, padding: "10px 12px", borderRadius: 8, background: "#f7f7f5", display: "grid", gap: 6, fontSize: 13 }}>
                  <span>
                    📦 <b>ruta-norte-os-notion.zip</b> · 2 páginas + 5 CSV
                  </span>
                  <span style={{ height: 6, borderRadius: 4, background: "#e6e5ee", overflow: "hidden" }}>
                    <i style={{ display: "block", height: "100%", width: `${uploading * 100}%`, background: VIOLET }} />
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
        {typeMenu > 0 && (
          <div style={{ position: "absolute", left: 190 + 36 + 450, top: 130, width: 230, padding: 8, borderRadius: 10, background: "#fff", boxShadow: "0 18px 40px rgba(0,0,0,.18)", border: `1px solid ${LINE}`, opacity: typeMenu, fontSize: 13 }}>
            <small style={{ color: MUTED, padding: "4px 8px", display: "block" }}>Tipo de propiedad</small>
            {["Texto", "Número", "Selección", "Persona", "Relación", "Fórmula", "Rollup"].map((x) => {
              const on = (x === "Persona" && t > 20400 && t < 22800) || (x === "Relación" && t > 22800);
              return (
                <span key={x} style={{ display: "block", padding: "6px 10px", borderRadius: 6, background: on ? "#f0eeff" : undefined, fontWeight: on ? 800 : 500, color: on ? VIOLET : INK }}>
                  {x}
                  {on ? "  ✓" : ""}
                </span>
              );
            })}
          </div>
        )}
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [3000, [900, 640]],
          [5300, [460, 248]],
          [6300, [460, 248]],
          [6900, [640, 470]],
          [15600, [640, 470]],
          [19000, [770, 148]],
          [20300, [770, 260]],
          [22300, [1000, 148]],
          [22700, [770, 284]],
          [25500, [900, 600]],
        ]}
        clicks={[5600, 7000, 19100, 20400, 22400, 22800]}
      />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 07 · La base de tareas: tablero, «Mis tareas», fórmula
// ══════════════════════════════════════════════════════════
function Tareas({ t }: SceneProps) {
  const view = t < 11000 ? "Tablero «Equipo»" : "Mis tareas";
  const formula = 'if(and(prop("Fecha límite") < now(), prop("Estado") != "Hecho"), "⚠ Vencida", "")';
  const showFormula = window_(t, 17000, 26000, 300);
  const lateOn = t > 19600;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={570} url="notion.so · Ruta Norte OS / Tareas" style={rise(inn(t, 0, 600), 30)}>
        <PagesShell crumb="Ruta Norte / Ruta Norte OS / Tareas" active="Tareas">
          <PageTitle size={24}>Tareas</PageTitle>
          <Tabs items={["Tablero «Equipo»", "Mis tareas", "Esta semana", "Vencidas", "Urgentes"]} active={view} />
          {t < 11000 ? (
            <div style={{ display: "flex", gap: 10 }}>
              {COLS.map((c, ci) => (
                <div key={c} style={{ width: 222, display: "grid", alignContent: "start", gap: 7 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 700 }}>
                    <i style={{ width: 8, height: 8, borderRadius: "50%", background: COL_TONE[ci] }} />
                    {c}
                    <small style={{ color: "#8a8597", fontWeight: 500 }}>{TASKS.filter((x) => x.col === ci).length}</small>
                  </span>
                  {TASKS.filter((x) => x.col === ci).map((x, i) => (
                    <TaskCard key={x.k} task={{ ...x, late: false }} compact style={rise(inn(t, 800 + (ci * 3 + i) * 180, 400), 10)} hl={t > 6000 && t < 10600 && x.who === "Mariana"} />
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: "grid", gap: 8 }}>
              <div style={{ display: "flex", gap: 8, ...rise(inn(t, 11200, 400), 8) }}>
                <Chip tone={VIOLET}>Responsable contiene: Yo</Chip>
                <Chip tone={MUTED}>Orden: Fecha límite ↑</Chip>
                <small style={{ color: MUTED }}>Conectada como Duarte Silva</small>
              </div>
              <div style={{ border: `1px solid ${LINE}`, borderRadius: 8, overflow: "hidden", width: 760 }}>
                {TASKS.filter((x) => x.who === "Duarte").map((x, i) => (
                  <div key={x.k} style={{ display: "grid", gridTemplateColumns: "330px 140px 110px 160px", alignItems: "center", borderTop: i ? `1px solid ${LINE}` : undefined, fontSize: 13, ...rise(inn(t, 11600 + i * 300, 400), 8) }}>
                    <span style={{ padding: "9px 12px", fontWeight: 600 }}>{x.k}</span>
                    <span style={{ padding: "9px 12px" }}>
                      <Chip tone={COL_TONE[x.col]}>{COLS[x.col]}</Chip>
                    </span>
                    <span style={{ padding: "9px 12px" }}>{x.due}</span>
                    <span style={{ padding: "9px 12px" }}>{x.late && lateOn ? <Chip tone={CORAL}>⚠ Vencida</Chip> : null}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {showFormula > 0 && (
            <div style={{ position: "absolute", left: 36, top: 300, width: 760, padding: 14, borderRadius: 10, background: "#fff", border: `1px solid ${LINE}`, boxShadow: "0 18px 40px rgba(0,0,0,.14)", opacity: showFormula }}>
              <small style={{ color: MUTED }}>Propiedad «Retraso» · Fórmula</small>
              <code style={{ display: "block", marginTop: 6, padding: "8px 10px", borderRadius: 6, background: "#f7f7f5", fontSize: 12.5 }}>
                {typed(formula, t, 17400, 40)}
                {!typingDone(formula, t, 17400, 40) && <Caret t={t} />}
              </code>
            </div>
          )}
        </PagesShell>
      </AppWindow>
      <Toast t={t} at={6000} until={10600} x={760} y={612}>
        Subagrupado por Responsable: Mariana lleva 2 en curso
      </Toast>
      <Turn t={t} at={22500} min={9} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 08 · Objetivos: relación y rollup
// ══════════════════════════════════════════════════════════
function Objetivos({ t }: SceneProps) {
  const objs = [
    { k: "Vender más viajes a medida sin crecer el equipo", who: "Lucía", n: 9, done: 2, v: 0.22 },
    { k: "Operar en remoto sin cuellos de botella", who: "Duarte", n: 5, done: 2, v: 0.4 },
    { k: "Que los clientes repitan", who: "Mariana", n: 4, done: 0, v: 0 },
  ];
  const cfg = window_(t, 8500, 15200, 300);
  const bars = ease.out(prog(t, 12000, 14000));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={570} url="notion.so · Ruta Norte OS / Objetivos" style={rise(inn(t, 0, 600), 30)}>
        <PagesShell crumb="Ruta Norte / Ruta Norte OS / Objetivos" active="Objetivos">
          <PageTitle size={24}>Objetivos · T1 2027</PageTitle>
          <div style={{ display: "grid", gridTemplateColumns: "340px 130px 200px 280px", fontSize: 13, border: `1px solid ${LINE}`, borderRadius: 8, overflow: "hidden", width: 950 }}>
            {["Aa Objetivo", "👤 Responsable", "↗ Tareas", "∑ Progreso"].map((c, i) => (
              <span key={c} style={{ padding: "7px 10px", background: i === 2 && t > 4500 && t < 8500 ? "#f0eeff" : i === 3 && t > 8500 ? "#f0eeff" : "#f7f7f5", fontWeight: 700, color: "#4a4760" }}>
                {c}
              </span>
            ))}
            {objs.map((o, i) => (
              <div key={o.k} style={{ display: "contents" }}>
                <b style={{ padding: "10px", borderTop: `1px solid ${LINE}` }}>{o.k}</b>
                <span style={{ padding: "10px", borderTop: `1px solid ${LINE}`, display: "flex", gap: 6, alignItems: "center" }}>
                  <Avatar who={P(o.who)} size={18} />
                  {o.who}
                </span>
                <span style={{ padding: "10px", borderTop: `1px solid ${LINE}`, display: "flex", gap: 4, flexWrap: "wrap", opacity: inn(t, 4800 + i * 400, 400) }}>
                  <Chip tone={INK}>↗ {o.n} tareas</Chip>
                  <Chip tone={TEAL}>{o.done} hechas</Chip>
                </span>
                <span style={{ padding: "10px", borderTop: `1px solid ${LINE}`, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ flex: 1, height: 8, borderRadius: 6, background: "#ececea", overflow: "hidden" }}>
                    <i style={{ display: "block", height: "100%", width: `${o.v * 100 * bars}%`, background: TEAL }} />
                  </span>
                  <b style={{ width: 40, textAlign: "right" }}>{Math.round(o.v * 100 * bars)} %</b>
                </span>
              </div>
            ))}
          </div>
          {cfg > 0 && (
            <div style={{ position: "absolute", left: 560, top: 236, width: 380, padding: 14, borderRadius: 12, background: "#fff", border: `1px solid ${LINE}`, boxShadow: "0 18px 40px rgba(0,0,0,.16)", opacity: cfg, fontSize: 13, display: "grid", gap: 8 }}>
              <b>Editar propiedad · Progreso (Rollup)</b>
              {[
                ["Relación", "Tareas"],
                ["Propiedad", "Estado"],
                ["Calcular", "Porcentaje por grupo → Hecho"],
                ["Mostrar como", "Barra"],
              ].map(([k, v], i) => (
                <span key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", borderRadius: 6, background: "#f7f7f5", ...rise(inn(t, 9000 + i * 600, 300), 6) }}>
                  <small style={{ color: MUTED }}>{k}</small>
                  <b>{v}</b>
                </span>
              ))}
            </div>
          )}
          <div style={{ position: "absolute", left: 36, top: 330, display: "flex", gap: 14, ...rise(inn(t, 15200, 500), 10) }}>
            <div style={{ width: 330, padding: 14, borderRadius: 12, background: "#eef9f5", border: "1px solid #bfe7dc" }}>
              <small style={{ color: MUTED }}>Notion mide</small>
              <b style={{ display: "block", fontSize: 18 }}>La ejecución</b>
              <span style={{ fontSize: 13 }}>% de tareas hechas de cada objetivo</span>
            </div>
            <div style={{ width: 330, padding: 14, borderRadius: 12, background: "#e8f6ee", border: "1px solid #b7e0c7", opacity: inn(t, 16200, 400) }}>
              <small style={{ color: MUTED }}>La hoja de KR mide</small>
              <b style={{ display: "block", fontSize: 18 }}>El resultado</b>
              <span style={{ fontSize: 13 }}>Ingresos, tasa de cierre, NPS…</span>
            </div>
          </div>
          <div style={{ position: "absolute", left: 36, top: 450, ...pop(inn(t, 20500, 500)) }}>
            <Pill tone={INK}>Estar ocupado no es avanzar</Pill>
          </div>
        </PagesShell>
      </AppWindow>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 09 · La hoja de KR
// ══════════════════════════════════════════════════════════
const KRS = [
  { id: "KR1.1", k: "Propuestas en < 48 h", s: "55 %", g: "90 %", a: "72 %", p: 0.49, st: 0 },
  { id: "KR1.2", k: "Tasa de cierre", s: "18 %", g: "25 %", a: "19 %", p: 0.14, st: 2 },
  { id: "KR1.3", k: "Ingresos del trimestre", s: "0 €", g: "180.000 €", a: "74.000 €", p: 0.41, st: 0 },
  { id: "KR2.1", k: "Tareas con dueño y fecha", s: "40 %", g: "100 %", a: "85 %", p: 0.75, st: 0 },
  { id: "KR2.2", k: "Horas de reunión/persona/sem.", s: "6,5", g: "3,5", a: "5,0", p: 0.5, st: 0 },
  { id: "KR2.3", k: "Preguntas repetidas/sem.", s: "12", g: "3", a: "10", p: 0.22, st: 1 },
  { id: "KR3.1", k: "NPS después del viaje", s: "41", g: "60", a: "46", p: 0.26, st: 1 },
  { id: "KR3.2", k: "Clientes que repiten", s: "8 %", g: "15 %", a: "9 %", p: 0.14, st: 2 },
];
const ST = [
  ["En camino", TEAL],
  ["En riesgo", AMBER],
  ["Fuera de camino", CORAL],
] as const;

function OkrHoja({ t }: SceneProps) {
  const cell = t < 10500 ? "H9" : t < 15500 ? "I9" : "J10";
  const formula = t < 10500 ? "=IFERROR(MAX(0,MIN(1,(G9-E9)/(F9-E9))),0)" : t < 15500 ? "=Ajustes!$C$7   → semana 6 de 13 = 46 %" : '=IF(H10>=I10-0.1,"En camino",IF(H10>=I10-0.25,"En riesgo","Fuera de camino"))';
  const rows = KRS.map((r, i) => [
    <b key="a">{r.id}</b>,
    r.k,
    r.s,
    r.g,
    r.a,
    <b key="p">{t > 3000 + i * 200 ? `${Math.round(r.p * 100)} %` : ""}</b>,
    t > 10800 + i * 150 ? "46 %" : "",
    t > 15800 + i * 200 ? <Chip key="st" tone={ST[r.st][1]}>{ST[r.st][0]}</Chip> : "",
  ]);
  const okrBg = (ri: number, ci: number) => (ri === 4 && t > 4500 && t < 10200 ? "#fff1d6" : ci >= 2 && ci <= 4 ? IN : ci >= 5 && ci <= 6 ? CALC : undefined);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={570} url="okr-tracker-trimestre.xlsx · KR" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell tabs={["Instrucciones", "Ajustes", "KR", "Objetivos", "Dashboard"]} active="KR" cell={cell} formula={formula}>
          <div style={{ position: "absolute", left: 16, top: 12, display: "flex", gap: 12, alignItems: "center" }}>
            <b style={{ fontSize: 15 }}>Resultados clave · T1 2027</b>
            <Chip tone={MUTED}>{EJ}</Chip>
            <Chip tone={VIOLET} style={{ opacity: inn(t, 10500, 400) }}>Semana 6 de 13 · esperado 46 %</Chip>
          </div>
          <Grid
            style={{ position: "absolute", left: 16, top: 46 }}
            widths={[64, 230, 92, 104, 104, 92, 92, 150]}
            cols={["KR", "Resultado clave", "Inicial", "Meta", "Actual", "Progreso", "Esperado", "Estado"]}
            rows={rows}
            bg={okrBg}
          />
          <div style={{ boxSizing: "border-box", position: "absolute", left: 960, top: 46, width: 210, padding: "10px 14px", borderRadius: 10, background: "#fff8ea", border: "1px solid #f3d9a8", fontSize: 13, lineHeight: 1.4, ...rise(inn(t, 4800, 500), 8) }}>
            <b>KR2.2 baja:</b> de 6,5 a 3,5 horas. (5,0 − 6,5) / (3,5 − 6,5) = <b>50 %</b>. La misma fórmula sirve en los dos sentidos.
          </div>
          <div style={{ position: "absolute", left: 960, top: 230, display: "grid", gap: 8, justifyItems: "start", ...rise(inn(t, 16800, 500), 8) }}>
            <Chip tone={TEAL}>4 en camino</Chip>
            <Chip tone={AMBER}>2 en riesgo</Chip>
            <Chip tone={CORAL}>2 fuera</Chip>
          </div>
        </SheetShell>
      </AppWindow>
      <Spot t={t} at={4500} until={10200} x={40 + 16} y={30 + 34 + 33 + 46 + 30 + 34 * 4} w={928} h={34} r={4} />
      <Turn t={t} at={20500} min={6} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 10 · El manual: carta de comunicación
// ══════════════════════════════════════════════════════════
const CHARTER = [
  ["Slack · mensaje en canal", "Dudas y avisos del día a día", "Mismo día laborable"],
  ["Slack · mención @persona", "Necesitas a alguien concreto", "4 horas laborables"],
  ["Slack · #urgente", "Cliente en viaje con un problema real", "30 min · guardia"],
  ["Notion · comentario", "Feedback sobre un documento o tarea", "48 horas"],
  ["Loom", "Explicar algo de más de 5 líneas", "Antes de la semanal"],
  ["Email", "Clientes y proveedores", "24 horas"],
];

function Manual({ t }: SceneProps) {
  const sched = window_(t, 17600, 24000, 300);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={570} url="notion.so · Ruta Norte OS / Cómo trabajamos" style={rise(inn(t, 0, 600), 30)}>
        <PagesShell crumb="Ruta Norte / Ruta Norte OS / Cómo trabajamos" active="Cómo trabajamos">
          <PageTitle size={26}>Cómo trabajamos en Ruta Norte</PageTitle>
          <div style={{ display: "flex", gap: 6, marginBottom: 10, fontSize: 12, color: MUTED, flexWrap: "wrap" }}>
            {["1 Principios", "2 Husos", "3 Dónde va cada cosa", "4 Carta de comunicación", "5 Reuniones", "6 Decisiones", "7 Ausencias", "8 Desconexión", "9 Altas y bajas"].map((x, i) => (
              <span key={x} style={{ padding: "3px 8px", borderRadius: 6, background: i === 3 && t > 4500 ? "#f0eeff" : "#f7f7f5", color: i === 3 && t > 4500 ? VIOLET : MUTED, fontWeight: i === 3 ? 700 : 500 }}>
                {x}
              </span>
            ))}
          </div>
          <b style={{ fontSize: 17, display: "block", marginBottom: 8, opacity: inn(t, 4500, 400) }}>Carta de comunicación</b>
          <div style={{ width: 660, border: `1px solid ${LINE}`, borderRadius: 8, overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "200px 290px 170px", background: "#f7f7f5", fontSize: 12.5, fontWeight: 700, color: "#4a4760" }}>
              <span style={{ padding: "7px 10px" }}>Canal</span>
              <span style={{ padding: "7px 10px" }}>Para qué</span>
              <span style={{ padding: "7px 10px" }}>Respuesta esperada</span>
            </div>
            {CHARTER.map((r, i) => {
              const hl = (i === 1 || i === 3) && t > 11500 && t < 17200;
              return (
                <div key={r[0]} style={{ display: "grid", gridTemplateColumns: "200px 290px 170px", fontSize: 13, borderTop: `1px solid ${LINE}`, background: hl ? "#fff4c2" : "#fff", ...rise(inn(t, 5200 + i * 700, 400), 8) }}>
                  <b style={{ padding: "8px 10px" }}>{r[0]}</b>
                  <span style={{ padding: "8px 10px" }}>{r[1]}</span>
                  <span style={{ padding: "8px 10px", fontWeight: 700, color: hl ? "#8a5300" : INK }}>{r[2]}</span>
                </div>
              );
            })}
          </div>
          <div style={{ boxSizing: "border-box", marginTop: 12, width: 600, padding: "10px 14px", borderRadius: 8, background: "#fbf3db", fontSize: 13.5, ...rise(inn(t, 17000, 400), 8) }}>
            💡 Fuera de tu horario nadie espera respuesta. Si escribes a deshora, <b>programa el envío</b>.
          </div>
        </PagesShell>
      </AppWindow>
      {sched > 0 && (
        <div style={{ boxSizing: "border-box", position: "absolute", left: 945, top: 300, width: 285, padding: 14, borderRadius: 14, background: "#fff", boxShadow: "0 24px 50px rgba(41,29,112,.25)", border: `1px solid ${LINE}`, opacity: sched, transform: `translateY(${(1 - sched) * 16}px)`, display: "grid", gap: 8, fontSize: 13 }}>
          <small style={{ color: MUTED }}>Slack · flecha junto a Enviar</small>
          <b>Programar mensaje</b>
          {["Mañana a las 9:00 (hora de Camila)", "Lunes a las 9:00", "Hora personalizada…"].map((x, i) => (
            <span key={x} style={{ padding: "7px 10px", borderRadius: 8, background: i === 0 ? "#f0eeff" : "#f7f7f5", fontWeight: i === 0 ? 800 : 500, color: i === 0 ? VIOLET : INK }}>
              {x}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 11 · Decisiones
// ══════════════════════════════════════════════════════════
function Decisiones({ t }: SceneProps) {
  const props: [string, ReactNode, number][] = [
    ["Estado", <Chip key="e" tone={TEAL}>Decidida</Chip>, 4200],
    ["Quién decide (D)", <span key="d" style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><Avatar who={P("Lucía")} size={18} /> Lucía Marín</span>, 4800],
    ["Quién aporta (A)", <span key="a" style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><Avatar who={P("Duarte")} size={18} /> Duarte · <Avatar who={P("Mariana")} size={18} /> Mariana</span>, 5400],
    ["Fecha", "12 ene. 2027", 6000],
    ["Reunión", <span key="r" style={{ textDecoration: "underline" }}>↗ Semanal · 12 ene. 2027</span>, 6600],
    ["Revisión", "15 abr. 2027 · tasa de cierre y cancelaciones", 7200],
  ];
  const body: [string, string, number][] = [
    ["Contexto", "Tres cancelaciones en noviembre con proveedores ya pagados.", 7800],
    ["Opciones", "A) 30 % con seguro · B) 40 % · C) 50 % solo en viajes de más de 8.000 €", 8600],
    ["Decisión y por qué", "B: el 40 % cubre los depósitos de proveedores en el 90 % de los viajes.", 9400],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={570} url="notion.so · Ruta Norte OS / Decisiones" style={rise(inn(t, 0, 600), 30)}>
        <PagesShell crumb="Ruta Norte / Ruta Norte OS / Decisiones" active="Decisiones">
          <PageTitle size={24}>Pasamos el anticipo de reserva del 30 % al 40 %</PageTitle>
          <div style={{ display: "grid", gap: 4, width: 760 }}>
            {props.map(([k, v, at]) => (
              <div key={k} style={{ display: "grid", gridTemplateColumns: "180px 1fr", alignItems: "center", fontSize: 13.5, padding: "4px 6px", borderRadius: 6, background: k === "Quién decide (D)" && t > 11000 && t < 15200 ? "#fff4c2" : undefined, ...rise(inn(t, at, 300), 6) }}>
                <span style={{ color: MUTED }}>{k}</span>
                <span>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ height: 1, background: LINE, margin: "12px 0", width: 760 }} />
          <div style={{ display: "grid", gap: 10, width: 760 }}>
            {body.map(([k, v, at]) => (
              <div key={k} style={{ ...rise(inn(t, at, 400), 8) }}>
                <b style={{ fontSize: 15 }}>{k}</b>
                <p style={{ margin: "2px 0 0", fontSize: 13.5, color: "#37352f" }}>{v}</p>
              </div>
            ))}
          </div>
        </PagesShell>
      </AppWindow>
      <div style={{ boxSizing: "border-box", position: "absolute", left: 870, top: 150, width: 340, padding: 16, borderRadius: 14, background: INK, color: "#fff", display: "grid", gap: 6, ...pop(inn(t, 11000, 500)) }}>
        <small style={{ color: "#bdb8de", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>Regla</small>
        <b style={{ fontSize: 20, lineHeight: 1.25 }}>Decide una persona.</b>
        <span style={{ fontSize: 14, color: "#d4cffa" }}>Si deciden tres, no decide nadie. Las demás aportan antes de la fecha límite.</span>
      </div>
      <Turn t={t} at={15500} min={7} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 12 · Reuniones: plantilla y acciones → tareas
// ══════════════════════════════════════════════════════════
function Reuniones({ t }: SceneProps) {
  const menu = window_(t, 5500, 9000, 300);
  const page = t > 8600;
  const fly = ease.inOut(prog(t, 16600, 18200));
  const zones = [
    ["Madrid", "16:15"],
    ["Lisboa", "15:15"],
    ["Bogotá", "10:15"],
    ["C. de México", "9:15"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={820} h={570} url="notion.so · Ruta Norte OS / Reuniones" style={rise(inn(t, 0, 600), 30)}>
        <PagesShell crumb="Ruta Norte / Reuniones" active="Reuniones">
          {!page ? (
            <>
              <PageTitle size={24}>Reuniones</PageTitle>
              <div style={{ display: "flex", justifyContent: "flex-end", width: 560 }}>
                <span style={{ padding: "6px 12px", borderRadius: 6, background: "#2f80ed", color: "#fff", fontWeight: 700, fontSize: 13 }}>Nuevo ▾</span>
              </div>
              {["Semanal · 12 ene. 2027", "Revisión de OKR · 14 ene. 2027"].map((x) => (
                <div key={x} style={{ padding: "8px 10px", borderBottom: `1px solid ${LINE}`, width: 560, fontSize: 13.5 }}>
                  {x}
                </div>
              ))}
              {menu > 0 && (
                <div style={{ position: "absolute", left: 360, top: 104, width: 260, padding: 8, borderRadius: 10, background: "#fff", border: `1px solid ${LINE}`, boxShadow: "0 18px 40px rgba(0,0,0,.16)", opacity: menu, fontSize: 13 }}>
                  <small style={{ color: MUTED, padding: "4px 8px", display: "block" }}>Plantillas</small>
                  {["Semanal Ruta Norte · predeterminada", "Revisión de OKR", "Retro mensual", "+ Nueva plantilla"].map((x, i) => (
                    <span key={x} style={{ display: "block", padding: "6px 10px", borderRadius: 6, background: i === 0 && t > 6800 ? "#f0eeff" : undefined, fontWeight: i === 0 ? 800 : 500, color: i === 0 ? VIOLET : INK }}>
                      {x}
                    </span>
                  ))}
                </div>
              )}
            </>
          ) : (
            <>
              <PageTitle size={22}>Semanal · 19 ene. 2027</PageTitle>
              <div style={{ display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
                {zones.map(([c, h]) => (
                  <Chip key={c} tone={c === "Madrid" ? VIOLET : MUTED}>
                    {c} {h}
                  </Chip>
                ))}
              </div>
              <div style={{ display: "grid", gap: 8, fontSize: 13.5, width: 560 }}>
                <b>Agenda (máx. 3 temas)</b>
                <span>1. Guardia de #urgente · Mariana · ¿la aprobamos?</span>
                <span>2. Cupo del ryokan de Kioto · Duarte · precio máximo</span>
                <b style={{ marginTop: 4 }}>Decisiones</b>
                <span>Guardia rotativa semanal desde el 25 de enero</span>
                <b style={{ marginTop: 4 }}>Acciones</b>
                <span style={{ display: "flex", gap: 8, alignItems: "center", padding: "6px 8px", borderRadius: 6, background: t > 15500 ? "#fff4c2" : undefined }}>
                  ☐ Calendario de guardias de febrero · <Avatar who={P("Mariana")} size={16} /> Mariana · 22 ene.
                </span>
              </div>
              <div style={{ boxSizing: "border-box", position: "absolute", left: 36, top: 410, width: 540, padding: "10px 12px", borderRadius: 8, background: "#fbf3db", fontSize: 13, ...rise(inn(t, 11000, 400), 8) }}>
                Regla: si el lunes a las 18:00 (Madrid) la agenda está vacía, <b>se cancela</b>.
              </div>
            </>
          )}
        </PagesShell>
      </AppWindow>
      <div style={{ boxSizing: "border-box", position: "absolute", left: 890, top: 70, width: 350, padding: 14, borderRadius: 16, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.16)", display: "grid", gap: 8, ...rise(inn(t, 15500, 500), 16) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>Tareas · Por hacer</small>
        <TaskCard task={TASKS[0]} compact />
        <div style={{ transform: `translate(${(1 - fly) * -330}px, ${(1 - fly) * 230}px)`, opacity: Math.min(1, fly * 2 + 0.2) }}>
          <TaskCard task={{ k: "Calendario de guardias de febrero", who: "Mariana", due: "22 ene.", col: 0 }} hl compact />
        </div>
        <span style={{ display: "flex", gap: 6, opacity: inn(t, 18400, 400) }}>
          <Chip tone={VIOLET}>Origen: Reunión</Chip>
          <Chip tone={AMBER}>Prioridad: Media</Chip>
        </span>
      </div>
      <Cursor t={t} path={[[4600, [700, 600]], [5600, [520, 140]], [6700, [520, 140]], [7100, [520, 176]], [9000, [560, 400]]]} clicks={[5700, 7200]} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 13 · Coste de reuniones
// ══════════════════════════════════════════════════════════
const RIT = [
  { k: "Stand-up diario", m: 15, f: "21,65", n: 6, h: 32.5, c: 904, ah: 4.3, ac: 121, async: true },
  { k: "Semanal Ruta Norte", m: 30, f: "4,33", n: 6, h: 13.0, c: 362, ah: 13.0, ac: 362, async: false },
  { k: "Planificación de viajes", m: 45, f: "4,33", n: 4, h: 13.0, c: 373, ah: 4.3, ac: 124, async: true },
  { k: "Revisión de OKR", m: 45, f: "2,17", n: 3, h: 4.9, c: 155, ah: 4.9, ac: 155, async: false },
  { k: "Retro mensual", m: 60, f: "1", n: 6, h: 6.0, c: 167, ah: 6.0, ac: 167, async: false },
  { k: "Café virtual", m: 20, f: "2,17", n: 6, h: 4.3, c: 121, ah: 4.3, ac: 121, async: false },
];

function CosteReuniones({ t }: SceneProps) {
  const prop = t > 15000;
  const flip = (i: number) => prop && RIT[i].async && t > 15400 + i * 300;
  const totH = prop ? 36.9 : 73.7;
  const totC = prop ? 1049 : 2081;
  const rows = RIT.map((r, i) => [
    <b key="k">{r.k}</b>,
    r.m,
    r.f,
    r.n,
    <span key="h" style={{ fontWeight: 700 }}>{t > 5200 + i * 250 ? fmtN(flip(i) ? r.ah : r.h) : ""}</span>,
    <span key="c" style={{ fontWeight: 700 }}>{t > 5200 + i * 250 ? eur(flip(i) ? r.ac : r.c) : ""}</span>,
    flip(i) ? <Chip key="p" tone={TEAL}>Asíncrona</Chip> : <Chip key="p" tone={MUTED}>Síncrona</Chip>,
  ]);
  const maxH = 32.5;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={570} url="coste-reuniones-y-solape.xlsx · Rituales" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell tabs={["Instrucciones", "Equipo", "Solape", "Rituales", "Escenarios", "Dashboard"]} active="Rituales" cell={t < 15000 ? "N5" : "S5"} formula={t < 15000 ? '=B5/60*C5*SUMPRODUCT(--(D5:K5="Sí"),$D$3:$K$3)' : '=IF(O5="Asíncrona",P5/60*Q5*SUMPRODUCT(--(D5:K5="Sí"),$D$3:$K$3),N5)'}>
          <div style={{ position: "absolute", left: 16, top: 12, display: "flex", gap: 10, alignItems: "center" }}>
            <b style={{ fontSize: 15 }}>Rituales recurrentes · tiempo y coste al mes</b>
            <Chip tone={MUTED}>{EJ} · coste empresa por hora ilustrativo</Chip>
          </div>
          <Grid
            style={{ position: "absolute", left: 16, top: 46 }}
            widths={[200, 70, 88, 90, 130, 110, 120]}
            cols={["Ritual", "Minutos", "Veces/mes", "Asistentes", "Horas-persona", "Coste/mes", "Formato"]}
            rows={[
              ...rows,
              [
                <b key="t">TOTAL</b>,
                "",
                "",
                "",
                <b key="th" style={{ color: VIOLET }}>{t > 10000 ? fmtN(totH) : ""}</b>,
                <b key="tc" style={{ color: VIOLET }}>{t > 10000 ? eur(totC) : ""}</b>,
                "",
              ],
            ]}
          />
          <div style={{ position: "absolute", left: 860, top: 46, width: 300, display: "grid", gap: 8 }}>
            <b style={{ fontSize: 13 }}>Horas-persona al mes</b>
            {RIT.map((r, i) => (
              <div key={r.k} style={{ display: "grid", gap: 2 }}>
                <small style={{ color: MUTED, fontSize: 11 }}>{r.k}</small>
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <i style={{ height: 9, width: `${(r.h / maxH) * 200 * inn(t, 6000 + i * 200, 600)}px`, borderRadius: 4, background: "#c9c4f2" }} />
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 6, opacity: prop ? 1 : 0 }}>
                  <i style={{ height: 9, width: `${(r.ah / maxH) * 200 * inn(t, 15400 + i * 200, 600)}px`, borderRadius: 4, background: TEAL }} />
                </span>
              </div>
            ))}
          </div>
          <div style={{ position: "absolute", left: 16, top: 330, display: "flex", gap: 12 }}>
            <div style={{ padding: "12px 16px", borderRadius: 12, background: "#e4e1ff", ...pop(inn(t, 10200, 500)) }}>
              <small style={{ color: MUTED }}>Hoy · todo síncrono</small>
              <b style={{ display: "block", fontSize: 22, color: VIOLET }}>73,7 h · 2.081 €/mes</b>
            </div>
            <div style={{ padding: "12px 16px", borderRadius: 12, background: "#cdefe6", ...pop(inn(t, 16800, 500)) }}>
              <small style={{ color: MUTED }}>Propuesta</small>
              <b style={{ display: "block", fontSize: 22, color: "#0b5e52" }}>36,9 h · 1.049 €/mes</b>
            </div>
            <div style={{ padding: "12px 18px", borderRadius: 12, background: INK, color: "#fff", display: "grid", placeItems: "center", ...pop(inn(t, 18000, 500)) }}>
              <b style={{ fontSize: 30 }}>−50 %</b>
            </div>
          </div>
        </SheetShell>
      </AppWindow>
      <Spot t={t} at={4500} until={9600} x={40 + 16 + 200} y={30 + 34 + 33 + 46} w={248} h={30 + 34 * 6} r={4} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 14 · Canales de Slack
// ══════════════════════════════════════════════════════════
const CH_DESC: Record<string, string> = {
  anuncios: "Avisos importantes de dirección. Se responde en hilo.",
  general: "El día a día del equipo. Fijado: Ruta Norte OS.",
  urgente: "Solo clientes en viaje con un problema real. Guardia: 30 min.",
  "proy-islandia": "Viaje Islandia 2027. Se archiva al cerrar.",
  "proy-japon": "Japón primavera 2027. Se archiva al cerrar.",
  "ops-proveedores": "Hoteles, guías y transporte.",
  ayuda: "Preguntas para cualquiera. Si se repite, al manual.",
  decisiones: "Avisos automáticos desde Notion.",
  cafe: "Lo que no es trabajo.",
};

function SlackCanales({ t }: SceneProps) {
  const shown = Math.min(CHANNELS.length, Math.floor(prog(t, 1000, 9000) * CHANNELS.length) + (t > 1000 ? 1 : 0));
  const active = t < 11000 ? "proy-islandia" : t < 16000 ? "urgente" : "general";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={570} url="slack.com · Ruta Norte" style={rise(inn(t, 0, 600), 30)}>
        <ChatShell active={active} shown={shown} header={<small style={{ color: MUTED, fontWeight: 500, fontSize: 12.5 }}>{CH_DESC[active]}</small>}>
          {active === "proy-islandia" && (
            <div style={{ display: "grid", gap: 10 }}>
              <div style={{ width: 520, padding: 14, borderRadius: 12, border: `1px solid ${LINE}`, display: "grid", gap: 8, ...rise(inn(t, 5000, 400), 8) }}>
                <b>Detalles del canal · Acerca de</b>
                <small style={{ color: MUTED }}>Descripción</small>
                <span style={{ padding: "8px 10px", borderRadius: 8, border: `1px solid ${VIOLET}`, fontSize: 13.5 }}>
                  {typed(CH_DESC["proy-islandia"], t, 5600, 30)}
                  {!typingDone(CH_DESC["proy-islandia"], t, 5600, 30) && <Caret t={t} />}
                </span>
              </div>
              <div style={{ display: "flex", gap: 8, ...rise(inn(t, 7500, 400), 6) }}>
                <Chip tone={VIOLET}>proy- = proyecto con fecha de fin</Chip>
                <Chip tone={TEAL}>ops- = operación recurrente</Chip>
              </div>
            </div>
          )}
          {active === "urgente" && (
            <>
              <Msg who={P("Camila")} time="sáb 23:40 Madrid" style={rise(inn(t, 11400, 400), 8)}>
                Familia Ortega en Keflavík: el traslado no aparece. ¿Quién está de guardia?
              </Msg>
              <Msg who={P("Mariana")} time="sáb 23:52 Madrid · 16:52 México" style={rise(inn(t, 12600, 400), 8)}>
                Yo. Llamo al proveedor y te confirmo en el hilo. 🧭
              </Msg>
              <Chip tone={CORAL} style={{ opacity: inn(t, 13600, 400) }}>Guardia rotativa · respuesta en 30 min</Chip>
            </>
          )}
          {active === "general" && (
            <>
              <div style={{ padding: "10px 12px", borderRadius: 10, background: "#fff8e0", border: "1px solid #f3dc9a", display: "grid", gap: 4, ...rise(inn(t, 16200, 400), 8) }}>
                <small style={{ color: "#8a5300", fontWeight: 700 }}>📌 Fijado por Lucía</small>
                <span>
                  Página de inicio del sistema: <b style={{ textDecoration: "underline" }}>Ruta Norte OS</b> · tareas, decisiones, manual
                </span>
              </div>
              <Msg who={P("Lucía")} time="lun 8:55" style={rise(inn(t, 17200, 400), 8)}>
                Recordatorio: aquí va el día a día. Lo que se decide, a la base Decisiones: el aviso sale solo en #decisiones.
              </Msg>
              <Msg who={P("Andrés")} time="lun 9:02 Bogotá" style={rise(inn(t, 18200, 400), 8)}>
                ¿Dónde está la plantilla de propuesta? → <b style={{ textDecoration: "underline" }}>Cómo trabajamos › Propuestas</b> (respondido con enlace, no de memoria)
              </Msg>
              <div style={{ padding: "10px 12px", borderRadius: 10, background: "#f0eeff", fontSize: 13.5, ...rise(inn(t, 20000, 400), 8) }}>
                Plan gratuito: <b>90 días de historial</b> y máximo 10 apps. Lo importante vive en Notion.
              </div>
            </>
          )}
        </ChatShell>
      </AppWindow>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 15 · Rituales: /remind y el hilo del lunes
// ══════════════════════════════════════════════════════════
const REMINDS = SLACK_SETUP.split("\n").filter((l) => l.startsWith("/remind #"));

function Rituales({ t }: SceneProps) {
  const cmd = REMINDS[0] ?? "";
  const list = t > 10000;
  const thread = t > 13500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={thread ? 760 : 1200} h={570} url="slack.com · Ruta Norte · #general" style={rise(inn(t, 0, 600), 30)}>
        <ChatShell active="general">
          {!list ? (
            <>
              <Msg name="Slackbot" color="#8a8597" time="ahora" style={{ opacity: inn(t, 8200, 400) }}>
                Vale. Te lo recordaré en #general cada lunes a las 9:00.
              </Msg>
              <div style={{ position: "absolute", left: 16, right: 16, bottom: 14, padding: "10px 12px", borderRadius: 10, border: "1px solid #cfcbe2", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12.5, lineHeight: 1.4, minHeight: 60 }}>
                {typed(cmd, t, 3600, 55)}
                {!typingDone(cmd, t, 3600, 55) && <Caret t={t} />}
              </div>
            </>
          ) : (
            <>
              <Msg name="Slackbot" color="#8a8597" time="/remind list" style={rise(inn(t, 10000, 400), 8)}>
                <b>Recordatorios del canal</b>
                <div style={{ display: "grid", gap: 4, marginTop: 6, fontSize: 12.5 }}>
                  {["Check-in semanal · cada lunes 9:00", "Agenda de la semanal · cada lunes 15:00", "Demo del viernes · cada viernes 12:00"].map((x, i) => (
                    <span key={x} style={{ padding: "5px 8px", borderRadius: 6, background: "#f7f7f5", ...rise(inn(t, 10400 + i * 300, 300), 6) }}>
                      ⏰ {x}
                    </span>
                  ))}
                </div>
              </Msg>
              <Msg name="Recordatorio" color="#8a8597" time="lun 9:00" style={rise(inn(t, 12800, 400), 8)}>
                Check-in semanal: responde EN EL HILO con 1) lo hecho 2) lo próximo 3) lo que te bloquea.
                <div style={{ display: "flex", gap: 3, marginTop: 6, alignItems: "center" }}>
                  {TEAM.map((p) => (
                    <Avatar key={p.first} who={p} size={18} />
                  ))}
                  <small style={{ color: "#4b45a0", fontWeight: 700, marginLeft: 4 }}>6 respuestas</small>
                </div>
              </Msg>
            </>
          )}
        </ChatShell>
      </AppWindow>
      {thread && (
        <div style={{ position: "absolute", left: 820, top: 30, width: 420, height: 570, borderRadius: 14, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.2)", overflow: "hidden", ...rise(inn(t, 13500, 500), 20) }}>
          <div style={{ padding: "12px 16px", borderBottom: "1px solid #ececf0", fontWeight: 800 }}>Hilo · #general</div>
          <div style={{ padding: 14, display: "grid", gap: 12 }}>
            {[
              { w: "Camila", time: "9:04 Bogotá", txt: ["Lo hecho: propuesta Islandia enviada (Ortega)", "Lo próximo: itinerario Japón v2", "Me bloquea: precio del ryokan (@Duarte)"] },
              { w: "Duarte", time: "9:11 Lisboa", txt: ["Lo hecho: 4×4 de Islandia cotizado", "Lo próximo: cupo de Kioto", "Me bloquea: nada"] },
              { w: "Mariana", time: "9:20 México", txt: ["Lo hecho: 5 propuestas en seguimiento", "Lo próximo: encuesta NPS", "Me bloquea: plantilla de encuesta (Íñigo)"] },
            ].map((m, i) => (
              <Msg key={m.w} who={P(m.w)} time={m.time} style={rise(inn(t, 14200 + i * 900, 400), 8)}>
                {m.txt.map((x) => (
                  <div key={x} style={{ fontSize: 12.5 }}>
                    {x}
                  </div>
                ))}
              </Msg>
            ))}
          </div>
        </div>
      )}
      <Turn t={t} at={19500} min={6} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 16 · Loom: vídeo asíncrono
// ══════════════════════════════════════════════════════════
function Loom({ t }: SceneProps) {
  const rec = prog(t, 4000, 9000);
  const secs = Math.round(rec * 168);
  const time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
  const transcript = [
    ["0:00", "Os enseño la nueva plantilla de propuesta en 48 horas."],
    ["0:35", "Primero, se duplica desde Notion › Propuestas."],
    ["1:20", "Los precios salen de la hoja de proveedores."],
    ["2:10", "Y antes de enviar, la revisa otra persona."],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={720} h={480} url="Grabación · pantalla + cámara" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f7f7f5" }}>
          <div style={{ position: "absolute", left: 30, top: 24, width: 560, height: 340, borderRadius: 10, background: "#fff", border: `1px solid ${LINE}`, padding: 16, display: "grid", alignContent: "start", gap: 8, fontSize: 13 }}>
            <b style={{ fontSize: 18 }}>Plantilla · Propuesta en 48 h</b>
            {["1. Datos del cliente y fechas", "2. Itinerario día a día", "3. Precio y anticipo (40 %)", "4. Revisión por otra persona"].map((x, i) => (
              <span key={x} style={{ padding: "8px 10px", borderRadius: 6, background: i === Math.floor(rec * 4) ? "#fff4c2" : "#f7f7f5" }}>
                {x}
              </span>
            ))}
          </div>
          <div style={{ position: "absolute", left: 500, top: 270, width: 130, height: 130, borderRadius: "50%", background: "linear-gradient(135deg,#e6e1ff,#c9c0ff)", border: "4px solid #fff", boxShadow: "0 10px 30px rgba(0,0,0,.2)", display: "grid", placeItems: "center" }}>
            <Avatar who={P("Camila")} size={70} />
          </div>
          <div style={{ position: "absolute", left: 30, bottom: 26, display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", borderRadius: 999, background: INK, color: "#fff", fontWeight: 700 }}>
            <i style={{ width: 12, height: 12, borderRadius: "50%", background: t > 4000 && t < 9000 && Math.floor(t / 500) % 2 ? CORAL : "#ff8a75" }} />
            {t < 9000 ? `Grabando · ${time}` : "2:48 · listo"}
            <small style={{ color: "#bdb8de" }}>máx. 5:00 en Starter</small>
          </div>
        </div>
      </AppWindow>
      <div style={{ position: "absolute", left: 790, top: 30, width: 450, display: "grid", gap: 12 }}>
        <div style={{ padding: 14, borderRadius: 14, background: "#fff", boxShadow: "0 18px 40px rgba(41,29,112,.14)", display: "grid", gap: 6, ...rise(inn(t, 9000, 500), 14) }}>
          <b>Transcripción automática</b>
          {transcript.map(([ts, x], i) => (
            <span key={ts} style={{ display: "flex", gap: 8, fontSize: 13, ...rise(inn(t, 9400 + i * 400, 300), 6) }}>
              <code style={{ color: VIOLET }}>{ts}</code>
              {x}
            </span>
          ))}
        </div>
        <div style={{ padding: 12, borderRadius: 14, background: "#fff", boxShadow: "0 18px 40px rgba(41,29,112,.14)", ...rise(inn(t, 11500, 500), 14) }}>
          <Msg who={P("Camila")} time="vie 11:30 Bogotá">
            Demo del viernes 🎬
            <div style={{ marginTop: 6, display: "flex", gap: 10, alignItems: "center", padding: 8, borderRadius: 8, border: `1px solid ${LINE}`, width: 300 }}>
              <span style={{ width: 80, height: 46, borderRadius: 6, background: "#e6e1ff", display: "grid", placeItems: "center", color: VIOLET, fontWeight: 800 }}>▶</span>
              <span style={{ display: "grid", fontSize: 12 }}>
                <b>Plantilla de propuesta en 48 h</b>
                <small style={{ color: MUTED }}>2:48 · vista previa en el hilo</small>
              </span>
            </div>
          </Msg>
        </div>
        <div style={{ ...pop(inn(t, 14500, 500)) }}>
          <Pill tone={TEAL}>Más de 5 líneas → un vídeo de menos de 5 min</Pill>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 17 · Automatizaciones
// ══════════════════════════════════════════════════════════
function Node({ n, title, lines, tone, style }: { n: string; title: string; lines: [string, string][]; tone: string; style?: CSSProperties }) {
  return (
    <div style={{ width: 380, padding: 14, borderRadius: 12, background: "#fff", border: `2px solid ${tone}`, display: "grid", gap: 6, fontSize: 13, ...style }}>
      <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ width: 24, height: 24, borderRadius: 6, background: tone, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 12 }}>{n}</span>
        <b style={{ fontSize: 14.5 }}>{title}</b>
      </span>
      {lines.map(([k, v]) => (
        <span key={k} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "5px 8px", borderRadius: 6, background: "#f7f7f5" }}>
          <small style={{ color: MUTED }}>{k}</small>
          <b style={{ textAlign: "right" }}>{v}</b>
        </span>
      ))}
    </div>
  );
}

function Automatizaciones({ t }: SceneProps) {
  const first = t < 14500;
  return (
    <div className="axr-vs axr-vs--soft">
      {first ? (
        <AppWindow x={40} y={30} w={1200} h={570} url="notion.so · Decisiones · Automatizaciones" style={rise(inn(t, 0, 600), 30)}>
          <PagesShell crumb="Ruta Norte / Decisiones" active="Decisiones">
            <PageTitle size={24}>Decisiones · ⚡ Nueva automatización</PageTitle>
            <div style={{ display: "flex", gap: 30, alignItems: "center" }}>
              <Node n="1" tone={VIOLET} title="Cuando…" lines={[["Desencadenante", "Propiedad editada"], ["Propiedad", "Estado"], ["Es", "Decidida"]]} style={rise(inn(t, 3600, 400), 10)} />
              <span style={{ fontSize: 28, color: MUTED, opacity: inn(t, 5200, 300) }}>→</span>
              <Node n="2" tone={TEAL} title="Hacer…" lines={[["Acción", "Enviar notificación de Slack"], ["Espacio", "Ruta Norte"], ["Canal", "#decisiones"]]} style={rise(inn(t, 5600, 400), 10)} />
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 18, alignItems: "center" }}>
              <Chip tone={TEAL} style={{ fontSize: 14, padding: "6px 12px", ...pop(inn(t, 9500, 400)) }}>Se puede crear en el plan Free de Notion</Chip>
              <small style={{ color: MUTED, opacity: inn(t, 10500, 400) }}>Solo la edita quien la crea: hazla con la cuenta de equipo.</small>
            </div>
            <div style={{ marginTop: 18, width: 520, padding: 12, borderRadius: 10, border: `1px solid ${LINE}`, ...rise(inn(t, 11500, 400), 8) }}>
              <Msg name="Notion" color={INK} time="#decisiones · ahora">
                Nueva decisión: <b>Guardia rotativa para #urgente</b> · Estado: Decidida
              </Msg>
            </div>
          </PagesShell>
        </AppWindow>
      ) : (
        <AppWindow x={40} y={30} w={1200} h={570} url="zapier.com · Zap: Tarea urgente → #urgente" style={rise(inn(t, 14500, 600), 30)}>
          <div style={{ position: "absolute", inset: 0, background: "#f7f6f2", padding: 26, display: "grid", gridTemplateColumns: "420px 1fr", gap: 30 }}>
            <div style={{ display: "grid", alignContent: "start", gap: 12 }}>
              <Node n="1" tone={INK} title="Notion · Updated Data Source Item" lines={[["Base", "Tareas"], ["Vista", "Urgentes"], ["Plan Free", "sin filtros: filtra la vista"]]} style={rise(inn(t, 15000, 400), 10)} />
              <span style={{ marginLeft: 180, fontSize: 22, color: MUTED }}>↓</span>
              <Node n="2" tone={CORAL} title="Slack · Send Channel Message" lines={[["Canal", "#urgente"], ["Enviar como bot", "Sí"]]} style={rise(inn(t, 16200, 400), 10)} />
            </div>
            <div style={{ display: "grid", alignContent: "start", gap: 12 }}>
              <div style={{ padding: 14, borderRadius: 12, background: "#fff", border: `1px solid ${LINE}`, fontSize: 13, ...rise(inn(t, 17000, 400), 8) }}>
                <b>Mensaje</b>
                <div style={{ marginTop: 8, padding: "8px 10px", borderRadius: 8, border: `1px solid ${LINE}`, lineHeight: 1.6 }}>
                  Urgente: <Chip tone={VIOLET}>Nombre</Chip> · responsable <Chip tone={VIOLET}>Responsable</Chip> · vence <Chip tone={VIOLET}>Fecha límite</Chip> · <Chip tone={VIOLET}>URL</Chip>
                </div>
              </div>
              <div style={{ padding: 14, borderRadius: 12, background: "#fff", border: `1px solid ${LINE}`, fontSize: 13, ...rise(inn(t, 19000, 400), 8) }}>
                <Msg name="Zapier" color={CORAL} time="#urgente · prueba">
                  Urgente: <b>Reservar 4×4 y cabañas · Islandia</b> · responsable Duarte · vence 18 ene. · notion.so/…
                </Msg>
              </div>
              <div style={{ padding: 14, borderRadius: 12, background: "#fff", border: `1px solid ${LINE}`, fontSize: 13, display: "grid", gap: 6, ...rise(inn(t, 21000, 400), 8) }}>
                <b>Zap history</b>
                <span style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>
                    <Chip tone={TEAL}>Success</Chip> 12:04 · 1 tarea
                  </span>
                  <b>{t > 22000 ? "1" : "0"} / 100 tareas este mes</b>
                </span>
                <span style={{ height: 8, borderRadius: 6, background: "#ececea", overflow: "hidden" }}>
                  <i style={{ display: "block", height: "100%", width: t > 22000 ? "1%" : "0%", background: TEAL }} />
                </span>
              </div>
            </div>
          </div>
        </AppWindow>
      )}
      <Turn t={t} at={25000} min={7} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 18 · Errores típicos y su arreglo
// ══════════════════════════════════════════════════════════
function Errores({ t }: SceneProps) {
  const cards = [
    { at: 3500, title: "Decidir en Slack", bad: "«Lo hablamos en el chat»", fix: "Base Decisiones + aviso automático" },
    { at: 8500, title: "30 canales", bad: "Nadie sabe dónde escribir", fix: "Máx. 10, con prefijo; archivar al cerrar" },
    { at: 13500, title: "Dos responsables", bad: "«Lo llevamos Camila y Andrés»", fix: "Un dueño; el resto, colaboradores" },
    { at: 18500, title: "Semanal en verano", bad: "México a las 8:15", fix: "Revisar la hora al cambiar la hora" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        4 errores que vemos <em>siempre</em> · y su arreglo
      </H>
      {cards.map((c, i) => {
        const p = inn(t, c.at, 600);
        const fixed = t > c.at + 2600;
        return (
          <div key={c.title} style={{ boxSizing: "border-box", position: "absolute", left: 60 + i * 295, top: 150, width: 275, height: 330, padding: 20, borderRadius: 20, background: "#fff", color: INK, display: "grid", alignContent: "start", gap: 12, boxShadow: "0 24px 50px rgba(0,0,0,.3)", ...pop(p) }}>
            <span style={{ fontSize: 28, fontWeight: 800, color: "#c9c4f2" }}>0{i + 1}</span>
            <b style={{ fontSize: 21, letterSpacing: "-0.02em" }}>{c.title}</b>
            <div style={{ padding: "10px 12px", borderRadius: 10, background: "#fff1ef", color: "#a3301f", fontSize: 14, textDecoration: fixed ? "line-through" : undefined }}>✕ {c.bad}</div>
            <div style={{ padding: "10px 12px", borderRadius: 10, background: "#e7f6f3", color: "#0b5e52", fontSize: 14, fontWeight: 700, opacity: fixed ? 1 : 0, transform: `translateY(${fixed ? 0 : 8}px)`, transition: "all .3s" }}>✓ {c.fix}</div>
          </div>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 19 · Permisos, invitados y bajas
// ══════════════════════════════════════════════════════════
function Permisos({ t }: SceneProps) {
  const steps = ["Retirar accesos el último día, a su hora", "Reasignar sus tareas abiertas", "Transferir la propiedad de sus páginas", "Recrear sus automatizaciones con la cuenta de equipo", "Archivar sus canales de proyecto"];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ boxSizing: "border-box", position: "absolute", left: 60, top: 50, width: 570, padding: 20, borderRadius: 18, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.16)", display: "grid", gap: 10, ...rise(inn(t, 0, 600), 20) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>Notion · Compartir «Proyecto Islandia 2027»</small>
        <div style={{ display: "flex", gap: 8 }}>
          <span style={{ flex: 1, padding: "8px 10px", borderRadius: 8, border: `1px solid ${LINE}`, fontSize: 13.5 }}>{typed("guia.akureyri@ejemplo.is", t, 3600, 24)}</span>
          <span style={{ padding: "8px 12px", borderRadius: 8, background: "#2f80ed", color: "#fff", fontWeight: 700, fontSize: 13 }}>Invitar</span>
        </div>
        {[
          ["Miembro", "Ve todo el espacio · cuenta como asiento de pago", false],
          ["Invitado", "Solo las páginas que compartes · Free: hasta 10", true],
        ].map(([k, v, ok]) => (
          <div key={k as string} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", borderRadius: 10, border: `1px solid ${ok && t > 6000 ? TEAL : LINE}`, background: ok && t > 6000 ? "#f2fbf8" : "#fff", ...rise(inn(t, 4400 + (ok ? 600 : 0), 400), 8) }}>
            <span style={{ display: "grid" }}>
              <b>{k as string}</b>
              <small style={{ color: MUTED }}>{v as string}</small>
            </span>
            {ok && t > 6000 ? <Chip tone={TEAL}>✓ Elegido</Chip> : null}
          </div>
        ))}
        <div style={{ padding: "10px 12px", borderRadius: 10, background: "#f0eeff", fontSize: 13, ...rise(inn(t, 7600, 400), 8) }}>
          En Slack, los externos nunca como miembros: en los planes de pago, <b>canal compartido</b> (Slack Connect) o invitado de un solo canal; en el gratuito, email.
        </div>
      </div>
      <div style={{ boxSizing: "border-box", position: "absolute", left: 650, top: 50, width: 570, padding: 20, borderRadius: 18, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.16)", display: "grid", gap: 8, ...rise(inn(t, 10000, 600), 20) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>Manual · 12. Altas y bajas · lista de baja</small>
        {steps.map((s, i) => {
          const done = t > 11000 + i * 800;
          return (
            <span key={s} className={done ? "is-done" : undefined} style={{ display: "flex", gap: 10, alignItems: "center", padding: "8px 10px", borderRadius: 8, background: done ? "#f2fbf8" : "#f7f7f5", fontSize: 14 }}>
              <span className="axr-vs__check" style={{ width: 22, height: 22, fontSize: 12 }}>{done ? "✓" : ""}</span>
              {s}
            </span>
          );
        })}
      </div>
      <div style={{ boxSizing: "border-box", position: "absolute", left: 60, top: 470, width: 1160, padding: "14px 18px", borderRadius: 14, background: INK, color: "#fff", display: "flex", gap: 18, alignItems: "center", fontSize: 14, ...rise(inn(t, 15500, 500), 10) }}>
        <b style={{ whiteSpace: "nowrap" }}>Fuentes oficiales en el manual</b>
        <span style={{ color: "#d4cffa" }}>España: Ley 10/2021 de trabajo a distancia · art. 88 LOPDGDD (desconexión) · art. 34.9 ET (registro de jornada). Orientativo: confírmalo con tu asesoría.</span>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 20 · Una semana de prueba
// ══════════════════════════════════════════════════════════
function Prueba({ t }: SceneProps) {
  const days = [
    { d: "Lunes", at: 3500, title: "Check-in en el hilo", body: "6 de 6 respuestas antes de las 10:00 locales", tone: VIOLET },
    { d: "Martes", at: 9000, title: "Semanal → tarea", body: "«Calendario de guardias» · Mariana · Origen: Reunión", tone: AMBER },
    { d: "Miércoles", at: 14000, title: "Decisión → aviso", body: "Anticipo al 40 % llega solo a #decisiones", tone: TEAL },
    { d: "Jueves", at: 19000, title: "Hecho → objetivo", body: "O2 sube del 40 % al 60 % de ejecución", tone: CORAL },
  ];
  const bar = 0.4 + 0.2 * ease.out(prog(t, 19800, 21400));
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        Una semana en Ruta Norte · <em>prueba real</em>
      </H>
      <div style={{ position: "absolute", left: 80, right: 80, top: 160, height: 4, borderRadius: 4, background: "rgba(255,255,255,.15)" }}>
        <i style={{ display: "block", height: "100%", width: `${prog(t, 3000, 21000) * 100}%`, background: "#ffb547", borderRadius: 4 }} />
      </div>
      {days.map((x, i) => (
        <div key={x.d} style={{ boxSizing: "border-box", position: "absolute", left: 80 + i * 285, top: 190, width: 265, padding: 18, borderRadius: 18, background: "#fff", color: INK, display: "grid", gap: 8, alignContent: "start", minHeight: 210, ...pop(inn(t, x.at, 600)) }}>
          <Chip tone={x.tone}>{x.d}</Chip>
          <b style={{ fontSize: 19 }}>{x.title}</b>
          <span style={{ fontSize: 14, color: "#4a4760", lineHeight: 1.4 }}>{x.body}</span>
          {i === 3 && (
            <span style={{ display: "grid", gap: 4, marginTop: 6 }}>
              <span style={{ height: 10, borderRadius: 6, background: "#ececea", overflow: "hidden" }}>
                <i style={{ display: "block", height: "100%", width: `${bar * 100}%`, background: TEAL }} />
              </span>
              <b style={{ fontSize: 13, color: TEAL }}>{Math.round(bar * 100)} %</b>
            </span>
          )}
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 470, display: "grid", justifyItems: "center" }}>
        <Pill tone={TEAL} style={{ fontSize: 20, padding: "12px 26px", ...pop(inn(t, 21000, 500)) }}>
          ✓ El sistema funciona
        </Pill>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// 21 · Cierre
// ══════════════════════════════════════════════════════════
function Cierre({ t }: SceneProps) {
  const files = [
    ["Espacio de Notion", ".zip · 5 bases", VIOLET],
    ["Solape y coste de reuniones", ".xlsx · 6 pestañas", SHEET],
    ["Tracker de OKR", ".xlsx · 5 pestañas", SHEET],
    ["Manual del equipo", ".docx", "#2b579a"],
    ["SOP de rituales", ".pdf", CORAL],
    ["Canales y prompts", ".md", INK],
  ] as const;
  const tag = window_(t, 14500, 18200, 500);
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ opacity: 1 - prog(t, 13900, 14500) }}>
        <H t={t}>
          Te llevas · <em>el kit completo</em>
        </H>
        {files.map(([k, v, c], i) => (
          <div key={k} style={{ boxSizing: "border-box", position: "absolute", left: 64 + i * 194, top: 140, width: 180, height: 180, padding: 18, borderRadius: 18, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.16)", color: "#fff", display: "grid", alignContent: "start", gap: 10, ...pop(inn(t, 5000 + i * 300, 500)) }}>
            <span style={{ width: 40, height: 50, borderRadius: 6, background: c, display: "grid", placeItems: "center", fontWeight: 800, fontSize: 11 }}>{v.split(" ")[0]}</span>
            <b style={{ fontSize: 17, lineHeight: 1.2 }}>{k}</b>
            <small style={{ color: "#d4cffa", fontSize: 12.5 }}>{v}</small>
          </div>
        ))}
        <div className="axr-vs__next" style={{ top: 400, ...pop(inn(t, 11000, 600)) }}>
          <small>Siguiente challenge</small>
          <b>Contrata talento internacional sin abrir una oficina</b>
        </div>
      </div>
      {tag > 0 && (
        <div className="axr-vs__tagline" style={{ opacity: tag, color: "#fff" }}>
          <span>Learn something.</span>
          <span>Build something.</span>
          <span>Launch something.</span>
          <em>
            <BrandMark size={14} /> ActiveXRemote
          </em>
        </div>
      )}
    </div>
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  "equipo-husos": EquipoHusos,
  importar: Importar,
  tareas: Tareas,
  objetivos: Objetivos,
  "okr-hoja": OkrHoja,
  manual: Manual,
  decisiones: Decisiones,
  reuniones: Reuniones,
  "coste-reuniones": CosteReuniones,
  "slack-canales": SlackCanales,
  rituales: Rituales,
  loom: Loom,
  automatizaciones: Automatizaciones,
  errores: Errores,
  permisos: Permisos,
  prueba: Prueba,
  cierre: Cierre,
};
