"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, typed } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { CASO, CASS, CRITERIOS, CRONO, IMPUESTOS, NOTAS, OPCIONES, RECURRENTES, RESULTADO, UNICOS, UNICOS_TOTAL } from "@/lib/challenges/videos/andorra-sl";

// ══════════════════════════════════════════════════════════
//  Challenge 70 · Andorra: SL, residencia activa y el 10 %
//  26 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/andorra-sl.ts: los instantes de aquí van atados a
//  esos subtítulos.
//
//  Caso inventado: Iker Azcona y Pirineu Data SL. Tasas, CASS y plazos: los
//  publicados por las fuentes oficiales o por el proveedor (comprobados el
//  4-12-2026). Las notas de la matriz son juicios del caso.
// ══════════════════════════════════════════════════════════

const C = "#ca8a04";
const C_DARK = "#854d0e";
const C_SOFT = "#fef3c7";
const XL = "#107c41";
const INPUT_BG = "#fff4dc";
const CALC_BG = "#f3f2f8";
const GOV = "#1f3a68";

const IKER = { ini: "IA", col: "#b45309" };

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Andorra: SL, residencia activa y el 10 %" />;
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
  const y1 = UNICOS_TOTAL + RECURRENTES.totalAno1;
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t >= 4500 && t < 10000)}>
        {head(XL, "sheets", "Costes · año 1 y siguientes", "con fuente")}
        <div style={{ padding: "18px 22px", display: "grid", gap: 14 }}>
          {[
            { k: "Año 1", v: y1, c: C },
            { k: "Año 2 y siguientes", v: RECURRENTES.totalSiguientes, c: C_DARK },
          ].map((r, i) => (
            <div key={r.k}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <b>{r.k}</b>
                <b>{eur(r.v * inn(t, 5000 + i * 500, 1500))}</b>
              </div>
              <div style={{ height: 14, borderRadius: 7, background: "#eef0f4", marginTop: 6, overflow: "hidden" }}>
                <i style={{ display: "block", height: "100%", width: `${(r.v / 11000) * 100 * inn(t, 5000 + i * 500, 1500)}%`, background: r.c }} />
              </div>
            </div>
          ))}
          <div style={{ display: "flex", gap: 8 }}>
            <Tag tone="warn">+ 3.000 € capital</Tag>
            <Tag tone="warn">+ 50.000 € AFA</Tag>
            <Tag tone="mute">sin vivienda</Tag>
          </div>
        </div>
      </div>
      <div style={box(660, 40, 400, t >= 10000 && t < 15500)}>
        {head(GOV, "gov", "Cronograma día a día", "D+0 → D+85")}
        <div style={{ padding: "22px 22px 0", position: "relative", height: 180 }}>
          <div style={{ position: "absolute", left: 30, right: 30, top: 60, height: 4, borderRadius: 2, background: "#eef0f4" }} />
          <div style={{ position: "absolute", left: 30, top: 60, height: 4, borderRadius: 2, background: C, width: `${88 * inn(t, 10200, 3500)}%` }} />
          {CRONO.filter((_, i) => i !== 1 && i !== 3).map((c, i) => {
            const x = 30 + (c.d / 85) * 440;
            const p = inn(t, 10200 + (c.d / 85) * 3500, 300);
            return (
              <div key={i} style={{ position: "absolute", left: x - 7, top: 54, opacity: 0.3 + p * 0.7 }}>
                <i style={{ display: "block", width: 14, height: 14, borderRadius: "50%", background: p > 0.5 ? C : "#cfcbe3", border: "2px solid #fff" }} />
                <small style={{ position: "absolute", top: i % 2 ? -26 : 22, left: -10, fontSize: 11, color: MUTED, whiteSpace: "nowrap", fontWeight: 700 }}>D+{c.d}</small>
              </div>
            );
          })}
          <div style={{ position: "absolute", left: 22, right: 22, top: 110, fontSize: 13, color: "#3d3950", lineHeight: 1.45 }}>
            Inversión extranjera → cupo → SL → comerç → residencia → CASS → modelo 030
          </div>
        </div>
      </div>
      <div style={box(60, 310, 800, t >= 15500 && t < 19000)}>
        {head("#2b579a", "doc", "Documentos modelo", "7 archivos")}
        <div style={{ padding: "14px 20px", display: "grid", gap: 7 }}>
          {["Decisión del socio único", "Nombramiento de administrador", "Carta al banco + origen de fondos", "Checklist de apostillas", "Pacto de socios básico"].map((x, i) => (
            <div key={x} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, ...rise(inn(t, 15800 + i * 250, 400), 8) }}>
              <span style={{ width: 20, height: 20, borderRadius: 6, background: OK, color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800 }}>✓</span>
              {x}
            </div>
          ))}
        </div>
      </div>
      <div style={box(660, 310, 1200, t >= 17000)}>
        {head("#0b57d0", "calendar", "Calendario de obligaciones", ".ics · .csv")}
        <div style={{ padding: "14px 20px", display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6 }}>
          {["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"].map((m, i) => {
            const hot = [0, 3, 6, 8, 9].includes(i);
            return (
              <div key={m} style={{ padding: "8px 0", borderRadius: 8, textAlign: "center", fontSize: 13, fontWeight: 700, background: hot ? C_SOFT : "#f6f6f8", color: hot ? C_DARK : MUTED, ...pop(inn(t, 17300 + i * 80, 400)) }}>
                {m}
                <div style={{ fontSize: 10, fontWeight: 600 }}>{hot ? ["IGI · CASS", "IRPF", "IS · IGI", "Pago a cuenta", "CASS"][[0, 3, 6, 8, 9].indexOf(i)] : "CASS"}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 290, top: 600, width: 700, padding: "12px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 21, textAlign: "center", ...pop(inn(t, 19500, 600)) }}>Un plan con números, plazos y fuentes.</div>
    </div>
  );
}

// ── 03 · El caso ──────────────────────────────────────────
function Caso({ t }: SceneProps) {
  const rows = [
    { k: "Actividad", v: CASO.rol, at: 1500 },
    { k: "Vive en", v: "Bilbao (España)", at: 2200 },
    { k: "Clientes", v: "Empresas de España, Francia y Alemania", at: 5800 },
    { k: "Facturación prevista", v: `${es(count(t, 6200, 8200, 0, CASO.facturacion))} €/año`, at: 6200 },
    { k: "Plan", v: "Vivir en Andorra y facturar con su SL", at: 11300 },
  ];
  const route = prog(t, 11500, 14500);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 560, height: 560, padding: 28, ...rise(inn(t, 0, 600), 24) }}>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <Avatar p={IKER} size={70} />
          <div>
            <b style={{ fontSize: 28, letterSpacing: "-0.02em" }}>{CASO.nombre}</b>
            <div style={{ color: MUTED, fontSize: 15 }}>{CASO.edad} años · caso inventado</div>
          </div>
          <Tag tone="warn" style={{ marginLeft: "auto" }}>
            Ficticio
          </Tag>
        </div>
        <div style={{ marginTop: 26, display: "grid", gap: 12 }}>
          {rows.map((r) => (
            <div key={r.k} style={{ display: "flex", gap: 14, padding: "12px 14px", borderRadius: 12, background: "#faf9fd", border: `1px solid ${LINE}`, ...rise(inn(t, r.at, 400), 10) }}>
              <small style={{ width: 150, color: MUTED, fontWeight: 700 }}>{r.k}</small>
              <b style={{ fontSize: 15 }}>{r.v}</b>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 18, padding: "12px 16px", borderRadius: 12, background: C_SOFT, color: C_DARK, fontWeight: 700, fontSize: 14, ...pop(inn(t, 17500, 500)) }}>Las cifras del vídeo = las de su hoja. Tú pondrás las tuyas.</div>
      </div>
      <div style={{ ...panel, left: 660, top: 60, width: 560, height: 360, padding: 0, overflow: "hidden", ...rise(inn(t, 600, 600), 24) }}>
        <svg width="560" height="360" viewBox="0 0 560 360" aria-hidden>
          <rect width="560" height="360" fill="#eef4f8" />
          <path d="M0 120 C120 90 220 140 300 120 S460 70 560 110 V0 H0z" fill="#dbe7ef" />
          <path d="M260 250 l40 -70 l30 40 l30 -60 l50 90z" fill="#c9d6c4" />
          <path d="M300 180 l-10 16 l20 0z M360 160 l-12 20 l24 0z" fill="#fff" />
          <circle cx="90" cy="110" r="9" fill={INK} />
          <text x="90" y="92" textAnchor="middle" fontSize="15" fontWeight="800" fill={INK}>Bilbao</text>
          <path d="M90 110 C 200 90, 300 140, 410 228" fill="none" stroke={C} strokeWidth="4" strokeDasharray="10 8" pathLength={1} style={{ strokeDasharray: `${route} 1` }} />
          <circle cx="410" cy="228" r={9 + Math.sin(t / 250) * 1.5} fill={C} opacity={route > 0.95 ? 1 : 0.3} />
          <text x="410" y="262" textAnchor="middle" fontSize="15" fontWeight="800" fill={INK}>Escaldes-Engordany</text>
        </svg>
      </div>
      <div style={{ ...panel, left: 660, top: 450, width: 560, padding: "18px 22px", ...rise(inn(t, 11000, 500), 16), ...ring(t > 11000 && t < 17000) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Glyph k="company" size={40} />
          <div>
            <b style={{ fontSize: 20 }}>{CASO.sociedad}</b>
            <div style={{ color: MUTED, fontSize: 14 }}>100 % de Iker · administrador único · {CASO.parroquia}</div>
          </div>
          <Tag tone="warn" style={{ marginLeft: "auto" }}>
            Ficticia
          </Tag>
        </div>
      </div>
    </div>
  );
}

// ── 04 · Cuándo NO te sirve ──────────────────────────────
function CuandoNo({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Cuándo <em>NO</em> te sirve
      </h2>
      <div style={{ ...panel, left: 60, top: 140, width: 560, padding: 24, ...rise(inn(t, 3500, 500), 16), ...ring(t > 3500 && t < 16000) }}>
        <Tag tone="bad">Sigues viviendo en España</Tag>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 18 }}>
          <div style={{ flex: 1, padding: 14, borderRadius: 12, border: `1px solid ${LINE}`, textAlign: "center" }}>
            <Glyph k="company" size={36} />
            <b style={{ display: "block", marginTop: 6 }}>SL andorrana</b>
            <small style={{ color: MUTED }}>registrada en Andorra</small>
          </div>
          <b style={{ fontSize: 26, color: BAD, ...pop(inn(t, 6000, 400)) }}>→</b>
          <div style={{ flex: 1, padding: 14, borderRadius: 12, background: "#fdecea", textAlign: "center", ...pop(inn(t, 7000, 500)) }}>
            <b style={{ display: "block", color: "#b3261e", fontSize: 17 }}>Residente en España</b>
            <small style={{ color: "#8a2a22" }}>si se dirige desde aquí</small>
          </div>
        </div>
        <div style={{ marginTop: 16, fontSize: 14.5, lineHeight: 1.5, color: "#3d3950", ...rise(inn(t, 10000, 500), 8) }}>
          <b>Art. 8 de la Ley 27/2014</b> del Impuesto sobre Sociedades: sede de dirección efectiva en España. Y tú sigues tributando en España por toda tu renta.
        </div>
      </div>
      <div style={{ ...panel, left: 660, top: 140, width: 560, padding: 24, ...rise(inn(t, 16000, 500), 16) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>PLAN ANUAL DE CONTROL TRIBUTARIO 2026 · BOE 12-3-2026</small>
        <p style={{ margin: "10px 0 0", fontSize: 16, lineHeight: 1.5 }}>
          «…conductas extremadamente lesivas… relacionadas con la <mark style={{ background: C_SOFT, padding: "0 3px" }}>simulación de la residencia fiscal fuera del territorio español</mark>…»
        </p>
      </div>
      <div style={{ position: "absolute", left: 60, top: 470, width: 1160, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {[
          ["183 días", "al año viviendo allí"],
          ["Dirección", "decides y firmas en Andorra"],
          ["50.000 €", "para la AFA + colchón"],
          ["Tu vida", "casa, médico, cuenta, rutina"],
        ].map(([k, v], i) => (
          <div key={k} style={{ ...panel, position: "relative", padding: "16px 18px", ...pop(inn(t, 21500 + i * 250, 500)) }}>
            <b style={{ fontSize: 22, color: OK }}>✓ {k}</b>
            <div style={{ color: MUTED, fontSize: 14, marginTop: 4 }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 05 · Herramientas ─────────────────────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const JOBS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Trámites oficiales",
    at: 4000,
    pickAt: 6500,
    opts: [
      { k: "gov", name: "tramits.ad", plan: "Gratis · oficial" },
      { k: "doc", name: "BOPA", plan: "Gratis · normas" },
      { k: "doc", name: "CCIS", plan: "Gratis · guías" },
    ],
    reason: "Donde están los formularios y se presenta todo.",
  },
  {
    job: "Gestoría",
    at: 10000,
    pickAt: 13500,
    opts: [
      { k: "company", name: "ProGestió", plan: "Presupuesto" },
      { k: "company", name: "Andorre Gestoria", plan: "Presupuesto" },
      { k: "company", name: "Andorra Solutions", plan: "Presupuesto" },
    ],
    reason: "Publica las tasas oficiales y sus plazos.",
  },
  {
    job: "Banco",
    at: 17000,
    pickAt: 19500,
    opts: [
      { k: "bank", name: "MoraBanc", plan: "Tarifa del banco" },
      { k: "bank", name: "Andbank", plan: "Tarifa del banco" },
      { k: "bank", name: "Creand", plan: "Tarifa del banco" },
    ],
    reason: "Reunión con dos a la vez; el primero que confirme.",
  },
];

function Herramientas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 trabajos · 3 candidatas · <em>elegimos una</em>
      </h2>
      {JOBS.map((j, ji) => (
        <div key={j.job} style={{ ...panel, left: 60 + ji * 395, top: 150, width: 370, height: 450, padding: 18, ...rise(inn(t, j.at - 300, 500), 20), opacity: t < j.at - 300 ? 0.12 : 1 }}>
          <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>TRABAJO {ji + 1}</small>
          <b style={{ display: "block", fontSize: 22, margin: "4px 0 14px" }}>{j.job}</b>
          <div style={{ display: "grid", gap: 10 }}>
            {j.opts.map((o, oi) => {
              const picked = oi === 0 && t >= j.pickAt;
              return (
                <div key={o.name} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 12px", borderRadius: 12, border: `2px solid ${picked ? OK : LINE}`, background: picked ? "#effaf7" : "#fff", opacity: t >= j.pickAt && !picked ? 0.55 : 1, ...rise(inn(t, j.at + oi * 250, 400), 8) }}>
                  <Glyph k={o.k} size={34} />
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ fontSize: 15 }}>{o.name}</b>
                    <br />
                    <small style={{ color: MUTED }}>{o.plan}</small>
                  </span>
                  {picked && <Tag tone="ok">✓</Tag>}
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 16, padding: "12px 14px", borderRadius: 12, background: C_SOFT, color: C_DARK, fontSize: 14, fontWeight: 600, lineHeight: 1.4, ...pop(inn(t, j.pickAt + 300, 500)) }}>{j.reason}</div>
        </div>
      ))}
    </div>
  );
}

// ── 06 · Cuentas y pestañas ───────────────────────────────
function Cuentas({ t }: SceneProps) {
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number; warn?: boolean }[] = [
    { k: "gov", name: "Tràmits del Govern", url: "tramits.ad", plan: "Gratis · oficial", at: 1200 },
    { k: "doc", name: "BOPA", url: "bopa.ad", plan: "Gratis · normas", at: 2600 },
    { k: "cass", name: "CASS · cotizaciones por cuenta propia", url: "cass.ad/cotitzacions-del-treballadors-per-compte-propi", plan: "Gratis · oficial", at: 5200 },
    { k: "company", name: "ProGestió · presupuesto", url: "progestioandorra.com/en/company-formation-andorra", plan: "Presupuesto", at: 9600, warn: true },
    { k: "bank", name: "MoraBanc · Empresas", url: "morabanc.ad/es/empresas", plan: "Pedir reunión", at: 11800, warn: true },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 820, height: 560, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>PREPARACIÓN · ENLACES</small>
        <h3 style={{ margin: "6px 0 16px", fontSize: 28, letterSpacing: "-0.02em" }}>Abre estas pestañas</h3>
        <div style={{ display: "grid", gap: 12 }}>
          {rows.map((r, i) => {
            const done = t > r.at + 800;
            return (
              <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "11px 16px", borderRadius: 14, border: `1px solid ${t >= r.at && t < r.at + 2500 ? "#ffb547" : LINE}`, background: done ? "#f4fbf9" : "#fff", ...rise(inn(t, 300 + i * 200, 400), 10) }}>
                <span style={{ width: 26, height: 26, borderRadius: 8, border: `2px solid ${done ? OK : "#cfcbe3"}`, background: done ? OK : "#fff", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{done ? "✓" : ""}</span>
                <Glyph k={r.k} size={36} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ fontSize: 16 }}>{r.name}</b>
                  <br />
                  <code style={{ fontSize: 12.5, color: C_DARK }}>{r.url}</code>
                </span>
                <Tag tone={r.warn ? "warn" : "ok"}>{r.plan}</Tag>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 910, top: 140, width: 310, padding: 20, ...pop(inn(t, 14500, 500)) }}>
        <b style={{ fontSize: 16 }}>No pagues nada todavía</b>
        <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Primero el plan, después un presupuesto cerrado por escrito. La AFA, lo último y confirmado.</p>
      </div>
      <Cursor
        t={t}
        path={[
          [800, [700, 690]],
          [1200, [560, 222]],
          [2600, [560, 296]],
          [5200, [560, 370]],
          [9600, [560, 444]],
          [11800, [560, 518]],
          [13500, [760, 690]],
        ]}
        clicks={[1300, 2700, 5300, 9700, 11900]}
      />
    </div>
  );
}

// ── 07 · Descargables ─────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "costes-plazos-andorra-sl.xlsx", use: "Costes año 1 y siguientes, impuestos, cronograma y matriz.", at: 3500 },
  { ext: "DOCX", color: "#2b579a", file: "guia-senior-andorra-sl.docx", use: "Requisitos, pasos, banca, riesgos y cuándo no conviene.", at: 5500 },
  { ext: "ZIP", color: "#6d5bd0", file: "documentos-modelo-andorra.zip", use: "Actas, poder, carta al banco, pacto de socios.", at: 7500 },
  { ext: "CSV", color: "#00897b", file: "checklist-documentacion-andorra.csv", use: "Apostillas, traducciones y validez.", at: 9500 },
  { ext: "ICS", color: "#0b57d0", file: "calendario-obligaciones-andorra.ics", use: "Obligaciones del año en tu agenda.", at: 11000 },
  { ext: "CSV", color: "#0b57d0", file: "calendario-obligaciones-andorra.csv", use: "Las mismas fechas, con fuente.", at: 12500 },
  { ext: "MD", color: "#3d3950", file: "prompts-andorra-sl.md", use: "Revisión de documentos y dos reuniones.", at: 14000 },
];

function Descargables({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        El kit: <em>7 archivos</em>
      </h2>
      {KIT.map((f, i) => {
        const on = t >= f.at && t < f.at + 2200;
        const row = i < 4 ? 0 : 1;
        const col = i < 4 ? i : i - 4;
        const x0 = row === 0 ? 40 : 190;
        return (
          <div key={f.file} style={{ ...panel, left: x0 + col * 302, top: 170 + row * 220, width: 285, height: 195, padding: 18, ...pop(inn(t, 600 + i * 200, 500)), ...ring(on) }}>
            <FileIcon ext={f.ext} color={f.color} size={44} />
            <b style={{ display: "block", fontSize: 13.5, wordBreak: "break-all", lineHeight: 1.3, marginTop: 8 }}>{f.file}</b>
            <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.4, color: "#3d3950" }}>{f.use}</p>
          </div>
        );
      })}
    </div>
  );
}

// ── 08 · El mapa ──────────────────────────────────────────
const PIEZAS = [
  { n: 1, k: "Inversión extranjera", s: "autorización previa", at: 4500 },
  { n: 2, k: "Reserva de cupo", s: "residencia por cuenta propia", at: 7500 },
  { n: 3, k: "La SL", s: "notaría + Registre de Societats", at: 10500 },
  { n: 4, k: "Comerç", s: "licencia del Comú", at: 12500 },
  { n: 5, k: "Residencia", s: "por cuenta propia", at: 14500 },
];

function Mapa({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        5 piezas · <em>el orden importa</em>
      </h2>
      {PIEZAS.map((p, i) => {
        const on = t >= p.at;
        return (
          <div key={p.k}>
            <div style={{ ...panel, left: 50 + i * 240, top: 200, width: 210, height: 170, padding: 18, ...pop(inn(t, p.at, 500)), ...ring(t >= p.at && t < p.at + 2500) }}>
              <span style={{ width: 40, height: 40, borderRadius: "50%", background: on ? C : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 20 }}>{p.n}</span>
              <b style={{ display: "block", fontSize: 19, marginTop: 12, lineHeight: 1.2 }}>{p.k}</b>
              <small style={{ color: MUTED, fontSize: 13.5 }}>{p.s}</small>
            </div>
            {i < 4 && <b style={{ position: "absolute", left: 50 + i * 240 + 214, top: 268, fontSize: 24, color: "#ffb547", opacity: inn(t, PIEZAS[i + 1].at, 300) }}>→</b>}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 50, top: 400, width: 1170, display: "flex", gap: 20, ...rise(inn(t, 16500, 500), 16) }}>
        <div style={{ ...panel, position: "relative", flex: 1, padding: "16px 20px", display: "flex", gap: 14, alignItems: "center" }}>
          <Glyph k="cass" size={40} />
          <div>
            <b style={{ fontSize: 17 }}>CASS</b>
            <div style={{ color: MUTED, fontSize: 14 }}>Alta como cuenta propia: 30 días desde la inscripción de la SL</div>
          </div>
        </div>
        <div style={{ ...panel, position: "relative", flex: 1, padding: "16px 20px", display: "flex", gap: 14, alignItems: "center" }}>
          <Glyph k="aeat" size={40} />
          <div>
            <b style={{ fontSize: 17 }}>Salir de España</b>
            <div style={{ color: MUTED, fontSize: 14 }}>Modelo 030, 183 días y pruebas de tu vida allí</div>
          </div>
        </div>
      </div>
      <Turn t={t} at={21000} min={3} />
    </div>
  );
}

// ── 09 · Inversión extranjera ─────────────────────────────
function Inversion({ t }: SceneProps) {
  const fields = [
    { k: "Inversor", v: "Iker Azcona · pasaporte español", at: 4200 },
    { k: "Operación", v: "Constitución de SL · 100 % del capital", at: 5600 },
    { k: "Denominación", v: CASO.sociedad, at: 6800 },
    { k: "Actividad", v: "Consultoría de analítica de datos", at: 7800 },
  ];
  const day = Math.round(track01(t, 9500, 15000) * 60);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={40} w={700} h={600} url="www.tramits.ad › Inversió estrangera › Autorització prèvia">
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK }}>
          <div style={{ padding: "14px 22px", background: GOV, color: "#fff", display: "flex", alignItems: "center", gap: 10 }}>
            <Glyph k="gov" size={26} />
            <b>Govern d&apos;Andorra · Tràmits</b>
          </div>
          <div style={{ padding: "18px 24px" }}>
            <b style={{ fontSize: 20 }}>Sol·licitud d&apos;autorització prèvia d&apos;inversió estrangera</b>
            <div style={{ color: MUTED, fontSize: 13, marginTop: 4 }}>Format electrònic · adjunta tots els documents requerits</div>
            <div style={{ display: "grid", gap: 12, marginTop: 18 }}>
              {fields.map((f) => (
                <label key={f.k} style={{ display: "grid", gap: 4, fontSize: 13, color: MUTED, fontWeight: 700 }}>
                  {f.k}
                  <span style={{ padding: "9px 12px", borderRadius: 8, border: `1px solid ${t >= f.at && t < f.at + 1400 ? C : LINE}`, color: INK, fontWeight: 600, fontSize: 14, minHeight: 20 }}>
                    {typed(f.v, t, f.at, 40)}
                    {t >= f.at && t < f.at + 1200 && <Caret t={t} />}
                  </span>
                </label>
              ))}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", ...rise(inn(t, 8600, 400), 6) }}>
                {["Passaport.pdf", "Pla de negoci.pdf", "Origen dels fons.pdf"].map((x) => (
                  <Tag key={x} tone="info">📎 {x}</Tag>
                ))}
              </div>
              <span style={{ justifySelf: "start", padding: "10px 22px", borderRadius: 10, background: t > 9300 ? OK : GOV, color: "#fff", fontWeight: 700 }}>{t > 9300 ? "✓ Presentada · 11/01/2027" : "Presentar"}</span>
            </div>
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 790, top: 60, width: 440, padding: 22, ...rise(inn(t, 9500, 500), 16) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>REGLAMENT DE 9-4-2025 · BOPA 16-4-2025</small>
        <b style={{ display: "block", fontSize: 20, marginTop: 6 }}>2 meses para resolver</b>
        <div style={{ position: "relative", height: 46, marginTop: 14 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 16, height: 12, borderRadius: 6, background: "#eef0f4" }} />
          <div style={{ position: "absolute", left: 0, top: 16, height: 12, borderRadius: 6, background: day > 50 ? BAD : C, width: `${(day / 60) * 100}%` }} />
          <small style={{ position: "absolute", right: 0, top: 32, color: MUTED }}>día 60</small>
          <small style={{ position: "absolute", left: 0, top: 32, color: MUTED }}>día {day}</small>
        </div>
        <div style={{ marginTop: 14, padding: "10px 12px", borderRadius: 10, background: "#fdecea", color: "#b3261e", fontWeight: 700, fontSize: 14, ...pop(inn(t, 12000, 400)) }}>Sin respuesta = denegada</div>
      </div>
      <div style={{ ...panel, left: 790, top: 330, width: 440, padding: 20, ...rise(inn(t, 15500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Requerimiento de documentos</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, color: "#3d3950", lineHeight: 1.45 }}>10 días hábiles para aportarlos. Mientras tanto, el plazo de 2 meses se suspende.</p>
      </div>
      <div style={{ ...panel, left: 790, top: 470, width: 440, padding: 20, ...rise(inn(t, 21000, 500), 16), ...ring(t > 21000) }}>
        <b style={{ fontSize: 16 }}>Autorizada → 6 meses para formalizar</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, color: "#3d3950", lineHeight: 1.45 }}>Prórroga posible una sola vez, hasta 3 meses. Después, caduca.</p>
      </div>
      <Cursor t={t} path={[[8800, [400, 540]], [9200, [160, 548]], [10200, [400, 680]]]} clicks={[9250]} />
    </div>
  );
}

// ── 10 · Reserva de cupo ──────────────────────────────────
function Cupo({ t }: SceneProps) {
  const used = count(t, 4500, 8500, 0, 128);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        El paso que <em>más se olvida</em>: el cupo
      </h2>
      <div style={{ ...panel, left: 60, top: 150, width: 560, padding: 26, ...rise(inn(t, 4000, 500), 16) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>CUPO 2026 · RESIDENCIA Y TRABAJO POR CUENTA PROPIA</small>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 10 }}>
          <b style={{ fontSize: 64, letterSpacing: "-0.03em" }}>200</b>
          <span style={{ color: MUTED, fontSize: 16 }}>autorizaciones como máximo</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(20, 1fr)", gap: 4, marginTop: 14 }}>
          {Array.from({ length: 200 }, (_, i) => (
            <i key={i} style={{ height: 10, borderRadius: 3, background: i < used ? "#cfcbe3" : C }} />
          ))}
        </div>
        <p style={{ margin: "14px 0 0", fontSize: 14, color: "#3d3950", lineHeight: 1.45 }}>Número fijo por modalidad: si la tuya se agota, no se usa el sobrante de otra. <small style={{ color: MUTED }}>(Ilustrativo: el Govern no publica cuántas quedan.)</small></p>
      </div>
      <div style={{ ...panel, left: 660, top: 150, width: 560, padding: 26, ...rise(inn(t, 10000, 500), 16), ...ring(t > 10000 && t < 14500) }}>
        <b style={{ fontSize: 20 }}>La reserva te da 6 meses</b>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6, marginTop: 16 }}>
          {["Ene", "Feb", "Mar", "Abr", "May", "Jun"].map((m, i) => (
            <div key={m} style={{ padding: "12px 0", textAlign: "center", borderRadius: 10, background: i <= Math.floor(prog(t, 10500, 13500) * 5.99) ? C_SOFT : "#f6f6f8", color: C_DARK, fontWeight: 800 }}>
              {m}
            </div>
          ))}
        </div>
        <p style={{ margin: "14px 0 0", fontSize: 14, color: "#3d3950", lineHeight: 1.45 }}>En ese plazo: solicitud, alojamiento, inversión autorizada, SL constituida, cargo de administración y AFA. Si no, queda sin efecto.</p>
      </div>
      <div style={{ position: "absolute", left: 60, top: 470, width: 1160, padding: "18px 24px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 21, ...pop(inn(t, 14500, 500)) }}>Mismo día: inversión extranjera y reserva de cupo.</div>
      <Turn t={t} at={18000} min={5} />
    </div>
  );
}

