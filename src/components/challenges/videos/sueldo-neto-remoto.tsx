"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, Spot, ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { AUT, CIFRA, EMP, EOR, FX, IRPF_TRAMOS, RANGO, RANGO_US, VENTANA } from "@/lib/challenges/videos/sueldo-neto-remoto";

// ══════════════════════════════════════════════════════════
//  Challenge 22 · Tu sueldo objetivo y lo que te queda neto (Remote
//  Professional) · 22 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/sueldo-neto-remoto.ts y los números salen de la
//  misma hoja que genera scripts/challenges/sueldo-neto-remoto/build.py.
//
//  Caso inventado: Noa Ribas y la empresa «Brightloop». Datos públicos de
//  2026 con fuente en los descargables. Informativo: no es asesoramiento.
// ══════════════════════════════════════════════════════════

const XL = "#107c41";
const DEEL = "#15357a";
const DEEL_ACC = "#5c6cff";
const WISE = "#9fe870";
const WISE_INK = "#163300";
const INPUT_BG = "#fff4dc";
const GREEN = "#0b7a6b";
const ORANGE = "#e08a00";
const GREY = "#b9b4cf";

const NOA = { ini: "NR", col: "#6d4c41" };

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});
const eur = (n: number, d = 0) => `${es2(n, d)} €`;

/** Una línea de cálculo: concepto, importe y una nota pequeña. */
function Line({ t, at, k, v, note, strong, minus, hl }: { t: number; at: number; k: ReactNode; v: ReactNode; note?: ReactNode; strong?: boolean; minus?: boolean; hl?: boolean }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 10, padding: "9px 12px", borderRadius: 10, background: hl ? "#fff4dc" : strong ? "#e7f6f3" : "#f7f6fb", fontSize: 15, ...rise(inn(t, at, 400), 8) }}>
      <span>
        {minus && <b style={{ color: BAD, marginRight: 6 }}>−</b>}
        {strong ? <b>{k}</b> : k}
        {note && <small style={{ display: "block", color: MUTED, fontSize: 12 }}>{note}</small>}
      </span>
      <b style={{ color: strong ? GREEN : INK, fontSize: strong ? 20 : 15, alignSelf: "center" }}>{v}</b>
    </div>
  );
}

