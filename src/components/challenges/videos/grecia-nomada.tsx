"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { ease, inn, pop, prog, rise, typed, window_ } from "@/components/challenges/player/anim";
import { AppWindow, type SceneProps } from "@/components/challenges/videos/kit";
import { CALCULO, CALENDARIO, CASO, DOCS, ESCALA, NOMADA } from "@/lib/challenges/videos/grecia-nomada";

// ══════════════════════════════════════════════════════════
//  Challenge 81 · Grecia: visado de nómada digital y régimen 5C · 24 escenas.
//  El guion (tiempos y narración) está en lib/challenges/videos/
//  grecia-nomada.ts: los instantes de aquí van atados a esos subtítulos.
//
//  Caso inventado: Valeria Ríos y sus clientes ficticios (Cobalto Labs Inc. y
//  Norte Studio GmbH). Requisitos del visado: ley 5038/2023, art. 68 y 171;
//  régimen 5C, 5A y 5B: AADE (comprobado el 4-12-2026). La escala del IRPF
//  griego de 2026 es una estimación que hay que confirmar.
// ══════════════════════════════════════════════════════════

const C = "#0d9488";
const C_DARK = "#0f5f58";
const GR = "#0d5eaf";
const GOLD = "#d69e2e";
const XL = "#107c41";
const INPUT_BG = "#fff4dc";
const CALC_BG = "#f3f2f8";

const VAL = { ini: "VR", col: "#0d5eaf" };

const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

const TABS = ["Instrucciones", "Supuestos", "Costes", "Cronograma", "Días", "5C", "Comparativa", "Obligaciones", "Fuentes"];