// ── 11 · Apostillas ───────────────────────────────────────
const DOCS = [
  { k: "Antecedentes penales (España)", s: "Menos de 3 meses · apostilla", days: 90, at: 3500 },
  { k: "Antecedentes de otros países donde viviste", s: "Menos de 3 meses · apostilla", days: 90, at: 5500 },
  { k: "Certificado de estado civil", s: "Apostilla", days: 0, at: 10000 },
  { k: "Pasaporte o DNI (UE) + copia", s: "Vigente", days: 0, at: 14500 },
  { k: "Foto 35 × 45 mm", s: "De menos de 6 meses", days: 180, at: 15500 },
];

function Apostillas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        Los papeles que <em>retrasan semanas</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 140, width: 760, padding: 22, ...rise(inn(t, 2000, 500), 16) }}>
        {DOCS.map((d) => {
          const stamp = t > d.at + 1200 && d.s.includes("apostilla");
          return (
            <div key={d.k} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 6px", borderBottom: `1px solid ${LINE}`, ...rise(inn(t, d.at, 400), 8) }}>
              <Glyph k="doc" size={32} />
              <span style={{ flex: 1 }}>
                <b style={{ fontSize: 15.5 }}>{d.k}</b>
                <br />
                <small style={{ color: MUTED }}>{d.s}</small>
              </span>
              {d.days > 0 && (
                <span style={{ width: 120 }}>
                  <span style={{ display: "block", height: 8, borderRadius: 4, background: "#eef0f4", overflow: "hidden" }}>
                    <i style={{ display: "block", height: "100%", width: `${100 - prog(t, d.at, d.at + 6000) * 60}%`, background: d.days === 90 ? BAD : OK }} />
                  </span>
                  <small style={{ color: MUTED }}>caduca a los {d.days} días</small>
                </span>
              )}
              {stamp && (
                <span style={{ padding: "4px 10px", border: `2px solid ${C}`, color: C, borderRadius: 6, fontWeight: 800, fontSize: 12, transform: "rotate(-8deg)", ...pop(inn(t, d.at + 1200, 400)) }}>APOSTILLA</span>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ ...panel, left: 860, top: 140, width: 360, padding: 22, ...pop(inn(t, 10000, 500)) }}>
        <b style={{ fontSize: 17 }}>Documento extranjero</b>
        <p style={{ margin: "8px 0 0", fontSize: 14.5, color: "#3d3950", lineHeight: 1.45 }}>Con la apostilla del Convenio de La Haya o legalizado (Reglamento del Servei d&apos;Immigració).</p>
      </div>
      <div style={{ ...panel, left: 860, top: 330, width: 360, padding: 22, background: C_SOFT, ...pop(inn(t, 18500, 500)) }}>
        <b style={{ fontSize: 17, color: C_DARK }}>El orden</b>
        <p style={{ margin: "8px 0 0", fontSize: 14.5, color: "#5c4a1e", lineHeight: 1.45 }}>Primero lo que no caduca. Los antecedentes, cuando tengas fecha para presentar.</p>
      </div>
    </div>
  );
}

// ── 12 · Constitución ─────────────────────────────────────
function Constitucion({ t }: SceneProps) {
  const fees = [
    { k: "Reserva de denominación", v: 5.69, at: 3000 },
    { k: "Inscripción de la SL", v: 1016.67, at: 5500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 620, height: 600, padding: "30px 40px", fontFamily: "Georgia, serif", ...rise(inn(t, 0, 500), 20) }}>
        <small style={{ fontFamily: "inherit", color: MUTED, letterSpacing: ".12em" }}>MODELO · BORRADOR PARA REVISIÓN NOTARIAL</small>
        <h3 style={{ margin: "10px 0 18px", fontSize: 24 }}>Escritura de constitución</h3>
        {[
          { k: "Denominación", v: CASO.sociedad, at: 2000 },
          { k: "Forma", v: "Societat de responsabilitat limitada", at: 3500 },
          { k: "Capital social", v: "3.000 € · íntegramente desembolsado", at: 14000 },
          { k: "Socio único", v: "Iker Azcona · 100 % de las participaciones", at: 19500 },
          { k: "Administración", v: "Administrador único: Iker Azcona", at: 20800 },
          { k: "Domicilio", v: "Escaldes-Engordany (Andorra)", at: 22000 },
        ].map((r) => (
          <div key={r.k} style={{ display: "flex", gap: 14, padding: "10px 0", borderBottom: "1px dashed #ddd", fontSize: 16, ...rise(inn(t, r.at, 400), 6), background: t >= r.at && t < r.at + 1500 ? "#fffaf0" : undefined }}>
            <span style={{ width: 150, color: MUTED }}>{r.k}</span>
            <b>{typed(r.v, t, r.at, 45)}</b>
          </div>
        ))}
      </div>
      {fees.map((f, i) => (
        <div key={f.k} style={{ ...panel, left: 720, top: 70 + i * 120, width: 500, padding: "18px 22px", display: "flex", alignItems: "center", gap: 14, ...rise(inn(t, f.at, 500), 14), ...ring(t >= f.at && t < f.at + 3000) }}>
          <Glyph k="gov" size={36} />
          <span style={{ flex: 1 }}>
            <b style={{ fontSize: 16 }}>{f.k}</b>
            <br />
            <small style={{ color: MUTED }}>Tasa oficial · tabla publicada por ProGestió</small>
          </span>
          <b style={{ fontSize: 24 }}>{eur(f.v)}</b>
        </div>
      ))}
      <div style={{ ...panel, left: 720, top: 320, width: 500, padding: "16px 22px", background: "#fff8e6", border: "1px solid #f5d38a", ...pop(inn(t, 9000, 500)) }}>
        <b style={{ color: "#8a5a00" }}>Confírmalas el día que presentes.</b> <span style={{ color: "#5c4a1e" }}>ProGestió las comprobó en agosto de 2026.</span>
      </div>
      <div style={{ ...panel, left: 720, top: 430, width: 500, padding: "18px 22px", ...rise(inn(t, 14000, 500), 14) }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <b style={{ fontSize: 40 }}>3.000 €</b>
          <span style={{ color: MUTED }}>capital mínimo de la SL</span>
        </div>
        <div style={{ marginTop: 6, color: OK, fontWeight: 700 }}>No es un gasto: se queda en la sociedad.</div>
      </div>
    </div>
  );
}

// ── 13 · Banco ────────────────────────────────────────────
function Banco({ t }: SceneProps) {
  const body = `Buenos días:

Soy Iker Azcona y voy a constituir Pirineu Data SL en Escaldes-Engordany (consultoría de analítica de datos para empresas de la UE).

Solicito una reunión para abrir la cuenta de la sociedad y depositar el capital de 3.000 €, y les adjunto:
· Plan de negocio y previsión del primer año
· Origen de los fondos (extractos de los últimos 12 meses)
· Tres contratos con clientes y mi currículum

Quedo a su disposición.`;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={40} w={760} h={600} url="mail.google.com · Mensaje nuevo">
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#1f1f1f", fontSize: 13.5, display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "10px 18px", background: "#f2f6fc", fontWeight: 700 }}>Mensaje nuevo</div>
          <div style={{ padding: "8px 18px", borderBottom: "1px solid #eee" }}>
            <span style={{ color: "#5f6368" }}>Para </span>empresas@banco (MoraBanc, Andbank)
          </div>
          <div style={{ padding: "8px 18px", borderBottom: "1px solid #eee", fontWeight: 600 }}>Apertura de cuenta para SL en constitución · Pirineu Data SL</div>
          <div style={{ flex: 1, padding: "12px 18px", whiteSpace: "pre-wrap", lineHeight: 1.5 }}>
            {typed(body, t, 1500, 70)}
            {t > 1500 && t < 9800 && <Caret t={t} />}
          </div>
          <div style={{ padding: "8px 18px", display: "flex", gap: 8, flexWrap: "wrap", ...rise(inn(t, 11500, 400), 6) }}>
            {["carta-banco.docx", "plan-negocio.pdf", "origen-fondos.pdf", "contratos-clientes.pdf"].map((x) => (
              <Tag key={x} tone="info">📎 {x}</Tag>
            ))}
          </div>
          <div style={{ padding: "10px 18px" }}>
            <span style={{ padding: "9px 22px", borderRadius: 999, background: t > 16500 ? OK : "#0b57d0", color: "#fff", fontWeight: 700 }}>{t > 16500 ? "✓ Enviado a 2 bancos" : "Enviar"}</span>
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 60, width: 380, padding: 22, ...rise(inn(t, 0, 500), 14) }}>
        <b style={{ fontSize: 17 }}>Por qué el banco va antes</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12, fontSize: 14 }}>
          {["Banco: certificado de depósito", "Notaría: escritura", "Registre de Societats", "Inmigración"].map((x, i) => (
            <div key={x} style={{ display: "flex", gap: 10, alignItems: "center", ...rise(inn(t, 600 + i * 400, 400), 6) }}>
              <span style={{ width: 24, height: 24, borderRadius: "50%", background: i === 0 ? C : "#e6e4ee", color: i === 0 ? "#fff" : INK, display: "grid", placeItems: "center", fontWeight: 800, fontSize: 12 }}>{i + 1}</span>
              {x}
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 850, top: 300, width: 380, padding: 22, ...rise(inn(t, 5500, 500), 14) }}>
        <b style={{ fontSize: 17 }}>Lo que piden</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, color: "#3d3950", lineHeight: 1.45 }}>Origen de los fondos, actividad real, clientes, y quién es el titular real. Llévalo todo en un PDF.</p>
      </div>
      <div style={{ ...panel, left: 850, top: 470, width: 380, padding: 22, background: C_SOFT, ...pop(inn(t, 17000, 500)) }}>
        <b style={{ color: C_DARK, fontSize: 16 }}>Dos bancos a la vez.</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, color: "#5c4a1e" }}>Si uno tarda, el otro sigue. Te quedas con el que confirme por escrito.</p>
      </div>
      <Cursor t={t} path={[[15500, [500, 680]], [16300, [140, 616]], [17500, [400, 690]]]} clicks={[16400]} />
    </div>
  );
}

