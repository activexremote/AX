"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { CASO, CHECKLIST_90, DESTINOS, EMAIL_EMPRESA, PESOS, PROMPT_ASESOR, SEGUROS, VISADOS } from "@/lib/challenges/videos/nomada-digital";

// ══════════════════════════════════════════════════════════
//  Challenge 39 · Nómada digital legal: visado, seguro y fiscalidad
//  Versión PRO · 25 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/nomada-digital.ts: los instantes de aquí van atados
//  a esos subtítulos.
//
//  Caso inventado: Noa Ibarra y la empresa ficticia Lumbre Studio. Los datos
//  de visados, seguros y salarios mínimos son los publicados por cada fuente
//  oficial o herramienta (comprobados el 4-12-2026); las puntuaciones de las
//  ciudades son juicios del caso, no datos de mercado.
// ══════════════════════════════════════════════════════════

const C = "#0891b2";
const C_DARK = "#0e5f75";
const XL = "#107c41";
const INPUT_BG = "#fff4dc";
const CALC_BG = "#f3f2f8";
const GMAIL = "#c5221f";
const NOMADS = "#ff4742";

const NOA = { ini: "NI", col: "#0e7490" };

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

const TABS = ["Instrucciones", "Supuestos", "Visados", "Destinos", "Días", "Seguros", "Checklist", "Fuentes"];

