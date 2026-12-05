"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Cursor, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { ALTERNATIVAS, CASO, COSTES, CRONO, PESOS, PROMPT_REVISION, REQUISITOS, TOTAL_A1, TOTAL_AN } from "@/lib/challenges/videos/malta-nomada";

// ══════════════════════════════════════════════════════════
//  Challenge 79 · Malta: Nomad Residence Permit · 25 escenas.
//  El guion (tiempos y narración) está en lib/challenges/videos/
//  malta-nomada.ts: los instantes de aquí van atados a esos subtítulos.
//
//  Caso inventado: Camila Herrera y los clientes ficticios Brightloop Inc. y
//  Kranich Digital GmbH. Requisitos, tasas, plazos e impuestos son los que
//  publican Residency Malta y la S.L. 123.210 (comprobados el 4-12-2026); el
//  alquiler, el seguro y la asesoría del caso son supuestos inventados.
// ══════════════════════════════════════════════════════════

const C = "#0d9488";
const C_DARK = "#0f5f58";
const MT = "#cf142b";
const XL = "#107c41";
const INPUT_BG = "#fff4dc";
const CALC_BG = "#f3f2f8";

const CAMI = { ini: "CH", col: "#0f766e" };

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

const TABS = ["Instrucciones", "Supuestos", "Requisitos", "Cronograma", "Impuestos", "Costes", "Comparativa", "Fuentes"];

// ── Hoja de cálculo ───────────────────────────────────────
function SheetShell({ active, cell, formula, children }: { active: string; cell: string; formula: ReactNode; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={22} />
        <b>malta-nomada-costes-y-plazos.xlsx</b>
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
          <span key={x} style={{ padding: "0 10px", display: "flex", alignItems: "center", fontWeight: x === active ? 800 : 500, color: x === active ? XL : MUTED, background: x === active ? "#fff" : undefined, borderBottom: x === active ? `3px solid ${XL}` : undefined }}>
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

/** El portal de Residency Malta (recreado, sin su marca). */
function PortalShell({ step, children }: { step: number; children: ReactNode }) {
  const steps = ["Solicitante", "Categoría", "Documentos", "Revisión"];
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f5f7fa", color: INK, fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 22px", background: "#12355b", color: "#fff" }}>
        <Glyph k="malta" size={28} />
        <b style={{ fontSize: 15 }}>Residency Malta · Nomad Residence Permit</b>
        <span style={{ marginLeft: "auto", fontSize: 12, opacity: 0.85 }}>Submit or Renew Application</span>
      </div>
      <div style={{ display: "flex", gap: 8, padding: "14px 22px" }}>
        {steps.map((s, i) => (
          <span key={s} style={{ flex: 1, padding: "8px 10px", borderRadius: 8, background: i === step ? "#12355b" : i < step ? "#dbeafe" : "#e8ebf0", color: i === step ? "#fff" : INK, fontWeight: 700, fontSize: 12.5 }}>
            {i + 1}. {s} {i < step ? "✓" : ""}
          </span>
        ))}
      </div>
      <div style={{ position: "absolute", left: 22, right: 22, top: 108, bottom: 16, background: "#fff", borderRadius: 12, border: "1px solid #dfe3ea", padding: "16px 20px", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function Field({ label, value, on, t }: { label: string; value: string; on?: boolean; t?: number }) {
  return (
    <label style={{ display: "grid", gap: 4, fontSize: 12, color: MUTED, fontWeight: 600 }}>
      {label}
      <span style={{ padding: "8px 10px", borderRadius: 8, border: `1.5px solid ${on ? "#12355b" : "#d6dbe4"}`, color: INK, fontSize: 13.5, fontWeight: 600, minHeight: 20, background: "#fff" }}>
        {value}
        {on && t !== undefined ? <i style={{ display: "inline-block", width: 2, height: 15, marginLeft: 1, verticalAlign: -2, background: INK, opacity: Math.floor(t / 520) % 2 ? 0 : 1 }} /> : null}
      </span>
    </label>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Malta: Nomad Residence Permit, 10 % y renovación" />;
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
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t < 5500)}>
        {head("#12355b", "malta", "Solicitud · Nomad Residence Permit", "Camila Herrera")}
        <div style={{ padding: "14px 18px", display: "grid", gap: 7 }}>
          {["Formulario N4", "Carta de intención", "Pasaporte completo", "CV", "3 extractos PDF", "Antecedentes (< 6 meses)"].map((x, i) => (
            <div key={x} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14, ...rise(inn(t, 400 + i * 350, 350), 6) }}>
              <b style={{ color: OK }}>✓</b> {x}
            </div>
          ))}
          <span style={{ ...pop(inn(t, 3000, 500)), justifySelf: "start" }}>
            <Tag tone="ok">Lista para enviar · 300 €</Tag>
          </span>
        </div>
      </div>
      <div style={box(660, 40, 5300, t >= 5500 && t < 11000)}>
        {head(C_DARK, "calendar", "Cronograma", "11/01 → 12/04/2027")}
        <div style={{ padding: "18px 20px", display: "grid", gap: 8 }}>
          {CRONO.slice(1, 8).map((c, i) => (
            <div key={c.d} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 13, ...rise(inn(t, 5800 + i * 300, 300), 6) }}>
              <b style={{ width: 86, color: C_DARK }}>{c.d}</b>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: i === 6 ? OK : C }} />
              <span>{c.k}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={box(60, 310, 10800, t >= 11000 && t < 16500)}>
        {head(XL, "sheets", "Costes del caso")}
        <div style={{ padding: "22px 24px", display: "grid", gap: 16 }}>
          {[
            ["Año 1", TOTAL_A1, 11200],
            ["Cada año siguiente", TOTAL_AN, 11800],
          ].map(([k, v, at]) => (
            <div key={k as string}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span>{k}</span>
                <b>{es(count(t, at as number, (at as number) + 1500, 0, v as number))} €</b>
              </div>
              <div style={{ height: 14, borderRadius: 7, background: "#eef0f4", marginTop: 6, overflow: "hidden" }}>
                <i style={{ display: "block", height: "100%", width: `${((v as number) / 24000) * 100 * inn(t, at as number, 1500)}%`, background: C }} />
              </div>
            </div>
          ))}
          <small style={{ color: MUTED }}>Oficial en gris · supuestos del caso en amarillo</small>
        </div>
      </div>
      <div style={box(660, 310, 16300, t >= 16500)}>
        {head("#5b4bf5", "law", "Impuesto · S.L. 123.210")}
        <div style={{ padding: "22px 24px" }}>
          <div style={{ display: "flex", height: 54, borderRadius: 10, overflow: "hidden", fontWeight: 800 }}>
            <span style={{ flex: 12, background: "#e7f6f3", color: "#0b7a6b", display: "grid", placeItems: "center", ...rise(inn(t, 16800, 400), 0) }}>12 meses · 0 %</span>
            <span style={{ flex: 24 * inn(t, 17600, 900) + 0.01, background: "#ecebff", color: "#4a3bd6", display: "grid", placeItems: "center", overflow: "hidden", whiteSpace: "nowrap" }}>después · 10 %</span>
          </div>
          <p style={{ margin: "14px 0 0", fontSize: 14, color: "#3d3950", lineHeight: 1.45, ...rise(inn(t, 18600, 400), 6) }}>
            Un año completo del caso: <b>5.400 €</b>. Regla 4(3): si ya pagas ≥ 10 % fuera y lo acreditas, no declaras en Malta.
          </p>
        </div>
      </div>
    </div>
  );
}

