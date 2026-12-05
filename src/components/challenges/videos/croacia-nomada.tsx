"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Cursor, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { ALTERNATIVAS, CASO, COSTES, CRONO, LUMP_12, LUMP_18, PESOS, POR_FAMILIAR, PROMPT_REVISION, REQUISITOS, TASAS, TASAS_PERSONA, TOTAL_A1, TOTAL_B, UMBRAL_CASO, UMBRAL_MES } from "@/lib/challenges/videos/croacia-nomada";

// ══════════════════════════════════════════════════════════
//  Challenge 80 · Croacia: residencia de nómada digital · 26 escenas.
//  El guion (tiempos y narración) está en lib/challenges/videos/
//  croacia-nomada.ts: los instantes de aquí van atados a esos subtítulos.
//
//  Caso inventado: Mateo Ibáñez, Lucía Ferraro y la empresa ficticia
//  Quillstack Inc. Requisitos, importes, tasas y plazos son los que publican
//  el MUP y la Porezna uprava (comprobados el 4-12-2026); alquiler, seguro,
//  traducciones y asesoría del caso son supuestos inventados.
// ══════════════════════════════════════════════════════════

const C = "#0d9488";
const C_DARK = "#0f5f58";
const HR = "#171796";
const HR_RED = "#ff0000";
const XL = "#107c41";
const INPUT_BG = "#fff4dc";
const CALC_BG = "#f3f2f8";

const MATEO = { ini: "MI", col: "#0f766e" };
const LUCIA = { ini: "LF", col: "#7c3aed" };

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

const TABS = ["Instrucciones", "Supuestos", "Requisitos", "Cronograma", "Impuestos", "Costes", "Comparativa", "Fuentes"];

function eur(n: number): string {
  const [i, d] = n.toFixed(2).split(".");
  return `${es(Number(i))},${d}`;
}

// ── Hoja de cálculo ───────────────────────────────────────
function SheetShell({ active, cell, formula, children }: { active: string; cell: string; formula: ReactNode; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={22} />
        <b>croacia-nomada-costes-y-plazos.xlsx</b>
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

/** El portal de nómadas del MUP (recreado, sin su marca). */
function PortalShell({ step, children }: { step: number; children: ReactNode }) {
  const steps = ["Datos personales", "Estancia", "Documentos", "Envío"];
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f4f6fb", color: INK, fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 22px", background: HR, color: "#fff" }}>
        <Glyph k="croacia" size={28} />
        <b style={{ fontSize: 15 }}>MUP · Digital nomads · Online application</b>
        <span style={{ marginLeft: "auto", fontSize: 12, opacity: 0.85 }}>Zahtjev · EN</span>
      </div>
      <div style={{ display: "flex", gap: 8, padding: "14px 22px" }}>
        {steps.map((s, i) => (
          <span key={s} style={{ flex: 1, padding: "8px 10px", borderRadius: 8, background: i === step ? HR : i < step ? "#dde3ff" : "#e8ebf0", color: i === step ? "#fff" : INK, fontWeight: 700, fontSize: 12.5 }}>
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
      <span style={{ padding: "8px 10px", borderRadius: 8, border: `1.5px solid ${on ? HR : "#d6dbe4"}`, color: INK, fontSize: 13.5, fontWeight: 600, minHeight: 20, background: "#fff" }}>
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
  return <TitleIntro t={t} d={d} title="Croacia: residencia de nómada digital y tu sueldo extranjero exento" />;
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
        {head(HR, "croacia", "Solicitud online · nómada digital", "Mateo Ibáñez")}
        <div style={{ padding: "14px 18px", display: "grid", gap: 7 }}>
          {["Pasaporte (válido hasta 2031)", "Declaración del empleador + contrato", "Medios: 6 nóminas (PDF ≤ 2 MB)", "Seguro: 18 meses en Croacia", "Antecedentes apostillados y traducidos", "Dirección en Split"].map((x, i) => (
            <div key={x} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14, ...rise(inn(t, 400 + i * 350, 350), 6) }}>
              <b style={{ color: OK }}>✓</b> {x}
            </div>
          ))}
        </div>
      </div>
      <div style={box(660, 40, 5300, t >= 5500 && t < 11000)}>
        {head(C_DARK, "sheets", "Umbral con familia")}
        <div style={{ padding: "20px 24px", display: "grid", gap: 12, fontSize: 15 }}>
          <span style={rise(inn(t, 5800, 400), 6)}>
            2,5 × salario neto medio <b style={{ float: "right" }}>{eur(UMBRAL_MES)} €</b>
          </span>
          <span style={rise(inn(t, 6600, 400), 6)}>
            + Lucía (10 %) <b style={{ float: "right" }}>{eur(POR_FAMILIAR)} €</b>
          </span>
          <span style={{ borderTop: `2px solid ${INK}`, paddingTop: 10, ...rise(inn(t, 7400, 400), 6) }}>
            Necesita al mes <b style={{ float: "right", color: C_DARK, fontSize: 22 }}>{eur(UMBRAL_CASO)} €</b>
          </span>
          <span style={{ ...pop(inn(t, 8600, 500)) }}>
            <Tag tone="ok">✓ Gana 6.000 €/mes</Tag>
          </span>
        </div>
      </div>
      <div style={box(60, 310, 10800, t >= 11000 && t < 16500)}>
        {head("#5b4bf5", "calendar", "18 meses en Split", "01/04/2027 → 30/09/2028")}
        <div style={{ padding: "22px 24px" }}>
          <div style={{ display: "flex", gap: 3 }}>
            {Array.from({ length: 18 }, (_, i) => (
              <i key={i} style={{ flex: 1, height: 40, borderRadius: 4, background: inn(t, 11200 + i * 120, 200) > 0.5 ? (i >= 16 ? "#f0b429" : C) : "#eef0f4" }} />
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, color: MUTED, marginTop: 8 }}>
            <span>Domicilio · OIB · Lucía</span>
            <span>Prórroga −60 días</span>
            <span>Fin</span>
          </div>
        </div>
      </div>
      <div style={box(660, 310, 16300, t >= 16500)}>
        {head(XL, "tax", "Impuesto croata sobre el sueldo")}
        <div style={{ padding: "22px 24px" }}>
          <b style={{ fontSize: 48, color: OK, ...pop(inn(t, 16800, 500)) }}>0 €</b>
          <p style={{ margin: "6px 0 0", fontSize: 14, color: "#3d3950", lineHeight: 1.45 }}>Trabajo para empleador no registrado en Croacia, con estatus de nómada digital (Porezna uprava, punto 26). Lo demás, revisado con asesoría.</p>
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
      { k: "croacia", name: "Portal online del MUP", plan: "87,59 € por persona" },
      { k: "police", name: "Comisaría", plan: "Si ya estás en Croacia" },
      { k: "portal", name: "Misión diplomática", plan: "Si necesitas visado" },
    ],
    reason: "Desde casa, antes de viajar.",
  },
  {
    job: "Seguro",
    at: 10000,
    pickAt: 13000,
    opts: [
      { k: "safetywing", name: "SafetyWing Essential", plan: "62,72 $ / 4 semanas" },
      { k: "genki", name: "Genki Native", plan: "189 €/mes (ejemplo)" },
      { k: "genki", name: "Genki Traveler", plan: "Desde 52,50 €/mes · 12 meses" },
    ],
    reason: "Cubre 18 meses seguidos por suscripción.",
  },
  {
    job: "OIB e impuestos",
    at: 16000,
    pickAt: 18500,
    opts: [
      { k: "tax", name: "Porezna uprava · OIB", plan: "Gratis" },
      { k: "law", name: "Rentas no sujetas (p. 26)", plan: "Texto oficial" },
      { k: "mail", name: "HKPS (asesores)", plan: "Presupuesto" },
    ],
    reason: "Sin OIB no hay contrato ni banco.",
  },
  {
    job: "Casa y domicilio",
    at: 21000,
    pickAt: 23500,
    opts: [
      { k: "house", name: "Njuškalo", plan: "Gratis para buscar" },
      { k: "house", name: "Airbnb", plan: "Primeras semanas" },
      { k: "police", name: "gov.hr · registro", plan: "Ficha oficial" },
    ],
    reason: "Larga temporada y casero que colabora.",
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
          <Avatar p={MATEO} size={72} />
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
              ["Pasaporte", "Argentino (fuera de la UE, sin visado Schengen)", 1500],
              ["Empleador", CASO.empresa, 5000],
              ["Sueldo", "72.000 € brutos/año · 6.000 €/mes", 8000],
              ["Plan", `${CASO.ciudad}, 18 meses desde el ${CASO.entrada}`, 11000],
            ] as const
          ).map(([k, v, at]) => (
            <div key={k} style={{ display: "flex", gap: 12, padding: "9px 12px", borderRadius: 10, background: t >= at && t < at + 3000 ? "#fff8e6" : "#f7f6fb", ...rise(inn(t, at, 400), 8) }}>
              <span style={{ width: 110, color: MUTED }}>{k}</span>
              <b style={{ flex: 1 }}>{v}</b>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 640, top: 60, width: 560, padding: 24, ...rise(inn(t, 11000, 600), 20) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Avatar p={LUCIA} size={56} />
          <div>
            <b style={{ fontSize: 19 }}>{CASO.pareja}</b>
            <div style={{ color: MUTED, fontSize: 14 }}>Pareja (inventada) · viene como familiar</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 3, marginTop: 18 }}>
          {Array.from({ length: 18 }, (_, i) => (
            <i key={i} style={{ flex: 1, height: 26, borderRadius: 3, background: inn(t, 12000 + i * 100, 200) > 0.5 ? C : "#eef0f4" }} />
          ))}
        </div>
        <small style={{ color: MUTED }}>abr 2027 → sep 2028 · 18 meses</small>
      </div>
      <div style={{ ...panel, left: 640, top: 330, width: 560, padding: "18px 22px", background: "#fff8e6", border: "1px solid #f5d38a", ...rise(inn(t, 15500, 600), 16) }}>
        <b style={{ color: "#8a5a00" }}>Información general, no asesoramiento</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45, color: "#5c4a1e" }}>Requisitos, importes y tasas del MUP y lista de rentas no sujetas de la Porezna uprava, comprobados el 4/12/2026. Cambian cada año: confírmalos y lleva tu caso a asesoría en los dos países.</p>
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
      {node(90, 300, 480, 5500, C_DARK, (
        <>
          <small style={{ fontWeight: 800, letterSpacing: ".1em", opacity: 0.8 }}>SÍ · LIBRE CIRCULACIÓN</small>
          <b style={{ display: "block", fontSize: 21, margin: "6px 0 10px" }}>Este estatus no es para ti</b>
          <div style={{ display: "grid", gap: 8, fontSize: 14.5, lineHeight: 1.4 }}>
            <span style={rise(inn(t, 10000, 400), 6)}>· Hasta 3 meses sin trámites</span>
            <span style={rise(inn(t, 11500, 400), 6)}>· Después: registro en comisaría, en 8 días</span>
            <span style={{ ...rise(inn(t, 16500, 400), 6), color: "#ffd27a" }}>· Sin exención de nómada: reglas generales</span>
          </div>
        </>
      ))}
      {node(710, 300, 480, 6500, HR, (
        <>
          <small style={{ fontWeight: 800, letterSpacing: ".1em", opacity: 0.8 }}>NO · FUERA DE LA UE</small>
          <b style={{ display: "block", fontSize: 21, margin: "6px 0 10px" }}>Estancia temporal de nómada digital</b>
          <div style={{ display: "grid", gap: 8, fontSize: 14.5, lineHeight: 1.4 }}>
            <span>· MUP (Ministerio del Interior)</span>
            <span>· Hasta 18 meses, sin renovación</span>
            <span>· Sueldo extranjero exento</span>
            <span style={{ color: "#a7f3d0" }}>· El caso de Mateo</span>
          </div>
        </>
      ))}
    </div>
  );
}