function SheetShell({ active, cell, formula, children }: { active: string; cell: string; formula: ReactNode; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph k="sheets" size={22} />
        <b>costes-plazos-grecia.xlsx</b>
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

const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "costes-plazos-grecia.xlsx", use: "Umbral, costes, cronograma, días, 5C y comparativa.", at: 3500 },
  { ext: "DOCX", color: "#2b579a", file: "guia-senior-grecia-nomada.docx", use: "Visado, permiso, 5C y riesgos, con fuentes.", at: 9000 },
  { ext: "ZIP", color: "#7c5c2e", file: "documentos-modelo-grecia.zip", use: "Checklist, declaración, cartas y pregunta a la AADE.", at: 10500 },
  { ext: "ICS", color: C, file: "calendario-obligaciones-grecia.ics", use: "Cada plazo en tu agenda.", at: 12000 },
  { ext: "CSV", color: "#00897b", file: "calendario-obligaciones-grecia.csv", use: "El calendario en tabla.", at: 13000 },
  { ext: "MD", color: "#3d3950", file: "prompts-asesores-grecia.md", use: "Cinco prompts para tus asesorías.", at: 14000 },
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

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Grecia: visado de nómada digital y la rebaja del 50 % durante 7 años" />;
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
        {head(GR, "consulate", "Visado de nómada · carpeta", "art. 68")}
        <div style={{ padding: "12px 16px", display: "grid", gap: 6 }}>
          {DOCS.map((d, i) => (
            <div key={d.k} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, ...rise(inn(t, 400 + i * 280, 400), 6) }}>
              <span style={{ width: 20, height: 20, borderRadius: 6, background: OK, color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800 }}>✓</span>
              <b>{d.k}</b>
            </div>
          ))}
        </div>
      </div>
      <div style={box(660, 40, 5300, t >= 5500 && t < 11000)}>
        {head(C_DARK, "calendar", "Llegada y permiso")}
        <div style={{ padding: "16px 20px", display: "grid", gap: 10 }}>
          {[
            ["AFM", "número fiscal · AADE"],
            ["AMKA", "seguridad social"],
            ["Alquiler y banco", "contrato registrado"],
            ["Permiso I.8", "2 años · antes de que caduque el visado"],
          ].map(([k, v], i) => (
            <div key={k} style={{ display: "flex", gap: 12, alignItems: "center", fontSize: 14, ...rise(inn(t, 5800 + i * 450, 400), 6) }}>
              <b style={{ width: 140 }}>{k}</b>
              <span style={{ color: MUTED }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={box(60, 310, 10800, t >= 11000 && t < 16000)}>
        {head("#5b4bf5", "aade", "Régimen 5C · 50 % durante 7 años")}
        <div style={{ padding: "16px 20px", display: "grid", gap: 10, fontSize: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Sin 5C (escala 2026, estimación)</span>
            <b>{es(count(t, 11500, 13300, 0, CALCULO.sin5C))} €</b>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Con 5C</span>
            <b style={{ color: OK }}>{es(count(t, 12000, 13800, 0, CALCULO.con5C))} €</b>
          </div>
          <div style={{ padding: "8px 10px", borderRadius: 10, background: "#fff4dc", ...pop(inn(t, 14000, 500)) }}>
            Valeria: <b>zona gris</b> → pregunta escrita antes de contar con ello
          </div>
        </div>
      </div>
      <div style={box(660, 310, 15800, t >= 16000)}>
        {head("#444", "calendar", "Calendario de obligaciones")}
        <div style={{ padding: "12px 18px", display: "grid", gap: 6 }}>
          {CALENDARIO.slice(1, 7).map((c, i) => (
            <div key={c.f} style={{ display: "flex", gap: 10, fontSize: 13, ...rise(inn(t, 16200 + i * 250, 400), 6) }}>
              <b style={{ width: 84, color: C_DARK }}>{c.f}</b>
              <span style={{ width: 100, fontWeight: 700 }}>{c.k}</span>
              <span style={{ color: MUTED, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", flex: 1 }}>{c.t}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 290, top: 592, width: 700, padding: "12px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 21, textAlign: "center", ...pop(inn(t, 19000, 600)) }}>Atenas, en regla, y sin contar con rebajas que no te tocan.</div>
    </div>
  );
}

// ── 03 · Herramientas ─────────────────────────────────────
type Opt = { k: GlyphKind; name: string; plan: string };
const JOBS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Visado",
    at: 4000,
    pickAt: 7000,
    opts: [
      { k: "consulate", name: "Consulado de Grecia", plan: "Tasa 75 €" },
      { k: "migration", name: "Ministerio de Migración", plan: "Permiso I.8 · 1.000 €" },
      { k: "law", name: "Despacho griego", plan: "Presupuesto" },
    ],
    reason: "La ley le da 10 días para responder.",
  },
  {
    job: "AFM y 5C",
    at: 9500,
    pickAt: 12000,
    opts: [
      { k: "aade", name: "myAADE", plan: "Gratis" },
      { k: "aade", name: "AADE · incentivos", plan: "Gratis · oficial" },
      { k: "amka", name: "AMKA", plan: "Gratis" },
    ],
    reason: "El 5C se pide a la AADE: su página manda.",
  },
  {
    job: "Seguro",
    at: 14500,
    pickAt: 17000,
    opts: [
      { k: "genki", name: "Genki Traveler", plan: "Desde 52,50 €/mes" },
      { k: "safetywing", name: "SafetyWing Essential", plan: "62,72 $ / 4 semanas" },
      { k: "genki", name: "Genki Native", plan: "Según edad" },
    ],
    reason: "En euros y por meses. Pregunta si el consulado lo acepta.",
  },
  {
    job: "5C por empleo",
    at: 19000,
    pickAt: 21500,
    opts: [
      { k: "deel", name: "Deel (EOR)", plan: "Lo contrata la empresa" },
      { k: "remote", name: "Remote", plan: "Lo contrata la empresa" },
      { k: "oyster", name: "Oyster", plan: "Lo contrata la empresa" },
    ],
    reason: "Entidad griega: la vía limpia, con pasaporte UE.",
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
          <Avatar p={VAL} size={72} />
          <div>
            <b style={{ fontSize: 26 }}>{CASO.nombre}</b>
            <div style={{ color: MUTED, fontSize: 15 }}>
              {CASO.rol} · {CASO.base}
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gap: 10, marginTop: 20, fontSize: 15 }}>
          {[
            ["Nacionalidad", "Mexicana · residencia en España", 5000],
            ["Clientes", "Cobalto Labs (EE. UU.) · Norte Studio (Alemania)", 6200],
            ["Ingresos", "4.100 € netos/mes", 7400],
            ["Plan", "Atenas desde el 01/03/2027", 10500],
          ].map(([k, v, at]) => (
            <div key={k as string} style={{ display: "flex", gap: 12, padding: "9px 12px", borderRadius: 10, background: "#f6f5fb", ...rise(inn(t, at as number, 400), 8) }}>
              <b style={{ width: 110, color: C_DARK }}>{k}</b>
              <span>{v}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 640, top: 60, width: 560, padding: 24, ...rise(inn(t, 10500, 600), 24) }}>
        <b style={{ fontSize: 18 }}>Madrid → Atenas</b>
        <svg width={510} height={170} style={{ display: "block", marginTop: 8 }} aria-hidden>
          <path d="M40 120 C 180 20, 340 20, 470 110" stroke="#d6d3e6" strokeWidth={3} fill="none" strokeDasharray="7 8" />
          <path d="M40 120 C 180 20, 340 20, 470 110" stroke={GR} strokeWidth={3.5} fill="none" strokeDasharray="620" strokeDashoffset={620 * (1 - inn(t, 11000, 2200))} />
          <circle cx={40} cy={120} r={9} fill={GOLD} />
          <circle cx={470} cy={110} r={11} fill={GR} />
          <text x={40} y={150} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>
            MAD
          </text>
          <text x={470} y={145} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>
            ATH
          </text>
        </svg>
      </div>
      <div style={{ ...panel, left: 640, top: 320, width: 560, padding: "18px 22px", background: "#fff8e6", border: "1px solid #f5d38a", ...rise(inn(t, 15000, 600), 16) }}>
        <b style={{ color: "#8a5a00" }}>Información general, no asesoramiento</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45, color: "#5c4a1e" }}>Comprobado el 4-12-2026 en la ley 5038/2023, la decisión ministerial 225679/2024 y la AADE. El 5C tiene condiciones que muchos blogs se saltan: aquí las leemos enteras.</p>
      </div>
    </div>
  );
}

// ── 05 · Cuentas ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number }[] = [
    { k: "consulate", name: "Exteriores · nómada digital", url: "mfa.gr › working in Greece as a digital nomad", plan: "Oficial", at: 3000 },
    { k: "law", name: "Ley 5038/2023 · art. 68", url: "ΦΕΚ Α' 81/2023", plan: "La que manda", at: 6500 },
    { k: "consulate", name: "Tu sección consular", url: "Embajada de Grecia en Madrid", plan: "Lista y cita", at: 11000 },
    { k: "aade", name: "AADE · incentivos 5A, 5B, 5C", url: "aade.gr › nuevos residentes fiscales", plan: "Oficial", at: 15000 },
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
        <b style={{ fontSize: 16 }}>Lee el art. 68 entero</b>
        <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Es una página. Ahí están el umbral neto, la declaración responsable, los 10 días y el permiso de 2 años.</p>
      </div>
    </div>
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
  const neto = t < 11000 ? typed("4100", t, 9800, 5) : "4100";
  const umbral = t >= 14000 ? count(t, 14000, 15500, 0, NOMADA.umbral) : 0;
  const cell = t < 9500 ? "C5" : t < 14000 ? "C9" : "C12";
  const fx = t < 9500 ? "Mexicana" : t < 14000 ? neto : "=3500*(1+20%*C10+15%*C11)";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={780} h={630} url="costes-plazos-grecia.xlsx · Supuestos" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Supuestos" cell={cell} formula={fx}>
          <div style={{ display: "grid", gridTemplateColumns: "34px 420px 1fr", fontSize: 13 }}>
            <KV r={4} k={<b style={{ color: C_DARK }}>Tú</b>} v="" />
            <KV r={5} k="Nacionalidad" v={t < 4500 ? "" : "Mexicana"} input on={t >= 4500 && t < 7000} />
            <KV r={6} k="¿Pasaporte UE?" v={t < 5000 ? "" : "No"} calc on={t >= 4500 && t < 7000} />
            <KV r={7} k="Residencia actual" v="España (temporal)" input />
            <KV r={8} k="Forma de trabajo" v="Freelance · clientes de fuera" input />
            <KV r={9} k="Ingresos netos al mes (€)" v={neto ? es(Number(neto)) : ""} input on={t >= 9500 && t < 14000} />
            <KV r={10} k="Cónyuge o pareja (0/1)" v={t < 6500 ? "" : "0"} input on={t >= 6500 && t < 9500} />
            <KV r={11} k="Hijos" v={t < 7000 ? "" : "0"} input on={t >= 6500 && t < 9500} />
            <KV r={12} k="Tu umbral (€ netos/mes)" v={umbral ? es(umbral) : ""} calc on={t >= 14000 && t < 19000} />
            <KV r={13} k="Margen" v={t > 15500 ? <span style={{ color: OK }}>✓ 17 %</span> : ""} calc on={t >= 15500 && t < 19000} />
            <KV r={14} k="Años como residente fiscal en Grecia (últimos 6)" v="0" input />
            <KV r={15} k="Fecha de llegada" v="01/03/2027" input />
            <KV r={16} k="Beneficio anual previsto en Grecia (€)" v="52.000" input />
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 870, top: 90, width: 350, padding: 22, ...rise(inn(t, 14000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>El umbral, por familia</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12, fontSize: 14.5, fontVariantNumeric: "tabular-nums" }}>
          <span>Sola: <b>3.500 €</b></span>
          <span style={{ color: MUTED }}>+ cónyuge (20 %): 4.200 €</span>
          <span style={{ color: MUTED }}>+ cónyuge e hijo (15 %): 4.725 €</span>
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Art. 68.2.ε · netos después de impuestos</small>
      </div>
      <Turn t={t} at={19000} min={3} />
    </div>
  );
}

