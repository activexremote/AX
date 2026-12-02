"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Camera, Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone, window_ } from "@/components/challenges/player/anim";
import { AppWindow, CodeLines, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { FUNNEL_EXAMPLE } from "@/lib/challenges/videos/sistema-ventas-automatizado";

// ══════════════════════════════════════════════════════════
//  Challenge 07 · Crea tu primer sistema de ventas automatizado
//  Las 15 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/sistema-ventas-automatizado.ts: los instantes de
//  aquí van atados a esos subtítulos.
//
//  Caso inventado: «Nexo», operaciones en remoto para agencias pequeñas.
//  El contacto de prueba, «Carla Núñez» de «Estudio Verde», también.
// ══════════════════════════════════════════════════════════

const HS = "#ff7a59";
const HS_NAV = "#213343";
const CAL = "#006bff";
const MAKE = "#6d00cc";

const STAGES = ["Nuevo lead", "Enlace enviado", "Reunión agendada", "Propuesta enviada", "Ganado / Perdido"];
const DEFAULT_STAGES = ["Cita programada", "Calificado para comprar", "Presentación programada", "Contrato enviado", "Cerrado"];

type Deal = { n: string; co: string; v: string };
const DEALS: Deal[][] = [
  [
    { n: "Carla Núñez", co: "Estudio Verde", v: "1.200 €" },
    { n: "Óscar Pujol", co: "Marea Films", v: "900 €" },
  ],
  [
    { n: "Eva Lorente", co: "Kiwi Social", v: "1.500 €" },
    { n: "Nil Serra", co: "Ámbar Studio", v: "1.200 €" },
    { n: "Irene Gómez", co: "Tinta Digital", v: "800 €" },
  ],
  [{ n: "Jon Arrieta", co: "Raíz Branding", v: "1.800 €" }],
  [{ n: "Leire Blanco", co: "Pólvora Lab", v: "2.400 €" }],
  [{ n: "Teo Marín", co: "Brote Agency", v: "1.200 €" }],
];

// ── Recreación de HubSpot ────────────────────────────────
function HubShell({ section, children }: { section: string; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f5f8fa", color: "#33475b" }}>
      <nav style={{ width: 56, background: HS_NAV, display: "grid", alignContent: "start", justifyItems: "center", gap: 18, paddingTop: 14 }}>
        <span style={{ width: 24, height: 24, borderRadius: "50%", background: HS }} />
        {["Contactos", "Negocios", "Marketing", "Informes"].map((s) => (
          <i key={s} title={s} style={{ width: 22, height: 22, borderRadius: 6, background: s === section || (section === "Formularios" && s === "Marketing") ? "#fff" : "rgba(255,255,255,.25)" }} />
        ))}
      </nav>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 18px", background: "#fff", borderBottom: "1px solid #dfe3eb" }}>
          <b style={{ fontSize: 18, color: "#33475b" }}>{section}</b>
          <span style={{ marginLeft: "auto", fontSize: 12.5, padding: "6px 12px", border: "1px solid #cbd6e2", borderRadius: 6 }}>Buscar</span>
          <span style={{ fontSize: 12.5, padding: "6px 14px", borderRadius: 6, background: HS, color: "#fff", fontWeight: 700 }}>Crear</span>
        </div>
        {children}
      </div>
    </div>
  );
}

function DealCard({ d, style, hot }: { d: Deal; style?: CSSProperties; hot?: boolean }) {
  return (
    <div style={{ padding: "10px 12px", borderRadius: 8, background: "#fff", border: `1px solid ${hot ? HS : "#dfe3eb"}`, boxShadow: hot ? "0 8px 24px rgba(255,122,89,.35)" : "0 1px 2px rgba(0,0,0,.05)", fontSize: 12.5, ...style }}>
      <b style={{ display: "block", color: "#0091ae" }}>{d.co} · Diagnóstico</b>
      <span style={{ color: "#516f90" }}>{d.n}</span>
      <div style={{ marginTop: 4, fontWeight: 700 }}>{d.v}</div>
    </div>
  );
}

function Board({ t, names, renameAt, extra, moving, deals: cols = DEALS, appear }: { t: number; names: string[]; renameAt?: number; extra?: ReactNode; moving?: { d: Deal; from: number; to: number; at: number; dur?: number }; deals?: Deal[][]; appear?: { d: Deal; at: number } }) {
  const colW = 196;
  return (
    <div style={{ position: "absolute", left: 14, top: 64, right: 14, bottom: 14, display: "flex", gap: 10 }}>
      {names.map((n, i) => {
        const at = renameAt !== undefined ? renameAt + i * 1200 : -1;
        const label = renameAt === undefined ? n : t < at ? DEFAULT_STAGES[i] : typed(n, t, at, 24) || DEFAULT_STAGES[i];
        const editing = renameAt !== undefined && t >= at && t < at + 1100;
        const deals = cols[i];
        return (
          <div key={i} style={{ width: colW, flex: "none", borderRadius: 8, background: "#eaf0f6", padding: 8, display: "grid", alignContent: "start", gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, fontWeight: 700, padding: "6px 6px", borderRadius: 6, background: editing ? "#fff" : undefined, boxShadow: editing ? `inset 0 0 0 2px ${HS}` : undefined }}>
              <span>
                {label}
                {editing && <Caret t={t} color={HS} />}
              </span>
              <span style={{ color: "#7c98b6" }}>{deals.length}</span>
            </div>
            {deals.map((d, k) => {
              if (moving && moving.d === d && t >= moving.at) return <div key={k} style={{ height: 66 }} />;
              if (appear && appear.d === d) {
                const p = inn(t, appear.at, 500);
                return p <= 0 ? null : <DealCard key={k} d={d} hot={t < appear.at + 1800} style={pop(p)} />;
              }
              return <DealCard key={k} d={d} />;
            })}
          </div>
        );
      })}
      {moving && t >= moving.at && (
        <DealCard
          d={moving.d}
          hot
          style={{
            position: "absolute",
            width: colW - 16,
            top: 38,
            left: 8 + track(t, [
              [moving.at, moving.from * (colW + 10)],
              [moving.at + (moving.dur ?? 1400), moving.to * (colW + 10)],
            ]),
            transform: `rotate(${Math.sin(prog(t, moving.at, moving.at + (moving.dur ?? 1400)) * Math.PI) * 4}deg)`,
          }}
        />
      )}
      {extra}
    </div>
  );
}

// ── Recreación de Make ───────────────────────────────────
type Mod = { k: GlyphKind; c: string; app: string; act: string; x: number; y: number; at: number };

function MakeCanvas({ t, mods, run, children, name, schedule }: { t: number; mods: Mod[]; run?: number; children?: ReactNode; name: string; schedule?: { on: boolean; label: string } }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f8f7fb", backgroundImage: "radial-gradient(#dedbe8 1px, transparent 1px)", backgroundSize: "22px 22px", color: INK }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", background: "#fff", borderBottom: `1px solid ${LINE}` }}>
        <Glyph k="make" size={24} />
        <b>{name}</b>
        <span style={{ marginLeft: "auto", fontSize: 12.5, color: MUTED }}>Escenarios</span>
      </div>
      <svg width="1160" height="560" style={{ position: "absolute", left: 0, top: 0 }} aria-hidden>
        {mods.slice(1).map((m, i) => {
          const a = mods[i];
          const p = prog(t, m.at - 200, m.at + 400);
          if (p <= 0) return null;
          const x2 = a.x + (m.x - a.x) * p;
          const y2 = a.y + (m.y - a.y) * p;
          return <line key={i} x1={a.x} y1={a.y} x2={x2} y2={y2} stroke="#c9c2dc" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />;
        })}
        {run !== undefined &&
          mods.map((m, i) => {
            if (i === mods.length - 1) return null;
            const n = mods[i + 1];
            const p = prog(t, run + i * 900, run + i * 900 + 700);
            if (p <= 0 || p >= 1) return null;
            return <circle key={`r${i}`} cx={m.x + (n.x - m.x) * p} cy={m.y + (n.y - m.y) * p} r="7" fill={MAKE} />;
          })}
      </svg>
      {mods.map((m, i) => {
        const p = inn(t, m.at, 500);
        if (p <= 0) return null;
        const done = run !== undefined && t > run + i * 900 + 300;
        return (
          <div key={i} style={{ position: "absolute", left: m.x - 50, top: m.y - 50, width: 100, textAlign: "center", ...pop(p) }}>
            <div style={{ position: "relative", width: 100, height: 100, borderRadius: "50%", background: m.c, display: "grid", placeItems: "center", boxShadow: "0 10px 24px rgba(0,0,0,.18)" }}>
              <Glyph k={m.k} size={46} />
              {done && <span style={{ position: "absolute", right: -4, top: -4, minWidth: 26, height: 26, borderRadius: 13, background: OK, color: "#fff", fontSize: 13, fontWeight: 800, display: "grid", placeItems: "center" }}>1</span>}
            </div>
            <b style={{ display: "block", marginTop: 8, fontSize: 14 }}>{m.app}</b>
            <small style={{ display: "block", color: MUTED, fontSize: 12, lineHeight: 1.3 }}>{m.act}</small>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 16, bottom: 16, display: "flex", gap: 10, alignItems: "center" }}>
        <span style={{ padding: "10px 16px", borderRadius: 999, background: MAKE, color: "#fff", fontWeight: 700, fontSize: 13, boxShadow: run !== undefined && t > run - 600 && t < run + 300 ? "0 0 0 6px rgba(109,0,204,.25)" : undefined }}>▶ Ejecutar una vez</span>
        {schedule && (
          <span style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", borderRadius: 999, background: "#fff", border: `1px solid ${LINE}`, fontSize: 13 }}>
            <i style={{ width: 34, height: 18, borderRadius: 9, background: schedule.on ? OK : "#cfcbe3", position: "relative" }}>
              <i style={{ position: "absolute", top: 2, left: schedule.on ? 18 : 2, width: 14, height: 14, borderRadius: "50%", background: "#fff" }} />
            </i>
            {schedule.label}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

function ModPanel({ t, at, until, x, y, title, rows }: { t: number; at: number; until: number; x: number; y: number; title: string; rows: [string, ReactNode][] }) {
  const o = window_(t, at, until, 300);
  if (o <= 0) return null;
  return (
    <div style={{ ...panel, left: x, top: y, width: 380, padding: 18, opacity: o, transform: `scale(${0.96 + o * 0.04})`, zIndex: 5 }}>
      <b style={{ fontSize: 15 }}>{title}</b>
      {rows.map(([k, v], i) => (
        <div key={k} style={{ marginTop: 10, ...rise(inn(t, at + 300 + i * 450, 300), 6) }}>
          <small style={{ color: MUTED, fontSize: 12 }}>{k}</small>
          <div style={{ marginTop: 3, padding: "7px 10px", borderRadius: 8, border: `1px solid ${LINE}`, fontSize: 13 }}>{v}</div>
        </div>
      ))}
    </div>
  );
}

function Pill({ children, c = HS }: { children: ReactNode; c?: string }) {
  return <span style={{ display: "inline-block", padding: "1px 8px", borderRadius: 6, background: `${c}22`, color: c, fontWeight: 700, fontSize: 12 }}>{children}</span>;
}

// ── El email que llega ───────────────────────────────────
function Inbox({ t, at, subject, children }: { t: number; at: number; subject: string; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: INK }}>
      <aside style={{ width: 300, borderRight: `1px solid ${LINE}`, background: "#f7f6fb" }}>
        {[
          { f: "Nexo", s: subject, on: true },
          { f: "Equipo", s: "Notas de la reunión del lunes", on: false },
          { f: "Facturas", s: "Tu factura de noviembre", on: false },
        ].map((m, i) => (
          <div key={i} style={{ padding: "12px 16px", borderBottom: `1px solid ${LINE}`, background: m.on ? "#fff" : undefined, ...(i === 0 ? rise(inn(t, at, 400), -12) : {}) }}>
            <b style={{ fontSize: 13.5 }}>{m.f}</b>
            <div style={{ fontSize: 12.5, color: m.on ? INK : MUTED, fontWeight: m.on ? 700 : 400 }}>{m.s}</div>
          </div>
        ))}
      </aside>
      <div style={{ flex: 1, padding: "22px 30px", fontSize: 14.5, lineHeight: 1.55, ...rise(inn(t, at + 500, 500), 10) }}>
        <b style={{ fontSize: 20 }}>{subject}</b>
        <div style={{ color: MUTED, fontSize: 12.5, margin: "4px 0 14px" }}>De: Nexo · para: carla@estudioverde.test</div>
        {children}
      </div>
    </div>
  );
}

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Crea tu primer sistema de ventas automatizado" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const steps = [
    { k: "card" as GlyphKind, h: "Formulario", s: "nombre, email, empresa", at: 0, x: 70 },
    { k: "hubspot" as GlyphKind, h: "HubSpot", s: "contacto + negocio", at: 4500, x: 310 },
    { k: "make" as GlyphKind, h: "Make", s: "email con el enlace", at: 9500, x: 550 },
    { k: "calendly" as GlyphKind, h: "Calendly", s: "reserva su hueco", at: 12000, x: 790 },
    { k: "mail" as GlyphKind, h: "Día 3", s: "recordatorio si no reserva", at: 14000, x: 1030 },
  ];
  const dot = track(t, [
    [1500, 0],
    [5000, 1],
    [9800, 2],
    [12400, 3],
    [14400, 4],
  ]);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 60 }}>
        Un embudo que <em>trabaja solo</em>
      </h2>
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }} aria-hidden>
        <path d="M160 330 H1120" stroke="rgba(255,255,255,.15)" strokeWidth="4" strokeDasharray="4 12" strokeLinecap="round" />
        <path d={`M160 330 H${160 + dot * 240}`} stroke="#ff8a6a" strokeWidth="4" strokeLinecap="round" />
        <circle cx={160 + dot * 240} cy="330" r="12" fill="#ffb547" opacity={t > 1500 ? 1 : 0} />
      </svg>
      {steps.map((s, i) => (
        <div key={s.h} style={{ ...panel, left: s.x, top: 250, width: 180, padding: "18px 14px", textAlign: "center", display: "grid", justifyItems: "center", gap: 6, ...pop(inn(t, s.at, 600)), boxShadow: dot >= i - 0.05 && t > 1500 ? "0 0 0 3px #ff8a6a, 0 24px 60px rgba(0,0,0,.35)" : panel.boxShadow }}>
          <Glyph k={s.k} size={46} />
          <b style={{ fontSize: 17 }}>{s.h}</b>
          <small style={{ color: MUTED, fontSize: 13 }}>{s.s}</small>
        </div>
      ))}
      <div style={{ position: "absolute", left: 340, top: 480, width: 600, padding: "18px 24px", borderRadius: 18, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.18)", color: "#fff", textAlign: "center", ...rise(inn(t, 18000, 600), 20) }}>
        <b style={{ fontSize: 24 }}>Tú sólo apareces en la llamada.</b>
      </div>
    </div>
  );
}