// ── 03 · Herramientas ─────────────────────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const JOBS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Solicitar",
    at: 4500,
    pickAt: 7000,
    opts: [
      { k: "malta", name: "Portal Residency Malta", plan: "300 € + 100 € tarjeta" },
      { k: "law", name: "FAQ y checklist", plan: "Gratis · oficial" },
      { k: "portal", name: "Central Visa Unit", plan: "Si necesitas visado" },
    ],
    reason: "El único canal oficial. Representante, opcional.",
  },
  {
    job: "Seguro anual",
    at: 10000,
    pickAt: 13000,
    opts: [
      { k: "shield", name: "Cigna Global", plan: "Presupuesto · pago anual" },
      { k: "genki", name: "Genki Native", plan: "189 €/mes (ejemplo) · mensual" },
      { k: "safetywing", name: "SafetyWing", plan: "De viaje · no vale" },
    ],
    reason: "Anual, prepagado y ≥ 100.000 € en UE y Reino Unido.",
  },
  {
    job: "Vivienda",
    at: 16000,
    pickAt: 18500,
    opts: [
      { k: "house", name: "Housing Authority", plan: "Registro del alquiler" },
      { k: "portal", name: "MaltaPark", plan: "Anuncios · gratis" },
      { k: "law", name: "Servizz", plan: "Ficha oficial" },
    ],
    reason: "Sin registro del contrato, no hay tarjeta.",
  },
  {
    job: "Impuestos",
    at: 21000,
    pickAt: 23500,
    opts: [
      { k: "law", name: "S.L. 123.210", plan: "Norma oficial" },
      { k: "tax", name: "MTCA", plan: "Registro y guías" },
      { k: "mail", name: "Malta Institute of Accountants", plan: "Profesional local" },
    ],
    reason: "Cuatro páginas de norma, no blogs.",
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
          <div style={{ display: "grid", gap: 10 }}>
            {j.opts.map((o, i) => {
              const picked = i === 0 && t >= j.pickAt;
              return (
                <div key={o.name} style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 10px", borderRadius: 12, border: `2px solid ${picked ? OK : LINE}`, background: picked ? "#effaf7" : "#fff", opacity: t >= j.pickAt && i > 0 ? 0.55 : 1 }}>
                  <Glyph k={o.k} size={34} />
                  <span style={{ minWidth: 0 }}>
                    <b style={{ fontSize: 13.5, display: "block" }}>{o.name}</b>
                    <small style={{ color: MUTED }}>{o.plan}</small>
                  </span>
                </div>
              );
            })}
          </div>
          <p style={{ margin: "14px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950", ...rise(inn(t, j.pickAt + 200, 400), 6) }}>
            <Tag tone="ok">✓ Elegida</Tag> {j.reason}
          </p>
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
          <Avatar p={CAMI} size={72} />
          <div>
            <b style={{ fontSize: 26 }}>{CASO.nombre}</b>
            <div style={{ color: MUTED, fontSize: 15 }}>
              {CASO.edad} años · {CASO.pais} · {CASO.rol}
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gap: 10, marginTop: 20, fontSize: 15 }}>
          {(
            [
              ["Pasaporte", "Colombiano (fuera de la UE)", 1500],
              ["Clientes (ficticios)", "Brightloop Inc. · Kranich Digital GmbH", 5500],
              ["Ingresos", "54.000 € brutos/año · 4.500 €/mes", 8000],
              ["Plan", `Vivir en ${CASO.barrio} desde marzo de 2027`, 11000],
            ] as const
          ).map(([k, v, at]) => (
            <div key={k} style={{ display: "flex", gap: 12, padding: "9px 12px", borderRadius: 10, background: t >= at && t < at + 3000 ? "#fff8e6" : "#f7f6fb", ...rise(inn(t, at, 400), 8) }}>
              <span style={{ width: 150, color: MUTED }}>{k}</span>
              <b style={{ flex: 1 }}>{v}</b>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 640, top: 60, width: 560, padding: 24, ...rise(inn(t, 5500, 600), 20) }}>
        <b style={{ fontSize: 16 }}>¿Llega al umbral?</b>
        <div style={{ marginTop: 16, position: "relative", height: 70 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 24, height: 22, borderRadius: 11, background: "#eef0f4" }} />
          <div style={{ position: "absolute", left: 0, top: 24, height: 22, borderRadius: 11, width: `${(54000 / 60000) * 100 * inn(t, 6500, 1500)}%`, background: C }} />
          <div style={{ position: "absolute", left: `${(42000 / 60000) * 100}%`, top: 10, bottom: 0, width: 3, background: MT }} />
          <small style={{ position: "absolute", left: `${(42000 / 60000) * 100 - 8}%`, top: -8, color: MT, fontWeight: 800 }}>42.000 €</small>
          <b style={{ position: "absolute", right: 0, top: 50, color: C_DARK }}>{es(count(t, 6500, 8000, 0, 54000))} €</b>
        </div>
        <div style={{ marginTop: 10, ...pop(inn(t, 8500, 500)) }}>
          <Tag tone="ok">✓ +12.000 € de margen sobre el umbral</Tag>
        </div>
      </div>
      <div style={{ ...panel, left: 640, top: 330, width: 560, padding: "18px 22px", background: "#fff8e6", border: "1px solid #f5d38a", ...rise(inn(t, 15000, 600), 16) }}>
        <b style={{ color: "#8a5a00" }}>Información general, no asesoramiento</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45, color: "#5c4a1e" }}>Requisitos y tasas de Residency Malta (FAQ v14.1) y S.L. 123.210, comprobados el 4/12/2026. Cambian: confírmalos y lleva tu caso a una asesoría colegiada de los dos países.</p>
      </div>
    </div>
  );
}

// ── 05 · ¿Pasaporte de la UE? ─────────────────────────────
function UeONo({ t }: SceneProps) {
  const node = (x: number, y: number, w: number, at: number, bg: string, children: ReactNode, color = "#fff"): ReactNode => (
    <div style={{ position: "absolute", left: x, top: y, width: w, padding: "16px 20px", borderRadius: 18, background: bg, color, boxShadow: "0 20px 50px rgba(0,0,0,.3)", ...pop(inn(t, at, 600)) }}>{children}</div>
  );
  const line = (x1: number, y1: number, x2: number, y2: number, at: number) => <path d={`M${x1} ${y1} C ${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}, ${x2} ${y2}`} stroke="rgba(255,255,255,.45)" strokeWidth="3" fill="none" strokeDasharray="600" strokeDashoffset={600 * (1 - inn(t, at, 700))} />;
  return (
    <div className="axr-vs axr-vs--dark">
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }} aria-hidden>
        {line(640, 170, 330, 300, 5200)}
        {line(640, 170, 950, 300, 5200)}
      </svg>
      {node(390, 60, 500, 0, "#fff", <b style={{ fontSize: 22 }}>¿Pasaporte de la UE, del EEE o suizo?</b>, INK)}
      {node(90, 300, 480, 5500, "#0f5f58", (
        <>
          <small style={{ fontWeight: 800, letterSpacing: ".1em", opacity: 0.8 }}>SÍ · LIBRE CIRCULACIÓN</small>
          <b style={{ display: "block", fontSize: 21, margin: "6px 0 10px" }}>Este permiso no es para ti</b>
          <div style={{ display: "grid", gap: 8, fontSize: 14.5, lineHeight: 1.4 }}>
            <span style={rise(inn(t, 10500, 400), 6)}>· Hasta 3 meses sin trámites</span>
            <span style={rise(inn(t, 12000, 400), 6)}>· Después: eResidence de Identità (Expatriates Unit)</span>
            <span style={rise(inn(t, 13500, 400), 6)}>· Gratis · normalmente 5 años</span>
            <span style={{ ...rise(inn(t, 17500, 400), 6), color: "#ffd27a" }}>· Sin el régimen del 10 %: reglas generales</span>
          </div>
        </>
      ))}
      {node(710, 300, 480, 6500, "#12355b", (
        <>
          <small style={{ fontWeight: 800, letterSpacing: ".1em", opacity: 0.8 }}>NO · FUERA DE LA UE</small>
          <b style={{ display: "block", fontSize: 21, margin: "6px 0 10px" }}>Nomad Residence Permit</b>
          <div style={{ display: "grid", gap: 8, fontSize: 14.5, lineHeight: 1.4 }}>
            <span>· Residency Malta Agency</span>
            <span>· 1 año + hasta 3 renovaciones</span>
            <span>· 12 meses exentos y luego 10 %</span>
            <span style={{ color: "#a7f3d0" }}>· El caso de Camila</span>
          </div>
        </>
      ))}
    </div>
  );
}

// ── 06 · Requisitos ───────────────────────────────────────
const REQ_AT = [4500, 4500, 10000, 12500, 7000, 16500, 18500, 20000];

function Requisitos({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 820, height: 630, padding: "22px 26px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>RESIDENCY MALTA · FAQ v14.1</small>
        <h3 style={{ margin: "6px 0 14px", fontSize: 26, letterSpacing: "-0.02em" }}>Los 8 requisitos</h3>
        <div style={{ display: "grid", gap: 8 }}>
          {REQUISITOS.map((r, i) => {
            const at = REQ_AT[i];
            const on = t >= at && t < at + 3500;
            return (
              <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 14px", borderRadius: 12, border: `1px solid ${on ? "#ffb547" : LINE}`, background: t > at ? "#fbfffe" : "#fff", ...rise(inn(t, 300 + i * 180, 400), 8) }}>
                <span style={{ width: 24, height: 24, borderRadius: 7, background: t > at + 600 ? OK : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13 }}>{t > at + 600 ? "✓" : ""}</span>
                <b style={{ width: 150, fontSize: 14.5 }}>{r.k}</b>
                <span style={{ flex: 1, fontSize: 13.5, color: "#3d3950", lineHeight: 1.35 }}>{r.v}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 910, top: 80, width: 310, padding: 22, background: "#fdecea", ...pop(inn(t, 22500, 600)) }}>
        <small style={{ color: "#b3261e", fontWeight: 800, letterSpacing: ".08em" }}>EXCLUYE SIN AVISAR</small>
        <b style={{ display: "block", fontSize: 18, margin: "6px 0 8px", color: "#7a1a14" }}>Servicios a Malta</b>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45, color: "#5c1c16" }}>Dar servicio, directa o indirectamente, a empresas o personas con base en Malta, o a la filial maltesa de tu cliente.</p>
      </div>
      <div style={{ ...panel, left: 910, top: 330, width: 310, padding: 22, ...pop(inn(t, 16500, 500)) }}>
        <b style={{ fontSize: 16 }}>Después de aprobar</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Seguro y vivienda se entregan tras la Letter of Approval in Principle, en 30 días hábiles. No los pagues antes.</p>
      </div>
    </div>
  );
}