// ── 06 · Requisitos ───────────────────────────────────────
const REQ_AT = [1500, 4500, 9500, 14000, 14000, 15500, 16500, 19500];

function Requisitos({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 820, height: 630, padding: "22px 26px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>MUP · NÓMADAS DIGITALES</small>
        <h3 style={{ margin: "6px 0 14px", fontSize: 26, letterSpacing: "-0.02em" }}>Los 8 requisitos</h3>
        <div style={{ display: "grid", gap: 8 }}>
          {REQUISITOS.map((r, i) => {
            const at = REQ_AT[i];
            const on = t >= at && t < at + 3500;
            return (
              <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 14px", borderRadius: 12, border: `1px solid ${on ? "#ffb547" : LINE}`, ...rise(inn(t, 300 + i * 180, 400), 8) }}>
                <span style={{ width: 24, height: 24, borderRadius: 7, background: t > at + 600 ? OK : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13 }}>{t > at + 600 ? "✓" : ""}</span>
                <b style={{ width: 160, fontSize: 14.5 }}>{r.k}</b>
                <span style={{ flex: 1, fontSize: 13.5, color: "#3d3950", lineHeight: 1.35 }}>{r.v}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 910, top: 80, width: 310, padding: 22, background: "#fdecea", ...pop(inn(t, 9500, 600)) }}>
        <small style={{ color: "#b3261e", fontWeight: 800, letterSpacing: ".08em" }}>EXCLUYE</small>
        <b style={{ display: "block", fontSize: 18, margin: "6px 0 8px", color: "#7a1a14" }}>Empleadores en Croacia</b>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45, color: "#5c1c16" }}>El nómada no trabaja ni presta servicios a empleadores en Croacia. Y tu empresa no puede estar registrada allí.</p>
      </div>
      <div style={{ ...panel, left: 910, top: 330, width: 310, padding: 22, ...pop(inn(t, 19500, 500)) }}>
        <b style={{ fontSize: 16 }}>Pasaporte con margen</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Si pides 18 meses desde abril de 2027, tu pasaporte tiene que valer al menos hasta finales de diciembre de 2028.</p>
      </div>
    </div>
  );
}