// ── 03 · Herramientas ─────────────────────────────────────
function Herramientas({ t }: SceneProps) {
  return (
    <ToolsRow
      t={t}
      heading={
        <>
          3 herramientas · <em>0 € para empezar</em>
        </>
      }
      tools={[
        { k: "hubspot", name: "HubSpot", role: "CRM, formulario y pipeline", at: 3800, plan: "CRM gratuito" },
        { k: "calendly", name: "Calendly", role: "Reservar sin ir y venir", at: 7600 },
        { k: "make", name: "Make", role: "Lo une todo", at: 11200, plan: "Gratis · límite al mes" },
      ]}
    />
  );
}

// ── 04 · Cuentas ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  return (
    <AccountsCard
      t={t}
      kicker="Preparación · 1 de 2"
      title="Ten estas cuentas abiertas"
      items={[
        { k: "hubspot", title: "HubSpot · CRM gratuito", detail: "hubspot.es → Empezar gratis", at: 3000 },
        { k: "calendly", title: "Calendly (plan Free)", detail: "Conecta tu calendario de Google u Outlook", at: 6200 },
        { k: "make", title: "Make (plan Free)", detail: "Y el correo desde el que vas a escribir", at: 9600 },
      ]}
    />
  );
}

// ── 05 · El embudo ────────────────────────────────────────
function Embudo({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <NoteCard t={t} title="Mi embudo" sub="5 líneas · 4 minutos" rows={FUNNEL_EXAMPLE} starts={[10000, 12000, 14500, 16800, 18400]} color={HS} keyWidth={240} style={{ left: 60, top: 110, width: 820 }} />
      <div style={{ ...panel, left: 920, top: 110, width: 300, padding: 22, ...rise(inn(t, 4500, 600), 20) }}>
        <small style={{ color: HS, fontWeight: 800, letterSpacing: ".1em", fontSize: 12 }}>CASO DE EJEMPLO (INVENTADO)</small>
        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "10px 0 8px" }}>
          <span style={{ width: 38, height: 38, borderRadius: 10, background: HS_NAV, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>N</span>
          <b style={{ fontSize: 22 }}>Nexo</b>
        </div>
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.45, color: "#3d3950" }}>Operaciones en remoto para agencias pequeñas: procesos, herramientas y personas de apoyo.</p>
      </div>
      <div style={{ position: "absolute", left: 920, top: 360, width: 300, display: "grid", gap: 6, opacity: inn(t, 14500, 500) }}>
        {STAGES.map((s, i) => (
          <div key={s} style={{ padding: "8px 12px", borderRadius: 10, background: "#fff", fontSize: 14, fontWeight: 700, marginLeft: i * 10, marginRight: i * 10, textAlign: "center", boxShadow: "0 6px 16px rgba(41,29,112,.1)", ...rise(inn(t, 14600 + i * 300, 400), 8) }}>
            {s}
          </div>
        ))}
      </div>
      <Turn t={t} at={20500} min={4} />
    </div>
  );
}