// ── Hoja de cálculo ──────────────────────────────────────
const TABS = ["Supuestos", "Rango", "Empleado", "Coste EOR", "Autónomo", "Comparativa", "Divisa", "Otro país"];
function SheetShell({ active, cell, formula, children }: { active: string; cell: string; formula: ReactNode; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={22} />
        <b>sueldo-neto-remoto.xlsx</b>
      </div>
      <div style={{ display: "flex", alignItems: "center", borderBottom: `1px solid ${LINE}`, height: 32, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12 }}>
        <span style={{ width: 70, textAlign: "center", borderRight: `1px solid ${LINE}`, lineHeight: "32px", fontWeight: 700 }}>{cell}</span>
        <span style={{ width: 36, textAlign: "center", color: MUTED, fontStyle: "italic" }}>fx</span>
        <span style={{ flex: 1, minWidth: 0, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", paddingRight: 10 }}>{formula}</span>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
      <div style={{ display: "flex", gap: 2, padding: "0 10px", height: 30, alignItems: "stretch", background: "#f6f6f8", borderTop: `1px solid ${LINE}` }}>
        {TABS.map((x) => (
          <span key={x} style={{ padding: "0 12px", display: "flex", alignItems: "center", fontWeight: x === active ? 800 : 500, color: x === active ? XL : MUTED, background: x === active ? "#fff" : undefined, borderBottom: x === active ? `3px solid ${XL}` : undefined }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Tu sueldo objetivo y lo que te queda neto" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, w: number, h: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: w, height: h, padding: 20, ...rise(inn(t, at, 600), 24), ...ring(on) });
  const sx = (v: number) => ((v - 30000) / 60000) * 500;
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(50, 40, 560, 290, 0, t < 6000)}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>TU RANGO · PRODUCT DESIGNER · ESPAÑA</small>
        <div style={{ position: "relative", height: 120, marginTop: 30 }}>
          <i style={{ position: "absolute", left: sx(RANGO.p25), width: sx(RANGO.p75) - sx(RANGO.p25), top: 40, height: 22, borderRadius: 11, background: "#c9dcf0" }} />
          {[
            ["Mínimo", CIFRA.minimo, MUTED],
            ["Objetivo", CIFRA.objetivo, GREEN],
            ["Ancla", CIFRA.ancla, ORANGE],
          ].map(([k, v, c], i) => (
            <div key={k as string} style={{ position: "absolute", left: sx(v as number) - 40, top: i % 2 ? 72 : -10, width: 80, textAlign: "center", ...pop(inn(t, 800 + i * 400, 500)) }}>
              <b style={{ color: c as string, fontSize: 15 }}>{eur(v as number)}</b>
              <small style={{ display: "block", color: MUTED }}>{k}</small>
            </div>
          ))}
        </div>
        <small style={{ color: MUTED }}>Levels.fyi · p25 35.680 € · p50 49.517 € · p75 67.651 €</small>
      </div>
      <div style={box(660, 40, 570, 290, 5800, t >= 6000 && t < 11500)}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>LA MISMA OFERTA, EN NETO</small>
        {[
          ["Empleada vía EOR · 52.000 €", EMP.neto, "#5b9bd5"],
          ["Contractor · 72.000 $", AUT.neto, OK],
        ].map(([k, v, c], i) => (
          <div key={k as string} style={{ marginTop: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
              <span>{k}</span>
              <b>{eur(count(t, 6400 + i * 500, 8400 + i * 500, 0, v as number))}</b>
            </div>
            <div style={{ height: 26, borderRadius: 8, background: "#f1f0f6", marginTop: 6 }}>
              <i style={{ display: "block", height: "100%", borderRadius: 8, background: c as string, width: `${((v as number) / 45000) * 100 * inn(t, 6400 + i * 500, 1600)}%` }} />
            </div>
          </div>
        ))}
        <small style={{ display: "block", marginTop: 18, color: MUTED }}>Netos anuales · tablas 2026 · caso inventado</small>
      </div>
      <div style={box(50, 360, 1180, 300, 11300, t >= 11500)}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".08em" }}>TU VENTANA COMO CONTRACTOR Y TU FRASE</small>
        <div style={{ position: "relative", height: 90, margin: "30px 40px 0" }}>
          <i style={{ position: "absolute", left: 0, right: 0, top: 30, height: 4, background: "#e6e4ee" }} />
          <i style={{ position: "absolute", left: "20%", width: `${60 * inn(t, 11800, 900)}%`, top: 24, height: 16, borderRadius: 8, background: "#c8ebdd" }} />
          {[
            ["Suelo", "≈ 57.300 €", 20],
            ["Pides", "69.000 €", 50],
            ["Techo", "80.945 €", 80],
          ].map(([k, v, x], i) => (
            <div key={k as string} style={{ position: "absolute", left: `${x}%`, top: 0, transform: "translateX(-50%)", textAlign: "center", ...pop(inn(t, 12200 + i * 300, 400)) }}>
              <span style={{ display: "block", width: 18, height: 18, margin: "22px auto 4px", borderRadius: "50%", background: k === "Pides" ? ORANGE : OK, border: "3px solid #fff" }} />
              <b>{v}</b>
              <small style={{ display: "block", color: MUTED }}>{k}</small>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24, padding: "14px 18px", borderRadius: 12, background: "#111", color: "#fff", fontSize: 16, lineHeight: 1.5, ...rise(inn(t, 17000, 500), 10) }}>
          «As a contractor, my annual rate for this scope is <b style={{ color: "#ffb547" }}>79,000 dollars</b>. Through an EOR, my range is <b style={{ color: "#ffb547" }}>59,000 to 68,000 euros</b> gross per year.»
        </div>
      </div>
    </div>
  );
}

// ── 03 · Herramientas ─────────────────────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const PICKS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Tu rango de mercado",
    at: 4000,
    pickAt: 7000,
    opts: [
      { k: "levels", name: "Levels.fyi", plan: "Gratis" },
      { k: "glassdoor", name: "Glassdoor", plan: "Gratis (aporta un dato)" },
      { k: "indeed", name: "Indeed Salarios", plan: "Gratis" },
    ],
    reason: "Percentiles por rol y país, con el número de salarios detrás.",
  },
  {
    job: "Coste vía EOR",
    at: 10000,
    pickAt: 13000,
    opts: [
      { k: "deel", name: "Calculadora de Deel", plan: "Gratis · EOR desde 599 $/mes" },
      { k: "remote", name: "Calculadora de Remote", plan: "Gratis · EOR desde 599 $/mes anual" },
      { k: "oyster", name: "Calculadora de Oyster", plan: "Gratis · EOR bajo demanda" },
    ],
    reason: "Separa cuota del EOR e indemnización: tu techo exacto.",
  },
  {
    job: "Tipo de cambio",
    at: 16500,
    pickAt: 19000,
    opts: [
      { k: "wise", name: "Wise", plan: "Conversor gratis" },
      { k: "ecb", name: "BCE · referencia", plan: "Gratis · oficial" },
      { k: "xe", name: "XE", plan: "Gratis · histórico" },
    ],
    reason: "Tipo medio del mercado y la comisión antes de convertir.",
  },
];

function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 trabajos · 3 candidatas · <em>elegimos la mejor</em>
      </h2>
      {PICKS.map((j, ji) => (
        <div key={j.job} style={{ ...panel, left: 60 + ji * 395, top: 150, width: 370, height: 400, padding: 18, ...rise(inn(t, j.at - 300, 500), 20), opacity: t < j.at - 300 ? 0.12 : 1 }}>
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

// ── 04 · Cuentas ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number }[] = [
    { k: "levels", name: "Levels.fyi · tu rol y tu país", url: "levels.fyi/t/product-designer/locations/spain", plan: "Gratis", at: 3500 },
    { k: "deel", name: "Calculadora de coste de Deel", url: "deel.com/es/employee-cost-calculator/", plan: "Gratis", at: 7000 },
    { k: "ss", name: "Simulador de cuotas RETA", url: "portal.seg-social.gob.es › simuladorRETAPublico", plan: "Gratis · oficial", at: 10500 },
    { k: "wise", name: "Conversor de Wise USD → EUR", url: "wise.com/es/currency-converter/usd-to-eur-rate", plan: "Gratis", at: 14500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 70, width: 820, height: 470, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>PREPARACIÓN · ENLACES</small>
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
                  <code style={{ fontSize: 13, color: "#0a66c2" }}>{r.url}</code>
                </span>
                <Tag tone="ok">{r.plan}</Tag>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 910, top: 120, width: 310, padding: 20, ...pop(inn(t, 8000, 500)), background: "#fff8e8" }}>
        <b style={{ fontSize: 16 }}>Informativo</b>
        <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.5, color: "#3d3950" }}>Los números de hoy son una buena estimación, no asesoramiento. Cambian cada año y dependen de tu comunidad y tu situación. Antes de firmar, consulta a un profesional.</p>
      </div>
      <Cursor
        t={t}
        path={[
          [2600, [700, 640]],
          [3300, [600, 235]],
          [6800, [600, 320]],
          [10300, [600, 405]],
          [14300, [600, 490]],
          [16500, [700, 600]],
        ]}
        clicks={[3500, 7000, 10500, 14500]}
      />
    </div>
  );
}

// ── 05 · Descargables ─────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "sueldo-neto-remoto.xlsx", use: "Rango, nómina, EOR, autónomo, comparativa, divisa y otro país.", at: 3500 },
  { ext: "MD", color: "#3d3950", file: "tablas-fiscales-2026-fuentes.md", use: "Cada cifra de 2026 con su fuente y fecha.", at: 9000 },
  { ext: "DOCX", color: "#2b579a", file: "guion-cifra-salarial.docx", use: "Cómo decir tu número, en inglés y en español.", at: 11500 },
  { ext: "MD", color: "#00897b", file: "checklist-contractor-espana.md", use: "Alta, facturas sin IVA, 130, 303 y 349.", at: 14500 },
  { ext: "CSV", color: "#7c4dff", file: "registro-datos-salariales.csv", use: "Cada dato de sueldo con fuente y fecha.", at: 15800 },
  { ext: "PNG", color: ORANGE, file: "comparativa-neto.png", use: "A dónde va cada euro, en los dos caminos.", at: 17000 },
];

function FileIcon({ ext, color, size = 52 }: { ext: string; color: string; size?: number }) {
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
              <span style={{ display: "inline-block", marginTop: 10, color: "#5b4bf5", fontWeight: 700, fontSize: 13 }}>↓ Descargar</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── 06 · El caso ──────────────────────────────────────────
function Caso({ t }: SceneProps) {
  const offer = (x: number, at: number, k: string, big: string, sub: string, lines: string[], c: string, on: boolean) => (
    <div style={{ ...panel, left: x, top: 250, width: 430, padding: 24, ...rise(inn(t, at, 600), 24), ...ring(on) }}>
      <small style={{ color: c, fontWeight: 800, letterSpacing: ".1em" }}>{k}</small>
      <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: "-0.02em", margin: "6px 0 2px" }}>{big}</div>
      <small style={{ color: MUTED, fontSize: 14 }}>{sub}</small>
      <div style={{ display: "grid", gap: 6, marginTop: 14, fontSize: 14 }}>
        {lines.map((l, i) => (
          <span key={l} style={rise(inn(t, at + 600 + i * 250, 300), 6)}>
            · {l}
          </span>
        ))}
      </div>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 1160, padding: "18px 22px", display: "flex", alignItems: "center", gap: 16, ...rise(inn(t, 0, 600), 20) }}>
        <Avatar p={NOA} size={60} />
        <span style={{ flex: 1 }}>
          <small style={{ color: "#0a66c2", fontWeight: 800, letterSpacing: ".1em" }}>CASO DE EJEMPLO (INVENTADO)</small>
          <b style={{ display: "block", fontSize: 24 }}>Noa Ribas · Senior Product Designer · Valencia</b>
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 10, ...rise(inn(t, 5000, 500), 10) }}>
          <span style={{ width: 46, height: 46, borderRadius: 12, background: "#5b4bf5", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 20 }}>B</span>
          <span>
            <b>Brightloop</b>
            <br />
            <small style={{ color: MUTED }}>SaaS B2B · EE. UU. · empresa inventada</small>
          </span>
        </span>
      </div>
      {offer(60, 9500, "CAMINO 1 · EMPLEADA VÍA EOR", "52.000 €", "brutos al año", ["Contrato español a través de Deel", "Nómina, vacaciones y paro", "Moneda: euros"], "#5b9bd5", t >= 9500 && t < 14000)}
      {offer(520, 14000, "CAMINO 2 · CONTRACTOR", "72.000 $", "al año, facturados", ["Contrato B2B: factura mensual", "Sin nómina ni vacaciones pagadas", "Moneda: dólares"], OK, t >= 14000 && t < 18000)}
      <div style={{ ...panel, left: 980, top: 250, width: 240, height: 300, padding: 22, display: "grid", placeItems: "center", textAlign: "center", background: "#111", color: "#fff", ...pop(inn(t, 18000, 600)) }}>
        <div>
          <div style={{ fontSize: 70, fontWeight: 800, color: "#ffb547" }}>?</div>
          <b style={{ fontSize: 18 }}>¿Cuál le deja más? ¿Cuánto pedir?</b>
        </div>
      </div>
    </div>
  );
}