// ── Hoja de cálculo ───────────────────────────────────────
function SheetShell({ active, cell, formula, children }: { active: string; cell: string; formula: ReactNode; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={22} />
        <b>comparador-destinos-nomada.xlsx</b>
        <span style={{ marginLeft: 18, display: "flex", gap: 14, opacity: 0.9, fontSize: 12 }}>
          {["Archivo", "Editar", "Ver", "Insertar", "Formato", "Datos"].map((x) => (
            <span key={x}>{x}</span>
          ))}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", borderBottom: `1px solid ${LINE}`, height: 32, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12 }}>
        <span style={{ width: 70, textAlign: "center", borderRight: `1px solid ${LINE}`, lineHeight: "32px", fontWeight: 700 }}>{cell}</span>
        <span style={{ width: 36, textAlign: "center", color: MUTED, fontStyle: "italic" }}>fx</span>
        <span style={{ flex: 1, minWidth: 0, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", paddingRight: 10 }}>{formula}</span>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden", background: "#fff" }}>{children}</div>
      <div style={{ display: "flex", gap: 2, padding: "0 10px", height: 30, alignItems: "stretch", background: "#f6f6f8", borderTop: `1px solid ${LINE}`, fontSize: 11.5 }}>
        {TABS.map((x) => (
          <span key={x} style={{ padding: "0 11px", display: "flex", alignItems: "center", fontWeight: x === active ? 800 : 500, color: x === active ? XL : MUTED, background: x === active ? "#fff" : undefined, borderBottom: x === active ? `3px solid ${XL}` : undefined }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Una fila de etiqueta + valor de la pestaña Supuestos. */
function KV({ r, k, v, input, on, calc }: { r: number; k: ReactNode; v: ReactNode; input?: boolean; on?: boolean; calc?: boolean }) {
  return (
    <div style={{ display: "contents" }}>
      <span style={{ height: 27, display: "grid", placeItems: "center", color: "#9a96ad", background: "#faf9fd", borderBottom: `1px solid ${LINE}` }}>{r}</span>
      <span style={{ height: 27, display: "flex", alignItems: "center", padding: "0 10px", borderBottom: `1px solid ${LINE}`, background: on ? "#fffaf0" : undefined }}>{k}</span>
      <span style={{ height: 27, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 10px", borderBottom: `1px solid ${LINE}`, background: input ? INPUT_BG : calc ? CALC_BG : "#fff", fontWeight: 700, boxShadow: on ? "inset 0 0 0 2px #e08a00" : undefined }}>{v}</span>
    </div>
  );
}

/** Ventana de Gmail para redactar. */
function Compose({ to, subject, body, sent }: { to: string; subject: string; body: ReactNode; sent?: boolean }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f6f8fc", color: "#1f1f1f", fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 18px" }}>
        <Glyph k="mail" size={26} />
        <b style={{ fontSize: 17, color: "#444" }}>Gmail</b>
        <span style={{ marginLeft: 30, flex: 1, maxWidth: 520, padding: "9px 16px", borderRadius: 999, background: "#e9eef6", color: "#5f6368" }}>⌕ Buscar en el correo</span>
      </div>
      <div style={{ position: "absolute", left: 18, top: 60, width: 170, display: "grid", gap: 8, fontSize: 13 }}>
        <span style={{ padding: "14px 18px", borderRadius: 16, background: "#c2e7ff", fontWeight: 700 }}>✎ Redactar</span>
        {["Recibidos", "Destacados", "Enviados", "Borradores"].map((x) => (
          <span key={x} style={{ padding: "6px 18px", borderRadius: 999, background: x === "Enviados" && sent ? "#d3e3fd" : undefined, fontWeight: x === "Enviados" && sent ? 700 : 400 }}>
            {x}
          </span>
        ))}
      </div>
      <div style={{ position: "absolute", left: 210, right: 20, top: 60, bottom: 14, background: "#fff", borderRadius: 14, boxShadow: "0 4px 20px rgba(0,0,0,.12)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "10px 16px", background: "#f2f6fc", fontWeight: 700, display: "flex" }}>
          Mensaje nuevo <span style={{ marginLeft: "auto", color: "#5f6368" }}>_ ⤢ ✕</span>
        </div>
        <div style={{ padding: "8px 16px", borderBottom: "1px solid #eee" }}>
          <span style={{ color: "#5f6368" }}>Para </span>
          {to}
        </div>
        <div style={{ padding: "8px 16px", borderBottom: "1px solid #eee", fontWeight: 600 }}>{subject}</div>
        <div style={{ flex: 1, padding: "12px 16px", lineHeight: 1.5, whiteSpace: "pre-wrap", overflow: "hidden", fontSize: 13 }}>{body}</div>
        <div style={{ padding: "10px 16px", display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ padding: "9px 22px", borderRadius: 999, background: "#0b57d0", color: "#fff", fontWeight: 700 }}>Enviar</span>
          <span style={{ color: "#5f6368" }}>A ▾ 📎 🔗</span>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Nómada digital legal: visado, seguro y fiscalidad" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 250, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  const head = (bg: string, k: GlyphKind, label: string, right?: ReactNode) => (
    <div style={{ padding: "10px 16px", background: bg, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
      <Glyph k={k} size={20} />
      <b>{label}</b>
      <span style={{ marginLeft: "auto", fontSize: 13 }}>{right}</span>
    </div>
  );
  const pctES = inn(t, 6000, 2500);
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t < 5500)}>
        {head(XL, "sheets", "Destinos · puntuación ponderada", "6 ciudades")}
        {DESTINOS.slice(0, 5).map((d, i) => (
          <div key={d.ciudad} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 16px", borderBottom: `1px solid ${LINE}`, background: i === 0 ? "#effaf7" : "#fff", ...rise(inn(t, 400 + i * 300, 400), 8) }}>
            <b style={{ width: 22, color: MUTED }}>{i + 1}</b>
            <span style={{ width: 110, fontWeight: 700 }}>{d.ciudad}</span>
            <span style={{ flex: 1, height: 10, borderRadius: 5, background: "#eef0f4", overflow: "hidden" }}>
              <i style={{ display: "block", height: "100%", width: `${d.total * inn(t, 600 + i * 300, 900)}%`, background: i === 0 ? OK : C }} />
            </span>
            <b style={{ width: 34, textAlign: "right" }}>{count(t, 600 + i * 300, 1600 + i * 300, 0, d.total)}</b>
            {i === 0 && <Tag tone="ok">✓ Elegido</Tag>}
          </div>
        ))}
      </div>
      <div style={box(660, 40, 5300, t >= 5500 && t < 11000)}>
        {head(C_DARK, "calendar", "Días 2027 · residencia fiscal")}
        <div style={{ display: "flex", alignItems: "center", gap: 24, padding: "18px 24px" }}>
          <Donut size={150} parts={[{ v: 215 * pctES, c: C }, { v: 150 * pctES, c: "#ffb547" }]} total={365}>
            <b style={{ fontSize: 34 }}>{count(t, 6000, 8500, 0, 215)}</b>
            <small style={{ display: "block", color: MUTED }}>días en España</small>
          </Donut>
          <div style={{ display: "grid", gap: 10, fontSize: 14 }}>
            <span>
              <i style={{ display: "inline-block", width: 12, height: 12, borderRadius: 3, background: C, marginRight: 8 }} />
              España: <b>215</b>
            </span>
            <span>
              <i style={{ display: "inline-block", width: 12, height: 12, borderRadius: 3, background: "#ffb547", marginRight: 8 }} />
              Portugal: <b>150</b>
            </span>
            <span style={{ ...pop(inn(t, 8800, 500)) }}>
              <Tag tone="ok">✓ más de 183 · sigue residente en España</Tag>
            </span>
          </div>
        </div>
      </div>
      <div style={box(60, 310, 10800, t >= 11000 && t < 16000)}>
        {head("#5b4bf5", "shield", "Seguro de salud")}
        <div style={{ padding: "16px 20px", display: "grid", gap: 10 }}>
          {SEGUROS.slice(0, 3).map((s, i) => (
            <div key={s.n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 10, border: `2px solid ${s.pick && t > 13000 ? OK : LINE}`, background: s.pick && t > 13000 ? "#effaf7" : "#fff", ...rise(inn(t, 11200 + i * 350, 400), 8) }}>
              <b style={{ flex: 1 }}>{s.n}</b>
              <span style={{ color: MUTED, fontSize: 13 }}>{s.precio}</span>
              {s.pick && t > 13000 && <Tag tone="ok">✓ Elegido</Tag>}
            </div>
          ))}
        </div>
      </div>
      <div style={box(660, 310, 15800, t >= 16000)}>
        {head("#444", "mail", "Propuesta a Lumbre Studio")}
        <div style={{ padding: "14px 20px", fontSize: 13.5, lineHeight: 1.5 }}>
          <b>Propuesta: trabajar desde Lisboa del 1 de febrero al 30 de junio de 2027</b>
          <div style={{ color: MUTED, marginTop: 6 }}>Horario · residencia fiscal · A1 · funciones · seguridad · adenda</div>
          <div style={{ marginTop: 14, display: "flex", gap: 8, ...pop(inn(t, 17200, 500)) }}>
            <Tag tone="ok">✓ Enviado</Tag>
            <Tag tone="info">Checklist de 90 días · D-90 → D+30</Tag>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 290, top: 590, width: 700, padding: "12px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 21, textAlign: "center", ...pop(inn(t, 19000, 600)) }}>En regla, y con tu empresa de tu lado.</div>
    </div>
  );
}

// ── 03 · Comparativa de herramientas ──────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const JOBS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Comparar destinos",
    at: 4500,
    pickAt: 7500,
    opts: [
      { k: "nomads", name: "Nomads.com", plan: "Gratis limitado · pago único" },
      { k: "numbeo", name: "Numbeo", plan: "Gratis" },
      { k: "eu", name: "Tu Europa (UE)", plan: "Gratis · oficial" },
    ],
    reason: "Filtra por visado de trabajo remoto y por tu pasaporte.",
  },
  {
    job: "Seguro de salud",
    at: 10000,
    pickAt: 13000,
    opts: [
      { k: "genki", name: "Genki Traveler", plan: "Desde 52,50 €/mes" },
      { k: "safetywing", name: "SafetyWing Essential", plan: "62,72 $ / 4 semanas" },
      { k: "shield", name: "Seguro español sin copagos", plan: "Presupuesto" },
    ],
    reason: "En euros, por meses y con franquicia a elegir.",
  },
  {
    job: "Contar tus días",
    at: 15500,
    pickAt: 18000,
    opts: [
      { k: "sheets", name: "Google Sheets + kit", plan: "Gratis" },
      { k: "calendar", name: "Calculadora UE 90/180", plan: "Gratis · oficial" },
      { k: "excel", name: "Excel para la web", plan: "Gratis" },
    ],
    reason: "Suma todos tus viajes del año y avisa en rojo.",
  },
  {
    job: "Si te mudas: EOR",
    at: 20500,
    pickAt: 23000,
    opts: [
      { k: "deel", name: "Deel", plan: "Lo contrata la empresa" },
      { k: "remote", name: "Remote", plan: "Lo contrata la empresa" },
      { k: "oyster", name: "Oyster", plan: "Lo contrata la empresa" },
    ],
    reason: "Guías por país para enviar a RR. HH. con tu propuesta.",
  },
];

function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        4 trabajos · 3 candidatas · <em>elegimos la mejor</em>
      </h2>
      {JOBS.map((j, ji) => (
        <div key={j.job} style={{ ...panel, left: 40 + ji * 302, top: 150, width: 288, height: 430, padding: 16, ...rise(inn(t, j.at - 300, 500), 20), opacity: t < j.at - 300 ? 0.12 : 1 }}>
          <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>TRABAJO {ji + 1}</small>
          <b style={{ display: "block", fontSize: 19, margin: "4px 0 12px" }}>{j.job}</b>
          <div style={{ display: "grid", gap: 8 }}>
            {j.opts.map((o, oi) => {
              const picked = t >= j.pickAt && oi === 0;
              const dim = t >= j.pickAt && oi > 0;
              return (
                <div key={o.name} style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 10px", borderRadius: 12, border: `2px solid ${picked ? OK : LINE}`, background: picked ? "#effaf7" : "#fff", opacity: dim ? 0.55 : 1, ...rise(inn(t, j.at + oi * 400, 400), 10) }}>
                  <Glyph k={o.k} size={32} />
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ fontSize: 14 }}>{o.name}</b>
                    <br />
                    <small style={{ color: MUTED }}>{o.plan}</small>
                  </span>
                  {picked && <Tag tone="ok">✓</Tag>}
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 14, padding: "12px 14px", borderRadius: 12, background: "#f6f5fb", fontSize: 13.5, lineHeight: 1.4, ...rise(inn(t, j.pickAt + 300, 500), 8) }}>
            <b>Por qué gana: </b>
            {j.reason}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── 04 · El caso ──────────────────────────────────────────
const MESES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
const DIAS_MES = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function YearBar({ t, at, away, extra }: { t: number; at: number; away: number[]; extra?: { m: number; from: number; to: number; on: number } }) {
  return (
    <div style={{ display: "flex", gap: 4, alignItems: "flex-end" }}>
      {MESES.map((m, i) => {
        const p = inn(t, at + i * 90, 300);
        const isAway = away.includes(i);
        return (
          <div key={m} style={{ flex: DIAS_MES[i], textAlign: "center", opacity: p }}>
            <div style={{ height: 38, borderRadius: 6, background: isAway ? "#ffb547" : C, position: "relative", overflow: "hidden" }}>
              {extra && extra.m === i && <i style={{ position: "absolute", left: `${(extra.from / DIAS_MES[i]) * 100}%`, width: `${((extra.to - extra.from) / DIAS_MES[i]) * 100 * extra.on}%`, top: 0, bottom: 0, background: "#e4462f" }} />}
            </div>
            <small style={{ color: MUTED, fontSize: 11.5 }}>{m}</small>
          </div>
        );
      })}
    </div>
  );
}

function Caso({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 80, top: 60, width: 520, padding: 26, ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>CASO DE EJEMPLO (INVENTADO)</small>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 14 }}>
          <Avatar p={NOA} size={72} />
          <div>
            <b style={{ fontSize: 26 }}>{CASO.nombre}</b>
            <div style={{ color: MUTED, fontSize: 15 }}>
              {CASO.rol} · {CASO.empresa} · {CASO.base}
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gap: 10, marginTop: 20, fontSize: 15 }}>
          {[
            ["Pasaporte", "Español (UE)", 5000],
            ["Empleo", "Indefinido, nómina en España", 5600],
            ["Ingresos", "46.000 € brutos/año", 6200],
            ["Plan", "01/02/2027 → 30/06/2027", 6800],
          ].map(([k, v, at]) => (
            <div key={k as string} style={{ display: "flex", gap: 12, padding: "9px 12px", borderRadius: 10, background: "#f6f5fb", ...rise(inn(t, at as number, 400), 8) }}>
              <b style={{ width: 90, color: C_DARK }}>{k}</b>
              <span>{v}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 640, top: 60, width: 560, padding: 24, ...rise(inn(t, 9800, 600), 24) }}>
        <b style={{ fontSize: 18 }}>2027, día a día</b>
        <div style={{ marginTop: 16 }}>
          <YearBar t={t} at={10200} away={[1, 2, 3, 4, 5]} />
        </div>
        <div style={{ display: "flex", gap: 28, marginTop: 18 }}>
          <div>
            <b style={{ fontSize: 44, color: "#d48806" }}>{count(t, 10800, 12500, 0, 150)}</b>
            <div style={{ color: MUTED }}>días fuera</div>
          </div>
          <div>
            <b style={{ fontSize: 44, color: C }}>{count(t, 10800, 12500, 0, 215)}</b>
            <div style={{ color: MUTED }}>días en España</div>
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 640, top: 330, width: 560, padding: "18px 22px", background: "#fff8e6", border: "1px solid #f5d38a", ...rise(inn(t, 14500, 600), 16) }}>
        <b style={{ color: "#8a5a00" }}>Información general, no asesoramiento</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45, color: "#5c4a1e" }}>Visados, impuestos y Seguridad Social cambian cada año y dependen de tu caso. Usa el kit para preparar la consulta con un consulado y una asesoría.</p>
      </div>
    </div>
  );
}

// ── 05 · Enlaces y cuentas ────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number; paid?: boolean }[] = [
    { k: "nomads", name: "Nomads.com", url: "nomads.com/?join=nomads", plan: "Gratis limitado", at: 3500 },
    { k: "genki", name: "Genki · cotizador", url: "consultation.genki.world", plan: "Sólo ver precio", at: 8000, paid: true },
    { k: "safetywing", name: "SafetyWing · Essential", url: "safetywing.com/nomad-insurance", plan: "Sólo ver precio", at: 10000, paid: true },
    { k: "calendar", name: "Calculadora 90/180 de la UE", url: "home-affairs.ec.europa.eu › short-stay-calculator", plan: "Gratis · oficial", at: 13000 },
    { k: "sheets", name: "Google Sheets", url: "docs.google.com/spreadsheets", plan: "Gratis", at: 16500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 820, height: 560, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>PREPARACIÓN · ENLACES Y CUENTAS</small>
        <h3 style={{ margin: "6px 0 16px", fontSize: 28, letterSpacing: "-0.02em" }}>Abre estas pestañas</h3>
        <div style={{ display: "grid", gap: 12 }}>
          {rows.map((r, i) => {
            const done = t > r.at + 800;
            return (
              <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "11px 16px", borderRadius: 14, border: `1px solid ${t >= r.at && t < r.at + 2500 ? "#ffb547" : LINE}`, background: done ? "#f4fbf9" : "#fff", ...rise(inn(t, 400 + i * 250, 400), 10) }}>
                <span style={{ width: 26, height: 26, borderRadius: 8, border: `2px solid ${done ? OK : "#cfcbe3"}`, background: done ? OK : "#fff", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{done ? "✓" : ""}</span>
                <Glyph k={r.k} size={36} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ fontSize: 16 }}>{r.name}</b>
                  <br />
                  <code style={{ fontSize: 13, color: C_DARK }}>{r.url}</code>
                </span>
                <Tag tone={r.paid ? "warn" : "ok"}>{r.plan}</Tag>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 910, top: 140, width: 310, padding: 20, ...pop(inn(t, 9000, 500)) }}>
        <b style={{ fontSize: 16 }}>No contrates todavía</b>
        <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Primero eliges destino y fechas. El seguro empieza el día de salida, no hoy.</p>
      </div>
      <Cursor
        t={t}
        path={[
          [2800, [700, 680]],
          [3400, [560, 225]],
          [7800, [560, 300]],
          [9800, [560, 375]],
          [12800, [560, 450]],
          [16300, [560, 525]],
          [18500, [700, 680]],
        ]}
        clicks={[3500, 8000, 10000, 13000, 16500]}
      />
    </div>
  );
}

// ── 06 · El kit ───────────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "comparador-destinos-nomada.xlsx", use: "Pesos, visados, destinos, días, seguros y checklist. 8 pestañas.", at: 3500 },
  { ext: "DOCX", color: "#2b579a", file: "guia-visados-fiscalidad-nomada.docx", use: "Visados, 183 días, convenios, A1, TSE y EOR, con fuentes.", at: 9000 },
  { ext: "CSV", color: "#00897b", file: "checklist-90-dias-mudanza.csv", use: "De D-90 a D+30, listo para Notion.", at: 13500 },
  { ext: "CSV", color: "#5b4bf5", file: "comparativa-seguros-nomada.csv", use: "Precio, límite y si vale para el visado español.", at: 14500 },
  { ext: "MD", color: "#3d3950", file: "propuesta-empresa-y-prompts.md", use: "La propuesta, la adenda y 4 prompts.", at: 15500 },
  { ext: "PNG", color: C, file: "solape-horario-destinos.png", use: "Horas de solape con tu empresa, invierno y verano.", at: 16500 },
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
              <span style={{ display: "inline-block", marginTop: 10, color: C_DARK, fontWeight: 700, fontSize: 13 }}>↓ Descargar</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── 07 · Supuestos ────────────────────────────────────────