// ── 07 · El kit ───────────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "croacia-nomada-costes-y-plazos.xlsx", use: "Requisitos, umbral, cronograma, impuestos, costes y comparativa.", at: 3000 },
  { ext: "DOCX", color: "#2b579a", file: "guia-senior-croacia-nomada.docx", use: "Guía senior con fuentes oficiales.", at: 8500 },
  { ext: "ZIP", color: "#7c3aed", file: "documentos-modelo-croacia.zip", use: "Checklist, declaración del empleador y cartas modelo.", at: 9500 },
  { ext: "ICS", color: C, file: "calendario-croacia-nomada.ics", use: "Domicilio, OIB, prórroga y fin en tu calendario.", at: 10500 },
  { ext: "CSV", color: "#00897b", file: "calendario-croacia-nomada.csv", use: "El calendario en tabla.", at: 11000 },
  { ext: "CSV", color: "#5b4bf5", file: "comparativa-alternativas-croacia.csv", use: "Croacia frente a 4 alternativas.", at: 13000 },
  { ext: "MD", color: "#3d3950", file: "prompts-croacia-nomada.md", use: "Revisión de documentos y asesorías.", at: 14500 },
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
  const ing = t < 11200 ? typed("6000", t, 10200, 6) : "6000";
  const cell = t < 4500 ? "C5" : t < 10000 ? "C7" : t < 15500 ? "C8" : "C16";
  const fx = t < 4500 ? "" : t < 10000 ? "Estados Unidos" : t < 15500 ? ing : "=3622,5+C9*144,9";
  const sem = (i: number) => t > 15500 + i * 300;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={760} h={640} url="croacia-nomada-costes-y-plazos.xlsx · Supuestos" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Supuestos" cell={cell} formula={fx}>
          <div style={{ display: "grid", gridTemplateColumns: "34px 380px 1fr", fontSize: 13 }}>
            <KV r={4} k={<b style={{ color: C_DARK }}>Tú</b>} v="" />
            <KV r={5} k="Nacionalidad (UE/EEE/Suiza = «UE»)" v={t < 5200 ? "" : "Argentina"} input on={t >= 4500 && t < 6500} />
            <KV r={6} k="¿Necesitas visado para Schengen?" v={t < 6600 ? "" : "No"} input on={t >= 6300 && t < 7800} />
            <KV r={7} k="País de registro del empleador" v={t < 7800 ? "" : "Estados Unidos"} input on={t >= 7500 && t < 10000} />
            <KV r={8} k="Ingresos al mes (€)" v={ing ? es(Number(ing)) : ""} input on={t >= 10000 && t < 12000} />
            <KV r={9} k="Familiares" v={t < 12000 ? "" : "1"} input on={t >= 11800 && t < 13000} />
            <KV r={10} k="Meses que pides (máx. 18)" v={t < 12800 ? "" : "18"} input />
            <KV r={11} k="Fecha de entrada" v={t < 13500 ? "" : CASO.entrada} input />
            <KV r={12} k={<b>Resultado</b>} v={t < 15500 ? "" : <span style={{ color: OK }}>Elegible ✓</span>} calc on={t >= 15500 && t < 17500} />
            <KV r={13} k="Fin de la estancia" v={t < 16000 ? "" : CASO.salida} calc />
            <KV r={14} k="Prórroga como tarde (si te dan menos)" v={t < 16500 ? "" : "01/08/2028"} calc />
            <KV r={15} k="Nueva solicitud desde" v={t < 17000 ? "" : "30/03/2029"} calc />
            <KV r={16} k="Umbral mensual con familia" v={t < 15500 ? "" : `${eur(UMBRAL_CASO)} €`} calc on={t >= 17500} />
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 110, width: 370, padding: 22, ...rise(inn(t, 15000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Semáforo de requisitos</b>
        <div style={{ display: "grid", gap: 7, marginTop: 12, fontSize: 13.5 }}>
          {REQUISITOS.map((r, i) => (
            <span key={r.k} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <i style={{ width: 12, height: 12, borderRadius: "50%", background: sem(i) ? OK : "#e6e4ee" }} />
              {r.k}
              <b style={{ marginLeft: "auto", color: MUTED, fontWeight: 600 }}>{sem(i) ? r.ok : ""}</b>
            </span>
          ))}
        </div>
      </div>
      <Turn t={t} at={20000} min={3} />
    </div>
  );
}

// ── 09 · Ingresos ─────────────────────────────────────────
function Ingresos({ t }: SceneProps) {
  const bars = [
    { k: "Umbral base", v: UMBRAL_MES, at: 5500, c: "#9a96ad" },
    { k: "+ Lucía", v: POR_FAMILIAR, at: 10000, c: "#7c3aed" },
  ];
  const max = 6500;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 40, width: 720, padding: 26, ...rise(inn(t, 0, 600), 20) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>CÓMO SE CALCULA (MUP)</small>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 12, fontSize: 18, fontWeight: 700, flexWrap: "wrap" }}>
          <span style={{ padding: "8px 14px", borderRadius: 10, background: "#f3f2f8" }}>2,5</span>×<span style={{ padding: "8px 14px", borderRadius: 10, background: "#f3f2f8" }}>salario neto medio del año anterior</span>=<span style={{ padding: "8px 14px", borderRadius: 10, background: "#e7f6f3", color: C_DARK, ...pop(inn(t, 5500, 500)) }}>{eur(UMBRAL_MES)} €/mes</span>
        </div>
        <div style={{ marginTop: 26, display: "grid", gap: 16 }}>
          {bars.map((b) => (
            <div key={b.k} style={rise(inn(t, b.at, 400), 8)}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span>{b.k}</span>
                <b>{eur(b.v)} €</b>
              </div>
              <div style={{ height: 16, borderRadius: 8, background: "#eef0f4", marginTop: 6, overflow: "hidden" }}>
                <i style={{ display: "block", height: "100%", width: `${(b.v / max) * 100 * inn(t, b.at, 1000)}%`, background: b.c }} />
              </div>
            </div>
          ))}
          <div style={rise(inn(t, 15500, 400), 8)}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15 }}>
              <b>Mateo necesita</b>
              <b style={{ color: C_DARK }}>{eur(UMBRAL_CASO)} €</b>
            </div>
            <div style={{ position: "relative", height: 22, borderRadius: 11, background: "#eef0f4", marginTop: 6 }}>
              <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, borderRadius: 11, width: `${(6000 / max) * 100 * inn(t, 16000, 1200)}%`, background: OK }} />
              <i style={{ position: "absolute", left: `${(UMBRAL_CASO / max) * 100}%`, top: -6, bottom: -6, width: 3, background: BAD }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: MUTED, marginTop: 4 }}>
              <span>Sueldo: 6.000 €/mes</span>
              <span style={{ color: OK, fontWeight: 700 }}>+{eur(6000 - UMBRAL_CASO)} € de margen</span>
            </div>
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 800, top: 100, width: 430, padding: 24, ...rise(inn(t, 20500, 500), 16), ...ring(t >= 20500) }}>
        <b style={{ fontSize: 16 }}>O, sin nómina: dinero en cuenta</b>
        <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
          {[
            ["12 meses", LUMP_12],
            ["18 meses", LUMP_18],
          ].map(([k, v]) => (
            <div key={k as string} style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px", borderRadius: 10, background: "#f7f6fb", fontSize: 15 }}>
              <span>{k}</span>
              <b>{es(v as number)},00 €</b>
            </div>
          ))}
        </div>
        <p style={{ margin: "10px 0 0", fontSize: 13, color: MUTED }}>Con familia, el importe en cuenta: confírmalo con el MUP.</p>
      </div>
      <div style={{ ...panel, left: 800, top: 400, width: 430, padding: 22, background: "#fff8e6", ...rise(inn(t, 2000, 500), 10) }}>
        <b style={{ color: "#8a5a00" }}>La prueba</b>
        <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#5c4a1e" }}>Extractos con ingreso regular o nóminas de los 6 últimos meses. Un PDF de 2 MB o menos, con la moneda visible.</p>
      </div>
      <Turn t={t} at={21500} min={4} />
    </div>
  );
}