// ── 06 · El pipeline ──────────────────────────────────────
function HubspotPipeline({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [3600, [640, 360, 1]],
          [4800, [520, 200, 1.35]],
          [15500, [520, 200, 1.35]],
          [16800, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url="app.hubspot.com/contacts · Negocios" style={rise(inn(t, 0, 600), 30)}>
          <HubShell section="Negocios">
            <div style={{ position: "absolute", left: 18, top: 62, fontSize: 12.5, color: "#516f90", display: "flex", gap: 12 }}>
              <span>Pipeline: <b>Ventas Nexo</b> ▾</span>
              <span style={{ color: "#0091ae", fontWeight: 700 }}>Editar etapas</span>
            </div>
            <div style={{ position: "absolute", inset: 0, top: 26 }}>
              <Board t={t} names={STAGES} renameAt={10000} />
            </div>
          </HubShell>
        </AppWindow>
      </Camera>
      <Rule t={t} at={4000} until={9800} label="Dónde" style={{ left: 60, bottom: 110 }}>
        Ajustes › Objetos › Negocios › Pipelines
      </Rule>
      <div style={{ ...panel, left: 860, top: 470, width: 340, padding: 18, ...rise(inn(t, 16500, 600), 16) }}>
        <small style={{ color: MUTED }}>En juego este mes (ejemplo)</small>
        <div style={{ fontSize: 36, fontWeight: 800 }}>{es(count(t, 17000, 19500, 0, 11000))} €</div>
        <small style={{ color: MUTED }}>8 oportunidades abiertas</small>
      </div>
    </div>
  );
}

// ── 07 · El formulario ────────────────────────────────────
function HubspotFormulario({ t }: SceneProps) {
  const fields = [
    { l: "Nombre", at: 4200 },
    { l: "Email", at: 5200 },
    { l: "Empresa", at: 6200 },
    { l: "¿Qué es lo que más tiempo te quita ahora mismo?", at: 7400, big: true },
  ];
  const consent = t > 15500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.hubspot.com/forms · Diagnóstico Nexo">
        <HubShell section="Formularios">
          <div style={{ position: "absolute", left: 0, top: 50, bottom: 0, width: 280, background: "#fff", borderRight: "1px solid #dfe3eb", padding: 16 }}>
            <small style={{ color: "#516f90", fontWeight: 700 }}>CAMPOS DEL CONTACTO</small>
            {["Nombre", "Apellidos", "Email", "Empresa", "Teléfono", "Cargo", "Mensaje"].map((f) => (
              <div key={f} style={{ marginTop: 8, padding: "8px 10px", borderRadius: 6, border: "1px solid #cbd6e2", fontSize: 13, background: ["Nombre", "Email", "Empresa", "Mensaje"].includes(f) && t > 4000 ? "#f5f8fa" : "#fff", color: ["Nombre", "Email", "Empresa", "Mensaje"].includes(f) && t > 4000 ? "#99afc4" : "#33475b" }}>
                ⋮⋮ {f}
              </div>
            ))}
          </div>
          <div style={{ position: "absolute", left: 320, top: 76, width: 520, padding: 26, borderRadius: 12, background: "#fff", boxShadow: "0 4px 16px rgba(0,0,0,.06)" }}>
            <b style={{ fontSize: 19 }}>Reserva tu diagnóstico gratuito</b>
            {fields.map((f) => {
              const p = inn(t, f.at, 400);
              if (p <= 0) return null;
              return (
                <div key={f.l} style={{ marginTop: 12, ...rise(p, 10) }}>
                  <small style={{ fontSize: 12.5, fontWeight: 700 }}>{f.l} *</small>
                  <div style={{ marginTop: 4, height: f.big ? 54 : 32, borderRadius: 6, border: `1px solid ${f.big && t > 10500 && t < 15000 ? HS : "#cbd6e2"}`, boxShadow: f.big && t > 10500 && t < 15000 ? `0 0 0 3px ${HS}33` : undefined }} />
                </div>
              );
            })}
            {consent && (
              <div style={{ marginTop: 14, display: "flex", gap: 8, fontSize: 12.5, lineHeight: 1.4, ...rise(inn(t, 15500, 400), 8) }}>
                <span style={{ flex: "none", width: 16, height: 16, borderRadius: 4, border: "2px solid #7c98b6", background: "#fff" }} />
                <span>Acepto recibir comunicaciones de Nexo. Puedo darme de baja cuando quiera.</span>
              </div>
            )}
            <span style={{ display: "inline-block", marginTop: 16, padding: "10px 18px", borderRadius: 6, background: HS, color: "#fff", fontWeight: 700, fontSize: 13.5 }}>Quiero mi diagnóstico</span>
          </div>
          <div style={{ position: "absolute", right: 18, top: 76, width: 240, display: "grid", gap: 8, fontSize: 12.5 }}>
            <div style={{ padding: 12, borderRadius: 8, background: "#fff", border: "1px solid #dfe3eb", opacity: inn(t, 15500, 400) }}>
              <b>Protección de datos</b>
              <div style={{ color: "#516f90", marginTop: 4 }}>Casilla de comunicaciones: <Pill c={OK}>sin marcar</Pill></div>
            </div>
            <div style={{ padding: 12, borderRadius: 8, background: "#fff", border: "1px solid #dfe3eb", opacity: inn(t, 18000, 400) }}>
              <b>Compartir</b>
              <div style={{ color: "#0091ae", marginTop: 4 }}>share.hsforms.com/…nexo</div>
            </div>
          </div>
        </HubShell>
      </AppWindow>
      <Rule t={t} at={10500} until={15200} label="El truco" style={{ left: 60, bottom: 110 }}>
        La pregunta abierta hace que tu email suene a persona.
      </Rule>
      <Cursor
        t={t}
        path={[
          [3000, [200, 600]],
          [3900, [180, 168]],
          [4300, [600, 230]],
          [4900, [180, 248]],
          [5400, [600, 290]],
          [6000, [180, 288]],
          [6500, [600, 350]],
          [7100, [180, 368]],
          [7700, [600, 420]],
          [15200, [390, 540]],
          [17800, [1100, 300]],
        ]}
        clicks={[4300, 5400, 6500, 7700, 15400, 18200]}
      />
      <Turn t={t} at={20000} min={7} />
    </div>
  );
}