// ── 14 · Comerç ───────────────────────────────────────────
function Comerc({ t }: SceneProps) {
  const W0 = 1000;
  const at = (m: number) => 90 + (m / 18) * W0;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        El <em>comerç</em>: la licencia del Comú
      </h2>
      <div style={{ ...panel, left: 50, top: 170, width: 1180, height: 300, ...rise(inn(t, 1500, 500), 16) }}>
        <div style={{ position: "absolute", left: 90, right: 90, top: 140, height: 6, borderRadius: 3, background: "#eef0f4" }} />
        <div style={{ position: "absolute", left: 90, top: 140, height: 6, borderRadius: 3, background: C, width: (at(18) - 90) * inn(t, 4000, 12000) }} />
        {[
          { m: 0, k: "Solicitud de inmigración", s: "Día 0", at: 4000 },
          { m: 0.7, k: "Comerç inscrito", s: "2–3 semanas (ProGestió)", at: 10500, up: true },
          { m: 3, k: "Límite para acreditarlo", s: "3 meses", at: 7000 },
          { m: 18, k: "Actividad efectiva", s: "Cuentas y balance · 18 meses", at: 15500 },
        ].map((p) => (
          <div key={p.k} style={{ position: "absolute", left: at(p.m) - 9, top: 132, opacity: inn(t, p.at, 400) }}>
            <i style={{ display: "block", width: 22, height: 22, borderRadius: "50%", background: p.m === 3 ? BAD : C, border: "3px solid #fff", boxShadow: "0 2px 6px rgba(0,0,0,.2)" }} />
            <div style={{ position: "absolute", top: p.up ? -86 : 34, left: p.m === 18 ? -200 : -20, width: 220, textAlign: p.m === 18 ? "right" : "left" }}>
              <b style={{ fontSize: 15.5 }}>{p.k}</b>
              <div style={{ color: MUTED, fontSize: 13.5 }}>{p.s}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 50, top: 500, width: 1180, display: "flex", gap: 18 }}>
        {[
          ["Local o domicilio", "El Comú revisa dónde ejerces la actividad."],
          ["Actividad en el objeto social", "Lo que pone la licencia, lo que haces."],
          ["Impuesto de radicación", "Cada Comú lo cobra cada año: confírmalo."],
        ].map(([k, v], i) => (
          <div key={k} style={{ ...panel, position: "relative", flex: 1, padding: "16px 20px", ...pop(inn(t, 16000 + i * 400, 500)) }}>
            <b style={{ fontSize: 16 }}>{k}</b>
            <div style={{ color: MUTED, fontSize: 14, marginTop: 4 }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 15 · Residencia por cuenta propia ────────────────────
const REQ = [
  { k: "Participación de más del 34 %", v: "Iker: 100 %", at: 4000 },
  { k: "Cargo en el órgano de administración", v: "Administrador único con dirección efectiva", at: 6500 },
  { k: "Alojamiento acreditado", v: "Contrato de alquiler + habitabilidad", at: 10000 },
  { k: "Inversión autorizada y SL constituida", v: "Justificantes", at: 12500 },
  { k: "50.000 € en la AFA", v: "Justificante del depósito", at: 15000 },
];

function Residencia({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 700, height: 600, padding: "26px 30px", ...rise(inn(t, 0, 500), 20) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>EXPEDIENTE · RESIDENCIA Y TRABAJO POR CUENTA PROPIA</small>
        <h3 style={{ margin: "6px 0 18px", fontSize: 26 }}>Inversión extranjera</h3>
        <div style={{ display: "grid", gap: 12 }}>
          {REQ.map((r) => {
            const ok = t > r.at + 1500;
            return (
              <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 14, border: `1px solid ${t >= r.at && t < r.at + 2500 ? "#ffb547" : LINE}`, background: ok ? "#f4fbf9" : "#fff", ...rise(inn(t, r.at, 400), 10) }}>
                <span style={{ width: 30, height: 30, borderRadius: 9, background: ok ? OK : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{ok ? "✓" : ""}</span>
                <span style={{ flex: 1 }}>
                  <b style={{ fontSize: 16 }}>{r.k}</b>
                  <br />
                  <small style={{ color: MUTED, fontSize: 13.5 }}>{r.v}</small>
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 800, top: 50, width: 420, padding: 22, ...rise(inn(t, 2000, 500), 14) }}>
        <b style={{ fontSize: 17 }}>Requisito de estancia</b>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 8 }}>
          <b style={{ fontSize: 44, color: C_DARK }}>183</b>
          <span style={{ color: MUTED }}>días al año en Andorra</span>
        </div>
        <small style={{ color: MUTED }}>Llei 10/2018, de modificación de la Llei qualificada d&apos;immigració</small>
      </div>
      <div style={{ ...panel, left: 800, top: 250, width: 420, padding: 22, background: "#fff8e6", border: "1px solid #f5d38a", ...pop(inn(t, 15000, 500)) }}>
        <b style={{ color: "#8a5a00", fontSize: 17 }}>⚠ La AFA: confírmalo antes de pagar</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, color: "#5c4a1e", lineHeight: 1.45 }}>La ficha oficial pide 50.000 € «no remunerats». Desde la Llei 2/2026, varias fuentes dicen que es definitivo y no reembolsable. Pregúntalo por escrito al Servei d&apos;Immigració.</p>
      </div>
      <Turn t={t} at={21500} min={5} />
    </div>
  );
}

// ── 16 · CASS ─────────────────────────────────────────────
function Cass({ t }: SceneProps) {
  const H0 = 300;
  const scale = H0 / 600;
  const bar = (v: number, at: number) => v * scale * inn(t, at, 1000);
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        CASS por cuenta propia · <em>cifras 2026</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 150, width: 700, height: 470, padding: 26, ...rise(inn(t, 1500, 500), 16) }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 90, height: 360, paddingLeft: 60, borderBottom: `2px solid ${LINE}` }}>
          <div style={{ textAlign: "center", width: 160 }}>
            <b style={{ fontSize: 20 }}>{eur(CASS.mensual1 * inn(t, 3500, 12000))}</b>
            <div style={{ display: "flex", flexDirection: "column-reverse", marginTop: 8 }}>
              <i style={{ height: bar(CASS.cuota25, 3500), background: C, borderRadius: "0 0 6px 6px" }} />
              <i style={{ height: bar(CASS.complemento, 9500), background: "#f59e0b", borderRadius: "6px 6px 0 0" }} />
            </div>
          </div>
          <div style={{ textAlign: "center", width: 160 }}>
            <b style={{ fontSize: 20 }}>{eur(CASS.cuota100 * inn(t, 15500, 1500))}</b>
            <i style={{ display: "block", height: bar(CASS.cuota100, 15500), background: C_DARK, borderRadius: 6, marginTop: 8 }} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 90, paddingLeft: 60, marginTop: 10, fontWeight: 700, fontSize: 14 }}>
          <span style={{ width: 160, textAlign: "center" }}>Año 1 · base 25 %</span>
          <span style={{ width: 160, textAlign: "center" }}>Año 2 · base 100 %</span>
        </div>
      </div>
      <div style={{ ...panel, left: 800, top: 150, width: 420, padding: 20, ...rise(inn(t, 3500, 500), 14), ...ring(t > 3500 && t < 9500) }}>
        <b style={{ fontSize: 16 }}>Base 25 %: {eur(CASS.base25)}</b>
        <div style={{ color: MUTED, fontSize: 14, marginTop: 4 }}>Cuota del 22 %: {eur(CASS.cuota25)}/mes · formulario CASS-0178</div>
      </div>
      <div style={{ ...panel, left: 800, top: 270, width: 420, padding: 20, ...rise(inn(t, 9500, 500), 14), ...ring(t > 9500 && t < 15500) }}>
        <b style={{ fontSize: 16 }}>Complemento art. 99: {eur(CASS.complemento)}/mes</b>
        <div style={{ color: MUTED, fontSize: 14, marginTop: 4 }}>10 % de (salario mínimo {eur(CASS.smi)} − base). Sin él, no tienes la branca general. CASS-0187.</div>
      </div>
      <div style={{ ...panel, left: 800, top: 410, width: 420, padding: 20, ...rise(inn(t, 15500, 500), 14), ...ring(t > 15500 && t < 21500) }}>
        <b style={{ fontSize: 16 }}>Base 100 %: {eur(CASS.base100)}</b>
        <div style={{ color: MUTED, fontSize: 14, marginTop: 4 }}>Cuota del 22 %: {eur(CASS.cuota100)}/mes. Pago del 1 al 15 del mes siguiente.</div>
      </div>
      <div style={{ ...panel, left: 800, top: 545, width: 420, padding: "12px 20px", background: "#fff8e6", border: "1px solid #f5d38a", ...pop(inn(t, 21500, 400)) }}>
        <b style={{ color: "#8a5a00" }}>Fuente: cass.ad (2026).</b> <span style={{ color: "#5c4a1e" }}>Cambian cada año.</span>
      </div>
    </div>
  );
}