// ── 07 · Rango y tres cifras ──────────────────────────────
function Rango({ t }: SceneProps) {
  const x0 = 100;
  const wpx = 1080;
  const sx = (v: number) => x0 + ((v - 20000) / 80000) * wpx;
  const pts: [string, number, number][] = [
    ["p25", RANGO.p25, 5000],
    ["p50", RANGO.p50, 6500],
    ["p75", RANGO.p75, 8500],
    ["p90", RANGO.p90, 10000],
  ];
  const cifras: [string, number, number, string, string][] = [
    ["Ancla", CIFRA.ancla, 12000, ORANGE, "p75 redondeado al alza · lo primero que dices"],
    ["Objetivo", CIFRA.objetivo, 16500, GREEN, "entre p50 y p75 · donde quieres cerrar"],
    ["Mínimo", CIFRA.minimo, 18500, MUTED, "p50 redondeado · no se dice"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 30, width: 1180, height: 600, ...rise(inn(t, 0, 600), 20) }}>
        <div style={{ padding: "18px 26px", display: "flex", alignItems: "center", gap: 12 }}>
          <Glyph k="levels" size={32} />
          <span>
            <b style={{ fontSize: 22 }}>Product Designer · España</b>
            <br />
            <small style={{ color: MUTED }}>Levels.fyi · compensación total · 47 salarios · 4 dic. 2026 · cambia</small>
          </span>
        </div>
        {[20000, 40000, 60000, 80000, 100000].map((k) => (
          <small key={k} style={{ position: "absolute", left: sx(k) - 50 - 16, top: 268, color: MUTED }}>
            {k / 1000}k €
          </small>
        ))}
        <i style={{ position: "absolute", left: sx(20000) - 50, width: wpx, top: 200, height: 4, background: "#ece9f4" }} />
        <i style={{ position: "absolute", left: sx(RANGO.p25) - 50, width: (sx(RANGO.p75) - sx(RANGO.p25)) * inn(t, 5000, 3500), top: 188, height: 28, borderRadius: 14, background: "#c9dcf0" }} />
        {pts.map(([k, v, at]) => (
          <div key={k} style={{ position: "absolute", left: sx(v) - 50 - 50, top: 120, width: 100, textAlign: "center", ...pop(inn(t, at, 500)) }}>
            <b style={{ fontSize: 16 }}>{eur(v)}</b>
            <small style={{ display: "block", color: MUTED }}>{k}</small>
            <span style={{ display: "block", width: 3, height: 36, margin: "4px auto 0", background: "#1f4e79" }} />
          </div>
        ))}
        <div style={{ position: "absolute", left: 26, right: 26, top: 320, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {cifras.map(([k, v, at, c, sub]) => (
            <div key={k} style={{ padding: 20, borderRadius: 16, border: `2px solid ${c}`, background: "#fff", ...pop(inn(t, at, 600)) }}>
              <small style={{ color: c, fontWeight: 800, letterSpacing: ".08em" }}>{k.toUpperCase()}</small>
              <div style={{ fontSize: 40, fontWeight: 800 }}>{eur(v)}</div>
              <small style={{ color: MUTED, fontSize: 13.5 }}>{sub}</small>
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", left: 26, bottom: 22, fontSize: 14, color: MUTED, ...rise(inn(t, 19500, 400), 6) }}>
          Rango que dices: <b style={{ color: INK }}>59.000 – 68.000 € brutos anuales</b> · EE. UU.: mediana {es2(RANGO_US.p50)} $ (otra banda)
        </div>
      </div>
      <Turn t={t} at={21500} min={5} />
    </div>
  );
}

// ── 08 · Brutos anuales ───────────────────────────────────
function Brutos({ t }: SceneProps) {
  const p14 = inn(t, 4500, 1200);
  const p12 = inn(t, 7500, 1200);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 1160, padding: "22px 28px", textAlign: "center", ...rise(inn(t, 0, 600), 20) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>LA REGLA DE ORO</small>
        <div style={{ fontSize: 54, fontWeight: 800, letterSpacing: "-0.02em" }}>
          52.000 € <span style={{ color: MUTED, fontSize: 30 }}>brutos al año</span>
        </div>
      </div>
      {[
        { y: 220, n: 14, v: "3.714 €", p: p14, label: "14 pagas (dos extra en junio y diciembre)" },
        { y: 370, n: 12, v: "4.333 €", p: p12, label: "12 pagas" },
      ].map((r) => (
        <div key={r.n} style={{ ...panel, left: 60, top: r.y, width: 1160, height: 130, padding: "16px 22px", ...rise(r.p, 16), opacity: r.p }}>
          <b style={{ fontSize: 16 }}>{r.label}</b>
          <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
            {Array.from({ length: r.n }).map((_, i) => (
              <span key={i} style={{ flex: 1, height: 52, borderRadius: 8, background: r.n === 14 && (i === 5 || i === 13) ? "#ffd89a" : "#c9dcf0", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800, ...pop(inn(t, (r.n === 14 ? 4700 : 7700) + i * 70, 300)) }}>
                {r.v}
              </span>
            ))}
          </div>
        </div>
      ))}
      <div style={{ ...panel, left: 60, top: 530, width: 560, padding: 18, background: "#fdecea", ...rise(inn(t, 11000, 500), 12) }}>
        <b style={{ color: "#b3261e" }}>✕ «Quiero 3.000 al mes»</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45 }}>Tú piensas en neto. La empresa oye 3.000 brutos en 12 pagas: 36.000 € al año.</p>
      </div>
      <div style={{ ...panel, left: 660, top: 530, width: 560, padding: 18, background: "#e7f6f3", ...rise(inn(t, 16500, 500), 12) }}>
        <b style={{ color: GREEN }}>✓ «59.000 – 68.000 € brutos al año»</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45 }}>Anual, bruto y con moneda. Como se habla en EE. UU. y en cualquier oferta internacional.</p>
      </div>
    </div>
  );
}

// ── 09 · La nómina ────────────────────────────────────────
function Nomina({ t }: SceneProps) {
  const ss: [string, string, number, number][] = [
    ["Contingencias comunes", "4,70 %", 2444, 5500],
    ["Desempleo (indefinido)", "1,55 %", 806, 7000],
    ["Formación profesional", "0,10 %", 52, 8500],
    ["MEI 2026", "0,15 %", 78, 10000],
  ];
  const cap = inn(t, 17000, 1200);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 660, height: 590, padding: "22px 26px", ...rise(inn(t, 0, 600), 20) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>EMPLEADA VÍA EOR · NÓMINA ESPAÑOLA</small>
        <h3 style={{ margin: "4px 0 14px", fontSize: 24 }}>Seguridad Social de la trabajadora · 2026</h3>
        <div style={{ display: "grid", gap: 8 }}>
          <Line t={t} at={1000} k="Bruto anual" v={eur(52000)} />
          {ss.map(([k, p, v, at]) => (
            <Line key={k} t={t} at={at} k={`${k} · ${p}`} v={eur(v)} minus hl={t >= at && t < at + 1500} />
          ))}
          <Line t={t} at={12000} k="Total Seguridad Social · 6,50 %" v={eur(EMP.ss)} minus strong />
          <Line t={t} at={22000} k="Otros gastos del trabajo" v={eur(2000)} minus note="Art. 19.2.f LIRPF" />
          <Line t={t} at={23500} k="Base para el IRPF" v={eur(EMP.base)} hl />
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Orden PJC/297/2026 · tipos del trabajador, contrato indefinido</small>
      </div>
      <div style={{ ...panel, left: 750, top: 40, width: 470, height: 590, padding: 24, ...rise(inn(t, 16500, 600), 20) }}>
        <small style={{ color: ORANGE, fontWeight: 800, letterSpacing: ".1em" }}>LA JOYA · BASE MÁXIMA</small>
        <div style={{ fontSize: 44, fontWeight: 800, margin: "6px 0" }}>5.101,20 €/mes</div>
        <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.5, color: "#3d3950" }}>61.214,40 € al año. Por encima, tu 6,50 % deja de crecer (solo entra la pequeña cuota de solidaridad).</p>
        <div style={{ position: "relative", height: 220, marginTop: 24, borderLeft: "2px solid #ddd", borderBottom: "2px solid #ddd" }}>
          <svg width="420" height="220" viewBox="0 0 420 220" style={{ position: "absolute", left: 0, top: 0 }} aria-hidden>
            <path d={`M0 210 L${200 * cap} ${210 - 150 * cap}`} stroke={GREEN} strokeWidth="4" fill="none" />
            {cap >= 1 && <path d="M200 60 L420 60" stroke={GREEN} strokeWidth="4" strokeDasharray="8 6" fill="none" />}
            <circle cx={200} cy={60} r={cap >= 1 ? 7 : 0} fill={ORANGE} />
          </svg>
          <small style={{ position: "absolute", left: 160, top: 30, color: ORANGE, fontWeight: 800, opacity: cap }}>tope</small>
          <small style={{ position: "absolute", left: 6, bottom: -24, color: MUTED }}>Sueldo bruto →</small>
          <small style={{ position: "absolute", left: -6, top: -22, color: MUTED }}>Tu cotización</small>
        </div>
      </div>
    </div>
  );
}