// ── 10 · Documentos ───────────────────────────────────────
const DOCS = [
  { f: "formulario-1a.pdf", k: "Formulario 1a o solicitud online", at: 300, tr: false },
  { f: "pasaporte.pdf", k: "Pasaporte: 3 meses más que la estancia", at: 1200, tr: false },
  { f: "antecedentes-AR-apostilla.pdf", k: "Antecedentes legalizados (+ cada país > 1 año)", at: 4500, tr: true },
  { f: "seguro-18-meses.pdf", k: "Seguro que cubre Croacia todo el periodo", at: 10500, tr: true },
  { f: "medios-6-meses.pdf", k: "Medios: PDF ≤ 2 MB, con moneda", at: 11500, tr: true },
  { f: "declaracion-empleador.pdf", k: "Declaración del empleador + contrato", at: 16000, tr: true },
];

function Documentos({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 40, width: 700, height: 630, padding: "22px 26px", ...rise(inn(t, 0, 600), 24) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="folder" size={34} />
          <b style={{ fontSize: 20 }}>solicitud-croacia / </b>
          <Tag tone="info">Croata o inglés</Tag>
        </div>
        <div style={{ display: "grid", gap: 10, marginTop: 18 }}>
          {DOCS.map((d) => {
            const on = t >= d.at;
            return (
              <div key={d.f} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 14px", borderRadius: 12, border: `1px solid ${LINE}`, background: on ? "#f4fbf9" : "#fff", opacity: on ? 1 : 0.35, ...rise(inn(t, d.at - 300, 400), 8) }}>
                <FileIcon ext="PDF" color={BAD} size={26} />
                <span style={{ flex: 1 }}>
                  <b style={{ fontSize: 14 }}>{d.f}</b>
                  <br />
                  <small style={{ color: MUTED }}>{d.k}</small>
                </span>
                {d.tr && t > 10500 && <Tag tone="warn">Traducción autorizada</Tag>}
                {on && <Tag tone="ok">✓</Tag>}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 790, top: 100, width: 440, padding: 24, ...rise(inn(t, 4500, 500), 16), ...ring(t >= 4500 && t < 10500) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>LO QUE MÁS TARDA</small>
        <b style={{ display: "block", fontSize: 18, margin: "6px 0 12px" }}>Antecedentes de cada país</b>
        <div style={{ display: "grid", gap: 10 }}>
          {[
            ["1", "Certificado", "Registro Nacional de Reincidencia (AR)"],
            ["2", "Apostilla", "Legalización para Croacia"],
            ["3", "Traducción", "Traductor autorizado"],
          ].map(([n, k, v], i) => (
            <div key={k} style={{ display: "flex", gap: 12, alignItems: "center", ...rise(inn(t, 5500 + i * 1500, 400), 8) }}>
              <span style={{ width: 30, height: 30, borderRadius: "50%", background: C, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{n}</span>
              <span>
                <b>{k}</b>
                <br />
                <small style={{ color: MUTED }}>{v}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 790, top: 440, width: 440, padding: 22, ...pop(inn(t, 16500, 500)) }}>
        <b style={{ fontSize: 15 }}>La declaración del empleador dice</b>
        <div style={{ display: "grid", gap: 6, marginTop: 8, fontSize: 13.5 }}>
          <span>· Trabajo remoto con tecnología de comunicación</span>
          <span>· Empresa no registrada en Croacia</span>
          <span>· Sueldo y moneda</span>
        </div>
      </div>
      <Turn t={t} at={21000} min={5} />
    </div>
  );
}

// ── 11 · Portal ───────────────────────────────────────────
function Portal({ t }: SceneProps) {
  const step = t < 4500 ? 0 : t < 10000 ? 1 : t < 19500 ? 2 : 3;
  const name = typed("Mateo Ibáñez", t, 800, 18);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={860} h={640} url="digitalnomadscroatia.mup.hr" style={rise(inn(t, 0, 600), 30)}>
        <PortalShell step={step}>
          {step === 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <Field label="Name and surname" value={name} on t={t} />
              <Field label="Citizenship" value={t > 2200 ? "Argentina" : ""} />
              <Field label="Travel document no." value={t > 2800 ? "••••••••" : ""} />
              <Field label="E-mail" value={t > 3400 ? "mateo@ejemplo.dev" : ""} />
            </div>
          )}
          {step === 1 && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <Field label="Intended address in Croatia" value={typed("Ulica [ejemplo] 12, 21000 Split", t, 4800, 24)} on t={t} />
              <Field label="Competent police administration" value={t > 7000 ? "PU splitsko-dalmatinska" : ""} />
              <Field label="Requested period" value={t > 7800 ? "18 months" : ""} />
              <Field label="Employer (not registered in Croatia)" value={t > 8600 ? "Quillstack Inc. · USA" : ""} />
            </div>
          )}
          {step >= 2 && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {DOCS.map((d, i) => {
                const up = t > 10300 + i * 700;
                return (
                  <div key={d.f} style={{ padding: "10px 12px", borderRadius: 10, border: `1.5px dashed ${up ? OK : "#c5cbd6"}`, background: up ? "#f4fbf9" : "#fafbfc", fontSize: 12.5 }}>
                    <b style={{ display: "block" }}>{d.k}</b>
                    <span style={{ color: up ? OK : MUTED }}>{up ? `✓ ${d.f}${i === 4 ? " · 1,6 MB" : ""}` : "Upload PDF"}</span>
                  </div>
                );
              })}
              {step === 3 && (
                <div style={{ gridColumn: "1 / -1", marginTop: 6, padding: "14px 16px", borderRadius: 10, background: HR, color: "#fff", ...pop(inn(t, 19800, 500)) }}>
                  <b>Application submitted</b>
                  <div style={{ fontSize: 13, marginTop: 4, opacity: 0.9 }}>Forwarded to the competent police administration for your intended address</div>
                </div>
              )}
            </div>
          )}
        </PortalShell>
      </AppWindow>
      <div style={{ ...panel, left: 950, top: 70, width: 280, padding: 20, ...rise(inn(t, 15500, 500), 16), ...ring(t >= 15500 && t < 20000) }}>
        <b style={{ fontSize: 15 }}>La dirección decide la comisaría</b>
        <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>Pon la ciudad donde vas a vivir. Para solicitar vale una reserva de hotel u hostal.</p>
      </div>
      <Toast t={t} at={20200} until={24000} x={360} y={600} tone="ok">
        ✓ Solicitud enviada a la comisaría de Split
      </Toast>
      <Cursor t={t} path={[[600, [300, 250]], [4400, [700, 640]], [9800, [700, 640]], [12000, [300, 300]], [19000, [470, 620]]]} clicks={[4500, 10000, 19500]} />
    </div>
  );
}

// ── 12 · Tasas ────────────────────────────────────────────
function Tasas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 620, padding: 26, ...rise(inn(t, 0, 600), 20) }}>
        <b style={{ fontSize: 18 }}>Por persona · comisaría u online</b>
        <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
          {TASAS.map((x, i) => (
            <div key={x.k} style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px", borderRadius: 10, background: "#f7f6fb", fontSize: 15, ...rise(inn(t, i === 0 ? 500 : 6000 + (i - 1) * 1200, 400), 8) }}>
              <span>{x.k}</span>
              <b>{eur(x.v)} €</b>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "14px", borderTop: `2px solid ${INK}`, fontSize: 18, ...rise(inn(t, 11500, 400), 8) }}>
            <b>Total por persona</b>
            <b style={{ color: C_DARK }}>{eur(TASAS_PERSONA)} €</b>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "0 14px", fontSize: 15, color: MUTED, ...rise(inn(t, 12500, 400), 8) }}>
            <span>Mateo + Lucía</span>
            <b>{eur(TASAS_PERSONA * 2)} €</b>
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 710, top: 60, width: 510, padding: 24, ...rise(inn(t, 12000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>En una misión diplomática</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12, fontSize: 14.5 }}>
          <span>Estancia temporal: <b>55,74 €</b></span>
          <span>+ visado D: <b>93,00 €</b> (y VFS si aplica)</span>
          <span>o tarjeta biométrica: <b>41,14 €</b></span>
          <span style={{ color: MUTED }}>Tarjeta urgente en comisaría: 59,73 €</span>
        </div>
      </div>
      <div style={{ ...panel, left: 710, top: 330, width: 510, padding: 22, background: "#ecebff", ...pop(inn(t, 16500, 500)) }}>
        <b style={{ color: "#2c2370" }}>¿Sin OIB todavía?</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45, color: "#2c2370" }}>Pagas con el número de referencia que indica el MUP en lugar del OIB.</p>
      </div>
    </div>
  );
}