function Supuestos({ t }: SceneProps) {
  const ing = t < 6000 ? typed("46000", t, 5200, 8) || "" : "46000";
  const weights = PESOS.map((p, i) => ({ ...p, v: t < 15000 ? 0 : count(t, 15000 + i * 350, 15600 + i * 350, 0, p.w) }));
  const sum = weights.reduce((a, w) => a + w.v, 0);
  const cell = t < 5000 ? "C5" : t < 10500 ? "C6" : t < 15000 ? "C9" : "C14";
  const fx = t < 5000 ? "UE" : t < 10500 ? (t < 7600 ? ing : "=C6/12 → 3.833 €/mes") : t < 15000 ? "9" : "=SUMA(C14:C20)";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={760} h={630} url="comparador-destinos-nomada.xlsx · Supuestos" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Supuestos" cell={cell} formula={fx}>
          <div style={{ display: "grid", gridTemplateColumns: "34px 400px 1fr", fontSize: 13 }}>
            <KV r={4} k={<b style={{ color: C_DARK }}>Tú</b>} v="" />
            <KV r={5} k="Pasaporte (UE / No UE)" v={t < 3800 ? "" : "UE"} input on={t >= 3500 && t < 5000} />
            <KV r={6} k="Ingresos brutos al año (€)" v={ing ? es(Number(ing)) : ""} input on={t >= 5000 && t < 7600} />
            <KV r={7} k="Ingresos al mes (12 pagas)" v={t > 7600 ? "3.833 €" : ""} calc on={t >= 7600 && t < 10500} />
            <KV r={8} k={<b style={{ color: C_DARK }}>Tu empresa</b>} v="" />
            <KV r={9} k="Empresa: inicio y fin (hora de su huso)" v={t > 11000 ? "9:00 – 18:00" : ""} input on={t >= 10500 && t < 15000} />
            <KV r={10} k="Huso de la empresa (UTC)" v={t > 12200 ? "+1 (Madrid)" : ""} input on={t >= 10500 && t < 15000} />
            <KV r={11} k="Tu jornada en destino (hora local)" v={t > 13200 ? "9:00 – 18:00" : ""} input on={t >= 10500 && t < 15000} />
            <KV r={12} k="Salida · vuelta" v="01/02/2027 · 30/06/2027" input />
            <KV r={13} k={<b style={{ color: C_DARK }}>Pesos (suman 100)</b>} v="" />
            {weights.map((w, i) => (
              <KV key={w.k} r={14 + i} k={`${w.k} · ${w.nota}`} v={t < 15000 ? "" : w.v} input on={t >= 15000 + i * 350 && t < 15700 + i * 350} />
            ))}
            <KV r={21} k="Suma de pesos" v={<span style={{ color: sum === 100 ? OK : BAD }}>{t < 15000 ? "" : `${sum} ${sum === 100 ? "✓" : ""}`}</span>} calc on={t > 20000} />
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 70, width: 370, padding: 22, ...rise(inn(t, 15000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Los pesos de Noa</b>
        <div style={{ display: "flex", height: 40, borderRadius: 8, overflow: "hidden", marginTop: 14 }}>
          {weights.map((w, i) => (
            <span key={w.k} title={w.k} style={{ flex: Math.max(w.v, 0.001), background: ["#0e7490", "#14b8a6", "#ffb547", "#5b4bf5", "#e4462f", "#64748b", "#a855f7"][i], color: "#fff", fontSize: 11, fontWeight: 800, display: "grid", placeItems: "center", overflow: "hidden" }}>
              {w.v >= 10 ? w.v : ""}
            </span>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 12, fontSize: 13 }}>
          {weights.map((w, i) => (
            <span key={w.k} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <i style={{ width: 10, height: 10, borderRadius: 3, background: ["#0e7490", "#14b8a6", "#ffb547", "#5b4bf5", "#e4462f", "#64748b", "#a855f7"][i] }} />
              {w.k} <b style={{ marginLeft: "auto" }}>{w.v}</b>
            </span>
          ))}
        </div>
        <p style={{ margin: "14px 0 0", fontSize: 13.5, color: "#3d3950", lineHeight: 1.45, ...rise(inn(t, 17500, 400), 6) }}>Legal + Horario = <b>45</b>. Si un criterio te puede descartar un país, súbele el peso.</p>
      </div>
      <Turn t={t} at={20500} min={3} />
    </div>
  );
}

// ── 08 · ¿Pasaporte de la UE? ─────────────────────────────
function UeONo({ t }: SceneProps) {
  const node = (x: number, y: number, w: number, at: number, bg: string, children: ReactNode, color = "#fff"): ReactNode => (
    <div style={{ position: "absolute", left: x, top: y, width: w, padding: "16px 20px", borderRadius: 18, background: bg, color, boxShadow: "0 20px 50px rgba(0,0,0,.3)", ...pop(inn(t, at, 600)) }}>{children}</div>
  );
  const line = (d: string, at: number, color: string) => <path d={d} stroke={color} strokeWidth={3} fill="none" strokeDasharray="600" strokeDashoffset={600 * (1 - inn(t, at, 900))} />;
  return (
    <div className="axr-vs axr-vs--dark">
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }} aria-hidden>
        {line("M640 170 C 640 230, 330 220, 330 280", 4600, "#5eead4")}
        {line("M640 170 C 640 230, 950 220, 950 280", 15600, "#ffb547")}
        {line("M330 400 L330 470", 10600, "#5eead4")}
      </svg>
      {node(430, 60, 420, 0, "#fff", (
        <div style={{ textAlign: "center" }}>
          <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>LA PRIMERA PREGUNTA</small>
          <b style={{ display: "block", fontSize: 26, marginTop: 4 }}>¿Tienes pasaporte de la UE?</b>
        </div>
      ), INK)}
      {node(110, 280, 440, 5000, "#0f766e", (
        <>
          <b style={{ fontSize: 15, opacity: 0.85 }}>SÍ · y vas a otro país de la UE</b>
          <div style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>Libre circulación</div>
          <div style={{ fontSize: 15, marginTop: 6, lineHeight: 1.4 }}>No necesitas visado de nómada. Los visados de Portugal, Croacia, Estonia o Malta son para quien no es de la UE.</div>
        </>
      ))}
      {node(110, 470, 440, 11000, "#fff", (
        <>
          <b style={{ color: "#0f766e" }}>A partir de 3 meses</b>
          <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.4 }}>Te registras como ciudadano/a de la UE en el país (en Portugal, en la Câmara Municipal). Pide la lista de papeles en el portal Tu Europa.</div>
        </>
      ), INK)}
      {node(730, 280, 440, 16000, "#b45309", (
        <>
          <b style={{ fontSize: 15, opacity: 0.85 }}>NO · o vas fuera de la UE</b>
          <div style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>Necesitas visado</div>
          <div style={{ fontSize: 15, marginTop: 6, lineHeight: 1.4 }}>El de nómada digital o teletrabajo del país, con su umbral de ingresos. Lo vemos en la tabla.</div>
        </>
      ))}
      {node(730, 470, 440, 20500, "#fdecea", (
        <>
          <b style={{ color: "#b3261e" }}>⚠ Visado de turista ≠ permiso para trabajar</b>
          <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.4, color: "#5c1d18" }}>En muchos países, trabajar en remoto como turista es una zona gris. Si la norma no lo dice, pregúntalo al consulado.</div>
        </>
      ), INK)}
      <div style={{ position: "absolute", left: 60, top: 640, color: "#b9b2ff", fontSize: 14, opacity: inn(t, 6000, 600) }}>Noa: pasaporte español → Lisboa, Split, Tallin y La Valeta sin visado.</div>
    </div>
  );
}

// ── 09 · Tabla de visados ─────────────────────────────────
function VisadosTabla({ t }: SceneProps) {
  const hlAt: Record<string, [number, number]> = { Portugal: [5000, 10000], Croacia: [10000, 15000], Estonia: [15000, 20000], Colombia: [20000, 24500], Tailandia: [20000, 24500] };
  const rows = VISADOS.map((v) => [
    <b key="p">{v.pais}</b>,
    <span key="n" style={{ whiteSpace: "normal", lineHeight: 1.25 }}>{v.nombre}</span>,
    <span key="u" style={{ whiteSpace: "normal", lineHeight: 1.25, fontWeight: 700 }}>{v.umbral}</span>,
    <span key="d" style={{ whiteSpace: "normal", lineHeight: 1.25 }}>{v.dura}</span>,
    <span key="f" style={{ color: "#1a73e8", whiteSpace: "normal", lineHeight: 1.25 }}>{v.fuente}</span>,
  ]);
  const hl = VISADOS.map((v, i) => {
    const w = hlAt[v.pais];
    return w && t >= w[0] && t < w[1] ? i : -1;
  }).filter((i) => i >= 0);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={575} url="comparador-destinos-nomada.xlsx · Visados" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Visados" cell={hl.length ? `D${5 + hl[0]}` : "A4"} formula={hl.length ? VISADOS[hl[0]].umbral : "Visados de nómada digital · comprobado el 04/12/2026"}>
          <Grid
            t={t}
            at={800}
            every={250}
            rowH={56}
            font={13}
            numbers
            firstRow={5}
            hl={hl}
            cols={[
              { h: "País", w: 110 },
              { h: "Visado", w: 250 },
              { h: "Ingresos mínimos", w: 300 },
              { h: "Duración", w: 240 },
              { h: "Fuente oficial", w: 230 },
            ]}
            rows={rows}
          />
        </SheetShell>
      </AppWindow>
      <Rule t={t} at={24500} until={28000} label="Ojo" style={{ left: 240, top: 612, width: 800 }}>
        Los umbrales cambian cada año con el salario mínimo. Ábrelo en la fuente oficial antes de pedir nada.
      </Rule>
    </div>
  );
}