// ── 10 · IRPF por tramos ──────────────────────────────────
function Irpf({ t }: SceneProps) {
  const base = EMP.base;
  const rows = IRPF_TRAMOS.slice(0, 4).map((r, i) => {
    const top = Math.min(base, r.hasta);
    const amt = Math.max(0, top - r.desde);
    return { ...r, amt, tax: amt * (r.tipo / 100), at: 5500 + i * 1400 };
  });
  const maxW = 700;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 30, width: 760, height: 600, padding: "20px 26px", ...rise(inn(t, 0, 600), 20) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>IRPF · CADA TRAMO GRAVA SOLO LO SUYO</small>
        <h3 style={{ margin: "4px 0 6px", fontSize: 22 }}>Base: {eur(base)} · escala estatal + autonómica de referencia</h3>
        <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
          {rows.map((r) => {
            const p = inn(t, r.at, 900);
            return (
              <div key={r.desde}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5 }}>
                  <span>
                    {eur(r.desde)} – {eur(r.hasta)} · <b>{r.tipo} %</b>
                  </span>
                  <b style={{ opacity: p }}>{eur(r.tax, 2)}</b>
                </div>
                <div style={{ height: 30, borderRadius: 8, background: "#f1f0f6", marginTop: 4, position: "relative", overflow: "hidden" }}>
                  <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: (r.amt / 25000) * maxW * p, maxWidth: "100%", background: `rgba(224,138,0,${0.3 + r.tipo / 80})`, borderRadius: 8 }} />
                  <small style={{ position: "absolute", left: 10, top: 7, fontWeight: 700, opacity: p }}>{eur(r.amt)} × {r.tipo} %</small>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ display: "grid", gap: 8, marginTop: 18 }}>
          <Line t={t} at={11500} k="Cuota de la base" v={eur(12950.9, 2)} />
          <Line t={t} at={12500} k="Menos el mínimo personal (5.550 € al 19 %)" v={eur(1054.5, 2)} minus />
          <Line t={t} at={14000} k="IRPF" v={eur(EMP.irpf, 2)} hl />
        </div>
      </div>
      <div style={{ ...panel, left: 840, top: 30, width: 390, height: 300, padding: 22, ...rise(inn(t, 16500, 500), 16) }}>
        <small style={{ color: GREEN, fontWeight: 800, letterSpacing: ".1em" }}>NETO ANUAL</small>
        <div style={{ fontSize: 46, fontWeight: 800, color: GREEN }}>{eur(count(t, 16500, 18500, 0, Math.round(EMP.neto)))}</div>
        <small style={{ color: MUTED }}>52.000 − 3.380 − 11.896,40 · 3.060 €/mes en 12</small>
        <div style={{ marginTop: 16, padding: 12, borderRadius: 10, background: "#eef0ff", fontSize: 14, ...rise(inn(t, 18500, 400), 8) }}>
          <b>Calculadora de Deel:</b> 35.125,66 €
          <br />
          <small style={{ color: MUTED }}>Diferencia ≈ 1.600 €: supuestos distintos</small>
        </div>
      </div>
      <div style={{ ...panel, left: 840, top: 350, width: 390, height: 280, padding: 22, ...rise(inn(t, 21500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Por qué difieren</b>
        <div style={{ display: "grid", gap: 6, marginTop: 10, fontSize: 14 }}>
          <span>· Escala de tu comunidad autónoma</span>
          <span>· Deducciones autonómicas y familiares</span>
          <span>· Gastos y mínimos que aplica cada una</span>
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED }}>Cambia la escala autonómica en Supuestos (D22:D27).</small>
      </div>
      <Turn t={t} at={22500} min={5} />
    </div>
  );
}

// ── 11 · Calculadora de Deel ──────────────────────────────
function DeelCalc({ t }: SceneProps) {
  const lines: [string, number, number][] = [
    ["Salario bruto mensual", EOR.salario, 6000],
    ["Costes del empleador", EOR.empleador, 9000],
    ["Cuota de gestión de Deel", EOR.fee, 12000],
    ["Provisión de indemnización", EOR.indemnizacion, 14500],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={800} h={610} url="deel.com/es/employee-cost-calculator/" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f4f6fb", color: "#101828", padding: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <Glyph k="deel" size={30} />
            <b style={{ fontSize: 18 }}>Calculadora de costes de empleados</b>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            {[
              ["País", "España", 800],
              ["Moneda", "EUR", 1600],
              ["Salario bruto anual", "52.000", 2400],
            ].map(([k, v, at]) => (
              <div key={k as string} style={{ padding: "10px 12px", borderRadius: 10, background: "#fff", border: `1.5px solid ${t >= (at as number) && t < (at as number) + 1500 ? DEEL_ACC : "#e4e7ec"}` }}>
                <small style={{ color: "#667085" }}>{k}</small>
                <div style={{ fontWeight: 700 }}>{typed(v as string, t, at as number, 18)}</div>
              </div>
            ))}
          </div>
          <span style={{ display: "inline-block", marginTop: 12, padding: "9px 18px", borderRadius: 8, background: t >= 4200 && t < 4600 ? "#2a49b8" : DEEL, color: "#fff", fontWeight: 700 }}>Calcular</span>
          <div style={{ marginTop: 16, padding: 16, borderRadius: 12, background: "#fff", border: "1px solid #e4e7ec" }}>
            <b>Desglose mensual</b>
            <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
              {lines.map(([k, v, at]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 15, padding: "6px 0", borderBottom: "1px solid #f0f1f5", ...rise(inn(t, at, 400), 8), background: t >= at && t < at + 2000 ? "#eef0ff" : undefined }}>
                  <span>{k}</span>
                  <b>{eur(v, 2)}</b>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, paddingTop: 6, ...rise(inn(t, 17500, 400), 8) }}>
                <b>Coste total</b>
                <b style={{ color: DEEL_ACC }}>{eur(EOR.total, 2)}/mes</b>
              </div>
            </div>
          </div>
          <small style={{ display: "block", marginTop: 10, color: "#667085" }}>Estimación de Deel para España, 4 dic. 2026. Deel EOR desde 599 $/mes (precio publicado).</small>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 880, top: 60, width: 350, padding: 22, ...rise(inn(t, 17500, 500), 16) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>AL AÑO</small>
        <div style={{ fontSize: 40, fontWeight: 800 }}>{eur(count(t, 17800, 19800, 0, 80945))}</div>
        <small style={{ color: MUTED }}>6.745,40 € × 12 · coste empleador 33,7 % del salario</small>
      </div>
      <div style={{ ...panel, left: 880, top: 260, width: 350, padding: 22, background: "#111", color: "#fff", ...pop(inn(t, 22000, 600)) }}>
        <small style={{ color: "#ffb547", fontWeight: 800 }}>DE CADA 100 € QUE PAGA</small>
        <div style={{ fontSize: 56, fontWeight: 800 }}>45 €</div>
        <small style={{ opacity: 0.8 }}>le llegan netos a Noa (36.724 / 80.945)</small>
      </div>
      <Cursor t={t} path={[[3600, [500, 420]], [4300, [140, 222]], [5600, [400, 520]]]} clicks={[4300]} />
    </div>
  );
}