// ── 08 · El evento de Calendly ────────────────────────────
function CalendlyEvento({ t }: SceneProps) {
  const name = typed("Diagnóstico de 30 min", t, 1200, 18);
  const days = ["L", "M", "X", "J", "V"];
  const slots = ["9:30", "10:10", "10:50", "16:00", "16:40"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="calendly.com/event_types/new" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: "#0a2540" }}>
          <aside style={{ width: 440, borderRight: `1px solid ${LINE}`, padding: 22, overflow: "hidden" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Glyph k="calendly" size={26} />
              <b>Tipo de evento · Uno a uno</b>
            </div>
            <small style={{ display: "block", marginTop: 16, color: MUTED }}>Nombre del evento</small>
            <div style={{ marginTop: 4, padding: "9px 12px", borderRadius: 8, border: `2px solid ${t < 4500 ? CAL : LINE}`, fontSize: 14 }}>
              {name}
              {t < 4500 && <Caret t={t} color={CAL} />}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
              {[
                ["Duración", "30 min"],
                ["Ubicación", "Videollamada"],
              ].map(([k, v]) => (
                <div key={k} style={{ flex: 1 }}>
                  <small style={{ color: MUTED }}>{k}</small>
                  <div style={{ marginTop: 4, padding: "9px 12px", borderRadius: 8, border: `1px solid ${LINE}`, fontSize: 14, ...pop(inn(t, 3200, 300)) }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14, padding: 12, borderRadius: 10, background: t > 5500 && t < 11000 ? "#eef5ff" : "#f7f6fb", ...rise(inn(t, 5500, 400), 8) }}>
              <b style={{ fontSize: 13.5 }}>Disponibilidad</b>
              <div style={{ fontSize: 13, marginTop: 4 }}>L–V · 9:30–12:00 y 16:00–18:00</div>
              <div style={{ fontSize: 13, marginTop: 4 }}>
                Margen después del evento: <b style={{ color: CAL }}>{t > 8000 ? "10 min" : "—"}</b>
              </div>
            </div>
            <div style={{ marginTop: 14, padding: 12, borderRadius: 10, background: t > 11000 && t < 15500 ? "#eef5ff" : "#f7f6fb", ...rise(inn(t, 11000, 400), 8) }}>
              <b style={{ fontSize: 13.5 }}>Preguntas al invitado</b>
              <div style={{ fontSize: 13, marginTop: 4 }}>
                {typed("¿Qué te gustaría resolver en esta llamada?", t, 11600, 28)}
                {t > 11600 && t < 15000 && <Caret t={t} color={CAL} />}
              </div>
            </div>
            <div style={{ marginTop: 16, display: "flex", gap: 8, alignItems: "center", ...rise(inn(t, 15500, 400), 8) }}>
              <span style={{ flex: 1, padding: "9px 12px", borderRadius: 8, background: "#f7f6fb", fontSize: 13, color: CAL }}>calendly.com/nexo/diagnostico</span>
              <span style={{ padding: "9px 14px", borderRadius: 8, background: CAL, color: "#fff", fontWeight: 700, fontSize: 13 }}>Copiar enlace</span>
            </div>
          </aside>
          <div style={{ flex: 1, padding: 30, background: "#fafbfd" }}>
            <small style={{ color: MUTED }}>Vista previa · lo que ve tu cliente</small>
            <div style={{ marginTop: 10, padding: 24, borderRadius: 14, background: "#fff", boxShadow: "0 4px 20px rgba(0,0,0,.06)" }}>
              <small style={{ color: MUTED }}>Nexo</small>
              <b style={{ display: "block", fontSize: 22 }}>{name || "Nuevo evento"}</b>
              <div style={{ color: MUTED, fontSize: 13.5, marginTop: 4 }}>30 min · Videollamada</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8, marginTop: 18 }}>
                {days.map((d, i) => (
                  <div key={d} style={{ textAlign: "center" }}>
                    <small style={{ color: MUTED }}>{d}</small>
                    <div style={{ marginTop: 4, padding: "8px 0", borderRadius: 999, background: i === 2 ? CAL : "#eef5ff", color: i === 2 ? "#fff" : CAL, fontWeight: 700, fontSize: 14 }}>{10 + i}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8, marginTop: 16 }}>
                {slots.map((s, i) => (
                  <span key={s} style={{ padding: "8px 0", textAlign: "center", borderRadius: 8, border: `1px solid ${CAL}`, color: CAL, fontWeight: 700, fontSize: 13, ...pop(inn(t, 6200 + i * 250, 300)) }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </AppWindow>
      <Toast t={t} at={16500} until={19500} x={420} y={560} tone="ok">
        Enlace copiado · irá en el email de bienvenida
      </Toast>
      <Cursor
        t={t}
        path={[
          [800, [600, 500]],
          [1100, [300, 160]],
          [7600, [460, 336]],
          [11300, [300, 430]],
          [16000, [500, 500]],
          [16300, [508, 506]],
          [18000, [700, 450]],
        ]}
        clicks={[1100, 7800, 11500, 16300]}
      />
      <Turn t={t} at={20000} min={5} />
    </div>
  );
}

const SCENARIO_1: Mod[] = [
  { k: "hubspot", c: "#ffe3da", app: "HubSpot", act: "Vigilar contactos nuevos", x: 170, y: 250, at: 4000 },
  { k: "hubspot", c: "#ffe3da", app: "HubSpot", act: "Crear negocio", x: 420, y: 250, at: 9000 },
  { k: "mail", c: "#fde2df", app: "Email", act: "Enviar bienvenida", x: 670, y: 250, at: 15000 },
  { k: "hubspot", c: "#ffe3da", app: "HubSpot", act: "Actualizar negocio", x: 920, y: 250, at: 19500 },
];

// ── 09 · El escenario de Make ─────────────────────────────
function MakeEscenario({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="eu1.make.com/scenarios/new" style={rise(inn(t, 0, 600), 30)}>
        <MakeCanvas t={t} mods={SCENARIO_1} name="Nexo · Respuesta inmediata">
          {t > 1500 && t < 4000 && (
            <div style={{ position: "absolute", left: 120, top: 200, width: 100, height: 100, borderRadius: "50%", border: `3px dashed ${MAKE}`, display: "grid", placeItems: "center", fontSize: 40, color: MAKE, ...pop(inn(t, 1500, 400)) }}>＋</div>
          )}
          <ModPanel t={t} at={5200} until={8800} x={260} y={330} title="HubSpot · Vigilar contactos nuevos" rows={[["Conexión", "Mi HubSpot (Nexo)"], ["Límite", "10 por ejecución"]]} />
          <ModPanel t={t} at={10000} until={14800} x={510} y={330} title="HubSpot · Crear negocio" rows={[["Nombre", <><Pill>1. Empresa</Pill> · Diagnóstico</>], ["Pipeline · Etapa", "Ventas Nexo · Nuevo lead"], ["Asociar a contacto", <Pill key="c">1. ID del contacto</Pill>]]} />
          <ModPanel t={t} at={15800} until={19200} x={330} y={330} title="Email · Enviar" rows={[["Para", <Pill key="e">1. Email</Pill>], ["Asunto", "Tu diagnóstico de operaciones, aquí"]]} />
          <ModPanel t={t} at={20000} until={23800} x={560} y={330} title="HubSpot · Actualizar negocio" rows={[["Negocio", <Pill key="d">2. ID del negocio</Pill>], ["Etapa", "Enlace enviado"]]} />
        </MakeCanvas>
      </AppWindow>
      <div style={{ position: "absolute", left: 220, top: 560, display: "flex", gap: 30, opacity: inn(t, 24000, 600) }}>
        {["1 · detecta", "2 · registra", "3 · responde", "4 · actualiza"].map((s, i) => (
          <span key={s} style={{ padding: "8px 16px", borderRadius: 999, background: "#fff", fontWeight: 700, fontSize: 15, boxShadow: "0 8px 20px rgba(41,29,112,.15)", ...pop(inn(t, 24000 + i * 300, 400)) }}>
            {s}
          </span>
        ))}
      </div>
      <Cursor
        t={t}
        path={[
          [1000, [700, 500]],
          [1800, [230, 280]],
          [4500, [230, 310]],
          [8600, [480, 310]],
          [14600, [730, 310]],
          [19200, [980, 310]],
          [23000, [900, 450]],
        ]}
        clicks={[2000, 5000, 9800, 15600, 19800]}
      />
    </div>
  );
}

// ── 10 · El email y la primera ejecución ──────────────────
function MakeEmail({ t }: SceneProps) {
  const inbox = t > 13200 && t < 16000;
  const on = t > 17000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="eu1.make.com/scenarios/nexo-respuesta">
        <MakeCanvas t={t} mods={SCENARIO_1.map((m) => ({ ...m, at: -2000 }))} name="Nexo · Respuesta inmediata" run={11400} schedule={{ on, label: on ? "Activo · cada 15 minutos" : "Desactivado" }}>
          {t < 10800 && (
            <div style={{ ...panel, left: 300, top: 70, width: 560, padding: 20, ...pop(inn(t, 200, 400)) }}>
              <b style={{ fontSize: 15 }}>Email · Enviar bienvenida</b>
              <small style={{ display: "block", marginTop: 10, color: MUTED }}>Contenido</small>
              <div style={{ marginTop: 4, padding: 14, borderRadius: 8, border: `1px solid ${LINE}`, fontSize: 14, lineHeight: 1.6 }}>
                Hola, {t > 6000 ? <Pill>1. Nombre</Pill> : "[Nombre]"}:
                <br />
                Gracias por escribirnos. Me has contado que lo que más tiempo te quita es: «{t > 7600 ? <Pill>1. Qué te quita más tiempo</Pill> : "…"}».
                <br />
                En 30 minutos vemos tu caso y te digo qué haría yo primero. Elige tu hueco: <span style={{ color: CAL }}>calendly.com/nexo/diagnostico</span>
                <br />
                <small style={{ color: MUTED }}>Si no quieres más correos sobre esto, respóndeme «baja».</small>
              </div>
            </div>
          )}
          {inbox && (
            <div style={{ position: "absolute", left: 640, top: 340, width: 420, padding: 16, borderRadius: 14, background: "#fff", boxShadow: "0 20px 50px rgba(0,0,0,.25)", fontSize: 13.5, ...pop(inn(t, 13200, 400)) }}>
              <b>Nexo</b> · Tu diagnóstico de operaciones, aquí
              <div style={{ color: MUTED, marginTop: 4 }}>Hola, Alex: Gracias por escribirnos. Me has contado que lo que más tiempo te quita es «perseguir facturas»…</div>
            </div>
          )}
        </MakeCanvas>
      </AppWindow>
      <Toast t={t} at={14800} until={16800} x={520} y={60} tone="ok">
        4 módulos · ejecución correcta
      </Toast>
      <Cursor
        t={t}
        path={[
          [4800, [700, 500]],
          [5800, [470, 196]],
          [7300, [740, 220]],
          [10600, [140, 600]],
          [11000, [140, 604]],
          [16500, [360, 604]],
          [17000, [362, 604]],
          [19000, [700, 450]],
        ]}
        clicks={[5900, 7400, 11000, 17000]}
      />
      <Turn t={t} at={21000} min={10} />
    </div>
  );
}

// ── 11 · El seguimiento ───────────────────────────────────
function MakeSeguimiento({ t }: SceneProps) {
  const mods: Mod[] = [
    { k: "calendly", c: "#e2e8ff", app: "Programado", act: "Cada día · 9:00", x: 170, y: 230, at: 5500 },
    { k: "hubspot", c: "#ffe3da", app: "HubSpot", act: "Buscar negocios", x: 420, y: 230, at: 7500 },
    { k: "mail", c: "#fde2df", app: "Email", act: "Enviar recordatorio", x: 670, y: 230, at: 11500 },
    { k: "hubspot", c: "#ffe3da", app: "HubSpot", act: "Añadir nota", x: 920, y: 230, at: 13500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="eu1.make.com/scenarios/nexo-seguimiento" style={rise(inn(t, 0, 600), 30)}>
        <MakeCanvas t={t} mods={mods} name="Nexo · Seguimiento día 3" schedule={{ on: t > 18000, label: t > 18000 ? "Activo · cada día a las 9:00" : "Desactivado" }}>
          <ModPanel t={t} at={8200} until={11300} x={300} y={330} title="HubSpot · Buscar negocios" rows={[["Etapa", "es igual a · Enlace enviado"], ["Última modificación", "hace más de 3 días"]]} />
          {t < 5000 && (
            <div style={{ position: "absolute", left: 300, top: 120, width: 560, textAlign: "center", ...rise(inn(t, 400, 600), 16) }}>
              <b style={{ fontSize: 28, letterSpacing: "-0.02em" }}>La mayoría de ventas se pierden por no insistir.</b>
              <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 20 }}>
                {["Día 0 · bienvenida", "Día 3 · recordatorio", "Después · silencio"].map((s, i) => (
                  <span key={s} style={{ padding: "8px 14px", borderRadius: 999, background: i === 1 ? MAKE : "#fff", color: i === 1 ? "#fff" : INK, fontWeight: 700, fontSize: 13.5, border: `1px solid ${LINE}`, ...pop(inn(t, 1400 + i * 500, 400)) }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}
          {t > 12200 && (
            <div style={{ ...panel, left: 380, top: 340, width: 440, padding: 18, fontSize: 13.5, lineHeight: 1.5, ...rise(inn(t, 12200, 500), 12), opacity: 1 - prog(t, 16000, 16500) }}>
              <b>¿Lo dejamos para otra semana?</b>
              <div style={{ color: "#3d3950", marginTop: 6 }}>
                Hola, <Pill>Nombre</Pill>: te escribí hace unos días con el enlace para tu diagnóstico. Por si se perdió entre correos, aquí lo tienes otra vez…
              </div>
            </div>
          )}
        </MakeCanvas>
      </AppWindow>
      <Rule t={t} at={16500} until={20500} label="La regla" style={{ left: 60, bottom: 110 }}>
        Un recordatorio, no cinco. Insistir no es perseguir.
      </Rule>
      <Turn t={t} at={20000} min={6} />
    </div>
  );
}

// ── 12 · Buenas prácticas ─────────────────────────────────
function Reglas({ t }: SceneProps) {
  const speed = prog(t, 3400, 6800);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 buenas <em>prácticas</em>
      </h2>
      <div style={{ ...panel, left: 90, top: 170, width: 340, height: 330, padding: 24, ...pop(inn(t, 3000, 600)) }}>
        <span style={{ fontSize: 14, fontWeight: 800, color: "#5b4bf5" }}>01</span>
        <b style={{ display: "block", fontSize: 22, marginTop: 4 }}>Responde rápido</b>
        {[
          ["15 min", 0.12, OK],
          ["1 día", 1, BAD],
        ].map(([k, w, c]) => (
          <div key={k as string} style={{ marginTop: 18 }}>
            <small style={{ color: MUTED }}>Respuesta en {k}</small>
            <div style={{ height: 14, borderRadius: 7, background: "#f1f0f6", marginTop: 6 }}>
              <i style={{ display: "block", height: "100%", borderRadius: 7, width: `${(w as number) * speed * 100}%`, background: c as string }} />
            </div>
          </div>
        ))}
        <p style={{ marginTop: 20, fontSize: 15, color: "#3d3950" }}>Cuanto antes llega tu respuesta, más se acuerda de ti.</p>
      </div>
      <div style={{ ...panel, left: 470, top: 170, width: 340, height: 330, padding: 24, ...pop(inn(t, 7500, 600)) }}>
        <span style={{ fontSize: 14, fontWeight: 800, color: "#5b4bf5" }}>02</span>
        <b style={{ display: "block", fontSize: 22, marginTop: 4 }}>Una sola acción</b>
        <div style={{ marginTop: 24, padding: 16, borderRadius: 12, background: "#f7f6fb", textAlign: "center" }}>
          <span style={{ display: "inline-block", padding: "12px 20px", borderRadius: 10, background: CAL, color: "#fff", fontWeight: 800 }}>Elegir mi hueco →</span>
        </div>
        <p style={{ marginTop: 20, fontSize: 15, color: "#3d3950" }}>Ni redes, ni web, ni PDF. Sólo reservar.</p>
      </div>
      <div style={{ ...panel, left: 850, top: 170, width: 340, height: 330, padding: 24, ...pop(inn(t, 11500, 600)) }}>
        <span style={{ fontSize: 14, fontWeight: 800, color: "#5b4bf5" }}>03</span>
        <b style={{ display: "block", fontSize: 22, marginTop: 4 }}>Honesto con tu plan</b>
        <div style={{ marginTop: 16, display: "grid", gap: 8, fontSize: 14 }}>
          <div style={{ padding: 10, borderRadius: 10, background: "#f7f6fb" }}>
            <b>Calendly gratis</b>
            <div style={{ color: MUTED }}>Te llega el aviso → mueves la tarjeta</div>
          </div>
          <div style={{ padding: 10, borderRadius: 10, background: "#f7f6fb", opacity: inn(t, 16500, 500) }}>
            <b>Calendly de pago</b>
            <div style={{ color: MUTED }}>Make escucha la reserva y la mueve solo</div>
          </div>
        </div>
        <div style={{ marginTop: 14, height: 70, position: "relative" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 130, height: 60, borderRadius: 8, background: "#eaf0f6", fontSize: 11, padding: 6 }}>Enlace enviado</div>
          <div style={{ position: "absolute", left: 160, top: 0, width: 130, height: 60, borderRadius: 8, background: "#eaf0f6", fontSize: 11, padding: 6 }}>Reunión agendada</div>
          <div style={{ position: "absolute", top: 22, left: track(t, [[17500, 8], [19200, 168]]), width: 114, height: 30, borderRadius: 6, background: "#fff", border: `1px solid ${HS}`, fontSize: 11, padding: "6px 8px", fontWeight: 700 }}>Estudio Verde</div>
        </div>
      </div>
    </div>
  );
}

// ── 13 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  return (
    <ErrorsRow
      t={t}
      heading={
        <>
          3 errores que vemos <em>siempre</em>
        </>
      }
      cards={[
        {
          at: 3500,
          title: "Activar sin probar",
          fix: "Primero, un contacto tuyo",
          bad: <span style={{ color: BAD, fontWeight: 700 }}>Hola, {"{{1.firstname}}"}:</span>,
          good: <span style={{ fontWeight: 700 }}>Hola, Carla:</span>,
        },
        {
          at: 8000,
          title: "Email de plantilla",
          fix: "Usa lo que te contaron",
          bad: <span style={{ color: MUTED }}>«Estimado cliente, gracias por su interés en nuestros servicios.»</span>,
          good: <span>«Me has contado que lo que más tiempo te quita es perseguir facturas.»</span>,
        },
        {
          at: 12500,
          title: "Pipeline olvidado",
          fix: "15 min cada lunes",
          bad: <span style={{ color: MUTED }}>8 tarjetas sin tocar desde hace un mes</span>,
          good: (
            <div style={{ display: "grid", gap: 6 }}>
              <Tag tone="info">Lunes · 9:00 · revisar pipeline</Tag>
              <Tag tone="ok">Cada tarjeta con próximo paso</Tag>
            </div>
          ),
        },
      ]}
    />
  );
}

// ── 14 · Prueba de principio a fin ────────────────────────
function Prueba({ t }: SceneProps) {
  const phase = t < 5500 ? 0 : t < 14000 ? 1 : t < 18500 ? 2 : 3;
  const carla = DEALS[0][0];
  return (
    <div className="axr-vs axr-vs--soft">
      {phase === 0 && (
        <AppWindow x={290} y={40} w={700} h={560} url="share.hsforms.com/nexo-diagnostico" style={rise(inn(t, 0, 500), 20)}>
          <div style={{ position: "absolute", inset: 0, padding: 34, background: "#fff", color: INK }}>
            <b style={{ fontSize: 24 }}>Reserva tu diagnóstico gratuito</b>
            {[
              ["Nombre", typed("Carla", t, 900, 12)],
              ["Email", typed("carla@estudioverde.test", t, 1500, 26)],
              ["Empresa", typed("Estudio Verde", t, 2600, 20)],
              ["¿Qué es lo que más tiempo te quita?", typed("Perseguir facturas", t, 3400, 22)],
            ].map(([k, v]) => (
              <div key={k} style={{ marginTop: 14 }}>
                <small style={{ fontWeight: 700 }}>{k}</small>
                <div style={{ marginTop: 4, padding: "9px 12px", minHeight: 38, borderRadius: 6, border: "1px solid #cbd6e2", fontSize: 15 }}>{v}</div>
              </div>
            ))}
            <span style={{ display: "inline-block", marginTop: 18, padding: "11px 20px", borderRadius: 6, background: t > 4700 ? OK : HS, color: "#fff", fontWeight: 700 }}>{t > 4700 ? "✓ Recibido" : "Quiero mi diagnóstico"}</span>
          </div>
        </AppWindow>
      )}
      {(phase === 1 || phase === 3) && (
        <AppWindow x={60} y={30} w={1160} h={600} url="app.hubspot.com/contacts · Negocios">
          <HubShell section="Negocios">
            <div style={{ position: "absolute", inset: 0, top: 26 }}>
              {phase === 1 ? (
                <Board t={t} names={STAGES} appear={{ d: carla, at: 9300 }} moving={{ d: carla, from: 0, to: 1, at: 11400 }} />
              ) : (
                <Board t={t} names={STAGES} deals={[DEALS[0].slice(1), [carla, ...DEALS[1]], ...DEALS.slice(2)]} moving={{ d: carla, from: 1, to: 2, at: 20000 }} />
              )}
            </div>
            {phase === 1 && t < 9000 && (
              <div style={{ ...panel, right: 20, top: 70, width: 300, padding: 16, ...pop(inn(t, 5600, 400)) }}>
                <small style={{ color: MUTED }}>Contacto nuevo</small>
                <b style={{ display: "block", fontSize: 17 }}>Carla · Estudio Verde</b>
                <div style={{ fontSize: 13, color: "#516f90" }}>carla@estudioverde.test</div>
                <div style={{ fontSize: 13, marginTop: 6 }}>«Perseguir facturas»</div>
              </div>
            )}
          </HubShell>
        </AppWindow>
      )}
      {phase === 2 && (
        <AppWindow x={60} y={30} w={1160} h={600} url="mail · bandeja de entrada">
          <Inbox t={t} at={14000} subject="Tu diagnóstico de operaciones, aquí">
            <p style={{ margin: 0 }}>Hola, Carla:</p>
            <p>
              Gracias por escribirnos. Me has contado que lo que más tiempo te quita es: <mark style={{ background: "#fff4dc" }}>«Perseguir facturas»</mark>.
            </p>
            <p>En 30 minutos vemos tu caso y te digo qué haría yo primero. Sin compromiso.</p>
            <span style={{ display: "inline-block", padding: "10px 16px", borderRadius: 8, background: CAL, color: "#fff", fontWeight: 700 }}>Elige tu hueco → calendly.com/nexo/diagnostico</span>
          </Inbox>
        </AppWindow>
      )}
      {phase === 3 && t < 19800 && (
        <div style={{ ...panel, left: 760, top: 80, width: 400, padding: 20, zIndex: 10, ...pop(inn(t, 18500, 400)) }}>
          <Glyph k="calendly" size={28} />
          <b style={{ display: "block", marginTop: 8, fontSize: 17 }}>Nuevo evento: Diagnóstico de 30 min</b>
          <div style={{ fontSize: 13.5, color: MUTED, marginTop: 4 }}>Carla · miércoles 12 · 10:10</div>
        </div>
      )}
      <Toast t={t} at={9200} until={13600} x={430} y={570}>
        <Glyph k="make" size={22} /> Make: negocio creado · email enviado · Enlace enviado
      </Toast>
      <Toast t={t} at={21600} until={26600} x={460} y={570} tone="ok">
        ✓ Del formulario a la reunión, sin escribir un correo a mano
      </Toast>
      <Cursor
        t={t}
        path={[
          [4000, [700, 500]],
          [4600, [400, 520]],
          [16400, [700, 500]],
          [17200, [560, 330]],
          [19600, [420, 160]],
          [20000, [330, 160]],
          [21400, [560, 160]],
        ]}
        clicks={[4700, 17300, 20000]}
        hidden={t > 5200 && t < 16000}
      />
      <Turn t={t} at={23000} min={4} />
    </div>
  );
}

// ── 15 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Embudo que capta, responde y hace seguimiento"],
        ["Plantilla", "El sistema en 6 pasos + los dos emails"],
        ["Checklist", "Pipeline, formulario, Calendly, escenarios y prueba"],
      ]}
      next="Lanza tu primera campaña en Meta Ads"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  embudo: Embudo,
  "hubspot-pipeline": HubspotPipeline,
  "hubspot-formulario": HubspotFormulario,
  "calendly-evento": CalendlyEvento,
  "make-escenario": MakeEscenario,
  "make-email": MakeEmail,
  "make-seguimiento": MakeSeguimiento,
  reglas: Reglas,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};

// ══════════════════════════════════════════════════════════
//  Piezas comunes de la escena
//
//  Las mismas en todos los challenges de Growth: portada, herramientas,
//  cuentas, «Tu turno», errores y cierre. Viven aquí (y no en kit.tsx) para
//  que cada vídeo se pueda tocar sin mover los demás.
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#ebe9f4";
const OK = "#0f9d8a";
const WARN = "#ffb547";
const BAD = "#e4462f";

const panel: CSSProperties = {
  position: "absolute",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(41,29,112,.18)",
  color: INK,
};

type GlyphKind =
  | "apollo"
  | "clay"
  | "sheets"
  | "hubspot"
  | "calendly"
  | "make"
  | "ads"
  | "events"
  | "canva"
  | "linkedin"
  | "navigator"
  | "chatgpt"
  | "beehiiv"
  | "mail"
  | "google"
  | "card"
  | "page";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "apollo":
      return tile(
        "#1d1b3a",
        <>
          <circle cx="18" cy="18" r="9" fill="none" stroke="#ffd54a" strokeWidth="3" />
          <path d="M25 25l7 7" stroke="#ffd54a" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="18" cy="15.5" r="2.6" fill="#fff" />
          <path d="M13.6 22.4c1-2.3 2.6-3.3 4.4-3.3s3.4 1 4.4 3.3" fill="none" stroke="#fff" strokeWidth="1.8" />
        </>,
      );
    case "clay":
      return tile(
        "#fff1e2",
        <>
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect key={`${r}${c}`} x={8 + c * 8.4} y={9 + r * 8} width="7" height="6" rx="1.6" fill={c === 2 ? "#ff7a1a" : "#e8b98f"} />
            )),
          )}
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
    case "hubspot":
      return tile(
        "#fff0ea",
        <>
          <rect x="8" y="10" width="24" height="20" rx="4" fill="#ff7a59" />
          <circle cx="16" cy="18" r="3.2" fill="#fff" />
          <path d="M11.5 26c1-2.6 2.6-3.6 4.5-3.6s3.5 1 4.5 3.6M23 16h6M23 20h6M23 24h4" stroke="#fff" strokeWidth="1.8" fill="none" />
        </>,
      );
    case "calendly":
      return tile(
        "#e8f1ff",
        <>
          <rect x="8" y="10" width="24" height="22" rx="4" fill="none" stroke="#006bff" strokeWidth="2.6" />
          <path d="M8 17h24M14 7v6M26 7v6" stroke="#006bff" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="20" cy="24.5" r="3" fill="#006bff" />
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
    case "ads":
      return tile(
        "#e7f0ff",
        <>
          <path d="M9 22v-5l15-6v18l-15-6z" fill="#1877f2" />
          <rect x="10" y="22" width="5" height="8" rx="2" fill="#1877f2" />
          <path d="M28 15c2 1.4 2 8.6 0 10" stroke="#1877f2" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </>,
      );
    case "events":
      return tile(
        "#e7f0ff",
        <path d="M7 21h7l3-8 5 15 3-7h8" stroke="#1877f2" strokeWidth="2.8" fill="none" strokeLinejoin="round" strokeLinecap="round" />,
      );
    case "canva":
      return tile(
        "#e3fbf8",
        <>
          <circle cx="20" cy="20" r="12" fill="#00c4cc" />
          <path d="M14 25c3-1 4-9 9-10 2.6-.5 3.6 1.4 2.8 3" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <circle cx="26" cy="25" r="2.2" fill="#7d2ae8" />
        </>,
      );
    case "linkedin":
      return tile(
        "#e8f1fb",
        <>
          <circle cx="20" cy="14" r="4" fill="#0a66c2" />
          <path d="M13 28c1.2-5 3.8-7 7-7s5.8 2 7 7z" fill="#0a66c2" />
          <circle cx="9" cy="24" r="2.4" fill="#0a66c2" opacity=".55" />
          <circle cx="31" cy="24" r="2.4" fill="#0a66c2" opacity=".55" />
        </>,
      );
    case "navigator":
      return tile(
        "#0b3b6f",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke="#8cc4ff" strokeWidth="2.2" />
          <path d="M20 11l3.4 9L20 29l-3.4-9z" fill="#fff" />
          <circle cx="20" cy="20" r="1.8" fill="#0b3b6f" />
        </>,
      );
    case "chatgpt":
      return tile(
        "#1f1f1f",
        <>
          <path d="M9 13a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-8l-6 5v-5h0a4 4 0 0 1-4-4z" fill="#fff" />
          <path d="M20 12.5l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" fill="#1f1f1f" />
        </>,
      );
    case "beehiiv":
      return tile(
        "#fff6d6",
        <>
          <path d="M20 7l11 6.3v13.4L20 33 9 26.7V13.3z" fill="#ffcf33" />
          <path d="M13 17l7 5 7-5M13 17v9h14v-9" stroke="#2b2100" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
        </>,
      );
    case "mail":
      return tile(
        "#fff",
        <>
          <rect x="6" y="10" width="28" height="20" rx="4" fill="#fff" stroke="#d6d6e0" />
          <path d="M7 12l13 10 13-10" fill="none" stroke={BAD} strokeWidth="2.4" />
        </>,
      );
    case "google":
      return tile(
        "#fff",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke="#4285f4" strokeWidth="4.4" strokeDasharray="52 18" />
          <path d="M20 20h11" stroke="#4285f4" strokeWidth="4.4" />
        </>,
      );
    case "card":
      return tile(
        "#f1effa",
        <>
          <rect x="7" y="12" width="26" height="17" rx="3" fill="#5b4bf5" />
          <path d="M7 17h26" stroke="#fff" strokeWidth="3" />
          <rect x="11" y="22" width="8" height="3" rx="1.5" fill="#fff" />
        </>,
      );
    case "page":
      return tile(
        "#e7f0ff",
        <>
          <path d="M12 8v25" stroke="#1877f2" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M12 9h16l-3.5 5 3.5 5H12z" fill="#1877f2" />
        </>,
      );
  }
}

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
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Growth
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

