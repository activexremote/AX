"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Camera, Caret, Cursor, Spot, ease, inn, pop, prog, rise, typed, typingDone, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";

// ══════════════════════════════════════════════════════════
//  Challenge 17 · Contrata talento internacional sin abrir una oficina
//  Las 21 escenas de la versión PRO. El guion (tiempos y narración) está en
//  lib/challenges/videos/talento-internacional.ts: los instantes de aquí van
//  atados a esos subtítulos.
//
//  Deel, Notion y las calculadoras se dibujan como aplicaciones genéricas con
//  trazo propio: sin logotipos, sin badges, sin capturas. Las personas, la
//  empresa y las cifras son un ejemplo inventado e ilustrativo.
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#e6e5ee";
const APP = "#3f4ab8";
const AMBER = "#d97706";
const TEAL = "#0f9d8a";
const CORAL = "#e4462f";
const VIOLET = "#5b4bf5";
const YELLOW = "#fff4cc";

// ── Piezas comunes ────────────────────────────────────────
function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

function Avatar({ name, color, size = 34 }: { name: string; color: string; size?: number }) {
  return (
    <span style={{ display: "grid", placeItems: "center", width: size, height: size, borderRadius: "50%", background: color, color: "#fff", fontWeight: 800, fontSize: size * 0.38, flex: "none" }}>
      {name
        .split(" ")
        .map((w) => w[0])
        .join("")}
    </span>
  );
}

function Chip({ tone, children, solid }: { tone: string; children: ReactNode; solid?: boolean }) {
  return (
    <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 999, background: solid ? tone : `${tone}1f`, color: solid ? "#fff" : tone, fontWeight: 700, fontSize: 12, whiteSpace: "nowrap" }}>
      {children}
    </span>
  );
}

function Example({ x, y, children = "Ejemplo ficticio · cifras ilustrativas" }: { x: number; y: number; children?: ReactNode }) {
  return (
    <span style={{ position: "absolute", left: x, top: y, zIndex: 12, padding: "5px 12px", borderRadius: 999, background: "#fff4dc", color: "#8a5300", fontSize: 12, fontWeight: 700, boxShadow: "0 6px 18px rgba(0,0,0,.12)" }}>
      {children}
    </span>
  );
}

function H({ t, children, dark = true }: { t: number; children: ReactNode; dark?: boolean }) {
  return (
    <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 34, fontSize: 38, color: dark ? "#fff" : INK }}>
      {children}
    </h2>
  );
}

const PEOPLE = {
  val: { name: "Valentina R.", role: "Marketing de contenidos", country: "Argentina · Buenos Aires", mod: "Contractor", tone: TEAL, color: "#7b5cff" },
  tom: { name: "Tomás F.", role: "Operaciones y atención", country: "Portugal · Oporto", mod: "EOR", tone: AMBER, color: CORAL },
};

/** Un campo de formulario que se rellena «tecleando». */
function Field({ t, label, value, at, w = 260, cps = 26, select, hint }: { t: number; label: string; value: string; at: number; w?: number; cps?: number; select?: boolean; hint?: string }) {
  const shown = select ? (t >= at ? value : "") : typed(value, t, at, cps);
  const typing = !select && t >= at && !typingDone(value, t, at, cps);
  const focus = t >= at - 300 && t < at + (select ? 600 : (value.length / cps) * 1000 + 400);
  return (
    <label style={{ display: "grid", gap: 5, width: w }}>
      <small style={{ fontSize: 12, fontWeight: 700, color: MUTED }}>{label}</small>
      <span
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 38,
          padding: "0 12px",
          borderRadius: 9,
          background: "#fff",
          border: `1.5px solid ${focus ? APP : "#d9d7e4"}`,
          boxShadow: focus ? `0 0 0 3px ${APP}22` : undefined,
          fontSize: 14,
          fontWeight: 600,
          color: INK,
          whiteSpace: "nowrap",
          overflow: "hidden",
        }}
      >
        <span>
          {shown}
          {typing && <Caret t={t} color={APP} />}
        </span>
        {select && <span style={{ color: MUTED, fontSize: 11 }}>▾</span>}
      </span>
      {hint && <small style={{ fontSize: 11, color: MUTED }}>{hint}</small>}
    </label>
  );
}

function Radio({ on, title, sub, w = 250 }: { on: boolean; title: string; sub: string; w?: number }) {
  return (
    <div style={{ width: w, padding: "12px 14px", borderRadius: 12, border: `1.5px solid ${on ? APP : LINE}`, background: on ? "#eef0ff" : "#fff", boxShadow: on ? `0 0 0 3px ${APP}22` : undefined, display: "grid", gap: 4 }}>
      <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <i style={{ width: 16, height: 16, borderRadius: "50%", border: `2px solid ${on ? APP : "#bbb8cc"}`, display: "grid", placeItems: "center" }}>
          {on && <i style={{ width: 8, height: 8, borderRadius: "50%", background: APP }} />}
        </i>
        <b style={{ fontSize: 14 }}>{title}</b>
      </span>
      <small style={{ fontSize: 12, color: MUTED, lineHeight: 1.35 }}>{sub}</small>
    </div>
  );
}

// ── Recreación genérica de la plataforma de contratación ──
function HireGlyph({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect x="3" y="3" width="34" height="34" rx="10" fill="#eef0ff" stroke={APP} strokeWidth="2" />
      <circle cx="16" cy="16" r="5" fill="none" stroke={APP} strokeWidth="2" />
      <path d="M8 30c1.5-5 4.5-7 8-7s6.5 2 8 7" fill="none" stroke={APP} strokeWidth="2" strokeLinecap="round" />
      <circle cx="28" cy="15" r="5.5" fill="none" stroke={AMBER} strokeWidth="1.8" />
      <path d="M22.5 15h11M28 9.5c-2 2-2 9 0 11M28 9.5c2 2 2 9 0 11" stroke={AMBER} strokeWidth="1.3" fill="none" />
    </svg>
  );
}