// ── 08 · ¿Quién? ──────────────────────────────────────────
function Quien({ t }: SceneProps) {
  const node = (x: number, y: number, w: number, at: number, bg: string, children: ReactNode, color = "#fff"): ReactNode => (
    <div style={{ position: "absolute", left: x, top: y, width: w, padding: "16px 20px", borderRadius: 18, background: bg, color, boxShadow: "0 20px 50px rgba(0,0,0,.3)", ...pop(inn(t, at, 600)) }}>{children}</div>
  );
  const line = (d: string, at: number, color: string) => <path d={d} stroke={color} strokeWidth={3} fill="none" strokeDasharray="600" strokeDashoffset={600 * (1 - inn(t, at, 900))} />;
  return (
    <div className="axr-vs axr-vs--dark">
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }} aria-hidden>
        {line("M640 170 C 640 230, 330 220, 330 280", 4200, "#5eead4")}
        {line("M640 170 C 640 230, 950 220, 950 280", 10200, "#93c5fd")}
        {line("M950 420 L950 470", 15800, "#93c5fd")}
      </svg>
      {node(430, 60, 420, 0, "#fff", (
        <div style={{ textAlign: "center" }}>
          <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>LA PRIMERA PREGUNTA</small>
          <b style={{ display: "block", fontSize: 26, marginTop: 4 }}>¿Tienes pasaporte de la UE?</b>
        </div>
      ), INK)}
      {node(110, 280, 440, 4500, "#0f766e", (
        <>
          <b style={{ fontSize: 15, opacity: 0.85 }}>SÍ</b>
          <div style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>Libre circulación</div>
          <div style={{ fontSize: 15, marginTop: 6, lineHeight: 1.4 }}>Sin visado de nómada. Registro como ciudadano/a UE a partir de 3 meses. Y el 5C, por la vía de empleo griego o actividad.</div>
        </>
      ))}
      {node(730, 280, 440, 10500, GR, (
        <>
          <b style={{ fontSize: 15, opacity: 0.85 }}>NO · como Valeria</b>
          <div style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>Visado nacional de nómada</div>
          <div style={{ fontSize: 15, marginTop: 6, lineHeight: 1.4 }}>Ley 5038/2023, art. 68. Hasta 12 meses, y después permiso de 2 años.</div>
        </>
      ))}
      {node(730, 470, 440, 16000, "#fff", (
        <>
          <b style={{ color: GR }}>La condición que manda</b>
          <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.4 }}>Trabajas en remoto para empleadores o clientes <b>de fuera de Grecia</b>. Ni un cliente griego.</div>
        </>
      ), INK)}
    </div>
  );
}