type ToolCard = { k: GlyphKind; name: string; role: string; at: number; plan?: string; paid?: boolean };

/** Las herramientas del challenge, en fila y unidas por el flujo. */
function ToolsRow({ t, heading, tools }: { t: number; heading: ReactNode; tools: ToolCard[] }) {
  const gap = tools.length > 3 ? 140 : 200;
  const total = tools.length * 160 + (tools.length - 1) * gap;
  const x0 = (1280 - total) / 2;
  const flow = prog(t, tools[0].at + 400, tools[tools.length - 1].at + 1200);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        {heading}
      </h2>
      <svg className="axr-vs__flow" width="1280" height="720" aria-hidden>
        <path
          d={`M${x0 + 80} 380 L${x0 + total - 80} 380`}
          stroke="rgba(255,180,160,.5)"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 10"
          strokeDashoffset={-t / 30}
          style={{ clipPath: `inset(0 ${(1 - flow) * 100}% 0 0)` }}
        />
      </svg>
      {tools.map((x, i) => (
        <div key={x.name} className="axr-vs__tool" style={{ left: x0 + i * (160 + gap), ...pop(inn(t, x.at, 600)) }}>
          <Glyph k={x.k} size={64} />
          <b>{x.name}</b>
          <span>{x.role}</span>
          <small style={x.paid ? { background: "#fff4dc", color: "#8a5a00" } : undefined}>{x.plan ?? "Plan gratuito"}</small>
        </div>
      ))}
    </div>
  );
}