// ── 07 · El kit ───────────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "malta-nomada-costes-y-plazos.xlsx", use: "Requisitos, cronograma, impuestos, costes y comparativa.", at: 3000 },
  { ext: "DOCX", color: "#2b579a", file: "guia-senior-malta-nomada.docx", use: "Guía senior con fuentes oficiales.", at: 8000 },
  { ext: "ZIP", color: "#7c3aed", file: "documentos-modelo-malta.zip", use: "Checklist, carta de intención y cartas modelo.", at: 9000 },
  { ext: "ICS", color: C, file: "calendario-malta-nomada.ics", use: "Plazos y renovación en tu calendario.", at: 10000 },
  { ext: "CSV", color: "#00897b", file: "calendario-malta-nomada.csv", use: "El calendario en tabla.", at: 10500 },
  { ext: "CSV", color: "#5b4bf5", file: "comparativa-alternativas-malta.csv", use: "Malta frente a 4 alternativas.", at: 13000 },
  { ext: "MD", color: "#3d3950", file: "prompts-malta-nomada.md", use: "Revisión de documentos y asesorías.", at: 14500 },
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
        El kit: <em>7 archivos</em>
      </h2>
      {KIT.map((f, i) => {
        const on = t >= f.at && t < f.at + 2600;
        const col = i % 4;
        const row = Math.floor(i / 4);
        return (
          <div key={f.file} style={{ ...panel, left: 40 + col * 302 + (row === 1 ? 151 : 0), top: 170 + row * 210, width: 286, height: 186, padding: 18, display: "flex", flexDirection: "column", gap: 10, ...pop(inn(t, 500 + i * 200, 500)), ...ring(on) }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <FileIcon ext={f.ext} color={f.color} size={42} />
              <b style={{ fontSize: 13.5, wordBreak: "break-all", lineHeight: 1.3 }}>{f.file}</b>
            </div>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.4, color: "#3d3950" }}>{f.use}</p>
            <span style={{ marginTop: "auto", color: C_DARK, fontWeight: 700, fontSize: 13 }}>↓ Descargar</span>
          </div>
        );
      })}
    </div>
  );
}

// ── 08 · Supuestos ────────────────────────────────────────
function Supuestos({ t }: SceneProps) {
  const ing = t < 9000 ? typed("54000", t, 8000, 8) : "54000";
  const cell = t < 4500 ? "C5" : t < 10500 ? "C8" : t < 16000 ? "C11" : "C13";
  const fx = t < 4500 ? "" : t < 10500 ? ing : t < 16000 ? "11/01/2027" : '=SI(Y(C5<>"UE";C7="No";C8>=42000);"Elegible";"Revisar")';
  const sem = (i: number) => t > 16000 + i * 350;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={760} h={640} url="malta-nomada-costes-y-plazos.xlsx · Supuestos" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Supuestos" cell={cell} formula={fx}>
          <div style={{ display: "grid", gridTemplateColumns: "34px 380px 1fr", fontSize: 13 }}>
            <KV r={4} k={<b style={{ color: C_DARK }}>Tú</b>} v="" />
            <KV r={5} k="Nacionalidad (UE/EEE/Suiza = «UE»)" v={t < 5200 ? "" : "Colombia"} input on={t >= 4500 && t < 6500} />
            <KV r={6} k="Tipo de trabajo" v={t < 6500 ? "" : "Freelance"} input on={t >= 6200 && t < 8000} />
            <KV r={7} k="¿Algún cliente o empleador en Malta?" v={t < 7200 ? "" : "No"} input on={t >= 6800 && t < 8000} />
            <KV r={8} k="Ingresos brutos últimos 12 meses (€)" v={ing ? es(Number(ing)) : ""} input on={t >= 8000 && t < 10500} />
            <KV r={9} k="Meses de ingreso garantizado" v={t < 9800 ? "" : "11"} input />
            <KV r={10} k="Dependientes" v={t < 9800 ? "" : "0"} input />
            <KV r={11} k="Fecha de envío de la solicitud" v={t < 11500 ? "" : CASO.envio} input on={t >= 10500 && t < 16000} />
            <KV r={12} k="¿Necesitas visado de entrada?" v={t < 12500 ? "" : "No"} input />
            <KV r={13} k={<b>Resultado</b>} v={t < 16000 ? "" : <span style={{ color: OK }}>Elegible ✓</span>} calc on={t >= 16000} />
            <KV r={14} k="Tarjeta prevista" v={t < 12000 ? "" : CASO.tarjeta} calc />
            <KV r={15} k="Fin de la exención" v={t < 12500 ? "" : "11/04/2028"} calc />
            <KV r={16} k="Renovación: ventana desde" v={t < 13000 ? "" : "11/01/2028"} calc />
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 110, width: 370, padding: 22, ...rise(inn(t, 15500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Semáforo de elegibilidad</b>
        <div style={{ display: "grid", gap: 7, marginTop: 12, fontSize: 13.5 }}>
          {REQUISITOS.map((r, i) => (
            <span key={r.k} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <i style={{ width: 12, height: 12, borderRadius: "50%", background: sem(i) ? (i >= 6 ? "#f0b429" : OK) : "#e6e4ee" }} />
              {r.k}
              <b style={{ marginLeft: "auto", color: MUTED, fontWeight: 600 }}>{sem(i) ? r.ok : ""}</b>
            </span>
          ))}
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 12.5, color: MUTED }}>Ámbar: se entrega después de la aprobación.</p>
      </div>
      <Turn t={t} at={20000} min={3} />
    </div>
  );
}

// ── 09 · Ingresos ─────────────────────────────────────────
const MOVS = [
  { f: "02/10/2026", c: "BRIGHTLOOP INC · SWIFT", v: 2900, inc: true },
  { f: "05/10/2026", c: "Arriendo apartamento", v: -620 },
  { f: "16/10/2026", c: "KRANICH DIGITAL GMBH · SEPA", v: 1650, inc: true },
  { f: "03/11/2026", c: "BRIGHTLOOP INC · SWIFT", v: 2900, inc: true },
  { f: "17/11/2026", c: "KRANICH DIGITAL GMBH · SEPA", v: 1650, inc: true },
  { f: "21/11/2026", c: "Supermercado", v: -94 },
  { f: "02/12/2026", c: "BRIGHTLOOP INC · SWIFT", v: 2900, inc: true },
  { f: "15/12/2026", c: "KRANICH DIGITAL GMBH · SEPA", v: 1650, inc: true },
];

function Ingresos({ t }: SceneProps) {
  const sum = MOVS.filter((m, i) => m.inc && t > 11000 + i * 500).reduce((a, m) => a + m.v, 0);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={760} h={640} url="extracto-oct-dic-2026.pdf" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#525659", padding: 20 }}>
          <div style={{ background: "#fff", height: "100%", borderRadius: 4, padding: "20px 26px", color: INK, fontSize: 13 }}>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: `2px solid ${INK}`, paddingBottom: 8 }}>
              <b>EXTRACTO OFICIAL · Cuenta a nombre de CAMILA HERRERA</b>
              <span>01/10/2026 – 31/12/2026</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "100px 1fr 110px", fontSize: 12.5, marginTop: 8 }}>
              {MOVS.map((m, i) => {
                const hl = m.inc && t > 11000 + i * 500;
                return (
                  <div key={i} style={{ display: "contents" }}>
                    <span style={{ padding: "8px 4px", borderBottom: `1px solid ${LINE}`, background: hl ? "#e7f6f3" : undefined }}>{m.f}</span>
                    <span style={{ padding: "8px 4px", borderBottom: `1px solid ${LINE}`, background: hl ? "#e7f6f3" : undefined, fontWeight: m.inc ? 700 : 400 }}>{m.c}</span>
                    <span style={{ padding: "8px 4px", borderBottom: `1px solid ${LINE}`, background: hl ? "#e7f6f3" : undefined, textAlign: "right", color: m.v < 0 ? BAD : INK }}>{es(m.v)} €</span>
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: 14, display: "flex", gap: 8, flexWrap: "wrap", ...rise(inn(t, 5500, 400), 6) }}>
              <Tag tone="ok">PDF descargado del banco</Tag>
              <Tag tone="ok">Sin tachar</Tag>
              <Tag tone="ok">Todos los movimientos</Tag>
            </div>
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 830, top: 100, width: 400, padding: 22, ...rise(inn(t, 11000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Ingresos directos en 3 meses</b>
        <div style={{ fontSize: 40, fontWeight: 800, color: C_DARK, marginTop: 8 }}>{es(sum)} €</div>
        <small style={{ color: MUTED }}>× 4 = {es(sum * 4)} € al año (ritmo de 54.000 €)</small>
      </div>
      <div style={{ ...panel, left: 830, top: 300, width: 400, padding: 22, background: "#fff8e6", ...pop(inn(t, 16000, 500)) }}>
        <small style={{ color: "#8a5a00", fontWeight: 800, letterSpacing: ".08em" }}>TRUCO</small>
        <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "10px 0", fontSize: 13.5, fontWeight: 700 }}>
          <span style={{ padding: "6px 10px", borderRadius: 8, background: "#fff" }}>Cliente</span>→<span style={{ padding: "6px 10px", borderRadius: 8, background: "#fdecea", textDecoration: "line-through" }}>Plataforma</span>→<span style={{ padding: "6px 10px", borderRadius: 8, background: "#fff" }}>Tu banco</span>
        </div>
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.45, color: "#5c4a1e" }}>El ingreso tiene que entrar directo en tu cuenta. Cambia la cuenta de cobro 3 meses antes de solicitar.</p>
      </div>
      <Turn t={t} at={21500} min={4} />
    </div>
  );
}