// ── 17 · Impuestos ────────────────────────────────────────
function Impuestos({ t }: SceneProps) {
  const cell = t < 9000 ? "C7" : t < 19500 ? "C8" : "C11";
  const fx = t < 9000 ? "=C6*10%" : t < 19500 ? "=MAX(0;MIN(C5;40000)-24000)*5%+MAX(0;C5-40000)*10%" : "=4,5%";
  const rows: [string, ReactNode, boolean?][] = [
    ["Facturación (Supuestos)", `${es(CASO.facturacion)} €`, true],
    ["Gastos operativos", `${es(CASO.gastos)} €`, true],
    ["Salario de Iker", `${es(CASO.salario)} €`, true],
    ["Beneficio de la SL", `${es(IMPUESTOS.beneficio)} €`],
    ["IS 10 %", <b key="is" style={{ color: C_DARK }}>{es(count(t, 4000, 6500, 0, IMPUESTOS.is))} €</b>],
    ["IRPF de Iker (aprox.)", <b key="ir" style={{ color: C_DARK }}>{es(count(t, 15000, 16500, 0, IMPUESTOS.irpf))} €</b>],
    ["Total impuestos del año", <b key="tt">{t > 17000 ? `${es(IMPUESTOS.total)} €` : "…"}</b>],
    ["", ""],
    ["IGI tipo general", "4,5 %"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 40, top: 40, width: 760, height: 620, overflow: "hidden", ...rise(inn(t, 0, 500), 20) }}>
        <SheetShell file="costes-plazos-andorra-sl.xlsx" tabs={TABS} active="Impuestos" cell={cell} formula={fx}>
          <div style={{ display: "grid", gridTemplateColumns: "40px 1fr 200px" }}>
            {rows.map(([k, v, input], i) => (
              <div key={i} style={{ display: "contents" }}>
                <span style={{ height: 34, display: "grid", placeItems: "center", color: "#9a96ad", background: "#faf9fd", borderBottom: `1px solid ${LINE}` }}>{i + 3}</span>
                <span style={{ height: 34, display: "flex", alignItems: "center", padding: "0 12px", borderBottom: `1px solid ${LINE}`, fontSize: 14 }}>{k}</span>
                <span style={{ height: 34, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 12px", borderBottom: `1px solid ${LINE}`, fontSize: 14, fontWeight: 700, background: input ? INPUT_BG : k ? CALC_BG : "#fff", boxShadow: (i === 4 && t < 9000 && t > 3500) || (i === 5 && t >= 9000 && t < 19500) ? "inset 0 0 0 2px #e08a00" : undefined }}>
                  {v}
                </span>
              </div>
            ))}
          </div>
        </SheetShell>
      </div>
      <div style={{ ...panel, left: 830, top: 40, width: 400, padding: 22, ...rise(inn(t, 9000, 500), 14) }}>
        <b style={{ fontSize: 17 }}>IRPF andorrano por tramos</b>
        <div style={{ marginTop: 14, display: "grid", gap: 8 }}>
          {[
            { k: "0 – 24.000 €", v: "0 %", w: 60, c: "#cfe8df" },
            { k: "24.000 – 40.000 €", v: "5 % efectivo", w: 40, c: "#f59e0b" },
            { k: "Más de 40.000 €", v: "10 %", w: 50, c: C_DARK },
          ].map((r, i) => (
            <div key={r.k} style={{ ...rise(inn(t, 9500 + i * 700, 400), 6) }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}>
                <span>{r.k}</span>
                <b>{r.v}</b>
              </div>
              <i style={{ display: "block", height: 10, width: `${r.w}%`, borderRadius: 5, background: r.c, marginTop: 4 }} />
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Tipo del 10 % con mínimo exento y bonificación del 50 % entre 24.000 y 40.000 € (Llei 5/2014). Aproximado: sin deducciones.</small>
      </div>
      <div style={{ ...panel, left: 830, top: 360, width: 400, padding: 22, ...rise(inn(t, 19500, 500), 14) }}>
        <b style={{ fontSize: 17 }}>IGI 4,5 %</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, color: "#3d3950", lineHeight: 1.45 }}>El IVA andorrano. Si facturas a empresas de fuera, pregunta a tu gestoría dónde se localiza tu servicio.</p>
      </div>
      <Turn t={t} at={24500} min={6} />
    </div>
  );
}

// ── 18 · El coste anual ───────────────────────────────────
function CosteAnual({ t }: SceneProps) {
  const y1 = UNICOS_TOTAL + RECURRENTES.totalAno1;
  const max = 11000;
  const H0 = 340;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        La foto <em>completa</em> del dinero
      </h2>
      <div style={{ ...panel, left: 60, top: 150, width: 680, height: 480, padding: 26, ...rise(inn(t, 1500, 500), 16) }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 120, height: 390, paddingLeft: 80 }}>
          <div style={{ width: 170, textAlign: "center" }}>
            <b style={{ fontSize: 22 }}>{eur(y1 * inn(t, 3500, 6000))}</b>
            <div style={{ display: "flex", flexDirection: "column-reverse", marginTop: 8 }}>
              <i style={{ height: (UNICOS_TOTAL / max) * H0 * inn(t, 3500, 1500), background: C, borderRadius: "0 0 6px 6px" }} />
              <i style={{ height: (RECURRENTES.totalAno1 / max) * H0 * inn(t, 6500, 1500), background: "#f59e0b", borderRadius: "6px 6px 0 0" }} />
            </div>
            <b style={{ display: "block", marginTop: 10 }}>Año 1</b>
          </div>
          <div style={{ width: 170, textAlign: "center" }}>
            <b style={{ fontSize: 22 }}>{eur(RECURRENTES.totalSiguientes * inn(t, 9500, 1500))}</b>
            <i style={{ display: "block", height: (RECURRENTES.totalSiguientes / max) * H0 * inn(t, 9500, 1500), background: C_DARK, borderRadius: 6, marginTop: 8 }} />
            <b style={{ display: "block", marginTop: 10 }}>Año 2 y siguientes</b>
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 780, top: 150, width: 440, padding: 22, ...rise(inn(t, 3500, 500), 14) }}>
        <div style={{ display: "grid", gap: 8, fontSize: 14 }}>
          <span><i style={{ display: "inline-block", width: 12, height: 12, borderRadius: 3, background: C, marginRight: 8 }} />Puesta en marcha: <b>{eur(UNICOS_TOTAL)}</b></span>
          <span><i style={{ display: "inline-block", width: 12, height: 12, borderRadius: 3, background: "#f59e0b", marginRight: 8 }} />Funcionamiento año 1: <b>{eur(RECURRENTES.totalAno1)}</b></span>
          <span><i style={{ display: "inline-block", width: 12, height: 12, borderRadius: 3, background: C_DARK, marginRight: 8 }} />Años siguientes: <b>{eur(RECURRENTES.totalSiguientes)}</b></span>
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Sin vivienda ni impuestos. Con supuestos del caso marcados en la hoja.</small>
      </div>
      <div style={{ ...panel, left: 780, top: 340, width: 440, padding: 22, background: C_SOFT, ...pop(inn(t, 15000, 500)) }}>
        <b style={{ color: C_DARK, fontSize: 17 }}>Caja aparte</b>
        <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
          <span style={{ flex: 1, padding: 12, borderRadius: 12, background: "#fff", textAlign: "center" }}>
            <b style={{ fontSize: 24 }}>3.000 €</b>
            <br />
            <small style={{ color: MUTED }}>capital</small>
          </span>
          <span style={{ flex: 1, padding: 12, borderRadius: 12, background: "#fff", textAlign: "center" }}>
            <b style={{ fontSize: 24 }}>50.000 €</b>
            <br />
            <small style={{ color: MUTED }}>AFA</small>
          </span>
        </div>
      </div>
    </div>
  );
}