// ── 10 · El visado de España ──────────────────────────────
function VisadoEspana({ t }: SceneProps) {
  const reqs: { at: number; k: string; v: string; trap?: boolean }[] = [
    { at: 6000, k: "Ingresos", v: "200 % del SMI · 34.188 €/año en 2026" },
    { at: 12000, k: "Relación", v: "≥ 3 meses con empresa o clientes de fuera de España" },
    { at: 13600, k: "Empresa", v: "Actividad real desde hace ≥ 1 año" },
    { at: 15000, k: "Perfil", v: "Título universitario, FP o escuela de negocios, o ≥ 3 años de experiencia" },
    { at: 17500, k: "Seguro", v: "Sin copagos ni carencias, aseguradora autorizada en España", trap: true },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 700, height: 580, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>PARA QUIEN VIENE A ESPAÑA SIN PASAPORTE UE</small>
        <h3 style={{ margin: "6px 0 18px", fontSize: 26, letterSpacing: "-0.02em", lineHeight: 1.2 }}>Visado de teletrabajo de carácter internacional</h3>
        <div style={{ display: "grid", gap: 10 }}>
          {reqs.map((r) => {
            const ok = t > r.at + 600;
            return (
              <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 12, border: `2px solid ${r.trap && ok ? "#e08a00" : ok ? "#bfe7df" : LINE}`, background: r.trap && ok ? "#fff8e6" : "#fff", ...rise(inn(t, r.at, 400), 10) }}>
                <span style={{ width: 28, height: 28, borderRadius: "50%", background: ok ? (r.trap ? "#e08a00" : OK) : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, flex: "none" }}>{r.trap ? "!" : "✓"}</span>
                <b style={{ width: 86 }}>{r.k}</b>
                <span style={{ fontSize: 14.5, lineHeight: 1.35 }}>{r.v}</span>
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 16, ...rise(inn(t, 3000, 500), 8) }}>
          <Tag tone="info">Desde el consulado: visado de hasta 1 año</Tag>
          <Tag tone="info">Desde España: residencia de 3 años (UGE, 20 días)</Tag>
        </div>
      </div>
      <div style={{ ...panel, left: 800, top: 50, width: 420, padding: 24, ...rise(inn(t, 6000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>El cálculo del umbral</b>
        <div style={{ display: "grid", gap: 8, marginTop: 14, fontSize: 15, fontVariantNumeric: "tabular-nums" }}>
          <span>SMI 2026: 1.221 € × 14 = <b>17.094 €/año</b></span>
          <span style={{ opacity: inn(t, 7500, 400) }}>× 200 % = <b style={{ color: C_DARK, fontSize: 22 }}>{es(count(t, 7500, 9500, 0, 34188))} €/año</b></span>
          <span style={{ opacity: inn(t, 9500, 400), color: MUTED }}>≈ 2.849 €/mes en 12 meses</span>
          <span style={{ opacity: inn(t, 10200, 400), color: MUTED, fontSize: 13.5 }}>+ 75 % del SMI por el primer familiar y 25 % por cada uno más</span>
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED }}>Fuente: RD 126/2026 (BOE). En 2027 rige el SMI del RD 1013/2026: recalcula.</small>
      </div>
      <div style={{ ...panel, left: 800, top: 380, width: 420, padding: 22, background: "#fff8e6", border: "1px solid #f5d38a", ...pop(inn(t, 17800, 500)) }}>
        <b style={{ color: "#8a5a00", fontSize: 16 }}>La trampa del seguro</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#5c4a1e" }}>Los seguros de viaje no valen. Comprueba que la aseguradora está en el registro de la DGSFP y que la póliza dice «sin copagos ni carencias».</p>
      </div>
      <Turn t={t} at={22000} min={4} />
    </div>
  );
}

// ── 11 · Nomads.com ───────────────────────────────────────
function Nomads({ t }: SceneProps) {
  const chips = [
    { k: "Remote work visa", at: 4800 },
    { k: "Fast internet", at: 6200 },
    { k: "Coste: medio", at: 7400 },
    { k: "Visa free for: 🇪🇸", at: 8400 },
  ];
  const cities = DESTINOS.map((d, i) => ({ ...d, at: 9000 + i * 250 }));
  const scoreRows: [string, number, number][] = [
    ["Coste", 3, 15600],
    ["Internet", 4, 16600],
    ["Vida", 5, 17600],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={850} h={620} url="nomads.com" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#111", fontSize: 13 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 18px", borderBottom: "1px solid #eee" }}>
            <Glyph k="nomads" size={26} />
            <b style={{ fontSize: 17 }}>Nomads.com</b>
            <span style={{ marginLeft: 20, flex: 1, padding: "8px 14px", borderRadius: 999, background: "#f3f3f3", color: "#777" }}>⌕ Search cities…</span>
            <span style={{ padding: "6px 12px", borderRadius: 999, background: NOMADS, color: "#fff", fontWeight: 700 }}>Noa · free</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, padding: "12px 18px" }}>
            {chips.map((c) => {
              const on = t >= c.at;
              return (
                <span key={c.k} style={{ padding: "6px 12px", borderRadius: 999, border: `1px solid ${on ? NOMADS : "#ddd"}`, background: on ? "#fff0ef" : "#fff", color: on ? NOMADS : "#444", fontWeight: 700, ...pop(on ? 1 : 0.8) }}>
                  {on ? "✓ " : ""}
                  {c.k}
                </span>
              );
            })}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, padding: "4px 18px" }}>
            {cities.map((c, i) => (
              <div key={c.ciudad} style={{ height: 196, borderRadius: 14, overflow: "hidden", position: "relative", background: `linear-gradient(160deg, ${["#0e7490", "#2563eb", "#475569", "#b45309", "#15803d", "#a21caf"][i]}, #111)`, color: "#fff", ...rise(inn(t, c.at, 400), 10), boxShadow: i === 0 && t > 10500 ? "0 0 0 3px #ffb547" : undefined }}>
                <div style={{ position: "absolute", left: 14, top: 12 }}>
                  <b style={{ fontSize: 18 }}>{c.ciudad}</b>
                  <div style={{ fontSize: 12, opacity: 0.85 }}>{c.pais}</div>
                </div>
                <div style={{ position: "absolute", left: 14, right: 14, bottom: 14, display: "grid", gap: 6, fontSize: 11.5 }}>
                  {["Coste", "Internet", "Vida"].map((k) => (
                    <span key={k} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 54 }}>{k}</span>
                      <i style={{ flex: 1, height: 6, borderRadius: 3, background: "rgba(255,255,255,.25)", overflow: "hidden" }}>
                        <i style={{ display: "block", height: "100%", width: `${40 + ((i * 17 + k.length * 9) % 50)}%`, background: "#fff" }} />
                      </i>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 920, top: 90, width: 310, padding: 22, ...rise(inn(t, 10000, 500), 16) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>PUNTUACIÓN DE NOA · 1 A 5</small>
        <b style={{ display: "block", fontSize: 22, margin: "6px 0 12px" }}>Lisboa</b>
        {scoreRows.map(([k, v, at]) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: `1px solid ${LINE}` }}>
            <span style={{ width: 80 }}>{k}</span>
            <span style={{ display: "flex", gap: 4 }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <i key={n} style={{ width: 18, height: 18, borderRadius: 5, background: t >= at && n <= v ? C : "#e6e4ee" }} />
              ))}
            </span>
            <b style={{ marginLeft: "auto" }}>{t >= at ? v : "–"}</b>
          </div>
        ))}
        <p style={{ margin: "12px 0 0", fontSize: 13, color: MUTED, lineHeight: 1.4 }}>Es su juicio a partir de la ficha. No copies cifras de coste a la hoja: cambian cada mes.</p>
      </div>
      <Cursor
        t={t}
        path={[
          [4000, [500, 680]],
          [4700, [150, 120]],
          [6100, [290, 120]],
          [7300, [420, 120]],
          [8300, [560, 120]],
          [10300, [180, 260]],
          [12000, [700, 680]],
        ]}
        clicks={[4800, 6200, 7400, 8400, 10500]}
      />
    </div>
  );
}

// ── 12 · Solape horario ───────────────────────────────────
function Husos({ t }: SceneProps) {
  const summer = t >= 15500;
  const px = (utcH: number) => 260 + utcH * 38;
  const emp = summer ? [7, 16] : [8, 17];
  const rows = DESTINOS.map((d) => {
    const off = summer && d.ue ? d.utc + 1 : d.utc;
    const ini = 9 - off;
    const fin = 18 - off;
    const ov = Math.max(0, Math.min(emp[1], fin) - Math.max(emp[0], ini));
    return { ...d, ini, fin, ov, off };
  });
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Solape con tu equipo · <em>{summer ? "verano" : "invierno"}</em>
      </h2>
      <div style={{ ...panel, left: 40, top: 130, width: 1200, height: 480, padding: 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 18, height: 20 }}>
          {Array.from({ length: 25 }, (_, h) => (
            <small key={h} style={{ position: "absolute", left: px(h) - 8, color: MUTED, fontSize: 11 }}>
              {h % 3 === 0 ? `${h}h` : ""}
            </small>
          ))}
        </div>
        <small style={{ position: "absolute", left: 24, top: 18, color: MUTED, fontWeight: 700 }}>Hora UTC →</small>
        <div style={{ position: "absolute", left: 24, top: 50, width: 220, fontWeight: 800, color: C_DARK }}>Lumbre Studio · 9–18 {summer ? "CEST" : "CET"}</div>
        <div style={{ position: "absolute", left: px(emp[0]), width: (emp[1] - emp[0]) * 38, top: 46, height: 26, borderRadius: 6, background: C, transition: "left .4s" }} />
        <div style={{ position: "absolute", left: px(emp[0]), width: (emp[1] - emp[0]) * 38, top: 72, bottom: 10, background: "rgba(8,145,178,.07)", borderLeft: `2px dashed ${C}`, borderRight: `2px dashed ${C}` }} />
        {rows.map((r, i) => {
          const y = 96 + i * 64;
          const p = inn(t, 4500 + i * 300, 500);
          const ovStart = Math.max(emp[0], r.ini);
          const hlRow = (t >= 4500 && t < 10000 && i < 2) || (t >= 10000 && t < 15500 && i >= 4) || (summer && i >= 4);
          return (
            <div key={r.ciudad} style={{ position: "absolute", left: 0, right: 0, top: y, height: 56, opacity: p, background: hlRow ? "#fffaf0" : undefined }}>
              <div style={{ position: "absolute", left: 24, top: 8, width: 220 }}>
                <b>{r.ciudad}</b> <small style={{ color: MUTED }}>UTC{r.off >= 0 ? "+" : ""}{r.off}</small>
                <div style={{ fontSize: 11.5, color: MUTED }}>9–18 hora local</div>
              </div>
              <div style={{ position: "absolute", left: px(Math.max(0, r.ini)), width: (Math.min(24, r.fin) - Math.max(0, r.ini)) * 38 * p, top: 14, height: 24, borderRadius: 6, background: "#e6e4ee" }} />
              {r.ov > 0 && <div style={{ position: "absolute", left: px(ovStart), width: r.ov * 38 * p, top: 14, height: 24, borderRadius: 6, background: r.ov >= 4 ? OK : "#e4462f" }} />}
              <b style={{ position: "absolute", right: 24, top: 12, fontSize: 22, color: r.ov >= 4 ? OK : BAD }}>{r.ov} h</b>
            </div>
          );
        })}
      </div>
      <Rule t={t} at={15500} until={24000} label="Truco" style={{ left: 190, top: 624, width: 900 }}>
        Colombia y Tailandia no cambian la hora: en verano Medellín pierde una hora de solape y Chiang Mai gana una.
      </Rule>
      <div style={{ position: "absolute", left: 60, top: 640, color: "#b9b2ff", fontSize: 14, opacity: inn(t, 10000, 500) * (1 - inn(t, 15300, 300)) }}>
        En la hoja: =MAX(0; MIN(fin_empresa; fin_local) − MAX(inicio_empresa; inicio_local)), todo pasado a UTC
      </div>
    </div>
  );
}