// ── 09 · Requisitos ───────────────────────────────────────
function Requisitos({ t }: SceneProps) {
  const reqs: { at: number; k: string; v: string; trap?: boolean }[] = [
    { at: 5000, k: "Ingresos", v: "3.500 €/mes netos, después de impuestos en el país donde trabajas" },
    { at: 11000, k: "Familia", v: "+20 % cónyuge o pareja · +15 % por cada hijo" },
    { at: 16000, k: "Declaración", v: "No trabajarás para empleadores con sede en Grecia", trap: true },
    { at: 18000, k: "Trabajo", v: "Contrato con empleador de fuera, contratos con clientes de fuera, o tu empresa de fuera" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 700, height: 580, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>LEY 5038/2023 · ARTÍCULO 68</small>
        <h3 style={{ margin: "6px 0 18px", fontSize: 26, letterSpacing: "-0.02em" }}>Visado de nómada digital (título Ζ.1)</h3>
        <div style={{ display: "grid", gap: 12 }}>
          {reqs.map((r) => {
            const ok = t > r.at + 600;
            return (
              <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 14px", borderRadius: 12, border: `2px solid ${r.trap && ok ? "#e08a00" : ok ? "#bfe7df" : LINE}`, background: r.trap && ok ? "#fff8e6" : "#fff", ...rise(inn(t, r.at, 400), 10) }}>
                <span style={{ width: 28, height: 28, borderRadius: "50%", background: ok ? (r.trap ? "#e08a00" : OK) : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, flex: "none" }}>{r.trap ? "!" : "✓"}</span>
                <b style={{ width: 100, flex: "none" }}>{r.k}</b>
                <span style={{ fontSize: 14.5, lineHeight: 1.35 }}>{r.v}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 800, top: 50, width: 420, padding: 24, ...rise(inn(t, 5500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Neto, no bruto</b>
        <div style={{ display: "grid", gap: 8, marginTop: 14, fontSize: 15, fontVariantNumeric: "tabular-nums" }}>
          <span style={{ color: BAD }}>Facturar 3.600 € al mes no basta si tu neto queda por debajo ✕</span>
          <span style={{ opacity: inn(t, 7500, 400), color: OK }}>Valeria: neto 4.100 € tras impuestos ✓</span>
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED }}>Calcula tu neto con tus impuestos reales del último año.</small>
      </div>
      <div style={{ ...panel, left: 800, top: 300, width: 420, padding: 22, background: "#fff8e6", border: "1px solid #f5d38a", ...pop(inn(t, 21000, 500)) }}>
        <b style={{ color: "#8a5a00", fontSize: 16 }}>Truco para freelance</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#5c4a1e" }}>Contratos + facturas + 12 meses de extractos con los cobros marcados. La decisión ministerial deja valorar ingresos mensuales o anuales.</p>
      </div>
    </div>
  );
}

// ── 10 · Documentos ───────────────────────────────────────
function Documentos({ t }: SceneProps) {
  const at = [3500, 5500, 8500, 13500, 18500, 20000];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 700, height: 610, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>01-CHECKLIST-DOCUMENTOS.MD</small>
        <h3 style={{ margin: "6px 0 16px", fontSize: 26 }}>La carpeta del visado</h3>
        <div style={{ display: "grid", gap: 10 }}>
          {DOCS.map((d, i) => {
            const ok = t > at[i] + 700;
            return (
              <div key={d.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 14px", borderRadius: 12, border: `2px solid ${d.nuevo && ok ? "#e08a00" : ok ? "#bfe7df" : LINE}`, background: d.nuevo && ok ? "#fff8e6" : "#fff", ...rise(inn(t, at[i], 400), 10) }}>
                <span style={{ width: 28, height: 28, borderRadius: "50%", background: ok ? (d.nuevo ? "#e08a00" : OK) : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, flex: "none" }}>{d.nuevo ? "!" : "✓"}</span>
                <b style={{ width: 150, flex: "none" }}>{d.k}</b>
                <span style={{ fontSize: 13.5, lineHeight: 1.35 }}>{d.v}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 800, top: 40, width: 420, padding: 22, ...rise(inn(t, 3800, 500), 16), ...ring(t > 3800 && t < 8500) }}>
        <b style={{ fontSize: 16 }}>Declaración responsable (modelo)</b>
        <div style={{ marginTop: 12, padding: 14, borderRadius: 10, background: "#faf9fd", fontSize: 12.5, lineHeight: 1.5, color: "#3d3950", height: 200, overflow: "hidden" }}>
          {typed("Yo, Valeria Ríos, declaro que voy a residir en Grecia con visado de nómada digital para trabajar en remoto y que no prestaré trabajo ni servicios a empleadores con sede en Grecia. Mis clientes están fuera de Grecia.", t, 4200, 55)}
        </div>
      </div>
      <div style={{ ...panel, left: 800, top: 350, width: 420, padding: 22, ...pop(inn(t, 13800, 500)) }}>
        <b style={{ fontSize: 16 }}>Prueba de ingresos de Valeria</b>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 110, marginTop: 14 }}>
          {[3900, 4200, 4000, 4300, 4100, 3950, 4250, 4100, 4050, 4200, 4150, 4100].map((v, i) => (
            <i key={i} style={{ flex: 1, height: (v / 4500) * 110 * inn(t, 14000 + i * 120, 500), background: v >= 3500 ? C : BAD, borderRadius: "4px 4px 0 0" }} />
          ))}
        </div>
        <small style={{ color: MUTED }}>12 meses de cobros netos · todos por encima de 3.500 €</small>
      </div>
      <Turn t={t} at={22500} min={6} />
    </div>
  );
}

// ── 11 · Consulado ────────────────────────────────────────
function Consulado({ t }: SceneProps) {
  const day = Math.min(10, count(t, 6500, 10500, 0, 10));
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        La solicitud en el <em>consulado</em>
      </h2>
      {[
        { k: "En persona", at: 600 },
        { k: "Correo electrónico", at: 1200 },
        { k: "Correo certificado", at: 1800 },
      ].map((c, i) => (
        <div key={c.k} style={{ position: "absolute", left: 100 + i * 250, top: 160, width: 230, padding: "18px 20px", borderRadius: 16, background: "#fff", color: INK, textAlign: "center", ...pop(inn(t, c.at, 500)) }}>
          <Glyph k={i === 0 ? "consulate" : "mail"} size={40} />
          <b style={{ display: "block", marginTop: 8, fontSize: 17 }}>{c.k}</b>
        </div>
      ))}
      <div style={{ ...panel, left: 880, top: 140, width: 300, padding: 22, textAlign: "center", ...pop(inn(t, 6000, 500)) }}>
        <Donut size={160} parts={[{ v: day, c: GR }]} total={10}>
          <b style={{ fontSize: 40 }}>{day}</b>
          <small style={{ display: "block", color: MUTED }}>de 10 días</small>
        </Donut>
        <b style={{ display: "block", marginTop: 8 }}>Plazo legal de respuesta</b>
      </div>
      <div style={{ position: "absolute", left: 100, top: 340, display: "flex", gap: 20 }}>
        {[
          { at: 11500, k: "Tasa", v: "75 €" },
          { at: 15500, k: "Duración", v: "Hasta 12 meses" },
          { at: 17000, k: "Una visita", v: "«Una sola parada»" },
        ].map((f) => (
          <div key={f.k} style={{ width: 230, padding: "16px 20px", borderRadius: 16, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.25)", color: "#fff", ...rise(inn(t, f.at, 500), 16) }}>
            <small style={{ color: "#93c5fd", fontWeight: 800 }}>{f.k.toUpperCase()}</small>
            <b style={{ display: "block", fontSize: 22, marginTop: 4 }}>{f.v}</b>
          </div>
        ))}
      </div>
      <Rule t={t} at={20500} until={24000} label="Truco" style={{ left: 100, top: 560, width: 1080 }}>
        Pregunta por escrito si exigen traducción y a qué idioma. Si pasan los 10 días, escribe citando el art. 68.2 de la ley 5038/2023.
      </Rule>
    </div>
  );
}

// ── 12 · Llegada ──────────────────────────────────────────
function Llegada({ t }: SceneProps) {
  const steps = [
    { at: 0, k: "AFM", v: "Número fiscal · AADE (DOY o myAADE)", d: "Semana 1" },
    { at: 5000, k: "Sin AFM, nada", v: "Ni alquiler, ni banco, ni 5C", d: "", warn: true },
    { at: 10000, k: "AMKA", v: "Seguridad social · sanidad y trámites", d: "Semana 2" },
    { at: 15500, k: "Alquiler y banco", v: "Contrato registrado · cuenta griega", d: "Semanas 2–4" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        Ya en Grecia: <em>el orden importa</em>
      </h2>
      {steps.map((s, i) => (
        <div key={s.k} style={{ ...panel, left: 70 + i * 290, top: 190, width: 270, height: 260, padding: 22, background: s.warn ? "#fdecea" : "#fff", ...rise(inn(t, s.at + 300, 500), 20), ...ring(t >= s.at && t < s.at + 4500) }}>
          <span style={{ fontSize: 28, fontWeight: 800, color: s.warn ? BAD : C }}>{s.warn ? "!" : `0${i === 0 ? 1 : i}`}</span>
          <b style={{ display: "block", fontSize: 22, marginTop: 6 }}>{s.k}</b>
          <p style={{ margin: "10px 0", fontSize: 15, lineHeight: 1.45, color: "#3d3950" }}>{s.v}</p>
          {s.d && <Tag tone="info">{s.d}</Tag>}
        </div>
      ))}
      <svg width={1280} height={60} style={{ position: "absolute", left: 0, top: 470 }} aria-hidden>
        <path d="M90 30 H 1190" stroke={LINE} strokeWidth={4} />
        <path d="M90 30 H 1190" stroke={C} strokeWidth={4} strokeDasharray="1100" strokeDashoffset={1100 * (1 - inn(t, 600, 18000))} />
      </svg>
      <div style={{ position: "absolute", left: 160, top: 560, width: 960, color: MUTED, fontSize: 14.5, textAlign: "center", ...rise(inn(t, 17000, 500), 8) }}>Un contable con poder puede sacarte el AFM: pide precio cerrado por escrito. Modelo de poder en el zip.</div>
      <Turn t={t} at={20500} min={4} />
    </div>
  );
}

// ── 13 · Permiso I.8 ──────────────────────────────────────
function Permiso({ t }: SceneProps) {
  const p = inn(t, 1000, 3000);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Visado → <em>permiso I.8</em>
      </h2>
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }} aria-hidden>
        <rect x={100} y={200} width={1080} height={70} rx={14} fill="rgba(255,255,255,.06)" />
        <rect x={100} y={200} width={360 * p} height={70} rx={14} fill={GR} />
        <rect x={460} y={200} width={720 * inn(t, 5000, 3000)} height={70} rx={14} fill={C} />
        <text x={280} y={242} textAnchor="middle" fill="#fff" fontSize={18} fontWeight={700} opacity={p}>
          Visado nacional · hasta 12 meses
        </text>
        <text x={820} y={242} textAnchor="middle" fill="#fff" fontSize={18} fontWeight={700} opacity={inn(t, 6500, 500)}>
          Permiso I.8 · 2 años (renovable)
        </text>
        <line x1={440} y1={180} x2={440} y2={300} stroke={BAD} strokeWidth={4} opacity={inn(t, 10000, 400)} />
        <text x={440} y={325} textAnchor="middle" fill="#fecaca" fontSize={15} fontWeight={800} opacity={inn(t, 10000, 400)}>
          Pídelo ANTES de aquí
        </text>
      </svg>
      {[
        { at: 5000, k: "Dónde", v: "Administración Descentralizada de tu lugar de residencia" },
        { at: 15000, k: "Tasa", v: "1.000 € (art. 171, versión de 2023): confírmala" },
        { at: 19500, k: "Cuándo", v: "En cuanto tengas AFM y alquiler" },
      ].map((f, i) => (
        <div key={f.k} style={{ position: "absolute", left: 100 + i * 370, top: 400, width: 340, padding: "18px 20px", borderRadius: 16, background: "#fff", color: INK, ...pop(inn(t, f.at, 500)) }}>
          <small style={{ color: C, fontWeight: 800 }}>{f.k.toUpperCase()}</small>
          <b style={{ display: "block", fontSize: 17, marginTop: 4, lineHeight: 1.35 }}>{f.v}</b>
        </div>
      ))}
    </div>
  );
}

// ── 14 · Residencia fiscal ────────────────────────────────
function Residencia({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 540, height: 360, padding: 26, ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>GRECIA</small>
        <b style={{ display: "block", fontSize: 24, marginTop: 6 }}>Residente con más de 183 días en el año</b>
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 20 }}>
          <Donut size={150} parts={[{ v: 306 * inn(t, 5500, 2000), c: GR }]} total={365}>
            <b style={{ fontSize: 34 }}>{count(t, 5500, 7500, 0, 306)}</b>
            <small style={{ display: "block", color: MUTED }}>días GR 2027</small>
          </Donut>
          <span style={pop(inn(t, 8000, 500))}>
            <Tag tone="ok" style={{ fontSize: 14 }}>✓ Residente en Grecia</Tag>
          </span>
        </div>
      </div>
      <div style={{ ...panel, left: 640, top: 60, width: 580, height: 360, padding: 26, ...rise(inn(t, 10500, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>ESPAÑA · ART. 9 LIRPF</small>
        <b style={{ display: "block", fontSize: 22, marginTop: 6 }}>Lo que revisas al irte</b>
        <div style={{ display: "grid", gap: 8, marginTop: 14, fontSize: 15 }}>
          <span style={rise(inn(t, 11000, 400), 6)}>Días en España 2027: <b>59</b></span>
          <span style={rise(inn(t, 12000, 400), 6)}>Núcleo de intereses: ¿queda algo en España?</span>
          <span style={rise(inn(t, 13000, 400), 6)}>Modelo 030: domicilio en el extranjero</span>
          <span style={{ ...rise(inn(t, 19500, 400), 6), color: BAD, fontWeight: 700 }}>Tu autorización de residencia española: confírmalo</span>
        </div>
      </div>
      <div style={{ ...panel, left: 200, top: 460, width: 880, padding: "20px 26px", background: "#ecebff", ...pop(inn(t, 15500, 500)) }}>
        <b style={{ color: "#4a3bd6", fontSize: 17 }}>Si los dos te reclaman: convenio España–Grecia</b>
        <p style={{ margin: "6px 0 0", fontSize: 15, color: "#2b2560" }}>Vivienda permanente → centro de intereses vitales → estancia habitual → nacionalidad. Texto en la lista oficial de convenios de Hacienda.</p>
      </div>
    </div>
  );
}

// ── 15 · Regla 5C ─────────────────────────────────────────
function Regla5C({ t }: SceneProps) {
  const conds = [
    { at: 5500, k: "1", v: "No residente fiscal en Grecia 5 de los 6 años anteriores" },
    { at: 11000, k: "2", v: "Vienes de la UE, el EEE o un país con acuerdo de cooperación administrativa" },
    { at: 16000, k: "3", v: "Trabajo prestado en Grecia a una entidad griega o a un establecimiento permanente allí", hot: true },
    { at: 22000, k: "3 bis", v: "O una actividad empresarial individual en Grecia", hot: true },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 440, height: 600, padding: 28, background: "#0f172a", color: "#fff", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: "#93c5fd", fontWeight: 800, letterSpacing: ".1em" }}>ART. 5C · CÓDIGO DEL IMPUESTO SOBRE LA RENTA</small>
        <b style={{ display: "block", fontSize: 92, lineHeight: 1, marginTop: 30 }}>{count(t, 400, 2400, 0, 50)} %</b>
        <div style={{ fontSize: 20, marginTop: 10 }}>menos de impuesto</div>
        <b style={{ display: "block", fontSize: 64, lineHeight: 1, marginTop: 40, color: "#5eead4" }}>{count(t, 2400, 4400, 0, 7)}</b>
        <div style={{ fontSize: 20, marginTop: 6 }}>años fiscales</div>
        <small style={{ display: "block", marginTop: 40, color: "#cbd5e1" }}>Fuente: AADE · preguntas frecuentes 5C (2025)</small>
      </div>
      <div style={{ position: "absolute", left: 540, top: 50, width: 680, display: "grid", gap: 16 }}>
        {conds.map((c) => (
          <div key={c.k} style={{ ...panel, position: "relative", padding: "20px 24px", display: "flex", gap: 16, alignItems: "center", ...rise(inn(t, c.at, 500), 16), ...ring(!!c.hot && t > c.at && t < c.at + 6000), background: c.hot ? "#fff8e6" : "#fff" }}>
            <span style={{ width: 54, height: 54, borderRadius: 14, background: c.hot ? GOLD : C, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 17, flex: "none" }}>{c.k}</span>
            <span style={{ fontSize: 17, lineHeight: 1.4 }}>{c.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 16 · Árbol del 5C ─────────────────────────────────────
function Arbol5C({ t }: SceneProps) {
  const leaf = (x: number, at: number, title: string, body: string, verdict: string, tone: "ok" | "bad" | "warn", hl?: boolean) => (
    <div style={{ position: "absolute", left: x, top: 250, width: 360, padding: "18px 20px", borderRadius: 18, background: "#fff", color: INK, boxShadow: "0 20px 50px rgba(0,0,0,.3)", ...pop(inn(t, at, 600)), ...(hl ? ring(t > 22000) : {}) }}>
      <b style={{ fontSize: 17 }}>{title}</b>
      <p style={{ margin: "8px 0 12px", fontSize: 14.5, lineHeight: 1.45, color: "#3d3950" }}>{body}</p>
      <Tag tone={tone} style={{ fontSize: 13.5, padding: "4px 10px" }}>
        {verdict}
      </Tag>
    </div>
  );
  const line = (d: string, at: number) => <path d={d} stroke="#93c5fd" strokeWidth={3} fill="none" strokeDasharray="600" strokeDashoffset={600 * (1 - inn(t, at, 900))} />;
  return (
    <div className="axr-vs axr-vs--dark">
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }} aria-hidden>
        {line("M640 150 C 640 200, 230 190, 230 250", 3200)}
        {line("M640 150 L640 250", 9200)}
        {line("M640 150 C 640 200, 1050 190, 1050 250", 15700)}
      </svg>
      <div style={{ position: "absolute", left: 400, top: 50, width: 480, padding: "16px 20px", borderRadius: 18, background: "#fff", color: INK, textAlign: "center", ...pop(inn(t, 0, 500)) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>¿CÓMO TRABAJAS?</small>
        <b style={{ display: "block", fontSize: 22, marginTop: 4 }}>Tu árbol del 5C</b>
      </div>
      {leaf(50, 3500, "Empleo con empresa de fuera", "Sin entidad ni establecimiento permanente en Grecia.", "✕ No encaja (letra de la norma)", "bad")}
      {leaf(460, 9500, "Empleo con entidad griega o EOR", "Encaja en el 5C… pero el visado de nómada prohíbe empleadores con sede en Grecia.", "Solo con pasaporte UE u otro permiso", "warn")}
      {leaf(870, 16000, "Freelance con alta en Grecia", "La AADE habla de actividad individual en Grecia. Con visado de nómada, nadie lo ha aclarado por escrito.", "? Zona gris: pregunta escrita", "warn", true)}
      <div style={{ position: "absolute", left: 870, top: 500, width: 360, color: "#fde68a", fontSize: 15, fontWeight: 700, ...rise(inn(t, 22000, 500), 8) }}>← Valeria está aquí</div>
      <Turn t={t} at={24000} min={5} />
    </div>
  );
}

// ── 17 · Cálculo ──────────────────────────────────────────
function Calculo({ t }: SceneProps) {
  const rows = ESCALA.map(([a, b, r], i) => {
    const sin = Math.max(0, Math.min(CALCULO.base, b ?? CALCULO.base) - a) * (r / 100);
    const con = Math.max(0, Math.min(CALCULO.base / 2, b ?? CALCULO.base) - a) * (r / 100);
    return [`${es(a)} – ${b === null ? "…" : es(b)}`, `${r} %`, es(Math.round(sin)), <b key={i}>{es(Math.round(con))}</b>];
  });
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={760} h={630} url="costes-plazos-grecia.xlsx · 5C" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="5C" cell={t < 10500 ? "D20" : "E20"} formula={t < 10500 ? "=SUMPRODUCT((C16>B10:B15)*(C16-B10:B15)*E10:E15)/100" : "=SUMPRODUCT((C17>B10:B15)*(C17-B10:B15)*E10:E15)/100"}>
          <div style={{ padding: "12px 16px", display: "flex", gap: 30, fontSize: 14 }}>
            <span>Base: <b>52.000 €</b></span>
            <span>Con 5C (50 %): <b>26.000 €</b></span>
          </div>
          <Grid
            t={t}
            at={1500}
            every={350}
            rowH={40}
            font={13.5}
            cols={[
              { h: "Tramo (€)", w: 230 },
              { h: "Tipo", w: 80, align: "right" },
              { h: "Sin 5C (€)", w: 190, align: "right" },
              { h: "Con 5C (€)", w: 190, align: "right" },
            ]}
            rows={rows}
          />
          <div style={{ position: "absolute", left: 16, right: 16, bottom: 16, display: "grid", gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 16px", borderRadius: 12, background: "#fdecea", ...pop(inn(t, 4500, 500)) }}>
              <span>Impuesto sin 5C</span>
              <b style={{ fontSize: 22 }}>{es(count(t, 4600, 6500, 0, CALCULO.sin5C))} €</b>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 16px", borderRadius: 12, background: "#e7f6f3", ...pop(inn(t, 10500, 500)) }}>
              <span>Impuesto con 5C</span>
              <b style={{ fontSize: 22 }}>{es(count(t, 10600, 12500, 0, CALCULO.con5C))} €</b>
            </div>
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 840, top: 60, width: 380, padding: 24, ...pop(inn(t, 15500, 500)) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>DIFERENCIA AL AÑO</small>
        <b style={{ display: "block", fontSize: 44, color: OK }}>{es(count(t, 15600, 17500, 0, CALCULO.sin5C - CALCULO.con5C))} €</b>
        <div style={{ color: MUTED }}>× 7 años, si encajas</div>
      </div>
      <div style={{ ...panel, left: 840, top: 300, width: 380, padding: 22, background: "#fff8e6", border: "1px solid #f5d38a", ...pop(inn(t, 20000, 500)) }}>
        <b style={{ color: "#8a5a00" }}>Estimación</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45, color: "#5c4a1e" }}>Escala 2026 (ley 5246/2025) por confirmar en la AADE. Sin deducciones ni cotizaciones a EFKA, que van aparte.</p>
      </div>
    </div>
  );
}

// ── 18 · 5A y 5B ──────────────────────────────────────────
function FlatTax({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Las otras vías: <em>5A y 5B</em>
      </h2>
      {[
        { at: 4000, k: "Art. 5A", big: "100.000 €", v: "al año por toda tu renta extranjera · 15 años · +20.000 € por familiar · inversión exigida", who: "Patrimonios grandes" },
        { at: 10500, k: "Art. 5B", big: "7 %", v: "sobre la renta extranjera · 15 años", who: "Pensionistas" },
        { at: 15500, k: "Art. 5C", big: "50 %", v: "menos de impuesto · 7 años · si encajas en el árbol", who: "Quien trabaja en Grecia" },
      ].map((c, i) => (
        <div key={c.k} style={{ ...panel, left: 60 + i * 395, top: 170, width: 370, height: 380, padding: 26, ...rise(inn(t, c.at, 500), 20), ...ring(i === 2 && t > 15500) }}>
          <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>{c.k}</small>
          <b style={{ display: "block", fontSize: 46, marginTop: 10, color: i === 2 ? OK : INK }}>{c.big}</b>
          <p style={{ fontSize: 16, lineHeight: 1.45, color: "#3d3950" }}>{c.v}</p>
          <Tag tone={i === 2 ? "ok" : "mute"} style={{ fontSize: 13 }}>
            Para: {c.who}
          </Tag>
        </div>
      ))}
      <div style={{ position: "absolute", left: 60, top: 590, color: "#b9b2ff", fontSize: 14, opacity: inn(t, 5000, 500) }}>Fuente: AADE, incentivos fiscales (noviembre de 2025). Requisitos de inversión del 5A: confírmalos.</div>
    </div>
  );
}

// ── 19 · Comparativa ──────────────────────────────────────
function Comparativa({ t }: SceneProps) {
  const rows = [
    ["Grecia", "3.500 €/mes netos", "Visado 12 m + permiso 2 años", "5", "3", "4", "4", "5", "85"],
    ["Portugal (D8)", "3.680 €/mes", "Estancia 1 año o residencia", "5", "3", "3", "3", "4", "74"],
    ["Croacia", "3.622,50 €/mes", "Hasta 18 meses", "4", "5", "4", "4", "3", "80"],
    ["España (teletrabajo)", "34.188 €/año", "Residencia 3 años", "5", "3", "3", "3", "4", "74"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={480} url="costes-plazos-grecia.xlsx · Comparativa" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Comparativa" cell="J8" formula="=SUMPRODUCT(E8:I8,$E$5:$I$5)/5">
          <div style={{ padding: "10px 16px", fontSize: 13, color: MUTED }}>Pesos: Legal 25 · Fiscal 20 · Coste 20 · Trámite 15 · Vida 20 · puntuaciones = juicio del caso</div>
          <Grid
            t={t}
            at={4000}
            every={2500}
            rowH={52}
            font={13.5}
            hl={t > 19000 ? [0] : []}
            cols={[
              { h: "País", w: 170 },
              { h: "Ingresos mínimos", w: 160 },
              { h: "Duración", w: 230 },
              { h: "Legal", w: 70, align: "center" },
              { h: "Fiscal", w: 70, align: "center" },
              { h: "Coste", w: 70, align: "center" },
              { h: "Trámite", w: 80, align: "center" },
              { h: "Vida", w: 70, align: "center" },
              { h: "Total", w: 90, align: "right" },
            ]}
            rows={rows.map((r) => r.map((v, j) => (j === 8 ? <b key={j}>{v}</b> : v)))}
          />
        </SheetShell>
      </AppWindow>
      <Rule t={t} at={10000} until={24000} label="Fuentes" style={{ left: 120, top: 540, width: 1040 }}>
        Portugal: vistos.mne.gov.pt · Croacia: mup.gov.hr · España: exteriores.gob.es (200 % del SMI de 2026). Comprueba cada cifra el día que decidas.
      </Rule>
      <Turn t={t} at={19500} min={4} />
    </div>
  );
}

// ── 20 · Costes ───────────────────────────────────────────
function Costes({ t }: SceneProps) {
  const rows = [
    ["Visado nacional (art. 68)", "75", "0"],
    ["Permiso I.8 · 2 años (art. 171)", "1.000", "renovación"],
    ["Traducciones y legalizaciones", "presupuesto", "—"],
    ["Seguro de salud (12 meses)", "tu cotización", "tu cotización"],
    ["Contable griego (AFM, alta, declaración)", "presupuesto", "presupuesto"],
    ["Asesoría en España", "presupuesto", "—"],
    ["Impuesto griego (sin 5C)", "13.580", "13.580"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={560} url="costes-plazos-grecia.xlsx · Costes" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell active="Costes" cell="D12" formula="=SUM(D5:D11)">
          <Grid
            t={t}
            at={1000}
            every={900}
            rowH={52}
            font={14}
            numbers
            firstRow={5}
            hl={t < 5000 ? [0, 1] : t < 10000 ? [2, 3, 4, 5] : [6]}
            cols={[
              { h: "Concepto", w: 520 },
              { h: "Año 1 (€)", w: 290, align: "right" },
              { h: "Años siguientes (€/año)", w: 290, align: "right" },
            ]}
            rows={rows}
          />
        </SheetShell>
      </AppWindow>
      <Rule t={t} at={10000} until={22000} label="Ojo" style={{ left: 200, top: 610, width: 880 }}>
        Planifica con el impuesto sin 5C hasta que tengas la respuesta escrita. Si luego encajas, es ahorro.
      </Rule>
      <Turn t={t} at={15000} min={4} />
    </div>
  );
}

// ── 21 · Errores ──────────────────────────────────────────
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
        { at: 3500, title: "3.500 en bruto", fix: "Netos, después de impuestos", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Facturo 3.600, llego.»</span>, good: <span style={{ fontSize: 13.5 }}>Neto 4.100 € con 12 meses de extractos.</span> },
        { at: 8500, title: "Permiso a última hora", fix: "Pedirlo pronto", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Visado caducando la semana que viene.</span>, good: <span style={{ fontSize: 13.5 }}>I.8 pedido con AFM y alquiler, meses antes.</span> },
        { at: 13500, title: "«El 5C es para nómadas»", fix: "Árbol y criterio escrito", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Nómina de EE. UU. y 50 % de rebaja.</span>, good: <span style={{ fontSize: 13.5 }}>No encaja: planifica sin 5C.</span> },
        { at: 19000, title: "Un cliente griego", fix: "Otro permiso", bad: <b style={{ fontSize: 15, color: BAD }}>Factura a una empresa de Atenas.</b>, good: <span style={{ fontSize: 13.5 }}>Solo clientes de fuera, como firmaste.</span> },
      ]}
    />
  );
}

// ── 22 · Asesorías ────────────────────────────────────────
function Asesor({ t }: SceneProps) {
  const qs = ["¿Puedo acogerme al 5C con alta de actividad individual y visado de nómada?", "¿Qué plazo y documentos tiene la solicitud del 5C?", "¿Cuánto cotizo a EFKA como autónoma?", "¿Cuándo dejo de ser residente fiscal en España?", "¿Afecta a mi autorización de residencia española?"];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 640, height: 600, padding: 24, ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>PROMPTS-ASESORES-GRECIA.MD</small>
        <b style={{ display: "block", fontSize: 22, margin: "6px 0 14px" }}>Tus preguntas, ordenadas por riesgo</b>
        <div style={{ display: "grid", gap: 10 }}>
          {qs.map((q, i) => (
            <div key={q} style={{ display: "flex", gap: 10, padding: "11px 14px", borderRadius: 12, background: "#f6f5fb", fontSize: 14.5, ...rise(inn(t, 4500 + i * 900, 400), 8) }}>
              <b style={{ color: C }}>{i + 1}</b>
              {q}
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 740, top: 50, width: 480, padding: 24, ...rise(inn(t, 11000, 500), 16) }}>
        <b style={{ fontSize: 17 }}>Lleva a cada consulta</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12, fontSize: 14.5 }}>
          {["Contratos y facturas", "12 meses de extractos", "Tu árbol del 5C impreso", "Visado y fechas"].map((x, i) => (
            <span key={x} style={rise(inn(t, 11500 + i * 500, 400), 6)}>
              ✓ {x}
            </span>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 740, top: 330, width: 480, padding: 24, display: "flex", gap: 14, ...pop(inn(t, 13500, 500)) }}>
        <span style={{ flex: 1, padding: 14, borderRadius: 12, background: "#effaf7", textAlign: "center" }}>
          <b>España</b>
          <br />
          <small>Asesoría colegiada</small>
        </span>
        <span style={{ flex: 1, padding: 14, borderRadius: 12, background: "#e8f0fb", textAlign: "center" }}>
          <b>Grecia</b>
          <br />
          <small>Despacho fiscal</small>
        </span>
      </div>
      <Turn t={t} at={16000} min={3} />
    </div>
  );
}

// ── 23 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 0, x: 60, y: 110, title: "Carpeta del visado", body: <span><b style={{ fontSize: 26 }}>6 piezas</b> · umbral 3.500 € · margen 17 %</span>, k: "consulate" as GlyphKind },
    { at: 5000, x: 660, y: 110, title: "Llegada y permiso", body: <span>AFM · AMKA · alquiler · <b>I.8 antes de que caduque el visado</b></span>, k: "calendar" as GlyphKind },
    { at: 9500, x: 60, y: 350, title: "Árbol del 5C", body: <span><Tag tone="warn">Zona gris</Tag> pregunta escrita enviada · plan sin 5C</span>, k: "aade" as GlyphKind },
    { at: 14000, x: 660, y: 350, title: "Costes", body: <span>Año 1 y siguientes cerrados · <Tag tone="info">2 asesorías reservadas</Tag></span>, k: "sheets" as GlyphKind },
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
        ["Resultado", "Visado preparado, permiso en el calendario y el 5C resuelto"],
        ["El kit", "Hoja de costes y 5C, guía, modelos, calendario y prompts"],
        ["Checklist", "Umbral neto, declaración, AFM, AMKA, I.8, residencia y 5C"],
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
  quien: Quien,
  requisitos: Requisitos,
  documentos: Documentos,
  consulado: Consulado,
  llegada: Llegada,
  permiso: Permiso,
  residencia: Residencia,
  "regla-5c": Regla5C,
  "arbol-5c": Arbol5C,
  calculo: Calculo,
  "flat-tax": FlatTax,
  comparativa: Comparativa,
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

type GlyphKind = "consulate" | "migration" | "law" | "aade" | "amka" | "genki" | "safetywing" | "deel" | "remote" | "oyster" | "sheets" | "calendar" | "mail";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "consulate":
      return tile("#e8f0fb", <><path d="M8 16l12-7 12 7z" fill={GR} /><path d="M11 18v11M17 18v11M23 18v11M29 18v11M8 31h24" stroke={GR} strokeWidth="2.2" /></>);
    case "migration":
      return tile(GR, <><rect x="10" y="9" width="20" height="23" rx="3" fill="none" stroke="#fff" strokeWidth="2" /><circle cx="20" cy="18" r="4" fill="none" stroke="#fff" strokeWidth="1.8" /><path d="M14 26h12" stroke="#fff" strokeWidth="2" /></>);
    case "law":
      return tile("#f1eefb", <><path d="M20 9v22M12 31h16M11 14h18" stroke="#4a3bd6" strokeWidth="2.2" /><path d="M11 14l-4 8h8zM29 14l-4 8h8z" fill="none" stroke="#4a3bd6" strokeWidth="1.8" /></>);
    case "aade":
      return tile("#fdf6e3", <><rect x="11" y="9" width="18" height="22" rx="2" fill="none" stroke="#a16207" strokeWidth="2.2" /><path d="M15 15h10M15 20h10M15 25h5" stroke="#a16207" strokeWidth="2" /></>);
    case "amka":
      return tile("#eaf6f4", <><rect x="8" y="12" width="24" height="16" rx="3" fill="none" stroke={C_DARK} strokeWidth="2.2" /><circle cx="15" cy="20" r="3" fill={C} /><path d="M21 18h7M21 22h5" stroke={C_DARK} strokeWidth="2" /></>);
    case "genki":
      return tile("#fff1f4", <><circle cx="20" cy="20" r="11" fill="none" stroke="#e5486b" strokeWidth="2.6" /><path d="M20 14v12M14 20h12" stroke="#e5486b" strokeWidth="3" /></>);
    case "safetywing":
      return tile("#eaf3ff", <path d="M20 9l10 4v7c0 6-4 10-10 12-6-2-10-6-10-12v-7z" fill="none" stroke="#2f6fe4" strokeWidth="2.6" />);
    case "deel":
      return tile("#eef1ff", <><circle cx="17" cy="20" r="8" fill="#15357a" /><circle cx="28" cy="27" r="3" fill="#ffb547" /></>);
    case "remote":
      return tile("#eef4ff", <><circle cx="20" cy="20" r="10" fill="none" stroke="#2563eb" strokeWidth="2.6" /><path d="M10 20h20" stroke="#2563eb" strokeWidth="2" /></>);
    case "oyster":
      return tile("#f2fbf6", <><ellipse cx="20" cy="22" rx="11" ry="7" fill="none" stroke="#0f766e" strokeWidth="2.4" /><circle cx="20" cy="20" r="3" fill="#0f766e" /></>);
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
        <circle cx="150" cy="150" r="120" stroke="url(#gr-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={Cn} strokeDashoffset={r2(Cn * (1 - ringP))} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="gr-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#93c5fd" />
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
