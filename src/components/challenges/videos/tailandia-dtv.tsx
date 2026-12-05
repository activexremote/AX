"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Cursor, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { CALENDARIO, CASO, DOCS, REMESAS, TRAMOS } from "@/lib/challenges/videos/tailandia-dtv";

// ══════════════════════════════════════════════════════════
//  Challenge 77 · Tailandia: DTV y la regla de remesas · 26 escenas.
//  El guion (tiempos y narración) está en lib/challenges/videos/
//  tailandia-dtv.ts: los instantes de aquí van atados a esos subtítulos.
//
//  Caso inventado: Leo Arranz y sus clientes ficticios. Los datos del DTV y
//  de impuestos son los publicados por la Embajada en Madrid, el MFA y el
//  Revenue Department (comprobados el 4-12-2026). El cambio EUR/THB de 37
//  es un EJEMPLO, no un dato.
// ══════════════════════════════════════════════════════════

const C = "#0d9488";
const C_DARK = "#0f5f58";
const GOLD = "#d69e2e";
const XL = "#107c41";
const INPUT_BG = "#fff4dc";
const CALC_BG = "#f3f2f8";
const THAI = "#2d2a7a";

const LEO = { ini: "LA", col: "#0f766e" };

const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

const TABS = ["Instrucciones", "Supuestos", "Costes", "Cronograma", "Estancias", "Remesas", "Alternativas", "Obligaciones", "Fuentes"];

// ── Hoja de cálculo ───────────────────────────────────────
function SheetShell({ active, cell, formula, children }: { active: string; cell: string; formula: ReactNode; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={22} />
        <b>costes-plazos-dtv.xlsx</b>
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
          <span key={x} style={{ padding: "0 9px", display: "flex", alignItems: "center", fontWeight: x === active ? 800 : 500, color: x === active ? XL : MUTED, background: x === active ? "#fff" : undefined, borderBottom: x === active ? `3px solid ${XL}` : undefined }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

function KV({ r, k, v, input, on, calc }: { r: number; k: ReactNode; v: ReactNode; input?: boolean; on?: boolean; calc?: boolean }) {
  return (
    <div style={{ display: "contents" }}>
      <span style={{ height: 30, display: "grid", placeItems: "center", color: "#9a96ad", background: "#faf9fd", borderBottom: `1px solid ${LINE}` }}>{r}</span>
      <span style={{ height: 30, display: "flex", alignItems: "center", padding: "0 10px", borderBottom: `1px solid ${LINE}`, background: on ? "#fffaf0" : undefined }}>{k}</span>
      <span style={{ height: 30, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 10px", borderBottom: `1px solid ${LINE}`, background: input ? INPUT_BG : calc ? CALC_BG : "#fff", fontWeight: 700, boxShadow: on ? "inset 0 0 0 2px #e08a00" : undefined }}>{v}</span>
    </div>
  );
}

/** Portal Thai e-Visa (recreación propia, sin logotipos). */
function EVisaShell({ step, children }: { step: number; children: ReactNode }) {
  const steps = ["Cuenta", "Misión", "Visado", "Documentos", "Pago"];
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f4f5fb", color: INK, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 22px", background: THAI, color: "#fff" }}>
        <Glyph k="evisa" size={28} />
        <b style={{ fontSize: 16 }}>Thai e-Visa</b>
        <span style={{ opacity: 0.75, fontSize: 13 }}>Official Website of Thailand Electronic Visa</span>
        <span style={{ marginLeft: "auto", fontSize: 13, opacity: 0.85 }}>leo.arranz@… · ES</span>
      </div>
      <div style={{ display: "flex", gap: 8, padding: "14px 22px 6px" }}>
        {steps.map((s, i) => (
          <span key={s} style={{ flex: 1, padding: "8px 10px", borderRadius: 10, fontSize: 13, fontWeight: 700, textAlign: "center", background: i < step ? "#dff3ee" : i === step ? THAI : "#e7e8f2", color: i < step ? C_DARK : i === step ? "#fff" : MUTED }}>
            {i < step ? "✓ " : `${i + 1}. `}
            {s}
          </span>
        ))}
      </div>
      <div style={{ flex: 1, position: "relative", margin: "8px 22px 18px", background: "#fff", borderRadius: 14, boxShadow: "0 4px 18px rgba(0,0,0,.06)", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function Field({ label, value, on, at, t }: { label: string; value: string; on?: boolean; at?: number; t?: number }) {
  const v = at !== undefined && t !== undefined ? typed(value, t, at, 40) : value;
  return (
    <div style={{ display: "grid", gap: 4 }}>
      <small style={{ color: MUTED, fontWeight: 700 }}>{label}</small>
      <span style={{ padding: "9px 12px", borderRadius: 9, border: `2px solid ${on ? THAI : "#dcdcea"}`, minHeight: 20, fontSize: 14.5, background: "#fff" }}>{v || <span style={{ color: "#b6b4c8" }}>Selecciona…</span>}</span>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Tailandia: DTV, el visado de 5 años, y la regla de remesas" />;
}

// ── 02 · Resultado ────────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 250, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  const head = (bg: string, k: GlyphKind, label: string, right?: ReactNode) => (
    <div style={{ padding: "10px 16px", background: bg, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
      <Glyph k={k} size={20} />
      <b>{label}</b>
      <span style={{ marginLeft: "auto", fontSize: 13 }}>{right}</span>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t < 5500)}>
        {head(THAI, "evisa", "Solicitud DTV · Madrid", "workcation")}
        <div style={{ padding: "12px 16px", display: "grid", gap: 6 }}>
          {DOCS.map((d, i) => (
            <div key={d.k} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, ...rise(inn(t, 400 + i * 280, 400), 6) }}>
              <span style={{ width: 20, height: 20, borderRadius: 6, background: OK, color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800 }}>✓</span>
              <b style={{ width: 110 }}>{d.k}</b>
              {d.nuevo && <Tag tone="warn">nuevo 2026</Tag>}
            </div>
          ))}
        </div>
      </div>
      <div style={box(660, 40, 5300, t >= 5500 && t < 11000)}>
        {head(C_DARK, "calendar", "Estancias 2027 · 180 días por entrada")}
        <div style={{ padding: "18px 20px" }}>
          <StayBar t={t} at={5800} />
          <div style={{ display: "flex", gap: 22, marginTop: 16 }}>
            <div>
              <b style={{ fontSize: 34, color: C }}>{count(t, 6500, 8500, 0, 285)}</b>
              <div style={{ color: MUTED, fontSize: 13 }}>días en Tailandia</div>
            </div>
            <div>
              <b style={{ fontSize: 34, color: GOLD }}>{count(t, 6500, 8500, 0, 80)}</b>
              <div style={{ color: MUTED, fontSize: 13 }}>días en España</div>
            </div>
          </div>
        </div>
      </div>
      <div style={box(60, 310, 10800, t >= 11000 && t < 16000)}>
        {head("#5b4bf5", "wise", "Plan de remesas 2027")}
        <div style={{ padding: "16px 20px", display: "grid", gap: 10, fontSize: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Ahorros 2026 (sin residencia TH)</span>
            <Tag tone="ok">no tributan al traerlos</Tag>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Facturado en 2027 y traído</span>
            <b>{es(count(t, 11800, 13500, 0, REMESAS.totalTHB))} THB</b>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 10px", borderRadius: 10, background: "#fff4dc" }}>
            <span>Impuesto por tramos (antes de deducciones)</span>
            <b>{es(count(t, 13000, 14800, 0, REMESAS.impuestoTHB))} THB</b>
          </div>
        </div>
      </div>
      <div style={box(660, 310, 15800, t >= 16000)}>
        {head("#444", "calendar", "Calendario de obligaciones")}
        <div style={{ padding: "12px 18px", display: "grid", gap: 6 }}>
          {CALENDARIO.slice(2, 8).map((c, i) => (
            <div key={c.f} style={{ display: "flex", gap: 10, fontSize: 13, ...rise(inn(t, 16200 + i * 250, 400), 6) }}>
              <b style={{ width: 84, color: C_DARK }}>{c.f}</b>
              <span style={{ width: 90, fontWeight: 700 }}>{c.k}</span>
              <span style={{ color: MUTED, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", flex: 1 }}>{c.t}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 290, top: 592, width: 700, padding: "12px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 21, textAlign: "center", ...pop(inn(t, 19000, 600)) }}>Cinco años en Tailandia, en regla en los dos países.</div>
    </div>
  );
}

/** Barra de 2027 con las dos estancias de Leo y la vuelta a España. */
function StayBar({ t, at }: { t: number; at: number }) {
  // Días del año: 1-1 → 0. Estancias: 59–220 (1 mar–9 ago) y 242–364 (31 ago–31 dic).
  const segs: { a: number; b: number; c: string; l: string }[] = [
    { a: 0, b: 59, c: GOLD, l: "ES" },
    { a: 59, b: 221, c: C, l: "TH · entrada 1" },
    { a: 221, b: 242, c: GOLD, l: "ES" },
    { a: 242, b: 365, c: C, l: "TH · entrada 2" },
  ];
  const p = inn(t, at, 1400);
  return (
    <div style={{ position: "relative", height: 46, borderRadius: 10, background: "#eef0f4", overflow: "hidden" }}>
      {segs.map((s) => (
        <span key={s.a} style={{ position: "absolute", left: `${(s.a / 365) * 100}%`, width: `${((s.b - s.a) / 365) * 100 * p}%`, top: 0, bottom: 0, background: s.c, color: "#fff", fontSize: 11.5, fontWeight: 800, display: "grid", placeItems: "center", overflow: "hidden", whiteSpace: "nowrap", borderRight: "2px solid #fff" }}>
          {s.b - s.a > 40 ? s.l : ""}
        </span>
      ))}
    </div>
  );
}

// ── 03 · Herramientas ─────────────────────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const JOBS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Pedir el DTV",
    at: 4000,
    pickAt: 7000,
    opts: [
      { k: "evisa", name: "Thai e-Visa", plan: "Tasa 10.000 THB" },
      { k: "embassy", name: "Embajada en Madrid", plan: "Consultas · gratis" },
      { k: "doc", name: "Despacho (Siam Legal)", plan: "Presupuesto" },
    ],
    reason: "Es el canal oficial y todo es en línea.",
  },
  {
    job: "Fondos y remesas",
    at: 9500,
    pickAt: 12000,
    opts: [
      { k: "wise", name: "Wise", plan: "Cuenta gratis · comisión a la vista" },
      { k: "revolut", name: "Revolut", plan: "Standard gratis" },
      { k: "bank", name: "Tu banco", plan: "Certificado de saldo" },
    ],
    reason: "Saldos separados por año y extractos de cada uno.",
  },
  {
    job: "Seguro de salud",
    at: 14500,
    pickAt: 17000,
    opts: [
      { k: "genki", name: "Genki Traveler", plan: "Desde 52,50 €/mes" },
      { k: "safetywing", name: "SafetyWing Essential", plan: "62,72 $ / 4 semanas" },
      { k: "genki", name: "Genki Native", plan: "Según edad" },
    ],
    reason: "En euros, por meses y con alta en línea.",
  },
  {
    job: "Cumplir allí",
    at: 19000,
    pickAt: 21500,
    opts: [
      { k: "immig", name: "TM47 · 90 días", plan: "Gratis en plazo" },
      { k: "rd", name: "RD e-Filing", plan: "Gratis" },
      { k: "justice", name: "Antecedentes (MJ)", plan: "Tasa: confírmala" },
    ],
    reason: "Webs oficiales, sin intermediarios.",
  },
];

function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        4 trabajos · 3 opciones · <em>elegimos la mejor</em>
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
function Caso({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 80, top: 60, width: 520, padding: 26, ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>CASO DE EJEMPLO (INVENTADO)</small>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 14 }}>
          <Avatar p={LEO} size={72} />
          <div>
            <b style={{ fontSize: 26 }}>{CASO.nombre}</b>
            <div style={{ color: MUTED, fontSize: 15 }}>
              {CASO.rol} · {CASO.base}
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gap: 10, marginTop: 20, fontSize: 15 }}>
          {[
            ["Pasaporte", "Español (y residencia en España)", 5000],
            ["Clientes", "Alemania y EE. UU. · ninguno en Tailandia", 6000],
            ["Factura", "54.000 €/año", 7000],
            ["Ahorros", "21.000 € (ganados en 2026)", 8000],
            ["Plan", "Chiang Mai desde el 01/03/2027", 10500],
          ].map(([k, v, at]) => (
            <div key={k as string} style={{ display: "flex", gap: 12, padding: "9px 12px", borderRadius: 10, background: "#f6f5fb", ...rise(inn(t, at as number, 400), 8) }}>
              <b style={{ width: 90, color: C_DARK }}>{k}</b>
              <span>{v}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 640, top: 60, width: 560, padding: 24, ...rise(inn(t, 10500, 600), 24) }}>
        <b style={{ fontSize: 18 }}>Barcelona → Chiang Mai</b>
        <svg width={510} height={170} style={{ display: "block", marginTop: 8 }} aria-hidden>
          <path d="M40 120 C 180 10, 340 10, 470 110" stroke="#d6d3e6" strokeWidth={3} fill="none" strokeDasharray="7 8" />
          <path d="M40 120 C 180 10, 340 10, 470 110" stroke={C} strokeWidth={3.5} fill="none" strokeDasharray="620" strokeDashoffset={620 * (1 - inn(t, 11000, 2200))} />
          <circle cx={40} cy={120} r={9} fill={GOLD} />
          <circle cx={470} cy={110} r={11} fill={C} />
          <text x={40} y={150} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>
            BCN
          </text>
          <text x={470} y={145} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>
            CNX
          </text>
        </svg>
      </div>
      <div style={{ ...panel, left: 640, top: 320, width: 560, padding: "18px 22px", background: "#fff8e6", border: "1px solid #f5d38a", ...rise(inn(t, 15000, 600), 16) }}>
        <b style={{ color: "#8a5a00" }}>Información general, no asesoramiento</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45, color: "#5c4a1e" }}>Comprobado el 4-12-2026 en la Embajada de Tailandia en Madrid, el Ministerio de Exteriores tailandés, el Revenue Department y el BOE. Las reglas del DTV cambiaron en agosto de 2026: vuelve a mirarlas el día que pidas.</p>
      </div>
    </div>
  );
}

// ── 05 · Cuentas y enlaces ────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number }[] = [
    { k: "evisa", name: "Thai e-Visa", url: "thaievisa.go.th", plan: "Cuenta gratis", at: 3000 },
    { k: "embassy", name: "Embajada en Madrid · ficha DTV", url: "madrid.thaiembassy.org › DTV", plan: "La que manda", at: 6500 },
    { k: "justice", name: "Antecedentes penales", url: "sede.mjusticia.gob.es", plan: "Cl@ve o certificado", at: 11000 },
    { k: "wise", name: "Wise o tu banco", url: "wise.com/register", plan: "Certificado de saldo", at: 15000 },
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
                <Tag tone="ok">{r.plan}</Tag>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 910, top: 140, width: 310, padding: 20, ...pop(inn(t, 7500, 500)) }}>
        <b style={{ fontSize: 16 }}>Lee la ficha de Madrid, no un blog</b>
        <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Cada misión fija su lista. La de Madrid se actualizó el 22-9-2026: es la que te van a aplicar.</p>
      </div>
    </div>
  );
}