// ── 13 · Puntuación ponderada ─────────────────────────────
const FX_TOTAL = "=SUMAPRODUCTO(F5:L5;$F$3:$L$3)/5";

function Puntuacion({ t }: SceneProps) {
  const sorted = t >= 10000;
  const order = sorted ? [...DESTINOS].sort((a, b) => b.total - a.total) : DESTINOS;
  const choice = "Lisboa · 93: UE, 8 h de solape y sanidad con TSE";
  const cell = t < 5000 ? "F5" : t < 20500 ? "M5" : "C13";
  const fx = t < 5000 ? '=SI(Y(Supuestos!$C$5="UE";D5="Sí");5;N5)' : t < 20500 ? FX_TOTAL : typed(choice, t, 21000, 34);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={560} url="comparador-destinos-nomada.xlsx · Destinos" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Destinos" cell={cell} formula={fx}>
          <div style={{ display: "grid", gridTemplateColumns: `34px 130px 110px 70px ${PESOS.map(() => "92px").join(" ")} 100px`, fontSize: 13 }}>
            <span style={{ height: 30, background: "#faf9fd", borderBottom: `1px solid ${LINE}` }} />
            {["Ciudad", "País", "UE"].map((h) => (
              <span key={h} style={{ height: 30, display: "flex", alignItems: "center", padding: "0 8px", fontWeight: 700, color: MUTED, background: "#f7f6fb", borderBottom: `1px solid ${LINE}` }}>
                {h}
              </span>
            ))}
            {PESOS.map((p) => (
              <span key={p.k} style={{ height: 30, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: MUTED, background: "#f7f6fb", borderBottom: `1px solid ${LINE}` }}>
                {p.k} <small style={{ marginLeft: 4, color: C_DARK }}>{p.w}</small>
              </span>
            ))}
            <span style={{ height: 30, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: INK, background: "#e7f6f3", borderBottom: `1px solid ${LINE}` }}>Total</span>
            {order.map((d, i) => {
              const p = inn(t, 600 + DESTINOS.indexOf(d) * 220, 300);
              const top = i === 0 && sorted;
              return (
                <div key={d.ciudad} style={{ display: "contents" }}>
                  <span style={{ height: 52, display: "grid", placeItems: "center", color: "#9a96ad", background: "#faf9fd", borderBottom: `1px solid ${LINE}`, opacity: p }}>{5 + i}</span>
                  <span style={{ height: 52, display: "flex", alignItems: "center", padding: "0 8px", fontWeight: 700, borderBottom: `1px solid ${LINE}`, opacity: p, background: top ? "#effaf7" : undefined }}>{d.ciudad}</span>
                  <span style={{ height: 52, display: "flex", alignItems: "center", padding: "0 8px", borderBottom: `1px solid ${LINE}`, opacity: p }}>{d.pais}</span>
                  <span style={{ height: 52, display: "flex", alignItems: "center", padding: "0 8px", borderBottom: `1px solid ${LINE}`, opacity: p }}>{d.ue ? "Sí" : "No"}</span>
                  {d.p.map((v, j) => {
                    const auto = j === 0 || j === 2;
                    return (
                      <span key={j} style={{ height: 52, display: "grid", placeItems: "center", borderBottom: `1px solid ${LINE}`, background: auto ? CALC_BG : INPUT_BG, fontWeight: 700, opacity: p, boxShadow: auto && t < 5000 ? "inset 0 0 0 2px #e08a00" : undefined }}>
                        {v}
                      </span>
                    );
                  })}
                  <span style={{ height: 52, display: "grid", placeItems: "center", borderBottom: `1px solid ${LINE}`, fontWeight: 800, fontSize: 18, color: d.total >= 85 ? OK : d.total >= 65 ? "#b45309" : BAD, background: top ? "#effaf7" : "#fff", opacity: p, boxShadow: t >= 5000 && t < 10000 && d.ciudad === "Lisboa" ? "inset 0 0 0 2px #e08a00" : undefined }}>
                    {t < 5000 ? "" : count(t, 5200 + DESTINOS.indexOf(d) * 200, 6800 + DESTINOS.indexOf(d) * 200, 0, d.total)}
                  </span>
                </div>
              );
            })}
          </div>
          <div style={{ position: "absolute", left: 34, right: 0, top: 360, padding: "14px 10px", display: "flex", gap: 12, alignItems: "center", fontSize: 14, borderTop: `1px solid ${LINE}`, opacity: inn(t, 20500, 400) }}>
            <b>Destino elegido:</b>
            <span style={{ flex: 1, padding: "8px 12px", background: INPUT_BG, fontWeight: 700 }}>
              {typed(choice, t, 21000, 34)}
              {t > 21000 && <Caret t={t} />}
            </span>
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ position: "absolute", left: 60, top: 610, display: "flex", gap: 14, fontSize: 13.5, color: "#3d3950", ...rise(inn(t, 1500, 500), 8) }}>
        <span>
          <i style={{ display: "inline-block", width: 14, height: 14, background: CALC_BG, border: "1px solid #ccc", verticalAlign: -2 }} /> Se calcula sola (Legal, Horario)
        </span>
        <span>
          <i style={{ display: "inline-block", width: 14, height: 14, background: INPUT_BG, border: "1px solid #e9c46a", verticalAlign: -2 }} /> Tu nota de 1 a 5
        </span>
      </div>
      <Turn t={t} at={22500} min={6} />
    </div>
  );
}