// ── 10 · Documentos ───────────────────────────────────────
const DOCS = [
  { f: "N4-camila-herrera.pdf", k: "Formulario N4", at: 4500 },
  { f: "carta-de-intencion.pdf", k: "Carta de intención firmada y fechada", at: 6000 },
  { f: "pasaporte-completo.pdf", k: "Pasaporte: todas las páginas", at: 7500 },
  { f: "cv.pdf", k: "Curriculum vitae", at: 9000 },
  { f: "contratos-clientes.pdf", k: "Contratos: funciones, tarifa, remoto", at: 10500 },
  { f: "extractos-3-meses.pdf", k: "Extractos oficiales", at: 12000 },
  { f: "antecedentes-en.pdf", k: "Antecedentes + traducción", at: 15500 },
];

function Documentos({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 40, width: 700, height: 630, padding: "22px 26px", ...rise(inn(t, 0, 600), 24) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="folder" size={34} />
          <b style={{ fontSize: 20 }}>solicitud-malta / </b>
          <Tag tone="info">Todo en PDF · inglés o traducido</Tag>
        </div>
        <div style={{ display: "grid", gap: 9, marginTop: 18 }}>
          {DOCS.map((d) => {
            const on = t >= d.at;
            return (
              <div key={d.f} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 12, border: `1px solid ${LINE}`, background: on ? "#f4fbf9" : "#fff", opacity: on ? 1 : 0.35, ...rise(inn(t, d.at - 300, 400), 8) }}>
                <FileIcon ext="PDF" color={BAD} size={26} />
                <span style={{ flex: 1 }}>
                  <b style={{ fontSize: 14 }}>{d.f}</b>
                  <br />
                  <small style={{ color: MUTED }}>{d.k}</small>
                </span>
                {on && <Tag tone="ok">✓</Tag>}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 790, top: 100, width: 440, padding: 24, ...rise(inn(t, 15500, 500), 16), ...ring(t >= 15500 && t < 21000) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>ANTECEDENTES PENALES</small>
        <b style={{ display: "block", fontSize: 18, margin: "6px 0 12px" }}>Menos de 6 meses al enviar</b>
        <div style={{ position: "relative", height: 70 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 28, height: 12, borderRadius: 6, background: "#eef0f4" }} />
          <div style={{ position: "absolute", left: "8%", width: `${84 * inn(t, 16500, 1200)}%`, top: 28, height: 12, borderRadius: 6, background: C }} />
          <small style={{ position: "absolute", left: "2%", top: 0, fontWeight: 700 }}>Emitido 02/01/2027</small>
          <small style={{ position: "absolute", left: "2%", top: 48, color: MUTED }}>Envío 11/01</small>
          <small style={{ position: "absolute", right: 0, top: 48, color: BAD, fontWeight: 700 }}>Caduca 02/07/2027</small>
        </div>
        <p style={{ margin: "10px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>Original, certificado por la policía nacional del país, y traducido al inglés si no lo está. Pídelo el primero, pero no meses antes.</p>
      </div>
      <Turn t={t} at={21000} min={5} />
    </div>
  );
}

// ── 11 · Portal ───────────────────────────────────────────
function Portal({ t }: SceneProps) {
  const step = t < 5000 ? 0 : t < 10000 ? 1 : t < 15500 ? 2 : 3;
  const name = typed("Camila Herrera", t, 1200, 18);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={860} h={640} url="portal.residencymalta.gov.mt" style={rise(inn(t, 0, 600), 30)}>
        <PortalShell step={step}>
          {step === 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <Field label="Full name (Main Applicant)" value={name} on t={t} />
              <Field label="Nationality" value={t > 2600 ? "Colombian" : ""} />
              <Field label="Passport number" value={t > 3200 ? "••••••••" : ""} />
              <Field label="Email" value={t > 3800 ? "camila@ejemplo.dev" : ""} />
              <Field label="Dependants" value={t > 4300 ? "0" : ""} />
            </div>
          )}
          {step === 1 && (
            <div style={{ display: "grid", gap: 10 }}>
              <b style={{ fontSize: 15 }}>Employment status</b>
              {["Employed · foreign employer", "Self-employed · own foreign company", "Freelance · clients outside Malta"].map((x, i) => (
                <div key={x} style={{ padding: "12px 14px", borderRadius: 10, border: `2px solid ${i === 2 && t > 7000 ? "#12355b" : "#d6dbe4"}`, background: i === 2 && t > 7000 ? "#eef4fb" : "#fff", fontWeight: 600 }}>
                  {i === 2 && t > 7000 ? "◉" : "○"} {x}
                </div>
              ))}
            </div>
          )}
          {step >= 2 && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {DOCS.map((d, i) => {
                const up = t > 10300 + i * 600;
                return (
                  <div key={d.f} style={{ padding: "10px 12px", borderRadius: 10, border: `1.5px dashed ${up ? OK : "#c5cbd6"}`, background: up ? "#f4fbf9" : "#fafbfc", fontSize: 12.5 }}>
                    <b style={{ display: "block" }}>{d.k}</b>
                    <span style={{ color: up ? OK : MUTED }}>{up ? `✓ ${d.f}` : "Subir PDF"}</span>
                  </div>
                );
              })}
              {step === 3 && (
                <div style={{ gridColumn: "1 / -1", marginTop: 6, padding: "14px 16px", borderRadius: 10, background: "#12355b", color: "#fff", ...pop(inn(t, 15800, 500)) }}>
                  <b>Receipt of application</b>
                  <div style={{ fontSize: 13, marginTop: 4, opacity: 0.9 }}>Administrative fee: EUR 300 per applicant · bank transfer from the Main Applicant&apos;s own account</div>
                </div>
              )}
            </div>
          )}
        </PortalShell>
      </AppWindow>
      <div style={{ ...panel, left: 950, top: 70, width: 280, padding: 20, ...rise(inn(t, 10000, 500), 16) }}>
        <b style={{ fontSize: 15 }}>Reglas del portal</b>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 13.5, lineHeight: 1.4 }}>
          <span>· Un PDF por documento</span>
          <span>· Pasaporte: un PDF por persona</span>
          <span>· Lo que no esté en inglés, traducido</span>
        </div>
      </div>
      <div style={{ ...panel, left: 950, top: 300, width: 280, padding: 20, background: "#ecebff", ...pop(inn(t, 21000, 500)) }}>
        <b style={{ fontSize: 30, color: "#4a3bd6" }}>30</b>
        <div style={{ fontSize: 14, color: "#2c2370" }}>días hábiles desde el pago hasta la Letter of Approval in Principle</div>
      </div>
      <Toast t={t} at={16200} until={21000} x={360} y={600} tone="ok">
        ✓ Solicitud enviada · pago de 300 € pendiente
      </Toast>
      <Cursor t={t} path={[[800, [300, 250]], [6500, [500, 430]], [10200, [300, 290]], [14000, [700, 470]], [16000, [700, 520]]]} clicks={[7000, 10300, 12100, 15800]} />
    </div>
  );
}

// ── 12 · Cronograma ───────────────────────────────────────
function Cronograma({ t }: SceneProps) {
  const fx = t < 10000 ? "=DIA.LAB(D8;30)" : t < 15000 ? "=DIA.LAB(D9;30)" : "=D13+28";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={640} url="malta-nomada-costes-y-plazos.xlsx · Cronograma" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Cronograma" cell={t < 10000 ? "D9" : t < 15000 ? "D10" : "D14"} formula={fx}>
          <div style={{ padding: "14px 18px" }}>
            {CRONO.map((c, i) => {
              const at = 1000 + i * 600;
              const on = (i === 3 && t >= 4500 && t < 10000) || (i >= 4 && i <= 5 && t >= 10000 && t < 15000) || (i >= 6 && i <= 7 && t >= 15000 && t < 20000);
              const x = [0, 9, 9, 42, 48, 53, 59, 80, 92, 100][i];
              return (
                <div key={c.d} style={{ display: "grid", gridTemplateColumns: "110px 120px 1fr", alignItems: "center", height: 46, borderBottom: `1px solid ${LINE}`, background: on ? "#fff8e6" : undefined, ...rise(inn(t, at, 300), 6) }}>
                  <b style={{ color: C_DARK, fontSize: 13.5 }}>{c.d}</b>
                  <span style={{ fontWeight: 700 }}>{c.k}</span>
                  <div style={{ position: "relative", height: 28 }}>
                    <div style={{ position: "absolute", left: 0, right: 330, top: 13, height: 2, background: "#eef0f4" }} />
                    <span style={{ position: "absolute", left: `calc(${x}% * 0.62)`, top: 6, width: 16, height: 16, borderRadius: "50%", background: i === 9 ? "#5b4bf5" : i === 7 ? OK : C, boxShadow: on ? "0 0 0 4px #ffb54788" : undefined }} />
                    <span style={{ position: "absolute", right: 0, width: 320, top: 5, fontSize: 12, color: "#3d3950", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.t}</span>
                  </div>
                </div>
              );
            })}
            <p style={{ margin: "12px 0 0", fontSize: 12, color: MUTED }}>DIA.LAB no descuenta festivos de Malta: suma uno o dos días de margen.</p>
          </div>
        </SheetShell>
      </AppWindow>
      <Turn t={t} at={20000} min={4} />
    </div>
  );
}