// ── 06 · Descargables ─────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "costes-plazos-dtv.xlsx", use: "Costes, cronograma, estancias, remesas y alternativas.", at: 3500 },
  { ext: "DOCX", color: "#2b579a", file: "guia-senior-dtv-tailandia.docx", use: "Requisitos, riesgos, impuestos y preguntas, con fuentes.", at: 9000 },
  { ext: "ZIP", color: "#7c5c2e", file: "documentos-modelo-dtv.zip", use: "Checklist y cartas modelo editables.", at: 10500 },
  { ext: "ICS", color: C, file: "calendario-obligaciones-dtv.ics", use: "Cada plazo en tu agenda.", at: 12000 },
  { ext: "CSV", color: "#00897b", file: "calendario-obligaciones-dtv.csv", use: "El calendario en tabla.", at: 13000 },
  { ext: "MD", color: "#3d3950", file: "prompts-asesores-dtv.md", use: "Cinco prompts para preparar asesorías.", at: 14000 },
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
  const ah = t < 7500 ? typed("21000", t, 6200, 6) : "21000";
  const fx = t < 9500 ? "37" : t < 14500 ? typed("37", t, 10500, 4) || "" : "37";
  const thb = t >= 14500 ? count(t, 14500, 16500, 0, 777000) : 0;
  const cell = t < 4500 ? "C5" : t < 9500 ? "C8" : t < 14500 ? "C9" : "C10";
  const fxl = t < 4500 ? "Español" : t < 9500 ? ah : t < 14500 ? "37  ← ejemplo: pon el del día" : "=C8*C9";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={780} h={630} url="costes-plazos-dtv.xlsx · Supuestos" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Supuestos" cell={cell} formula={fxl}>
          <div style={{ display: "grid", gridTemplateColumns: "34px 420px 1fr", fontSize: 13 }}>
            <KV r={4} k={<b style={{ color: C_DARK }}>Tú</b>} v="" />
            <KV r={5} k="Pasaporte" v={t < 3000 ? "" : "Español"} input on={t >= 3000 && t < 6000} />
            <KV r={6} k="Residencia permanente (país)" v={t < 3500 ? "" : "España"} input on={t >= 3000 && t < 6000} />
            <KV r={7} k="Categoría DTV" v={t < 5000 ? "" : "Workcation"} input on={t >= 4500 && t < 6200} />
            <KV r={8} k="Ahorros acreditables (€)" v={ah ? es(Number(ah)) : ""} input on={t >= 6200 && t < 9500} />
            <KV r={9} k="Tipo de cambio EUR/THB del día" v={fx} input on={t >= 9500 && t < 14500} />
            <KV r={10} k="Fondos en THB" v={thb ? es(thb) : ""} calc on={t >= 14500 && t < 19500} />
            <KV r={11} k="¿Llegas a 500.000 THB?" v={t > 16500 ? <span style={{ color: OK }}>✓ Sí · margen 55 %</span> : ""} calc on={t >= 16500 && t < 19500} />
            <KV r={12} k={<b style={{ color: C_DARK }}>Plan</b>} v="" />
            <KV r={13} k="Ingresos anuales (€)" v="54.000" input />
            <KV r={14} k="País de quien te paga" v="Alemania · EE. UU." input />
            <KV r={15} k="Fecha de llegada" v="01/03/2027" input />
            <KV r={16} k="Remesa mensual prevista (€)" v="2.000" input />
            <KV r={17} k="Misión donde pides" v="Embajada en Madrid" input />
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 870, top: 90, width: 350, padding: 22, ...rise(inn(t, 9500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>El cambio lo pones tú</b>
        <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>
          37 es un <b>ejemplo</b>, no un dato. Copia el cambio del día de Wise o de tu banco, y deja un <b>10 %</b> de margen: el saldo en THB baja si el euro cae.
        </p>
      </div>
      <div style={{ ...panel, left: 870, top: 330, width: 350, padding: 22, ...pop(inn(t, 15200, 500)) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>21.000 € × 37</small>
        <b style={{ display: "block", fontSize: 34, color: C_DARK }}>{es(thb)} THB</b>
        <div style={{ height: 12, borderRadius: 6, background: "#eef0f4", marginTop: 10, overflow: "hidden", position: "relative" }}>
          <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${Math.min(100, (thb / 800000) * 100)}%`, background: C }} />
          <i style={{ position: "absolute", left: `${(500000 / 800000) * 100}%`, top: -2, bottom: -2, width: 3, background: BAD }} />
        </div>
        <small style={{ color: MUTED }}>Mínimo: 500.000 THB</small>
      </div>
      <Turn t={t} at={19500} min={3} />
    </div>
  );
}

// ── 08 · Qué es el DTV ────────────────────────────────────
function QueEs({ t }: SceneProps) {
  const facts: { at: number; k: string; v: string; tone: string }[] = [
    { at: 600, k: "Validez", v: "5 años · entradas múltiples", tone: C },
    { at: 5000, k: "Por entrada", v: "180 días", tone: C },
    { at: 7600, k: "Prórroga", v: "1 vez · hasta 180 días · Inmigración", tone: GOLD },
    { at: 11500, k: "Después", v: "Sales y vuelves a entrar con el mismo visado", tone: "#5b4bf5" },
    { at: 16500, k: "Tasa", v: "10.000 THB · en Madrid, en euros: confírmalo", tone: BAD },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Destination Thailand Visa · <em>DTV</em>
      </h2>
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }} aria-hidden>
        {[0, 1, 2, 3, 4].map((y) => (
          <g key={y} style={{ opacity: inn(t, 600 + y * 200, 400) }}>
            <rect x={110 + y * 212} y={170} width={196} height={60} rx={12} fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.25)" />
            <text x={208 + y * 212} y={207} textAnchor="middle" fill="#fff" fontSize={18} fontWeight={700}>
              Año {y + 1}
            </text>
          </g>
        ))}
        {[0, 1].map((i) => {
          const p = inn(t, 5000 + i * 2600, 1600);
          return <rect key={i} x={110 + i * 106} y={244} width={102 * p} height={22} rx={6} fill={i ? GOLD : C} />;
        })}
        <text x={160} y={292} textAnchor="middle" fill="#a7f3d0" fontSize={13} opacity={inn(t, 5600, 400)}>
          180 días
        </text>
        <text x={268} y={292} textAnchor="middle" fill="#fde68a" fontSize={13} opacity={inn(t, 8200, 400)}>
          + prórroga
        </text>
        <path d="M322 255 C 345 215, 360 215, 372 255" stroke="#fff" strokeWidth={2.5} fill="none" strokeDasharray="90" strokeDashoffset={90 * (1 - inn(t, 11800, 900))} />
        <rect x={378} y={244} width={102 * inn(t, 12600, 1400)} height={22} rx={6} fill={C} />
      </svg>
      {facts.map((f, i) => (
        <div key={f.k} style={{ position: "absolute", left: 110 + (i % 3) * 360, top: 340 + Math.floor(i / 3) * 140, width: 340, padding: "16px 20px", borderRadius: 16, background: "#fff", color: INK, borderLeft: `6px solid ${f.tone}`, ...pop(inn(t, f.at, 500)) }}>
          <small style={{ color: MUTED, fontWeight: 800, letterSpacing: ".06em" }}>{f.k.toUpperCase()}</small>
          <b style={{ display: "block", fontSize: 19, marginTop: 4, lineHeight: 1.3 }}>{f.v}</b>
        </div>
      ))}
      <div style={{ position: "absolute", left: 110, top: 640, color: "#b9b2ff", fontSize: 14, opacity: inn(t, 17000, 500) }}>Fuente: infografía DTV del Ministerio de Exteriores de Tailandia · comprobado el 04/12/2026</div>
    </div>
  );
}

// ── 09 · Categorías ───────────────────────────────────────
function Categorias({ t }: SceneProps) {
  const cats = [
    { at: 3000, k: "DTV 1 · Workcation", v: "Nómada digital, trabajo remoto, freelance, talento extranjero", doc: "Contrato, certificado de empleo o portfolio", on: true },
    { at: 8500, k: "DTV 2 · Soft power", v: "Muay thai, cocina tailandesa, tratamiento médico, deporte, seminarios", doc: "Confirmación de la actividad o cita médica", on: false },
    { at: 13500, k: "DTV 3 · Familiares", v: "Cónyuge e hijos menores de 20 años de quien tiene el DTV", doc: "Visado del titular y prueba de parentesco", on: false },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        Tres categorías · <em>una es la tuya</em>
      </h2>
      {cats.map((c, i) => (
        <div key={c.k} style={{ ...panel, left: 60 + i * 395, top: 160, width: 370, height: 300, padding: 22, ...rise(inn(t, c.at, 500), 20), ...ring(c.on && t > 4500 && t < 8500) }}>
          <b style={{ fontSize: 20, color: c.on ? C_DARK : INK }}>{c.k}</b>
          <p style={{ fontSize: 15, lineHeight: 1.45, margin: "12px 0" }}>{c.v}</p>
          <div style={{ padding: "10px 12px", borderRadius: 10, background: "#f6f5fb", fontSize: 13.5 }}>
            <b>Prueba: </b>
            {c.doc}
          </div>
          {c.on && <div style={{ marginTop: 14, ...pop(inn(t, 5000, 500)) }}><Tag tone="ok">✓ Leo</Tag></div>}
        </div>
      ))}
      <div style={{ ...panel, left: 160, top: 500, width: 960, padding: "18px 24px", background: "#fdecea", ...pop(inn(t, 17500, 500)) }}>
        <b style={{ color: "#b3261e", fontSize: 17 }}>Workcation ≠ permiso de trabajo en Tailandia</b>
        <p style={{ margin: "6px 0 0", fontSize: 15, color: "#5c1d18" }}>Clientes, empleador y pagos de fuera. Un cliente tailandés o un trabajo local exige permiso de trabajo.</p>
      </div>
    </div>
  );
}

// ── 10 · Reglas de 2026 ───────────────────────────────────
function Reglas2026({ t }: SceneProps) {
  const crossed = inn(t, 20500, 900);
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ position: "absolute", left: 80, top: 60, padding: "8px 16px", borderRadius: 999, background: BAD, color: "#fff", fontWeight: 800, ...pop(inn(t, 300, 500)) }}>CAMBIO · 31 de agosto de 2026</div>
      <div style={{ ...panel, left: 80, top: 130, width: 560, padding: 26, ...rise(inn(t, 4500, 600), 20) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>DÓNDE PIDES</small>
        <b style={{ display: "block", fontSize: 22, margin: "6px 0 10px", lineHeight: 1.3 }}>En la misión del país de tu nacionalidad o de tu residencia permanente</b>
        <div style={{ padding: "12px 14px", borderRadius: 12, background: "#effaf7", fontSize: 15, lineHeight: 1.45, ...rise(inn(t, 11000, 500), 8) }}>
          <b>Madrid:</b> nacionales o residentes permanentes de España o Andorra.
        </div>
      </div>
      <div style={{ ...panel, left: 680, top: 130, width: 520, padding: 26, ...rise(inn(t, 15500, 600), 20) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>DOCUMENTO NUEVO</small>
        <b style={{ display: "block", fontSize: 22, margin: "6px 0 10px" }}>Certificado de antecedentes penales</b>
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.45, color: "#3d3950" }}>Del país de tu nacionalidad o de residencia permanente. Madrid puede pedir el de otros países donde hayas vivido.</p>
      </div>
      <div style={{ position: "absolute", left: 80, top: 440, width: 1120, display: "flex", gap: 16, ...rise(inn(t, 20000, 500), 16) }}>
        {["Vientián", "Kuala Lumpur", "Phnom Penh"].map((c) => (
          <div key={c} style={{ flex: 1, position: "relative", padding: "18px 20px", borderRadius: 16, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.25)", color: "#fff", fontSize: 18, fontWeight: 700 }}>
            Pedirlo en {c}
            <i style={{ position: "absolute", left: 16, right: 16, top: "50%", height: 3, background: BAD, transform: `scaleX(${crossed})`, transformOrigin: "left" }} />
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 80, top: 560, color: "#b9b2ff", fontSize: 15, opacity: inn(t, 21500, 500) }}>…si no tienes allí residencia permanente. Fuente: Embajada en Madrid (22-9-2026) y MFA.</div>
    </div>
  );
}

// ── 11 · Dónde pides ──────────────────────────────────────
function DondePedir({ t }: SceneProps) {
  const node = (x: number, y: number, w: number, at: number, bg: string, children: ReactNode, color = "#fff"): ReactNode => (
    <div style={{ position: "absolute", left: x, top: y, width: w, padding: "16px 20px", borderRadius: 18, background: bg, color, boxShadow: "0 20px 50px rgba(0,0,0,.3)", ...pop(inn(t, at, 600)) }}>{children}</div>
  );
  const line = (d: string, at: number, color: string) => <path d={d} stroke={color} strokeWidth={3} fill="none" strokeDasharray="600" strokeDashoffset={600 * (1 - inn(t, at, 900))} />;
  return (
    <div className="axr-vs axr-vs--dark">
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }} aria-hidden>
        {line("M640 150 C 640 210, 230 200, 230 260", 3600, "#5eead4")}
        {line("M640 150 L640 260", 10000, "#ffb547")}
        {line("M640 150 C 640 210, 1050 200, 1050 260", 16000, "#f87171")}
      </svg>
      {node(420, 50, 440, 0, "#fff", (
        <div style={{ textAlign: "center" }}>
          <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>¿DESDE DÓNDE PIDES?</small>
          <b style={{ display: "block", fontSize: 23, marginTop: 4 }}>Tu nacionalidad y tu residencia</b>
        </div>
      ), INK)}
      {node(60, 270, 340, 4000, "#0f766e", (
        <>
          <b style={{ fontSize: 14, opacity: 0.85 }}>ESPAÑOL/A O RESIDENTE PERMANENTE</b>
          <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>Thai e-Visa → Madrid</div>
          <div style={{ fontSize: 14.5, marginTop: 6, lineHeight: 1.4 }}>Es el caso de Leo. Misión: Embajada Real de Tailandia en Madrid.</div>
        </>
      ))}
      {node(470, 270, 340, 10500, "#b45309", (
        <>
          <b style={{ fontSize: 14, opacity: 0.85 }}>OTRA NACIONALIDAD · RESIDENCIA TEMPORAL</b>
          <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>Pregunta antes</div>
          <div style={{ fontSize: 14.5, marginTop: 6, lineHeight: 1.4 }}>Escribe a la embajada antes de pagar: la ficha habla de residencia permanente.</div>
        </>
      ))}
      {node(880, 270, 340, 16500, "#9f1239", (
        <>
          <b style={{ fontSize: 14, opacity: 0.85 }}>YA ESTÁS EN TAILANDIA</b>
          <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>Sal antes de pedir</div>
          <div style={{ fontSize: 14.5, marginTop: 6, lineHeight: 1.4 }}>Varias fuentes indican que el portal rechaza solicitudes desde dentro. Pide desde casa.</div>
        </>
      ))}
      <Turn t={t} at={20500} min={4} />
    </div>
  );
}

// ── 12 · Fondos ───────────────────────────────────────────
function Fondos({ t }: SceneProps) {
  const months = ["Sep 2026", "Oct 2026", "Nov 2026"];
  const bal = [19400, 20300, 21000];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 560, height: 590, padding: 26, ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>EL REQUISITO QUE MÁS RECHAZA</small>
        <b style={{ display: "block", fontSize: 44, color: C_DARK, marginTop: 6 }}>{es(count(t, 400, 2400, 0, 500000))} THB</b>
        <div style={{ display: "grid", gap: 12, marginTop: 18 }}>
          <div style={{ padding: "14px 16px", borderRadius: 12, border: `2px solid ${t > 4500 && t < 9500 ? C : LINE}`, ...rise(inn(t, 4500, 400), 8) }}>
            <b>Madrid</b>
            <div style={{ fontSize: 14.5, marginTop: 4, color: "#3d3950" }}>Extracto o certificado de saldo con 500.000 THB, o carta de patrocinio. No fija meses.</div>
          </div>
          <div style={{ padding: "14px 16px", borderRadius: 12, border: `2px solid ${t > 9500 && t < 15000 ? C : LINE}`, ...rise(inn(t, 9500, 400), 8) }}>
            <b>Tokio (ejemplo del MFA)</b>
            <div style={{ fontSize: 14.5, marginTop: 4, color: "#3d3950" }}>3 meses de extractos con ese saldo mínimo, emitidos hace menos de un mes.</div>
          </div>
          <div style={{ padding: "14px 16px", borderRadius: 12, background: "#fff8e6", border: "1px solid #f5d38a", ...pop(inn(t, 15000, 500)) }}>
            <b style={{ color: "#8a5a00" }}>Truco senior</b>
            <div style={{ fontSize: 14.5, marginTop: 4, color: "#5c4a1e" }}>Certificado de saldo + 3 meses de extractos, aunque no los pidan. Un saldo que aparece el día antes es un rechazo de manual.</div>
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 660, top: 50, width: 560, height: 590, padding: 26, ...rise(inn(t, 15500, 600), 24) }}>
        <b style={{ fontSize: 18 }}>Extractos de Leo · saldo a fin de mes</b>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 30, height: 300, marginTop: 30, padding: "0 20px", borderBottom: `2px solid ${LINE}`, position: "relative" }}>
          <i style={{ position: "absolute", left: 0, right: 0, bottom: (13514 / 22000) * 300, borderTop: `2px dashed ${BAD}` }} />
          {months.map((m, i) => (
            <div key={m} style={{ flex: 1, textAlign: "center" }}>
              <b style={{ fontSize: 14 }}>{es(Math.round(bal[i] * inn(t, 16000 + i * 400, 900)))} €</b>
              <div style={{ height: (bal[i] / 22000) * 300 * inn(t, 16000 + i * 400, 900), background: C, borderRadius: "8px 8px 0 0", marginTop: 6 }} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-around", marginTop: 8, color: MUTED, fontSize: 13 }}>
          {months.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
        <p style={{ marginTop: 18, fontSize: 14.5, lineHeight: 1.45, ...rise(inn(t, 19500, 500), 8) }}>
          Línea roja: 500.000 THB ≈ 13.514 € al cambio de ejemplo de 37. Leo: 21.000 € = <b>777.000 THB</b>.
        </p>
      </div>
    </div>
  );
}

// ── 13 · Documentos ───────────────────────────────────────
function Documentos({ t }: SceneProps) {
  const at = [3500, 5500, 8000, 10000, 12000, 19500];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 700, height: 610, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>01-CHECKLIST-DOCUMENTOS.MD</small>
        <h3 style={{ margin: "6px 0 16px", fontSize: 26 }}>La carpeta del DTV</h3>
        <div style={{ display: "grid", gap: 10 }}>
          {DOCS.map((d, i) => {
            const ok = t > at[i] + 700;
            return (
              <div key={d.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 14px", borderRadius: 12, border: `2px solid ${d.nuevo && ok ? "#e08a00" : ok ? "#bfe7df" : LINE}`, background: d.nuevo && ok ? "#fff8e6" : "#fff", ...rise(inn(t, at[i], 400), 10) }}>
                <span style={{ width: 28, height: 28, borderRadius: "50%", background: ok ? (d.nuevo ? "#e08a00" : OK) : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, flex: "none" }}>{d.nuevo ? "!" : "✓"}</span>
                <b style={{ width: 106, flex: "none" }}>{d.k}</b>
                <span style={{ fontSize: 13.5, lineHeight: 1.35 }}>{d.v}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 800, top: 40, width: 420, padding: 22, ...rise(inn(t, 14000, 500), 16), ...ring(t > 14000 && t < 19500) }}>
        <b style={{ fontSize: 16 }}>Carta de cliente (modelo del kit)</b>
        <div style={{ marginTop: 12, padding: 14, borderRadius: 10, background: "#faf9fd", fontSize: 12.5, lineHeight: 1.5, color: "#3d3950", height: 230, overflow: "hidden" }}>
          {typed("Confirmamos que Leo Arranz presta servicios de desarrollo web a [cliente], con sede en Berlín, desde marzo de 2024, de forma continuada y en remoto. Facturación media: [importe] € al mes. Ningún cliente ni pagador está en Tailandia.", t, 14600, 55)}
        </div>
      </div>
      <div style={{ ...panel, left: 800, top: 380, width: 420, padding: 22, ...pop(inn(t, 19800, 500)) }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Glyph k="justice" size={38} />
          <b style={{ fontSize: 15.5 }}>Antecedentes penales · en línea</b>
        </div>
        <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>sede.mjusticia.gob.es con Cl@ve o certificado digital. Pregunta a la embajada si lo quieren traducido o legalizado.</p>
      </div>
      <Turn t={t} at={22500} min={6} />
    </div>
  );
}

// ── 14 · Portal e-Visa ────────────────────────────────────
function EVisa({ t }: SceneProps) {
  const step = t < 5000 ? 0 : t < 10000 ? 1 : t < 15000 ? 2 : t < 20000 ? 3 : 4;
  const files = ["01-pasaporte.pdf · 0,8 MB", "02-foto.jpg · 0,4 MB", "03-residencia-dni.pdf · 0,6 MB", "04-fondos-3-meses.pdf · 2,1 MB", "05-carta-cliente.pdf · 0,3 MB", "06-antecedentes.pdf · 0,2 MB"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={24} w={1160} h={620} url="thaievisa.go.th · New application" style={rise(inn(t, 0, 600), 30)}>
        <EVisaShell step={step}>
          {step === 0 && (
            <div style={{ padding: 30, display: "grid", gap: 16, width: 460 }}>
              <b style={{ fontSize: 22 }}>Crear cuenta</b>
              <Field label="Correo" value="leo.arranz@correo-ejemplo.com" at={600} t={t} on={t < 2500} />
              <Field label="Nacionalidad" value="Spain" at={2500} t={t} on={t >= 2500} />
              <span style={{ padding: "10px 16px", borderRadius: 10, background: THAI, color: "#fff", fontWeight: 700, width: 180, textAlign: "center" }}>Crear cuenta</span>
            </div>
          )}
          {step === 1 && (
            <div style={{ padding: 30, display: "grid", gap: 16, width: 560 }}>
              <b style={{ fontSize: 22 }}>¿Dónde solicitas?</b>
              <Field label="Country / territory where you are applying" value="Spain" at={5400} t={t} on={t < 7400} />
              <Field label="Embassy / Consulate" value="Royal Thai Embassy, Madrid" at={7400} t={t} on={t >= 7400} />
            </div>
          )}
          {step === 2 && (
            <div style={{ padding: 30, display: "grid", gap: 16, width: 560 }}>
              <b style={{ fontSize: 22 }}>Tipo de visado</b>
              <Field label="Visa type" value="Destination Thailand Visa (DTV)" at={10400} t={t} on={t < 12500} />
              <Field label="Purpose" value="Workcation (remote worker / freelancer)" at={12500} t={t} on={t >= 12500} />
            </div>
          )}
          {step === 3 && (
            <div style={{ padding: 26, display: "grid", gap: 9 }}>
              <b style={{ fontSize: 22 }}>Documentos · JPG o PDF, máximo 3 MB</b>
              {files.map((f, i) => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 10, background: "#f6f7fb", fontSize: 14, ...rise(inn(t, 15300 + i * 600, 400), 6) }}>
                  <span style={{ width: 22, height: 22, borderRadius: 6, background: OK, color: "#fff", display: "grid", placeItems: "center", fontSize: 12 }}>✓</span>
                  {f}
                  <span style={{ marginLeft: "auto", width: 120, height: 6, borderRadius: 3, background: "#e3e5ef", overflow: "hidden" }}>
                    <i style={{ display: "block", height: "100%", width: `${inn(t, 15300 + i * 600, 500) * 100}%`, background: C }} />
                  </span>
                </div>
              ))}
            </div>
          )}
          {step === 4 && (
            <div style={{ padding: 30, display: "grid", gap: 14, width: 620 }}>
              <b style={{ fontSize: 22 }}>Revisión y pago</b>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px", borderRadius: 10, background: "#f6f7fb" }}>
                <span>DTV · Madrid · workcation</span>
                <b>10.000 THB (equivalente en EUR)</b>
              </div>
              <span style={{ padding: "11px 18px", borderRadius: 10, background: t > 21500 ? OK : THAI, color: "#fff", fontWeight: 700, width: 240, textAlign: "center" }}>{t > 21500 ? "✓ Pagado" : "Pagar con tarjeta"}</span>
              <div style={{ ...pop(inn(t, 22500, 500)), padding: "12px 14px", borderRadius: 10, border: `2px dashed ${C}`, fontFamily: "ui-monospace, Menlo, monospace" }}>Nº de solicitud: DTV-MAD-2027-XXXXXX · guárdalo</div>
            </div>
          )}
        </EVisaShell>
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [3800, [330, 380]],
          [4400, [200, 380]],
          [9000, [420, 300]],
          [14000, [420, 300]],
          [20500, [520, 420]],
          [21200, [270, 395]],
        ]}
        clicks={[4400, 21200]}
      />
      <Toast t={t} at={23000} until={26000} x={720} y={600} tone="ok">
        Solicitud enviada · aprobación por correo
      </Toast>
    </div>
  );
}

// ── 15 · Plazos ───────────────────────────────────────────
function Plazos({ t }: SceneProps) {
  const steps = [
    { at: 3000, k: "Envío", v: "8 ene 2027" },
    { at: 4500, k: "Revisión", v: "La embajada no publica plazo" },
    { at: 8000, k: "Margen", v: "≥ 2 meses antes del vuelo" },
    { at: 13500, k: "Si piden algo", v: "Contesta por correo" },
    { at: 18000, k: "Aprobación", v: "Por correo · imprímela" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Los plazos <em>reales</em>
      </h2>
      <div style={{ position: "absolute", left: 100, top: 330, width: 1080, height: 6, borderRadius: 3, background: "rgba(255,255,255,.15)" }}>
        <i style={{ display: "block", height: "100%", width: `${inn(t, 2800, 16000) * 100}%`, background: C, borderRadius: 3 }} />
      </div>
      {steps.map((s, i) => (
        <div key={s.k} style={{ position: "absolute", left: 60 + i * 230, top: i % 2 ? 370 : 160, width: 200, padding: "14px 16px", borderRadius: 14, background: "#fff", color: INK, ...pop(inn(t, s.at, 500)) }}>
          <small style={{ color: C, fontWeight: 800 }}>{s.k.toUpperCase()}</small>
          <b style={{ display: "block", fontSize: 16, marginTop: 4, lineHeight: 1.3 }}>{s.v}</b>
        </div>
      ))}
      <Rule t={t} at={8500} until={22000} label="Triquiñuela" style={{ left: 240, top: 560, width: 800 }}>
        Billete con cambio gratis. Si la aprobación se retrasa, mueves el vuelo; si es no reembolsable, lo pierdes.
      </Rule>
    </div>
  );
}

// ── 16 · Estancias ────────────────────────────────────────
function Estancias({ t }: SceneProps) {
  const rows = [
    ["1", "01/03/2027", "27/08/2027", "09/08/2027", "162", <Tag key="a" tone="ok">✓ sale antes</Tag>],
    ["—", "Vuelta a España", "", "10/08 → 30/08", "21 ES", <Tag key="b" tone="mute">ES</Tag>],
    ["2", "31/08/2027", "26/02/2028", "31/12/2027", "123", <Tag key="c" tone="info">sigue en 2028</Tag>],
  ];
  const tot = t > 15000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={420} url="costes-plazos-dtv.xlsx · Estancias" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Estancias" cell={t < 10000 ? "C5" : "C7"} formula={t < 10000 ? "=B5+179  → último día permitido" : "=B7+179"}>
          <Grid
            t={t}
            at={1500}
            every={1800}
            rowH={46}
            font={13.5}
            numbers
            firstRow={5}
            hl={t < 10000 ? [0] : [2]}
            cols={[
              { h: "Entrada", w: 70, align: "center" },
              { h: "Fecha de entrada", w: 170 },
              { h: "Último día permitido", w: 190 },
              { h: "Salida real", w: 170 },
              { h: "Días", w: 110, align: "right" },
              { h: "Estado", w: 200 },
            ]}
            rows={rows}
          />
          {tot && (
            <div style={{ position: "absolute", left: 40, right: 40, bottom: 18, display: "flex", gap: 14, ...rise(inn(t, 15000, 500), 8) }}>
              <Tag tone="info" style={{ fontSize: 14, padding: "6px 12px" }}>Días en Tailandia 2027: 285</Tag>
              <Tag tone="warn" style={{ fontSize: 14, padding: "6px 12px" }}>Días en España 2027: 80</Tag>
              <Tag tone="ok" style={{ fontSize: 14, padding: "6px 12px" }}>≥ 180 → residente fiscal en Tailandia</Tag>
            </div>
          )}
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 40, top: 470, width: 760, padding: 20, ...rise(inn(t, 5000, 500), 16) }}>
        <StayBar t={t} at={5200} />
        <div style={{ display: "flex", justifyContent: "space-between", color: MUTED, fontSize: 12.5, marginTop: 6 }}>
          {["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"].map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 830, top: 470, width: 410, padding: 20, ...pop(inn(t, 16000, 500)) }}>
        <b style={{ fontSize: 16 }}>¿Y si se queda?</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Prórroga en Inmigración (TM.7): hasta 180 días más, <b>1.900 THB</b>. Una vez por entrada.</p>
      </div>
      <Turn t={t} at={20500} min={4} />
    </div>
  );
}

// ── 17 · TM30 y 90 días ───────────────────────────────────
function Avisos({ t }: SceneProps) {
  const day = Math.min(90, count(t, 9500, 14000, 0, 90));
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 560, height: 560, padding: 26, ...rise(inn(t, 3500, 600), 24) }}>
        <Glyph k="immig" size={44} />
        <b style={{ display: "block", fontSize: 26, marginTop: 10 }}>TM30 · aviso de dirección</b>
        <p style={{ fontSize: 16, lineHeight: 1.5, color: "#3d3950" }}>Quien te aloja (hotel, casero) comunica a Inmigración dónde vives.</p>
        <div style={{ display: "grid", gap: 10, marginTop: 10 }}>
          {[
            ["Hotel", "Lo hace solo", "ok"],
            ["Alquiler particular", "Se olvida: pide el resguardo al firmar", "warn"],
            ["Sin resguardo", "Problemas en la prórroga o el aviso de 90 días", "bad"],
          ].map(([k, v, tone], i) => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, background: "#f6f5fb", ...rise(inn(t, 5000 + i * 700, 400), 8) }}>
              <b style={{ width: 150 }}>{k}</b>
              <Tag tone={tone as "ok" | "warn" | "bad"}>{v}</Tag>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 660, top: 60, width: 560, height: 560, padding: 26, ...rise(inn(t, 9500, 600), 24) }}>
        <b style={{ fontSize: 26 }}>TM47 · aviso de 90 días</b>
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 20 }}>
          <Donut size={170} parts={[{ v: day, c: day >= 90 ? GOLD : C }]} total={90}>
            <b style={{ fontSize: 40 }}>{day}</b>
            <small style={{ display: "block", color: MUTED }}>de 90 días</small>
          </Donut>
          <div style={{ display: "grid", gap: 10, fontSize: 15 }}>
            <span style={rise(inn(t, 14500, 400), 6)}>1.º · en persona (lo habitual)</span>
            <span style={rise(inn(t, 15500, 400), 6)}>2.º y siguientes · tm47.immigration.go.th</span>
            <span style={{ ...rise(inn(t, 18500, 400), 6), fontWeight: 700, color: C_DARK }}>Salir del país reinicia la cuenta</span>
          </div>
        </div>
        <p style={{ marginTop: 26, fontSize: 14, color: MUTED, ...rise(inn(t, 16000, 400), 6) }}>Leo: entra el 01/03/2027 → primer aviso el 29/05/2027. Ya está en su calendario .ics.</p>
      </div>
    </div>
  );
}

// ── 18 · Residencia fiscal ────────────────────────────────
function Residencia({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 540, height: 360, padding: 26, ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>TAILANDIA · REVENUE CODE, ART. 41</small>
        <b style={{ display: "block", fontSize: 24, marginTop: 6 }}>Residente con 180 días o más en el año natural</b>
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 20 }}>
          <Donut size={150} parts={[{ v: 285 * inn(t, 6500, 2000), c: C }]} total={365}>
            <b style={{ fontSize: 34 }}>{count(t, 6500, 8500, 0, 285)}</b>
            <small style={{ display: "block", color: MUTED }}>días TH</small>
          </Donut>
          <span style={pop(inn(t, 9000, 500))}>
            <Tag tone="ok" style={{ fontSize: 14 }}>✓ Residente en Tailandia 2027</Tag>
          </span>
        </div>
      </div>
      <div style={{ ...panel, left: 640, top: 60, width: 580, height: 360, padding: 26, ...rise(inn(t, 11500, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>ESPAÑA · LEY DEL IRPF, ART. 9</small>
        <b style={{ display: "block", fontSize: 24, marginTop: 6 }}>Más de 183 días, o el núcleo de intereses aquí</b>
        <div style={{ display: "grid", gap: 8, marginTop: 16, fontSize: 15 }}>
          <span style={rise(inn(t, 12500, 400), 6)}>Días en España: <b>80</b> → no llega a 183</span>
          <span style={rise(inn(t, 16500, 400), 6)}>Núcleo de actividades o intereses económicos: <b style={{ color: BAD }}>¿sigue aquí?</b></span>
          <span style={rise(inn(t, 18000, 400), 6)}>Familia (cónyuge, hijos menores) en España: presunción</span>
        </div>
      </div>
      <div style={{ ...panel, left: 200, top: 460, width: 880, padding: "20px 26px", background: "#ecebff", ...pop(inn(t, 21000, 500)) }}>
        <b style={{ color: "#4a3bd6", fontSize: 17 }}>Si los dos te reclaman: convenio España–Tailandia, art. 4</b>
        <p style={{ margin: "6px 0 0", fontSize: 15, color: "#2b2560" }}>Vivienda permanente → centro de intereses vitales → estancia habitual → nacionalidad. BOE 9-10-1998, con cambios del instrumento multilateral.</p>
      </div>
    </div>
  );
}

// ── 19 · Remesas ──────────────────────────────────────────
function Remesas({ t }: SceneProps) {
  const base = REMESAS.totalTHB;
  const shown = t > 12500 ? count(t, 12500, 15000, 0, base) : 0;
  const rows = TRAMOS.slice(0, 5).map(([a, b, r], i) => {
    const part = Math.max(0, Math.min(base, b ?? base) - a);
    return [`${es(a)} – ${b === null ? "…" : es(b)}`, `${r} %`, part > 0 ? es(part) : "0", <b key={i}>{es(Math.round(part * (r / 100)))}</b>];
  });
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 40, width: 520, height: 620, padding: 24, ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>ÓRDENES P.161/2566 Y P.162/2566</small>
        <b style={{ display: "block", fontSize: 22, margin: "6px 0 14px" }}>¿Tributa lo que traigo?</b>
        {[
          { at: 1500, q: "¿Eres residente ese año (≥ 180 días)?", a: "Sí", ok: true },
          { at: 6000, q: "¿El ingreso es de un año en que eras residente?", a: "Sí, 2027", ok: true },
          { at: 8500, q: "¿Es de antes del 1-1-2024?", a: "No", ok: true },
          { at: 12500, q: "¿Lo traes a Tailandia?", a: "2.000 €/mes", ok: true },
        ].map((s) => (
          <div key={s.q} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", borderRadius: 12, border: `1px solid ${LINE}`, marginBottom: 10, ...rise(inn(t, s.at, 400), 8) }}>
            <span style={{ flex: 1, fontSize: 14.5 }}>{s.q}</span>
            <Tag tone="warn">{s.a}</Tag>
          </div>
        ))}
        <div style={{ marginTop: 12, padding: "14px 16px", borderRadius: 12, background: "#fdecea", ...pop(inn(t, 13500, 500)) }}>
          <b style={{ color: "#b3261e" }}>→ Tributa en Tailandia</b>
          <div style={{ fontSize: 13.5, color: "#5c1d18", marginTop: 4 }}>Con crédito por el impuesto pagado fuera, si lo hay y el convenio lo permite.</div>
        </div>
        <div style={{ marginTop: 12, padding: "12px 14px", borderRadius: 12, background: "#fff8e6", fontSize: 13.5, color: "#5c4a1e", ...pop(inn(t, 23000, 500)) }}>
          <b>Exención «mismo año o el siguiente»:</b> borrador, no ley a 4-12-2026.
        </div>
      </div>
      <AppWindow x={600} y={40} w={640} h={620} url="costes-plazos-dtv.xlsx · Remesas" style={rise(inn(t, 12000, 600), 30)}>
        <SheetShell active="Remesas" cell={t < 18500 ? "C6" : "C16"} formula={t < 18500 ? "=C4*C5*Supuestos!C9" : "=SUMAPRODUCTO((C6>A10:A17)*(C6-A10:A17)*(D10:D17-D9:D16))"}>
          <div style={{ padding: "12px 16px", display: "grid", gap: 6, fontSize: 13.5 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>2.000 € × 10 meses × 37 (ejemplo)</span>
              <b style={{ fontSize: 18, color: C_DARK }}>{es(shown)} THB</b>
            </div>
          </div>
          <div style={{ opacity: inn(t, 15500, 500) }}>
            <Grid
              t={t}
              at={15500}
              every={300}
              rowH={34}
              cols={[
                { h: "Tramo (THB)", w: 220 },
                { h: "Tipo", w: 70, align: "right" },
                { h: "Base en tramo", w: 150, align: "right" },
                { h: "Impuesto", w: 150, align: "right" },
              ]}
              rows={rows}
            />
          </div>
          <div style={{ position: "absolute", left: 16, right: 16, bottom: 16, padding: "14px 16px", borderRadius: 12, background: "#fff4dc", display: "flex", justifyContent: "space-between", alignItems: "center", ...pop(inn(t, 18500, 500)) }}>
            <span>Impuesto estimado antes de deducciones</span>
            <b style={{ fontSize: 24 }}>{es(count(t, 18600, 20500, 0, REMESAS.impuestoTHB))} THB</b>
          </div>
        </SheetShell>
      </AppWindow>
      <Turn t={t} at={24500} min={5} />
    </div>
  );
}

// ── 20 · Dos cuentas ──────────────────────────────────────
function DosCuentas({ t }: SceneProps) {
  const flowA = inn(t, 11000, 2500);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Dos bolsas, <em>dos años</em>
      </h2>
      {[
        { x: 80, at: 4500, title: "Saldo A · ahorros 2026", sub: "Leo no era residente en Tailandia", amt: "21.000 €", tone: OK, tag: "No tributa al traerlo" },
        { x: 80, at: 6500, title: "Saldo B · facturación 2027", sub: "Año con residencia en Tailandia", amt: "54.000 €", tone: BAD, tag: "Tributa si lo traes", y: 380 },
      ].map((b) => (
        <div key={b.title} style={{ ...panel, left: b.x, top: b.y ?? 160, width: 440, padding: 22, ...rise(inn(t, b.at, 500), 20), borderLeft: `8px solid ${b.tone}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Glyph k="wise" size={34} />
            <b style={{ fontSize: 18 }}>{b.title}</b>
          </div>
          <div style={{ color: MUTED, fontSize: 14, marginTop: 4 }}>{b.sub}</div>
          <b style={{ display: "block", fontSize: 30, marginTop: 8 }}>{b.amt}</b>
          <Tag tone={b.tone === OK ? "ok" : "bad"}>{b.tag}</Tag>
        </div>
      ))}
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }} aria-hidden>
        <path d="M520 240 C 640 240, 680 330, 800 330" stroke={OK} strokeWidth={5} fill="none" strokeDasharray="320" strokeDashoffset={320 * (1 - flowA)} />
        <circle cx={r2(520 + 280 * flowA)} cy={r2(240 + 90 * ease.inOut(flowA))} r={8} fill="#fff" opacity={flowA > 0 && flowA < 1 ? 1 : 0} />
      </svg>
      <div style={{ ...panel, left: 800, top: 250, width: 400, padding: 22, ...pop(inn(t, 11500, 500)) }}>
        <b style={{ fontSize: 18 }}>Chiang Mai · gastos 2027</b>
        <p style={{ margin: "8px 0 0", fontSize: 14.5, lineHeight: 1.45 }}>Vive del saldo A, con extractos de cierre de 2026 guardados. Lo que traiga de B, lo declara.</p>
      </div>
      <Rule t={t} at={16500} until={24000} label="Legal" style={{ left: 120, top: 600, width: 1040 }}>
        Planificar no es ocultar: guarda extractos de cada saldo y confírmalo con una asesoría tailandesa. Sacar en cajeros de Tailandia con tarjeta extranjera también puede ser remesa.
      </Rule>
    </div>
  );
}