type Account = { k: GlyphKind; title: string; detail: string; at: number };

/** La lista de cuentas que hay que tener abiertas, marcándose una a una. */
function AccountsCard({ t, kicker, title, items, note }: { t: number; kicker: string; title: string; items: Account[]; note?: { at: number; text: ReactNode } }) {
  const path: [number, readonly [number, number]][] = [[1200, [900, 640]]];
  items.forEach((it, i) => {
    path.push([it.at - 300, [392, 268 + i * 88]]);
    path.push([it.at + 500, [392, 268 + i * 88]]);
  });
  path.push([items[items.length - 1].at + 1800, [700, 620]]);
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={{ ...rise(inn(t, 0, 600), 30), top: items.length > 3 ? 70 : 120 }}>
        <span className="axr-vs__card-kicker">{kicker}</span>
        <h3>{title}</h3>
        <ul>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={rise(inn(t, 500 + i * 300), 12)} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                <Glyph k={it.k} size={34} />
                <span>
                  <b>{it.title}</b>
                  <small>{it.detail}</small>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      {note && (
        <div className="axr-vs__rule" style={{ left: 1010, top: 250, bottom: "auto", width: 240, ...pop(inn(t, note.at, 500)) }}>
          {note.text}
        </div>
      )}
      <Cursor t={t} path={path.map(([k, v]) => [k, [v[0], v[1] - (items.length > 3 ? 50 : 0)]] as const)} clicks={items.map((it) => it.at)} />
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

/** Un bloc con filas que se teclean (brief, ICP, promesa…). */
function NoteCard({ t, title, sub, rows, starts, cps = 46, color = "#5b4bf5", keyWidth = 260, style }: { t: number; title: string; sub: string; rows: string; starts: number[]; cps?: number; color?: string; keyWidth?: number; style?: CSSProperties }) {
  const lines = rows.split("\n").map((l) => {
    const [k, ...v] = l.split(":");
    return { k, v: v.join(":").trim() };
  });
  return (
    <div className="axr-vs__note" style={{ ...rise(inn(t, 0, 600), 30), ...style }}>
      <div className="axr-vs__note-head">
        <span>{title}</span>
        <small>{sub}</small>
      </div>
      {lines.map((l, i) => {
        const at = starts[i] ?? 0;
        const txt = typed(l.v, t, at, cps);
        const active = t >= at && !typingDone(l.v, t, at, cps);
        return (
          <div key={l.k} className={`axr-vs__note-row${t >= at ? " is-on" : ""}`} style={{ gridTemplateColumns: `${keyWidth}px 1fr`, fontSize: 17, padding: "10px 0" }}>
            <b>{l.k}</b>
            <span>
              {txt}
              {active && <Caret t={t} color={color} />}
            </span>
          </div>
        );
      })}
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
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 90 + i * 380, ...pop(inn(t, c.at, 600)) }}>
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

/** Tarjeta flotante con icono, título y un tic verde. */
function Badge({ t, at, x, y, k, title, sub }: { t: number; at: number; x: number; y: number; k: GlyphKind; title: string; sub: string }) {
  return (
    <div className="axr-vs__badge" style={{ left: x, top: y, ...pop(inn(t, at, 520)) }}>
      <Glyph k={k} size={30} />
      <span>
        <b>{title}</b>
        <small>{sub}</small>
      </span>
      <i>✓</i>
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
            {numbers && <span style={{ ...cell("center"), color: "#9a96ad", background: "#faf9fd" }}>{i + 2}</span>}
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

/** Formato español de miles (1.284). */
function es(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