// ── 12 · Coste para la empresa, en una barra ──────────────
function CosteEmpresa({ t }: SceneProps) {
  const total = EOR.anual;
  const segs: { k: string; v: number; c: string; at: number }[] = [
    { k: "Cuota Deel", v: EOR.fee * 12, c: "#8e88a8", at: 4500 },
    { k: "Indemnización", v: EOR.indemnizacion * 12, c: "#a7a1c2", at: 5300 },
    { k: "Cotización empresa", v: EOR.empleador * 12, c: GREY, at: 6100 },
    { k: "Tu SS", v: EMP.ss, c: "#f2b45a", at: 9500 },
    { k: "Tu IRPF", v: EMP.irpf, c: ORANGE, at: 10300 },
    { k: "Tu neto", v: EMP.neto, c: OK, at: 11500 },
  ];
  const W_ = 1120;
  let x = 0;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Lo que paga la empresa: <em>{eur(Math.round(total))}</em> al año
      </h2>
      <div style={{ position: "absolute", left: 80, top: 220, width: W_, height: 120, display: "flex", borderRadius: 16, overflow: "hidden", background: "rgba(255,255,255,.08)" }}>
        {segs.map((s) => {
          const w = (s.v / total) * W_;
          const p = inn(t, s.at, 600);
          x += w;
          return (
            <div key={s.k} style={{ width: w * p, background: s.c, display: "flex", flexDirection: "column", justifyContent: "center", padding: w > 110 ? "0 12px" : 0, color: INK, overflow: "hidden", whiteSpace: "nowrap" }}>
              {w > 110 && (
                <>
                  <small style={{ fontWeight: 700 }}>{s.k}</small>
                  <b style={{ fontSize: 17 }}>{eur(Math.round(s.v))}</b>
                </>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 80, top: 360, display: "flex", gap: 24, color: "#fff", fontSize: 15 }}>
        <span style={{ opacity: inn(t, 4500, 400) }}>
          <i style={{ display: "inline-block", width: 14, height: 14, borderRadius: 3, background: GREY, marginRight: 6 }} />
          Empresa + EOR: 28.945 €
        </span>
        <span style={{ opacity: inn(t, 9500, 400) }}>
          <i style={{ display: "inline-block", width: 14, height: 14, borderRadius: 3, background: ORANGE, marginRight: 6 }} />
          Tu SS + IRPF: 15.276 €
        </span>
        <span style={{ opacity: inn(t, 11500, 400) }}>
          <i style={{ display: "inline-block", width: 14, height: 14, borderRadius: 3, background: OK, marginRight: 6 }} />
          Tu neto: 36.724 €
        </span>
      </div>
      <div style={{ ...panel, left: 300, top: 440, width: 680, padding: "18px 22px", textAlign: "center", ...pop(inn(t, 14500, 600)) }}>
        <small style={{ color: ORANGE, fontWeight: 800, letterSpacing: ".1em" }}>TU TECHO COMO CONTRACTOR</small>
        <div style={{ fontSize: 40, fontWeight: 800 }}>80.945 € al año</div>
        <small style={{ color: MUTED }}>Lo que la empresa ya está dispuesta a gastar en ti vía EOR</small>
      </div>
      <Turn t={t} at={16500} min={4} />
    </div>
  );
}

// ── 13 · Autónomo: tramo y cuota ──────────────────────────
const TRAMOS: [number, string, number][] = [
  [11, "2.760 – 3.190", 1437.91],
  [12, "3.190 – 3.620", 1519.61],
  [13, "3.620 – 4.050", 1601.31],
  [14, "4.050 – 6.000", 1732.03],
  [15, "≥ 6.000", 1928.1],
];

function AutonomoCuota({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 30, width: 560, height: 600, padding: "20px 24px", ...rise(inn(t, 0, 600), 20) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>CONTRACTOR = AUTÓNOMA EN ESPAÑA</small>
        <div style={{ display: "flex", alignItems: "center", gap: 14, margin: "14px 0", ...rise(inn(t, 5000, 500), 10) }}>
          <span style={{ fontSize: 34, fontWeight: 800 }}>72.000 $</span>
          <span style={{ fontSize: 24, color: MUTED }}>→</span>
          <span style={{ fontSize: 34, fontWeight: 800, color: GREEN }}>{eur(count(t, 5800, 7800, 0, 66500))}</span>
        </div>
        <small style={{ color: MUTED }}>Tipo BCE 3 dic. 2026: 1 EUR = 1,0827 USD</small>
        <div style={{ display: "grid", gap: 8, marginTop: 16 }}>
          <Line t={t} at={10500} k="Ingresos" v={eur(AUT.eur)} />
          <Line t={t} at={11300} k="Gastos de la actividad (ejemplo)" v={eur(AUT.gastos)} minus />
          <Line t={t} at={12100} k="Gastos genéricos para el tramo · 7 %" v={eur(4445)} minus />
          <Line t={t} at={13300} k="Rendimiento neto mensual" v={eur(AUT.rc, 2)} hl note="(66.500 − 3.000) × 93 % / 12" />
          <Line t={t} at={18500} k="Cuota de autónoma · 31,5 % de la base" v={`${eur(AUT.cuotaMes, 2)}/mes`} strong />
        </div>
        <div style={{ marginTop: 14, padding: 12, borderRadius: 10, background: "#eef0ff", fontSize: 14, ...rise(inn(t, 21500, 400), 8) }}>
          <b>¿Primera alta?</b> Tarifa plana: <b>80 €/mes</b> los 12 primeros meses.
        </div>
      </div>
      <div style={{ ...panel, left: 640, top: 30, width: 590, height: 600, padding: "20px 24px", ...rise(inn(t, 14000, 600), 20) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="ss" size={30} />
          <b style={{ fontSize: 17 }}>Tramos 2026 (tabla general, extracto)</b>
        </div>
        <div style={{ marginTop: 14 }}>
          <Grid
            t={t}
            at={14400}
            every={200}
            rowH={48}
            font={14}
            hl={t >= 16500 ? [3] : undefined}
            cols={[
              { h: "Tramo", w: 70, align: "center" },
              { h: "Rend. neto €/mes", w: 170 },
              { h: "Base mínima", w: 140, align: "right" },
              { h: "Cuota mínima", w: 140, align: "right" },
            ]}
            rows={TRAMOS.map(([n, r, b]) => [<b key="n">{n}</b>, r, eur(b, 2), eur(b * 0.315, 2)])}
          />
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED }}>Cuotas de 2025 prorrogadas · tipo 31,5 % (incluye MEI 0,9 %) · 15 tramos en tablas-fiscales-2026-fuentes.md</small>
      </div>
    </div>
  );
}

// ── 14 · Autónomo: IRPF y modelo 130 ──────────────────────
function AutonomoIrpf({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 30, width: 700, height: 600, padding: "20px 24px", ...rise(inn(t, 0, 600), 20) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>IRPF DE LA AUTÓNOMA · ESTIMACIÓN DIRECTA SIMPLIFICADA</small>
        <div style={{ display: "grid", gap: 8, marginTop: 14 }}>
          <Line t={t} at={500} k="Ingresos" v={eur(AUT.eur)} />
          <Line t={t} at={1500} k="Gastos de la actividad" v={eur(AUT.gastos)} minus />
          <Line t={t} at={2500} k="Cuota de autónoma (12 meses)" v={eur(AUT.cuota, 2)} minus />
          <Line t={t} at={3500} k="Rendimiento neto previo" v={eur(AUT.previo, 2)} />
          <Line t={t} at={6000} k="Difícil justificación 2026 · 10 %, tope 3.000 €" v={eur(AUT.dj)} minus hl={t >= 6000 && t < 12500} note="Antes: 5 % y 2.000 € · AEAT, Novedades 2026" />
          <Line t={t} at={12500} k="Base liquidable" v={eur(AUT.bi, 2)} />
          <Line t={t} at={13500} k="IRPF (misma escala)" v={eur(AUT.irpf, 2)} minus />
          <Line t={t} at={17500} k="NETO ANUAL" v={eur(AUT.neto, 2)} strong />
        </div>
        <div style={{ marginTop: 12, fontSize: 15, ...rise(inn(t, 19000, 400), 8) }}>
          <b style={{ color: GREEN }}>+5.620 €</b> frente a empleada vía EOR (36.724 €)
        </div>
      </div>
      <div style={{ ...panel, left: 780, top: 30, width: 450, height: 600, padding: 24, ...rise(inn(t, 22000, 600), 20) }}>
        <small style={{ color: ORANGE, fontWeight: 800, letterSpacing: ".1em" }}>NADIE TE RETIENE NADA</small>
        <div style={{ fontSize: 44, fontWeight: 800, margin: "8px 0 2px" }}>1.763 €/mes</div>
        <small style={{ color: MUTED, fontSize: 14 }}>a una cuenta aparte el día que cobras (cuota + IRPF) / 12</small>
        <b style={{ display: "block", marginTop: 22 }}>Modelo 130 · 20 % del rendimiento neto</b>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>
          {["1.er trim. · hasta 20 abr.", "2.º trim. · hasta 20 jul.", "3.er trim. · hasta 20 oct.", "4.º trim. · hasta 30 ene."].map((q, i) => (
            <div key={q} style={{ padding: 12, borderRadius: 10, background: "#f6f5fb", fontSize: 13, ...pop(inn(t, 22600 + i * 250, 400)) }}>
              {q}
              <b style={{ display: "block", fontSize: 16, marginTop: 4 }}>≈ 2.848 €</b>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED }}>Aproximado y a cuenta: se regulariza en la Renta. Confírmalo con tu gestoría.</small>
      </div>
    </div>
  );
}

// ── 15 · La factura ───────────────────────────────────────
function Factura({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 30, width: 640, height: 600, padding: "26px 30px", fontFamily: "inherit", ...rise(inn(t, 0, 600), 20) }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span>
            <b style={{ fontSize: 26 }}>INVOICE · FACTURA</b>
            <br />
            <small style={{ color: MUTED }}>Nº 2027-001 · 31/01/2027</small>
          </span>
          <Tag tone="warn">Ejemplo inventado</Tag>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 18, fontSize: 13.5, lineHeight: 1.5 }}>
          <span>
            <small style={{ color: MUTED }}>De</small>
            <br />
            <b>Noa Ribas</b>
            <br />
            NIF [tu NIF] · Valencia, España
          </span>
          <span>
            <small style={{ color: MUTED }}>Para</small>
            <br />
            <b>Brightloop Inc.</b>
            <br />
            [dirección] · Estados Unidos
          </span>
        </div>
        <div style={{ marginTop: 18, borderTop: `2px solid ${INK}` }}>
          {[
            ["Product design services · January 2027", "6.000,00 $", 800],
            ["IVA", t >= 2500 ? "No sujeto" : "", 2500],
            ["Retención IRPF", t >= 12500 ? "—" : "", 12500],
          ].map(([k, v, at]) => (
            <div key={k as string} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${LINE}`, fontSize: 15, background: t >= (at as number) && t < (at as number) + 3000 && k !== "Product design services · January 2027" ? "#fff4dc" : undefined }}>
              <span>{k}</span>
              <b>{v}</b>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 0", fontSize: 20 }}>
            <b>Total</b>
            <b>6.000,00 $</b>
          </div>
        </div>
        <div style={{ marginTop: 10, padding: 12, borderRadius: 10, background: "#f6f5fb", fontSize: 13, lineHeight: 1.45, ...rise(inn(t, 3500, 400), 8) }}>
          «Operación no sujeta a IVA: [referencia legal que te indique tu gestoría, art. 69 de la Ley del IVA]»
        </div>
      </div>
      <div style={{ ...panel, left: 720, top: 30, width: 510, padding: 22, ...rise(inn(t, 6500, 500), 16), ...ring(t >= 6500 && t < 12500) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>¿CLIENTE EN LA UE?</small>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 14.5 }}>
          <span>· Empresa con IVA válido (compruébalo en VIES)</span>
          <span>· Sin IVA: <b>inversión del sujeto pasivo</b></span>
          <span>· Alta en el <b>ROI</b> en tu modelo 036</span>
          <span>· Declaras la operación en el <b>modelo 349</b></span>
        </div>
      </div>
      <div style={{ ...panel, left: 720, top: 300, width: 510, padding: 22, ...rise(inn(t, 12500, 500), 16) }}>
        <small style={{ color: ORANGE, fontWeight: 800, letterSpacing: ".1em" }}>CADA TRIMESTRE</small>
        <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
          {["130 · IRPF a cuenta", "303 · IVA", "349 · si UE"].map((m, i) => (
            <span key={m} style={{ padding: "8px 12px", borderRadius: 10, background: "#fff4dc", fontWeight: 700, fontSize: 14, ...pop(inn(t, 13000 + i * 300, 400)) }}>
              {m}
            </span>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Lista completa en checklist-contractor-espana.md</small>
      </div>
      <Turn t={t} at={16500} min={6} />
    </div>
  );
}

// ── 16 · Comparativa ──────────────────────────────────────
function Comparativa({ t }: SceneProps) {
  const rows: [string, string, string, number][] = [
    ["Vacaciones pagadas", "30 días naturales", "Las que te pagues tú", 10000],
    ["Paro", "Prestación por desempleo", "Cese de actividad, más limitado", 11000],
    ["Indemnización", "Según el Estatuto", "Lo que diga tu contrato", 12000],
    ["Base de cotización", "4.333 €/mes", "1.732 €/mes", 16000],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 50, top: 30, width: 1180, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {[
          ["EMPLEADA VÍA EOR", "52.000 € brutos", EMP.neto, "#5b9bd5", 0],
          ["CONTRACTOR", "72.000 $ = 66.500 €", AUT.neto, OK, 5000],
        ].map(([k, sub, v, c, at]) => (
          <div key={k as string} style={{ ...panel, position: "relative", padding: 22, borderTop: `6px solid ${c}`, ...rise(inn(t, at as number, 600), 20), ...ring(k === "CONTRACTOR" && t >= 5000 && t < 10000) }}>
            <small style={{ color: c as string, fontWeight: 800, letterSpacing: ".1em" }}>{k}</small>
            <div style={{ color: MUTED }}>{sub}</div>
            <div style={{ fontSize: 48, fontWeight: 800 }}>{eur(count(t, (at as number) + 400, (at as number) + 2200, 0, Math.round(v as number)))}</div>
            <small style={{ color: MUTED }}>netos al año · {eur(Math.round((v as number) / 12))}/mes</small>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 50, top: 236, width: 1180, padding: "14px 22px", ...rise(inn(t, 10000, 600), 20) }}>
        <b style={{ fontSize: 17 }}>Lo que no sale en el neto</b>
        <div style={{ display: "grid", gap: 6, marginTop: 10 }}>
          {rows.map(([k, a, b, at]) => (
            <div key={k} style={{ display: "grid", gridTemplateColumns: "260px 1fr 1fr", gap: 12, padding: "12px 14px", borderRadius: 10, background: k === "Base de cotización" && t >= 16000 ? "#fff4dc" : "#f7f6fb", fontSize: 15, ...rise(inn(t, at, 400), 8) }}>
              <b>{k}</b>
              <span>{a}</span>
              <span>{b}</span>
            </div>
          ))}
        </div>
      </div>
      <Rule t={t} at={21000} until={26000} label="La joya" style={{ left: 50, top: 590, width: 1180, fontSize: 16 }}>
        Tu baja y tu pensión se calculan sobre tu base. Dentro de tu tramo puedes elegir una más alta: más cuota, más protección.
      </Rule>
    </div>
  );
}

// ── 17 · La ventana de negociación ────────────────────────
function Ventana({ t }: SceneProps) {
  const lo = 50000;
  const hi = 85000;
  const W_ = 1080;
  const sx = (v: number) => 100 + ((v - lo) / (hi - lo)) * W_;
  const marks: { k: string; v: number; c: string; at: number; up?: boolean }[] = [
    { k: "Suelo · igualas tu neto de empleada", v: VENTANA.suelo, c: OK, at: 4500 },
    { k: "Techo · coste EOR para la empresa", v: VENTANA.techo, c: OK, at: 10000 },
    { k: "Oferta: 72.000 $ = 66.500 €", v: 66500, c: "#5b9bd5", at: 15000 },
    { k: "Noa pide", v: VENTANA.pide, c: ORANGE, at: 19500, up: true },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Tu ventana de negociación como <em>contractor</em>
      </h2>
      <div style={{ position: "absolute", left: 100, top: 360, width: W_, height: 6, borderRadius: 3, background: "rgba(255,255,255,.2)" }} />
      <div style={{ position: "absolute", left: sx(VENTANA.suelo), top: 348, width: (sx(VENTANA.techo) - sx(VENTANA.suelo)) * inn(t, 10000, 1200), height: 30, borderRadius: 15, background: "rgba(15,157,138,.45)" }} />
      {[50000, 60000, 70000, 80000].map((v) => (
        <small key={v} style={{ position: "absolute", left: sx(v) - 20, top: 392, color: "rgba(255,255,255,.6)" }}>
          {v / 1000}k €
        </small>
      ))}
      {marks.map((m) => {
        const p = inn(t, m.at, 600);
        return (
          <div key={m.k} style={{ position: "absolute", left: sx(m.v) - 110, top: m.up ? 190 : 430, width: 220, textAlign: "center", color: "#fff", ...pop(p) }}>
            {!m.up && <span style={{ display: "block", width: 3, height: 40, margin: "-60px auto 20px", background: m.c }} />}
            <b style={{ fontSize: 26, color: m.c === OK ? "#7ee0cf" : m.c === "#5b9bd5" ? "#9cc6f0" : m.c }}>{m.v === VENTANA.suelo ? "≈ 57.300 €" : eur(Math.round(m.v))}</b>
            <small style={{ display: "block", opacity: 0.85, fontSize: 13 }}>{m.k}</small>
            {m.up && <span style={{ display: "block", width: 3, height: 70, margin: "10px auto 0", background: m.c }} />}
          </div>
        );
      })}
      <div style={{ ...panel, left: 340, top: 560, width: 600, padding: "14px 20px", textAlign: "center", ...pop(inn(t, 20500, 500)) }}>
        Pide <b>69.000 €</b>: la empresa aún se ahorra <b style={{ color: GREEN }}>≈ 11.945 €</b> frente a contratarte vía EOR.
      </div>
    </div>
  );
}

// ── 18 · El tipo de cambio ────────────────────────────────
function Divisa({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 30, width: 640, height: 600, padding: 24, ...rise(inn(t, 0, 600), 20) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="ecb" size={30} />
          <b style={{ fontSize: 18 }}>EUR/USD · tipos de referencia del BCE</b>
        </div>
        <div style={{ position: "relative", height: 260, marginTop: 20, borderLeft: "2px solid #ddd", borderBottom: "2px solid #ddd" }}>
          <svg width="590" height="260" viewBox="0 0 590 260" style={{ position: "absolute", left: 0, top: 0 }} aria-hidden>
            <circle cx={60} cy={40} r={inn(t, 4500, 400) * 9} fill="#5b9bd5" />
            <path d={`M60 40 L${60 + 440 * inn(t, 9000, 1200)} ${40 + 170 * inn(t, 9000, 1200)}`} stroke="#9db8d6" strokeWidth="3" strokeDasharray="6 6" fill="none" />
            <circle cx={500} cy={210} r={inn(t, 10000, 400) * 9} fill={ORANGE} />
          </svg>
          <div style={{ position: "absolute", left: 80, top: 20, ...rise(inn(t, 4500, 400), 6) }}>
            <b>9 sep. 2026 · 1,1652</b>
            <br />
            <span>72.000 $ = <b>61.792 €</b></span>
          </div>
          <div style={{ position: "absolute", left: 320, top: 200, textAlign: "right", width: 160, ...rise(inn(t, 10000, 400), 6) }}>
            <b>3 dic. 2026 · 1,0827</b>
            <br />
            <span>72.000 $ = <b>66.500 €</b></span>
          </div>
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>Solo dos puntos reales del BCE; la línea no es la evolución diaria.</small>
        <div style={{ marginTop: 16, padding: 14, borderRadius: 12, background: "#fff4dc", fontSize: 16, ...pop(inn(t, 12000, 500)) }}>
          <b>+4.708 € en tres meses</b> (un 7,6 %), sin tocar el contrato. Y puede ir al revés.
        </div>
      </div>
      <div style={{ ...panel, left: 720, top: 30, width: 510, height: 340, padding: 24, ...rise(inn(t, 15000, 600), 20) }}>
        <small style={{ color: "#5b4bf5", fontWeight: 800, letterSpacing: ".1em" }}>TU CIFRA EN DÓLARES, CON COLCHÓN</small>
        <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
          <Line t={t} at={15400} k="Lo que pides en euros" v="69.000 €" />
          <Line t={t} at={16200} k="× 1,0827 (tipo de hoy)" v="74.706 $" />
          <Line t={t} at={17000} k="+ 5 % de colchón (lo eliges tú)" v="78.441 $" />
          <Line t={t} at={18000} k="Redondeado al alza" v="79.000 $" strong />
        </div>
      </div>
      <div style={{ ...panel, left: 720, top: 390, width: 510, height: 240, padding: 22, ...rise(inn(t, 19500, 500), 16) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="wise" size={30} />
          <b>O pide el contrato en euros</b>
        </div>
        <p style={{ margin: "10px 0 0", fontSize: 14.5, lineHeight: 1.5 }}>69.000 € y el riesgo de cambio es de la empresa. Si cobras en dólares, mira el tipo medio y la comisión en wise.com antes de convertir.</p>
      </div>
      <Turn t={t} at={20500} min={7} />
    </div>
  );
}

// ── 19 · Otro país ────────────────────────────────────────
function OtroPais({ t }: SceneProps) {
  const fields: [string, string, number][] = [
    ["País", "[tu país]", 4500],
    ["Bruto anual (moneda local)", "[tu bruto]", 5600],
    ["Cotización del trabajador (%)", "[fuente oficial]", 6700],
    ["Tramos del impuesto", "[desde · tipo] × 6", 7800],
    ["Mínimo exento", "[fuente oficial]", 8900],
    ["Fuente y fecha", "[enlace · fecha]", 9600],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={760} h={610} url="sueldo-neto-remoto.xlsx · Otro país" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Otro país" cell="C25" formula='=IF(C6="","",C6-C22-C24)'>
          <div style={{ padding: 20, display: "grid", gap: 10 }}>
            {fields.map(([k, v, at]) => (
              <div key={k} style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 12, alignItems: "center", ...rise(inn(t, at - 300, 300), 6) }}>
                <span style={{ fontSize: 14 }}>{k}</span>
                <span style={{ padding: "10px 12px", borderRadius: 6, background: INPUT_BG, fontWeight: 700, fontSize: 14 }}>{typed(v, t, at, 30)}</span>
              </div>
            ))}
            <div style={{ marginTop: 10, display: "grid", gap: 6 }}>
              {["Cotización", "Base imponible", "Impuesto", "NETO ANUAL", "Neto en €"].map((k, i) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", borderRadius: 6, background: k === "NETO ANUAL" ? "#e7f6f3" : "#f3f2f8", fontSize: 14, opacity: inn(t, 10500 + i * 200, 300) }}>
                  <span>{k}</span>
                  <span style={{ color: MUTED }}>fórmula</span>
                </div>
              ))}
            </div>
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 840, top: 60, width: 390, padding: 22, ...rise(inn(t, 10000, 500), 16) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="deel" size={30} />
          <b>Contrasta con Deel</b>
        </div>
        <p style={{ margin: "10px 0 0", fontSize: 14.5, lineHeight: 1.5 }}>La misma calculadora, con tu país: te da el coste para la empresa y una estimación del neto.</p>
      </div>
      <div style={{ ...panel, left: 840, top: 280, width: 390, padding: 22, background: "#111", color: "#fff", ...pop(inn(t, 15000, 500)) }}>
        <small style={{ color: "#ffb547", fontWeight: 800 }}>LA REGLA</small>
        <div style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.15, marginTop: 6 }}>Compara netos, nunca brutos.</div>
      </div>
    </div>
  );
}

// ── 20 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  return (
    <ErrorsRow
      t={t}
      heading={
        <>
          4 errores que <em>cuestan dinero</em>
        </>
      }
      cards={[
        { at: 3500, title: "Decir un neto mensual", fix: "Brutos anuales y moneda", bad: <span style={{ color: MUTED, fontSize: 14 }}>«Quiero 3.000 al mes»</span>, good: <span style={{ fontSize: 14 }}>«59.000 – 68.000 € brutos al año»</span> },
        { at: 8500, title: "Misma cifra de contractor", fix: "Tu suelo, como mínimo", bad: <span style={{ color: MUTED, fontSize: 14 }}>52.000 € como contractor: menos neto y sin paro</span>, good: <span style={{ fontSize: 14 }}>Suelo ≈ 57.300 €, pide entre suelo y techo</span> },
        { at: 13500, title: "Olvidar el tipo de cambio", fix: "Euros o colchón", bad: <span style={{ color: MUTED, fontSize: 14 }}>72.000 $ «son 66.500 €»… hoy</span>, good: <span style={{ fontSize: 14 }}>69.000 € o 79.000 $ con un 5 % de colchón</span> },
        { at: 19000, title: "Tu mínimo en el rango", fix: "Objetivo abajo, ancla arriba", bad: <span style={{ color: MUTED, fontSize: 14 }}>«Entre 50.000 y 60.000 €»</span>, good: <span style={{ fontSize: 14 }}>«Entre 59.000 y 68.000 €»</span> },
      ]}
    />
  );
}

// ── 21 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks: { at: number; x: number; y: number; title: string; body: ReactNode; k: GlyphKind }[] = [
    { at: 0, x: 60, y: 110, title: "Rango con fuente", body: <span>p25 · p50 · p75 · p90, fecha y 47 salarios · ancla 68.000 · objetivo 59.000</span>, k: "levels" },
    { at: 5000, x: 660, y: 110, title: "Neto en los dos caminos", body: <span>EOR 36.724 € · contractor 42.344 € · coste EOR 80.945 €</span>, k: "sheets" },
    { at: 9500, x: 60, y: 350, title: "Suelo, techo y tu frase", body: <span>≈ 57.300 € – 80.945 € · pides 69.000 € o 79.000 $</span>, k: "wise" },
    { at: 14000, x: 660, y: 350, title: "Revisión profesional", body: <span>Antes de firmar, la hoja a tu gestoría. Es informativo.</span>, k: "ss" },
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
      <Turn t={t} at={16000} min={3} />
    </div>
  );
}

function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Tu rango, tu neto en los dos caminos y la cifra que dices"],
        ["El kit", "Hoja, tablas con fuentes, guion, checklist, registro y gráfico"],
        ["Checklist", "Rango, cifras, neto, coste EOR, suelo, techo, divisa y frase"],
      ]}
      next="Lee 30 ofertas con IA y descubre las 5 skills que te faltan"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  caso: Caso,
  rango: Rango,
  brutos: Brutos,
  nomina: Nomina,
  irpf: Irpf,
  "deel-calc": DeelCalc,
  "coste-empresa": CosteEmpresa,
  "autonomo-cuota": AutonomoCuota,
  "autonomo-irpf": AutonomoIrpf,
  factura: Factura,
  comparativa: Comparativa,
  ventana: Ventana,
  divisa: Divisa,
  "otro-pais": OtroPais,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};

// ══════════════════════════════════════════════════════════
//  Piezas comunes (copiadas por vídeo para tocar uno sin mover los demás)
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

type GlyphKind = "levels" | "glassdoor" | "indeed" | "deel" | "remote" | "oyster" | "wise" | "ecb" | "xe" | "sheets" | "ss";

function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "levels":
      return tile(
        "#1b1b1f",
        <>
          <rect x="9" y="24" width="5" height="8" rx="1.5" fill="#7bd389" />
          <rect x="17.5" y="17" width="5" height="15" rx="1.5" fill="#4caf50" />
          <rect x="26" y="10" width="5" height="22" rx="1.5" fill="#2e7d32" />
        </>,
      );
    case "glassdoor":
      return tile(
        "#e8f7ee",
        <>
          <rect x="11" y="9" width="18" height="16" rx="2" fill="none" stroke="#0caa41" strokeWidth="3" />
          <path d="M11 29h18" stroke="#0caa41" strokeWidth="3" strokeLinecap="round" />
        </>,
      );
    case "indeed":
      return tile(
        "#eaf0ff",
        <>
          <circle cx="21" cy="11" r="3" fill="#2557a7" />
          <path d="M21 17v14" stroke="#2557a7" strokeWidth="4" strokeLinecap="round" />
          <path d="M10 12c4-5 12-6 20-3" stroke="#2557a7" strokeWidth="2" fill="none" />
        </>,
      );
    case "deel":
      return tile(
        DEEL,
        <>
          <circle cx="17" cy="22" r="7" fill="none" stroke="#fff" strokeWidth="3.2" />
          <path d="M24 10v19" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="30" cy="29" r="2.4" fill={DEEL_ACC} />
        </>,
      );
    case "remote":
      return tile(
        "#eef2ff",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke="#624de3" strokeWidth="3" />
          <path d="M9 20h22M20 9c-5 6-5 16 0 22M20 9c5 6 5 16 0 22" stroke="#624de3" strokeWidth="1.8" fill="none" />
        </>,
      );
    case "oyster":
      return tile(
        "#fff3ea",
        <>
          <ellipse cx="20" cy="22" rx="12" ry="8" fill="none" stroke="#f26a3d" strokeWidth="3" />
          <circle cx="20" cy="21" r="3.2" fill="#f26a3d" />
        </>,
      );
    case "wise":
      return tile(WISE, <path d="M9 13h8l-4 14 8-10h-5l4-6h10l-14 18 4-14h-6z" fill={WISE_INK} />);
    case "ecb":
      return tile(
        "#eef3fb",
        <>
          <path d="M8 16l12-7 12 7z" fill="#003299" />
          <path d="M11 18v10M17 18v10M23 18v10M29 18v10" stroke="#003299" strokeWidth="2.6" />
          <path d="M8 31h24" stroke="#003299" strokeWidth="3" />
        </>,
      );
    case "xe":
      return tile(
        "#0a1446",
        <>
          <path d="M10 12l8 16M18 12l-8 16" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          <path d="M22 13h8M22 20h7M22 27h8M22 13v14" stroke="#7fb2ff" strokeWidth="2.6" strokeLinecap="round" />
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
    case "ss":
      return tile(
        "#f3ecf7",
        <>
          <path d="M20 8l11 4v8c0 7-5 11-11 13-6-2-11-6-11-13v-8z" fill="none" stroke="#6a1b9a" strokeWidth="2.8" />
          <path d="M15 20l4 4 7-8" stroke="#6a1b9a" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </>,
      );
  }
}

function TitleIntro({ t, d, title }: { t: number; d: number; title: string }) {
  const ringP = ease.inOut(prog(t, 600, d - 1600));
  const C = 2 * Math.PI * 120;
  const words = title.split(" ");
  const out = 1 - prog(t, d - 700, d);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#gr-ring-sueldo)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ringP)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="gr-ring-sueldo" x1="0" x2="1">
            <stop offset="0" stopColor="#ff8a6a" />
            <stop offset="1" stopColor="#e4462f" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ringP * 45)}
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
    <div className="axr-vs__rule" style={{ ...rise(inn(t, at)), opacity: o, ...(style?.top !== undefined ? { bottom: "auto" } : {}), ...(style?.width !== undefined ? { maxWidth: "none" } : {}), ...style }}>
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

function Tag({ children, tone = "ok", style }: { children: ReactNode; tone?: "ok" | "warn" | "bad" | "info" | "mute"; style?: CSSProperties }) {
  const c = {
    ok: ["#e7f6f3", "#0b7a6b"],
    warn: ["#fff4dc", "#8a5a00"],
    bad: ["#fdecea", "#b3261e"],
    info: ["#ecebff", "#4a3bd6"],
    mute: ["#f1f0f6", "#6c6880"],
  }[tone];
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 8px", borderRadius: 999, background: c[0], color: c[1], fontSize: 11.5, fontWeight: 700, whiteSpace: "nowrap", ...style }}>{children}</span>;
}

type GridCol = { h: ReactNode; w: number; align?: "left" | "right" | "center" };

function Grid({ cols, rows, t, at = 0, every = 110, hl, rowH = 34, font = 12.5 }: { cols: GridCol[]; rows: ReactNode[][]; t: number; at?: number; every?: number; hl?: number[]; rowH?: number; font?: number }) {
  const tpl = cols.map((c) => `${c.w}px`).join(" ");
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
      <div style={{ display: "grid", gridTemplateColumns: tpl, height: rowH - 4, background: "#f7f6fb", fontWeight: 700, color: MUTED, fontSize: font - 1, borderBottom: `1px solid ${LINE}` }}>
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

/** Formato español: 1.234 o 1.234,56. */
function es2(n: number, d = 0): string {
  const [i, f] = n.toFixed(d).split(".");
  const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return f ? `${ii},${f}` : ii;
}