// ── 14 · La regla de los 183 días ─────────────────────────
function Regla183({ t }: SceneProps) {
  const crit = [
    { at: 0, k: "Más de 183 días", v: "en España durante el año natural" },
    { at: 6000, k: "Centro de intereses", v: "tu núcleo principal de actividades o intereses económicos" },
    { at: 8600, k: "Familia", v: "se presume si tu cónyuge no separado e hijos menores viven aquí" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        ¿Dónde eres <em>residente fiscal</em>?
      </h2>
      {crit.map((c, i) => (
        <div key={c.k} style={{ ...panel, left: 60 + i * 395, top: 140, width: 370, padding: "18px 20px", ...rise(inn(t, c.at + 400, 500), 16) }}>
          <small style={{ color: C, fontWeight: 800 }}>CRITERIO {i + 1}{i === 0 ? "" : " · basta uno"}</small>
          <b style={{ display: "block", fontSize: 20, marginTop: 4 }}>{c.k}</b>
          <div style={{ fontSize: 14.5, color: "#3d3950", marginTop: 4, lineHeight: 1.4 }}>{c.v}</div>
        </div>
      ))}
      <div style={{ ...panel, left: 60, top: 300, width: 1160, padding: "20px 26px", ...rise(inn(t, 12000, 500), 16) }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
          <b style={{ fontSize: 18 }}>2027 de Noa</b>
          <small style={{ color: MUTED }}>Las ausencias esporádicas cuentan como días en España, salvo certificado de residencia fiscal de otro país.</small>
        </div>
        <div style={{ marginTop: 14 }}>
          <YearBar t={t} at={12300} away={[1, 2, 3, 4, 5]} />
        </div>
        <div style={{ position: "relative", height: 56, marginTop: 10 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 22, height: 12, borderRadius: 6, background: "#eef0f4" }} />
          <div style={{ position: "absolute", left: 0, width: `${(215 / 365) * 100 * inn(t, 18500, 1500)}%`, top: 22, height: 12, borderRadius: 6, background: C }} />
          <div style={{ position: "absolute", left: `${(184 / 365) * 100}%`, top: 4, bottom: 0, width: 2, background: BAD }} />
          <small style={{ position: "absolute", left: `calc(${(184 / 365) * 100}% + 6px)`, top: 0, color: BAD, fontWeight: 700 }}>184 días: mínimo para ser residente</small>
          <b style={{ position: "absolute", right: 0, top: 36, color: C_DARK }}>{count(t, 18500, 20000, 0, 215)} días en España ✓</b>
        </div>
      </div>
      <div style={{ ...panel, left: 300, top: 545, width: 680, padding: "14px 20px", background: "#fff8e6", border: "1px solid #f5d38a", ...pop(inn(t, 23500, 500)) }}>
        <b style={{ color: "#8a5a00" }}>Y el otro país también mira:</b> <span style={{ color: "#5c4a1e" }}>en Portugal, tener allí una vivienda que haga suponer que es tu residencia habitual puede bastar, aunque estés menos de 183 días.</span>
      </div>
    </div>
  );
}

// ── 15 · Convenios ────────────────────────────────────────
function Convenios({ t }: SceneProps) {
  const steps = ["Vivienda permanente", "Centro de intereses vitales", "Estancia habitual", "Nacionalidad"];
  const cdi = DESTINOS.map((d) => d.pais);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Si dos países te quieren: <em>el convenio desempata</em>
      </h2>
      <div style={{ position: "absolute", left: 60, top: 150, display: "flex", alignItems: "center", gap: 10 }}>
        {steps.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ ...panel, position: "relative", width: 250, padding: "18px 16px", textAlign: "center", ...pop(inn(t, 4500 + i * 1500, 500)) }}>
              <b style={{ display: "block", fontSize: 30, color: C }}>{i + 1}</b>
              <b style={{ fontSize: 16 }}>{s}</b>
              <small style={{ display: "block", color: MUTED, marginTop: 4 }}>{i < 3 ? "si empata, pasa al siguiente" : "y si no, acuerdo entre Estados"}</small>
            </div>
            {i < 3 && <span style={{ color: "#ffb547", fontSize: 28, opacity: inn(t, 5200 + i * 1500, 400) }}>→</span>}
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 60, top: 340, width: 620, padding: 22, ...rise(inn(t, 11000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>¿Convenio de doble imposición con España?</b>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 12 }}>
          {cdi.map((p, i) => (
            <span key={p} style={{ padding: "8px 10px", borderRadius: 10, background: "#effaf7", color: "#0b7a6b", fontWeight: 700, ...pop(inn(t, 11500 + i * 250, 400)) }}>
              ✓ {p}
            </span>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Lista oficial en hacienda.gob.es › Convenios de doble imposición. Pide certificado de residencia fiscal si te lo reclaman fuera.</small>
      </div>
      <div style={{ ...panel, left: 720, top: 340, width: 500, padding: 22, background: "#fdecea", ...pop(inn(t, 16000, 500)) }}>
        <b style={{ color: "#b3261e", fontSize: 16 }}>La trampa del «paraíso»</b>
        <p style={{ margin: "8px 0 0", fontSize: 14.5, lineHeight: 1.45, color: "#5c1d18" }}>Con nacionalidad española, si te vas a una jurisdicción no cooperativa sigues siendo contribuyente en España el año del cambio y los 4 siguientes (art. 8.2 LIRPF).</p>
        <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
          {["Año 0", "+1", "+2", "+3", "+4"].map((y, i) => (
            <span key={y} style={{ flex: 1, padding: "6px 0", textAlign: "center", borderRadius: 8, background: "#b3261e", color: "#fff", fontWeight: 700, fontSize: 13, opacity: inn(t, 18000 + i * 400, 300) }}>
              {y}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── 16 · Contador de días ─────────────────────────────────
function Dias({ t }: SceneProps) {
  const test = t >= 9500 && t < 14000;
  const trips: [string, string, string, number, string][] = [
    ["Portugal", "01/02/2027", "30/06/2027", 150, "Sí"],
    ...(test ? ([["Croacia", "01/07/2027", "15/08/2027", 46, "Sí"]] as [string, string, string, number, string][]) : []),
  ];
  const fuera = trips.reduce((a, r) => a + r[3], 0);
  const es_ = 365 - fuera;
  const ok = es_ >= 184;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={820} h={600} url="comparador-destinos-nomada.xlsx · Días" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Días" cell={test ? "B6" : "F5"} formula={test ? "Croacia" : "=SI(D5=\"\";\"\";D5-C5+1)"}>
          <Grid
            t={t}
            at={800}
            every={250}
            rowH={38}
            numbers
            firstRow={5}
            hl={test ? [1] : []}
            cols={[
              { h: "País", w: 140 },
              { h: "Entrada", w: 130 },
              { h: "Salida", w: 130 },
              { h: "Días", w: 80, align: "right" },
              { h: "Schengen", w: 100, align: "center" },
              { h: "Días en ventana 180", w: 160, align: "right" },
            ]}
            rows={trips.map((r) => [<b key="p">{r[0]}</b>, r[1], r[2], <b key="d">{r[3]}</b>, r[4], <span key="w" style={{ color: MUTED }}>—</span>])}
          />
          <div style={{ position: "absolute", left: 34, right: 0, top: 200, padding: "0 10px", display: "grid", gap: 8, fontSize: 14 }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 12px", background: CALC_BG, ...rise(inn(t, 4500, 400), 6) }}>
              <span style={{ width: 300 }}>Días fuera de España en 2027</span>
              <b>{fuera}</b>
              <code style={{ marginLeft: "auto", fontSize: 11.5, color: MUTED }}>=SUMAPRODUCTO((AÑO(C5:C30)=2027)*F5:F30)</code>
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 12px", background: ok ? "#e7f6f3" : "#fdecea", border: `2px solid ${ok ? OK : BAD}`, ...rise(inn(t, 5500, 400), 6) }}>
              <span style={{ width: 300 }}>Días en tu país de residencia (España)</span>
              <b style={{ fontSize: 20, color: ok ? OK : BAD }}>{es_}</b>
              <b style={{ marginLeft: "auto", color: ok ? OK : BAD }}>{ok ? "✓ Sigues siendo residente (≥ 184)" : "⚠ Menos de 184: revísalo con tu asesoría"}</b>
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 12px", background: "#f6f5fb", opacity: inn(t, 14000, 400) }}>
              <span style={{ width: 300 }}>Sin pasaporte UE · fecha de control</span>
              <b>30/06/2027</b>
              <span style={{ marginLeft: "auto" }}>Días Schengen en los 180 anteriores: <b>{t > 15500 ? "150 de 90 ⚠" : "…"}</b></span>
            </div>
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 890, top: 70, width: 340, padding: 22, ...rise(inn(t, 9500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Prueba: ¿y si alargo el verano?</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, color: "#3d3950", lineHeight: 1.45 }}>Añadimos Split del 1 de julio al 15 de agosto: 46 días más. España baja a <b style={{ color: BAD }}>169</b> y la hoja avisa en rojo.</p>
        <p style={{ margin: "8px 0 0", fontSize: 13, color: MUTED }}>Borramos la fila: vuelve a 215.</p>
      </div>
      <div style={{ ...panel, left: 890, top: 330, width: 340, padding: 22, ...rise(inn(t, 14000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Regla 90/180 (no UE)</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, color: "#3d3950", lineHeight: 1.45 }}>Con estancia de turista, máximo 90 días en Schengen en cualquier ventana de 180. Con visado o permiso de residencia, no aplica. Cinco meses en Lisboa sin pasaporte UE exigen visado.</p>
      </div>
      <Turn t={t} at={19000} min={4} />
    </div>
  );
}

// ── 17 · Seguridad Social y TSE ───────────────────────────
function SeguridadSocial({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        Sigues cotizando en España: <em>tres papeles</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 160, width: 370, height: 400, padding: 22, ...rise(inn(t, 4000, 500), 16), ...ring(t >= 6000 && t < 11000) }}>
        <small style={{ color: C, fontWeight: 800 }}>1 · LO PIDE TU EMPRESA</small>
        <b style={{ display: "block", fontSize: 21, margin: "4px 0 12px" }}>Certificado A1</b>
        <div style={{ borderRadius: 10, border: `1px solid ${LINE}`, padding: 14, fontSize: 12.5, lineHeight: 1.6, background: "#fbfbfe" }}>
          <b>PORTABLE DOCUMENT A1</b>
          <div>Legislación aplicable: <b>España</b></div>
          <div>Estado de actividad: Portugal</div>
          <div>Periodo: 01/02/2027 – 30/06/2027</div>
          <div style={{ color: MUTED }}>Institución: TGSS</div>
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Demuestra en el otro país que cotizas en España. Lo tramita la empresa en la sede de la Seguridad Social.</p>
      </div>
      <div style={{ ...panel, left: 455, top: 160, width: 370, height: 400, padding: 22, ...rise(inn(t, 11000, 500), 16), ...ring(t >= 11000 && t < 17000) }}>
        <small style={{ color: C, fontWeight: 800 }}>2 · LA PIDES TÚ</small>
        <b style={{ display: "block", fontSize: 21, margin: "4px 0 12px" }}>Tarjeta Sanitaria Europea</b>
        <div style={{ height: 120, borderRadius: 12, background: "linear-gradient(135deg,#1e3a8a,#2563eb)", color: "#fff", padding: 14, position: "relative" }}>
          <b style={{ fontSize: 13 }}>TARJETA SANITARIA EUROPEA</b>
          <div style={{ position: "absolute", right: 14, top: 12, width: 34, height: 34, borderRadius: "50%", border: "2px dotted #facc15" }} />
          <div style={{ position: "absolute", left: 14, bottom: 12, fontSize: 12 }}>IBARRA · NOA · ES</div>
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>
          Cubre lo <b>necesario</b> en la sanidad <b>pública</b> durante una estancia temporal en la UE. No cubre privada ni repatriación.
        </p>
      </div>
      <div style={{ ...panel, left: 850, top: 160, width: 370, height: 400, padding: 22, ...rise(inn(t, 17000, 500), 16), ...ring(t >= 17000) }}>
        <small style={{ color: C, fontWeight: 800 }}>3 · LO ELIGES TÚ</small>
        <b style={{ display: "block", fontSize: 21, margin: "4px 0 12px" }}>Seguro privado</b>
        <div style={{ display: "grid", gap: 8, fontSize: 14 }}>
          {["Urgencias y hospital privado", "Repatriación", "Médico sin esperas", "Fuera de la UE: imprescindible"].map((x, i) => (
            <span key={x} style={{ display: "flex", gap: 8, ...rise(inn(t, 17500 + i * 300, 300), 6) }}>
              <b style={{ color: OK }}>✓</b> {x}
            </span>
          ))}
        </div>
        <span style={{ display: "inline-block", marginTop: 18, padding: "8px 14px", borderRadius: 999, background: C, color: "#fff", fontWeight: 700, ...pop(inn(t, 19500, 400)) }}>Vamos a elegirlo →</span>
      </div>
      <small style={{ position: "absolute", left: 60, top: 590, color: MUTED, fontSize: 13.5, ...rise(inn(t, 6000, 400), 6) }}>Confírmalo con la TGSS: depende de si tu trabajo fuera es temporal y de tu tipo de contrato.</small>
    </div>
  );
}

// ── 18 · Seguros ──────────────────────────────────────────
function Seguro({ t }: SceneProps) {
  const picked = t >= 20500;
  const hlAt = [4500, 10000];
  const rows = SEGUROS.map((s, i) => [
    <b key="n">{s.n}</b>,
    <b key="p" style={{ color: C_DARK }}>{s.precio}</b>,
    s.meses,
    <span key="x" style={{ whiteSpace: "normal", lineHeight: 1.25, fontSize: 12.5 }}>{s.nota}</span>,
    <Tag key="v" tone="bad">No</Tag>,
    picked && s.pick ? <Tag key="e" tone="ok">✓ Elegido</Tag> : i === 0 && t > 4500 ? <Tag key="e" tone="info">Candidato</Tag> : "",
  ]);
  const hl = t >= hlAt[0] && t < hlAt[1] ? [0] : t >= hlAt[1] && t < 15500 ? [1] : picked ? [0] : [];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={420} url="comparador-destinos-nomada.xlsx · Seguros" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Seguros" cell="C5" formula="Precio publicado · comprobado el 04/12/2026">
          <Grid
            t={t}
            at={800}
            every={300}
            rowH={58}
            font={13.5}
            numbers
            firstRow={5}
            hl={hl}
            cols={[
              { h: "Seguro", w: 200 },
              { h: "Precio", w: 200 },
              { h: "Duración", w: 140 },
              { h: "Notas", w: 330 },
              { h: "¿Visado ES?", w: 110, align: "center" },
              { h: "", w: 130 },
            ]}
            rows={rows}
          />
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 40, top: 475, width: 590, padding: 22, ...rise(inn(t, 15500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Compara las 4 cosas que importan</b>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 10, fontSize: 14 }}>
          {["Límite de cobertura", "Franquicia", "Días en tu país", "Precio en € al mes"].map((x, i) => (
            <span key={x} style={{ padding: "8px 10px", borderRadius: 10, background: "#f6f5fb", fontWeight: 700, ...pop(inn(t, 16000 + i * 400, 400)) }}>
              {i + 1}. {x}
            </span>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 650, top: 475, width: 590, padding: 22, background: "#fff8e6", border: "1px solid #f5d38a", ...rise(inn(t, 18000, 500), 16) }}>
        <b style={{ color: "#8a5a00", fontSize: 16 }}>¿Visado español? Ninguno de estos vale</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, color: "#5c4a1e", lineHeight: 1.45 }}>Necesitas un seguro sin copagos ni carencias de una aseguradora inscrita en la DGSFP. Pide presupuesto aparte.</p>
      </div>
      <Turn t={t} at={21500} min={4} />
    </div>
  );
}

// ── 19 · Tu empresa ───────────────────────────────────────
function Empresa({ t }: SceneProps) {
  const worries = [
    { k: "Establecimiento permanente", a: "No firmo ni negocio contratos desde allí", at: 4500 },
    { k: "Nómina en otro país", a: "Sigo residente en España: 215 días", at: 6300 },
    { k: "Seguridad de datos", a: "VPN, disco cifrado, nada de wifis abiertas", at: 8100 },
    { k: "Prevención y seguro", a: "Seguro privado + TSE; puesto revisado", at: 9900 },
  ];
  const eor = t >= 17500;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Lo que le preocupa a tu empresa <em>y tu respuesta</em>
      </h2>
      {worries.map((w, i) => (
        <div key={w.k} style={{ ...panel, left: 60, top: 140 + i * 92, width: 640, height: 80, padding: "12px 18px", display: "flex", alignItems: "center", gap: 14, ...rise(inn(t, w.at, 500), 12) }}>
          <span style={{ width: 34, height: 34, borderRadius: "50%", background: "#fdecea", color: BAD, display: "grid", placeItems: "center", fontWeight: 800, flex: "none" }}>?</span>
          <span style={{ flex: 1 }}>
            <b style={{ fontSize: 16 }}>{w.k}</b>
            <div style={{ fontSize: 14, color: OK, fontWeight: 700, opacity: inn(t, w.at + 900, 400) }}>→ {w.a}</div>
          </span>
        </div>
      ))}
      <div style={{ ...panel, left: 730, top: 140, width: 490, padding: 22, ...rise(inn(t, 11500, 500), 16), opacity: eor ? 0.35 : 1 }}>
        <small style={{ color: C, fontWeight: 800 }}>LEY 10/2021 · TRABAJO A DISTANCIA</small>
        <b style={{ display: "block", fontSize: 19, margin: "4px 0 10px" }}>Adenda al acuerdo</b>
        <div style={{ borderRadius: 10, border: `1px dashed ${C}`, padding: 14, fontSize: 13.5, lineHeight: 1.55 }}>
          Lugar de trabajo a distancia: <b>Lisboa (Portugal)</b>
          <br />
          Periodo: <b>01/02/2027 – 30/06/2027</b>
          <br />
          Horario: 9:00–18:00 hora local · Medios: los de la empresa
        </div>
      </div>
      <div style={{ ...panel, left: 730, top: 380, width: 490, padding: 22, ...pop(inn(t, 17500, 500)) }}>
        <small style={{ color: C, fontWeight: 800 }}>SI TE MUDAS PARA SIEMPRE</small>
        <b style={{ display: "block", fontSize: 19, margin: "4px 0 12px" }}>Employer of Record</b>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13.5 }}>
          <span style={{ padding: "10px 12px", borderRadius: 10, background: "#f6f5fb", fontWeight: 700, textAlign: "center" }}>Lumbre Studio<br /><small style={{ color: MUTED }}>España</small></span>
          <span style={{ color: C, fontWeight: 800 }}>paga →</span>
          <span style={{ padding: "10px 12px", borderRadius: 10, background: "#ecebff", fontWeight: 700, textAlign: "center", ...pop(inn(t, 22000, 400)) }}>EOR (p. ej. Deel)<br /><small style={{ color: MUTED }}>empleador en PT</small></span>
          <span style={{ color: C, fontWeight: 800 }}>contrata →</span>
          <span style={{ padding: "10px 12px", borderRadius: 10, background: "#effaf7", fontWeight: 700, textAlign: "center" }}>Noa<br /><small style={{ color: MUTED }}>nómina en PT</small></span>
        </div>
      </div>
    </div>
  );
}

// ── 20 · La propuesta por email ───────────────────────────
function Email({ t }: SceneProps) {
  const lines = EMAIL_EMPRESA.split("\n").slice(2);
  const body = lines.join("\n");
  const shown = typed(body, t, 3000, 120);
  const sent = t >= 21000;
  const hl = (s: string) =>
    s.split(/(8 horas de solape|215 días|certificado A1|establecimiento permanente|adenda)/).map((x, i) =>
      /8 horas de solape|215 días|certificado A1|establecimiento permanente|adenda/.test(x) ? (
        <mark key={i} style={{ background: t > 11000 ? "#fff1b8" : "transparent", padding: 0 }}>
          {x}
        </mark>
      ) : (
        <span key={i}>{x}</span>
      ),
    );
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={24} w={1160} h={640} url="mail.google.com" style={rise(inn(t, 0, 600), 30)}>
        <Compose
          to="Marta Vela (responsable) · cc RR. HH."
          subject={typed("Propuesta: trabajar desde Lisboa del 1 de febrero al 30 de junio de 2027", t, 600, 40)}
          sent={sent}
          body={
            <>
              {hl(shown)}
              {!sent && t > 3000 && <Caret t={t} />}
            </>
          }
        />
      </AppWindow>
      <Toast t={t} at={21000} until={24000} x={520} y={600} tone="ok">
        ✓ Mensaje enviado
      </Toast>
      <Cursor t={t} path={[[19500, [900, 500]], [20800, [330, 625]], [23000, [330, 625]]]} clicks={[21000]} />
      <Turn t={t} at={16500} min={5} />
    </div>
  );
}

// ── 21 · Checklist de 90 días ─────────────────────────────
const FECHAS = ["03/11/2026", "18/11/2026", "03/12/2026", "18/12/2026", "02/01/2027", "17/01/2027", "25/01/2027", "03/03/2027"];
const AT_CHK = [4500, 6400, 8300, 11000, 12600, 14200, 15200, 16500];

function Checklist({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Tu checklist de <em>90 días</em> · salida el 01/02/2027
      </h2>
      <div style={{ position: "absolute", left: 60, right: 60, top: 370, height: 4, background: "rgba(255,255,255,.2)", borderRadius: 2 }}>
        <div style={{ height: "100%", width: `${inn(t, 3000, 14000) * 100}%`, background: "#5eead4", borderRadius: 2 }} />
      </div>
      <div style={{ position: "absolute", left: 60 + ((90 - 59) / 120) * 1160 - 1, top: 320, height: 100, width: 2, background: "#ffb547", opacity: inn(t, 9000, 400) }} />
      <small style={{ position: "absolute", left: 60 + ((90 - 59) / 120) * 1160 + 6, top: 322, color: "#ffb547", fontWeight: 800, opacity: inn(t, 9000, 400) }}>Hoy · 4 dic.</small>
      {CHECKLIST_90.map((c, i) => {
        const day = [-90, -75, -60, -45, -30, -15, -7, 30][i];
        const x = 60 + ((day + 90) / 120) * 1160;
        const up = i % 2 === 0;
        const p = inn(t, AT_CHK[i], 500);
        return (
          <div key={c.d}>
            <span style={{ position: "absolute", left: x - 9, top: 363, width: 18, height: 18, borderRadius: "50%", background: day < 0 ? "#5eead4" : "#ffb547", border: "3px solid #1d1838", opacity: p }} />
            <div style={{ position: "absolute", left: Math.min(Math.max(x - 100, 40), 1040), top: up ? 150 : 410, width: 200, padding: "12px 14px", borderRadius: 14, background: "#fff", color: INK, ...rise(p, up ? -12 : 12) }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                <b style={{ color: C_DARK, fontSize: 17 }}>{c.d}</b>
                <b style={{ fontSize: 14 }}>{c.k}</b>
              </div>
              <small style={{ display: "block", color: MUTED, fontSize: 11.5 }}>{FECHAS[i]}</small>
              <div style={{ fontSize: 12.5, lineHeight: 1.35, marginTop: 4, color: "#3d3950" }}>{c.t}</div>
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 60, top: 640, color: "#b9b2ff", fontSize: 14, opacity: inn(t, 20000, 500) }}>
        En la hoja: =Supuestos!$C$12 − 90 … y el CSV, listo para importar en Notion.
      </div>
      <Turn t={t} at={20500} min={3} />
    </div>
  );
}

// ── 22 · Preparar la asesoría ─────────────────────────────
function Asesor({ t }: SceneProps) {
  const qs = [
    "¿Sigo siendo residente fiscal en España con 215 días aquí y una vivienda alquilada en Lisboa?",
    "¿Qué dice el convenio España–Portugal si Portugal me considera residente?",
    "¿Qué tiene que pedir mi empresa para el A1 y en qué plazo?",
    "¿Mi trabajo desde allí puede crear un establecimiento permanente?",
    "¿Tengo que registrarme en la Câmara Municipal y cuándo?",
    "¿Qué cambia si alargo a más de 183 días fuera?",
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={800} h={620} url="Tu asistente de IA · nuevo chat" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#111", padding: "18px 28px", fontSize: 13.5, display: "grid", alignContent: "start", gap: 12 }}>
          <div style={{ justifySelf: "end", maxWidth: "80%", padding: "10px 14px", borderRadius: 16, background: "#f1f1f1", fontSize: 12.5, lineHeight: 1.45, whiteSpace: "pre-wrap", maxHeight: 170, overflow: "hidden" }}>
            {typed(PROMPT_ASESOR, t, 800, 260)}
          </div>
          <div style={{ display: "grid", gap: 8 }}>
            <b style={{ opacity: inn(t, 5000, 300) }}>Preguntas para tu consulta, por riesgo:</b>
            {qs.map((q, i) => (
              <div key={q} style={{ display: "flex", gap: 10, ...rise(inn(t, 5400 + i * 700, 400), 8) }}>
                <b style={{ color: C }}>{i + 1}.</b>
                <span style={{ lineHeight: 1.4 }}>{q}</span>
              </div>
            ))}
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 870, top: 70, width: 360, padding: 22, ...rise(inn(t, 11000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Lleva a la consulta</b>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 14 }}>
          {["Pestaña Días impresa", "Contrato y última nómina", "La propuesta a tu empresa", "Contrato de alquiler en destino"].map((x, i) => (
            <span key={x} style={{ display: "flex", gap: 8, ...rise(inn(t, 11400 + i * 300, 300), 6) }}>
              <b style={{ color: OK }}>✓</b> {x}
            </span>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 870, top: 330, width: 360, padding: 22, background: "#ecebff", ...pop(inn(t, 16000, 500)) }}>
        <small style={{ color: "#4a3bd6", fontWeight: 800 }}>SI VIENES A ESPAÑA DE FUERA</small>
        <b style={{ display: "block", fontSize: 17, margin: "4px 0 6px" }}>Régimen de impatriados (art. 93 LIRPF)</b>
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.45, color: "#2c2370" }}>24 % hasta 600.000 € de rendimientos del trabajo, el año del cambio y los 5 siguientes, si no fuiste residente en los 5 años anteriores. Hay plazo para optar.</p>
      </div>
    </div>
  );
}

// ── 23 · Errores ──────────────────────────────────────────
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
        { at: 3500, title: "Irse sin avisar", fix: "Propuesta y adenda", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Total, trabajo en remoto: nadie se va a enterar.»</span>, good: <span style={{ fontSize: 13.5 }}>Propuesta por escrito, adenda con lugar y fechas y A1.</span> },
        { at: 8500, title: "Días a ojo", fix: "Contador con cada viaje", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Habré estado unos cinco meses fuera, creo.»</span>, good: <span style={{ fontSize: 13.5 }}>215 días en España, contados con cada escapada.</span> },
        { at: 13500, title: "Seguro de viaje para el visado ES", fix: "Sin copagos y autorizado", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Póliza de viaje con franquicia y copago.</span>, good: <span style={{ fontSize: 13.5 }}>Sin copagos ni carencias, aseguradora inscrita en la DGSFP.</span> },
        {
          at: 19500,
          title: "Sólo por precio",
          fix: "Pesos, con horario",
          bad: <b style={{ fontSize: 15, color: BAD }}>«Chiang Mai, que es más barato.»</b>,
          good: (
            <div style={{ textAlign: "center" }}>
              <b style={{ fontSize: 30, color: OK }}>93</b>
              <div style={{ fontSize: 13, color: MUTED }}>Lisboa: 8 h de solape</div>
            </div>
          ),
        },
      ]}
    />
  );
}