// ── 19 · Salir de España ──────────────────────────────────
const LISTA_JNC = ["Anguila", "Bahréin", "Bermudas", "Fiji", "Guam", "Guernsey", "Isla de Man", "Islas Caimán", "Islas Malvinas", "Islas Marianas", "Islas Salomón", "Islas Turcas y Caicos", "Islas Vírgenes Británicas", "Islas Vírgenes (EE. UU.)", "Jersey", "Palaos", "Samoa Americana", "Vanuatu"];

function Espana({ t }: SceneProps) {
  const q = typed("Andorra", t, 3500, 10);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 40, width: 560, height: 620, padding: 22, ...rise(inn(t, 0, 500), 20) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>ORDEN HFP/115/2023 · MODIFICADA POR ORDEN HAC/649/2026</small>
        <b style={{ display: "block", fontSize: 19, margin: "6px 0 12px" }}>Jurisdicciones no cooperativas</b>
        <div style={{ padding: "9px 14px", borderRadius: 10, border: `2px solid ${C}`, fontSize: 15, fontWeight: 600 }}>
          ⌕ {q}
          {t > 3500 && t < 5000 && <Caret t={t} />}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 14px", marginTop: 12, fontSize: 13.5, color: MUTED }}>
          {LISTA_JNC.map((x) => (
            <span key={x} style={{ opacity: t > 5200 ? 0.45 : 1 }}>{x}</span>
          ))}
          <span style={{ opacity: t > 5200 ? 0.45 : 1 }}>Rusia (régimen de holdings, desde el 28-12-2026)</span>
        </div>
        <div style={{ marginTop: 14, padding: "12px 14px", borderRadius: 12, background: "#e7f6f3", color: "#0b7a6b", fontWeight: 800, ...pop(inn(t, 5600, 400)) }}>Andorra: 0 resultados · no está en la lista</div>
        <small style={{ display: "block", marginTop: 8, color: MUTED, ...rise(inn(t, 7000, 400), 6) }}>No aplica la regla de los 5 años del art. 8.2 LIRPF.</small>
      </div>
      <div style={{ ...panel, left: 650, top: 40, width: 580, padding: 22, ...rise(inn(t, 10000, 500), 16) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>CONVENIO ESPAÑA–ANDORRA · BOE 7-12-2015</small>
        <b style={{ display: "block", fontSize: 18, margin: "6px 0 12px" }}>Si los dos te consideran residente: art. 4</b>
        <div style={{ display: "flex", gap: 8 }}>
          {["Vivienda permanente", "Centro de intereses vitales", "Estancia habitual", "Nacionalidad"].map((s, i) => (
            <div key={s} style={{ flex: 1, padding: "10px 8px", borderRadius: 10, background: i === 0 ? C_SOFT : "#f6f6f8", fontSize: 13, fontWeight: 700, textAlign: "center", ...pop(inn(t, 11000 + i * 500, 400)) }}>
              {i + 1}. {s}
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 650, top: 250, width: 580, padding: 22, ...rise(inn(t, 15500, 500), 16) }}>
        <b style={{ fontSize: 17 }}>Lo que haces tú</b>
        <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 14.5 }}>
          {["Modelo 030 a la AEAT: domicilio en Andorra, no residente", "Certificado de residencia fiscal andorrano, cada año", "Dossier de pruebas: alquiler, CASS, banco, facturas", "Último IRPF en España como residente"].map((x, i) => (
            <div key={x} style={{ display: "flex", gap: 10, ...rise(inn(t, 16000 + i * 600, 400), 6) }}>
              <span style={{ color: OK, fontWeight: 800 }}>✓</span>
              {x}
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 650, top: 500, width: 580, padding: "16px 22px", background: C_SOFT, ...pop(inn(t, 21000, 500)) }}>
        <b style={{ color: C_DARK }}>Paso a paso en el challenge «Salir de España bien».</b>
      </div>
    </div>
  );
}

// ── 20 · Matriz ───────────────────────────────────────────
function Matriz({ t }: SceneProps) {
  const vida = t >= 10000 && t < 15000;
  const w = vida ? [20, 10, 35, 5, 10, 20] : CRITERIOS.map((c) => c.w as number);
  const score = OPCIONES.map((_, oi) => r2(NOTAS.reduce((a, row, ci) => a + row[oi] * w[ci], 0) / 100));
  const best = score.indexOf(Math.max(...score));
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 40, top: 40, width: 1200, height: 620, overflow: "hidden", ...rise(inn(t, 0, 500), 20) }}>
        <SheetShell file="costes-plazos-andorra-sl.xlsx" tabs={TABS} active={vida ? "Escenarios" : "Matriz"} cell="C12" formula="=SUMPRODUCT($B$4:$B$9;C4:C9)/100">
          <div style={{ display: "grid", gridTemplateColumns: "280px 80px repeat(4, 1fr)", fontSize: 14 }}>
            <span style={hd}>Criterio</span>
            <span style={hd}>Peso</span>
            {OPCIONES.map((o) => (
              <span key={o} style={hd}>
                {o}
              </span>
            ))}
            {CRITERIOS.map((c, ci) => (
              <div key={c.k} style={{ display: "contents" }}>
                <span style={cl}>{c.k}</span>
                <span style={{ ...cl, background: INPUT_BG, fontWeight: 800, justifyContent: "center", boxShadow: vida && w[ci] !== c.w ? "inset 0 0 0 2px #e08a00" : undefined }}>{w[ci]}</span>
                {NOTAS[ci].map((n, oi) => (
                  <span key={oi} style={{ ...cl, justifyContent: "center", background: INPUT_BG }}>
                    {n}
                  </span>
                ))}
              </div>
            ))}
            <span style={{ ...cl, fontWeight: 800 }}>Nota ponderada</span>
            <span style={{ ...cl, justifyContent: "center", fontWeight: 800 }}>100</span>
            {score.map((s, oi) => (
              <span key={oi} style={{ ...cl, height: 70, flexDirection: "column", alignItems: "stretch", justifyContent: "center", background: oi === best && t > 4000 ? "#effaf7" : CALC_BG }}>
                <b style={{ fontSize: 22, textAlign: "center", color: oi === best && t > 4000 ? OK : INK }}>{t > 3500 ? s.toFixed(2).replace(".", ",") : "…"}</b>
                <i style={{ display: "block", height: 8, borderRadius: 4, background: oi === 3 ? BAD : oi === best ? OK : C, width: `${(s / 5) * 100 * inn(t, 3500, 1200)}%` }} />
              </span>
            ))}
          </div>
          <div style={{ padding: "16px 20px", display: "flex", gap: 12, alignItems: "center" }}>
            <Tag tone={vida ? "warn" : "ok"} style={{ fontSize: 14, padding: "6px 12px" }}>
              {vida ? "Escenario «Vida primero»: gana España SL" : `Gana: ${OPCIONES[best]} · ventaja clara`}
            </Tag>
            {t > 15000 && <Tag tone="bad" style={{ fontSize: 14, padding: "6px 12px" }}>SL andorrana sin mudarte: {RESULTADO[3].toFixed(2).replace(".", ",")} · la peor</Tag>}
          </div>
        </SheetShell>
      </div>
      <Turn t={t} at={19500} min={3} />
    </div>
  );
}