// ── 21 · España ───────────────────────────────────────────
function Espana({ t }: SceneProps) {
  const items = [
    { at: 4000, k: "Modelo 030", v: "Comunica tu domicilio en el extranjero a la AEAT." },
    { at: 8500, k: "Autónomos e IVA", v: "Revisa el alta en el RETA y cómo facturas desde fuera." },
    { at: 13500, k: "Certificado TH", v: "Certificado de residencia fiscal tailandés: tu prueba ante Hacienda." },
    { at: 18500, k: "Lista no cooperativas", v: "Compruébala el año que te vas (art. 8.2 LIRPF)." },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        El lado español: <em>cierra bien</em>
      </h2>
      {items.map((it, i) => (
        <div key={it.k} style={{ ...panel, left: 80 + (i % 2) * 570, top: 170 + Math.floor(i / 2) * 210, width: 540, height: 180, padding: 24, ...rise(inn(t, it.at, 500), 20), ...ring(t >= it.at && t < it.at + 4000) }}>
          <span style={{ fontSize: 28, fontWeight: 800, color: C }}>0{i + 1}</span>
          <b style={{ display: "block", fontSize: 21, marginTop: 4 }}>{it.k}</b>
          <p style={{ margin: "8px 0 0", fontSize: 15.5, lineHeight: 1.45, color: "#3d3950" }}>{it.v}</p>
        </div>
      ))}
    </div>
  );
}