function HireShell({ active, title, crumb, children, right }: { active: string; title: string; crumb?: string; children: ReactNode; right?: ReactNode }) {
  const nav = ["Inicio", "Personas", "Contratos", "Pagos", "Documentos", "Organización"];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f6f6fa", color: INK, fontSize: 14 }}>
      <aside style={{ width: 176, flex: "none", padding: "16px 12px", background: "#fff", borderRight: `1px solid ${LINE}`, display: "grid", alignContent: "start", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <HireGlyph />
          <b style={{ fontSize: 12.5, lineHeight: 1.15 }}>Marea Cerámica<br /><small style={{ fontWeight: 500, color: MUTED }}>cuenta de empresa</small></b>
        </div>
        {nav.map((n) => (
          <span key={n} style={{ padding: "7px 10px", borderRadius: 8, background: n === active ? "#eef0ff" : undefined, color: n === active ? APP : "#55546a", fontWeight: n === active ? 700 : 500, fontSize: 13 }}>
            {n}
          </span>
        ))}
        <span style={{ marginTop: 10, padding: "8px 10px", borderRadius: 8, background: APP, color: "#fff", fontWeight: 700, fontSize: 12.5, textAlign: "center" }}>+ Crear contrato</span>
      </aside>
      <div style={{ flex: 1, padding: "16px 24px", position: "relative", overflow: "hidden" }}>
        {crumb && <small style={{ color: MUTED, fontSize: 12 }}>{crumb}</small>}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <b style={{ fontSize: 21, letterSpacing: "-0.02em" }}>{title}</b>
          {right}
        </div>
        <div style={{ marginTop: 14 }}>{children}</div>
      </div>
    </div>
  );
}

function Steps({ n, labels }: { n: number; labels: string[] }) {
  return (
    <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
      {labels.map((l, i) => (
        <span key={l} style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", borderRadius: 999, fontSize: 12, fontWeight: 700, background: i < n ? "#e7f6f3" : i === n ? "#eef0ff" : "#fff", color: i < n ? TEAL : i === n ? APP : MUTED, border: `1px solid ${i === n ? APP : LINE}` }}>
          {i < n ? "✓" : i + 1} {l}
        </span>
      ))}
    </div>
  );
}

type Status = "Borrador" | "Invitado" | "Pendiente de firma" | "Activo";
const STATUS_TONE: Record<Status, string> = { Borrador: MUTED, Invitado: VIOLET, "Pendiente de firma": AMBER, Activo: TEAL };

function PeopleTable({ t, status, rowsAt = [300, 600], extra }: { t: number; status: [Status, Status]; rowsAt?: number[]; extra?: [string, string] }) {
  const cols = "2fr 1.45fr 1.15fr 1.45fr 1fr";
  return (
    <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${LINE}`, overflow: "hidden" }}>
      <div style={{ display: "grid", gridTemplateColumns: cols, padding: "9px 16px", background: "#fafafe", color: MUTED, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>
        <span>Persona</span>
        <span>País</span>
        <span>Modalidad</span>
        <span>Estado</span>
        <span>{extra ? "Inicio" : "Inicio"}</span>
      </div>
      {[PEOPLE.val, PEOPLE.tom].map((p, i) => (
        <div key={p.name} style={{ display: "grid", gridTemplateColumns: cols, alignItems: "center", padding: "12px 16px", borderTop: "1px solid #efeef5", ...rise(inn(t, rowsAt[i], 400), 10) }}>
          <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Avatar name={p.name} color={p.color} size={32} />
            <span style={{ display: "grid" }}>
              <b style={{ fontSize: 14 }}>{p.name}</b>
              <small style={{ color: MUTED, fontSize: 12 }}>{p.role}</small>
            </span>
          </span>
          <span style={{ fontSize: 13 }}>{p.country}</span>
          <span>
            <Chip tone={p.tone}>{p.mod}</Chip>
          </span>
          <span>
            <Chip tone={STATUS_TONE[status[i]]} solid={status[i] === "Activo"}>
              {status[i] === "Activo" ? "✓ " : ""}
              {status[i]}
            </Chip>
          </span>
          <span style={{ fontSize: 13, color: MUTED }}>{extra ? extra[i] : "11 ene. 2027"}</span>
        </div>
      ))}
    </div>
  );
}

// ── Hoja de cálculo genérica ──────────────────────────────
type Cell = ReactNode;
function Sheet({
  file,
  tabs,
  tab,
  cell,
  formula,
  cols,
  rows,
  rowStart = 1,
  hl,
  inputs,
}: {
  file: string;
  tabs: string[];
  tab: string;
  cell: string;
  formula: string;
  cols: { label: string; w: number }[];
  rows: { cells: Cell[]; style?: CSSProperties; p?: number }[];
  rowStart?: number;
  hl?: [number, number];
  inputs?: [number, number][];
}) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#fff", color: INK, fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", borderBottom: `1px solid ${LINE}` }}>
        <span style={{ width: 22, height: 22, borderRadius: 5, background: "#1f8f5a", display: "grid", placeItems: "center", color: "#fff", fontSize: 12, fontWeight: 800 }}>▦</span>
        <b style={{ fontSize: 14 }}>{file}</b>
        <small style={{ color: MUTED }}>Archivo · Editar · Ver · Insertar · Formato · Datos</small>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 14px", borderBottom: `1px solid ${LINE}`, background: "#fafafe" }}>
        <span style={{ width: 54, padding: "3px 8px", borderRadius: 5, border: `1px solid ${LINE}`, background: "#fff", fontWeight: 700, fontSize: 12 }}>{cell}</span>
        <i style={{ fontStyle: "italic", color: MUTED, fontWeight: 700 }}>fx</i>
        <code style={{ fontFamily: "ui-monospace, monospace", fontSize: 13, color: "#1f5fbf" }}>{formula}</code>
      </div>
      <div style={{ flex: 1, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: `36px ${cols.map((c) => `${c.w}px`).join(" ")}`, background: "#f3f2f8", color: MUTED, fontSize: 11, fontWeight: 700 }}>
          <span />
          {cols.map((c, i) => (
            <span key={i} style={{ padding: "4px 8px", borderLeft: `1px solid ${LINE}`, textAlign: "center" }}>
              {c.label}
            </span>
          ))}
        </div>
        {rows.map((r, ri) => (
          <div key={ri} style={{ display: "grid", gridTemplateColumns: `36px ${cols.map((c) => `${c.w}px`).join(" ")}`, borderTop: `1px solid ${LINE}`, opacity: r.p ?? 1, ...r.style }}>
            <span style={{ padding: "5px 0", textAlign: "center", color: MUTED, fontSize: 11, background: "#f3f2f8" }}>{rowStart + ri}</span>
            {r.cells.map((c, ci) => {
              const isHl = hl && hl[0] === ri && hl[1] === ci;
              const isIn = inputs?.some(([a, b]) => a === ri && b === ci);
              return (
                <span
                  key={ci}
                  style={{
                    padding: "5px 8px",
                    borderLeft: `1px solid ${LINE}`,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    background: isIn ? YELLOW : undefined,
                    outline: isHl ? "2px solid #1f8f5a" : undefined,
                    outlineOffset: -2,
                    textAlign: ci > 0 ? "right" : "left",
                  }}
                >
                  {c}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 2, padding: "0 10px", borderTop: `1px solid ${LINE}`, background: "#fafafe" }}>
        {tabs.map((x) => (
          <span key={x} style={{ padding: "6px 12px", fontSize: 12, fontWeight: x === tab ? 800 : 500, color: x === tab ? "#1f8f5a" : MUTED, borderTop: x === tab ? "2px solid #1f8f5a" : "2px solid transparent", background: x === tab ? "#fff" : undefined }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

function eur(n: number, dec = 0): string {
  return n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: "always" } as Intl.NumberFormatOptions) + " €";
}

// ══════════════════════════════════════════════════════════
//  01 · Intro
// ══════════════════════════════════════════════════════════
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Contrata talento internacional sin abrir una oficina".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#ti-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="ti-ring" x1="0" x2="1">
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
        <h1>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 140, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills">
          {["Contractor", "EOR", "Plan de 30 días"].map((p, i) => (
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
//  02 · El resultado
// ══════════════════════════════════════════════════════════
function Resultado({ t }: SceneProps) {
  const badges = [
    { at: 11500, title: "Coste real calculado", sub: "Tomás, año 1: 41.555 € · Valentina, 6 meses: 8.488 €", tone: AMBER },
    { at: 13000, title: "Modalidad justificada", sub: "Test: 14 / 100 contractor · 100 / 100 empleo", tone: VIOLET },
    { at: 16000, title: "Plan de 30 días en Notion", sub: "30 tareas · buddy · día 1 en su zona horaria", tone: TEAL },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [5200, [640, 360, 1]],
          [6400, [470, 290, 1.35]],
          [10600, [470, 290, 1.35]],
          [11600, [640, 360, 1]],
        ]}
      >
        <AppWindow x={50} y={60} w={820} h={430} url="app.deel.com · Personas" style={rise(inn(t, 0, 700), 40)}>
          <HireShell active="Personas" title="Personas" crumb="Equipo internacional">
            <PeopleTable t={t} status={t > 8000 ? ["Activo", "Activo"] : ["Pendiente de firma", "Pendiente de firma"]} rowsAt={[800, 1200]} />
            <div style={{ display: "flex", gap: 10, marginTop: 14, ...rise(inn(t, 2000)) }}>
              {[
                ["2", "países"],
                ["0", "oficinas"],
                ["2", "contratos activos"],
              ].map(([n, l]) => (
                <span key={l} style={{ flex: 1, padding: "12px 14px", borderRadius: 12, background: "#fff", border: `1px solid ${LINE}` }}>
                  <b style={{ fontSize: 26 }}>{n}</b> <small style={{ color: MUTED }}>{l}</small>
                </span>
              ))}
            </div>
          </HireShell>
        </AppWindow>
        {badges.map((b, i) => (
          <div key={b.title} className="axr-vs__badge" style={{ left: 900, top: 110 + i * 120, width: 330, ...pop(inn(t, b.at, 520)) }}>
            <span style={{ width: 10, alignSelf: "stretch", flex: "none", borderRadius: 6, background: b.tone }} />
            <span>
              <b>{b.title}</b>
              <small>{b.sub}</small>
            </span>
            <i>✓</i>
          </div>
        ))}
      </Camera>
      <Example x={50} y={510} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  03 · Las tres plataformas, comparadas
// ══════════════════════════════════════════════════════════
function Herramientas({ t }: SceneProps) {
  const cols = ["Deel", "Remote", "Oyster"];
  const rows: { k: string; v: [string, string, string]; at: number }[] = [
    { k: "Contractor y EOR en la misma cuenta", v: ["Sí", "Sí", "Sí"], at: 6000 },
    { k: "Tarifa de EOR", v: ["Cotización según país", "Desde 599 USD/mes*", "Desde 599 USD/mes*"], at: 7400 },
    { k: "Gestión de contractors", v: ["Cotización", "Desde 29 USD/mes", "29 USD/mes · 30 días gratis"], at: 8800 },
    { k: "Calculadora de costes pública", v: ["Sí, con desglose", "Sí, total", "Sí"], at: 10200 },
    { k: "Guías de contratación por país", v: ["Sí, en español", "Sí", "Sí"], at: 13600 },
    { k: "Programa para startups", v: ["Consulta su web", "Consulta su web", "Hasta 1.200 USD/persona"], at: 15000 },
    { k: "La trabajas en clase (partner)", v: ["Platinum Partner", "—", "—"], at: 20000 },
  ];
  const pick = t > 13000;
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        3 plataformas · <em>una elegida</em>
      </H>
      <div style={{ position: "absolute", left: 120, top: 110, width: 1040, background: "#fff", borderRadius: 20, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,.35)", ...rise(inn(t, 300, 600), 30) }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr", background: "#f6f6fa", fontWeight: 800 }}>
          <span style={{ padding: "14px 18px", color: MUTED, fontSize: 12, textTransform: "uppercase", letterSpacing: ".08em" }}>Contratar y pagar</span>
          {cols.map((c, i) => (
            <span key={c} style={{ padding: "12px 16px", fontSize: 18, display: "flex", alignItems: "center", gap: 8, background: i === 0 && pick ? "#eef0ff" : undefined, color: i === 0 && pick ? APP : INK, ...pop(inn(t, 600 + i * 500, 500)) }}>
              {c}
              {i === 0 && pick && <Chip tone={APP} solid>Elegida</Chip>}
            </span>
          ))}
        </div>
        {rows.map((r) => (
          <div key={r.k} style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr", borderTop: `1px solid ${LINE}`, ...rise(inn(t, r.at, 450), 8) }}>
            <span style={{ padding: "11px 18px", fontWeight: 600, fontSize: 14 }}>{r.k}</span>
            {r.v.map((v, i) => (
              <span key={i} style={{ padding: "11px 16px", fontSize: 13.5, color: v === "—" ? "#b7b3c8" : INK, background: i === 0 && pick ? "#f6f7ff" : undefined, fontWeight: i === 0 && pick ? 700 : 500 }}>
                {v}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 120, top: 520, width: 1040, display: "flex", justifyContent: "space-between", color: "#b9b2ff", fontSize: 12.5, ...rise(inn(t, 9000)) }}>
        <span>* Tarifas publicadas, contrato anual. Comprobado el 2 dic. 2026: revisa cada web antes de decidir.</span>
        <span>Deel: precio según cotización en su web.</span>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  04 · Enlaces y cuentas
// ══════════════════════════════════════════════════════════
function Cuentas({ t }: SceneProps) {
  const items = [
    { title: "Alta de empresa en Deel", url: "app.deel.com/signup", detail: "Con tu email de trabajo · enlace con UTM en Recursos", at: 3500, tone: APP },
    { title: "Calculadora de costes de empleo", url: "deel.com/es/employee-cost-calculator", detail: "Pública · puede pedirte un email para el desglose", at: 7500, tone: AMBER },
    { title: "Segunda calculadora, para contrastar", url: "remote.com/resources/employee-cost-calculator", detail: "Gratis · te da el total", at: 9500, tone: AMBER },
    { title: "Notion", url: "notion.so/signup", detail: "Plan Free · importas el plan de 30 días", at: 12000, tone: INK },
    { title: "Datos legales de tu empresa", url: "razón social · NIF · dirección fiscal · firmante", detail: "Y un método de pago de empresa", at: 16500, tone: TEAL },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={{ left: 200, top: 50, width: 880, padding: "26px 34px", ...rise(inn(t, 0, 600), 30) }}>
        <span className="axr-vs__card-kicker">Preparación · enlaces y cuentas</span>
        <h3 style={{ margin: "4px 0 16px", fontSize: 28 }}>Ábrelos ahora, cada uno en su pestaña</h3>
        <ul style={{ gap: 10 }}>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={{ ...rise(inn(t, 400 + i * 250), 12), padding: "10px 14px" }} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                <span style={{ width: 8, height: 34, borderRadius: 4, background: it.tone, flex: "none" }} />
                <span>
                  <b style={{ fontSize: 16 }}>{it.title}</b>
                  <small style={{ fontFamily: "ui-monospace, monospace", color: APP, fontSize: 13 }}>{it.url}</small>
                  <small style={{ fontSize: 12 }}>{it.detail}</small>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <Cursor
        t={t}
        path={[
          [1500, [1000, 640]],
          [3300, [262, 196]],
          [7300, [262, 196]],
          [7700, [262, 276]],
          [9300, [262, 276]],
          [9700, [262, 356]],
          [11800, [262, 356]],
          [12200, [262, 436]],
          [16300, [262, 436]],
          [16700, [262, 516]],
          [19000, [700, 600]],
        ]}
        clicks={[3500, 7700, 9700, 12200, 16700]}
      />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  05 · La ficha del puesto
// ══════════════════════════════════════════════════════════
function Ficha({ t }: SceneProps) {
  const rows: [string, string, string, number][] = [
    ["Puesto", "Marketing de contenidos", "Operaciones y atención", 6000],
    ["País · zona horaria", "Buenos Aires · UTC−3", "Oporto · UTC+0", 7000],
    ["Dedicación", "20 h/semana", "40 h/semana", 8000],
    ["Duración", "6 meses, con fin", "Indefinida", 9000],
    ["Cómo se dirige", "Por entregables, con autonomía", "Horario y tareas diarias", 12000],
    ["Herramientas", "Propias", "Portátil y cuentas de la empresa", 14000],
    ["Primeros 30 días", "Calendario + 2 artículos", "Flujo de pedidos documentado", 17500],
    ["Retribución", "1.600 USD/mes fijos", "26.000 € brutos/año · 14 pagas", 19000],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__note" style={{ left: 120, top: 84, width: 1040, padding: "22px 30px", ...rise(inn(t, 0, 600), 30) }}>
        <div className="axr-vs__note-head">
          <span>Ficha del puesto · Marea Cerámica</span>
          <small>Bilbao · tienda online de cerámica · ejemplo ficticio</small>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "220px 1fr 1fr", gap: 10, padding: "6px 0 8px", fontSize: 13, fontWeight: 800, color: MUTED }}>
          <span />
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Avatar name={PEOPLE.val.name} color={PEOPLE.val.color} size={26} /> {PEOPLE.val.name}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Avatar name={PEOPLE.tom.name} color={PEOPLE.tom.color} size={26} /> {PEOPLE.tom.name}
          </span>
        </div>
        {rows.map(([k, a, b, at]) => {
          const key = k === "Cómo se dirige";
          const on = t >= at;
          return (
            <div
              key={k}
              className={`axr-vs__note-row${on ? " is-on" : ""}`}
              style={{ gridTemplateColumns: "220px 1fr 1fr", padding: "8px 0", fontSize: 16, background: key && t > 12000 && t < 17500 ? "#fff1cc" : undefined, borderRadius: 8 }}
            >
              <b>{k}</b>
              <span>{on ? a : ""}</span>
              <span>{on ? b : ""}</span>
            </div>
          );
        })}
      </div>
      <Spot t={t} at={12000} until={17300} x={130} y={342} w={1020} h={34} />
      <Turn t={t} at={21000} min={4} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  06 · Las tres modalidades
// ══════════════════════════════════════════════════════════
function Modalidades({ t }: SceneProps) {
  const cards = [
    { k: "Contractor", at: 4000, tone: TEAL, who: "Nadie la emplea: factura sus servicios", time: "Días", fit: "Proyectos y entregables, con autonomía", risk: "Que en la práctica sea un empleo" },
    { k: "EOR", at: 9500, tone: AMBER, who: "El proveedor, con su entidad en el país", time: "Días o pocas semanas", fit: "Relación estable, dirigida por ti", risk: "Coste y límites del modelo en algunos países" },
    { k: "Entidad propia", at: 15000, tone: VIOLET, who: "Tu sociedad local, con tu nómina", time: "Meses", fit: "5 o más personas en un país, a largo plazo", risk: "Coste fijo y cierre lento" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        Tres caminos · <em>sin oficina</em>
      </H>
      {cards.map((c, i) => (
        <div key={c.k} style={{ position: "absolute", boxSizing: "border-box", left: 90 + i * 375, top: 120, width: 350, padding: 22, borderRadius: 20, background: "#fff", color: INK, display: "grid", gap: 12, boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(inn(t, c.at, 600)) }}>
          <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 12, height: 12, borderRadius: 4, background: c.tone }} />
            <b style={{ fontSize: 24, letterSpacing: "-0.02em" }}>{c.k}</b>
          </span>
          {[
            ["Quién emplea", c.who],
            ["Hasta empezar", c.time],
            ["Encaja con", c.fit],
            ["Riesgo", c.risk],
          ].map(([a, b]) => (
            <span key={a} style={{ display: "grid", gap: 2, paddingTop: 8, borderTop: `1px dashed ${LINE}` }}>
              <small style={{ fontSize: 11, color: MUTED, fontWeight: 800, textTransform: "uppercase", letterSpacing: ".06em" }}>{a}</small>
              <span style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.3 }}>{b}</span>
            </span>
          ))}
        </div>
      ))}
      <div className="axr-vs__rule" style={{ left: 380, bottom: 120, maxWidth: 520, textAlign: "center", ...pop(inn(t, 20500, 500)) }}>
        <b>La regla</b>
        No elijas por precio: elige por la relación que es de verdad.
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  07 · Test de clasificación (hoja del kit)
// ══════════════════════════════════════════════════════════
const INDICATORS: [string, number, string, string][] = [
  ["Fijas su horario o franjas", 12, "No", "Sí"],
  ["Instrucciones del día a día", 12, "No", "Sí"],
  ["Estable, sin fecha de fin", 10, "No", "Sí"],
  ["Importe fijo periódico", 8, "Sí", "Sí"],
  ["Sólo o casi sólo para ti", 10, "No", "Sí"],
  ["Usa tus equipos y cuentas", 6, "No", "Sí"],
  ["En tu organigrama", 8, "No", "Sí"],
  ["No puede subcontratar", 6, "Sí", "Sí"],
  ["Sin riesgo económico", 8, "No", "Sí"],
  ["Le apruebas vacaciones", 8, "No", "Sí"],
  ["Sin alta propia ni clientes", 6, "No", "Sí"],
  ["Mismo trabajo que plantilla", 6, "No", "Sí"],
];

function Test({ t }: SceneProps) {
  const ans = (v: string, at: number, i: number) => {
    if (t < at + i * 260) return "";
    return <span style={{ fontWeight: 800, color: v === "Sí" ? CORAL : TEAL }}>{v}</span>;
  };
  const vScore = Math.round(14 * prog(t, 12000, 13400));
  const tScore = Math.round(100 * prog(t, 16000, 17600));
  const rows = [
    ...INDICATORS.map(([k, w, v, tm], i) => ({ cells: [k, w, ans(v, 6500, i), ans(tm, 9500, i)] as Cell[], p: inn(t, 600 + i * 120, 300) })),
    { cells: ["Suma de pesos", 100, "", ""] as Cell[], style: { background: "#e7f6f3", fontWeight: 700 } },
    {
      cells: ["Puntuación de relación laboral", "", t > 12000 ? <b>{vScore}</b> : "", t > 16000 ? <b>{tScore}</b> : ""] as Cell[],
      style: { background: "#e7f6f3", fontWeight: 700 },
    },
    {
      cells: ["Resultado", "", t > 13400 ? <b style={{ color: TEAL }}>Contractor</b> : "", t > 17600 ? <b style={{ color: CORAL }}>Empleo</b> : ""] as Cell[],
      style: { background: "#e7f6f3" },
    },
  ];
  const formula = t < 12000 ? '=IF(COUNTA(C5:C16)<12,"Responde los 12",…)' : '=SUMPRODUCT(--(C5:C16="Sí"),$B$5:$B$16)';
  const matrix = [
    ["Contractor", 2.9],
    ["EOR", 4.1],
    ["Entidad propia", 3.3],
  ] as const;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={760} h={580} url="matriz-clasificacion-y-modalidad.xlsx" style={rise(inn(t, 0, 600), 30)}>
        <Sheet
          file="matriz-clasificacion-y-modalidad.xlsx"
          tabs={["Instrucciones", "Test", "Modalidad", "Fuentes"]}
          tab="Test"
          cell={t < 12000 ? "C5" : "C18"}
          formula={formula}
          cols={[
            { label: "A · Indicador («Sí» = empleo)", w: 300 },
            { label: "B · Peso", w: 70 },
            { label: "C · Valentina", w: 150 },
            { label: "D · Tomás", w: 150 },
          ]}
          rowStart={5}
          rows={rows}
          hl={t > 12000 && t < 16000 ? [13, 2] : t > 16000 ? [13, 3] : undefined}
          inputs={INDICATORS.flatMap((_, i) => [[i, 2] as [number, number], [i, 3] as [number, number]])}
        />
      </AppWindow>
      <div style={{ position: "absolute", boxSizing: "border-box", left: 830, top: 96, width: 410, padding: 22, borderRadius: 18, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.2)", display: "grid", gap: 10, ...pop(inn(t, 18500, 600)) }}>
        <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: ".08em", textTransform: "uppercase", fontSize: 12 }}>Pestaña «Modalidad» · Tomás</small>
        <b style={{ fontSize: 18 }}>Puntuación ponderada (sobre 5)</b>
        {matrix.map(([k, v], i) => {
          const w = (v / 5) * 100 * inn(t, 19300 + i * 400, 900);
          const win = k === "EOR" && t > 21000;
          return (
            <div key={k} style={{ display: "grid", gap: 4 }}>
              <span style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}>
                {k} <span>{v.toFixed(2).replace(".", ",")}</span>
              </span>
              <span style={{ height: 12, borderRadius: 6, background: "#f0eff6", overflow: "hidden" }}>
                <i style={{ display: "block", height: "100%", width: `${w}%`, borderRadius: 6, background: win ? AMBER : "#c9c4e6" }} />
              </span>
            </div>
          );
        })}
        <small style={{ color: MUTED, fontSize: 12, lineHeight: 1.4 }}>Pesos: riesgo de clasificación 30 · tiempo 20 · coste 20 · control 10 · escalabilidad 10 · salida 10</small>
      </div>
      <div className="axr-vs__rule" style={{ left: 830, bottom: 130, maxWidth: 410, ...pop(inn(t, 24000, 500)) }}>
        <b>Criterio general</b>
        Inspirado en las presunciones de empleo de cada país. Confírmalo con una asesoría.
      </div>
      <Turn t={t} at={26500} min={5} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  08 · La calculadora pública de costes (recreación genérica)
// ══════════════════════════════════════════════════════════
const BREAKDOWN: [string, number, string][] = [
  ["Salario bruto (14 pagas prorrateadas)", 2166.67, ""],
  ["Seguridad social de la empresa (TSU 23,75 %)", 514.58, "seg-social.pt"],
  ["Seguro de accidentes de trabajo (≈ 1 %)", 21.67, "aseguradora"],
  ["Subsidio de alimentación (6 €/día)", 115.0, "ilustrativo"],
  ["Salud y seguridad laboral", 12.5, "ilustrativo"],
  ["Otros costes obligatorios (≈ 1,5 %)", 32.5, "ilustrativo"],
];

function Calculadora({ t }: SceneProps) {
  const shown = t > 8800;
  const total = BREAKDOWN.reduce((a, [, v]) => a + v, 0);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={80} y={30} w={1120} h={570} url="deel.com/es/employee-cost-calculator" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fbfaff", color: INK, padding: "22px 30px", display: "grid", gridTemplateColumns: "360px 1fr", gap: 28 }}>
          <div style={{ display: "grid", alignContent: "start", gap: 14 }}>
            <b style={{ fontSize: 22, letterSpacing: "-0.02em" }}>Calculadora de costes de empleo</b>
            <small style={{ color: MUTED }}>Recreación genérica · sin cuenta</small>
            <Field t={t} label="País" value="Portugal" at={5600} w={320} select />
            <Field t={t} label="Moneda" value="EUR · euro" at={6600} w={320} select />
            <Field t={t} label="Salario bruto anual" value="26.000" at={7200} w={320} cps={14} />
            <span style={{ marginTop: 4, height: 42, borderRadius: 10, background: APP, color: "#fff", fontWeight: 800, display: "grid", placeItems: "center", transform: `scale(${t > 8500 && t < 8700 ? 0.96 : 1})` }}>Calcular coste</span>
          </div>
          <div style={{ background: "#fff", borderRadius: 16, border: `1px solid ${LINE}`, padding: "18px 22px", opacity: shown ? 1 : 0.35 }}>
            <span style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <b style={{ fontSize: 17 }}>Desglose mensual del empleador</b>
              <small style={{ color: MUTED }}>Portugal · EUR</small>
            </span>
            <div style={{ marginTop: 10, display: "grid" }}>
              {BREAKDOWN.map(([k, v, src], i) => {
                const p = inn(t, 10000 + i * 700, 400);
                const hl = t > 17000 && t < 21500 && i > 0;
                return (
                  <div key={k} style={{ display: "grid", gridTemplateColumns: "1fr 120px 110px", alignItems: "center", padding: "10px 6px", borderTop: `1px solid ${LINE}`, opacity: shown ? p : 0, background: hl ? "#fff7e3" : undefined }}>
                    <span style={{ fontSize: 14 }}>{k}</span>
                    <b style={{ textAlign: "right", fontSize: 14 }}>{eur(v, 2)}</b>
                    <small style={{ textAlign: "right", color: "#8a5300", fontSize: 11 }}>{src}</small>
                  </div>
                );
              })}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 120px 110px", padding: "12px 6px", borderTop: `2px solid ${INK}`, opacity: shown ? inn(t, 14500, 400) : 0 }}>
                <b>Coste del empleador al mes</b>
                <b style={{ textAlign: "right" }}>{eur(total, 2)}</b>
                <small style={{ textAlign: "right", color: MUTED, fontSize: 11 }}>sin cuota del servicio</small>
              </div>
            </div>
          </div>
        </div>
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [4800, [900, 650]],
          [5500, [440, 210]],
          [6500, [440, 272]],
          [7100, [440, 334]],
          [8300, [280, 404]],
          [9500, [760, 300]],
          [21800, [1060, 250]],
        ]}
        clicks={[5600, 6600, 7200, 8500]}
      />
      <Example x={100} y={606}>Ejemplo ilustrativo · tasas a comprobar en la fuente oficial</Example>
      <Toast t={t} at={22200} until={26000} x={820} y={606} tone="ok">
        ✓ Copiado a «Supuestos»
      </Toast>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  09 · La calculadora del kit (Excel / Sheets)
// ══════════════════════════════════════════════════════════
function HojaCoste({ t }: SceneProps) {
  const dash = t > 11000;
  const tab = dash ? "Dashboard" : "Cálculo";
  const calcRows: { cells: Cell[]; style?: CSSProperties }[] = [
    { cells: ["Tomás F. · EOR (Portugal)", "", ""], style: { background: "#eef0ff", fontWeight: 700 } },
    { cells: ["Salario bruto", "2.166,67 €", "26.000,00 €"] },
    { cells: ["Seguridad social empresa (TSU)", "514,58 €", "6.175,00 €"] },
    { cells: ["Seguro de accidentes de trabajo", "21,67 €", "260,00 €"] },
    { cells: ["Subsidio de alimentación", "115,00 €", "1.380,00 €"] },
    { cells: ["Salud y seguridad laboral", "12,50 €", "150,00 €"] },
    { cells: ["Otros costes obligatorios", "32,50 €", "390,00 €"] },
    { cells: ["Cuota del proveedor de EOR (ejemplo)", "600,00 €", "7.200,00 €"] },
    { cells: ["Total EOR", "3.462,92 €", "41.555,00 €"], style: { background: "#e7f6f3", fontWeight: 800 } },
  ];
  const formula = t < 5500 ? "26000" : "=Supuestos!$B$12*Supuestos!$B$14";
  const bars = [
    { k: "EOR · año 1", v: 41555, tone: AMBER, at: 12000 },
    { k: "Entidad propia · año 1", v: 42255, tone: VIOLET, at: 17500 },
    { k: "Salario bruto", v: 26000, tone: "#c9c4e6", at: 13000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={800} h={570} url="calculadora-coste-contractor-vs-eor.xlsx" style={rise(inn(t, 0, 600), 30)}>
        {!dash ? (
          <Sheet
            file="calculadora-coste-contractor-vs-eor.xlsx"
            tabs={["Instrucciones", "Supuestos", "Cálculo", "Escenarios", "Dashboard", "Fuentes"]}
            tab={tab}
            cell={t < 5500 ? "B12" : "C12"}
            formula={formula}
            cols={[
              { label: "A · Concepto", w: 330 },
              { label: "B · Mensual", w: 170 },
              { label: "C · Anual", w: 190 },
            ]}
            rowStart={10}
            rows={calcRows.map((r, i) => ({ ...r, p: inn(t, 400 + i * 180, 300) }))}
            hl={t > 5500 ? [2, 2] : undefined}
          />
        ) : (
          <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: "20px 26px", display: "grid", alignContent: "start", gap: 14 }}>
            <b style={{ fontSize: 20 }}>Dashboard · Marea Cerámica (ejemplo)</b>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {[
                ["Tomás con EOR · año 1", "41.555 €", AMBER, 11600],
                ["Sobrecoste sobre el bruto", "59,8 %", CORAL, 14500],
                ["Valentina · 6 meses", "8.488 €", TEAL, 22500],
              ].map(([k, v, c, at]) => (
                <span key={k as string} style={{ padding: "12px 14px", borderRadius: 12, border: `1px solid ${LINE}`, display: "grid", ...pop(inn(t, at as number, 500)) }}>
                  <small style={{ color: MUTED, fontSize: 12 }}>{k}</small>
                  <b style={{ fontSize: 28, color: c as string }}>{v}</b>
                </span>
              ))}
            </div>
            <b style={{ fontSize: 14, color: MUTED }}>Tomás F. · coste del primer año</b>
            {bars.map((b) => (
              <div key={b.k} style={{ display: "grid", gridTemplateColumns: "190px 1fr 90px", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{b.k}</span>
                <span style={{ height: 22, borderRadius: 6, background: "#f3f2f8", overflow: "hidden" }}>
                  <i style={{ display: "block", height: "100%", width: `${(b.v / 45000) * 100 * inn(t, b.at, 900)}%`, background: b.tone, borderRadius: 6 }} />
                </span>
                <b style={{ fontSize: 13, textAlign: "right" }}>{t > b.at ? eur(b.v) : ""}</b>
              </div>
            ))}
            <span style={{ padding: "10px 14px", borderRadius: 10, background: "#f7f6fb", fontSize: 13, ...rise(inn(t, 19000)) }}>
              Recomendación con estos supuestos: <b>EOR, más barato en el año 1 y empieza ya</b> (la entidad tarda ≈ 3 meses).
            </span>
          </div>
        )}
      </AppWindow>
      <div style={{ position: "absolute", left: 870, top: 50, width: 370, display: "grid", gap: 12 }}>
        <div style={{ padding: "16px 18px", borderRadius: 16, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.18)", ...pop(inn(t, 1200, 500)) }}>
          <small style={{ color: VIOLET, fontWeight: 800, fontSize: 12, letterSpacing: ".08em", textTransform: "uppercase" }}>Supuestos · celdas amarillas</small>
          {[
            ["Salario bruto anual", "26.000 €"],
            ["TSU empresa", "23,75 %"],
            ["Cuota del proveedor", "tu cotización"],
            ["Tipo de cambio", "0,86 €/USD"],
          ].map(([k, v]) => (
            <span key={k} style={{ display: "flex", justifyContent: "space-between", marginTop: 8, padding: "7px 10px", borderRadius: 8, background: YELLOW, fontSize: 14 }}>
              {k} <b>{v}</b>
            </span>
          ))}
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: INK, color: "#fff", fontSize: 13.5, lineHeight: 1.45, ...pop(inn(t, 5800, 500)) }}>
          <b style={{ color: "#ffd38a" }}>C12</b> = salario × TSU
          <br />
          <code style={{ fontSize: 12, color: "#b9b2ff" }}>=Supuestos!$B$12*Supuestos!$B$14</code>
        </div>
      </div>
      <Example x={60} y={606}>Ejemplo ficticio · la cuota del proveedor es una cifra redonda: pon la tuya</Example>
      <Turn t={t} at={26500} min={7} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  10 · La organización
// ══════════════════════════════════════════════════════════
function Organizacion({ t }: SceneProps) {
  const fields: [string, string, number, boolean?][] = [
    ["Razón social", "Marea Cerámica, S.L.", 3800],
    ["NIF", "B-00000000 (ejemplo)", 5300],
    ["Dirección fiscal", "Calle Ercilla 00, 48009 Bilbao, España", 6800],
    ["Persona firmante", "Laura M. · Directora general", 9200],
    ["Método de pago", "Transferencia SEPA desde la cuenta de empresa", 11200, true],
  ];
  const done = fields.filter(([, , at]) => t > at + 1200).length;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={80} y={36} w={1120} h={560} url="app.deel.com · Organización" style={rise(inn(t, 0, 600), 30)}>
        <HireShell active="Organización" title="Datos de la organización" crumb="Ajustes de la empresa · se rellena una vez">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 260px", gap: 22 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {fields.map(([k, v, at, sel]) => (
                <div key={k} style={{ gridColumn: k === "Dirección fiscal" || k === "Método de pago" ? "1 / span 2" : undefined }}>
                  <Field t={t} label={k} value={v} at={at} w={k === "Dirección fiscal" || k === "Método de pago" ? 600 : 290} select={sel} cps={30} />
                </div>
              ))}
            </div>
            <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${LINE}`, padding: 16, display: "grid", alignContent: "start", gap: 10 }}>
              <b style={{ fontSize: 14 }}>Perfil de la empresa</b>
              <span style={{ height: 10, borderRadius: 5, background: "#f0eff6", overflow: "hidden" }}>
                <i style={{ display: "block", height: "100%", width: `${(done / 5) * 100}%`, background: done === 5 ? TEAL : APP, borderRadius: 5, transition: "width .3s" }} />
              </span>
              <small style={{ color: MUTED }}>{done} de 5 completados</small>
              {done < 5 ? <Chip tone={AMBER}>Los contratos siguen en borrador</Chip> : <Chip tone={TEAL} solid>✓ Lista para contratar</Chip>}
            </div>
          </div>
        </HireShell>
      </AppWindow>
      <Spot t={t} at={14500} until={18200} x={1006} y={150} w={160} h={140} />
      <Example x={100} y={606}>Recreación genérica · datos de ejemplo</Example>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  11 · Contrato de contractor
// ══════════════════════════════════════════════════════════
function Contractor({ t }: SceneProps) {
  const step = t < 5000 ? 0 : t < 12000 ? 1 : 2;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={80} y={36} w={1120} h={560} url="app.deel.com · Crear contrato" style={rise(inn(t, 0, 600), 30)}>
        <HireShell active="Contratos" title="Crear contrato · Valentina R." crumb="Contratos › Nuevo">
          <Steps n={step} labels={["Tipo", "Pago", "Detalles", "Alcance", "Revisar y firmar"]} />
          {step === 0 && (
            <div style={{ display: "flex", gap: 14 }}>
              <Radio on={t > 2500} title="Contratista independiente" sub="Factura sus servicios. Tú pagas por lo acordado." w={300} />
              <Radio on={false} title="Empleado a través de EOR" sub="El proveedor emplea en su país; tú diriges." w={300} />
              <Radio on={false} title="Empleado con tu entidad" sub="Si ya tienes sociedad y nómina allí." w={240} />
            </div>
          )}
          {step === 1 && (
            <div style={{ display: "flex", gap: 14 }}>
              <Radio on={t > 6500} title="Tarifa fija" sub="Mismo importe cada ciclo. Servicio continuo." w={270} />
              <Radio on={false} title="Por horas" sub="Cada parte de horas se aprueba antes del pago." w={270} />
              <Radio on={false} title="Por hitos" sub="Pagas al aprobar cada entrega cerrada." w={270} />
            </div>
          )}
          {step === 2 && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, maxWidth: 880 }}>
              <Field t={t} label="Cargo" value="Marketing de contenidos" at={12300} w={270} cps={30} />
              <Field t={t} label="País de residencia" value="Argentina" at={13600} w={270} select />
              <Field t={t} label="Moneda" value="USD" at={14200} w={270} select />
              <Field t={t} label="Fecha de inicio" value="11/01/2027" at={15200} w={270} cps={20} />
              <Field t={t} label="Fecha de fin" value="10/07/2027" at={16600} w={270} cps={20} />
              <Field t={t} label="Ciclo de pago" value="Mensual · último día" at={19500} w={270} select />
              <Field t={t} label="Importe por ciclo" value="1.600,00" at={18600} w={270} cps={16} hint="Sin horario ni jornada: no es un empleo" />
              <Field t={t} label="Primera factura" value="31/01/2027" at={20600} w={270} select />
            </div>
          )}
        </HireShell>
      </AppWindow>
      {step === 1 && (
        <div style={{ position: "absolute", left: 320, top: 330, display: "flex", gap: 14, ...rise(inn(t, 7600)) }}>
          {[
            ["Fija", "Servicio mensual de contenidos", TEAL],
            ["Horas", "Revisas partes cada semana", AMBER],
            ["Hitos", "Proyecto con entregas cerradas", VIOLET],
          ].map(([a, b, c]) => (
            <span key={a} style={{ width: 270, padding: "10px 14px", borderRadius: 12, background: "#fff", border: `1px dashed ${c}`, fontSize: 13 }}>
              <b style={{ color: c }}>{a}:</b> {b}
            </span>
          ))}
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [1500, [900, 640]],
          [2400, [420, 260]],
          [5800, [420, 260]],
          [6400, [400, 260]],
          [11500, [600, 450]],
          [12200, [380, 270]],
          [18400, [380, 400]],
          [24000, [700, 560]],
        ]}
        clicks={[2500, 6500, 12300, 18600]}
      />
      <div className="axr-vs__rule" style={{ left: 880, bottom: 180, maxWidth: 300, ...pop(inn(t, 23500, 500)) }}>
        <b>Fíjate</b>
        Ni horario ni jornada ni vacaciones: eso es de un empleo.
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  12 · El alcance del trabajo (SOW)
// ══════════════════════════════════════════════════════════
const SOW_LINES = [
  "Calendario editorial: 12 piezas/mes (8 posts, 2 reels, 2 artículos). Entrega: día 25.",
  "Artículos de blog: 2/mes, 1.000–1.400 palabras, con palabra clave.",
  "Newsletter: 2 envíos al mes a la lista de la tienda.",
  "Informe mensual: alcance, tráfico, suscripciones y ventas atribuidas. Día 5.",
  "Fuera del alcance: fotografía, anuncios de pago, atención al cliente.",
  "Aceptación: aprobado por la Empresa en 3 días laborables.",
];