// ── 21 · Trucos ───────────────────────────────────────────
function Trucos({ t }: SceneProps) {
  const cards = [
    { at: 3500, k: "Antecedentes, lo último", v: "Caducan a los 3 meses: pídelos con fecha de presentación.", g: "doc" as GlyphKind },
    { at: 8500, k: "Cupo el mismo día", v: "Reserva de residencia junto a la inversión extranjera.", g: "gov" as GlyphKind },
    { at: 13000, k: "Llama a los 30 días", v: "Silencio de 2 meses = denegada. Responde en 10 días hábiles.", g: "calendar" as GlyphKind },
    { at: 18000, k: "Decide y firma en Andorra", v: "Actas con lugar y fecha: tu sede de dirección efectiva.", g: "company" as GlyphKind },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Lo que sabe <em>quien lo ha hecho muchas veces</em>
      </h2>
      {cards.map((c, i) => (
        <div key={c.k} style={{ ...panel, left: 60 + (i % 2) * 590, top: 150 + Math.floor(i / 2) * 230, width: 570, height: 200, padding: 24, ...pop(inn(t, c.at, 500)), ...ring(t >= c.at && t < c.at + 4500) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Glyph k={c.g} size={40} />
            <b style={{ fontSize: 21 }}>{c.k}</b>
          </div>
          <p style={{ margin: "14px 0 0", fontSize: 16, lineHeight: 1.45, color: "#3d3950" }}>{c.v}</p>
        </div>
      ))}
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
          4 errores que cuestan <em>meses o dinero</em>
        </>
      }
      cards={[
        { at: 3500, title: "Constituir y no mudarse", fix: "183 días y la vida allí", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Abro la SL allí y sigo en Bilbao.»</span>, good: <span style={{ fontSize: 13.5 }}>Vive en Andorra, decide y firma allí.</span> },
        { at: 8500, title: "25 % sin complemento", fix: "CASS-0187", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>146,99 €/mes y sin branca general.</span>, good: <span style={{ fontSize: 13.5 }}>+ 85,72 €/mes de complemento del art. 99.</span> },
        { at: 13500, title: "Autorización caducada", fix: "Escritura antes de 6 meses", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Ya firmaremos en verano.»</span>, good: <span style={{ fontSize: 13.5 }}>Fecha límite en el calendario el día que llega.</span> },
        {
          at: 18500,
          title: "Mirar sólo el 10 %",
          fix: "Hoja completa",
          bad: <b style={{ fontSize: 15, color: BAD }}>«Pago un 10 % y ya.»</b>,
          good: (
            <div style={{ textAlign: "center" }}>
              <b style={{ fontSize: 24, color: OK }}>9.777 €/año</b>
              <div style={{ fontSize: 13, color: MUTED }}>CASS, gestoría y tasas</div>
            </div>
          ),
        },
      ]}
    />
  );
}

// ── 23 · Asesor ───────────────────────────────────────────
function Asesor({ t }: SceneProps) {
  const qs = [
    "¿Qué incluye exactamente el alta y qué no (notaría, AFA, CASS)?",
    "¿Presupuesto anual cerrado: contabilidad, IS, IGI, cuentas?",
    "¿Qué plazos os comprometéis a cumplir por escrito?",
    "¿Qué pasa si se agota el cupo de mi modalidad?",
  ];
  const qs2 = [
    "¿Cuál es mi último IRPF como residente en España?",
    "¿Qué pruebas guardo para el art. 4 del convenio?",
    "¿Puede haber establecimiento permanente si viajo a España?",
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 50, width: 580, height: 580, padding: 22, ...rise(inn(t, 0, 500), 16), ...ring(t > 3500 && t < 9000) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="company" size={34} />
          <b style={{ fontSize: 18 }}>Gestoría andorrana</b>
          <Tag tone="warn" style={{ marginLeft: "auto" }}>
            Presupuesto cerrado
          </Tag>
        </div>
        <div style={{ display: "grid", gap: 10, marginTop: 18 }}>
          {qs.map((q, i) => (
            <div key={q} style={{ padding: "12px 14px", borderRadius: 12, background: "#faf9fd", border: `1px solid ${LINE}`, fontSize: 14.5, ...rise(inn(t, 3800 + i * 900, 400), 8) }}>
              <b style={{ color: C }}>{i + 1}.</b> {q}
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 660, top: 50, width: 570, height: 580, padding: 22, ...rise(inn(t, 8500, 500), 16), ...ring(t > 9000 && t < 14500) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="aeat" size={34} />
          <b style={{ fontSize: 18 }}>Asesor fiscal colegiado (España)</b>
        </div>
        <div style={{ display: "grid", gap: 10, marginTop: 18 }}>
          {qs2.map((q, i) => (
            <div key={q} style={{ padding: "12px 14px", borderRadius: 12, background: "#faf9fd", border: `1px solid ${LINE}`, fontSize: 14.5, ...rise(inn(t, 9500 + i * 900, 400), 8) }}>
              <b style={{ color: C }}>{i + 1}.</b> {q}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 18, padding: "12px 14px", borderRadius: 12, background: C_SOFT, color: C_DARK, fontWeight: 700, fontSize: 14, ...pop(inn(t, 14500, 400)) }}>Los prompts preparan las preguntas. No sustituyen a nadie.</div>
      </div>
      <Turn t={t} at={18000} min={5} />
    </div>
  );
}

// ── 24 · Calendario ───────────────────────────────────────
const EVENTOS: { m: number; k: string; c: string; at: number }[] = [
  { m: 0, k: "IGI 2.º semestre", c: C, at: 3500 },
  { m: 0, k: "CASS: base anual", c: "#0d9488", at: 3500 },
  { m: 3, k: "IRPF (abr–sep)", c: "#7c3aed", at: 14500 },
  { m: 5, k: "Formular cuentas", c: "#64748b", at: 9500 },
  { m: 6, k: "IS + cuentas", c: "#b91c1c", at: 9500 },
  { m: 6, k: "IGI 1.er semestre", c: C, at: 3500 },
  { m: 8, k: "Pago a cuenta IS", c: "#b91c1c", at: 9500 },
  { m: 8, k: "Fin IRPF 30/09", c: "#7c3aed", at: 14500 },
  { m: 9, k: "CASS: base adaptativa", c: "#0d9488", at: 3500 },
];

function Calendario({ t }: SceneProps) {
  const M = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={640} url="calendar.google.com · Importar → calendario-obligaciones-andorra.ics">
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <Glyph k="calendar" size={28} />
            <b style={{ fontSize: 18 }}>Andorra · obligaciones 2027</b>
            <Tag tone="info" style={{ marginLeft: 10 }}>
              CASS: del 1 al 15 de cada mes
            </Tag>
            <Tag tone="warn" style={{ marginLeft: "auto" }}>
              Confírmalas con tu gestoría
            </Tag>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
            {M.map((m, i) => (
              <div key={m} style={{ height: 128, borderRadius: 12, border: `1px solid ${LINE}`, padding: 10, ...pop(inn(t, 400 + i * 80, 400)) }}>
                <b style={{ fontSize: 14 }}>{m}</b>
                <div style={{ display: "grid", gap: 4, marginTop: 6 }}>
                  <span style={{ fontSize: 11, padding: "2px 6px", borderRadius: 5, background: "#e0f2f1", color: "#0f766e", opacity: inn(t, 3500, 400) }}>CASS 1–15</span>
                  {EVENTOS.filter((e) => e.m === i).map((e) => (
                    <span key={e.k} style={{ fontSize: 11.5, fontWeight: 700, padding: "3px 6px", borderRadius: 5, background: e.c, color: "#fff", ...rise(inn(t, e.at, 400), 6) }}>
                      {e.k}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </AppWindow>
      <Toast t={t} at={1500} until={5000} x={900} y={590} tone="ok">
        ✓ 23 eventos importados
      </Toast>
      <Turn t={t} at={18500} min={3} />
    </div>
  );
}

// ── 25 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 3000, x: 60, y: 110, title: "Costes con fuente", body: <span>Año 1: <b>{eur(UNICOS_TOTAL + RECURRENTES.totalAno1)}</b> · siguientes: <b>{eur(RECURRENTES.totalSiguientes)}</b></span>, k: "sheets" as GlyphKind },
    { at: 5500, x: 660, y: 110, title: "Cronograma con fechas", body: <span>11/01/2027 → 06/04/2027 · ningún documento caduca antes de usarse</span>, k: "gov" as GlyphKind },
    { at: 8500, x: 60, y: 350, title: "Documentos modelo", body: <span>Decisión del socio único, administrador, carta al banco: listos para la gestoría</span>, k: "doc" as GlyphKind },
    { at: 11000, x: 660, y: 350, title: "Calendario importado", body: <span><Tag tone="ok">23 eventos</Tag> <Tag tone="info">Certificado de residencia: cada año</Tag></span>, k: "calendar" as GlyphKind },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      {checks.map((c) => {
        const ok = t > c.at + 1800;
        return (
          <div key={c.title} style={{ ...panel, left: c.x, top: c.y, width: 560, height: 210, padding: 22, ...rise(inn(t, c.at, 500), 20), ...ring(t >= c.at && t < c.at + 3500) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Glyph k={c.k} size={36} />
              <b style={{ fontSize: 18, flex: 1 }}>{c.title}</b>
              <span style={{ width: 34, height: 34, borderRadius: "50%", background: ok ? OK : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, ...pop(ok ? 1 : 0.6) }}>✓</span>
            </div>
            <div style={{ marginTop: 16, fontSize: 15, lineHeight: 1.5, color: "#3d3950" }}>{c.body}</div>
          </div>
        );
      })}
    </div>
  );
}

// ── 26 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Plan para Andorra con requisitos, plazos y costes del año 1 y siguientes"],
        ["El kit", "Hoja, guía senior, documentos modelo, checklist, calendario y prompts"],
        ["Checklist", "Inversión, cupo, apostillas, SL, comerç, residencia, CASS y salida de España"],
      ]}
      next="Salir de España bien"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  caso: Caso,
  "cuando-no": CuandoNo,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  mapa: Mapa,
  inversion: Inversion,
  cupo: Cupo,
  apostillas: Apostillas,
  constitucion: Constitucion,
  banco: Banco,
  comerc: Comerc,
  residencia: Residencia,
  cass: Cass,
  impuestos: Impuestos,
  "coste-anual": CosteAnual,
  espana: Espana,
  matriz: Matriz,
  trucos: Trucos,
  errores: Errores,
  asesor: Asesor,
  calendario: Calendario,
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

const TABS = ["Requisitos", "Supuestos", "Año1", "Siguientes", "Impuestos", "Cronograma", "Matriz", "Escenarios", "Fuentes"];

const panel: CSSProperties = {
  position: "absolute",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(41,29,112,.18)",
  color: INK,
};

const hd: CSSProperties = { height: 40, display: "flex", alignItems: "center", padding: "0 12px", background: "#f7f6fb", fontWeight: 700, color: MUTED, fontSize: 13, borderBottom: `1px solid ${LINE}`, borderRight: `1px solid ${LINE}` };
const cl: CSSProperties = { height: 44, display: "flex", alignItems: "center", padding: "0 12px", borderBottom: `1px solid ${LINE}`, borderRight: `1px solid ${LINE}` };

const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

function Avatar({ p, size = 40 }: { p: { ini: string; col: string }; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: p.col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{p.ini}</span>;
}

function SheetShell({ file, tabs, active, cell, formula, children }: { file: string; tabs: string[]; active: string; cell: string; formula: ReactNode; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={22} />
        <b>{file}</b>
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
        {tabs.map((x) => (
          <span key={x} style={{ padding: "0 10px", display: "flex", alignItems: "center", fontWeight: x === active ? 800 : 500, color: x === active ? XL : MUTED, background: x === active ? "#fff" : undefined, borderBottom: x === active ? `3px solid ${XL}` : undefined }}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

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

type GlyphKind = "gov" | "doc" | "company" | "bank" | "cass" | "aeat" | "sheets" | "calendar";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "gov":
      return tile(
        "#e6ecf6",
        <>
          <path d="M8 16l12-7 12 7z" fill={GOV} />
          <path d="M11 18v10M17 18v10M23 18v10M29 18v10" stroke={GOV} strokeWidth="2.6" />
          <path d="M8 31h24" stroke={GOV} strokeWidth="3" />
        </>,
      );
    case "doc":
      return tile(
        "#eef2fb",
        <>
          <path d="M12 7h12l6 6v20H12z" fill="#fff" stroke="#2b579a" strokeWidth="2" />
          <path d="M15 18h11M15 23h11M15 28h7" stroke="#2b579a" strokeWidth="1.8" />
        </>,
      );
    case "company":
      return tile(
        C_SOFT,
        <>
          <rect x="9" y="13" width="22" height="19" rx="2" fill={C} />
          <path d="M15 13V9h10v4" fill="none" stroke={C_DARK} strokeWidth="2.4" />
          <path d="M13 20h4M23 20h4M13 26h4M23 26h4" stroke="#fff" strokeWidth="2" />
        </>,
      );
    case "bank":
      return tile(
        "#eef6f3",
        <>
          <path d="M7 15l13-7 13 7z" fill="#0f766e" />
          <rect x="10" y="17" width="3" height="11" fill="#0f766e" />
          <rect x="18.5" y="17" width="3" height="11" fill="#0f766e" />
          <rect x="27" y="17" width="3" height="11" fill="#0f766e" />
          <rect x="7" y="29" width="26" height="3" fill="#0f766e" />
        </>,
      );
    case "cass":
      return tile(
        "#e0f2f1",
        <>
          <path d="M20 31s-10-6-10-13a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 7-10 13-10 13z" fill="#0d9488" />
          <path d="M16 20h8M20 16v8" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
        </>,
      );
    case "aeat":
      return tile(
        "#fdecea",
        <>
          <rect x="9" y="9" width="22" height="22" rx="4" fill="none" stroke="#b3261e" strokeWidth="2.4" />
          <path d="M14 16h12M14 21h12M14 26h7" stroke="#b3261e" strokeWidth="2" />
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
        "#e8f0fe",
        <>
          <rect x="8" y="10" width="24" height="22" rx="4" fill="none" stroke="#0b57d0" strokeWidth="2.6" />
          <path d="M8 17h24M14 7v6M26 7v6" stroke="#0b57d0" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="20" cy="25" r="3" fill="#0b57d0" />
        </>,
      );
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
        <circle cx="150" cy="150" r="120" stroke="url(#ad-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={Cn} strokeDashoffset={Cn * (1 - ringP)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="ad-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#fde68a" />
            <stop offset="1" stopColor={C} />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ringP * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#fde68a" letterSpacing="6">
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
            <span style={{ fontSize: 30, fontWeight: 800, color: "#fde68a" }}>0{i + 1}</span>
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

/** Redondeo a 2 decimales: Math.sin/cos no da el mismo último decimal en el servidor y en el navegador. */
function r2(n: number): number {
  return Math.round(n * 100) / 100;
}

function track01(t: number, a: number, b: number): number {
  return ease.inOut(prog(t, a, b));
}

function count(t: number, a: number, b: number, from: number, to: number): number {
  return Math.round(from + (to - from) * ease.out(prog(t, a, b)));
}

function es(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function eur(n: number): string {
  const [i, d] = (Math.round(n * 100) / 100).toFixed(2).split(".");
  return `${i.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${d} €`;
}