// ── 22 · Costes ───────────────────────────────────────────
function Costes({ t }: SceneProps) {
  const rows = [
    ["Tasa DTV (cada 5 años)", "10.000", "1", "10.000", "0"],
    ["Prórroga TM.7 (si te quedas)", "1.900", "0", "0", "según plan"],
    ["Antecedentes y traducciones", "confírmalo", "1", "—", "—"],
    ["Seguro de salud (12 meses)", "tu precio", "12", "tu cotización", "tu cotización"],
    ["Asesorías ES + TH", "presupuesto", "2", "—", "—"],
    ["Impuesto TH estimado", "Remesas", "1", "63.500", "según remesas"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={560} url="costes-plazos-dtv.xlsx · Costes" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Costes" cell={t < 15000 ? "E6" : "E10"} formula={t < 15000 ? "=B6*C6" : "=Remesas!C16"}>
          <Grid
            t={t}
            at={1500}
            every={700}
            rowH={50}
            font={13.5}
            numbers
            firstRow={5}
            hl={t > 10000 && t < 15000 ? [3] : t >= 15000 ? [5] : []}
            cols={[
              { h: "Concepto", w: 340 },
              { h: "Unidad (THB)", w: 170, align: "right" },
              { h: "Cant.", w: 80, align: "right" },
              { h: "Año 1 (THB)", w: 220, align: "right" },
              { h: "Años 2–5 (THB/año)", w: 230, align: "right" },
            ]}
            rows={rows}
          />
        </SheetShell>
      </AppWindow>
      <Rule t={t} at={10000} until={24000} label="Ojo" style={{ left: 200, top: 610, width: 880 }}>
        Las celdas «tu precio» y «presupuesto» se quedan en amarillo hasta que pongas tu cifra: la hoja no inventa precios.
      </Rule>
      <Turn t={t} at={19500} min={4} />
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
          4 errores que <em>tumban</em> un DTV
        </>
      }
      cards={[
        { at: 3500, title: "Pedir en un país vecino", fix: "Misión de tu país", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Lo pido en Vientián, como todo el mundo.»</span>, good: <span style={{ fontSize: 13.5 }}>Madrid, con residencia en España y antecedentes.</span> },
        { at: 8500, title: "Fondos de última hora", fix: "3 meses estables", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Transferencia de 14.000 € la víspera.</span>, good: <span style={{ fontSize: 13.5 }}>Certificado + 3 meses por encima de 500.000 THB.</span> },
        { at: 13500, title: "Solo capturas", fix: "Contrato o carta", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Un PDF con 6 capturas de webs.</span>, good: <span style={{ fontSize: 13.5 }}>Carta del cliente con importe y fecha de inicio.</span> },
        { at: 19000, title: "«Con DTV no pago»", fix: "Plan de remesas", bad: <b style={{ fontSize: 15, color: BAD }}>Trae todo, no declara.</b>, good: <span style={{ fontSize: 13.5 }}>Saldos por año, impuesto estimado y asesoría.</span> },
      ]}
    />
  );
}