// ── 24 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 0, x: 60, y: 110, title: "Destino elegido", body: <span><b style={{ fontSize: 30 }}>Lisboa · 93</b><br />UE · 8 h de solape · sanidad con TSE</span>, k: "sheets" as GlyphKind },
    { at: 5000, x: 660, y: 110, title: "Contador de días 2027", body: <span><b style={{ fontSize: 30, color: OK }}>215</b> días en España · ✓ residente fiscal</span>, k: "calendar" as GlyphKind },
    { at: 9500, x: 60, y: 350, title: "Seguro", body: <span>Genki Traveler · inicio 01/02/2027 · fin 30/06/2027 · póliza en el móvil</span>, k: "genki" as GlyphKind },
    { at: 14000, x: 660, y: 350, title: "Empresa y asesoría", body: <span><Tag tone="ok">Propuesta enviada</Tag> <Tag tone="info">Asesoría · D-60</Tag><br />Adenda y A1 pedidos</span>, k: "mail" as GlyphKind },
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
      <Turn t={t} at={19000} min={2} />
    </div>
  );
}

// ── 25 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Destino con datos, días bajo control, seguro y empresa de tu lado"],
        ["El kit", "Comparador, guía, checklist, seguros, propuesta y husos"],
        ["Checklist", "Vía legal, 183 días, convenio, A1, seguro, adenda y asesoría"],
      ]}
      next="Tus primeros 90 días en remoto"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  caso: Caso,
  cuentas: Cuentas,
  descargables: Descargables,
  supuestos: Supuestos,
  "ue-o-no": UeONo,
  "visados-tabla": VisadosTabla,
  "visado-espana": VisadoEspana,
  nomads: Nomads,
  husos: Husos,
  puntuacion: Puntuacion,
  "regla-183": Regla183,
  convenios: Convenios,
  dias: Dias,
  "seguridad-social": SeguridadSocial,
  seguro: Seguro,
  empresa: Empresa,
  email: Email,
  checklist: Checklist,
  asesor: Asesor,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};