// ── 13 · Cronograma ───────────────────────────────────────
function Cronograma({ t }: SceneProps) {
  const pos = [0, 6, 12, 18, 18.5, 19, 20, 84, 95, 100];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={640} url="croacia-nomada-costes-y-plazos.xlsx · Cronograma" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Cronograma" cell={t < 15000 ? "D9" : "D12"} formula={t < 15000 ? "=D8+2" : "=FECHA.MES(D8;Supuestos!C10)-1-60"}>
          <div style={{ padding: "14px 18px" }}>
            {CRONO.map((c, i) => {
              const on = (i <= 3 && t >= 4500 && t < 10000) || (i >= 4 && i <= 6 && t >= 10000 && t < 15000) || (i >= 7 && t >= 15000 && t < 19500);
              return (
                <div key={c.k} style={{ display: "grid", gridTemplateColumns: "110px 110px 1fr", alignItems: "center", height: 46, borderBottom: `1px solid ${LINE}`, background: on ? "#fff8e6" : undefined, ...rise(inn(t, 800 + i * 500, 300), 6) }}>
                  <b style={{ color: C_DARK, fontSize: 13.5 }}>{c.d}</b>
                  <span style={{ fontWeight: 700 }}>{c.k}</span>
                  <div style={{ position: "relative", height: 28 }}>
                    <div style={{ position: "absolute", left: 0, right: 360, top: 13, height: 2, background: "#eef0f4" }} />
                    <span style={{ position: "absolute", left: `calc(${pos[i]}% * 0.6)`, top: 6, width: 16, height: 16, borderRadius: "50%", background: i >= 8 ? "#5b4bf5" : i === 7 ? "#f0b429" : C, boxShadow: on ? "0 0 0 4px #ffb54788" : undefined }} />
                    <span style={{ position: "absolute", right: 0, width: 350, top: 5, fontSize: 12, color: "#3d3950", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.t}</span>
                  </div>
                </div>
              );
            })}
            <p style={{ margin: "12px 0 0", fontSize: 12, color: MUTED }}>El MUP no publica un plazo de resolución: el caso deja 6-8 semanas entre la solicitud y la entrada.</p>
          </div>
        </SheetShell>
      </AppWindow>
      <Turn t={t} at={19500} min={4} />
    </div>
  );
}

// ── 14 · Seguro ───────────────────────────────────────────
function Seguro({ t }: SceneProps) {
  const pols = [
    { n: "Genki Traveler", p: "desde 52,50 €/mes", fin: 12, at: 9500 },
    { n: "SafetyWing Essential", p: "62,72 $ / 4 semanas", fin: 18, at: 11500 },
    { n: "Genki Native", p: "189 €/mes (ejemplo)", fin: 18, at: 12500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 50, width: 440, padding: 24, ...rise(inn(t, 0, 600), 20) }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Glyph k="shield" size={34} />
          <b style={{ fontSize: 19 }}>Lo que pide el MUP</b>
        </div>
        <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
          {["Seguro de viaje o salud privado", "Que cubra el territorio de Croacia", "Durante todo el periodo de estancia"].map((r, i) => (
            <div key={r} style={{ display: "flex", gap: 10, padding: "10px 12px", borderRadius: 10, background: "#f7f6fb", fontSize: 14.5, ...rise(inn(t, i === 0 ? 300 : 4500 + (i - 1) * 1200, 400), 8) }}>
              <b style={{ color: C }}>{i + 1}</b> {r}
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 520, top: 90, width: 710, padding: 24, ...rise(inn(t, 9500, 600), 20) }}>
        <b style={{ fontSize: 17 }}>¿Cubre los 18 meses de Mateo?</b>
        <div style={{ display: "grid", gap: 14, marginTop: 14 }}>
          {pols.map((p) => (
            <div key={p.n} style={rise(inn(t, p.at, 400), 8)}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <b>{p.n}</b>
                <span style={{ color: MUTED }}>{p.p}</span>
              </div>
              <div style={{ display: "flex", gap: 2, marginTop: 6 }}>
                {Array.from({ length: 18 }, (_, i) => (
                  <i key={i} style={{ flex: 1, height: 18, borderRadius: 2, background: inn(t, p.at + 200 + i * 60, 150) > 0.5 ? (i < p.fin ? OK : BAD) : "#eef0f4" }} />
                ))}
              </div>
              {t > p.at + 1600 && <small style={{ color: p.fin < 18 ? BAD : OK, fontWeight: 700 }}>{p.fin < 18 ? "✕ Termina a los 12 meses" : "✓ Cubre todo el periodo"}</small>}
            </div>
          ))}
        </div>
      </div>
      <Rule t={t} at={15000} until={22000} label="Pide" style={{ left: 520, top: 470, width: 710 }}>
        Certificado con tu nombre, fechas, territorio y coberturas. Si no está en croata o inglés, traducción autorizada.
      </Rule>
      <Turn t={t} at={18500} min={3} />
    </div>
  );
}

// ── 15 · Domicilio ────────────────────────────────────────
function Domicilio({ t }: SceneProps) {
  const days = ["01/04 Entrada", "02/04", "03/04 Límite"];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 560, padding: 24, ...rise(inn(t, 0, 600), 20) }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Glyph k="police" size={34} />
          <b style={{ fontSize: 18 }}>Registro de domicilio en comisaría</b>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
          {days.map((d, i) => (
            <span key={d} style={{ flex: 1, padding: "16px 8px", borderRadius: 12, textAlign: "center", fontWeight: 800, background: i === 2 ? "#fdecea" : "#e7f6f3", color: i === 2 ? "#b3261e" : C_DARK, ...pop(inn(t, 4500 + i * 500, 400)) }}>
              {d}
            </span>
          ))}
        </div>
        <p style={{ margin: "14px 0 0", fontSize: 14.5, lineHeight: 1.5, color: "#3d3950", ...rise(inn(t, 6000, 400), 6) }}>
          En los 3 días siguientes a entrar, con el formulario 16a. <b>Y otra vez en cada mudanza</b>: si no, te pueden revocar la estancia.
        </p>
      </div>
      <AppWindow x={650} y={50} w={580} h={400} url="njuskalo.hr › Iznajmljivanje stanova › Split" style={rise(inn(t, 15500, 600), 20)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: 14, color: INK, fontSize: 13 }}>
          {[
            ["Dvosoban stan · Split, Bačvice", "Long-term · 58 m²"],
            ["Stan · Split, Meje", "Long-term · 64 m²"],
            ["Garsonijera · Split, Spinut", "Long-term · 32 m²"],
          ].map(([k, v], i) => (
            <div key={k} style={{ display: "flex", gap: 12, padding: 10, borderBottom: `1px solid ${LINE}`, background: i === 0 && t > 18000 ? "#fff8e6" : undefined, ...rise(inn(t, 16200 + i * 400, 300), 6) }}>
              <span style={{ width: 90, height: 64, borderRadius: 8, background: "linear-gradient(135deg,#bae6fd,#e0f2fe)" }} />
              <span>
                <b>{k}</b>
                <br />
                <small style={{ color: MUTED }}>{v} · precio en el anuncio</small>
              </span>
            </div>
          ))}
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 650, top: 480, width: 580, padding: 20, background: "#fff8e6", ...pop(inn(t, 20000, 500)) }}>
        <b style={{ color: "#8a5a00" }}>Truco</b>
        <p style={{ margin: "4px 0 0", fontSize: 14, lineHeight: 1.45, color: "#5c4a1e" }}>Antes de la fianza, pide por escrito al casero que firme o te acompañe al registro del domicilio.</p>
      </div>
    </div>
  );
}