// ── 24 · Asesorías ────────────────────────────────────────
function Asesor({ t }: SceneProps) {
  const qs = ["¿Sigo siendo residente en España con mi núcleo de intereses?", "¿Qué dice el art. 4 del convenio en mi caso?", "¿Cómo documento que el saldo A es de 2026?", "¿Tengo que darme de baja como autónomo?", "¿Puedo acreditar el impuesto pagado fuera?"];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 640, height: 600, padding: 24, ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>PROMPTS-ASESORES-DTV.MD</small>
        <b style={{ display: "block", fontSize: 22, margin: "6px 0 14px" }}>Tus preguntas, ordenadas por riesgo</b>
        <div style={{ display: "grid", gap: 10 }}>
          {qs.map((q, i) => (
            <div key={q} style={{ display: "flex", gap: 10, padding: "11px 14px", borderRadius: 12, background: "#f6f5fb", fontSize: 14.5, ...rise(inn(t, 5500 + i * 900, 400), 8) }}>
              <b style={{ color: C }}>{i + 1}</b>
              {q}
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 740, top: 50, width: 480, padding: 24, ...rise(inn(t, 11000, 500), 16) }}>
        <b style={{ fontSize: 17 }}>Lleva a cada consulta</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12, fontSize: 14.5 }}>
          {["Hoja de estancias (días por país)", "Extractos de cierre de año, por saldo", "Aprobación del DTV", "Contratos o cartas de clientes"].map((x, i) => (
            <span key={x} style={rise(inn(t, 11500 + i * 500, 400), 6)}>
              ✓ {x}
            </span>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 740, top: 330, width: 480, padding: 24, display: "flex", gap: 14, ...pop(inn(t, 14000, 500)) }}>
        <span style={{ flex: 1, padding: 14, borderRadius: 12, background: "#effaf7", textAlign: "center" }}>
          <b>España</b>
          <br />
          <small>Asesoría colegiada</small>
        </span>
        <span style={{ flex: 1, padding: 14, borderRadius: 12, background: "#ecebff", textAlign: "center" }}>
          <b>Tailandia</b>
          <br />
          <small>Asesoría local</small>
        </span>
      </div>
      <Turn t={t} at={16500} min={3} />
    </div>
  );
}