// ── 13 · Seguro ───────────────────────────────────────────
function Seguro({ t }: SceneProps) {
  const reqs = [
    { k: "Salud completa (no de viaje)", at: 4000 },
    { k: "≥ 100.000 € en UE (Malta incl.) y Reino Unido", at: 5500 },
    { k: "Cubre un año entero", at: 10000 },
    { k: "Prepagado (no mensual)", at: 11500 },
    { k: "Cubre toda la validez de la tarjeta", at: 16000 },
  ];
  const pols = [
    { n: "Seguro de viaje", ok: [false, true, false, false, false], at: 10500 },
    { n: "Salud internacional · pago mensual", ok: [true, true, true, false, false], at: 12500 },
    { n: "Salud internacional · anual prepagado · fin 12/05/2028", ok: [true, true, true, true, true], at: 16500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 50, width: 470, padding: 24, ...rise(inn(t, 0, 600), 20) }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Glyph k="shield" size={34} />
          <b style={{ fontSize: 19 }}>Lo que exige Residency Malta</b>
        </div>
        <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
          {reqs.map((r, i) => (
            <div key={r.k} style={{ display: "flex", gap: 10, padding: "10px 12px", borderRadius: 10, background: "#f7f6fb", fontSize: 14.5, ...rise(inn(t, r.at, 400), 8) }}>
              <b style={{ color: C }}>{i + 1}</b> {r.k}
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 550, top: 90, width: 680, padding: 24, ...rise(inn(t, 10000, 600), 20) }}>
        <b style={{ fontSize: 17 }}>Tres pólizas contra los 5 requisitos</b>
        <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
          {pols.map((p) => {
            const good = p.ok.every(Boolean);
            return (
              <div key={p.n} style={{ padding: "12px 14px", borderRadius: 12, border: `2px solid ${t > p.at + 1500 ? (good ? OK : "#f3b5ae") : LINE}`, background: t > p.at + 1500 ? (good ? "#effaf7" : "#fff7f6") : "#fff", ...rise(inn(t, p.at, 400), 8) }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <b style={{ flex: 1, fontSize: 14.5 }}>{p.n}</b>
                  {t > p.at + 1500 && <Tag tone={good ? "ok" : "bad"}>{good ? "✓ Vale" : "✕ Rechazada"}</Tag>}
                </div>
                <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                  {p.ok.map((o, i) => (
                    <span key={i} style={{ width: 28, height: 22, borderRadius: 6, display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800, color: "#fff", background: t > p.at + 300 + i * 200 ? (o ? OK : BAD) : "#e6e4ee" }}>
                      {i + 1}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Rule t={t} at={16500} until={24000} label="Truco" style={{ left: 550, top: 560, width: 680 }}>
        Tarjeta prevista 12/04/2027 → caduca 11/04/2028. Pide que la póliza acabe un mes después, o te pedirán ampliarla.
      </Rule>
      <Turn t={t} at={20500} min={3} />
    </div>
  );
}

// ── 14 · Vivienda ─────────────────────────────────────────
function Vivienda({ t }: SceneProps) {
  const no = [
    { k: "Hostal", at: 11000 },
    { k: "Barco o yate", at: 11500 },
    { k: "Caravana", at: 12000 },
  ];
  const papeles = [
    { k: "Aprobación del registro en la Housing Authority", at: 14500 },
    { k: "Factura ARMS (agua y luz) residencial, a nombre del propietario", at: 16000 },
    { k: "Fotos de la fachada, nombre, número y puerta", at: 17500 },
    { k: "Metros cuadrados y dormitorios declarados", at: 18500 },
    { k: "Baja de personas no autorizadas registradas", at: 20500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 50, width: 560, padding: 24, ...rise(inn(t, 0, 600), 20) }}>
        <b style={{ fontSize: 18 }}>Dos fases de vivienda</b>
        <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
          <div style={{ padding: "14px 16px", borderRadius: 12, background: "#eef4fb", ...rise(inn(t, 400, 400), 8) }}>
            <small style={{ fontWeight: 800, color: "#12355b" }}>1 · TEMPORAL</small>
            <div style={{ fontSize: 14.5, marginTop: 4 }}>Hotel o alquiler turístico prepagado, de 15 días a 1 mes, tras la aprobación en principio.</div>
          </div>
          <div style={{ padding: "14px 16px", borderRadius: 12, background: "#e7f6f3", ...rise(inn(t, 5500, 400), 8) }}>
            <small style={{ fontWeight: 800, color: C_DARK }}>2 · CONTRATO DE 12 MESES</small>
            <div style={{ fontSize: 14.5, marginTop: 4 }}>Vivienda residencial. Es la dirección que llevará tu tarjeta. Sin él, no hay tarjeta.</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
          {no.map((n) => (
            <span key={n.k} style={{ flex: 1, padding: "10px 8px", borderRadius: 10, background: "#fdecea", color: "#b3261e", fontWeight: 800, textAlign: "center", ...pop(inn(t, n.at, 400)) }}>
              ✕ {n.k}
            </span>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 640, top: 50, width: 590, padding: 24, ...rise(inn(t, 14000, 600), 20) }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Glyph k="house" size={32} />
          <b style={{ fontSize: 17 }}>Pídeselo al propietario antes de la fianza</b>
        </div>
        <div style={{ display: "grid", gap: 9, marginTop: 14 }}>
          {papeles.map((p) => (
            <div key={p.k} style={{ display: "flex", gap: 10, padding: "9px 12px", borderRadius: 10, border: `1px solid ${t >= p.at && t < p.at + 2500 ? "#ffb547" : LINE}`, fontSize: 14, ...rise(inn(t, p.at, 400), 8) }}>
              <b style={{ color: OK }}>✓</b> {p.k}
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 50, top: 470, width: 560, padding: "16px 22px", background: "#fff8e6", ...rise(inn(t, 8000, 500), 10) }}>
        <b style={{ color: "#8a5a00" }}>Caso (supuesto inventado)</b>
        <div style={{ fontSize: 14, color: "#5c4a1e", marginTop: 4 }}>15 noches temporales: 950 € · piso en Gżira: 1.150 €/mes · fianza: 1 mes.</div>
      </div>
    </div>
  );
}

// ── 15 · Llegada ──────────────────────────────────────────
function Llegada({ t }: SceneProps) {
  const used = count(t, 9500, 13000, 0, 43);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={40} w={620} h={330} url="Correo · Para: nomad.residencymalta@gov.mt" style={rise(inn(t, 0, 600), 24)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "16px 20px", color: INK, fontSize: 13.5, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>
          <b>Asunto: Biometrics appointment · application [número]</b>
          {"\n\n"}
          {typed("Dear Nomad Client Relations team,\nI arrived in Malta on 1 March 2027 and would like to book my biometrics appointment. My lease starts on 8 March 2027.\nKind regards,\nCamila Herrera", t, 800, 70)}
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 50, top: 400, width: 620, padding: 22, ...rise(inn(t, 4500, 500), 16) }}>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <div style={{ width: 170, height: 106, borderRadius: 12, background: "linear-gradient(135deg,#12355b,#0d9488)", color: "#fff", padding: 12, fontSize: 11, display: "grid", alignContent: "space-between" }}>
            <b>RESIDENCE CARD</b>
            <span>Nomad · 1 year</span>
          </div>
          <div style={{ fontSize: 14.5, lineHeight: 1.5 }}>
            <b>Tarjeta: 100 €</b>, sólo con tarjeta bancaria (no efectivo).
            <br />
            Se emite en 3-4 semanas y se recoge en persona con el pasaporte.
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 700, top: 40, width: 530, padding: 24, ...rise(inn(t, 9000, 500), 16), ...ring(t >= 9000 && t < 17000) }}>
        <b style={{ fontSize: 17 }}>Schengen: 90 días de cada 180</b>
        <div style={{ display: "flex", gap: 3, marginTop: 16 }}>
          {Array.from({ length: 90 }, (_, i) => (
            <i key={i} style={{ flex: 1, height: 34, borderRadius: 2, background: i < used ? C : "#eef0f4" }} />
          ))}
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>
          Del 1 de marzo a la tarjeta (12 de abril): <b>{used} días</b> usados. El recibo de la solicitud <b>no</b> los amplía.
        </p>
        <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950", ...rise(inn(t, 13500, 400), 6) }}>Por eso Camila solicita desde Colombia y entra con la aprobación en la mano.</p>
      </div>
    </div>
  );
}

// ── 16 · La norma ─────────────────────────────────────────
function Impuestos({ t }: SceneProps) {
  const para = [
    { n: "3(1)", txt: "An eligible main applicant shall be chargeable to income tax at the rate of ten percent (10%) on his chargeable income derived from authorised work, subject to any relief of double taxation…", at: 16500 },
    { n: "3(3)", txt: "…shall not be liable to tax on income derived from authorised work before the end of twelve (12) months from the date on which the nomad residence permit is issued, or the 1st January 2024, whichever is the later…", at: 5500 },
    { n: "3(3)", txt: "…unless he files with Residency Malta Agency a written declaration that his residence in Malta… is not merely of a casual nature.", at: 10500 },
    { n: "3(4)-(5)", txt: "Other income, and income of family members included in the permit, are governed by the general provisions of the Act.", at: 22000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={760} h={640} url="legislation.mt › S.L. 123.210" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "22px 30px", color: INK, fontFamily: "Georgia, serif" }}>
          <div style={{ textAlign: "center", fontSize: 15 }}>
            <b>SUBSIDIARY LEGISLATION 123.210</b>
            <div>NOMAD RESIDENCE PERMITS (INCOME TAX) RULES</div>
            <small style={{ color: MUTED }}>Legal Notice 277 of 2023 · 7th December, 2023</small>
          </div>
          <div style={{ display: "grid", gap: 12, marginTop: 18, fontSize: 14, lineHeight: 1.5 }}>
            {[para[1], para[2], para[0], para[3]].map((p, i) => {
              const on = t >= p.at;
              return (
                <p key={i} style={{ margin: 0, padding: "8px 10px", borderRadius: 6, background: on ? "#fff4c2" : undefined, opacity: on ? 1 : 0.4, transition: "none" }}>
                  <b>{p.n}</b> {p.txt}
                </p>
              );
            })}
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 60, width: 380, padding: 22, ...rise(inn(t, 5500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>En cristiano</b>
        <div style={{ display: "grid", gap: 10, marginTop: 12, fontSize: 14, lineHeight: 1.45 }}>
          <span style={rise(inn(t, 6000, 400), 6)}>
            <Tag tone="ok">0 %</Tag> 12 meses desde que se emite el permiso
          </span>
          <span style={rise(inn(t, 11000, 400), 6)}>
            <Tag tone="bad">Ojo</Tag> Firmar «no meramente casual» = sin exención
          </span>
          <span style={rise(inn(t, 17000, 400), 6)}>
            <Tag tone="info">10 %</Tag> Después, sobre tu trabajo autorizado
          </span>
          <span style={rise(inn(t, 22500, 400), 6)}>
            <Tag tone="mute">General</Tag> Otras rentas y familia
          </span>
        </div>
      </div>
      <div style={{ ...panel, left: 850, top: 360, width: 380, padding: 22, background: "#ecebff", ...pop(inn(t, 23500, 500)) }}>
        <b style={{ color: "#2c2370" }}>Regla 7</b>
        <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#2c2370" }}>Tu presencia en Malta no hace, por sí sola, que tu empleador o tus clientes obtengan rentas en Malta.</p>
      </div>
    </div>
  );
}

// ── 17 · Cálculo ──────────────────────────────────────────
function Calculo({ t }: SceneProps) {
  const foreign = t >= 16000;
  const rows: ReactNode[][] = [
    ["2027", "12/04 → 31/12", "Exento", "0 €"],
    ["2028", "01/01 → 11/04", "Exento", "0 €"],
    ["2028", "12/04 → 31/12 (264 d)", "38.951 €", <b key="a">{foreign ? "0 € *" : `${es(count(t, 5500, 7500, 0, 3895))} €`}</b>],
    ["2029", "Año completo", "54.000 €", <b key="b">{foreign ? "0 € *" : `${es(count(t, 11000, 12500, 0, 5400))} €`}</b>],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={800} h={500} url="malta-nomada-costes-y-plazos.xlsx · Impuestos" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Impuestos" cell={t < 11000 ? "F7" : "F8"} formula={t < 11000 ? "=SI(C12=\"Sí\";0;E7*10%)" : "=SI(C12=\"Sí\";0;E8*10%)"}>
          <div style={{ padding: "12px 0" }}>
            <Grid
              t={t}
              at={400}
              every={300}
              numbers
              firstRow={5}
              rowH={44}
              font={13.5}
              hl={t < 5000 ? [0, 1] : t < 11000 ? [2] : [3]}
              cols={[
                { h: "Año", w: 80 },
                { h: "Periodo", w: 220 },
                { h: "Base del periodo", w: 170, align: "right" },
                { h: "Impuesto en Malta", w: 220, align: "right" },
              ]}
              rows={rows}
            />
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 20px", fontSize: 14 }}>
              <span>Impuesto pagado fuera ≥ 10 % (regla 4(3))</span>
              <span style={{ padding: "4px 14px", borderRadius: 6, background: INPUT_BG, fontWeight: 800, boxShadow: t >= 16000 && t < 20000 ? "inset 0 0 0 2px #e08a00" : undefined }}>{foreign ? "Sí" : "No"}</span>
            </div>
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 880, top: 100, width: 350, padding: 22, ...rise(inn(t, 11000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Confírmalo con tu asesoría</b>
        <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>La norma dice «chargeable income»: si se descuentan gastos y cómo se declara, confírmalo. El cálculo es orientativo.</p>
      </div>
      <div style={{ ...panel, left: 880, top: 310, width: 350, padding: 22, background: "#ecebff", ...pop(inn(t, 16000, 500)), ...ring(t >= 16000 && t < 20500) }}>
        <small style={{ color: "#4a3bd6", fontWeight: 800, letterSpacing: ".08em" }}>LA JOYA · REGLA 4(3)</small>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45, color: "#2c2370" }}>Si acreditas con un documento oficial que pagaste al menos un 10 % en otro país por esa renta, no la declaras en Malta: se da por saldada con el alivio de doble imposición.</p>
      </div>
      <div style={{ ...panel, left: 50, top: 560, width: 800, padding: "14px 20px", fontSize: 13.5, color: "#3d3950", ...rise(inn(t, 17000, 400), 8) }}>* Con la regla 4(3) no se declara en Malta; el impuesto lo pagas en el otro país. Guarda el justificante oficial.</div>
      <Turn t={t} at={20500} min={4} />
    </div>
  );
}

// ── 18 · Residencia fiscal ────────────────────────────────
function ResidenciaFiscal({ t }: SceneProps) {
  const steps = ["Vivienda permanente", "Centro de intereses vitales", "Dónde vives habitualmente", "Nacionalidad", "Acuerdo entre autoridades"];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        ¿Dónde eres <em>residente fiscal</em>?
      </h2>
      <div style={{ ...panel, left: 80, top: 160, width: 340, padding: 22, ...pop(inn(t, 5000, 500)) }}>
        <Glyph k="malta" size={34} />
        <b style={{ display: "block", fontSize: 18, margin: "8px 0 6px" }}>Malta</b>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Te grava tu trabajo autorizado por tener el permiso: exención y 10 %.</p>
      </div>
      <div style={{ ...panel, left: 860, top: 160, width: 340, padding: 22, ...pop(inn(t, 6500, 500)) }}>
        <Glyph k="home" size={34} />
        <b style={{ display: "block", fontSize: 18, margin: "8px 0 6px" }}>Tu país de origen</b>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45, color: "#3d3950", ...rise(inn(t, 10500, 400), 6) }}>Puede seguir considerándote residente: por días, familia, intereses económicos o nacionalidad.</p>
      </div>
      <div style={{ ...panel, left: 450, top: 160, width: 380, padding: 22, ...rise(inn(t, 15500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Si los dos dicen «residente»: el convenio (si existe)</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
          {steps.map((s, i) => (
            <div key={s} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14, ...rise(inn(t, 16000 + i * 500, 300), 6) }}>
              <span style={{ width: 24, height: 24, borderRadius: "50%", background: C, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 12 }}>{i + 1}</span>
              {s}
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 80, top: 470, width: 1120, padding: "18px 24px", background: "#fff8e6", ...rise(inn(t, 20500, 500), 12) }}>
        <b style={{ color: "#8a5a00" }}>Si vienes desde España</b>
        <p style={{ margin: "4px 0 0", fontSize: 14.5, lineHeight: 1.45, color: "#5c4a1e" }}>Sigues siendo residente fiscal en España si pasas aquí más de 183 días del año o aquí está el núcleo de tus intereses económicos; se presume si tu cónyuge y tus hijos menores viven aquí (art. 9 LIRPF). España y Malta tienen convenio. Pide tu certificado de residencia fiscal en Malta.</p>
      </div>
    </div>
  );
}

// ── 19 · Costes ───────────────────────────────────────────
function Costes({ t }: SceneProps) {
  const max = 13800;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={900} h={640} url="malta-nomada-costes-y-plazos.xlsx · Costes" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Costes" cell="C15" formula="=SUMA(C5:C13)">
          <div style={{ padding: "10px 16px" }}>
            {COSTES.map((c, i) => {
              const on = (c.of && t >= 4500 && t < 10000) || (!c.of && t >= 7000 && t < 10000);
              return (
                <div key={c.k} style={{ display: "grid", gridTemplateColumns: "280px 110px 110px 1fr", alignItems: "center", height: 44, borderBottom: `1px solid ${LINE}`, background: on ? "#fffaf0" : undefined, ...rise(inn(t, 500 + i * 250, 300), 6) }}>
                  <span style={{ fontWeight: 600, fontSize: 13 }}>{c.k}</span>
                  <span style={{ textAlign: "right", padding: "6px 8px", background: c.of ? CALC_BG : INPUT_BG, fontWeight: 700 }}>{es(c.a1)} €</span>
                  <span style={{ textAlign: "right", padding: "6px 8px", background: c.of ? CALC_BG : INPUT_BG, fontWeight: 700 }}>{es(c.an)} €</span>
                  <span style={{ paddingLeft: 14 }}>
                    <i style={{ display: "block", height: 10, borderRadius: 5, width: `${(Math.max(c.a1, c.an) / max) * 100 * inn(t, 800 + i * 250, 800)}%`, background: c.of ? "#9a96ad" : "#f0b429" }} />
                  </span>
                </div>
              );
            })}
            <div style={{ display: "grid", gridTemplateColumns: "280px 110px 110px 1fr", alignItems: "center", height: 52, fontSize: 15 }}>
              <b>Total</b>
              <b style={{ textAlign: "right", ...ring(t >= 10000 && t < 15000) }}>{es(count(t, 10000, 11800, 0, TOTAL_A1))} €</b>
              <b style={{ textAlign: "right", ...ring(t >= 15000 && t < 19500) }}>{es(count(t, 15000, 16800, 0, TOTAL_AN))} €</b>
              <small style={{ paddingLeft: 14, color: MUTED }}>Año 1 · cada año siguiente</small>
            </div>
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 970, top: 100, width: 270, padding: 20, ...rise(inn(t, 4500, 500), 16) }}>
        <b style={{ fontSize: 15 }}>Leyenda</b>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 13.5 }}>
          <span>
            <i style={{ display: "inline-block", width: 14, height: 14, borderRadius: 3, background: CALC_BG, border: "1px solid #ccc", marginRight: 8, verticalAlign: -2 }} />
            Dato oficial
          </span>
          <span>
            <i style={{ display: "inline-block", width: 14, height: 14, borderRadius: 3, background: INPUT_BG, border: "1px solid #ccc", marginRight: 8, verticalAlign: -2 }} />
            Supuesto del caso (inventado)
          </span>
        </div>
      </div>
      <div style={{ ...panel, left: 970, top: 270, width: 270, padding: 20, ...pop(inn(t, 10500, 500)) }}>
        <b style={{ fontSize: 34, color: C_DARK }}>{Math.round((13800 / TOTAL_A1) * 100)} %</b>
        <div style={{ fontSize: 14, color: "#3d3950" }}>del año 1 es vivienda. Negocia el alquiler antes que nada.</div>
      </div>
      <Turn t={t} at={19500} min={4} />
    </div>
  );
}

// ── 20 · Renovación ───────────────────────────────────────
function Renovacion({ t }: SceneProps) {
  const months = ["Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic", "Ene", "Feb", "Mar"];
  const inMalta = [1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 0, 0];
  const n = inMalta.filter((x, i) => x && t > 5500 + i * 200).length;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 1160, padding: 24, ...rise(inn(t, 0, 600), 20) }}>
        <b style={{ fontSize: 18 }}>Año 1 · 12/04/2027 → 11/04/2028</b>
        <div style={{ display: "flex", gap: 6, marginTop: 16 }}>
          {months.map((m, i) => {
            const win = i >= 9 && i <= 10;
            return (
              <div key={m} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ height: 46, borderRadius: 8, background: t > 5500 + i * 200 ? (inMalta[i] ? C : "#e6e4ee") : "#f3f2f8", boxShadow: win && t > 1500 ? "inset 0 0 0 3px #5b4bf5" : undefined, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 12 }}>{t > 5500 + i * 200 && inMalta[i] ? "MT" : ""}</div>
                <small style={{ color: MUTED }}>{m}</small>
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 20, marginTop: 14, fontSize: 14.5, alignItems: "center" }}>
          <span>
            <Tag tone="info">Ventana de renovación</Tag> 2-3 meses antes: 11/01 – 11/02/2028
          </span>
          <span style={rise(inn(t, 5500, 400), 6)}>
            Meses en Malta: <b style={{ color: n >= 5 ? OK : BAD }}>{n}</b> / mínimo 5 (con movimientos bancarios)
          </span>
        </div>
      </div>
      <div style={{ ...panel, left: 60, top: 300, width: 560, padding: 24, ...rise(inn(t, 11500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Qué se entrega en cada renovación</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12, fontSize: 14 }}>
          {["Formulario N4 y pasaporte completo", "3 extractos oficiales", "Prueba de 5 meses en Malta (banco)", "Contratos nuevos si han cambiado"].map((x, i) => (
            <span key={x} style={rise(inn(t, 11800 + i * 300, 300), 6)}>
              <b style={{ color: OK }}>✓</b> {x}
            </span>
          ))}
          <span style={{ ...rise(inn(t, 13500, 300), 6), color: "#4a3bd6", fontWeight: 700 }}>+ 2.ª y 3.ª: declaración de cumplimiento fiscal de un profesional local</span>
        </div>
      </div>
      <div style={{ ...panel, left: 660, top: 300, width: 560, padding: 24, ...rise(inn(t, 17000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Máximo 4 años</b>
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          {["Inicial", "Renov. 1", "Renov. 2", "Renov. 3"].map((x, i) => (
            <span key={x} style={{ flex: 1, padding: "14px 8px", borderRadius: 10, background: i === 0 ? C : "#ccfbf1", color: i === 0 ? "#fff" : C_DARK, fontWeight: 800, textAlign: "center", ...pop(inn(t, 17300 + i * 300, 400)) }}>
              {x}
            </span>
          ))}
        </div>
        <p style={{ margin: "14px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>No lleva a residencia permanente ni a ciudadanía. Si no renuevas a tiempo, nueva solicitud 12 meses después de caducar.</p>
      </div>
    </div>
  );
}

// ── 21 · Comparativa ──────────────────────────────────────
function Comparativa({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={560} url="malta-nomada-costes-y-plazos.xlsx · Comparativa" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Comparativa" cell="H5" formula="=SUMAPRODUCTO(C5:G5;$C$3:$G$3)/5">
          <div style={{ padding: "10px 16px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "300px repeat(5, 110px) 1fr", fontSize: 12, color: MUTED, fontWeight: 700, height: 34, alignItems: "center" }}>
              <span>Pesos →</span>
              {PESOS.map((p) => (
                <span key={p.k} style={{ textAlign: "center" }}>
                  {p.k.split(" ")[0]} ({p.w})
                </span>
              ))}
              <span style={{ paddingLeft: 14 }}>Total</span>
            </div>
            {ALTERNATIVAS.map((a, i) => (
              <div key={a.pais} style={{ display: "grid", gridTemplateColumns: "300px repeat(5, 110px) 1fr", alignItems: "center", height: 66, borderBottom: `1px solid ${LINE}`, background: i === 0 && t > 4500 ? "#effaf7" : undefined, ...rise(inn(t, 600 + i * 350, 400), 6) }}>
                <span style={{ fontSize: 13 }}>
                  <b>{a.pais}</b>
                  <br />
                  <small style={{ color: MUTED }}>
                    {a.umbral} · {a.dura}
                  </small>
                </span>
                {a.p.map((v, j) => (
                  <span key={j} style={{ textAlign: "center", fontWeight: 700, background: INPUT_BG, margin: "0 6px", padding: "6px 0", borderRadius: 4 }}>
                    {v}
                  </span>
                ))}
                <span style={{ paddingLeft: 14, display: "flex", alignItems: "center", gap: 10 }}>
                  <i style={{ display: "block", height: 14, borderRadius: 7, width: `${a.total * 2 * inn(t, 1500 + i * 300, 900)}px`, background: i === 0 ? OK : C }} />
                  <b>{count(t, 1500 + i * 300, 2600 + i * 300, 0, a.total)}</b>
                </span>
              </div>
            ))}
          </div>
        </SheetShell>
      </AppWindow>
      <Rule t={t} at={15500} until={24000} label="Ojo" style={{ left: 40, top: 610, width: 1200 }}>
        Las notas son juicios del caso, no datos de mercado. Cambia los pesos: si el ganador se mueve, tu decisión depende de ese criterio.
      </Rule>
    </div>
  );
}

// ── 22 · Prompts ──────────────────────────────────────────
function Asesor({ t }: SceneProps) {
  const out = [
    "Pasaporte: falta la página 31 (en blanco). Súbela.",
    "Extracto de noviembre: el nombre del titular no coincide con el N4 (falta un apellido).",
    "Contrato Kranich: no dice que el trabajo sea en remoto.",
    "Antecedentes: emitido el 02/01/2027 · válido para enviar hasta el 01/07/2027.",
    "Ninguna mención a clientes en Malta. ✓",
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={800} h={640} url="Tu asistente de IA · nuevo chat" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#111", padding: "18px 28px", fontSize: 13.5, display: "grid", alignContent: "start", gap: 12 }}>
          <div style={{ justifySelf: "end", maxWidth: "82%", padding: "10px 14px", borderRadius: 16, background: "#f1f1f1", fontSize: 12.5, lineHeight: 1.45, whiteSpace: "pre-wrap", maxHeight: 200, overflow: "hidden" }}>{typed(PROMPT_REVISION, t, 600, 300)}</div>
          <div style={{ display: "grid", gap: 8 }}>
            <b style={{ opacity: inn(t, 5000, 300) }}>Revisión contra la checklist oficial:</b>
            {out.map((q, i) => (
              <div key={q} style={{ display: "flex", gap: 10, ...rise(inn(t, 5500 + i * 900, 400), 8) }}>
                <b style={{ color: i === 4 ? OK : BAD }}>{i === 4 ? "✓" : "!"}</b>
                <span style={{ lineHeight: 1.4 }}>{q}</span>
              </div>
            ))}
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 870, top: 70, width: 360, padding: 22, ...rise(inn(t, 11000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Prompt 2 · dos asesorías</b>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 14 }}>
          {["Exención y regla 3(3)", "Base del 10 %", "Regla 4(3)", "Residencia en tu país", "Convenio", "2.ª y 3.ª renovación"].map((x, i) => (
            <span key={x} style={rise(inn(t, 11400 + i * 300, 300), 6)}>
              <b style={{ color: C }}>{i + 1}.</b> {x}
            </span>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 870, top: 400, width: 360, padding: 22, background: "#fff8e6", ...pop(inn(t, 16000, 500)) }}>
        <b style={{ color: "#8a5a00" }}>No sustituyen a nadie</b>
        <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#5c4a1e" }}>Quita números de pasaporte y de cuenta antes de pegar nada.</p>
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
          4 errores que <em>retrasan o tumban</em> la solicitud
        </>
      }
      cards={[
        { at: 3500, title: "Seguro mensual o de viaje", fix: "Anual prepagado", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Pago 60 € al mes y listo.»</span>, good: <span style={{ fontSize: 13.5 }}>Póliza anual, prepagada, ≥ 100.000 € UE + Reino Unido.</span> },
        { at: 9000, title: "Cobrar por plataforma", fix: "Ingresos directos", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Cliente → plataforma → tu banco.</span>, good: <span style={{ fontSize: 13.5 }}>Cliente → tu cuenta, 3 meses antes.</span> },
        { at: 14500, title: "Antecedente caducado", fix: "< 6 meses al enviar", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Emitido hace 7 meses.</span>, good: <span style={{ fontSize: 13.5 }}>Pedido 9 días antes de enviar.</span> },
        { at: 20000, title: "Todo en efectivo", fix: "Paga con tarjeta", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Sin rastro de tus meses en Malta.</span>, good: <span style={{ fontSize: 13.5 }}>Movimientos en Malta para probar 5 meses.</span> },
      ]}
    />
  );
}

// ── 24 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 0, x: 60, y: 110, title: "Elegibilidad", body: <span><b style={{ fontSize: 26 }}>8 / 8</b> criterios en verde<br />Ningún cliente en Malta</span>, k: "malta" as GlyphKind },
    { at: 4500, x: 660, y: 110, title: "Carpeta", body: <span>N4, carta, pasaporte, CV, contratos, extractos y antecedentes<br /><Tag tone="ok">Revisada con el prompt</Tag></span>, k: "folder" as GlyphKind },
    { at: 9000, x: 60, y: 350, title: "Calendario", body: <span>Envío 11/01/2027 · tarjeta 12/04/2027<br />Renovación desde 11/01/2028 · fin exención 11/04/2028</span>, k: "calendar" as GlyphKind },
    { at: 13500, x: 660, y: 350, title: "Costes e impuestos", body: <span>Año 1: <b>{es(TOTAL_A1)} €</b> · siguientes: <b>{es(TOTAL_AN)} €</b><br />10 % calculado por año</span>, k: "sheets" as GlyphKind },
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
            <div style={{ marginTop: 16, fontSize: 15, lineHeight: 1.55, color: "#3d3950" }}>{c.body}</div>
          </div>
        );
      })}
      <Turn t={t} at={17500} min={3} />
    </div>
  );
}

// ── 25 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Solicitud lista, cronograma, costes y el 10 % calculado"],
        ["El kit", "Hoja, guía senior, modelos, calendario, comparativa y prompts"],
        ["Checklist", "Vía, ingresos, carpeta, seguro, vivienda, impuestos y renovación"],
      ]}
      next="Croacia: residencia de nómada digital"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  caso: Caso,
  "ue-o-no": UeONo,
  requisitos: Requisitos,
  descargables: Descargables,
  supuestos: Supuestos,
  ingresos: Ingresos,
  documentos: Documentos,
  portal: Portal,
  cronograma: Cronograma,
  seguro: Seguro,
  vivienda: Vivienda,
  llegada: Llegada,
  impuestos: Impuestos,
  calculo: Calculo,
  "residencia-fiscal": ResidenciaFiscal,
  costes: Costes,
  renovacion: Renovacion,
  comparativa: Comparativa,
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

type GlyphKind = "malta" | "portal" | "shield" | "genki" | "safetywing" | "house" | "law" | "tax" | "sheets" | "calendar" | "mail" | "folder" | "home";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "malta":
      return tile(
        "#ffffff",
        <>
          <rect x="20" y="0" width="20" height="40" rx="0" fill={MT} />
          <rect x="0" y="0" width="40" height="40" rx="10" fill="none" stroke="#e5e7eb" />
          <path d="M8 7h6v3h3v6h-3v3H8v-3H5v-6h3z" fill="none" stroke="#9ca3af" strokeWidth="1.4" />
        </>,
      );
    case "portal":
      return tile(
        "#eef4fb",
        <>
          <rect x="8" y="10" width="24" height="20" rx="3" fill="none" stroke="#12355b" strokeWidth="2.4" />
          <path d="M8 16h24M13 22h10M13 26h6" stroke="#12355b" strokeWidth="2" />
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
    case "genki":
      return tile(
        "#fff4e5",
        <>
          <path d="M20 31s-10-6-10-13a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 7-10 13-10 13z" fill="#ff7a1a" />
          <path d="M14 20h4l2-4 2 7 2-3h3" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
        </>,
      );
    case "safetywing":
      return tile("#e8f1ff", <path d="M8 24c6-1 10-6 12-13 2 7 6 12 12 13-6 1-9 3-12 7-3-4-6-6-12-7z" fill="#2563eb" />);
    case "house":
      return tile(
        "#e7f6f3",
        <>
          <path d="M8 20l12-10 12 10v12H8z" fill="none" stroke={C_DARK} strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="17" y="24" width="6" height="8" fill={C_DARK} />
        </>,
      );
    case "home":
      return tile(
        "#fff4dc",
        <>
          <path d="M8 20l12-10 12 10v12H8z" fill="none" stroke="#8a5a00" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="20" cy="23" r="3" fill="#8a5a00" />
        </>,
      );
    case "law":
      return tile(
        "#f1f0f6",
        <>
          <path d="M20 8v24M12 32h16M10 14h20" stroke="#3d3950" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M10 14l-4 9h8zM30 14l-4 9h8z" fill="none" stroke="#3d3950" strokeWidth="1.8" strokeLinejoin="round" />
        </>,
      );
    case "tax":
      return tile(
        "#ecebff",
        <>
          <circle cx="14" cy="14" r="3.5" fill="none" stroke="#4a3bd6" strokeWidth="2.4" />
          <circle cx="26" cy="26" r="3.5" fill="none" stroke="#4a3bd6" strokeWidth="2.4" />
          <path d="M28 11L12 29" stroke="#4a3bd6" strokeWidth="2.6" strokeLinecap="round" />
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
    case "calendar":
      return tile(
        "#ccfbf1",
        <>
          <rect x="8" y="10" width="24" height="22" rx="4" fill="none" stroke={C_DARK} strokeWidth="2.6" />
          <path d="M8 17h24M14 7v6M26 7v6" stroke={C_DARK} strokeWidth="2.6" strokeLinecap="round" />
        </>,
      );
    case "mail":
      return tile(
        "#fff",
        <>
          <rect x="6" y="10" width="28" height="20" rx="4" fill="#fff" stroke="#d6d6e0" />
          <path d="M7 12l13 10 13-10" fill="none" stroke="#c5221f" strokeWidth="2.4" />
        </>,
      );
    case "folder":
      return tile("#f3eefe", <path d="M7 13a2 2 0 0 1 2-2h7l3 3h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" fill="#7c3aed" />);
  }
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
        <circle cx="150" cy="150" r="120" stroke="url(#mt-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={Cn} strokeDashoffset={Cn * (1 - ringP)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="mt-ring" x1="0" x2="1">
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

function count(t: number, a: number, b: number, from: number, to: number): number {
  return Math.round(from + (to - from) * ease.out(prog(t, a, b)));
}

function es(n: number): string {
  const s = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return n < 0 ? `−${s}` : s;
}