// ── 16 · OIB ──────────────────────────────────────────────
function Oib({ t }: SceneProps) {
  const uses = ["Contrato de alquiler", "Cuenta bancaria", "Luz e internet", "Porezna uprava"];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        El <em>OIB</em>: tu número en Croacia
      </h2>
      <div style={{ ...panel, left: 440, top: 170, width: 400, padding: 26, textAlign: "center", ...pop(inn(t, 500, 600)) }}>
        <small style={{ color: MUTED, fontWeight: 800, letterSpacing: ".1em" }}>OIB · 11 DÍGITOS</small>
        <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: 4, marginTop: 8, fontFamily: "ui-monospace, Menlo, monospace" }}>{"•••••••••••".slice(0, Math.max(1, count(t, 800, 3000, 0, 11)))}</div>
      </div>
      {uses.map((u, i) => (
        <div key={u} style={{ ...panel, left: [80, 960, 80, 960][i], top: [170, 170, 330, 330][i], width: 240, padding: "16px 18px", fontWeight: 700, ...rise(inn(t, 4000 + i * 400, 400), 10) }}>
          <b style={{ color: C }}>✓</b> {u}
        </div>
      ))}
      <div style={{ ...panel, left: 240, top: 470, width: 800, padding: 22, ...rise(inn(t, 8500, 500), 12) }}>
        <b style={{ fontSize: 16 }}>Dónde: oficina local de la Porezna uprava</b>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.45, color: "#3d3950" }}>En persona o con apoderado, con el pasaporte.</p>
        <p style={{ margin: "8px 0 0", fontSize: 14.5, lineHeight: 1.45, color: "#4a3bd6", fontWeight: 700, ...rise(inn(t, 14000, 400), 6) }}>Truco: con un poder firmado, alguien en Croacia lo pide antes de que llegues.</p>
      </div>
    </div>
  );
}

// ── 17 · Impuestos ────────────────────────────────────────
function Impuestos({ t }: SceneProps) {
  const rows: { k: string; v: string; ex: boolean | null; at: number }[] = [
    { k: "Sueldo de Quillstack Inc. (EE. UU.)", v: "72.000 €/año", ex: true, at: 6000 },
    { k: "Alquiler de su piso en Buenos Aires", v: "Renta del caso", ex: false, at: 12000 },
    { k: "Proyecto para una empresa croata", v: "Prohibido con este estatus", ex: null, at: 14000 },
    { k: "Sueldo tras cambiar a otro permiso", v: "Fuera del estatus", ex: false, at: 17500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={760} h={420} url="porezna-uprava.gov.hr › Primici na koje se ne plaća porez na dohodak" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "20px 26px", color: INK }}>
          <b style={{ fontSize: 16 }}>Primici na koje se ne plaća porez na dohodak</b>
          <div style={{ marginTop: 12, display: "grid", gap: 8, fontSize: 13.5, lineHeight: 1.5, color: MUTED }}>
            <span>24. …</span>
            <span>25. …</span>
            <span style={{ padding: "10px 12px", borderRadius: 8, background: t > 2500 ? "#fff4c2" : undefined, color: INK }}>
              <b>26.</b> primici … ostvareni od nesamostalnog rada ili djelatnosti <b>za poslodavca koji nije registriran u Republici Hrvatskoj</b> temeljem stečenog <b>statusa digitalnog nomada</b> …
            </span>
            <span>27. …</span>
          </div>
          <p style={{ margin: "14px 0 0", fontSize: 13, color: "#3d3950", ...rise(inn(t, 6000, 400), 6) }}>Traducción: no tributan los ingresos del trabajo o la actividad para un empleador no registrado en Croacia, con estatus de nómada digital.</p>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 40, top: 470, width: 760, padding: 18, ...rise(inn(t, 5500, 500), 12) }}>
        {rows.map((r) => (
          <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 6px", borderBottom: `1px solid ${LINE}`, fontSize: 14, ...rise(inn(t, r.at, 400), 6) }}>
            <span style={{ flex: 1 }}>{r.k}</span>
            <small style={{ color: MUTED }}>{r.v}</small>
            <Tag tone={r.ex === true ? "ok" : r.ex === null ? "bad" : "warn"}>{r.ex === true ? "Exento" : r.ex === null ? "No permitido" : "Fuera de la exención"}</Tag>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 830, top: 100, width: 400, padding: 22, ...rise(inn(t, 17500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>La exención va con el estatus</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Si caduca o cambias a otro permiso, se acaba. Confirma con tu asesoría qué tienes que presentar en Croacia, aunque esté exento.</p>
      </div>
      <Turn t={t} at={21500} min={4} />
    </div>
  );
}

// ── 18 · Residencia fiscal ────────────────────────────────
function ResidenciaFiscal({ t }: SceneProps) {
  const steps = ["Vivienda permanente", "Centro de intereses vitales", "Dónde vives habitualmente", "Nacionalidad", "Acuerdo entre autoridades"];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Exento en Croacia <em>no es</em> exento en todas partes
      </h2>
      <div style={{ ...panel, left: 80, top: 160, width: 340, padding: 22, ...pop(inn(t, 1500, 500)) }}>
        <Glyph k="croacia" size={34} />
        <b style={{ display: "block", fontSize: 18, margin: "8px 0 6px" }}>Croacia</b>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>No grava el sueldo del empleador extranjero mientras tengas el estatus.</p>
      </div>
      <div style={{ ...panel, left: 860, top: 160, width: 340, padding: 22, ...pop(inn(t, 4500, 500)) }}>
        <Glyph k="home" size={34} />
        <b style={{ display: "block", fontSize: 18, margin: "8px 0 6px" }}>Tu país de origen</b>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Puede seguir considerándote residente: días, familia, intereses o nacionalidad.</p>
        <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#8a5a00", fontWeight: 700, ...rise(inn(t, 10500, 400), 6) }}>Argentina: confírmalo con tu contador antes de irte.</p>
      </div>
      <div style={{ ...panel, left: 450, top: 160, width: 380, padding: 22, ...rise(inn(t, 15500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Si los dos dicen «residente»: el convenio (si existe)</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
          {steps.map((s, i) => (
            <div key={s} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14, ...rise(inn(t, 16000 + i * 400, 300), 6) }}>
              <span style={{ width: 24, height: 24, borderRadius: "50%", background: C, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 12 }}>{i + 1}</span>
              {s}
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 80, top: 470, width: 1120, padding: "18px 24px", background: "#fff8e6", ...rise(inn(t, 19500, 500), 12) }}>
        <b style={{ color: "#8a5a00" }}>Si vienes desde España</b>
        <p style={{ margin: "4px 0 0", fontSize: 14.5, lineHeight: 1.45, color: "#5c4a1e" }}>Sigues siendo residente fiscal en España si pasas aquí más de 183 días del año o aquí está el núcleo de tus intereses económicos; se presume si tu cónyuge y tus hijos menores viven aquí (art. 9 LIRPF). España y Croacia tienen convenio. Con pasaporte español no hay estatus de nómada: tu vía es la libre circulación.</p>
      </div>
    </div>
  );
}

// ── 19 · Familia ──────────────────────────────────────────
function Familia({ t }: SceneProps) {
  const ok = t > 13500;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 560, padding: 24, ...rise(inn(t, 0, 600), 20) }}>
        <b style={{ fontSize: 18 }}>Quién puede venir</b>
        <div style={{ display: "grid", gap: 10, marginTop: 14, fontSize: 14.5 }}>
          {["Cónyuge", "Pareja de hecho", "Hijos (familia cercana)"].map((x, i) => (
            <span key={x} style={{ padding: "10px 12px", borderRadius: 10, background: "#f7f6fb", ...rise(inn(t, 500 + i * 400, 400), 6) }}>
              <b style={{ color: C }}>✓</b> {x}
            </span>
          ))}
        </div>
        <div style={{ marginTop: 14, padding: "12px 14px", borderRadius: 12, background: "#ecebff", fontSize: 14, lineHeight: 1.45, color: "#2c2370", ...rise(inn(t, 4500, 400), 8) }}>
          Pareja de hecho: más de 3 años de relación sin hijos, o menos si tenéis un hijo en común o os casáis.
        </div>
      </div>
      <div style={{ ...panel, left: 650, top: 50, width: 580, padding: 24, ...rise(inn(t, 10000, 600), 20) }}>
        <b style={{ fontSize: 18 }}>El orden importa</b>
        <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, borderRadius: 12, border: `2px solid ${OK}` }}>
            <Avatar p={MATEO} size={40} />
            <span style={{ flex: 1 }}>
              <b>1. Mateo · nómada</b>
              <br />
              <small style={{ color: MUTED }}>Concedido</small>
            </span>
            <Tag tone="ok">✓</Tag>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, borderRadius: 12, border: `2px solid ${ok ? OK : BAD}`, background: ok ? "#effaf7" : "#fff7f6" }}>
            <Avatar p={LUCIA} size={40} />
            <span style={{ flex: 1 }}>
              <b>2. Lucía · reagrupación</b>
              <br />
              <small style={{ color: MUTED }}>{ok ? "Presentada después de la concesión" : "Presentada antes: se rechaza"}</small>
            </span>
            <Tag tone={ok ? "ok" : "bad"}>{ok ? "✓" : "✕"}</Tag>
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 650, top: 360, width: 580, padding: 22, background: "#fff8e6", ...pop(inn(t, 15000, 500)) }}>
        <b style={{ color: "#8a5a00" }}>Pregunta que vale dinero</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45, color: "#5c4a1e" }}>La exención es del nómada. Si Lucía trabaja en remoto para fuera y cumple los requisitos por sí misma, que pregunte al MUP y a su asesoría si le conviene su propio estatus.</p>
      </div>
    </div>
  );
}