// ── 25 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 0, x: 60, y: 110, title: "Solicitud DTV", body: <span><b style={{ fontSize: 26 }}>6 documentos</b><br />Madrid · workcation · nº de solicitud guardado</span>, k: "evisa" as GlyphKind },
    { at: 5000, x: 660, y: 110, title: "Estancias 2027", body: <span><b style={{ fontSize: 26, color: OK }}>162 + 123</b> días · ninguna entrada pasa de 180</span>, k: "calendar" as GlyphKind },
    { at: 9500, x: 60, y: 350, title: "Remesas", body: <span>Saldo A (2026) y saldo B (2027) · impuesto estimado <b>63.500 THB</b></span>, k: "wise" as GlyphKind },
    { at: 14000, x: 660, y: 350, title: "Calendario y asesorías", body: <span><Tag tone="ok">.ics importado</Tag> <Tag tone="info">ES + TH reservadas</Tag></span>, k: "mail" as GlyphKind },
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
      <Turn t={t} at={18000} min={2} />
    </div>
  );
}

function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "DTV pedido con las reglas de 2026, estancias y remesas planificadas"],
        ["El kit", "Hoja de costes, guía, modelos, calendario y prompts"],
        ["Checklist", "Misión, fondos, antecedentes, 180 días, TM30, residencia y remesas"],
      ]}
      next="Salir de España bien"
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
  "que-es": QueEs,
  categorias: Categorias,
  "reglas-2026": Reglas2026,
  "donde-pedir": DondePedir,
  fondos: Fondos,
  documentos: Documentos,
  evisa: EVisa,
  plazos: Plazos,
  estancias: Estancias,
  avisos: Avisos,
  residencia: Residencia,
  remesas: Remesas,
  "dos-cuentas": DosCuentas,
  espana: Espana,
  costes: Costes,
  errores: Errores,
  asesor: Asesor,
  prueba: Prueba,
  cierre: Cierre,
};