function Alcance({ t }: SceneProps) {
  const pasted = t > 6200;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 40, top: 40, width: 420, height: 540, padding: "22px 24px", borderRadius: 8, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.18)", color: INK, ...rise(inn(t, 0, 600), 30) }}>
        <small style={{ color: "#2b579a", fontWeight: 800, fontSize: 11 }}>contrato-servicios-contractor-orientativo.docx</small>
        <b style={{ display: "block", fontSize: 18, margin: "8px 0 4px" }}>Anexo I · Alcance del trabajo</b>
        <small style={{ color: "#8a5300", fontSize: 11 }}>Modelo orientativo · revísalo con una persona abogada</small>
        <div style={{ marginTop: 12, display: "grid", gap: 0, border: `1px solid ${LINE}`, borderRadius: 6, overflow: "hidden" }}>
          {[
            ["Entregable", "Frecuencia", "Aceptación"],
            ["Calendario editorial", "Mensual, día 25", "Aprobado antes del 1"],
            ["Artículos de blog", "2 al mes", "Publicados"],
            ["Newsletter", "Quincenal", "Programada"],
            ["Informe de resultados", "Mensual, día 5", "Con datos del mes"],
            ["Reunión", "Quincenal", "Acta breve"],
          ].map((r, i) => (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr", fontSize: 11.5, background: i === 0 ? "#dfe7f5" : i % 2 ? "#fff" : "#f7f9fd", fontWeight: i === 0 ? 800 : 500 }}>
              {r.map((c) => (
                <span key={c} style={{ padding: "6px 7px", borderLeft: `1px solid ${LINE}` }}>
                  {c}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 14, display: "grid", gap: 8 }}>
          {[
            ["6. Propiedad intelectual", "Se ceden a la Empresa todos los entregables, desde su pago.", 15500],
            ["7. Confidencialidad", "Durante el contrato y 2 años después.", 18000],
          ].map(([k, v, at]) => (
            <div key={k as string} style={{ padding: "8px 10px", borderRadius: 8, background: t > (at as number) ? "#e7f6f3" : "#f7f6fb", fontSize: 12.5, ...rise(inn(t, at as number), 8) }}>
              <b>{t > (at as number) + 600 ? "✓ " : ""}{k}</b>
              <br />
              {v}
            </div>
          ))}
        </div>
      </div>
      <AppWindow x={490} y={40} w={760} h={540} url="app.deel.com · Crear contrato › Alcance" style={rise(inn(t, 300, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f6f6fa", padding: "18px 22px", color: INK }}>
          <Steps n={3} labels={["Tipo", "Pago", "Detalles", "Alcance", "Firmar"]} />
          <b style={{ fontSize: 15 }}>Alcance del trabajo</b>
          <small style={{ display: "block", color: MUTED, margin: "2px 0 8px" }}>Describe qué entrega, con qué frecuencia y cómo se acepta.</small>
          <div style={{ minHeight: 250, padding: "12px 14px", borderRadius: 10, background: "#fff", border: `1.5px solid ${pasted ? APP : "#d9d7e4"}`, fontSize: 13, lineHeight: 1.5 }}>
            {pasted ? (
              SOW_LINES.map((l, i) => (
                <div key={i} style={{ opacity: inn(t, 6200 + i * 160, 250) }}>
                  – {l}
                </div>
              ))
            ) : (
              <span style={{ color: "#b0adc0" }}>Ayudar con marketing…</span>
            )}
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 12, ...rise(inn(t, 11000)) }}>
            <Chip tone={CORAL}>✕ «Ayudar con marketing»</Chip>
            <Chip tone={TEAL}>✓ Entregable · frecuencia · aceptación</Chip>
          </div>
        </div>
      </AppWindow>
      <Toast t={t} at={4600} until={6800} x={760} y={300}>
        ⌘V Pegado desde el Anexo I
      </Toast>
      <Turn t={t} at={21500} min={8} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  13 · Contrato por EOR
// ══════════════════════════════════════════════════════════
function Eor({ t }: SceneProps) {
  const est = t > 15000;
  const lines: [string, string][] = [
    ["Salario bruto mensual (×12)", "2.166,67 €"],
    ["Cotizaciones y seguros de la empresa", "536,25 €"],
    ["Subsidios y otros costes obligatorios", "160,00 €"],
    ["Cuota del servicio", "según tu cotización"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={1160} h={560} url="app.deel.com · Crear contrato · EOR" style={rise(inn(t, 0, 600), 30)}>
        <HireShell active="Contratos" title="Crear contrato · Tomás F." crumb="Contratos › Nuevo › Empleado a través de EOR">
          <Steps n={t < 10000 ? 1 : t < 21500 ? 2 : 3} labels={["País", "Puesto", "Salario", "Revisión de cumplimiento"]} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 330px", gap: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, alignContent: "start" }}>
              <Field t={t} label="País de empleo" value="Portugal" at={2600} w={280} select />
              <Field t={t} label="Cargo" value="Operaciones y atención al cliente" at={5200} w={280} cps={34} />
              <Field t={t} label="Jornada" value="Completa · 40 h/semana" at={7000} w={280} select />
              <Field t={t} label="Duración" value="Indefinida" at={7800} w={280} select />
              <Field t={t} label="Fecha de inicio" value="11/01/2027" at={8600} w={280} cps={22} />
              <Field t={t} label="Salario bruto anual" value="26.000,00 €" at={10400} w={280} cps={14} hint="14 pagas: 12 + vacaciones + Navidad" />
            </div>
            <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${est ? APP : LINE}`, padding: 16, opacity: est ? 1 : 0.4 }}>
              <b style={{ fontSize: 14 }}>Coste estimado del empleador</b>
              <small style={{ display: "block", color: MUTED, fontSize: 11.5 }}>Mensual · ilustrativo · cambia cada año</small>
              {lines.map(([k, v], i) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: 8, padding: "8px 0", borderTop: `1px solid ${LINE}`, fontSize: 12.5, opacity: est ? inn(t, 15300 + i * 400, 300) : 0 }}>
                  <span>{k}</span>
                  <b style={{ whiteSpace: "nowrap" }}>{v}</b>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", padding: "9px 0 0", borderTop: `2px solid ${INK}`, fontSize: 13, opacity: est ? inn(t, 17000, 300) : 0 }}>
                <b>Sin cuota del servicio</b>
                <b>2.862,92 €</b>
              </div>
            </div>
          </div>
          <div style={{ marginTop: 14, display: "flex", gap: 12, alignItems: "center", ...rise(inn(t, 21500)) }}>
            <Chip tone={AMBER}>Revisión de cumplimiento local en curso</Chip>
            <small style={{ color: MUTED }}>El proveedor prepara la oferta con su entidad en Portugal</small>
          </div>
        </HireShell>
      </AppWindow>
      <div className="axr-vs__badge" style={{ left: 880, top: 470, width: 330, ...pop(inn(t, 18500, 500)) }}>
        <span>
          <b>Tu hoja: 2.862,92 €/mes sin cuota</b>
          <small>34.355 € al año · cuadra con «Cálculo»</small>
        </span>
        <i>✓</i>
      </div>
      <Cursor
        t={t}
        path={[
          [1800, [900, 640]],
          [2500, [400, 230]],
          [5100, [700, 230]],
          [6900, [400, 290]],
          [7700, [700, 290]],
          [8500, [400, 350]],
          [10300, [700, 350]],
          [14800, [1010, 260]],
          [20000, [1010, 520]],
        ]}
        clicks={[2600, 5200, 7000, 7800, 8600, 10400]}
      />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  14 · Invitaciones y firma
// ══════════════════════════════════════════════════════════
function Invitacion({ t }: SceneProps) {
  const s = (a: number, b: number, c: number): Status => (t > c ? "Activo" : t > b ? "Pendiente de firma" : t > a ? "Invitado" : "Borrador");
  const status: [Status, Status] = [s(1800, 6500, 14000), s(2400, 9000, 15200)];
  const checks = ["Cuenta creada", "Documentos subidos", "Método de cobro elegido", "Contrato firmado"];
  const nCheck = Math.min(4, Math.floor(prog(t, 3200, 14000) * 4 + (t > 14000 ? 1 : 0)));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={820} h={420} url="app.deel.com · Personas" style={rise(inn(t, 0, 600), 30)}>
        <HireShell active="Personas" title="Personas" crumb="Estado de cada contratación">
          <PeopleTable t={t} status={status} rowsAt={[300, 500]} />
          <small style={{ display: "block", marginTop: 12, color: MUTED }}>Borrador → Invitado → Pendiente de firma → Activo</small>
        </HireShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 890, top: 40, width: 350, padding: 18, borderRadius: 16, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.2)", display: "grid", gap: 10, ...pop(inn(t, 2400, 500)) }}>
        <small style={{ color: MUTED, fontSize: 12 }}>Correo de Valentina · bandeja de entrada</small>
        <b style={{ fontSize: 16, lineHeight: 1.3 }}>Marea Cerámica te ha invitado a revisar y firmar tu contrato</b>
        <span style={{ alignSelf: "start", justifySelf: "start", padding: "8px 14px", borderRadius: 8, background: APP, color: "#fff", fontWeight: 700, fontSize: 13 }}>Aceptar invitación</span>
        <div style={{ display: "grid", gap: 6, marginTop: 6 }}>
          {checks.map((c, i) => (
            <span key={c} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 14, color: i < nCheck ? INK : "#b0adc0" }}>
              <span style={{ width: 20, height: 20, borderRadius: 6, display: "grid", placeItems: "center", background: i < nCheck ? TEAL : "#eeedf4", color: "#fff", fontSize: 12, fontWeight: 800 }}>{i < nCheck ? "✓" : ""}</span>
              {c}
            </span>
          ))}
        </div>
      </div>
      <Toast t={t} at={14200} until={21000} x={300} y={480} tone="ok">
        ✓ Firmado por las dos partes · contrato activo
      </Toast>
      <Turn t={t} at={18000} min={7} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  15 · El plan de 30 días en Notion (recreación genérica)
// ══════════════════════════════════════════════════════════
const BOARD: Record<string, string[]> = {
  "Antes del día 1": ["Contrato firmado", "Equipo enviado", "Accesos con usuario propio", "Mensaje de bienvenida"],
  "Día 1": ["Llamada de 30 min, 10:00 Lisboa", "Presentación y buddy", "Manual de cómo trabajamos"],
  "Semana 1": ["Flujo de pedidos documentado", "Primer entregable visible", "1:1 de cierre de semana"],
  "Mes 1": ["Objetivos 30-60-90", "Revisión del periodo de prueba", "Revisión de los 30 días"],
};

function NotionShell({ children, title }: { children: ReactNode; title: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: "#37352f", fontSize: 13 }}>
      <aside style={{ width: 200, flex: "none", background: "#f7f7f5", padding: "14px 10px", display: "grid", alignContent: "start", gap: 4, color: "#5f5e5b" }}>
        <b style={{ fontSize: 13, color: "#37352f", padding: "4px 8px" }}>Marea Cerámica</b>
        {["Buscar", "Inicio", "Bandeja"].map((x) => (
          <span key={x} style={{ padding: "4px 8px" }}>
            {x}
          </span>
        ))}
        <small style={{ padding: "10px 8px 2px", fontSize: 11 }}>Espacio de equipo</small>
        {["Manual: cómo trabajamos", "Incorporaciones", "Procesos de pedidos"].map((x) => (
          <span key={x} style={{ padding: "4px 8px", borderRadius: 5, background: x === "Incorporaciones" ? "#ebebea" : undefined, fontWeight: x === "Incorporaciones" ? 600 : 400 }}>
            {x}
          </span>
        ))}
        <span style={{ padding: "4px 8px", marginTop: 8 }}>Plantillas</span>
        <span style={{ padding: "4px 8px" }}>Importar</span>
      </aside>
      <div style={{ flex: 1, padding: "18px 26px", position: "relative", overflow: "hidden" }}>
        <b style={{ fontSize: 24, color: "#37352f" }}>{title}</b>
        <div style={{ marginTop: 10 }}>{children}</div>
      </div>
    </div>
  );
}

function Notion({ t }: SceneProps) {
  const imported = t > 9200;
  const board = t > 15500;
  const filter = t > 18500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={36} w={1160} h={560} url="notion.so · Incorporaciones" style={rise(inn(t, 0, 600), 30)}>
        <NotionShell title="Plan de incorporación · 30 días">
          {!imported && (
            <div style={{ color: "#9b9a97" }}>
              Página vacía. Usa <b>Importar</b> en la barra lateral.
            </div>
          )}
          {imported && !board && (
            <div style={{ border: "1px solid #ebebea", borderRadius: 6, overflow: "hidden", ...rise(inn(t, 9200, 500)) }}>
              <div style={{ display: "grid", gridTemplateColumns: "2.4fr 1.1fr 1fr 1.4fr 0.9fr 0.8fr", background: "#f7f7f5", fontSize: 12, color: "#787774" }}>
                {["Aa Tarea", "Fase", "Persona", "Responsable", "Fecha", "Estado"].map((h) => (
                  <span key={h} style={{ padding: "6px 8px", borderLeft: "1px solid #ebebea" }}>
                    {h}
                  </span>
                ))}
              </div>
              {[
                ["Contrato firmado por las dos partes", "Antes del día 1", "Tomás F.", "Contratación", "01/01/2027"],
                ["Equipo enviado o presupuesto aprobado", "Antes del día 1", "Tomás F.", "Operaciones", "05/01/2027"],
                ["Accesos con usuario propio", "Antes del día 1", "Valentina R.", "Operaciones", "06/01/2027"],
                ["Mensaje de bienvenida", "Antes del día 1", "Valentina R.", "Responsable", "08/01/2027"],
                ["Llamada de bienvenida de 30 min", "Día 1", "Tomás F.", "Responsable", "11/01/2027"],
                ["Presentación al equipo y buddy", "Día 1", "Valentina R.", "Buddy", "11/01/2027"],
                ["Flujo de pedidos documentado", "Semana 1", "Tomás F.", "La persona", "13/01/2027"],
                ["Objetivos de 30-60-90 días", "Mes 1", "Valentina R.", "Responsable", "25/01/2027"],
              ].map((r, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "2.4fr 1.1fr 1fr 1.4fr 0.9fr 0.8fr", borderTop: "1px solid #ebebea", opacity: inn(t, 10000 + i * 220, 300) }}>
                  {[...r, "Por hacer"].map((c, j) => (
                    <span key={j} style={{ padding: "6px 8px", borderLeft: "1px solid #ebebea", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {j === 1 || j === 5 ? <span style={{ padding: "1px 6px", borderRadius: 4, background: j === 1 ? "#e9e5ff" : "#f1f1ef" }}>{c}</span> : c}
                    </span>
                  ))}
                </div>
              ))}
              <div style={{ padding: "6px 10px", color: "#9b9a97", borderTop: "1px solid #ebebea", fontSize: 12 }}>30 filas · importado de plan-incorporacion-30-dias.csv</div>
            </div>
          )}
          {board && (
            <div>
              <div style={{ display: "flex", gap: 8, marginBottom: 10, fontSize: 12 }}>
                <span style={{ padding: "3px 8px", borderRadius: 5, background: "#ebebea", fontWeight: 600 }}>▦ Tablero · por Fase</span>
                <span style={{ padding: "3px 8px", borderRadius: 5, color: "#787774" }}>☰ Tabla</span>
                {filter && <span style={{ padding: "3px 8px", borderRadius: 5, background: "#e9e5ff", color: VIOLET, fontWeight: 600, ...pop(inn(t, 18500, 400)) }}>Persona: Tomás F. ✕</span>}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
                {Object.entries(BOARD).map(([col, cards], ci) => (
                  <div key={col} style={{ background: "#f7f7f5", borderRadius: 8, padding: 8, display: "grid", alignContent: "start", gap: 6, ...rise(inn(t, 15600 + ci * 200, 400), 10) }}>
                    <small style={{ fontWeight: 700, color: "#5f5e5b" }}>
                      {col} <span style={{ marginLeft: 6, padding: "0 6px", borderRadius: 4, background: "#ebebea", color: "#787774" }}>{(filter ? [6, 3, 3, 3] : [12, 6, 6, 6])[ci]}</span>
                    </small>
                    {cards.map((c) => (
                      <span key={c} style={{ padding: "8px 9px", borderRadius: 6, background: "#fff", boxShadow: "0 1px 2px rgba(0,0,0,.08)", fontSize: 12.5, lineHeight: 1.3 }}>
                        {c}
                        <br />
                        <small style={{ color: "#9b9a97" }}>Tomás F.</small>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </NotionShell>
      </AppWindow>
      {t > 4000 && t < 9200 && (
        <div style={{ position: "absolute", left: 300, top: 220, width: 420, padding: 16, borderRadius: 12, background: "#fff", boxShadow: "0 24px 60px rgba(0,0,0,.25)", color: "#37352f", ...pop(inn(t, 4400, 400)) }}>
          <b>Importar</b>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 10 }}>
            {["CSV", "HTML", "Texto y Markdown", "Word", "Google Docs", "Confluence"].map((x) => (
              <span key={x} style={{ padding: "10px 8px", borderRadius: 8, border: `1px solid ${x === "CSV" && t > 6000 ? VIOLET : "#ebebea"}`, background: x === "CSV" && t > 6000 ? "#f4f0ff" : undefined, fontSize: 12.5, textAlign: "center" }}>
                {x}
              </span>
            ))}
          </div>
          {t > 7200 && <small style={{ display: "block", marginTop: 10, color: VIOLET }}>plan-incorporacion-30-dias.csv · 30 filas</small>}
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [3000, [900, 640]],
          [4000, [150, 442]],
          [5800, [380, 290]],
          [7000, [500, 400]],
          [15000, [400, 145]],
          [18000, [560, 145]],
          [22000, [900, 300]],
        ]}
        clicks={[4100, 6000, 15200, 18300]}
      />
      <Toast t={t} at={21500} until={27500} x={640} y={606}>
        ··· de la base de datos → Combinar con CSV
      </Toast>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  16 · La bienvenida y el día 1
// ══════════════════════════════════════════════════════════
const WELCOME_SHORT = `Hola, Tomás:

Nos alegra muchísimo que empieces con nosotros el lunes 11 de enero.

Antes del lunes: la invitación para firmar, tus accesos (correo, Slack y Notion) y el portátil, el jueves 7.

Tu primer día: a las 10:00 en tu hora (Lisboa), 30 min de bienvenida conmigo. Tu buddy será Íker. Tu primer objetivo, para el viernes: el flujo de devoluciones documentado.

¡Hasta el lunes!
Laura`;

function Bienvenida({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={640} h={560} url="mail · Mensaje nuevo" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: "14px 20px", fontSize: 13.5 }}>
          {[
            ["Para", "tomas.f@ejemplo.pt"],
            ["Asunto", "Bienvenida a Marea Cerámica · tu primer día, el lunes 11"],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "flex", gap: 10, padding: "7px 0", borderBottom: `1px solid ${LINE}` }}>
              <span style={{ color: MUTED, width: 56 }}>{k}</span>
              <b>{v}</b>
            </div>
          ))}
          <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.5, marginTop: 10 }}>
            {typed(WELCOME_SHORT, t, 700, 60)}
            {!typingDone(WELCOME_SHORT, t, 700, 60) && <Caret t={t} />}
          </div>
        </div>
      </AppWindow>
      <div style={{ position: "absolute", left: 710, top: 50, width: 520, padding: 18, borderRadius: 16, background: "#fff", boxShadow: "0 24px 60px rgba(41,29,112,.2)", color: INK, ...pop(inn(t, 8800, 600)) }}>
        <b style={{ fontSize: 15 }}>Calendario · lunes 11 de enero de 2027</b>
        <div style={{ display: "grid", gridTemplateColumns: "64px 64px 1fr", marginTop: 10, fontSize: 12, color: MUTED }}>
          <span>Lisboa</span>
          <span>Madrid</span>
          <span />
        </div>
        {[9, 10, 11, 12].map((h) => (
          <div key={h} style={{ display: "grid", gridTemplateColumns: "64px 64px 1fr", alignItems: "center", height: 44, borderTop: `1px solid ${LINE}`, fontSize: 12.5 }}>
            <span style={{ fontWeight: 700 }}>{h}:00</span>
            <span style={{ color: MUTED }}>{h + 1}:00</span>
            {h === 10 ? (
              <span style={{ padding: "6px 10px", borderRadius: 8, background: "#eef0ff", borderLeft: `4px solid ${APP}`, fontWeight: 700, ...rise(inn(t, 9600, 500)) }}>
                Bienvenida · Tomás F. (30 min) · videollamada
              </span>
            ) : (
              <span />
            )}
          </div>
        ))}
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>Configuración → Zona horaria → Mostrar zona horaria secundaria</small>
      </div>
      <div className="axr-vs__badge" style={{ left: 710, top: 400, width: 520, ...pop(inn(t, 13500, 500)) }}>
        <span>
          <b>Buddy asignado: Íker (atención al cliente)</b>
          <small>Para lo que no se pregunta al jefe · en la tarea «Presentación y buddy»</small>
        </span>
        <i>✓</i>
      </div>
      <Turn t={t} at={16500} min={6} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  17 · Lo que mira tu empresa en España
// ══════════════════════════════════════════════════════════
function Espana({ t }: SceneProps) {
  const cards = [
    { at: 4500, k: "IVA de la factura de fuera", v: "Servicio B2B de un profesional no establecido: normalmente, inversión del sujeto pasivo. Autorrepercutes y deduces el IVA en el modelo 303.", src: "sede.agenciatributaria.gob.es" },
    { at: 11500, k: "Certificado de residencia fiscal", v: "Con convenio de doble imposición España–Argentina, su certificado es lo que tu asesoría necesita para valorar la retención. Pídelo antes de la primera factura.", src: "AEAT · convenios" },
    { at: 18000, k: "Encargo de tratamiento", v: "Si accede a datos de clientes: contrato de encargado (art. 28 RGPD). La UE tiene decisión de adecuación para Argentina; documenta la transferencia.", src: "commission.europa.eu" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        Y en España · <em>con tu asesoría</em>
      </H>
      {cards.map((c, i) => (
        <div key={c.k} style={{ position: "absolute", boxSizing: "border-box", left: 90 + i * 375, top: 120, width: 350, height: 330, padding: 22, borderRadius: 20, background: "#fff", color: INK, display: "grid", alignContent: "start", gap: 10, boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(inn(t, c.at, 600)) }}>
          <span style={{ fontSize: 13, fontWeight: 800, color: VIOLET }}>0{i + 1}</span>
          <b style={{ fontSize: 21, letterSpacing: "-0.02em", lineHeight: 1.15 }}>{c.k}</b>
          <span style={{ fontSize: 15, lineHeight: 1.45 }}>{c.v}</span>
          <small style={{ marginTop: 4, color: APP, fontFamily: "ui-monospace, monospace", fontSize: 12 }}>{c.src}</small>
        </div>
      ))}
      <div style={{ position: "absolute", left: 90, top: 470, width: 1100, textAlign: "center", color: "#ffd38a", fontSize: 15, fontWeight: 600, ...rise(inn(t, 22000)) }}>
        Pautas generales e ilustrativas. No es asesoramiento fiscal: confírmalo con una persona experta.
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  18 · Errores típicos y su arreglo
// ══════════════════════════════════════════════════════════
function Errores({ t }: SceneProps) {
  const errs = [
    { at: 3500, err: "Contractor con horario y vacaciones", fix: "Si el test da empleo, pasa a EOR" },
    { at: 9000, err: "Alcance vago: «ayudar con marketing»", fix: "Entregable, frecuencia y aceptación" },
    { at: 14500, err: "Presupuesto sin cuota ni depósito", fix: "Dos calculadoras + tu cotización" },
    { at: 20000, err: "Se pasa el periodo de prueba", fix: "Fecha en el calendario el día 1" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        4 errores · <em>y su arreglo</em>
      </H>
      {errs.map((e, i) => {
        const fixed = t > e.at + 2600;
        return (
          <div key={e.err} style={{ position: "absolute", boxSizing: "border-box", left: 70 + i * 290, top: 130, width: 270, height: 330, padding: 20, borderRadius: 20, background: "#fff", color: INK, display: "grid", alignContent: "start", gap: 12, boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(inn(t, e.at, 600)) }}>
            <span className="axr-vs__err-n">Error {i + 1}</span>
            <b style={{ fontSize: 20, lineHeight: 1.2, textDecoration: fixed ? "line-through" : undefined, color: fixed ? "#a19db3" : INK }}>{e.err}</b>
            <span className={`axr-vs__err-tag${fixed ? " is-ok" : ""}`}>{fixed ? "Arreglo" : "Error"}</span>
            {fixed && <b style={{ fontSize: 19, lineHeight: 1.25, color: TEAL, ...rise(inn(t, e.at + 2600, 400)) }}>{e.fix}</b>}
          </div>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  19 · Checklist de cumplimiento (PDF del kit)
// ══════════════════════════════════════════════════════════
const CHECKS = [
  ["Modalidad", "Test hecho y confirmada con asesoría"],
  ["Ficha del puesto", "País, dedicación, duración, entregables"],
  ["Coste", "Contrastado en una segunda calculadora"],
  ["Contrato · contractor", "SOW concreto, sin horario, cesión de PI"],
  ["Contrato · EOR", "Salario, jornada, prueba, descripción"],
  ["Datos personales", "Encargo art. 28 RGPD si accede a datos"],
  ["Permiso de trabajo", "Derecho a trabajar donde reside"],
  ["Fiscalidad en España", "IVA y retenciones con tu asesoría"],
  ["Accesos", "Usuario propio, permisos mínimos"],
  ["Incorporación", "Plan importado, buddy, día 1 agendado"],
];

function Cumplimiento({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 250, top: 40, width: 620, height: 510, padding: "26px 32px", background: "#fff", borderRadius: 6, boxShadow: "0 30px 80px rgba(41,29,112,.22)", color: INK, ...rise(inn(t, 0, 600), 30) }}>
        <small style={{ color: MUTED, fontSize: 11 }}>fichas-pais-y-checklist-cumplimiento.pdf · página 2 de 2</small>
        <b style={{ display: "block", fontSize: 22, margin: "6px 0 12px", letterSpacing: "-0.02em" }}>Checklist de cumplimiento</b>
        {CHECKS.map(([k, v], i) => {
          const on = t > 3500 + i * 1450;
          return (
            <div key={k} style={{ display: "grid", gridTemplateColumns: "28px 170px 1fr", alignItems: "center", padding: "8px 0", borderTop: `1px solid ${LINE}`, fontSize: 13.5 }}>
              <span style={{ width: 20, height: 20, borderRadius: 5, border: `2px solid ${on ? TEAL : "#cfcbe3"}`, background: on ? TEAL : "#fff", color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800 }}>{on ? "✓" : ""}</span>
              <b>{k}</b>
              <span style={{ color: MUTED }}>{v}</span>
            </div>
          );
        })}
      </div>
      <div className="axr-vs__rule" style={{ left: 900, bottom: 260, maxWidth: 330, ...pop(inn(t, 14500, 500)) }}>
        <b>La regla</b>
        Si una casilla no la puedes marcar, el contrato todavía no se envía.
      </div>
      <Turn t={t} at={18500} min={4} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  20 · Comprobación final
// ══════════════════════════════════════════════════════════
function Prueba({ t }: SceneProps) {
  const cards = [
    { p: PEOPLE.val, at: 3500, items: ["Contrato firmado · activo", "Alcance (SOW) pegado", "Primera factura: 31 ene.", "Certificado de residencia pedido"] },
    { p: PEOPLE.tom, at: 9000, items: ["Oferta aceptada · activo", "Coste cuadrado con la hoja", "Fin de prueba en el calendario", "Portátil enviado"] },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        Comprobación final · <em>persona por persona</em>
      </H>
      {cards.map((c, ci) => (
        <div key={c.p.name} style={{ position: "absolute", boxSizing: "border-box", left: 90 + ci * 390, top: 120, width: 360, padding: 22, borderRadius: 20, background: "#fff", color: INK, display: "grid", gap: 10, boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...rise(inn(t, 400 + ci * 300, 600), 20) }}>
          <span style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Avatar name={c.p.name} color={c.p.color} size={42} />
            <span style={{ display: "grid" }}>
              <b style={{ fontSize: 18 }}>{c.p.name}</b>
              <small style={{ color: MUTED }}>{c.p.country}</small>
            </span>
            <span style={{ marginLeft: "auto" }}>
              <Chip tone={c.p.tone}>{c.p.mod}</Chip>
            </span>
          </span>
          {c.items.map((it, i) => {
            const on = t > c.at + i * 1200;
            return (
              <span key={it} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 15, color: on ? INK : "#b0adc0" }}>
                <span style={{ width: 22, height: 22, borderRadius: 6, background: on ? TEAL : "#eeedf4", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13 }}>{on ? "✓" : ""}</span>
                {it}
              </span>
            );
          })}
        </div>
      ))}
      <div style={{ position: "absolute", boxSizing: "border-box", left: 870, top: 120, width: 320, padding: 22, borderRadius: 20, background: "#fff", color: INK, boxShadow: "0 24px 60px rgba(0,0,0,.35)", display: "grid", gap: 8, ...pop(inn(t, 14500, 600)) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>Notion · Plan de incorporación</small>
        <b style={{ fontSize: 44, letterSpacing: "-0.03em" }}>
          {Math.round(30 * inn(t, 14800, 1600))}
          <small style={{ fontSize: 16, color: MUTED, marginLeft: 8 }}>tareas en marcha</small>
        </b>
        <span style={{ height: 10, borderRadius: 5, background: "#f0eff6", overflow: "hidden" }}>
          <i style={{ display: "block", height: "100%", width: `${30 * inn(t, 15500, 1500)}%`, background: TEAL }} />
        </span>
        <small style={{ color: MUTED }}>9 de 30 hechas antes del día 1</small>
      </div>
      <div className="axr-vs__next" style={{ top: 480, textAlign: "center", ...pop(inn(t, 18000, 600)) }}>
        <b>Dos países, cero oficinas.</b>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  21 · Cierre
// ══════════════════════════════════════════════════════════
function Cierre({ t }: SceneProps) {
  const files = [
    ["Calculadora de coste", ".xlsx · 6 pestañas"],
    ["Test y matriz de modalidad", ".xlsx"],
    ["Contrato orientativo + SOW", ".docx"],
    ["Plan de 30 días", ".csv para Notion"],
    ["Fichas de país + checklist", ".pdf"],
  ];
  const tag = window_(t, 15000, 18200, 500);
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ opacity: 1 - prog(t, 14400, 15000) }}>
        <H t={t}>
          Te llevas · <em>el kit completo</em>
        </H>
        {files.map(([k, v], i) => (
          <div key={k} style={{ position: "absolute", left: 70 + i * 232, top: 150, width: 214, height: 220, padding: 20, borderRadius: 20, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.16)", color: "#fff", display: "grid", alignContent: "start", gap: 10, ...pop(inn(t, 5500 + i * 350, 500)) }}>
            <span style={{ width: 42, height: 52, borderRadius: 6, background: ["#1f8f5a", "#1f8f5a", "#2b579a", VIOLET, CORAL][i], display: "grid", placeItems: "center", fontWeight: 800, fontSize: 11 }}>{v.split(" ")[0]}</span>
            <b style={{ fontSize: 19, lineHeight: 1.2 }}>{k}</b>
            <small style={{ color: "#d4cffa", fontSize: 13 }}>{v}</small>
          </div>
        ))}
        <div className="axr-vs__next" style={{ top: 420, ...pop(inn(t, 11500, 600)) }}>
          <small>Siguiente challenge</small>
          <b>Construye tu primer equipo remoto: roles, salarios y estructura</b>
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
  ficha: Ficha,
  modalidades: Modalidades,
  test: Test,
  calculadora: Calculadora,
  "hoja-coste": HojaCoste,
  organizacion: Organizacion,
  contractor: Contractor,
  alcance: Alcance,
  eor: Eor,
  invitacion: Invitacion,
  notion: Notion,
  bienvenida: Bienvenida,
  espana: Espana,
  errores: Errores,
  cumplimiento: Cumplimiento,
  prueba: Prueba,
  cierre: Cierre,
};