// ── 20 · Costes ───────────────────────────────────────────
function Costes({ t }: SceneProps) {
  const max = 15600;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={900} h={640} url="croacia-nomada-costes-y-plazos.xlsx · Costes" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Costes" cell="C13" formula="=SUMA(C5:C12)">
          <div style={{ padding: "10px 16px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "300px 110px 110px 1fr", fontSize: 12, color: MUTED, fontWeight: 700, height: 30, alignItems: "center" }}>
              <span>Concepto</span>
              <span style={{ textAlign: "right" }}>Meses 1-12</span>
              <span style={{ textAlign: "right" }}>Meses 13-18</span>
              <span />
            </div>
            {COSTES.map((c, i) => {
              const on = (c.of && t >= 4500 && t < 10000) || (i === COSTES.length - 1 && t >= 15000 && t < 19500);
              return (
                <div key={c.k} style={{ display: "grid", gridTemplateColumns: "300px 110px 110px 1fr", alignItems: "center", height: 46, borderBottom: `1px solid ${LINE}`, background: on ? "#fffaf0" : undefined, ...rise(inn(t, 500 + i * 250, 300), 6) }}>
                  <span style={{ fontWeight: 600, fontSize: 13 }}>{c.k}</span>
                  <span style={{ textAlign: "right", padding: "6px 8px", background: c.of ? CALC_BG : INPUT_BG, fontWeight: 700 }}>{eur(c.a1)} €</span>
                  <span style={{ textAlign: "right", padding: "6px 8px", background: c.of ? CALC_BG : INPUT_BG, fontWeight: 700 }}>{eur(c.b)} €</span>
                  <span style={{ paddingLeft: 14 }}>
                    <i style={{ display: "block", height: 10, borderRadius: 5, width: `${(Math.max(c.a1, c.b) / max) * 100 * inn(t, 800 + i * 250, 800)}%`, background: c.of ? "#9a96ad" : "#f0b429" }} />
                  </span>
                </div>
              );
            })}
            <div style={{ display: "grid", gridTemplateColumns: "300px 110px 110px 1fr", alignItems: "center", height: 52, fontSize: 15 }}>
              <b>Total</b>
              <b style={{ textAlign: "right", ...ring(t >= 10000 && t < 15000) }}>{es(count(t, 10000, 11800, 0, Math.round(TOTAL_A1)))} €</b>
              <b style={{ textAlign: "right", ...ring(t >= 12000 && t < 15000) }}>{es(count(t, 12000, 13500, 0, TOTAL_B))} €</b>
              <small style={{ paddingLeft: 14, color: MUTED }}>18 meses: {es(Math.round(TOTAL_A1 + TOTAL_B))} €</small>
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
      <div style={{ ...panel, left: 970, top: 270, width: 270, padding: 20, ...pop(inn(t, 15000, 500)) }}>
        <b style={{ fontSize: 40, color: OK }}>0 €</b>
        <div style={{ fontSize: 14, color: "#3d3950" }}>de impuesto croata sobre el sueldo de Quillstack mientras tenga el estatus.</div>
      </div>
      <Turn t={t} at={19500} min={4} />
    </div>
  );
}

// ── 21 · Duración ─────────────────────────────────────────
function Duracion({ t }: SceneProps) {
  const total = 30;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 1160, padding: 26, ...rise(inn(t, 0, 600), 20) }}>
        <b style={{ fontSize: 18 }}>Abr 2027 → Sep 2029</b>
        <div style={{ display: "flex", gap: 3, marginTop: 18 }}>
          {Array.from({ length: total }, (_, i) => {
            const p = inn(t, 1000 + i * 120, 200);
            const bg = i < 18 ? C : i < 24 ? "#f0b429" : "#5b4bf5";
            return <i key={i} style={{ flex: 1, height: 54, borderRadius: 4, background: p > 0.5 ? bg : "#eef0f4", boxShadow: i === 15 && t >= 4500 && t < 11000 ? "inset 0 0 0 3px #e4462f" : undefined }} />;
          })}
        </div>
        <div style={{ display: "flex", fontSize: 13, color: MUTED, marginTop: 8 }}>
          <span style={{ flex: 18 }}>Estatus de nómada · hasta 18 meses</span>
          <span style={{ flex: 6 }}>Espera 6 meses</span>
          <span style={{ flex: 6 }}>Nueva solicitud</span>
        </div>
      </div>
      <div style={{ ...panel, left: 60, top: 290, width: 370, padding: 22, ...rise(inn(t, 4500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Prórroga (si te dan menos)</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Como tarde <b>60 días</b> antes de caducar. Se concede por un máximo de <b>6 meses</b>.</p>
      </div>
      <div style={{ ...panel, left: 455, top: 290, width: 370, padding: 22, ...rise(inn(t, 11000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Volver a solicitar</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Como nómada, <b>6 meses</b> después de que caduque la estancia anterior.</p>
      </div>
      <div style={{ ...panel, left: 850, top: 290, width: 370, padding: 22, background: "#fdecea", ...rise(inn(t, 16000, 500), 16) }}>
        <b style={{ fontSize: 16, color: "#7a1a14" }}>En la espera eres turista</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#5c1c16" }}>Sin visado: 90 días de cada 180 en Schengen. Y sin estatus, sin exención.</p>
      </div>
      <Rule t={t} at={20500} until={24000} label="Plan" style={{ left: 60, top: 520, width: 1160 }}>
        Decide hoy dónde estarás del 1 de octubre de 2028 al 29 de marzo de 2029.
      </Rule>
    </div>
  );
}

// ── 22 · Comparativa ──────────────────────────────────────
function Comparativa({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={560} url="croacia-nomada-costes-y-plazos.xlsx · Comparativa" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Comparativa" cell="K5" formula="=SUMAPRODUCTO(F5:J5;$F$3:$J$3)/5">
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
      <Rule t={t} at={14000} until={22000} label="Ojo" style={{ left: 40, top: 610, width: 1200 }}>
        Las notas son juicios del caso para 18 meses, no datos de mercado. Sube el peso de Duración si quieres quedarte años.
      </Rule>
    </div>
  );
}

// ── 23 · Prompts ──────────────────────────────────────────
function Asesor({ t }: SceneProps) {
  const out = [
    "Seguro: termina el 31/03/2028; pides hasta el 30/09/2028. No cubre todo el periodo.",
    "Medios: el PDF pesa 3,4 MB. Comprímelo a 2 MB o menos.",
    "Traducción de antecedentes: falta la apostilla en la copia traducida.",
    "Declaración del empleador: no indica la moneda del sueldo.",
    "Ninguna mención a empleadores en Croacia. ✓",
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={800} h={640} url="Tu asistente de IA · nuevo chat" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#111", padding: "18px 28px", fontSize: 13.5, display: "grid", alignContent: "start", gap: 12 }}>
          <div style={{ justifySelf: "end", maxWidth: "82%", padding: "10px 14px", borderRadius: 16, background: "#f1f1f1", fontSize: 12.5, lineHeight: 1.45, whiteSpace: "pre-wrap", maxHeight: 200, overflow: "hidden" }}>{typed(PROMPT_REVISION, t, 600, 300)}</div>
          <div style={{ display: "grid", gap: 8 }}>
            <b style={{ opacity: inn(t, 5000, 300) }}>Revisión contra los requisitos del MUP:</b>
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
          {["Alcance del punto 26", "Rentas fuera de la exención", "Qué presentar en Croacia", "Residencia en tu país", "Convenio", "Rentas de la pareja"].map((x, i) => (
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

// ── 24 · Errores ──────────────────────────────────────────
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
        { at: 3500, title: "Antecedentes a medias", fix: "Apostilla + traducción", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Certificado sin apostillar, en español.</span>, good: <span style={{ fontSize: 13.5 }}>Apostillado y con traducción autorizada.</span> },
        { at: 9000, title: "Seguro corto", fix: "Todo el periodo", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>12 meses de póliza para 18 de estancia.</span>, good: <span style={{ fontSize: 13.5 }}>Cubre Croacia los 18 meses.</span> },
        { at: 14500, title: "Pareja a la vez", fix: "Primero el nómada", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Las dos solicitudes el mismo día.</span>, good: <span style={{ fontSize: 13.5 }}>Reagrupación tras la concesión.</span> },
        { at: 20000, title: "Sin registrar domicilio", fix: "Comisaría en 3 días", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Mudanza sin avisar.</span>, good: <span style={{ fontSize: 13.5 }}>Registro al entrar y en cada mudanza.</span> },
      ]}
    />
  );
}

// ── 25 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 0, x: 60, y: 110, title: "Requisitos y umbral", body: <span><b style={{ fontSize: 26 }}>8 / 8</b> en verde<br />Umbral con Lucía: {eur(UMBRAL_CASO)} €/mes</span>, k: "croacia" as GlyphKind },
    { at: 4500, x: 660, y: 110, title: "Carpeta", body: <span>Antecedentes apostillados y traducidos, seguro de 18 meses, medios ≤ 2 MB<br /><Tag tone="ok">Revisada con el prompt</Tag></span>, k: "folder" as GlyphKind },
    { at: 9000, x: 60, y: 350, title: "Calendario", body: <span>Entrada 01/04/2027 · domicilio 03/04 · OIB · Lucía<br />Fin 30/09/2028 · nueva solicitud 30/03/2029</span>, k: "calendar" as GlyphKind },
    { at: 13500, x: 660, y: 350, title: "Costes e impuestos", body: <span>Meses 1-12: <b>{es(Math.round(TOTAL_A1))} €</b> · 13-18: <b>{es(TOTAL_B)} €</b><br />Sueldo exento · otras rentas a la asesoría</span>, k: "sheets" as GlyphKind },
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

// ── 26 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Solicitud lista, umbral con familia, 18 meses fechados y costes"],
        ["El kit", "Hoja, guía senior, modelos, calendario, comparativa y prompts"],
        ["Checklist", "Vía, umbral, carpeta, seguro, domicilio, OIB, impuestos y salida"],
      ]}
      next="Grecia: visado de nómada digital"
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
  tasas: Tasas,
  cronograma: Cronograma,
  seguro: Seguro,
  domicilio: Domicilio,
  oib: Oib,
  impuestos: Impuestos,
  "residencia-fiscal": ResidenciaFiscal,
  familia: Familia,
  costes: Costes,
  duracion: Duracion,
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

type GlyphKind = "croacia" | "police" | "portal" | "shield" | "genki" | "safetywing" | "house" | "law" | "tax" | "sheets" | "calendar" | "mail" | "folder" | "home";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "croacia":
      return tile(
        "#ffffff",
        <>
          <rect x="4" y="8" width="32" height="8" fill={HR_RED} />
          <rect x="4" y="16" width="32" height="8" fill="#fff" stroke="#eee" strokeWidth="0.5" />
          <rect x="4" y="24" width="32" height="8" fill={HR} />
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={i} x={14 + (i % 3) * 4} y={14 + Math.floor(i / 3) * 4} width="4" height="4" fill={(i + Math.floor(i / 3)) % 2 ? "#fff" : HR_RED} stroke={HR_RED} strokeWidth="0.4" />
          ))}
        </>,
      );
    case "police":
      return tile(
        "#eef0ff",
        <>
          <path d="M20 7l11 4v8c0 7-5 12-11 14-6-2-11-7-11-14v-8z" fill="none" stroke={HR} strokeWidth="2.4" />
          <path d="M20 14l2 4 4 .5-3 3 .8 4-3.8-2-3.8 2 .8-4-3-3 4-.5z" fill={HR} />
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
        <circle cx="150" cy="150" r="120" stroke="url(#hr-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={Cn} strokeDashoffset={Cn * (1 - ringP)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="hr-ring" x1="0" x2="1">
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