// ══════════════════════════════════════════════════════════
//  Piezas comunes (copiadas del formato PRO para que cada vídeo se pueda
//  tocar sin mover los demás).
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

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

type GlyphKind = "evisa" | "embassy" | "doc" | "wise" | "revolut" | "bank" | "genki" | "safetywing" | "immig" | "rd" | "justice" | "sheets" | "calendar" | "mail";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "evisa":
      return tile(THAI, <><rect x="10" y="9" width="20" height="23" rx="3" fill="none" stroke="#fff" strokeWidth="2" /><circle cx="20" cy="18" r="4" fill="none" stroke="#fff" strokeWidth="1.8" /><path d="M14 26h12" stroke="#fff" strokeWidth="2" /></>);
    case "embassy":
      return tile("#eef0fb", <><path d="M8 16l12-7 12 7z" fill={THAI} /><path d="M11 18v11M17 18v11M23 18v11M29 18v11M8 31h24" stroke={THAI} strokeWidth="2.2" /></>);
    case "doc":
      return tile("#f3efe6", <><path d="M12 8h12l5 5v19H12z" fill="#fff" stroke="#7c5c2e" strokeWidth="2" /><path d="M15 18h10M15 23h10M15 28h6" stroke="#7c5c2e" strokeWidth="1.8" /></>);
    case "wise":
      return tile("#e9f8dc", <path d="M9 13h9l-4 7h6l-9 10 3-8H9z" fill="#2f6f12" />);
    case "revolut":
      return tile("#111", <path d="M14 10h8a6 6 0 0 1 0 12h-3l6 8M14 10v20" stroke="#fff" strokeWidth="3" fill="none" />);
    case "bank":
      return tile("#eef3fb", <><path d="M8 15l12-6 12 6z" fill="#2b579a" /><path d="M12 17v10M20 17v10M28 17v10M9 30h22" stroke="#2b579a" strokeWidth="2.4" /></>);
    case "genki":
      return tile("#fff1f4", <><circle cx="20" cy="20" r="11" fill="none" stroke="#e5486b" strokeWidth="2.6" /><path d="M20 14v12M14 20h12" stroke="#e5486b" strokeWidth="3" /></>);
    case "safetywing":
      return tile("#eaf3ff", <path d="M20 9l10 4v7c0 6-4 10-10 12-6-2-10-6-10-12v-7z" fill="none" stroke="#2f6fe4" strokeWidth="2.6" />);
    case "immig":
      return tile("#eaf6f4", <><rect x="9" y="10" width="22" height="20" rx="3" fill="none" stroke={C_DARK} strokeWidth="2.2" /><path d="M13 16h14M13 21h9" stroke={C_DARK} strokeWidth="2" /><circle cx="27" cy="26" r="5" fill={C} /></>);
    case "rd":
      return tile("#fdf6e3", <><rect x="11" y="9" width="18" height="22" rx="2" fill="none" stroke="#a16207" strokeWidth="2.2" /><path d="M15 15h10M15 20h10M15 25h5" stroke="#a16207" strokeWidth="2" /></>);
    case "justice":
      return tile("#f1eefb", <><path d="M20 9v22M12 31h16M11 14h18" stroke="#4a3bd6" strokeWidth="2.2" /><path d="M11 14l-4 8h8zM29 14l-4 8h8z" fill="none" stroke="#4a3bd6" strokeWidth="1.8" /></>);
    case "sheets":
      return tile("#e7f4ec", <><rect x="10" y="8" width="20" height="24" rx="3" fill="#fff" stroke={XL} strokeWidth="2" /><path d="M10 16h20M10 23h20M19 16v16" stroke={XL} strokeWidth="1.8" /></>);
    case "calendar":
      return tile("#eef6f8", <><rect x="9" y="11" width="22" height="20" rx="3" fill="#fff" stroke={C} strokeWidth="2.2" /><path d="M9 17h22M15 8v6M25 8v6" stroke={C} strokeWidth="2.2" /></>);
    case "mail":
      return tile("#fff", <><rect x="7" y="11" width="26" height="18" rx="3" fill="#fff" stroke="#d6d6e0" strokeWidth="1.5" /><path d="M8 13l12 9 12-9" fill="none" stroke="#c5221f" strokeWidth="2.4" /></>);
  }
}

/** Un anillo con partes. */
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
          const el = <circle key={i} cx={size / 2} cy={size / 2} r={r} stroke={p.c} strokeWidth={18} fill="none" strokeDasharray={`${r2(len)} ${r2(Cn)}`} strokeDashoffset={r2(-acc)} transform={`rotate(-90 ${size / 2} ${size / 2})`} />;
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
      <div className="axr-vs__glow" style={{ transform: `scale(${r2(1 + Math.sin(t / 900) * 0.04)})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#th-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={Cn} strokeDashoffset={r2(Cn * (1 - ringP))} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="th-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#5eead4" />
            <stop offset="1" stopColor="#0d9488" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ringP * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#99f6e4" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Global
        </span>
        <h1 style={{ fontSize: words.length > 6 ? 52 : 64 }}>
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
            <span style={{ fontSize: 30, fontWeight: 800, color: "#99f6e4" }}>0{i + 1}</span>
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
