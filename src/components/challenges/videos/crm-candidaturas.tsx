"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, CodeLines, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { BY_CHANNEL, FOLLOW_1, FUNNEL, FX_RATE, FX_S1, GMAIL_QUERY, NOTION_S1, NOTION_S2, STAGES } from "@/lib/challenges/videos/crm-candidaturas";

// ══════════════════════════════════════════════════════════
//  Challenge 29 · Tu CRM de candidaturas · Remote Professional · PRO
//  25 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/crm-candidaturas.ts: los instantes de aquí van
//  atados a esos subtítulos.
//
//  Caso inventado: Dani Ortega, Senior Product Designer en Valencia, y 30
//  empresas ficticias: las mismas filas, fechas y cuentas que la hoja del kit
//  (scripts/challenges/crm-candidaturas/build.py). Hoy es el viernes 4/12/2026.
// ══════════════════════════════════════════════════════════

const NT = "#37352f";
const NT_MUTED = "#787774";
const NT_SIDE = "#f7f7f5";
const NT_LINE = "#e9e9e7";
const GS_GREEN = "#188038";
const GS_LINE = "#e1e1e1";
const INPUT_BG = "#fff4dc";
const CALC_BG = "#f3f2f8";
const GM_RED = "#c5221f";
const TEAL = "#00a5a8";

type Row = { e: string; p: string; ch: string; ats: string; sent: string; st: string; es: string; seg: number; s1: string; s2: string; act: string; next: string; al: string };

// Mismas filas y mismos cálculos que la pestaña Candidaturas del kit.
const ROWS: Row[] = [
  { e: "Nórdika", p: "Product Designer", ch: "Easy Apply", ats: "LinkedIn", sent: "02/11", st: "Screening", es: "Descartada", seg: 0, s1: "09/11", s2: "16/11", act: "—", next: "", al: "" },
  { e: "Brisa Pay", p: "Senior Product Designer", ch: "Easy Apply", ats: "LinkedIn", sent: "03/11", st: "Enviada", es: "Sin respuesta", seg: 2, s1: "10/11", s2: "17/11", act: "—", next: "", al: "" },
  { e: "Kumo Health", p: "UX Designer", ch: "Easy Apply", ats: "LinkedIn", sent: "04/11", st: "Enviada", es: "Descartada", seg: 0, s1: "11/11", s2: "18/11", act: "—", next: "", al: "" },
  { e: "Tilo Learning", p: "Product Designer", ch: "Easy Apply", ats: "LinkedIn", sent: "05/11", st: "Enviada", es: "Sin respuesta", seg: 2, s1: "12/11", s2: "19/11", act: "—", next: "", al: "" },
  { e: "Orbe Maps", p: "Senior UX/UI Designer", ch: "Easy Apply", ats: "LinkedIn", sent: "06/11", st: "Enviada", es: "Sin respuesta", seg: 2, s1: "13/11", s2: "20/11", act: "—", next: "", al: "" },
  { e: "Quilla", p: "Product Designer II", ch: "Easy Apply", ats: "LinkedIn", sent: "10/11", st: "Enviada", es: "Descartada", seg: 0, s1: "17/11", s2: "24/11", act: "—", next: "", al: "" },
  { e: "Sendai Labs", p: "Senior Product Designer", ch: "Easy Apply", ats: "LinkedIn", sent: "11/11", st: "Enviada", es: "Sin respuesta", seg: 2, s1: "18/11", s2: "25/11", act: "—", next: "", al: "" },
  { e: "Pólux", p: "Design Systems Designer", ch: "Easy Apply", ats: "LinkedIn", sent: "13/11", st: "Enviada", es: "Descartada", seg: 0, s1: "20/11", s2: "27/11", act: "—", next: "", al: "" },
  { e: "Ferro Mobility", p: "Product Designer", ch: "Easy Apply", ats: "LinkedIn", sent: "18/11", st: "Enviada", es: "Activa", seg: 2, s1: "25/11", s2: "02/12", act: "Cerrar: Sin respuesta", next: "10/12", al: "OK" },
  { e: "Marea Studio", p: "Senior Product Designer", ch: "Easy Apply", ats: "LinkedIn", sent: "20/11", st: "Enviada", es: "Activa", seg: 1, s1: "27/11", s2: "04/12", act: "Seguimiento 2", next: "04/12", al: "Hoy" },
  { e: "Cobre Analytics", p: "Product Designer", ch: "Easy Apply", ats: "LinkedIn", sent: "24/11", st: "Enviada", es: "Activa", seg: 1, s1: "01/12", s2: "09/12", act: "Seguimiento 2", next: "09/12", al: "Próximo" },
  { e: "Alba Insurtech", p: "UX Designer", ch: "Easy Apply", ats: "LinkedIn", sent: "02/12", st: "Enviada", es: "Activa", seg: 0, s1: "10/12", s2: "17/12", act: "Seguimiento 1", next: "10/12", al: "OK" },
  { e: "Halden", p: "Senior Product Designer", ch: "Web / ATS", ats: "Greenhouse", sent: "27/11", st: "Enviada", es: "Activa", seg: 0, s1: "04/12", s2: "14/12", act: "Seguimiento 1", next: "04/12", al: "Hoy" },
  { e: "Vantia", p: "Product Designer, Growth", ch: "Web / ATS", ats: "Lever", sent: "26/11", st: "Enviada", es: "Activa", seg: 0, s1: "03/12", s2: "11/12", act: "Seguimiento 1", next: "03/12", al: "Vencido" },
  { e: "Tundra Games", p: "Senior UX Designer", ch: "Web / ATS", ats: "Ashby", sent: "04/11", st: "Prueba", es: "Activa", seg: 0, s1: "11/11", s2: "18/11", act: "Seguir tras la entrevista", next: "09/12", al: "Próximo" },
  { e: "Rumbo Travel", p: "Product Designer", ch: "Web / ATS", ats: "Workable", sent: "09/11", st: "Screening", es: "Descartada", seg: 0, s1: "16/11", s2: "23/11", act: "—", next: "", al: "" },
  { e: "Zafiro HR", p: "Senior Product Designer", ch: "Web / ATS", ats: "Teamtailor", sent: "12/11", st: "Enviada", es: "Sin respuesta", seg: 2, s1: "19/11", s2: "26/11", act: "—", next: "", al: "" },
  { e: "Nimbo Cloud", p: "Product Designer", ch: "Web / ATS", ats: "Personio", sent: "16/11", st: "Enviada", es: "Descartada", seg: 0, s1: "23/11", s2: "30/11", act: "—", next: "", al: "" },
  { e: "Atlas Commerce", p: "Senior Product Designer", ch: "Web / ATS", ats: "Greenhouse", sent: "17/11", st: "Enviada", es: "Activa", seg: 2, s1: "24/11", s2: "01/12", act: "Cerrar: Sin respuesta", next: "09/12", al: "Próximo" },
  { e: "Delta Docs", p: "UX Designer", ch: "Web / ATS", ats: "Lever", sent: "19/11", st: "Enviada", es: "Descartada", seg: 0, s1: "26/11", s2: "03/12", act: "—", next: "", al: "" },
  { e: "Pico Fintech", p: "Senior Product Designer", ch: "Referencia", ats: "Greenhouse", sent: "05/11", st: "Final", es: "Activa", seg: 0, s1: "12/11", s2: "19/11", act: "Seguir tras la entrevista", next: "11/12", al: "OK" },
  { e: "Faro Security", p: "Product Designer", ch: "Referencia", ats: "Ashby", sent: "23/11", st: "Screening", es: "Activa", seg: 0, s1: "30/11", s2: "07/12", act: "Seguir tras la entrevista", next: "10/12", al: "OK" },
  { e: "Bruma AI", p: "Senior Product Designer", ch: "Referencia", ats: "Lever", sent: "01/12", st: "Enviada", es: "Activa", seg: 0, s1: "09/12", s2: "16/12", act: "Seguimiento 1", next: "09/12", al: "Próximo" },
  { e: "Selva Foods", p: "Lead Product Designer", ch: "Recruiter", ats: "Workable", sent: "10/11", st: "Entrevistas", es: "Descartada", seg: 0, s1: "17/11", s2: "24/11", act: "—", next: "", al: "" },
  { e: "Lumora", p: "Senior Product Designer · Payments", ch: "Referencia", ats: "Greenhouse", sent: "", st: "Guardada", es: "Activa", seg: 0, s1: "", s2: "", act: "Enviar la candidatura", next: "07/12", al: "Próximo" },
  { e: "Ícaro Energy", p: "Product Designer", ch: "Web / ATS", ats: "Teamtailor", sent: "", st: "Preparada", es: "Activa", seg: 0, s1: "", s2: "", act: "Enviar la candidatura", next: "04/12", al: "Hoy" },
  { e: "Kairo Legal", p: "Senior UX Designer", ch: "Easy Apply", ats: "LinkedIn", sent: "", st: "Guardada", es: "Activa", seg: 0, s1: "", s2: "", act: "Enviar la candidatura", next: "03/12", al: "Vencido" },
  { e: "Oasis Health", p: "Product Designer", ch: "Web / ATS", ats: "Ashby", sent: "", st: "Preparada", es: "Activa", seg: 0, s1: "", s2: "", act: "Enviar la candidatura", next: "07/12", al: "Próximo" },
  { e: "Lince Data", p: "Senior Product Designer", ch: "Referencia", ats: "Greenhouse", sent: "", st: "Guardada", es: "Activa", seg: 0, s1: "", s2: "", act: "Enviar la candidatura", next: "09/12", al: "Próximo" },
  { e: "Trébol Commerce", p: "Product Designer", ch: "Web / ATS", ats: "Personio", sent: "", st: "Guardada", es: "Retirada", seg: 0, s1: "", s2: "", act: "—", next: "", al: "" },
];
const row = (e: string) => ROWS.find((r) => r.e === e) as Row;
const DANI = { ini: "DO", col: "#5b4bf5" };

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

/** Color de cada opción de selección, como los de Notion. */
const SEL: Record<string, [string, string]> = {
  Guardada: ["#f1f1ef", "#5a5a57"],
  Preparada: ["#fbecdd", "#8a4b10"],
  Enviada: ["#e7f3f8", "#1f5f86"],
  Screening: ["#f6f3f9", "#6a3f8c"],
  Entrevistas: ["#fdebec", "#9f2f2d"],
  Prueba: ["#fbf3db", "#7a5a00"],
  Final: ["#edf3ec", "#2f6b3a"],
  Oferta: ["#e6f4ea", "#137333"],
  Activa: ["#edf3ec", "#2f6b3a"],
  Descartada: ["#fdebec", "#9f2f2d"],
  "Sin respuesta": ["#f1f1ef", "#5a5a57"],
  Retirada: ["#fbecdd", "#8a4b10"],
  Aceptada: ["#e6f4ea", "#137333"],
  "Easy Apply": ["#e7f3f8", "#1f5f86"],
  "Web / ATS": ["#f6f3f9", "#6a3f8c"],
  Referencia: ["#edf3ec", "#2f6b3a"],
  Recruiter: ["#fbf3db", "#7a5a00"],
  Vencido: ["#fdebec", "#b3261e"],
  Hoy: ["#fbf3db", "#8a5a00"],
  Próximo: ["#edf3ec", "#2f6b3a"],
  Cerrar: ["#f1f1ef", "#5a5a57"],
};
function Sel({ v, style }: { v: string; style?: CSSProperties }) {
  const c = SEL[v] ?? ["#f1f1ef", "#5a5a57"];
  return <span style={{ display: "inline-block", padding: "1px 7px", borderRadius: 4, background: c[0], color: c[1], fontSize: 12, fontWeight: 500, whiteSpace: "nowrap", ...style }}>{v}</span>;
}

// ── Notion ───────────────────────────────────────────────
function NotionShell({ children, crumb = "Búsqueda de empleo / Candidaturas", side = "db", settings }: { children: ReactNode; crumb?: string; side?: "db" | "settings"; settings?: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: NT, fontSize: 14 }}>
      <aside style={{ width: 220, background: NT_SIDE, padding: "12px 8px", display: "grid", alignContent: "start", gap: 2, fontSize: 13, color: "#5f5e5b", borderRight: `1px solid ${NT_LINE}` }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 8px", fontWeight: 600, color: NT }}>
          <Avatar p={DANI} size={20} /> Espacio de Dani
        </span>
        <span style={{ padding: "4px 8px" }}>⌕ Buscar</span>
        <span style={{ padding: "4px 8px" }}>⌂ Inicio</span>
        <span style={{ padding: "4px 8px", borderRadius: 6, background: side === "settings" ? "#e9e9e7" : undefined, color: side === "settings" ? NT : undefined }}>⚙ Settings</span>
        <small style={{ padding: "12px 8px 4px", color: "#91918e", fontSize: 11.5 }}>Privado</small>
        <span style={{ padding: "4px 8px" }}>▸ ◧ Búsqueda de empleo</span>
        <span style={{ padding: "4px 8px 4px 24px", borderRadius: 6, background: side === "db" ? "#e9e9e7" : undefined, color: side === "db" ? NT : undefined, fontWeight: side === "db" ? 600 : 400 }}>▦ Candidaturas</span>
        <span style={{ padding: "4px 8px 4px 24px" }}>▤ CV y casos</span>
        <span style={{ padding: "4px 8px 4px 24px" }}>▤ Preparar entrevistas</span>
      </aside>
      <div style={{ flex: 1, position: "relative", minWidth: 0, overflow: "hidden" }}>
        <div style={{ padding: "10px 18px", fontSize: 12.5, color: NT_MUTED }}>{crumb}</div>
        {children}
        {settings}
      </div>
    </div>
  );
}

function NotionTitle({ tabs, active }: { tabs: string[]; active: string }) {
  return (
    <div style={{ padding: "4px 48px 0" }}>
      <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-0.01em", display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 28 }}>▦</span> Candidaturas
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 10, borderBottom: `1px solid ${NT_LINE}`, fontSize: 13 }}>
        {tabs.map((x) => (
          <span key={x} style={{ padding: "6px 2px", color: x === active ? NT : NT_MUTED, fontWeight: x === active ? 600 : 400, borderBottom: x === active ? `2px solid ${NT}` : "2px solid transparent" }}>
            {x}
          </span>
        ))}
        <span style={{ marginLeft: "auto", display: "flex", gap: 12, color: NT_MUTED, padding: "6px 0" }}>
          <span>Filtro</span>
          <span>Ordenar</span>
          <span style={{ padding: "0 10px", borderRadius: 4, background: "#2383e2", color: "#fff", fontWeight: 600 }}>Nuevo ▾</span>
        </span>
      </div>
    </div>
  );
}