// ══════════════════════════════════════════════════════════
//  Piezas comunes de la escena (copiadas del formato PRO para que cada
//  vídeo se pueda tocar sin mover los demás).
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

type GlyphKind = "nomads" | "numbeo" | "eu" | "genki" | "safetywing" | "shield" | "sheets" | "excel" | "calendar" | "deel" | "remote" | "oyster" | "mail";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "nomads":
      return tile(
        "#fff0ef",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke={NOMADS} strokeWidth="2.6" />
          <path d="M9 20h22M20 9c-5 6-5 16 0 22M20 9c5 6 5 16 0 22" stroke={NOMADS} strokeWidth="1.8" fill="none" />
        </>,
      );
    case "numbeo":
      return tile(
        "#eef6ee",
        <>
          <rect x="9" y="22" width="5" height="9" rx="1.5" fill="#2e7d32" />
          <rect x="17.5" y="15" width="5" height="16" rx="1.5" fill="#43a047" />
          <rect x="26" y="9" width="5" height="22" rx="1.5" fill="#66bb6a" />
        </>,
      );
    case "eu":
      return tile(
        "#1e3a8a",
        <>
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <circle key={i} cx={r2(20 + Math.cos(a) * 10)} cy={r2(20 + Math.sin(a) * 10)} r="1.8" fill="#facc15" />;
          })}
        </>,
      );
    case "genki":
      return tile(
        "#fff4e5",
        <>
          <path d="M20 31s-10-6-10-13a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 7-10 13-10 13z" fill="#ff7a1a" />
          <path d="M14 20h4l2-4 2 7 2-3h3" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
        </>,
      );
    case "safetywing":
      return tile(
        "#e8f1ff",
        <>
          <path d="M8 24c6-1 10-6 12-13 2 7 6 12 12 13-6 1-9 3-12 7-3-4-6-6-12-7z" fill="#2563eb" />
        </>,
      );
    case "shield":
      return tile(
        "#ecebff",
        <>
          <path d="M20 7l11 4v8c0 7-5 12-11 14-6-2-11-7-11-14v-8z" fill="#5b4bf5" />
          <path d="M15 20l4 4 7-8" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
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
        "#e7f3ec",
        <>
          <rect x="8" y="9" width="24" height="22" rx="3" fill="#107c41" />
          <path d="M14 14l12 12M26 14L14 26" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </>,
      );
    case "calendar":
      return tile(
        "#e0f2fe",
        <>
          <rect x="8" y="10" width="24" height="22" rx="4" fill="none" stroke={C} strokeWidth="2.6" />
          <path d="M8 17h24M14 7v6M26 7v6" stroke={C} strokeWidth="2.6" strokeLinecap="round" />
          <text x="20" y="29" textAnchor="middle" fontSize="10" fontWeight="800" fill={C}>183</text>
        </>,
      );
    case "deel":
      return tile(
        "#f1f1f4",
        <>
          <circle cx="18" cy="21" r="8" fill="none" stroke="#111" strokeWidth="3.2" />
          <path d="M26 9v20" stroke="#111" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="31" cy="29" r="2.4" fill="#2563eb" />
        </>,
      );
    case "remote":
      return tile(
        "#eef2ff",
        <>
          <circle cx="20" cy="20" r="10" fill="#4f46e5" />
          <path d="M14 20h12M20 14v12" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        </>,
      );
    case "oyster":
      return tile(
        "#f3eefe",
        <>
          <ellipse cx="20" cy="22" rx="12" ry="8" fill="#7c3aed" />
          <circle cx="20" cy="20" r="3.4" fill="#fff" />
        </>,
      );
    case "mail":
      return tile(
        "#fff",
        <>
          <rect x="6" y="10" width="28" height="20" rx="4" fill="#fff" stroke="#d6d6e0" />
          <path d="M7 12l13 10 13-10" fill="none" stroke={GMAIL} strokeWidth="2.4" />
        </>,
      );
  }
}

/** Un anillo con partes (días por país). */
function Donut({ size, parts, total, children }: { size: number; parts: { v: number; c: string }[]; total: number; children: ReactNode }) {
  const r = size / 2 - 12;
  const Cn = 2 * Math.PI * r;
  let acc = 0;
  return (
    <div style={{ position: "relative", width: size, height: size, flex: "none" }}>
      <svg width={size} height={size} aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#eef0f4" strokeWidth={18} fill="none" />
        {parts.map((p, i) => {
          const len = (p.v / total) * Cn;
          const el = <circle key={i} cx={size / 2} cy={size / 2} r={r} stroke={p.c} strokeWidth={18} fill="none" strokeDasharray={`${len} ${Cn}`} strokeDashoffset={-acc} transform={`rotate(-90 ${size / 2} ${size / 2})`} />;
          acc += len;
          return el;
        })}
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center", lineHeight: 1.1 }}>
        <div>{children}</div>
      </div>
    </div>
  );
}

/** La portada: el anillo de 45 minutos y el título palabra a palabra. */
function TitleIntro({ t, d, title }: { t: number; d: number; title: string }) {
  const ringP = ease.inOut(prog(t, 600, d - 1600));
  const Cn = 2 * Math.PI * 120;
  const words = title.split(" ");
  const out = 1 - prog(t, d - 700, d);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#nd-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={Cn} strokeDashoffset={Cn * (1 - ringP)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="nd-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#67e8f9" />
            <stop offset="1" stopColor="#0891b2" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ringP * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#a5f3fc" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Remote Professional
        </span>
        <h1 style={{ fontSize: words.length > 6 ? 54 : 64 }}>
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

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

function Rule({ t, at, until, label = "La regla", children, style }: { t: number; at: number; until: number; label?: string; children: ReactNode; style?: CSSProperties }) {
  const o = window_(t, at, until);
  if (o <= 0) return null;
  return (
    <div className="axr-vs__rule" style={{ ...rise(inn(t, at)), opacity: o, bottom: "auto", maxWidth: "none", ...style }}>
      <b>{label}</b> {children}
    </div>
  );
}

type ErrCard = { at: number; title: string; fix: string; bad: ReactNode; good: ReactNode };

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
            <span style={{ fontSize: 30, fontWeight: 800, color: "#a5f3fc" }}>0{i + 1}</span>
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

function Grid({ cols, rows, t, at = 0, every = 110, hl, rowH = 34, font = 12.5, numbers, firstRow = 2 }: { cols: GridCol[]; rows: ReactNode[][]; t: number; at?: number; every?: number; hl?: number[]; rowH?: number; font?: number; numbers?: boolean; firstRow?: number }) {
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
    <div style={{ fontSize: font, color: INK }}>
      <div style={{ display: "grid", gridTemplateColumns: tpl, height: 30, background: "#f7f6fb", fontWeight: 700, color: MUTED, fontSize: font - 1, borderBottom: `1px solid ${LINE}` }}>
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
          <div key={i} style={{ display: "grid", gridTemplateColumns: tpl, height: rowH, borderBottom: `1px solid ${LINE}`, background: hl?.includes(i) ? "#fff4dc" : "#fff", opacity: p, transform: `translateY(${(1 - p) * 8}px)` }}>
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

/** Redondeo a 2 decimales: Math.sin/cos no da el mismo último decimal en el servidor y en el navegador. */
function r2(n: number): number {
  return Math.round(n * 100) / 100;
}

function count(t: number, a: number, b: number, from: number, to: number): number {
  return Math.round(from + (to - from) * ease.out(prog(t, a, b)));
}

function es(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