// ── Google Sheets ────────────────────────────────────────
function SheetShell({ tabs, active, cell, formula, children, file = "crm-candidaturas" }: { tabs: string[]; active: string; cell: string; formula: ReactNode; children: ReactNode; file?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px 4px" }}>
        <Glyph k="sheets" size={26} />
        <span style={{ display: "grid" }}>
          <b style={{ fontSize: 15, fontWeight: 500 }}>{file}</b>
          <span style={{ display: "flex", gap: 12, fontSize: 12, color: "#444" }}>
            {["Archivo", "Editar", "Ver", "Insertar", "Formato", "Datos", "Herramientas", "Extensiones", "Ayuda"].map((x) => (
              <span key={x}>{x}</span>
            ))}
          </span>
        </span>
        <span style={{ marginLeft: "auto", padding: "6px 14px", borderRadius: 999, background: "#c2e7ff", fontWeight: 600, fontSize: 12.5 }}>Compartir</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", borderTop: `1px solid ${GS_LINE}`, borderBottom: `1px solid ${GS_LINE}`, height: 30, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12, marginTop: 4 }}>
        <span style={{ width: 70, textAlign: "center", borderRight: `1px solid ${GS_LINE}`, lineHeight: "30px", fontWeight: 700 }}>{cell}</span>
        <span style={{ width: 36, textAlign: "center", color: MUTED, fontStyle: "italic" }}>fx</span>
        <span style={{ flex: 1, minWidth: 0, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", paddingRight: 10 }}>{formula}</span>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden", background: "#fff" }}>{children}</div>
      <div style={{ display: "flex", gap: 2, padding: "0 10px", height: 30, alignItems: "stretch", background: "#f8f9fa", borderTop: `1px solid ${GS_LINE}` }}>
        {tabs.map((x) => (
          <span key={x} style={{ padding: "0 14px", display: "flex", alignItems: "center", fontWeight: x === active ? 700 : 500, color: x === active ? GS_GREEN : MUTED, background: x === active ? "#e6f4ea" : undefined, borderRadius: x === active ? "0 0 6px 6px" : undefined }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}
const TABS = ["Instrucciones", "Config", "Candidaturas", "Embudo", "Semanas", "Revisión"];

// ── Gmail ────────────────────────────────────────────────
function GmailShell({ children, search, labelCount }: { children: ReactNode; search?: ReactNode; labelCount?: number }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f6f8fc", color: "#202124", fontSize: 13, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "8px 16px" }}>
        <Glyph k="gmail" size={28} />
        <b style={{ fontSize: 17, fontWeight: 500, color: "#5f6368", width: 150 }}>Gmail</b>
        <div style={{ flex: 1, maxWidth: 720, height: 40, borderRadius: 999, background: "#e9eef6", display: "flex", alignItems: "center", gap: 10, padding: "0 16px", fontSize: 13.5, overflow: "hidden", whiteSpace: "nowrap" }}>
          <span style={{ color: "#5f6368" }}>⌕</span>
          <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{search ?? <span style={{ color: "#5f6368" }}>Buscar en el correo</span>}</span>
          <span style={{ color: "#5f6368" }}>☰</span>
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <aside style={{ width: 200, padding: "6px 8px", display: "grid", alignContent: "start", gap: 2, fontSize: 13 }}>
          <span style={{ padding: "12px 18px", borderRadius: 16, background: "#c2e7ff", fontWeight: 600, width: 120, marginBottom: 8 }}>✎ Redactar</span>
          {["Recibidos", "Destacados", "Enviados", "Borradores"].map((x, i) => (
            <span key={x} style={{ padding: "5px 18px", borderRadius: "0 16px 16px 0", background: i === 0 && labelCount === undefined ? "#d3e3fd" : undefined, fontWeight: i === 0 ? 700 : 400 }}>
              {x}
            </span>
          ))}
          <small style={{ padding: "12px 18px 4px", color: "#5f6368" }}>Etiquetas</small>
          {labelCount !== undefined && (
            <span style={{ padding: "5px 18px", borderRadius: "0 16px 16px 0", background: "#d3e3fd", fontWeight: 700, display: "flex", ...pop(1) }}>
              ◆ Candidaturas <span style={{ marginLeft: "auto" }}>{labelCount}</span>
            </span>
          )}
        </aside>
        <div style={{ flex: 1, margin: "0 16px 12px 0", borderRadius: 16, background: "#fff", position: "relative", overflow: "hidden" }}>{children}</div>
      </div>
    </div>
  );
}

/** Un día del calendario pequeño: número y estado. */
function DayBox({ d, wd, tone, label, style }: { d: number; wd: string; tone: "work" | "weekend" | "hol" | "start" | "hit" | "ghost"; label?: string; style?: CSSProperties }) {
  const bg = { work: "#fff", weekend: "#f1f0f6", hol: "#fdecea", start: "#ecebff", hit: "#e7f6f3", ghost: "#fff" }[tone];
  const bd = { work: LINE, weekend: LINE, hol: "#f3b4ad", start: "#5b4bf5", hit: OK, ghost: "#d6d3e6" }[tone];
  return (
    <div style={{ width: 64, height: 74, borderRadius: 10, background: bg, border: `2px ${tone === "ghost" ? "dashed" : "solid"} ${bd}`, display: "grid", placeItems: "center", alignContent: "center", gap: 2, ...style }}>
      <small style={{ color: MUTED, fontSize: 11 }}>{wd}</small>
      <b style={{ fontSize: 20, color: tone === "hol" ? BAD : INK, textDecoration: tone === "hol" ? "line-through" : undefined }}>{d}</b>
      <small style={{ fontSize: 10.5, fontWeight: 700, color: tone === "hit" ? OK : tone === "start" ? "#5b4bf5" : MUTED, minHeight: 13 }}>{label ?? ""}</small>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Tu CRM de candidaturas: pipeline, métricas y seguimientos" />;
}

// ── 02 · El caso: Dani y su caos ──────────────────────────
function Caso({ t }: SceneProps) {
  const chaos = [
    { x: 600, y: 70, r: -4, at: 10500, k: "mail", txt: "Thank you for applying to Halden", sub: "no-reply · Greenhouse" },
    { x: 900, y: 150, r: 3, at: 10900, k: "mail", txt: "Your application to Quilla", sub: "Lamentablemente…" },
    { x: 640, y: 260, r: 2, at: 11300, k: "tab", txt: "27 pestañas abiertas", sub: "Senior Product Designer · …" },
    { x: 960, y: 330, r: -3, at: 11700, k: "note", txt: "¿Seguí a Vantia?", sub: "nota del móvil" },
    { x: 620, y: 430, r: -2, at: 12100, k: "note", txt: "Pico: final ¿el 9?", sub: "post-it" },
    { x: 900, y: 470, r: 4, at: 12500, k: "mail", txt: "Re: Product Designer, Growth", sub: "Vantia · sin leer" },
  ];
  const q = t >= 15000;
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ ...panel, left: 70, top: 110, width: 430, padding: 26, ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>CASO DE EJEMPLO · INVENTADO</small>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 14 }}>
          <Avatar p={DANI} size={64} />
          <div>
            <b style={{ fontSize: 26, display: "block" }}>Dani Ortega</b>
            <span style={{ color: MUTED, fontSize: 15 }}>Senior Product Designer · Valencia</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
          <Tag tone="info">7 años de experiencia</Tag>
          <Tag tone="info">Remoto · empresas europeas</Tag>
        </div>
        <div style={{ display: "flex", gap: 14, marginTop: 22, ...rise(inn(t, 5500, 500), 12) }}>
          <div style={{ flex: 1, padding: "14px 16px", borderRadius: 14, background: "#f6f5fb" }}>
            <b style={{ fontSize: 44, display: "block", lineHeight: 1 }}>{count(t, 5800, 8500, 0, 24)}</b>
            <small style={{ color: MUTED, fontSize: 14 }}>candidaturas enviadas</small>
          </div>
          <div style={{ flex: 1, padding: "14px 16px", borderRadius: 14, background: "#f6f5fb" }}>
            <b style={{ fontSize: 44, display: "block", lineHeight: 1 }}>{count(t, 6200, 8000, 0, 4)}</b>
            <small style={{ color: MUTED, fontSize: 14 }}>semanas buscando</small>
          </div>
        </div>
      </div>
      {chaos.map((c, i) => {
        const p = inn(t, c.at, 500);
        if (p <= 0) return null;
        const jitter = q ? 0 : Math.sin((t + i * 400) / 300) * 2;
        return (
          <div
            key={c.txt}
            style={{
              position: "absolute",
              left: c.x,
              top: c.y,
              width: 280,
              padding: "12px 14px",
              borderRadius: c.k === "note" ? 4 : 12,
              background: c.k === "note" ? "#fff3a8" : "#fff",
              color: INK,
              boxShadow: "0 18px 40px rgba(0,0,0,.35)",
              transform: `rotate(${c.r + jitter}deg) scale(${0.8 + 0.2 * p})`,
              opacity: q ? 0.12 : p,
              display: "flex",
              gap: 10,
              alignItems: "center",
            }}
          >
            <Glyph k={c.k === "mail" ? "gmail" : c.k === "tab" ? "tabs" : "note"} size={30} />
            <span style={{ minWidth: 0 }}>
              <b style={{ display: "block", fontSize: 14 }}>{c.txt}</b>
              <small style={{ color: MUTED }}>{c.sub}</small>
            </span>
          </div>
        );
      })}
      {q && (
        <div style={{ position: "absolute", left: 590, top: 210, width: 620, padding: "28px 20px", borderRadius: 24, background: "rgba(22,19,38,.82)", boxShadow: "0 30px 80px rgba(0,0,0,.4)", textAlign: "center", ...pop(inn(t, 15000, 600)) }}>
          <b style={{ display: "block", fontSize: 46, color: "#fff", letterSpacing: "-0.02em" }}>¿Dónde está fallando?</b>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: 24 }}>
            {["¿El CV?", "¿Las entrevistas?", "¿El canal?"].map((x, i) => (
              <span key={x} style={{ padding: "10px 18px", borderRadius: 999, background: "rgba(255,255,255,.12)", color: "#ffd9cf", fontWeight: 700, fontSize: 18, ...pop(inn(t, 16200 + i * 400, 400)) }}>
                {x}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── 03 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 260, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  const cols = [
    { k: "Guardada", c: ["Lumora", "Kairo Legal", "Lince Data"] },
    { k: "Enviada", c: ["Halden", "Vantia", "Marea Studio"] },
    { k: "Screening", c: ["Faro Security"] },
    { k: "Prueba", c: ["Tundra Games"] },
    { k: "Final", c: ["Pico Fintech"] },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t < 5500)}>
        <div style={{ padding: "10px 16px", display: "flex", alignItems: "center", gap: 8, borderBottom: `1px solid ${NT_LINE}` }}>
          <Glyph k="notion" size={22} />
          <b>Candidaturas · Pipeline</b>
          <span style={{ marginLeft: "auto", fontSize: 12, color: NT_MUTED }}>16 activas</span>
        </div>
        <div style={{ display: "flex", gap: 8, padding: 10 }}>
          {cols.map((c, i) => (
            <div key={c.k} style={{ flex: 1, minWidth: 0, ...rise(inn(t, 400 + i * 200, 400), 10) }}>
              <Sel v={c.k} />
              <div style={{ display: "grid", gap: 6, marginTop: 8 }}>
                {c.c.map((e) => (
                  <div key={e} style={{ padding: "7px 8px", borderRadius: 6, border: `1px solid ${NT_LINE}`, fontSize: 11.5, fontWeight: 600, boxShadow: "0 1px 2px rgba(0,0,0,.05)" }}>
                    {e}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={box(660, 40, 5300, t >= 5500 && t < 11000)}>
        <div style={{ padding: "10px 16px", display: "flex", alignItems: "center", gap: 8, borderBottom: `1px solid ${GS_LINE}` }}>
          <Glyph k="sheets" size={22} />
          <b>Embudo · por etapa y por canal</b>
        </div>
        <div style={{ display: "flex", gap: 18, padding: "12px 16px" }}>
          <div style={{ flex: 1, display: "grid", gap: 6 }}>
            {FUNNEL.map((f, i) => (
              <div key={f.k} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11.5 }}>
                <span style={{ width: 72, color: MUTED }}>{f.k}</span>
                <i style={{ display: "block", height: 18, borderRadius: 4, background: i === 1 ? BAD : "#5b9bd5", width: Math.max(3, (f.n / 24) * 150 * inn(t, 5800 + i * 150, 500)) }} />
                <b>{f.n}</b>
              </div>
            ))}
          </div>
          <div style={{ width: 190, display: "grid", gap: 8, alignContent: "start" }}>
            {BY_CHANNEL.slice(0, 3).map((c, i) => (
              <div key={c.k} style={{ fontSize: 12, ...rise(inn(t, 7600 + i * 300, 400), 8) }}>
                <span style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>{c.k}</span>
                  <b style={{ color: c.k === "Referencia" ? OK : c.k === "Easy Apply" ? BAD : INK }}>{Math.round((c.scr / c.sent) * 100)} %</b>
                </span>
                <i style={{ display: "block", height: 8, borderRadius: 4, marginTop: 3, background: c.k === "Referencia" ? OK : "#c9c6dc", width: `${(c.scr / c.sent) * 100}%` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={box(60, 330, 10800, t >= 11000 && t < 16500)}>
        <div style={{ padding: "10px 16px", display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid #eee" }}>
          <Glyph k="gmail" size={22} />
          <b>Candidaturas: 5 acciones hoy (2 vencidas)</b>
          <small style={{ marginLeft: "auto", color: MUTED }}>8:02</small>
        </div>
        <div style={{ padding: "10px 16px", display: "grid", gap: 7, fontSize: 12.5 }}>
          {["Vantia", "Kairo Legal", "Halden", "Marea Studio", "Ícaro Energy"].map((e, i) => {
            const r = row(e);
            return (
              <div key={e} style={{ display: "flex", gap: 8, alignItems: "center", ...rise(inn(t, 11300 + i * 250, 400), 8) }}>
                <Sel v={r.al} />
                <b>{e}</b>
                <span style={{ color: MUTED }}>— {r.act}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div style={box(660, 330, 16300, t >= 16500)}>
        <div style={{ padding: "10px 16px", display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid #eee" }}>
          <Glyph k="calendar" size={22} />
          <b>Viernes · Revisión semanal</b>
          <small style={{ marginLeft: "auto", color: MUTED }}>13:00 – 13:30</small>
        </div>
        <div style={{ padding: "10px 16px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontSize: 12.5 }}>
          {["Inbox a cero", "Seguimientos", "Embudo y canal", "Un solo cambio", "Pipeline lleno", "Agenda"].map((x, i) => (
            <span key={x} style={{ display: "flex", gap: 8, alignItems: "center", padding: "7px 10px", borderRadius: 8, background: "#f6f5fb", ...rise(inn(t, 16800 + i * 250, 400), 8) }}>
              <b style={{ color: "#5b4bf5" }}>{i + 1}</b> {x}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── 04 · Herramientas ─────────────────────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const JOBS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Pipeline y vistas",
    at: 4000,
    pickAt: 7000,
    opts: [
      { k: "notion", name: "Notion", plan: "Gratis · Plus desde 9,50 €" },
      { k: "airtable", name: "Airtable", plan: "Gratis · Team 20 $/mes" },
      { k: "trello", name: "Trello", plan: "Gratis · Standard 5 $/mes" },
    ],
    reason: "Fórmulas de fecha, tablero y vista «hoy», gratis.",
  },
  {
    job: "Medir y avisar",
    at: 10500,
    pickAt: 13500,
    opts: [
      { k: "sheets", name: "Google Sheets", plan: "Gratis · Apps Script incluido" },
      { k: "excel", name: "Excel para la web", plan: "Gratis con cuenta Microsoft" },
      { k: "calc", name: "LibreOffice Calc", plan: "Gratis · sin conexión" },
    ],
    reason: "La hoja te escribe cada mañana lo que vence.",
  },
  {
    job: "Guardar ofertas en 1 clic",
    at: 17000,
    pickAt: 19500,
    opts: [
      { k: "teal", name: "Teal", plan: "Tracker y extensión gratis" },
      { k: "huntr", name: "Huntr", plan: "Gratis 100 ofertas · Pro 40 $" },
      { k: "notion", name: "Notion Web Clipper", plan: "Gratis" },
    ],
    reason: "Guarda la descripción entera antes de que la borren.",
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
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number; opt?: boolean }[] = [
    { k: "notion", name: "Notion", url: "notion.com/signup", plan: "Gratis", at: 1200 },
    { k: "drive", name: "Google Drive (para abrir la hoja)", url: "drive.google.com", plan: "Gratis", at: 8500 },
    { k: "gmail", name: "Gmail (para el filtro)", url: "mail.google.com", plan: "Gratis", at: 10500 },
    { k: "teal", name: "Teal · extensión de Chrome", url: "chromewebstore.google.com › Teal", plan: "Opcional · gratis", at: 12500, opt: true },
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
                  <code style={{ fontSize: 13, color: "#2383e2" }}>{r.url}</code>
                </span>
                <Tag tone={r.opt ? "mute" : "ok"}>{r.plan}</Tag>
              </div>
            );
          })}
        </div>
        <p style={{ margin: "16px 0 0", fontSize: 14, color: MUTED }}>Todos los enlaces exactos están en la ficha del challenge, en «Herramientas».</p>
      </div>
      <div style={{ ...panel, left: 910, top: 120, width: 310, padding: 20, ...pop(inn(t, 4000, 500)) }}>
        <Tag tone="warn">Descuento real</Tag>
        <b style={{ display: "block", fontSize: 17, marginTop: 10 }}>Notion para estudiantes</b>
        <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>Plan de educación gratis con el correo de tu universidad como correo principal.</p>
        <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 10, background: "#f6f5fb", fontSize: 12.5, lineHeight: 1.5 }}>
          Settings › Upgrade plan › <b>Get free education plan</b>
        </div>
        <code style={{ display: "block", marginTop: 10, fontSize: 12, color: "#2383e2" }}>notion.com/product/notion-for-education</code>
      </div>
      <Cursor
        t={t}
        path={[
          [600, [700, 640]],
          [1100, [560, 235]],
          [3600, [1060, 330]],
          [8200, [560, 320]],
          [10300, [560, 405]],
          [12300, [560, 490]],
          [14500, [700, 600]],
        ]}
        clicks={[1200, 8500, 10500, 12500]}
      />
    </div>
  );
}

// ── 06 · Descargables ─────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: GS_GREEN, file: "crm-candidaturas.xlsx", use: "Pipeline, fechas laborables, embudo, canal y gráficos.", at: 3500 },
  { ext: "CSV", color: "#37352f", file: "notion-candidaturas.csv", use: "30 candidaturas listas para importar en Notion.", at: 6000 },
  { ext: "MD", color: "#3d3950", file: "guia-notion-crm.md", use: "Tipos, 6 fórmulas, 4 vistas y plantilla.", at: 7500 },
  { ext: "GS", color: "#f9ab00", file: "recordatorios-seguimiento.gs", use: "Apps Script: un correo cada mañana.", at: 9000 },
  { ext: "DOCX", color: "#2b579a", file: "playbook-pipeline-candidaturas.docx", use: "Etapas, cadencia y 6 plantillas de seguimiento.", at: 11500 },
  { ext: "MD", color: "#7c4dff", file: "prompts-revision-semanal.md", use: "7 prompts: revisión, seguimientos, post mortem.", at: 14500 },
  { ext: "ICS", color: "#1a73e8", file: "ritual-candidaturas.ics", use: "10 min diarios y el viernes de 30 min.", at: 16500 },
];

function Descargables({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        El kit: <em>7 archivos</em> que vas a usar hoy
      </h2>
      {KIT.map((f, i) => {
        const on = t >= f.at && t < f.at + 2400;
        const r = Math.floor(i / 4);
        const c = i % 4;
        const x0 = r === 0 ? 40 : 190;
        return (
          <div key={f.file} style={{ ...panel, left: x0 + c * 300, top: 160 + r * 210, width: 285, height: 185, padding: 18, display: "flex", flexDirection: "column", gap: 10, ...pop(inn(t, 500 + i * 200, 500)), ...ring(on) }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <FileIcon ext={f.ext} color={f.color} size={40} />
              <b style={{ fontSize: 14, wordBreak: "break-all", lineHeight: 1.3 }}>{f.file}</b>
            </div>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.4, color: "#3d3950" }}>{f.use}</p>
            <span style={{ marginTop: "auto", color: "#5b4bf5", fontWeight: 700, fontSize: 13 }}>↓ Descargar</span>
          </div>
        );
      })}
    </div>
  );
}

// ── 07 · Las etapas y su criterio de salida ───────────────
function Etapas({ t }: SceneProps) {
  const active = t < 5000 ? -1 : Math.min(7, Math.floor((t - 5000) / 1300));
  const focusEnviada = t >= 10500 && t < 16000;
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        8 etapas · cada una con su <em>criterio de salida</em>
      </h2>
      <div style={{ position: "absolute", left: 40, top: 150, width: 1200, display: "flex", gap: 10 }}>
        {STAGES.map((s, i) => {
          const on = focusEnviada ? i === 2 : active === i;
          const shown = t >= 5000 + i * 1300 || t >= 16000;
          return (
            <div key={s.k} style={{ flex: 1, minWidth: 0, ...rise(inn(t, 300 + i * 220, 450), 16) }}>
              <div style={{ position: "relative", padding: "14px 10px", borderRadius: 12, background: on ? "#5b4bf5" : "#fff", color: on ? "#fff" : INK, boxShadow: "0 10px 30px rgba(41,29,112,.12)", textAlign: "center", fontWeight: 800, fontSize: 15 }}>
                <small style={{ display: "block", fontSize: 11, opacity: 0.7, fontWeight: 700 }}>{i + 1}</small>
                {s.k}
                {i < 7 && <span style={{ position: "absolute", right: -11, top: "50%", transform: "translateY(-50%)", color: "#a6a1c4", fontSize: 14, zIndex: 1 }}>›</span>}
              </div>
              <div style={{ marginTop: 10, minHeight: 110, padding: "10px 10px", borderRadius: 10, background: shown ? "#fff" : "transparent", border: `1px dashed ${shown ? (on ? "#5b4bf5" : "#d6d3e6") : "transparent"}`, fontSize: 12.5, lineHeight: 1.4, color: "#3d3950", opacity: shown ? inn(t, 5000 + i * 1300, 400) || 1 : 0 }}>
                <small style={{ display: "block", color: "#5b4bf5", fontWeight: 800, fontSize: 10.5, letterSpacing: ".06em", marginBottom: 4 }}>SALE CUANDO</small>
                {s.exit}
              </div>
            </div>
          );
        })}
      </div>
      {focusEnviada && (
        <div style={{ ...panel, left: 240, top: 420, width: 560, padding: 18, display: "flex", gap: 14, ...pop(inn(t, 10700, 500)) }}>
          <div style={{ flex: 1, padding: 12, borderRadius: 12, background: "#fdecea" }}>
            <Tag tone="bad">✕ No cuenta</Tag>
            <p style={{ margin: "8px 0 0", fontSize: 13, lineHeight: 1.4 }}>«Thank you for applying. We received your application.» · no-reply</p>
          </div>
          <div style={{ flex: 1, padding: 12, borderRadius: 12, background: "#e7f6f3" }}>
            <Tag tone="ok">✓ Pasa a Screening</Tag>
            <p style={{ margin: "8px 0 0", fontSize: 13, lineHeight: 1.4 }}>«Hola, Dani: soy Laura, del equipo de Talent. ¿Hablamos el martes?»</p>
          </div>
        </div>
      )}
      {t >= 16000 && (
        <div style={{ position: "absolute", left: 40, top: 430, width: 1200, display: "flex", gap: 14, alignItems: "stretch" }}>
          <div style={{ display: "grid", placeItems: "center", padding: "0 18px", color: MUTED, fontWeight: 800, fontSize: 14, ...rise(inn(t, 16000, 400)) }}>CIERRES</div>
          {[
            ["Descartada", "Te dicen que no, en cualquier etapa.", "bad"],
            ["Sin respuesta", "2 seguimientos y 5 días más sin nada.", "mute"],
            ["Retirada", "Te retiras tú. Anota por qué.", "warn"],
            ["Aceptada", "Firmaste.", "ok"],
          ].map(([k, v, tone], i) => (
            <div key={k} style={{ ...panel, position: "relative", flex: 1, padding: "14px 16px", ...pop(inn(t, 16300 + i * 350, 450)) }}>
              <Tag tone={tone as "ok"}>{k}</Tag>
              <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.4, color: "#3d3950" }}>{v}</p>
            </div>
          ))}
        </div>
      )}
      <Rule t={t} at={5200} until={10300} style={{ bottom: 70 }}>
        Si no cumple el criterio, no ha avanzado. Aunque te lo parezca.
      </Rule>
      <Turn t={t} at={21500} min={4} />
    </div>
  );
}

// ── 08 · Importar el CSV en Notion ────────────────────────
function NotionImport({ t }: SceneProps) {
  const phase = t < 5000 ? 0 : t < 10000 ? 1 : t < 21000 ? 2 : 3;
  const map: [string, string, string, number][] = [
    ["Candidatura", "Halden · Senior Product Designer", "Título", 0],
    ["Canal", "Web / ATS", "Select", 15200],
    ["Etapa", "Enviada", "Select", 15900],
    ["Estado", "Activa", "Select", 16600],
    ["Enviada", "2026-11-27", "Fecha", 17300],
    ["Último contacto", "2026-11-27", "Fecha", 18000],
    ["Seguimientos hechos", "0", "Número", 18700],
    ["Enlace", "empleo.ejemplo/halden/…", "URL", 19400],
  ];
  const settings =
    phase <= 1 ? (
      <div style={{ position: "absolute", inset: 0, background: "rgba(15,15,15,.35)", display: "grid", placeItems: "center", opacity: inn(t, 900, 300) }}>
        <div style={{ width: 720, height: 440, borderRadius: 12, background: "#fff", boxShadow: "0 20px 60px rgba(0,0,0,.3)", display: "flex", overflow: "hidden", ...pop(inn(t, 900, 400)) }}>
          <div style={{ width: 200, background: NT_SIDE, padding: 14, display: "grid", alignContent: "start", gap: 4, fontSize: 13, color: "#5f5e5b" }}>
            <small style={{ color: "#91918e" }}>Cuenta</small>
            <span>Mi cuenta</span>
            <span>Preferencias</span>
            <small style={{ color: "#91918e", marginTop: 10 }}>Espacio</small>
            <span>General</span>
            <span style={{ padding: "4px 8px", margin: "0 -8px", borderRadius: 6, background: t > 2200 ? "#e9e9e7" : undefined, color: t > 2200 ? NT : undefined, fontWeight: t > 2200 ? 600 : 400 }}>Import</span>
            <span>Upgrade plan</span>
          </div>
          <div style={{ flex: 1, padding: 22 }}>
            <b style={{ fontSize: 18 }}>Import</b>
            {phase === 0 ? (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 16 }}>
                {["Evernote", "Trello", "Asana", "Confluence", "CSV", "Excel", "Word", "HTML", "Google Docs"].map((x) => {
                  const on = x === "CSV" && t > 3400;
                  return (
                    <span key={x} style={{ padding: "12px 10px", borderRadius: 8, border: `1px solid ${on ? "#2383e2" : NT_LINE}`, background: on ? "#e7f3f8" : "#fff", fontSize: 13, fontWeight: on ? 700 : 500, ...rise(inn(t, 2300, 300), 6) }}>
                      {x === "CSV" ? "▦ " : "▢ "}
                      {x}
                    </span>
                  );
                })}
              </div>
            ) : (
              <div style={{ marginTop: 16 }}>
                <div style={{ height: 150, borderRadius: 10, border: "2px dashed #c9c9c6", display: "grid", placeItems: "center", color: NT_MUTED, fontSize: 13 }}>
                  {t < 6200 ? (
                    "Arrastra aquí tu archivo .csv"
                  ) : (
                    <span style={{ display: "flex", alignItems: "center", gap: 10, color: NT, ...pop(inn(t, 6200, 400)) }}>
                      <FileIcon ext="CSV" color="#37352f" size={30} />
                      <span>
                        <b>notion-candidaturas.csv</b>
                        <br />
                        <small style={{ color: NT_MUTED }}>6 KB · 30 filas · 15 columnas</small>
                      </span>
                    </span>
                  )}
                </div>
                <div style={{ display: "grid", gap: 8, marginTop: 16, fontSize: 13 }}>
                  {["Crear una base de datos nueva", "Importar en una existente"].map((x, i) => (
                    <span key={x} style={{ display: "flex", alignItems: "center", gap: 8, opacity: t > 7600 ? 1 : 0.4 }}>
                      <span style={{ width: 14, height: 14, borderRadius: "50%", border: "2px solid #2383e2", background: i === 0 && t > 8200 ? "#2383e2" : "#fff" }} />
                      {x}
                    </span>
                  ))}
                </div>
                <div style={{ marginTop: 14, height: 6, borderRadius: 3, background: NT_LINE, overflow: "hidden" }}>
                  <i style={{ display: "block", height: "100%", width: `${prog(t, 8600, 9800) * 100}%`, background: "#2383e2" }} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    ) : undefined;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="notion.so · Candidaturas" style={rise(inn(t, 0, 500), 20)}>
        <NotionShell side={phase <= 1 ? "settings" : "db"} settings={settings} crumb={phase === 2 ? "Importar CSV › Asignar columnas" : undefined}>
          {phase === 2 && (
            <div style={{ padding: "8px 48px" }}>
              <b style={{ fontSize: 22 }}>Asigna cada columna a una propiedad</b>
              <div style={{ marginTop: 14, borderRadius: 10, border: `1px solid ${NT_LINE}`, overflow: "hidden" }}>
                <div style={{ display: "grid", gridTemplateColumns: "220px 1fr 200px", padding: "8px 14px", background: NT_SIDE, fontSize: 12, color: NT_MUTED, fontWeight: 600 }}>
                  <span>Columna del CSV</span>
                  <span>Ejemplo</span>
                  <span>Tipo de propiedad</span>
                </div>
                {map.map(([c, ex, ty, at], i) => {
                  const set = at === 0 || t >= at;
                  return (
                    <div key={c} style={{ display: "grid", gridTemplateColumns: "220px 1fr 200px", alignItems: "center", padding: "8px 14px", borderTop: `1px solid ${NT_LINE}`, fontSize: 13, background: t >= at - 300 && t < at + 600 && at ? "#f2f9fd" : "#fff", ...rise(inn(t, 10200 + i * 160, 300), 6) }}>
                      <b>{c}</b>
                      <span style={{ color: NT_MUTED, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{ex}</span>
                      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "space-between", padding: "4px 10px", borderRadius: 6, border: `1px solid ${set ? "#2383e2" : NT_LINE}`, color: set ? "#1f5f86" : NT_MUTED, fontWeight: 600, background: set ? "#f2f9fd" : "#fff" }}>
                        {set ? ty : "Texto"} <span>▾</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {phase === 3 && (
            <>
              <NotionTitle tabs={["Tabla"]} active="Tabla" />
              <div style={{ padding: "6px 48px" }}>
                <Grid
                  t={t}
                  at={21100}
                  every={70}
                  rowH={32}
                  font={12.5}
                  head="#fff"
                  cols={[
                    { h: "Aa Candidatura", w: 300 },
                    { h: "Canal", w: 110 },
                    { h: "Enviada", w: 100 },
                    { h: "Etapa", w: 110 },
                    { h: "Estado", w: 120 },
                    { h: "# Seg.", w: 70, align: "right" },
                  ]}
                  rows={ROWS.slice(8, 22).map((r) => [<b key="n" style={{ fontWeight: 600 }}>{r.e} · {r.p}</b>, <Sel key="c" v={r.ch} />, r.sent ? `${r.sent}/2026` : "", <Sel key="s" v={r.st} />, <Sel key="e" v={r.es} />, r.seg])}
                />
              </div>
            </>
          )}
        </NotionShell>
      </AppWindow>
      <Toast t={t} at={21600} until={26000} x={860} y={560} tone="ok">
        ✓ 30 filas importadas
      </Toast>
      <Cursor
        t={t}
        path={[
          [200, [700, 620]],
          [800, [128, 175]],
          [1900, [445, 262]],
          [3200, [855, 262]],
          [5400, [760, 300]],
          [6100, [860, 300]],
          [7900, [640, 405]],
          [10000, [1000, 230]],
          [15000, [1070, 250]],
          [15900, [1070, 287]],
          [16600, [1070, 324]],
          [17300, [1070, 361]],
          [18000, [1070, 398]],
          [18700, [1070, 435]],
          [19400, [1070, 472]],
          [21000, [1000, 560]],
        ]}
        clicks={[800, 2200, 3400, 6200, 8200, 15200, 15900, 16600, 17300, 18000, 18700, 19400]}
      />
    </div>
  );
}

// ── 09 · Etapa frente a Estado ────────────────────────────
function EtapaEstado({ t }: SceneProps) {
  const bad = t >= 9500;
  const good = t >= 15000;
  const funnelBars = (n3: number, tone: string) => (
    <div style={{ display: "grid", gap: 6, marginTop: 12 }}>
      {[
        ["Enviada", 24],
        ["Screening", 6],
        ["Entrevistas", n3],
      ].map(([k, v]) => (
        <div key={k as string} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
          <span style={{ width: 90, color: MUTED }}>{k}</span>
          <i style={{ display: "block", height: 20, borderRadius: 4, width: ((v as number) / 24) * 260 + 6, background: k === "Entrevistas" ? tone : "#c9c6dc" }} />
          <b style={{ color: k === "Entrevistas" ? tone : INK }}>{v}</b>
        </div>
      ))}
    </div>
  );
  const card = (stage: string, state: string, lock?: boolean) => (
    <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", rowGap: 10, fontSize: 14, marginTop: 14, padding: 14, borderRadius: 10, border: `1px solid ${NT_LINE}`, background: "#fff" }}>
      <span style={{ color: NT_MUTED }}>Empresa</span>
      <b>Selva Foods · Lead Product Designer</b>
      <span style={{ color: NT_MUTED }}>Etapa</span>
      <span>
        <Sel v={stage} /> {lock && <small style={{ color: OK, fontWeight: 700 }}>· no baja nunca</small>}
      </span>
      <span style={{ color: NT_MUTED }}>Estado</span>
      <span>
        <Sel v={state} />
      </span>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        Separa <em>Etapa</em> y <em>Estado</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 150, width: 560, height: 420, padding: 22, ...rise(inn(t, 4500, 500), 20), ...ring(t >= 4500 && t < 15000) }}>
        <Tag tone="bad">✕ Una sola columna</Tag>
        {card(bad ? "Descartada" : "Entrevistas", "—")}
        <div style={{ marginTop: 14, fontSize: 14, color: "#3d3950" }}>Tu embudo:</div>
        {funnelBars(bad ? 2 : 3, bad ? BAD : "#5b9bd5")}
        {bad && <p style={{ margin: "12px 0 0", color: BAD, fontWeight: 700, fontSize: 14, ...rise(inn(t, 10000, 400), 6) }}>La entrevista de Selva Foods desaparece del embudo.</p>}
      </div>
      <div style={{ ...panel, left: 660, top: 150, width: 560, height: 420, padding: 22, ...rise(inn(t, 14800, 500), 20), opacity: t < 14800 ? 0.15 : 1, ...ring(good) }}>
        <Tag tone="ok">✓ Dos columnas</Tag>
        {card("Entrevistas", t >= 17000 ? "Descartada" : "Activa", true)}
        <div style={{ marginTop: 14, fontSize: 14, color: "#3d3950" }}>Tu embudo:</div>
        {funnelBars(3, OK)}
        {t >= 17500 && <p style={{ margin: "12px 0 0", color: OK, fontWeight: 700, fontSize: 14, ...rise(inn(t, 17500, 400), 6) }}>Llegó a entrevistas: cuenta, aunque luego fuera un no.</p>}
      </div>
      <Rule t={t} at={19500} until={24000} style={{ bottom: 40, left: 470 }}>
        Etapa = la más alta que alcanzaste. Estado = cómo terminó.
      </Rule>
    </div>
  );
}

// ── 10 · Fórmulas de seguimiento en Notion ────────────────
function NotionFormulas({ t }: SceneProps) {
  const halden = t >= 17000;
  const s2 = t >= 21500;
  const code = s2 ? NOTION_S2 : NOTION_S1;
  const shown = s2 ? typed(code, t, 21600, 70) : typed(code, t, 1200, 40);
  const hlCond = t >= 11000 && t < 17000;
  // Del viernes 27/11 al viernes 4/12: 5 laborables, 7 naturales.
  const days: [number, string, "start" | "work" | "weekend" | "hit"][] = [
    [27, "vie", "start"],
    [28, "sáb", "weekend"],
    [29, "dom", "weekend"],
    [30, "lun", "work"],
    [1, "mar", "work"],
    [2, "mié", "work"],
    [3, "jue", "work"],
    [4, "vie", "hit"],
  ];
  let n = 0;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={760} h={600} url="notion.so · Candidaturas" style={rise(inn(t, 0, 500), 20)}>
        <NotionShell>
          <NotionTitle tabs={["Tabla", "Pipeline"]} active="Tabla" />
          <div style={{ position: "absolute", left: 30, right: 30, top: 130, borderRadius: 10, background: "#fff", boxShadow: "0 12px 40px rgba(0,0,0,.18)", border: `1px solid ${NT_LINE}`, padding: 16, ...pop(inn(t, 500, 400)) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
              <span style={{ color: NT_MUTED }}>Σ Fórmula</span>
              <b>{s2 ? "Seguimiento 2" : "Seguimiento 1"}</b>
              <span style={{ marginLeft: "auto", color: NT_MUTED, fontSize: 12 }}>Editar fórmula</span>
            </div>
            <pre style={{ margin: "10px 0 0", padding: 12, borderRadius: 8, background: "#f7f6f3", fontSize: 13, lineHeight: 1.6, whiteSpace: "pre-wrap", wordBreak: "break-all", fontFamily: "ui-monospace, Menlo, monospace", minHeight: 96, color: NT }}>
              {hlCond ? (
                <>
                  {'dateAdd(prop("Enviada"), '}
                  <mark style={{ background: "#ffe8a3", padding: "0 2px" }}>{'if(day(prop("Enviada")) == 6, 6, if(day(prop("Enviada")) == 7, 5, 7))'}</mark>
                  {', "days")'}
                </>
              ) : (
                shown
              )}
            </pre>
            <div style={{ display: "flex", gap: 10, marginTop: 10, fontSize: 12.5, color: NT_MUTED, opacity: t > 3800 ? 1 : 0 }}>
              <span>day() → 1 = lunes … 7 = domingo</span>
              <span style={{ marginLeft: "auto", color: OK, fontWeight: 700 }}>✓ Fórmula válida</span>
            </div>
          </div>
          <div style={{ position: "absolute", left: 30, right: 30, top: 380 }}>
            <Grid
              t={t}
              at={halden ? 17000 : 99999}
              rowH={34}
              head="#fff"
              cols={[
                { h: "Candidatura", w: 140 },
                { h: "Enviada", w: 108 },
                { h: "Σ Seguim. 1", w: 112 },
                { h: "Σ Seguim. 2", w: 112 },
              ]}
              rows={[
                [<b key="h">Halden</b>, "vie 27/11", <b key="s" style={{ color: OK }}>vie 04/12</b>, s2 ? <b key="s2">vie 11/12</b> : ""],
                ["Vantia", "jue 26/11", "jue 03/12", s2 ? "jue 10/12" : ""],
              ]}
            />
          </div>
        </NotionShell>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 60, width: 380, padding: 20, ...rise(inn(t, 5000, 500), 16), ...ring(t >= 5000 && t < 11000) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>EL TRUCO</small>
        <b style={{ display: "block", fontSize: 26, marginTop: 6, lineHeight: 1.2 }}>+5 laborables = +7 naturales</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, color: "#3d3950", lineHeight: 1.45 }}>Si envías de lunes a viernes. Y +10 laborables = +14. Notion no tiene DIA.LAB: no le hace falta.</p>
      </div>
      <div style={{ ...panel, left: 850, top: 270, width: 380, padding: 18, ...rise(inn(t, 11000, 500), 16), ...ring(hlCond) }}>
        <b style={{ fontSize: 15 }}>Qué suma la fórmula</b>
        <div style={{ display: "grid", gap: 6, marginTop: 10, fontSize: 14 }}>
          {[
            ["Sábado (day = 6)", "+6"],
            ["Domingo (day = 7)", "+5"],
            ["Lunes a viernes", "+7"],
          ].map(([k, v], i) => (
            <span key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", borderRadius: 8, background: "#f6f5fb", ...rise(inn(t, 11400 + i * 600, 300), 6) }}>
              {k} <b>{v}</b>
            </span>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 850, top: 480, width: 400, display: "flex", gap: 4, flexWrap: "wrap", opacity: inn(t, 17000, 400) }}>
        {days.map(([d, wd, tone], i) => {
          if (tone === "work" || tone === "hit") n += 1;
          const on = t >= 17300 + i * 350;
          return <DayBox key={d} d={d} wd={wd} tone={on ? tone : "ghost"} label={tone === "start" ? "envío" : tone === "weekend" ? "" : on ? `${n}` : ""} style={{ width: 44, height: 60 }} />;
        })}
      </div>
      <Spot t={t} at={17400} until={21000} x={598} y={492} w={112} h={34} r={6} />
    </div>
  );
}

// ── 11 · Tablero por etapa ────────────────────────────────
function NotionTablero({ t }: SceneProps) {
  const drag = prog(t, 10200, 12000);
  const moved = t >= 12000;
  const peek = t >= 15500;
  const board: { k: string; c: string[] }[] = [
    { k: "Guardada", c: ["Lumora", "Kairo Legal", "Lince Data"] },
    { k: "Preparada", c: ["Ícaro Energy", "Oasis Health"] },
    { k: "Enviada", c: ["Halden", "Vantia", "Marea Studio", "Cobre Analytics", "Alba Insurtech"] },
    { k: "Screening", c: drag > 0 ? [] : ["Faro Security"] },
    { k: "Entrevistas", c: moved ? ["Faro Security"] : [] },
    { k: "Prueba", c: ["Tundra Games"] },
    { k: "Final", c: ["Pico Fintech"] },
  ];
  const colW = 116;
  const x0 = 0;
  const fx = x0 + 3 * (colW + 8) + (colW + 8) * ease.inOut(drag);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="notion.so · Candidaturas · Pipeline" style={rise(inn(t, 0, 500), 20)}>
        <NotionShell>
          <NotionTitle tabs={["Tabla", "Pipeline", "Hoy toca seguir"]} active="Pipeline" />
          <div style={{ padding: "8px 48px 0", fontSize: 12.5, color: NT_MUTED, display: "flex", gap: 8, opacity: inn(t, 2500, 400) }}>
            <span style={{ padding: "2px 10px", borderRadius: 999, background: "#e7f3f8", color: "#1f5f86", fontWeight: 600 }}>Estado: Activa ✕</span>
            <span>Agrupar por: Etapa</span>
          </div>
          <div style={{ position: "relative", margin: "10px 20px 0", height: 400 }}>
            {board.map((col, i) => (
              <div key={col.k} style={{ position: "absolute", left: x0 + i * (colW + 8), top: 0, width: colW, ...rise(inn(t, 600 + i * 150, 400), 10) }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5 }}>
                  <Sel v={col.k} />
                  <span style={{ color: NT_MUTED }}>{col.c.length}</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 6, marginTop: 8, padding: 4, minHeight: 300, borderRadius: 8, background: i === 4 && drag > 0 && drag < 1 ? "#eef6fb" : "#fafaf9" }}>
                  {col.c.map((e) => {
                    const r = row(e);
                    return (
                      <div key={e} style={{ padding: "8px 8px", borderRadius: 6, background: "#fff", border: `1px solid ${NT_LINE}`, boxShadow: "0 1px 2px rgba(0,0,0,.06)", fontSize: 11.5, lineHeight: 1.35, overflow: "hidden", minWidth: 0 }}>
                        <b style={{ display: "block", fontSize: 12, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{e}</b>
                        <span style={{ color: NT_MUTED, display: "block", overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{r.p}</span>
                        <Sel v={r.ch} style={{ marginTop: 4, fontSize: 10.5 }} />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
            {drag > 0 && drag < 1 && (
              <div style={{ position: "absolute", left: fx + 4, top: 34 - Math.sin(drag * Math.PI) * 18, width: colW - 8, padding: "8px 8px", borderRadius: 6, background: "#fff", border: "1px solid #2383e2", boxShadow: "0 12px 30px rgba(0,0,0,.2)", fontSize: 11.5, transform: "rotate(3deg)" }}>
                <b style={{ display: "block", fontSize: 12 }}>Faro Security</b>
                <span style={{ color: NT_MUTED }}>Product Designer</span>
              </div>
            )}
          </div>
          {peek && (
            <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 470, background: "#fff", borderLeft: `1px solid ${NT_LINE}`, boxShadow: "-12px 0 40px rgba(0,0,0,.12)", padding: "18px 24px", transform: `translateX(${(1 - inn(t, 15500, 500)) * 470}px)` }}>
              <b style={{ fontSize: 22 }}>Lumora · Senior Product Designer · Payments</b>
              <div style={{ display: "grid", gridTemplateColumns: "110px 1fr", rowGap: 6, marginTop: 10, fontSize: 12.5 }}>
                <span style={{ color: NT_MUTED }}>Etapa</span>
                <span>
                  <Sel v="Guardada" />
                </span>
                <span style={{ color: NT_MUTED }}>Canal</span>
                <span>
                  <Sel v="Referencia" />
                </span>
              </div>
              <div style={{ marginTop: 14, fontSize: 13, lineHeight: 1.5 }}>
                <b style={{ fontSize: 15 }}>Oferta (copia literal)</b>
                <div style={{ marginTop: 6, padding: "10px 12px", borderRadius: 6, background: "#f7f6f3", color: "#5f5e5b", fontSize: 12 }}>
                  {["About the role: you will own the end-to-end design of our payments flows…", "What you'll do: lead discovery with PM and engineering, ship…", "What we look for: 6+ years in product design, fintech a plus…", "Remote in Europe (CET ±2). Hiring process: 4 steps."].map((l, i) => (
                    <div key={i} style={{ opacity: inn(t, 16600 + i * 500, 300) }}>
                      {l}
                    </div>
                  ))}
                </div>
                <b style={{ display: "block", marginTop: 10, fontSize: 15 }}>Por qué encajo</b>
                <b style={{ display: "block", marginTop: 6, fontSize: 15 }}>Persona de dentro</b>
                <b style={{ display: "block", marginTop: 6, fontSize: 15 }}>Registro</b>
              </div>
            </div>
          )}
        </NotionShell>
      </AppWindow>
      <Toast t={t} at={5600} until={9800} x={620} y={560}>
        Faro Security: «Entrevista con el hiring manager el 10/12»
      </Toast>
      <Cursor
        t={t}
        path={[
          [9200, [700, 620]],
          [10000, [565, 300]],
          [12000, [700, 300]],
          [14800, [760, 600]],
          [15400, [980, 600]],
        ]}
        clicks={[10100]}
      />
      <Turn t={t} at={20000} min={7} />
    </div>
  );
}

// ── 12 · Vista «Hoy toca seguir» ──────────────────────────
function NotionHoy({ t }: SceneProps) {
  const rows = [row("Vantia"), row("Halden"), row("Marea Studio"), row("Ferro Mobility"), row("Atlas Commerce")];
  const nxt = (r: Row) => (r.seg === 0 ? r.s1 : r.s2);
  const al = (r: Row) => (r.seg >= 2 ? "Cerrar" : r.al);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="notion.so · Candidaturas · Hoy toca seguir" style={rise(inn(t, 0, 500), 20)}>
        <NotionShell>
          <NotionTitle tabs={["Tabla", "Pipeline", "Hoy toca seguir"]} active="Hoy toca seguir" />
          <div style={{ padding: "10px 48px 0", display: "flex", gap: 8, fontSize: 12.5 }}>
            {["Estado: Activa", "Etapa: Enviada", "Próximo seguimiento: igual o anterior a Hoy"].map((x, i) => (
              <span key={x} style={{ padding: "3px 10px", borderRadius: 999, background: "#e7f3f8", color: "#1f5f86", fontWeight: 600, ...pop(inn(t, 4600 + i * 1500, 400)) }}>
                {x} ✕
              </span>
            ))}
          </div>
          <div style={{ padding: "12px 48px" }}>
            <Grid
              t={t}
              at={10500}
              every={350}
              rowH={42}
              font={13}
              head="#fff"
              hl={t >= 10500 && t < 12500 ? [0] : undefined}
              cols={[
                { h: "Aa Candidatura", w: 260 },
                { h: "Canal", w: 110 },
                { h: "Enviada", w: 90 },
                { h: "# Seg. hechos", w: 110, align: "right" },
                { h: "Σ Próximo seguimiento", w: 170 },
                { h: "Σ Alerta", w: 100 },
              ]}
              rows={rows.map((r) => [<b key="n" style={{ fontWeight: 600 }}>{r.e} · {r.p}</b>, <Sel key="c" v={r.ch} />, r.sent, r.seg, `${nxt(r)}/2026`, <Sel key="a" v={al(r)} />])}
            />
          </div>
        </NotionShell>
      </AppWindow>
      <div style={{ ...panel, left: 860, top: 480, width: 340, padding: 18, display: "flex", gap: 14, alignItems: "center", ...pop(inn(t, 15500, 500)) }}>
        <Glyph k="calendar" size={44} />
        <div>
          <b style={{ fontSize: 22, display: "block" }}>9:00 · 10 min</b>
          <span style={{ color: MUTED, fontSize: 14 }}>cada día laborable, con esta vista</span>
        </div>
      </div>
      <Rule t={t} at={12600} until={15400} style={{ bottom: 70 }}>
        Con 2 seguimientos hechos, la alerta dice «Cerrar»: pásala a Sin respuesta.
      </Rule>
    </div>
  );
}

// ── Tabla de la pestaña Candidaturas (vista reducida) ────
function CandGrid({ t, at = 0, rows, hl, focusCol }: { t: number; at?: number; rows: Row[]; hl?: number[]; focusCol?: number }) {
  const fill: CSSProperties = { alignSelf: "stretch", flex: 1, minWidth: 0, margin: "0 -10px", padding: "0 10px", display: "flex", alignItems: "center", overflow: "hidden", whiteSpace: "nowrap" };
  const inp = (v: ReactNode) => <span style={{ ...fill, background: INPUT_BG }}>{v}</span>;
  const calc = (v: ReactNode, i: number) => <span style={{ ...fill, background: focusCol === i ? "#e6f4ea" : CALC_BG, fontWeight: focusCol === i ? 700 : 400 }}>{v}</span>;
  return (
    <Grid
      t={t}
      at={at}
      every={90}
      rowH={30}
      font={12}
      numbers
      firstRow={ROWS.indexOf(rows[0]) + 5}
      hl={hl}
      cols={[
        { h: "B · Empresa", w: 124 },
        { h: "E · Canal", w: 92 },
        { h: "K · Enviada", w: 84 },
        { h: "L · Etapa (máx.)", w: 124 },
        { h: "M · Estado", w: 104 },
        { h: "O · Seg.", w: 64, align: "right" },
        { h: "Q · Seguim. 1", w: 106 },
        { h: "R · Seguim. 2", w: 106 },
        { h: "S · Próxima acción", w: 166 },
        { h: "U · Alerta", w: 88 },
      ]}
      rows={rows.map((r) => [inp(r.e), inp(r.ch), inp(r.sent ? `${r.sent}/26` : ""), inp(r.st), inp(r.es), inp(r.seg), calc(r.s1 ? `${r.s1}/26` : "", 6), calc(r.s2 ? `${r.s2}/26` : "", 7), calc(r.act, 8), calc(r.al ? <Sel v={r.al} /> : "", 9)])}
    />
  );
}

// ── 13 · Abrir la hoja en Google Sheets ───────────────────
function SheetsAbre({ t }: SceneProps) {
  const sheet = t >= 10500;
  const menu = t >= 1400 && t < 4200;
  const ctx = t >= 6000 && t < 10500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={sheet ? "docs.google.com/spreadsheets · crm-candidaturas" : "drive.google.com · Mi unidad"} style={rise(inn(t, 0, 500), 20)}>
        {!sheet ? (
          <div style={{ position: "absolute", inset: 0, background: "#f8fafd", color: "#1f1f1f", fontSize: 13 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 18px" }}>
              <Glyph k="drive" size={30} />
              <b style={{ fontSize: 18, fontWeight: 500, color: "#444" }}>Drive</b>
              <span style={{ marginLeft: 60, width: 520, height: 40, borderRadius: 999, background: "#e9eef6", display: "flex", alignItems: "center", padding: "0 16px", color: "#5f6368" }}>⌕ Buscar en Drive</span>
            </div>
            <div style={{ display: "flex" }}>
              <aside style={{ width: 220, padding: "6px 14px", display: "grid", gap: 6, alignContent: "start" }}>
                <span style={{ width: 110, padding: "14px 18px", borderRadius: 16, background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,.2)", fontWeight: 600 }}>＋ Nuevo</span>
                {["Mi unidad", "Compartido conmigo", "Recientes", "Papelera"].map((x, i) => (
                  <span key={x} style={{ padding: "6px 14px", borderRadius: 999, background: i === 0 ? "#c2e7ff" : undefined }}>
                    {x}
                  </span>
                ))}
              </aside>
              <div style={{ flex: 1, margin: "0 18px", borderRadius: 16, background: "#fff", padding: 18, minHeight: 470, position: "relative" }}>
                <b style={{ fontSize: 20, fontWeight: 500 }}>Mi unidad</b>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 160px 120px", marginTop: 14, fontSize: 12.5, color: "#5f6368", borderBottom: "1px solid #e0e0e0", paddingBottom: 6 }}>
                  <span>Nombre</span>
                  <span>Modificado</span>
                  <span>Tamaño</span>
                </div>
                {t >= 4400 && (
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 160px 120px", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #eee", background: ctx ? "#c2e7ff" : undefined, ...rise(inn(t, 4400, 400), 6) }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <FileIcon ext="XLSX" color={GS_GREEN} size={20} /> crm-candidaturas.xlsx
                    </span>
                    <span>4 dic 2026</span>
                    <span>54 KB</span>
                  </div>
                )}
                {["Portfolio 2026", "CV · Senior Product Designer.pdf"].map((x) => (
                  <div key={x} style={{ padding: "10px 0", borderBottom: "1px solid #eee", color: "#444" }}>
                    {x}
                  </div>
                ))}
                {ctx && (
                  <div style={{ position: "absolute", left: 300, top: 100, width: 460, display: "flex", gap: 4, ...pop(inn(t, 6000, 300)) }}>
                    <div style={{ width: 200, borderRadius: 8, background: "#fff", boxShadow: "0 6px 24px rgba(0,0,0,.2)", padding: "6px 0", fontSize: 13 }}>
                      {["Abrir con ›", "Descargar", "Cambiar nombre", "Compartir"].map((x, i) => (
                        <div key={x} style={{ padding: "7px 14px", background: i === 0 ? "#f1f3f4" : undefined }}>
                          {x}
                        </div>
                      ))}
                    </div>
                    {t >= 7200 && (
                      <div style={{ width: 250, borderRadius: 8, background: "#fff", boxShadow: "0 6px 24px rgba(0,0,0,.2)", padding: "6px 0", fontSize: 13, height: "fit-content" }}>
                        <div style={{ padding: "7px 14px", background: t >= 8200 ? "#e6f4ea" : undefined, display: "flex", gap: 8, alignItems: "center" }}>
                          <Glyph k="sheets" size={18} /> Hojas de cálculo de Google
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
            {menu && (
              <div style={{ position: "absolute", left: 30, top: 110, width: 230, borderRadius: 8, background: "#fff", boxShadow: "0 6px 24px rgba(0,0,0,.2)", padding: "6px 0", ...pop(inn(t, 1400, 300)) }}>
                {["Nueva carpeta", "Subir archivo", "Subir carpeta", "Documentos de Google", "Hojas de cálculo de Google"].map((x, i) => (
                  <div key={x} style={{ padding: "8px 14px", background: i === 1 && t >= 2600 ? "#f1f3f4" : undefined, fontWeight: i === 1 ? 600 : 400 }}>
                    {x}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <SheetShell tabs={TABS} active="Candidaturas" cell="S17" formula={<span style={{ color: MUTED }}>{'=SI(B17="";"";SI(M17<>"Activa";"—";SI(P17<=2;"Enviar la candidatura";…'}</span>}>
            <div style={{ padding: "8px 10px 0", fontSize: 12, color: MUTED }}>Candidaturas · pipeline de Dani Ortega (EJEMPLO inventado)</div>
            <div style={{ padding: "6px 10px" }}>
              <CandGrid t={t} at={10800} rows={ROWS.slice(8, 22)} hl={t >= 16000 ? [4] : undefined} />
            </div>
          </SheetShell>
        )}
      </AppWindow>
      {sheet && (
        <div style={{ position: "absolute", left: 880, top: 520, display: "flex", gap: 8, ...rise(inn(t, 10800, 400), 8) }}>
          <span style={{ padding: "6px 12px", borderRadius: 8, background: INPUT_BG, fontWeight: 700, fontSize: 13, boxShadow: "0 4px 14px rgba(0,0,0,.12)" }}>Amarillo = lo escribes</span>
          <span style={{ padding: "6px 12px", borderRadius: 8, background: CALC_BG, fontWeight: 700, fontSize: 13, boxShadow: "0 4px 14px rgba(0,0,0,.12)" }}>Gris = fórmula</span>
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [600, [700, 620]],
          [1200, [150, 150]],
          [2400, [160, 236]],
          [4600, [420, 228]],
          [5800, [420, 230]],
          [7000, [660, 250]],
          [8000, [930, 258]],
          [9600, [700, 500]],
        ]}
        clicks={[1300, 2600, 6000, 8200]}
        hidden={sheet}
      />
    </div>
  );
}

// ── 14 · DIA.LAB con festivos ─────────────────────────────
function SheetsFestivos({ t }: SceneProps) {
  const fx = typed(FX_S1, t, 1200, 34);
  const days: [number, string, "start" | "work" | "weekend" | "hol"][] = [
    [2, "mié", "start"],
    [3, "jue", "work"],
    [4, "vie", "work"],
    [5, "sáb", "weekend"],
    [6, "dom", "weekend"],
    [7, "lun", "work"],
    [8, "mar", "hol"],
    [9, "mié", "work"],
    [10, "jue", "work"],
  ];
  const withHol = t >= 16500;
  let n = 0;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={330} url="docs.google.com/spreadsheets · crm-candidaturas" style={rise(inn(t, 0, 500), 20)}>
        <SheetShell tabs={TABS} active="Candidaturas" cell="Q16" formula={<span>{fx || <span style={{ color: MUTED }}>Q16</span>}</span>}>
          <div style={{ padding: "6px 10px" }}>
            <CandGrid t={t} at={0} rows={ROWS.slice(9, 15)} hl={t >= 10000 ? [2] : undefined} focusCol={6} />
          </div>
        </SheetShell>
      </AppWindow>
      <Spot t={t} at={5000} until={9800} x={680} y={118} w={260} h={22} r={6} />
      <div style={{ ...panel, left: 60, top: 390, width: 820, height: 240, padding: 20, ...rise(inn(t, 10000, 500), 16) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <b style={{ fontSize: 17 }}>Alba Insurtech · enviada el miércoles 2/12</b>
          <span style={{ marginLeft: "auto" }}>{withHol ? <Tag tone="ok">Seguimiento 1: jueves 10/12</Tag> : t >= 14500 ? <Tag tone="bad">Sin festivos: miércoles 9/12</Tag> : null}</span>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          {days.map(([d, wd, tone], i) => {
            const on = t >= 10600 + i * 380;
            const hol = tone === "hol" && withHol;
            const counts = tone === "work" || (tone === "hol" && !withHol);
            if (counts) n += 1;
            const label = tone === "start" ? "envío" : tone === "weekend" ? "" : hol ? "festivo" : on ? `${n}` : "";
            const hit = n === 5 && counts;
            return <DayBox key={d} d={d} wd={wd} tone={!on ? "ghost" : hol ? "hol" : tone === "hol" ? "work" : hit ? "hit" : tone} label={label} />;
          })}
        </div>
        <p style={{ margin: "14px 0 0", fontSize: 14, color: "#3d3950" }}>
          El tercer argumento de <code>DIA.LAB</code> (WORKDAY) es la lista de festivos de <b>Config › H6:H25</b>. El 8 de diciembre no cuenta.
        </p>
      </div>
      <div style={{ ...panel, left: 910, top: 390, width: 310, height: 240, padding: 18, ...rise(inn(t, 5000, 500), 16), ...ring(t >= 19500) }}>
        <b style={{ fontSize: 15 }}>Config · Festivos</b>
        <div style={{ display: "grid", gap: 4, marginTop: 10, fontSize: 12.5 }}>
          {[
            ["08/12/2026", "Inmaculada Concepción"],
            ["25/12/2026", "Navidad"],
            ["01/01/2027", "Año Nuevo"],
            ["06/01/2027", "Epifanía del Señor"],
            ["19/03/2027", "San José (C. Valenciana)"],
          ].map(([d, k], i) => (
            <span key={d} style={{ display: "flex", gap: 8, padding: "4px 8px", borderRadius: 6, background: i === 0 && t >= 16500 ? "#fdecea" : INPUT_BG }}>
              <b style={{ width: 80 }}>{d}</b> {k}
            </span>
          ))}
          <span style={{ padding: "4px 8px", borderRadius: 6, border: "1px dashed #e08a00", color: "#8a5a00", ...pop(inn(t, 19800, 400)) }}>＋ los de tu comunidad y tu ciudad</span>
        </div>
      </div>
    </div>
  );
}

// ── 15 · El embudo por etapa ──────────────────────────────
function SheetsEmbudo({ t }: SceneProps) {
  const drop = t >= 15500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="docs.google.com/spreadsheets · crm-candidaturas · Embudo" style={rise(inn(t, 0, 500), 20)}>
        <SheetShell tabs={TABS} active="Embudo" cell="C8" formula={'=CONTAR.SI(Candidaturas!$P$5:$P$204;">="&4)'}>
          <div style={{ display: "flex", gap: 24, padding: 18 }}>
            <div style={{ width: 520 }}>
              <b style={{ fontSize: 16 }}>Embudo · dónde se pierden tus candidaturas</b>
              <div style={{ marginTop: 10 }}>
                <Grid
                  t={t}
                  at={400}
                  every={160}
                  rowH={40}
                  font={13}
                  hl={drop ? [1] : t >= 5000 && t < 10500 ? [1] : undefined}
                  cols={[
                    { h: "Etapa", w: 150 },
                    { h: "Llegaron", w: 90, align: "right" },
                    { h: "Desde la anterior", w: 140, align: "right" },
                    { h: "Desde Enviada", w: 130, align: "right" },
                  ]}
                  rows={FUNNEL.map((f, i) => {
                    const prev = i === 0 ? 0 : FUNNEL[i - 1].n;
                    const rate = i === 0 || prev === 0 ? "" : `${Math.round((f.n / prev) * 100)} %`;
                    return [f.k, <b key="n">{count(t, 1500 + i * 900, 2600 + i * 900, 0, f.n)}</b>, <b key="r" style={{ color: i === 1 ? BAD : INK }}>{rate}</b>, i === 0 ? "100 %" : `${Math.round((f.n / 24) * 100)} %`];
                  })}
                />
              </div>
              <div style={{ marginTop: 14, padding: "12px 14px", borderRadius: 10, background: "#fdecea", color: "#8c1d18", fontSize: 13.5, lineHeight: 1.45, ...rise(inn(t, 20500, 400), 8) }}>
                <b>Diagnóstico (B15):</b> Falla Enviada → Screening (25 %): el problema está antes de hablar con nadie. Revisa CV, encaje y canal.
              </div>
            </div>
            <div style={{ flex: 1, paddingTop: 30, position: "relative" }}>
              <b style={{ fontSize: 14 }}>Candidaturas que llegaron a cada etapa</b>
              <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
                {FUNNEL.map((f, i) => (
                  <div key={f.k} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
                    <span style={{ width: 84, color: MUTED }}>{f.k}</span>
                    <i style={{ display: "block", height: 30, borderRadius: 4, background: i === 0 ? "#5b9bd5" : i === 1 && drop ? BAD : "#8ab6e0", width: Math.max(4, (f.n / 24) * 380 * inn(t, 1500 + i * 900, 700)) }} />
                    <b>{f.n}</b>
                  </div>
                ))}
              </div>
              {drop && (
                <div style={{ position: "absolute", left: 230, top: 330, padding: "10px 14px", borderRadius: 12, background: BAD, color: "#fff", fontWeight: 800, fontSize: 20, ...pop(inn(t, 15500, 500)) }}>
                  −18 en el primer paso
                </div>
              )}
            </div>
          </div>
        </SheetShell>
      </AppWindow>
    </div>
  );
}

// ── 16 · La tasa por canal ────────────────────────────────
function SheetsCanal({ t }: SceneProps) {
  const fx = typed(FX_RATE, t, 600, 45);
  const rate = (c: (typeof BY_CHANNEL)[number]) => c.scr / c.sent;
  const show = (i: number) => (i === 0 ? 5500 : i === 1 ? 10000 : i === 2 ? 12000 : 13500);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="docs.google.com/spreadsheets · crm-candidaturas · Embudo" style={rise(inn(t, 0, 500), 20)}>
        <SheetShell tabs={TABS} active="Embudo" cell="D21" formula={fx}>
          <div style={{ display: "flex", gap: 24, padding: 18 }}>
            <div style={{ width: 560 }}>
              <b style={{ fontSize: 16 }}>Por canal</b>
              <div style={{ marginTop: 10 }}>
                <Grid
                  t={t}
                  at={3000}
                  every={200}
                  rowH={42}
                  font={13}
                  hl={t >= 15000 ? [0, 2] : undefined}
                  cols={[
                    { h: "Canal", w: 140 },
                    { h: "Enviadas", w: 100, align: "right" },
                    { h: "A screening", w: 120, align: "right" },
                    { h: "Tasa", w: 120, align: "right" },
                  ]}
                  rows={BY_CHANNEL.map((c, i) => [c.k, c.sent, t >= show(i) ? c.scr : "", t >= show(i) ? <b key="r" style={{ color: c.k === "Easy Apply" ? BAD : c.k === "Referencia" ? OK : INK }}>{Math.round(rate(c) * 100)} %</b> : ""])}
                />
              </div>
              <div style={{ marginTop: 12, fontSize: 13, color: MUTED, ...rise(inn(t, 13800, 400), 6) }}>Recruiter: 1 de 1. Con una sola candidatura no se concluye nada.</div>
              <div style={{ marginTop: 12, padding: "10px 14px", borderRadius: 10, background: "#e7f6f3", color: "#0b5c51", fontWeight: 700, fontSize: 13.5, ...rise(inn(t, 15200, 400), 6) }}>B18 · Mejor canal (con 3 o más enviadas): Referencia 67 % · Peor: Easy Apply 8 %</div>
            </div>
            <div style={{ flex: 1, paddingTop: 30, position: "relative" }}>
              <b style={{ fontSize: 14 }}>Tasa a screening por canal</b>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 26, height: 300, marginTop: 16, paddingLeft: 10, borderBottom: `2px solid ${LINE}` }}>
                {BY_CHANNEL.slice(0, 3).map((c, i) => {
                  const p = inn(t, show(i), 800);
                  return (
                    <div key={c.k} style={{ width: 90, display: "grid", justifyItems: "center", gap: 6 }}>
                      <b style={{ fontSize: 18, opacity: p }}>{Math.round(rate(c) * 100)} %</b>
                      <i style={{ display: "block", width: 70, height: Math.max(2, rate(c) * 330 * p), borderRadius: "6px 6px 0 0", background: c.k === "Referencia" ? OK : c.k === "Easy Apply" ? BAD : "#8ab6e0" }} />
                    </div>
                  );
                })}
              </div>
              <div style={{ display: "flex", gap: 26, paddingLeft: 10, marginTop: 6, fontSize: 12.5, color: MUTED }}>
                {BY_CHANNEL.slice(0, 3).map((c) => (
                  <span key={c.k} style={{ width: 90, textAlign: "center" }}>
                    {c.k}
                  </span>
                ))}
              </div>
              {t >= 15000 && (
                <div style={{ position: "absolute", left: 0, top: 70, padding: "10px 16px", borderRadius: 14, background: OK, color: "#fff", fontWeight: 800, fontSize: 22, ...pop(inn(t, 15000, 500)) }}>
                  × 8 con referencia
                </div>
              )}
            </div>
          </div>
        </SheetShell>
      </AppWindow>
      <Turn t={t} at={20500} min={6} />
    </div>
  );
}

// ── 17 · La cadencia de seguimiento ───────────────────────
function Cadencia({ t }: SceneProps) {
  const steps = [
    { d: "Día 0", k: "Envías", sub: "y guardas la oferta y el ID", at: 300, tone: "#5b4bf5" },
    { d: "+5 lab.", k: "Seguimiento 1", sub: "mismo hilo · un dato nuevo", at: 2000, tone: "#1a73e8" },
    { d: "+10 lab.", k: "Seguimiento 2", sub: "corto · abre la puerta a un no", at: 11000, tone: "#e08a00" },
    { d: "+15 lab.", k: "Sin respuesta", sub: "cierras y sueltas", at: 16000, tone: "#6c6880" },
  ];
  const body = typed(FOLLOW_1.replace("[nombre]", "equipo de Halden").replace("[día]", "27 de noviembre").replace("[puesto]", "Senior Product Designer").replace("[ID de la oferta]", "ID 4801644"), t, 6000, 60);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 60, top: 40, width: 1160, height: 130 }}>
        <i style={{ position: "absolute", left: 40, right: 40, top: 30, height: 4, borderRadius: 2, background: "#d6d3e6" }} />
        <i style={{ position: "absolute", left: 40, top: 30, height: 4, borderRadius: 2, background: "#5b4bf5", width: `${track01(t, [300, 2000, 11000, 16000]) * 1080}px` }} />
        {steps.map((s, i) => (
          <div key={s.k} style={{ position: "absolute", left: 40 + i * 360 - 70, top: 0, width: 140, textAlign: "center", ...pop(inn(t, s.at, 500)) }}>
            <span style={{ display: "inline-grid", placeItems: "center", width: 64, height: 64, borderRadius: "50%", background: s.tone, color: "#fff", fontWeight: 800, fontSize: 13 }}>{s.d}</span>
            <b style={{ display: "block", fontSize: 15, marginTop: 6 }}>{s.k}</b>
            <small style={{ color: MUTED, fontSize: 12 }}>{s.sub}</small>
          </div>
        ))}
      </div>
      <AppWindow x={60} y={200} w={700} h={430} url="mail.google.com · Re: Thank you for applying to Halden" style={rise(inn(t, 5000, 500), 20)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "14px 20px", fontSize: 13, color: "#202124" }}>
          <div style={{ display: "flex", gap: 8, color: "#5f6368", borderBottom: "1px solid #eee", paddingBottom: 6 }}>
            <span>Para</span> <b style={{ color: "#202124" }}>talent@halden.ejemplo</b>
          </div>
          <div style={{ display: "flex", gap: 8, color: "#5f6368", borderBottom: "1px solid #eee", padding: "6px 0" }}>
            <span>Asunto</span> <b style={{ color: "#202124" }}>Re: Thank you for applying to Halden</b>
            {t >= 5500 && t < 11000 && <Tag tone="ok" style={{ marginLeft: "auto" }}>Mismo hilo · mismo asunto</Tag>}
          </div>
          <pre style={{ margin: "10px 0 0", whiteSpace: "pre-wrap", fontFamily: "inherit", fontSize: 13.5, lineHeight: 1.5 }}>
            {body}
            {t > 6000 && t < 11000 && <Caret t={t} />}
          </pre>
          <span style={{ position: "absolute", left: 20, bottom: 16, padding: "8px 22px", borderRadius: 999, background: "#0b57d0", color: "#fff", fontWeight: 700 }}>Enviar</span>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 790, top: 200, width: 430, padding: 20, ...rise(inn(t, 11000, 500), 16), ...ring(t >= 11000 && t < 16000) }}>
        <Tag tone="warn">Seguimiento 2 · +10 lab.</Tag>
        <p style={{ margin: "10px 0 0", fontSize: 13.5, lineHeight: 1.5, color: "#3d3950" }}>
          «Si el proceso sigue abierto, me encantaría hablar 20 minutos. Y si ya habéis avanzado con otras personas, <b>también me ayuda saberlo</b> para cerrar mi seguimiento.»
        </p>
      </div>
      <div style={{ ...panel, left: 790, top: 440, width: 430, padding: 20, display: "flex", alignItems: "center", gap: 14, ...rise(inn(t, 16000, 500), 16) }}>
        <Sel v="Sin respuesta" style={{ fontSize: 15, padding: "4px 12px" }} />
        <span style={{ fontSize: 14, color: "#3d3950", lineHeight: 1.4 }}>Si contestan más tarde, la reabres en un clic.</span>
      </div>
      <Turn t={t} at={21000} min={3} />
    </div>
  );
}
function track01(t: number, at: number[]): number {
  return at.reduce((acc, a, i) => (i === 0 ? acc : acc + inn(t, a - 600, 600) / (at.length - 1)), 0);
}

// ── 18 · Apps Script: el correo de cada mañana ────────────
const GS_LINES = [
  "const HOJA = 'Candidaturas';",
  "const HORA = 8;",
  "",
  "function crearDisparador() {",
  "  ScriptApp.newTrigger('enviarResumen')",
  "    .timeBased().everyDays(1).atHour(HORA).create();",
  "}",
  "",
  "function enviarResumen() {",
  "  const datos = hoja.getDataRange().getDisplayValues();",
  "  const filas = datos.filter((f) => f[c.alerta] === 'Vencido'",
  "    || f[c.alerta] === 'Hoy');",
  "  if (filas.length === 0) return;",
  "  MailApp.sendEmail(miCorreo, asunto, cuerpo);",
  "}",
];
function AppsScript({ t }: SceneProps) {
  const menu = t < 5000;
  const perm = t >= 11000 && t < 15500;
  const trig = t >= 16000;
  const mail = t >= 21000;
  return (
    <div className="axr-vs axr-vs--soft">
      {menu ? (
        <AppWindow x={60} y={30} w={1160} h={600} url="docs.google.com/spreadsheets · crm-candidaturas" style={rise(inn(t, 0, 500), 20)}>
          <SheetShell tabs={TABS} active="Candidaturas" cell="A1" formula="">
            <div style={{ padding: "6px 10px", opacity: 0.5 }}>
              <CandGrid t={t} at={0} rows={ROWS.slice(8, 20)} />
            </div>
            <div style={{ position: "absolute", left: 360, top: -40, width: 260, borderRadius: 8, background: "#fff", boxShadow: "0 6px 24px rgba(0,0,0,.2)", padding: "6px 0", fontSize: 13, ...pop(inn(t, 1500, 300)) }}>
              {["Complementos ›", "Macros ›", "Apps Script", "AppSheet ›"].map((x, i) => (
                <div key={x} style={{ padding: "8px 14px", background: i === 2 && t >= 3000 ? "#e6f4ea" : undefined, fontWeight: i === 2 ? 700 : 400 }}>
                  {x}
                </div>
              ))}
            </div>
          </SheetShell>
        </AppWindow>
      ) : (
        <AppWindow x={60} y={30} w={760} h={600} url="script.google.com · Recordatorios de candidaturas" style={rise(inn(t, 5000, 400), 10)}>
          <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", fontSize: 13 }}>
            <aside style={{ width: 150, background: "#f8f9fa", borderRight: "1px solid #e0e0e0", padding: 12, display: "grid", alignContent: "start", gap: 8, color: "#444" }}>
              <b style={{ color: "#1a73e8" }}>‹› Editor</b>
              <span style={{ fontWeight: trig ? 700 : 400, color: trig ? "#1a73e8" : undefined }}>⏰ Activadores</span>
              <span>▤ Ejecuciones</span>
              <span>⚙ Configuración</span>
              <small style={{ marginTop: 10, color: MUTED }}>Archivos</small>
              <span style={{ padding: "4px 8px", borderRadius: 6, background: "#e8f0fe" }}>Código.gs</span>
            </aside>
            <div style={{ flex: 1, position: "relative" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", borderBottom: "1px solid #e0e0e0" }}>
                <span>💾</span>
                <span style={{ padding: "4px 12px", borderRadius: 4, background: t >= 9500 && t < 11000 ? "#1a73e8" : "#e8f0fe", color: t >= 9500 && t < 11000 ? "#fff" : "#1a73e8", fontWeight: 700 }}>▶ Ejecutar</span>
                <span style={{ padding: "4px 10px", borderRadius: 4, border: "1px solid #dadce0" }}>crearDisparador ▾</span>
                <span style={{ marginLeft: "auto", color: MUTED }}>Registro de ejecución</span>
              </div>
              {!trig ? (
                <CodeLines lines={GS_LINES} t={t} at={5400} every={120} hl={t >= 9500 ? [3, 4, 5] : undefined} />
              ) : (
                <div style={{ padding: 18 }}>
                  <b style={{ fontSize: 16 }}>Activadores</b>
                  <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "160px 120px 1fr", padding: "10px 12px", borderRadius: 8, border: "1px solid #dadce0", fontSize: 13, ...pop(inn(t, 16200, 400)) }}>
                    <b>enviarResumen</b>
                    <span>Diario</span>
                    <span>Entre las 8:00 y las 9:00</span>
                  </div>
                  <p style={{ marginTop: 14, fontSize: 13.5, color: "#3d3950", lineHeight: 1.5, ...rise(inn(t, 16800, 400), 6) }}>Lee la columna <b>U · Alerta</b> y te escribe sólo si hay algo «Vencido» u «Hoy». Sólo a ti.</p>
                </div>
              )}
              {perm && (
                <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.3)", display: "grid", placeItems: "center" }}>
                  <div style={{ width: 400, borderRadius: 10, background: "#fff", padding: 20, boxShadow: "0 10px 40px rgba(0,0,0,.3)", ...pop(inn(t, 11000, 400)) }}>
                    <b style={{ fontSize: 16 }}>Se necesita autorización</b>
                    <p style={{ fontSize: 13, color: "#444", lineHeight: 1.5 }}>Este proyecto quiere: ver tus hojas de cálculo, enviar correo como tú y ejecutarse cuando no estás.</p>
                    <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                      <span style={{ padding: "6px 14px", color: "#1a73e8" }}>Cancelar</span>
                      <span style={{ padding: "6px 14px", borderRadius: 4, background: t >= 13600 ? "#0b57d0" : "#1a73e8", color: "#fff", fontWeight: 700 }}>{t >= 13000 ? "Permitir" : "Revisar permisos"}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </AppWindow>
      )}
      {!menu && (
        <div style={{ ...panel, left: 850, top: 60, width: 370, padding: 0, overflow: "hidden", ...rise(inn(t, mail ? 21000 : 99999, 500), 20), opacity: mail ? 1 : 0 }}>
          <div style={{ padding: "12px 16px", background: "#f6f8fc", display: "flex", gap: 8, alignItems: "center" }}>
            <Glyph k="gmail" size={22} />
            <b style={{ fontSize: 13.5 }}>Candidaturas: 5 acciones hoy (2 vencidas)</b>
          </div>
          <div style={{ padding: "12px 16px", display: "grid", gap: 8, fontSize: 12.5 }}>
            <small style={{ color: MUTED }}>Para: tú · 8:02</small>
            {["Vantia", "Kairo Legal", "Halden", "Marea Studio", "Ícaro Energy"].map((e, i) => {
              const r = row(e);
              return (
                <div key={e} style={{ display: "flex", gap: 6, alignItems: "center", ...rise(inn(t, 21400 + i * 250, 300), 6) }}>
                  <Sel v={r.al} /> <b>{e}</b> <span style={{ color: MUTED }}>— {r.act}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [300, [700, 600]],
          [1200, [610, 108]],
          [2800, [480, 132]],
          [5400, [700, 600]],
          [9200, [325, 108]],
          [12800, [640, 395]],
          [15000, [640, 395]],
          [15800, [150, 110]],
        ]}
        clicks={[1300, 3000, 9500, 13000, 13600, 16000]}
      />
    </div>
  );
}

// ── 19 · Filtro de Gmail ──────────────────────────────────
function GmailFiltro({ t }: SceneProps) {
  const q = typed(GMAIL_QUERY, t, 4500, 30);
  const dialog = t >= 10000 && t < 14500;
  const done = t >= 14500;
  const mails = [
    ["Greenhouse", "Thank you for applying to Halden", "27 nov"],
    ["Lever", "Your application: Product Designer, Growth", "26 nov"],
    ["Ashby", "Interview invitation · Faro Security", "2 dic"],
    ["Workable", "Update on your application · Selva Foods", "26 nov"],
    ["Greenhouse", "Pico Fintech · Final round details", "3 dic"],
    ["Ashby", "Tundra Games · Take-home received", "1 dic"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="mail.google.com" style={rise(inn(t, 0, 500), 20)}>
        <GmailShell search={q ? <span>{q}</span> : undefined} labelCount={done ? 6 : undefined}>
          {t < 7500 ? (
            <div style={{ padding: 0 }}>
              {["Newsletter de diseño · Esta semana en UX", "Oferta 2x1 · Últimas horas", mails[0][1], "Tu pedido ha salido", mails[2][1], "Webinar: Figma para equipos"].map((x, i) => (
                <div key={i} style={{ display: "flex", gap: 14, padding: "11px 18px", borderBottom: "1px solid #f1f3f4", fontWeight: i % 2 ? 400 : 700, color: "#202124", opacity: inn(t, i * 100, 300) }}>
                  <span style={{ width: 170, overflow: "hidden" }}>{i === 2 ? "Greenhouse" : i === 4 ? "Ashby" : ["Diseño Semanal", "Tienda", "", "Mensajería", "", "Eventos"][i]}</span>
                  <span>{x}</span>
                </div>
              ))}
            </div>
          ) : (
            <div>
              {mails.map(([f, s, d], i) => (
                <div key={i} style={{ display: "flex", gap: 14, padding: "11px 18px", borderBottom: "1px solid #f1f3f4", fontWeight: 700, ...rise(inn(t, 7500 + i * 150, 300), 6) }}>
                  <span style={{ width: 120 }}>{f}</span>
                  {done && <span style={{ padding: "0 8px", borderRadius: 4, background: "#ddd", fontSize: 11.5, fontWeight: 600 }}>Candidaturas</span>}
                  <span style={{ flex: 1 }}>{s}</span>
                  <span style={{ color: "#5f6368", fontWeight: 400 }}>{d}</span>
                </div>
              ))}
            </div>
          )}
          {dialog && (
            <div style={{ position: "absolute", left: 120, top: 10, width: 560, borderRadius: 10, background: "#fff", boxShadow: "0 8px 30px rgba(0,0,0,.25)", padding: 18, fontSize: 13.5, ...pop(inn(t, 10000, 300)) }}>
              <small style={{ color: "#5f6368" }}>Cuando llegue un correo que coincida con esta búsqueda:</small>
              <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
                {[
                  ["Aplicar la etiqueta: Candidaturas", 10800],
                  ["Marcar siempre como importante", 11800],
                  ["No enviar nunca a Spam", 12600],
                  ["Aplicar también a las 6 conversaciones que coinciden", 13200],
                ].map(([x, at]) => (
                  <span key={x as string} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ width: 18, height: 18, borderRadius: 3, border: "2px solid #0b57d0", background: t >= (at as number) ? "#0b57d0" : "#fff", color: "#fff", display: "grid", placeItems: "center", fontSize: 12 }}>{t >= (at as number) ? "✓" : ""}</span>
                    {x}
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}>
                <span style={{ padding: "8px 20px", borderRadius: 999, background: "#0b57d0", color: "#fff", fontWeight: 700 }}>Crear filtro</span>
              </div>
            </div>
          )}
        </GmailShell>
      </AppWindow>
      <Toast t={t} at={14600} until={20000} x={760} y={560} tone="ok">
        ✓ Filtro creado · 6 conversaciones etiquetadas
      </Toast>
      <Cursor
        t={t}
        path={[
          [3600, [700, 600]],
          [4300, [600, 98]],
          [9300, [980, 98]],
          [10700, [407, 191]],
          [11700, [407, 219]],
          [12500, [407, 247]],
          [13100, [407, 275]],
          [13900, [857, 314]],
        ]}
        clicks={[4400, 9500, 10800, 11800, 12600, 13200, 14300]}
      />
      <Turn t={t} at={15000} min={4} />
    </div>
  );
}

// ── 20 · El ritual ────────────────────────────────────────
function Ritual({ t }: SceneProps) {
  const steps = ["Inbox a cero", "Seguimientos vencidos y de hoy", "Embudo y tasa por canal", "Un solo cambio para la semana", "Llenar el pipeline: 8 · 6 · 3", "Agenda de la semana"];
  const days = ["lun 7", "mar 8", "mié 9", "jue 10", "vie 11"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={700} h={600} url="calendar.google.com · Semana" style={rise(inn(t, 0, 500), 20)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", fontSize: 12 }}>
          <div style={{ display: "grid", gridTemplateColumns: "56px repeat(5, 1fr)", borderBottom: "1px solid #e0e0e0" }}>
            <span />
            {days.map((d) => (
              <span key={d} style={{ padding: "10px 0", textAlign: "center", fontWeight: 700, color: d === "mar 8" ? BAD : "#444" }}>
                {d}
                {d === "mar 8" && <small style={{ display: "block", fontWeight: 500 }}>festivo</small>}
              </span>
            ))}
          </div>
          <div style={{ position: "relative", height: 500 }}>
            {[8, 9, 10, 11, 12, 13, 14].map((h, i) => (
              <div key={h} style={{ position: "absolute", left: 0, right: 0, top: i * 70, borderTop: "1px solid #f1f1f1", fontSize: 11, color: MUTED, paddingLeft: 10 }}>
                {h}:00
              </div>
            ))}
            {days.map((d, i) =>
              d === "mar 8" ? null : (
                <div key={d} style={{ position: "absolute", left: 56 + i * 128.8 + 4, top: 70, width: 120, height: 14, borderRadius: 4, background: "#4285f4", color: "#fff", fontSize: 10.5, padding: "0 6px", lineHeight: "14px", ...pop(inn(t, 15500 + i * 250, 400)) }}>
                  9:00 Seguimientos
                </div>
              ),
            )}
            <div style={{ position: "absolute", left: 56 + 4 * 128.8 + 4, top: 350, width: 120, height: 35, borderRadius: 6, background: "#5b4bf5", color: "#fff", fontSize: 11, padding: "4px 6px", fontWeight: 700, ...pop(inn(t, 600, 500)) }}>
              13:00 Revisión semanal · 30 min
            </div>
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 790, top: 60, width: 430, padding: 22, ...rise(inn(t, 3000, 500), 16) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>VIERNES · 30 MINUTOS</small>
        <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
          {steps.map((s, i) => {
            const at = 4500 + i * 1100;
            const done = t >= at + 600;
            return (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 10, background: done ? "#f4fbf9" : "#f6f5fb", fontSize: 14.5, ...rise(inn(t, at, 400), 8) }}>
                <span style={{ width: 22, height: 22, borderRadius: 6, background: done ? OK : "#fff", border: `2px solid ${done ? OK : "#cfcbe3"}`, color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800 }}>{done ? "✓" : ""}</span>
                <b style={{ color: "#5b4bf5", width: 52, fontSize: 12 }}>{`${i * 5}–${i * 5 + 5}′`}</b>
                {s}
              </div>
            );
          })}
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 12.5, color: MUTED }}>8 ofertas guardadas · 6 enviadas · 3 con persona de dentro.</p>
      </div>
      <div style={{ ...panel, left: 790, top: 470, width: 430, padding: 18, display: "flex", gap: 12, alignItems: "center", ...pop(inn(t, 19500, 500)) }}>
        <FileIcon ext="ICS" color="#1a73e8" size={34} />
        <span style={{ fontSize: 13.5, lineHeight: 1.4 }}>
          <b>ritual-candidaturas.ics</b>
          <br />
          Calendar › Configuración › Importar y exportar › Importar
        </span>
      </div>
      <Turn t={t} at={19800} min={3} />
    </div>
  );
}

// ── 21 · Cómo leer el embudo ──────────────────────────────
function Diagnostico({ t }: SceneProps) {
  const zones = [
    { at: 5000, k: "Enviada → Screening", fix: "CV contra la oferta · encaje ≥ 70 % · canal (referencias)", next: "Challenges: CV ATS y referencias internas", x: 0 },
    { at: 10500, k: "Screening → Entrevistas", fix: "Pitch de 60 s · banda salarial investigada · horario claro", next: "Challenge: inglés para entrevistas", x: 1 },
    { at: 15500, k: "Entrevistas → Oferta", fix: "Historias STAR con cifras · criterio de la prueba", next: "Challenges: historias STAR y prueba técnica", x: 2 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Mira dónde está <em>la caída más grande</em>
      </h2>
      {zones.map((z) => {
        const on = t >= z.at && (z.x === 2 ? t < 20000 : t < z.at + 5500);
        return (
          <div key={z.k} style={{ ...panel, left: 60 + z.x * 395, top: 160, width: 370, height: 300, padding: 22, ...rise(inn(t, z.at - 400, 500), 20), opacity: t < z.at - 400 ? 0.15 : 1, ...ring(on) }}>
            <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>SI PIERDES EN</small>
            <b style={{ display: "block", fontSize: 22, margin: "6px 0 14px" }}>{z.k}</b>
            <div style={{ padding: "12px 14px", borderRadius: 12, background: "#f6f5fb", fontSize: 14.5, lineHeight: 1.45 }}>
              <b>Revisa: </b>
              {z.fix}
            </div>
            <p style={{ margin: "12px 0 0", fontSize: 13, color: MUTED }}>{z.next}</p>
            {z.x === 0 && <Tag tone="bad" style={{ marginTop: 10 }}>Dani está aquí: 25 %</Tag>}
          </div>
        );
      })}
      <div style={{ ...panel, left: 60, top: 490, width: 1160, padding: "16px 22px", display: "flex", alignItems: "center", gap: 18, ...rise(inn(t, 20000, 500), 16) }}>
        <b style={{ fontSize: 22, color: "#5b4bf5", whiteSpace: "nowrap" }}>1 cambio / semana</b>
        <span style={{ fontSize: 14.5, color: "#3d3950", lineHeight: 1.45 }}>
          Semanas › columna I. Semana 3 de Dani: <b>«Pedir 3 referencias por semana»</b>. Si cambias CV, canal y pitch a la vez y la tasa sube, no sabrás cuál funcionó.
        </span>
      </div>
      <Rule t={t} at={600} until={4800} style={{ bottom: 250 }}>
        Umbrales del kit: reglas de trabajo, no estadísticas de mercado. Ajústalos con tus datos.
      </Rule>
    </div>
  );
}

// ── 22 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  return (
    <ErrorsRow
      t={t}
      heading={
        <>
          4 errores que vemos <em>siempre</em>
        </>
      }
      cards={[
        { at: 3000, title: "Bajar la etapa con un no", fix: "Etapa y Estado", bad: <span style={{ fontSize: 13.5 }}>Etapa: <Sel v="Descartada" /></span>, good: <span style={{ fontSize: 13.5 }}>Etapa: <Sel v="Entrevistas" /> · Estado: <Sel v="Descartada" /></span> },
        { at: 8000, title: "Seguir sin fecha", fix: "Próxima acción con día", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Ya escribiré a Vantia un día de estos»</span>, good: <span style={{ fontSize: 13.5 }}>Seguimiento 1 · <b>jue 03/12</b> · <Sel v="Vencido" /></span> },
        { at: 13000, title: "Perseguir para siempre", fix: "2 seguimientos y cerrar", bad: <b style={{ fontSize: 34, color: BAD }}>5.º correo</b>, good: <Sel v="Sin respuesta" style={{ fontSize: 15 }} /> },
        { at: 18000, title: "No guardar la oferta", fix: "Copia literal el día 0", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«This job is no longer available»</span>, good: <span style={{ fontSize: 13.5 }}>Oferta pegada en la página de la candidatura</span> },
      ]}
    />
  );
}

// ── 23 · Teal como alternativa ────────────────────────────
function TealAlt({ t }: SceneProps) {
  const saved = t >= 7200;
  const board = t >= 10000;
  const cols = ["Bookmarked", "Applying", "Applied", "Interviewing", "Negotiating", "Accepted"];
  return (
    <div className="axr-vs axr-vs--soft">
      {!board ? (
        <AppWindow x={60} y={30} w={1160} h={600} url="empleo.ejemplo/lumora/jobs/senior-product-designer-payments" style={rise(inn(t, 0, 500), 20)}>
          <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "28px 48px", fontSize: 14, color: INK }}>
            <small style={{ color: MUTED }}>Lumora (empresa inventada) · Remote · Europe</small>
            <h3 style={{ margin: "6px 0 14px", fontSize: 30 }}>Senior Product Designer · Payments</h3>
            {["About the role", "What you'll do", "What we look for", "How we hire"].map((h, i) => (
              <div key={h} style={{ marginBottom: 14 }}>
                <b>{h}</b>
                <div style={{ display: "grid", gap: 6, marginTop: 6 }}>
                  {[90, 76, 60].map((w, j) => (
                    <i key={j} style={{ display: "block", height: 8, width: `${w - i * 4}%`, borderRadius: 4, background: "#ecebf3" }} />
                  ))}
                </div>
              </div>
            ))}
            <div style={{ position: "absolute", right: 20, top: 10, width: 330, borderRadius: 14, background: "#fff", boxShadow: "0 14px 40px rgba(0,0,0,.22)", border: `2px solid ${TEAL}`, padding: 16, ...pop(inn(t, 4500, 500)) }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Glyph k="teal" size={26} />
                <b>Teal · Job Search Companion</b>
              </div>
              <div style={{ marginTop: 12, display: "grid", gap: 6, fontSize: 13 }}>
                <span>
                  <b>Puesto:</b> Senior Product Designer · Payments
                </span>
                <span>
                  <b>Empresa:</b> Lumora
                </span>
                <span>
                  <b>Descripción:</b> {saved ? "guardada (1.840 palabras)" : "detectada"}
                </span>
              </div>
              <span style={{ display: "block", marginTop: 12, padding: "9px 0", textAlign: "center", borderRadius: 8, background: saved ? OK : TEAL, color: "#fff", fontWeight: 800 }}>{saved ? "✓ Guardada en tu tracker" : "Save Job"}</span>
            </div>
          </div>
        </AppWindow>
      ) : (
        <AppWindow x={60} y={30} w={1160} h={600} url="app.tealhq.com · Job Tracker" style={rise(inn(t, 10000, 400), 10)}>
          <div style={{ position: "absolute", inset: 0, background: "#f7f9fb", padding: 18, fontSize: 13, color: INK }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Glyph k="teal" size={28} />
              <b style={{ fontSize: 20 }}>Job Tracker</b>
              <Tag tone="mute">Etapas de Teal (en inglés)</Tag>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              {cols.map((c, i) => (
                <div key={c} style={{ flex: 1, ...rise(inn(t, 10200 + i * 150, 400), 8) }}>
                  <b style={{ fontSize: 12.5, color: MUTED }}>{c}</b>
                  <div style={{ display: "grid", gap: 6, marginTop: 8, minHeight: 300, padding: 6, borderRadius: 8, background: "#eef2f5" }}>
                    {(i === 0 ? ["Lumora", "Kairo Legal", "Lince Data"] : i === 1 ? ["Ícaro Energy", "Oasis Health"] : i === 2 ? ["Halden", "Vantia", "Marea Studio"] : i === 3 ? ["Faro Security", "Tundra Games", "Pico Fintech"] : []).map((e) => (
                      <div key={e} style={{ padding: "8px 10px", borderRadius: 6, background: "#fff", boxShadow: "0 1px 2px rgba(0,0,0,.08)", fontWeight: 600, fontSize: 12 }}>
                        {e}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AppWindow>
      )}
      {t >= 14000 && (
        <div style={{ ...panel, left: 760, top: 430, width: 440, padding: 18, display: "flex", gap: 12, alignItems: "center", ...pop(inn(t, 14000, 500)) }}>
          <Glyph k="sheets" size={36} />
          <span style={{ fontSize: 14, lineHeight: 1.45 }}>
            Lo que Teal no te da: <b>la tasa por canal</b>. Cada viernes, copia Canal y Etapa a la hoja.
          </span>
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [5000, [700, 600]],
          [6800, [1035, 252]],
          [9000, [1035, 262]],
        ]}
        clicks={[7000]}
        hidden={board}
      />
    </div>
  );
}

// ── 24 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 0, x: 60, y: 110, title: "Tablero · Pipeline", body: <span>16 activas en su etapa · cada una con próxima acción y fecha</span>, k: "notion" as GlyphKind },
    { at: 4500, x: 660, y: 110, title: "Hoy toca seguir", body: <span>Vantia · Halden · Marea Studio <Sel v="Hoy" /></span>, k: "notion" as GlyphKind },
    { at: 8500, x: 60, y: 350, title: "Embudo y canal", body: <span>24 → 6 → 3 → 2 → 1 · Referencia 67 % · Easy Apply 8 %</span>, k: "sheets" as GlyphKind },
    { at: 13000, x: 660, y: 350, title: "Recordatorio y filtro", body: <span>enviarResumen diario a las 8:00 · etiqueta «Candidaturas»</span>, k: "gmail" as GlyphKind },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      {checks.map((c) => {
        const ok = t > c.at + 1800;
        return (
          <div key={c.title} style={{ ...panel, left: c.x, top: c.y, width: 560, height: 210, padding: 22, ...rise(inn(t, c.at, 500), 20), ...ring(t >= c.at && t < c.at + 4300) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Glyph k={c.k} size={36} />
              <b style={{ fontSize: 18, flex: 1 }}>{c.title}</b>
              <span style={{ width: 34, height: 34, borderRadius: "50%", background: ok ? OK : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, ...pop(ok ? 1 : 0.6) }}>✓</span>
            </div>
            <div style={{ marginTop: 16, fontSize: 15, lineHeight: 1.5, color: "#3d3950" }}>{c.body}</div>
          </div>
        );
      })}
      <Turn t={t} at={17000} min={3} />
    </div>
  );
}

// ── 25 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Pipeline con criterios, embudo por canal y seguimientos con fecha"],
        ["El kit", "Hoja, Notion, Apps Script, playbook, prompts y calendario"],
        ["Checklist", "Etapas, fórmulas, vistas, embudo, recordatorio y ritual"],
      ]}
      next="Consigue una referencia interna"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  caso: Caso,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  etapas: Etapas,
  "notion-import": NotionImport,
  "etapa-estado": EtapaEstado,
  "notion-formulas": NotionFormulas,
  "notion-tablero": NotionTablero,
  "notion-hoy": NotionHoy,
  "sheets-abre": SheetsAbre,
  "sheets-festivos": SheetsFestivos,
  "sheets-embudo": SheetsEmbudo,
  "sheets-canal": SheetsCanal,
  cadencia: Cadencia,
  "apps-script": AppsScript,
  "gmail-filtro": GmailFiltro,
  ritual: Ritual,
  diagnostico: Diagnostico,
  errores: Errores,
  teal: TealAlt,
  prueba: Prueba,
  cierre: Cierre,
};

// ── Iconos (trazo propio, no logotipos) ───────────────────
type GlyphKind = "notion" | "airtable" | "trello" | "sheets" | "excel" | "calc" | "teal" | "huntr" | "gmail" | "drive" | "calendar" | "tabs" | "note";

function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "notion":
      return tile(
        "#fff",
        <>
          <rect x="8" y="7" width="24" height="26" rx="3" fill="#fff" stroke="#191919" strokeWidth="2.4" />
          <path d="M14 26V14l12 12V14" stroke="#191919" strokeWidth="2.6" fill="none" strokeLinejoin="round" />
        </>,
      );
    case "airtable":
      return tile(
        "#fff7e0",
        <>
          <path d="M20 8l12 5-12 5-12-5z" fill="#fcb400" />
          <path d="M9 17l10 4v11l-10-4z" fill="#18bfff" />
          <path d="M31 17l-10 4v11l10-4z" fill="#f82b60" />
        </>,
      );
    case "trello":
      return tile(
        "#e9f2ff",
        <>
          <rect x="8" y="8" width="24" height="24" rx="4" fill="#0c66e4" />
          <rect x="11.5" y="11.5" width="7" height="15" rx="1.6" fill="#fff" />
          <rect x="21.5" y="11.5" width="7" height="9" rx="1.6" fill="#fff" />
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
    case "excel":
      return tile(
        "#e8f3ec",
        <>
          <rect x="14" y="8" width="18" height="24" rx="3" fill="#21a366" />
          <rect x="7" y="13" width="15" height="14" rx="2" fill="#107c41" />
          <path d="M11 17l7 6M18 17l-7 6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        </>,
      );
    case "calc":
      return tile(
        "#eaf6ea",
        <>
          <path d="M11 7h13l6 6v20H11z" fill="#fff" stroke="#18a303" strokeWidth="2" />
          <path d="M14 18h12M14 23h12M14 28h12M20 18v12" stroke="#18a303" strokeWidth="1.6" />
        </>,
      );
    case "teal":
      return tile(
        "#e0f7f7",
        <>
          <circle cx="20" cy="20" r="11" fill={TEAL} />
          <path d="M14 16h12M20 16v11" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </>,
      );
    case "huntr":
      return tile(
        "#f1ecff",
        <>
          <circle cx="20" cy="20" r="10" fill="none" stroke="#6a3cff" strokeWidth="2.6" />
          <circle cx="20" cy="20" r="4" fill="#6a3cff" />
          <path d="M20 6v6M20 28v6M6 20h6M28 20h6" stroke="#6a3cff" strokeWidth="2.4" />
        </>,
      );
    case "gmail":
      return tile(
        "#fff",
        <>
          <rect x="6" y="10" width="28" height="20" rx="4" fill="#fff" stroke="#d6d6e0" />
          <path d="M7 12l13 10 13-10" fill="none" stroke={GM_RED} strokeWidth="2.6" />
        </>,
      );
    case "drive":
      return tile(
        "#fff",
        <>
          <path d="M15 8h10l9 16h-10z" fill="#fbbc04" />
          <path d="M15 8L6 24l5 8 9-16z" fill="#34a853" />
          <path d="M11 32h18l5-8H16z" fill="#4285f4" />
        </>,
      );
    case "calendar":
      return tile(
        "#e8f0fe",
        <>
          <rect x="8" y="10" width="24" height="22" rx="4" fill="#fff" stroke="#1a73e8" strokeWidth="2.4" />
          <path d="M8 17h24M14 7v6M26 7v6" stroke="#1a73e8" strokeWidth="2.4" strokeLinecap="round" />
          <text x="20" y="29" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1a73e8">
            V
          </text>
        </>,
      );
    case "tabs":
      return tile(
        "#f1f0f6",
        <>
          <path d="M6 14h8l2-4h8l2 4h8v18H6z" fill="#fff" stroke="#8c88a6" strokeWidth="1.8" />
          <path d="M10 20h20M10 25h14" stroke="#c9c6dc" strokeWidth="2" />
        </>,
      );
    case "note":
      return tile(
        "#fff3a8",
        <>
          <path d="M10 10h20v14l-6 6H10z" fill="#ffe066" stroke="#c9a400" strokeWidth="1.6" />
          <path d="M14 16h12M14 21h8" stroke="#8a6d00" strokeWidth="2" />
        </>,
      );
  }
}

// ══════════════════════════════════════════════════════════
//  Piezas comunes de la escena
//
//  Las mismas en todos los challenges de Remote Professional: portada, herramientas,
//  cuentas, «Tu turno», errores y cierre. Viven aquí (y no en kit.tsx) para
//  que cada vídeo se pueda tocar sin mover los demás.
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#ebe9f4";
const OK = "#0f9d8a";
const BAD = "#e4462f";

const panel: CSSProperties = {
  position: "absolute",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(41,29,112,.18)",
  color: INK,
};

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

/** Los tres errores: cada tarjeta empieza mal y se corrige sola. */
function ErrorsRow({ t, heading, cards, turn }: { t: number; heading: ReactNode; cards: ErrCard[]; turn?: { at: number; min: number } }) {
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

/** Formato español de miles (1.284). */
function es(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/** Recuadro brillante para decir «ahora mira este panel». */
const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

/** Icono de archivo del kit. */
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
