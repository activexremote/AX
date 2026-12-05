"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, typed } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { CARTA_EMPRESA, CASO, PROMPT_REVISION, REQUISITOS } from "@/lib/challenges/videos/visado-espana-teletrabajo";

// ══════════════════════════════════════════════════════════
//  Challenge 75 · España: visado de teletrabajo internacional y régimen
//  Beckham al 24 %. Línea GLOBAL · 25 escenas. El guion (tiempos y
//  narración) está en lib/challenges/videos/visado-espana-teletrabajo.ts:
//  los instantes de aquí van atados a esos subtítulos.
//
//  Caso inventado: Valeria Ortiz y la empresa ficticia Northbeam Labs Inc.
//  Requisitos, plazos y cifras: Ley 14/2013, guía de la UGE-CE, RD 1013/2026,
//  art. 93 LIRPF y AEAT, comprobados el 4 y 5 de diciembre de 2026. Las
//  pantallas son recreaciones simplificadas con trazo propio, no capturas.
// ══════════════════════════════════════════════════════════

const C = "#c2410c";
const C_DARK = "#7c2d12";
const GOB = "#a4161a";
const AEAT = "#1d4f91";

const TABS = ["Supuestos", "Umbral", "Documentos", "Costes", "Cronograma", "Beckham", "Alternativas", "Fuentes"];
const FILE = "costes-plazos-teletrabajo-espana.xlsx";

function Avatar({ ini, col, size = 40 }: { ini: string; col: string; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{ini}</span>;
}

/** Cabecera de sede electrónica de la Administración (recreación genérica). */
function GovHeader({ title, sub }: { title: string; sub: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 18px", background: "#fff", borderBottom: `3px solid ${GOB}` }}>
      <span style={{ width: 30, height: 30, borderRadius: 6, background: GOB, color: "#ffd166", display: "grid", placeItems: "center", fontWeight: 900, fontSize: 13 }}>ES</span>
      <div style={{ lineHeight: 1.15 }}>
        <b style={{ fontSize: 14, color: INK }}>{title}</b>
        <div style={{ fontSize: 11.5, color: MUTED }}>{sub}</div>
      </div>
    </div>
  );
}

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="España: visado de teletrabajo internacional y régimen Beckham al 24 %" grad={["#fdba74", "#c2410c"]} />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 250, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  const head = (bg: string, label: string, right?: ReactNode) => (
    <div style={{ padding: "10px 16px", background: bg, color: "#fff", display: "flex", gap: 8, alignItems: "center" }}>
      <b>{label}</b>
      <span style={{ marginLeft: "auto", fontSize: 13 }}>{right}</span>
    </div>
  );
  const docs = ["Pasaporte completo", "Carta de la empresa", "Registro mercantil (Texas)", "3 nóminas + certificado bancario", "Antecedentes apostillados"];
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t < 6000)}>
        {head(GOB, "Expediente UGE-CE · Valeria Ortiz", "8 requisitos")}
        {docs.map((d, i) => (
          <div key={d} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 16px", borderBottom: `1px solid ${LINE}`, ...rise(inn(t, 400 + i * 350, 400), 8) }}>
            <span style={{ width: 22, height: 22, borderRadius: 6, background: t > 900 + i * 350 ? OK : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13 }}>✓</span>
            <span style={{ flex: 1, fontSize: 14.5 }}>{d}</span>
            <Tag tone="ok">Listo</Tag>
          </div>
        ))}
      </div>
      <div style={box(660, 40, 5800, t >= 6000 && t < 11500)}>
        {head(XL, "Umbral 2027 · titular + 1 familiar", "SMI 1.286 € × 14")}
        <div style={{ padding: "18px 22px", display: "grid", gap: 12 }}>
          {[
            ["Titular · 200 %", 3000.67, 3000],
            ["Andrés · 75 %", 1125.25, 1125],
          ].map(([k, v, w], i) => (
            <div key={k as string} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ width: 130, fontSize: 14 }}>{k}</span>
              <span style={{ flex: 1, height: 14, borderRadius: 7, background: "#eef0f4", overflow: "hidden" }}>
                <i style={{ display: "block", height: "100%", width: `${((w as number) / 5000) * 100 * inn(t, 6400 + i * 500, 900)}%`, background: C }} />
              </span>
              <b style={{ width: 90, textAlign: "right" }}>{eur(v as number)} €</b>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", borderRadius: 10, background: "#effaf7", ...pop(inn(t, 8200, 500)) }}>
            <span>Necesita 4.125,92 €/mes · gana <b>5.000 €</b></span>
            <Tag tone="ok">✓ Cumple</Tag>
          </div>
        </div>
      </div>
      <div style={box(60, 310, 11300, t >= 11500 && t < 16500)}>
        {head("#444", "Cronograma 2027")}
        <div style={{ padding: "22px 20px", position: "relative" }}>
          <div style={{ position: "absolute", left: 30, right: 30, top: 48, height: 4, borderRadius: 2, background: "#eef0f4" }} />
          <div style={{ position: "absolute", left: 30, top: 48, height: 4, borderRadius: 2, background: C, width: `${480 * inn(t, 11800, 3000)}px` }} />
          <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
            {[["11 ene", "Llega"], ["1 feb", "Solicitud"], ["1 mar", "Alta SS"], ["mar", "Modelo 149"], ["abr", "TIE"]].map(([d, k], i) => (
              <div key={k} style={{ textAlign: "center", width: 96, ...pop(inn(t, 11900 + i * 550, 400)) }}>
                <i style={{ display: "block", width: 18, height: 18, margin: "17px auto 8px", borderRadius: "50%", background: C, border: "3px solid #fff", boxShadow: "0 0 0 2px #fdba74" }} />
                <b style={{ fontSize: 13.5 }}>{d}</b>
                <div style={{ fontSize: 12.5, color: MUTED }}>{k}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={box(660, 310, 16300, t >= 16500)}>
        {head(AEAT, "Régimen Beckham · modelo 149")}
        <div style={{ padding: "18px 22px", display: "grid", gap: 10, fontSize: 15 }}>
          <span>Alta en la Seguridad Social: <b>01/03/2027</b></span>
          <span>Límite (6 meses): <b style={{ color: BAD }}>01/09/2027</b></span>
          <span style={{ ...pop(inn(t, 17600, 500)) }}>
            <Tag tone="ok">✓ Presentado el 15/03/2027</Tag> <Tag tone="info">24 % hasta 600.000 €</Tag>
          </span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 290, top: 600, width: 700, padding: "12px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 21, textAlign: "center", ...pop(inn(t, 19500, 600)) }}>Residencia de 3 años y el 24 %, sin perder un plazo.</div>
    </div>
  );
}

// ── 03 · Herramientas ─────────────────────────────────────
type Opt = { g: [string, string]; name: string; plan: string };
const JOBS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Presentar",
    at: 3500,
    pickAt: 6500,
    opts: [
      { g: ["UGE", GOB], name: "UGE-CE desde España", plan: "Tasa 790-038" },
      { g: ["C", "#64748b"], name: "Consulado (visado)", plan: "Tasa del consulado" },
      { g: ["Ab", "#334155"], name: "Abogacía colegiada", plan: "Presupuesto" },
    ],
    reason: "Residencia de 3 años de una vez y 20 días con silencio positivo.",
  },
  {
    job: "Seguro",
    at: 9500,
    pickAt: 12000,
    opts: [
      { g: ["DG", "#0e7490"], name: "Registro DGSFP", plan: "Gratis · oficial" },
      { g: ["SS", "#15803d"], name: "Alta en la SS", plan: "Cotización" },
      { g: ["d.", "#111"], name: "Deel (EOR)", plan: "Lo contrata la empresa" },
    ],
    reason: "Comprueba la aseguradora antes de pagar una póliza que no vale.",
  },
  {
    job: "Traducir",
    at: 14500,
    pickAt: 16800,
    opts: [
      { g: ["TJ", "#7c3aed"], name: "Traductor jurado (lista oficial)", plan: "Presupuesto" },
      { g: ["HC", "#475569"], name: "Apostilla (HCCH)", plan: "Según país" },
      { g: ["L", "#64748b"], name: "Legalización (MAEC)", plan: "Si no hay apostilla" },
    ],
    reason: "Sólo valen las juradas para documentos públicos.",
  },
  {
    job: "Beckham",
    at: 19000,
    pickAt: 21500,
    opts: [
      { g: ["149", AEAT], name: "AEAT · modelo 149", plan: "Gratis" },
      { g: ["FN", "#1e3a8a"], name: "Certificado FNMT", plan: "Gratis" },
      { g: ["Cl", "#be123c"], name: "Cl@ve", plan: "Gratis" },
    ],
    reason: "Gratis, pero con 6 meses de plazo improrrogable.",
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
          <Kicker>TRABAJO {ji + 1}</Kicker>
          <b style={{ display: "block", fontSize: 19, margin: "2px 0 12px" }}>{j.job}</b>
          <div style={{ display: "grid", gap: 10 }}>
            {j.opts.map((o, oi) => {
              const picked = oi === 0 && t >= j.pickAt;
              return (
                <div key={o.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 12, border: `2px solid ${picked ? OK : LINE}`, background: picked ? "#effaf7" : "#fff", opacity: t >= j.pickAt && oi > 0 ? 0.55 : 1, ...rise(inn(t, j.at + oi * 300, 400), 8) }}>
                  <Glyph label={o.g[0]} bg={o.g[1]} size={34} />
                  <span style={{ minWidth: 0 }}>
                    <b style={{ display: "block", fontSize: 13.5, lineHeight: 1.2 }}>{o.name}</b>
                    <small style={{ color: MUTED }}>{o.plan}</small>
                  </span>
                </div>
              );
            })}
          </div>
          <p style={{ margin: "14px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950", ...rise(inn(t, j.pickAt + 200, 400), 6) }}>
            <b style={{ color: OK }}>✓ Por qué:</b> {j.reason}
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
      <div style={{ ...panel, left: 80, top: 60, width: 540, padding: 26, ...rise(inn(t, 0, 600), 24) }}>
        <Kicker>CASO DE EJEMPLO (INVENTADO)</Kicker>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 14 }}>
          <Avatar ini="VO" col={C} size={72} />
          <div>
            <b style={{ fontSize: 26 }}>{CASO.nombre}</b>
            <div style={{ color: MUTED, fontSize: 15 }}>
              {CASO.rol} · pasaporte de {CASO.pais}
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gap: 10, marginTop: 20, fontSize: 15 }}>
          {[
            ["Empresa", `${CASO.empresa} · ${CASO.sede}`, 4500],
            ["Fundada", "2019 (más de 1 año de actividad)", 6000],
            ["Contrato", "Indefinido desde marzo de 2024", 7500],
            ["Sueldo", "60.000 € brutos/año · 5.000 €/mes", 10000],
            ["Familia", "Su pareja, Andrés (mexicano)", 11500],
          ].map(([k, v, at]) => (
            <div key={k as string} style={{ display: "flex", gap: 12, padding: "9px 12px", borderRadius: 10, background: "#f6f5fb", ...rise(inn(t, at as number, 400), 8) }}>
              <b style={{ width: 90, color: C_DARK }}>{k}</b>
              <span>{v}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 660, top: 60, width: 540, padding: 24, ...rise(inn(t, 10000, 600), 24) }}>
        <b style={{ fontSize: 18 }}>Ruta del caso</b>
        <svg width="490" height="180" viewBox="0 0 490 180" style={{ display: "block", marginTop: 8 }} aria-hidden>
          <path d="M40 140 C 160 20, 330 20, 450 120" fill="none" stroke="#e3e1ee" strokeWidth="3" strokeDasharray="6 7" />
          <path d="M40 140 C 160 20, 330 20, 450 120" fill="none" stroke={C} strokeWidth="3" pathLength={1} strokeDasharray="1" strokeDashoffset={r2(1 - inn(t, 10500, 2500))} />
          <circle cx="40" cy="140" r="9" fill={INK} />
          <circle cx="450" cy="120" r="11" fill={C} />
          <text x="40" y="170" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>Ciudad de México</text>
          <text x="450" y="152" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>Madrid</text>
          <text x="245" y="30" textAnchor="middle" fontSize="13" fill={MUTED}>11/01/2027 · entrada sin visado (estancia regular)</text>
        </svg>
      </div>
      <div style={{ ...panel, left: 660, top: 340, width: 540, padding: "18px 22px", background: "#fff8e6", border: "1px solid #f5d38a", ...rise(inn(t, 15000, 600), 16) }}>
        <b style={{ color: "#8a5a00" }}>Información general, no asesoramiento</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45, color: "#5c4a1e" }}>Requisitos y cifras de fuentes oficiales comprobadas el 4 y 5 de diciembre de 2026. Cambian: confírmalos con la UGE-CE o el consulado y con profesionales colegiados.</p>
      </div>
    </div>
  );
}

// ── 05 · Enlaces y cuentas ────────────────────────────────
function Cuentas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 840, height: 580, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <Kicker>PREPARACIÓN · ENLACES Y CUENTAS</Kicker>
        <h3 style={{ margin: "6px 0 16px", fontSize: 28, letterSpacing: "-0.02em" }}>Abre estas cinco pestañas</h3>
        <LinkList
          t={t}
          y0={222}
          step={75}
          rows={[
            { g: <Glyph label="UGE" bg={GOB} size={36} />, name: "UGE-CE · solicitudes", url: "inclusion.gob.es/web/unidadgrandesempresas/solicitudes", plan: "Oficial", at: 3000 },
            { g: <Glyph label="PDF" bg="#64748b" size={36} />, name: "Guía UGE-CE · documentación titulares", url: "inclusion.gob.es › informacion-documentacion-titulares", plan: "Oficial", at: 5500 },
            { g: <Glyph label="BOE" bg="#1f2937" size={36} />, name: "Ley 14/2013 consolidada", url: "boe.es/buscar/act.php?id=BOE-A-2013-10074", plan: "Arts. 62 y 74 bis–76", at: 8000 },
            { g: <Glyph label="149" bg={AEAT} size={36} />, name: "AEAT · modelo 149", url: "sede.agenciatributaria.gob.es › G606", plan: "Gratis", at: 12500 },
            { g: <Glyph label="FN" bg="#1e3a8a" size={36} />, name: "Certificado digital o Cl@ve", url: "sede.fnmt.gob.es · clave.gob.es", plan: "Necesitas NIE", at: 16000, warn: true },
          ]}
        />
      </div>
      <div style={{ ...panel, left: 930, top: 150, width: 300, padding: 20, ...pop(inn(t, 9000, 500)) }}>
        <b style={{ fontSize: 16 }}>Lee la guía de la UGE-CE entera</b>
        <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Seis páginas. Cada «no se aceptan» que pone es un requerimiento que te ahorras.</p>
      </div>
    </div>
  );
}

// ── 06 · El kit ───────────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: "#107c41", file: FILE, use: "Umbral, documentos, costes, cronograma, Beckham y alternativas.", at: 3000 },
  { ext: "DOCX", color: "#2b579a", file: "guia-senior-visado-teletrabajo-espana.docx", use: "Requisitos con su artículo, riesgos y preguntas.", at: 8500 },
  { ext: "ZIP", color: "#7c3aed", file: "documentos-modelo-teletrabajo-espana.zip", use: "Carta de empresa, declaraciones, escrito y cartas.", at: 9800 },
  { ext: "CSV", color: "#00897b", file: "checklist-documentacion-apostillas.csv", use: "Apostilla, traducción y caducidad de cada papel.", at: 11000 },
  { ext: "ICS", color: C, file: "calendario-obligaciones-espana.ics (+ .csv)", use: "Resolución, alta, TIE, 149 y renovación con avisos.", at: 13000 },
  { ext: "MD", color: "#3d3950", file: "prompts-revision-expediente.md", use: "Revisión del expediente y consultas preparadas.", at: 14500 },
];

function Descargables({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        El kit: <em>7 archivos</em> para tu expediente
      </h2>
      {KIT.map((f, i) => {
        const on = t >= f.at && t < f.at + 2600;
        return (
          <div key={f.file} style={{ ...panel, left: 60 + (i % 3) * 395, top: 170 + Math.floor(i / 3) * 190, width: 370, height: 165, padding: 20, display: "flex", gap: 16, ...pop(inn(t, 600 + i * 220, 500)), ...ring(on) }}>
            <FileIcon ext={f.ext} color={f.color} />
            <div style={{ minWidth: 0 }}>
              <b style={{ display: "block", fontSize: 14, wordBreak: "break-all", lineHeight: 1.3 }}>{f.file}</b>
              <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.4, color: "#3d3950" }}>{f.use}</p>
              <span style={{ display: "inline-block", marginTop: 8, color: C_DARK, fontWeight: 700, fontSize: 13 }}>↓ Descargar</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── 07 · Supuestos ────────────────────────────────────────
function Supuestos({ t }: SceneProps) {
  const ing = t < 11500 ? typed("5000", t, 10800, 8) : "5000";
  const cell = t < 4500 ? "C4" : t < 10500 ? "C7" : t < 16000 ? "C10" : "C14";
  const fx = t < 10500 ? (t < 7500 ? "UGE-CE (desde España)" : "=SIFECHA(C7;C13;\"m\") → 35 meses ✓") : t < 16000 ? (t < 12500 ? ing : "=C10*12 → 60.000 €/año") : "=DIA.LAB(C13;20) → 01/03/2027";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={760} h={630} url={`${FILE} · Supuestos`} style={rise(inn(t, 0, 600), 30)}>
        <SheetShell file={FILE} tabs={TABS} active="Supuestos" cell={cell} formula={fx}>
          <div style={{ display: "grid", gridTemplateColumns: "34px 380px 1fr", fontSize: 13 }}>
            <KV r={3} k={<b style={{ color: C_DARK }}>Tú</b>} v="" />
            <KV r={4} k="Nacionalidad (tercer Estado)" v={t > 5000 ? "México" : ""} input on={t >= 4500 && t < 6500} />
            <KV r={5} k="Vía" v={t > 6000 ? "UGE-CE" : ""} input on={t >= 5800 && t < 7500} />
            <KV r={6} k="Relación (empleo / profesional)" v={t > 7000 ? "Empleo" : ""} input on={t >= 6800 && t < 8500} />
            <KV r={7} k="Inicio de la relación" v={t > 8000 ? "01/03/2024" : ""} input on={t >= 7800 && t < 10500} />
            <KV r={8} k="Constitución de la empresa" v={t > 10600 ? "15/06/2019" : ""} input on={t >= 10500 && t < 11000} />
            <KV r={9} k={<b style={{ color: C_DARK }}>Dinero y familia</b>} v="" />
            <KV r={10} k="Ingresos brutos al mes (€)" v={ing ? es(Number(ing)) : ""} input on={t >= 10800 && t < 13500} />
            <KV r={11} k="Familiares que vienen" v={t > 13800 ? "1" : ""} input on={t >= 13500 && t < 15000} />
            <KV r={12} k={<b style={{ color: C_DARK }}>Fechas</b>} v="" />
            <KV r={13} k="Solicitud" v={t > 16400 ? "01/02/2027" : ""} input on={t >= 16000 && t < 18000} />
            <KV r={14} k="Alta en la Seguridad Social" v={t > 18200 ? "01/03/2027" : ""} input on={t >= 18000 && t < 20500} />
            <KV r={15} k="¿3 meses de relación?" v={<span style={{ color: OK }}>{t > 9000 ? "✓ 35 meses" : ""}</span>} calc on={t >= 8500 && t < 10500} />
            <KV r={16} k="¿1 año de empresa?" v={<span style={{ color: OK }}>{t > 11000 ? "✓ 7,6 años" : ""}</span>} calc />
            <KV r={17} k="Límite modelo 149 (alta + 6 meses)" v={t > 19000 ? "01/09/2027" : ""} calc on={t > 19000} />
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 70, width: 370, padding: 22, ...rise(inn(t, 16000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Las dos fechas que mandan</b>
        <div style={{ display: "grid", gap: 10, marginTop: 12, fontSize: 14 }}>
          <span style={{ padding: "8px 12px", borderRadius: 10, background: "#fff4ec" }}>
            <b>Solicitud</b> → resolución, prórroga de estancia, TIE
          </span>
          <span style={{ padding: "8px 12px", borderRadius: 10, background: "#ecf2fb", ...rise(inn(t, 18200, 400), 6) }}>
            <b>Alta en la SS</b> → plazo del modelo 149
          </span>
        </div>
      </div>
      <Turn t={t} at={20500} min={4} />
    </div>
  );
}

// ── 08 · Dos vías ─────────────────────────────────────────
function DosVias({ t }: SceneProps) {
  const col = (x: number, at: number, on: boolean, head: string, sub: string, rows: [string, string][], tone: string) => (
    <div style={{ ...panel, left: x, top: 140, width: 540, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 20), ...ring(on) }}>
      <div style={{ padding: "14px 20px", background: tone, color: "#fff" }}>
        <b style={{ fontSize: 22 }}>{head}</b>
        <div style={{ fontSize: 14, opacity: 0.9 }}>{sub}</div>
      </div>
      <div style={{ padding: "8px 20px 16px" }}>
        {rows.map(([k, v], i) => (
          <div key={k} style={{ display: "flex", gap: 12, padding: "11px 0", borderBottom: `1px solid ${LINE}`, fontSize: 15, ...rise(inn(t, at + 500 + i * 350, 400), 6) }}>
            <b style={{ width: 120, color: MUTED }}>{k}</b>
            <span>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        ¿Desde dónde lo pides? <em>Dos vías</em>
      </h2>
      {col(70, 4000, t >= 4000 && t < 10000, "Consulado", "Desde tu país de residencia", [
        ["Qué obtienes", "Visado de hasta 1 año"],
        ["Plazo", "10 días hábiles (art. 75.5)"],
        ["Después", "60 días antes de caducar → residencia UGE-CE"],
        ["Ideal si", "Necesitas visado para entrar"],
      ], "#475569")}
      {col(670, 10000, t >= 10000, "UGE-CE", "Desde España, en estancia regular", [
        ["Qué obtienes", "Residencia de hasta 3 años"],
        ["Plazo", "20 días · silencio positivo (art. 76.1)"],
        ["Mientras", "Tu estancia queda prorrogada"],
        ["Renovación", "Por 2 años, en línea"],
      ], GOB)}
      <div style={{ ...panel, left: 290, top: 560, width: 700, padding: "14px 20px", background: "#ffb547", textAlign: "center", fontWeight: 800, fontSize: 19, ...pop(inn(t, 20500, 500)) }}>Valeria entra sin visado y presenta desde Madrid el 01/02/2027</div>
    </div>
  );
}

// ── 09 · Requisitos ───────────────────────────────────────
function Requisitos({ t }: SceneProps) {
  const ats = [4000, 5500, 15500, 17000, 20500, 22500, 24000, 25500];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 50, top: 40, width: 800, height: 630, padding: "22px 26px", ...rise(inn(t, 0, 600), 24) }}>
        <Kicker>LEY 14/2013 · TELETRABAJO DE CARÁCTER INTERNACIONAL</Kicker>
        <h3 style={{ margin: "4px 0 14px", fontSize: 25, letterSpacing: "-0.02em" }}>Los 8 requisitos, con su artículo</h3>
        <div style={{ display: "grid", gap: 8 }}>
          {REQUISITOS.map((r, i) => {
            const ok = t > ats[i] + 600;
            return (
              <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 12px", borderRadius: 12, border: `2px solid ${ok ? "#bfe7df" : LINE}`, ...rise(inn(t, ats[i], 400), 8) }}>
                <span style={{ width: 26, height: 26, borderRadius: "50%", background: ok ? OK : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, flex: "none" }}>✓</span>
                <b style={{ width: 98, flex: "none" }}>{r.k}</b>
                <span style={{ flex: 1, fontSize: 13.5, lineHeight: 1.3 }}>{r.v}</span>
                <Tag tone="mute">{r.art}</Tag>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 880, top: 80, width: 350, padding: 22, ...pop(inn(t, 9000, 500)) }}>
        <b style={{ fontSize: 17 }}>El límite del 20 %</b>
        <div style={{ display: "flex", height: 34, borderRadius: 8, overflow: "hidden", marginTop: 14 }}>
          <span style={{ flex: 80 * inn(t, 9500, 800) + 0.01, background: C, color: "#fff", fontWeight: 800, display: "grid", placeItems: "center", fontSize: 13 }}>Fuera de España</span>
          <span style={{ flex: 20 * inn(t, 10300, 600) + 0.01, background: "#ffb547", fontWeight: 800, display: "grid", placeItems: "center", fontSize: 13 }}>≤20 %</span>
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>Sólo si eres <b>profesional</b> y como relación mercantil. Con relación <b>laboral</b>, sólo empresas de fuera.</p>
      </div>
      <div style={{ ...panel, left: 880, top: 330, width: 350, padding: 22, background: "#ecf2fb", ...pop(inn(t, 15500, 500)) }}>
        <b style={{ fontSize: 16, color: AEAT }}>¿Autónomo con sociedad propia?</b>
        <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#1e3a5f" }}>La UGE-CE da por supuesta la antigüedad si acreditas el 100 % de la empresa y más de un año de actividad, pero pide impuesto de sociedades, inversiones y empleados.</p>
      </div>
    </div>
  );
}

// ── 10 · Umbral ───────────────────────────────────────────
function Umbral({ t }: SceneProps) {
  const cell = t < 6000 ? "C4" : t < 11500 ? "C6" : t < 17000 ? "C9" : "C12";
  const fx = t < 6000 ? "1286" : t < 11500 ? "=C6*2 → 36.008 €" : t < 17000 ? "=C6*0,75/12 → 1.125,25 €/mes" : "=C8+C10+C11 → 4.125,92 €/mes";
  const rows: [string, string, number, boolean?][] = [
    ["SMI mensual 2027 (RD 1013/2026)", "1.286 €", 500],
    ["SMI anual (× 14 pagas)", "18.004 €", 3000],
    ["Titular · 200 % al año", "36.008 €", 6200],
    ["Titular · 200 % al mes (÷ 12)", "3.000,67 €", 9000],
    ["Primer familiar · 75 % al mes", "1.125,25 €", 12500],
    ["Cada familiar más · 25 % al mes", "375,08 €", 14000],
    ["Familiares adicionales", "0", 14500],
    ["Necesitas al mes (bruto)", "4.125,92 €", 17000, true],
    ["Ganas al mes (bruto)", "5.000,00 €", 18500],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={760} h={630} url={`${FILE} · Umbral`} style={rise(inn(t, 0, 600), 30)}>
        <SheetShell file={FILE} tabs={TABS} active="Umbral" cell={cell} formula={fx}>
          <div style={{ display: "grid", gridTemplateColumns: "34px 420px 1fr", fontSize: 13.5 }}>
            {rows.map(([k, v, at, hl], i) => (
              <KV key={k} r={4 + i} k={k} v={t > at ? v : ""} calc={i > 0 && i !== 6} input={i === 0 || i === 6} on={hl ? t > at : t >= at && t < at + 2500} />
            ))}
            <KV r={13} k={<b>Resultado</b>} v={t > 19500 ? <span style={{ color: OK }}>✓ Cumple (+874,08 €)</span> : ""} calc on={t > 19500} />
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 60, width: 380, padding: 22, ...rise(inn(t, 6000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Titular + Andrés</b>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 18, height: 230, marginTop: 16 }}>
          {[
            ["Titular", 3000.67, C, 6400],
            ["+ Andrés", 1125.25, "#fb923c", 12600],
            ["Gana", 5000, OK, 18600],
          ].map(([k, v, col, at]) => (
            <div key={k as string} style={{ flex: 1, textAlign: "center" }}>
              <b style={{ fontSize: 13 }}>{inn(t, at as number, 600) > 0 ? `${es(Math.round((v as number) * inn(t, at as number, 900)))} €` : ""}</b>
              <div style={{ height: ((v as number) / 5000) * 190 * inn(t, at as number, 900), background: col as string, borderRadius: "8px 8px 0 0", marginTop: 4 }} />
              <small style={{ color: MUTED }}>{k}</small>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 850, top: 410, width: 380, padding: 20, background: "#fff8e6", border: "1px solid #f5d38a", ...pop(inn(t, 22000, 500)) }}>
        <b style={{ color: "#8a5a00" }}>Brutos y demostrables</b>
        <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#5c4a1e" }}>3 nóminas + certificado bancario sellado del mismo periodo, con los cobros marcados. Si presentas en 2026, rige el SMI 2026: 34.188 €/año.</p>
      </div>
      <Turn t={t} at={22500} min={4} />
    </div>
  );
}

// ── 11 · Carta de la empresa ──────────────────────────────
function EmpresaCarta({ t }: SceneProps) {
  const lines = CARTA_EMPRESA.split("\n").filter((l) => l.trim() !== "").slice(1, 13);
  const hlLine = (l: string) => (t >= 9000 && t < 16000 && /exclusivamente|autoriza expresamente/.test(l)) || (t >= 4000 && t < 9000 && /Puesto|Retribución/.test(l));
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 36, width: 720, height: 640, padding: "26px 34px", fontFamily: "Georgia, serif", ...rise(inn(t, 0, 600), 24) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `2px solid ${INK}`, paddingBottom: 8, marginBottom: 12 }}>
          <b style={{ fontFamily: "inherit", fontSize: 18 }}>NORTHBEAM LABS INC.</b>
          <small style={{ color: MUTED, fontFamily: "system-ui" }}>Empresa ficticia · Austin, TX</small>
        </div>
        {lines.map((l, i) => (
          <p key={i} style={{ margin: "0 0 6px", fontSize: 12.6, lineHeight: 1.42, padding: "1px 4px", borderRadius: 4, background: hlLine(l) ? "#ffe9a8" : undefined, ...rise(inn(t, 300 + i * 160, 300), 4) }}>
            {l}
          </p>
        ))}
      </div>
      <div style={{ ...panel, left: 820, top: 60, width: 400, padding: 22, ...rise(inn(t, 4000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Lo que pide la guía de la UGE-CE</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12, fontSize: 14 }}>
          {[
            ["Perfil del puesto y funciones", 4200],
            ["Sueldo en euros", 6000],
            ["«Exclusivamente por medios telemáticos»", 9200],
            ["Autorización expresa desde España", 12000],
            ["Compromiso de Seguridad Social", 14000],
          ].map(([k, at]) => (
            <span key={k as string} style={{ display: "flex", gap: 8, alignItems: "center", ...rise(inn(t, at as number, 300), 6) }}>
              <b style={{ color: OK }}>✓</b> {k}
            </span>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 820, top: 340, width: 400, padding: 22, ...pop(inn(t, 16000, 500)) }}>
        <b style={{ fontSize: 16 }}>+ Registro mercantil de la empresa</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Certificado oficial del país de la empresa con fecha de constitución y actividad. En Texas lo emite la Secretaría de Estado. Apostillado y con traducción jurada.</p>
      </div>
      <Toast t={t} at={21000} until={26000} x={820} y={600}>
        ✓ Carta modelo en el zip del kit
      </Toast>
    </div>
  );
}

// ── 12 · Seguridad Social ─────────────────────────────────
function SeguridadSocial({ t }: SceneProps) {
  const opt = (x: number, at: number, on: boolean, title: string, who: string, body: string, tone: string) => (
    <div style={{ ...panel, left: x, top: 150, width: 370, height: 330, padding: 22, ...rise(inn(t, at, 500), 20), ...ring(on) }}>
      <Tag tone="mute">{who}</Tag>
      <b style={{ display: "block", fontSize: 19, margin: "10px 0 8px", color: tone }}>{title}</b>
      <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.5, color: "#3d3950" }}>{body}</p>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Seguridad Social: <em>tres casos</em>
      </h2>
      {opt(60, 4000, t >= 4000 && t < 11500, "Alta en el Régimen General", "EMPLEO · OPCIÓN A", "Tu empresa se registra en la TGSS como empresa sin establecimiento en España y te da de alta antes de que empieces a trabajar desde aquí. Es la vía de Valeria.", OK)}
      {opt(455, 11500, t >= 11500 && t < 18500, "Certificado de legislación aplicable", "EMPLEO · OPCIÓN B", "Sólo si hay convenio de Seguridad Social y tu país emite un certificado que diga expresamente que cubre el teletrabajo desde España. No valen solicitudes en trámite.", "#4a3bd6")}
      {opt(850, 18500, t >= 18500 && t < 22500, "Alta en el RETA", "PROFESIONAL", "Si facturas como autónomo, te das de alta en el RETA. Aquí no cabe importar el derecho por convenio.", C_DARK)}
      <div style={{ ...panel, left: 240, top: 520, width: 800, padding: "14px 20px", background: "#fdecea", ...pop(inn(t, 22500, 500)) }}>
        <b style={{ color: "#b3261e" }}>¿La empresa no quiere registrarse en España?</b> <span style={{ color: "#5c1d18" }}>Un Employer of Record te contrata aquí, pero entonces tu empleador está en España y ya no es este visado: cambia la vía.</span>
      </div>
    </div>
  );
}

// ── 13 · Seguro ───────────────────────────────────────────
function Seguro({ t }: SceneProps) {
  const pols = [
    { n: "Seguro de viaje", ok: false, why: "No vale: es de viaje", at: 10500 },
    { n: "Póliza de reembolso", ok: false, why: "No vale: sólo reembolsa", at: 11300 },
    { n: "Salud con copago 10 €/visita", ok: false, why: "No vale: tiene copagos", at: 12100 },
    { n: "Salud completa sin copagos ni carencias", ok: true, why: "Vale si la aseguradora está en la DGSFP", at: 12900 },
  ];
  const q = typed("Northbeam Salud S.A.", t, 15800, 14);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 560, padding: 24, ...rise(inn(t, 0, 600), 20) }}>
        <Kicker>¿NECESITAS SEGURO PRIVADO?</Kicker>
        <div style={{ display: "grid", gap: 10, marginTop: 14, fontSize: 15 }}>
          <div style={{ padding: "12px 14px", borderRadius: 12, background: "#effaf7", ...rise(inn(t, 500, 400), 8) }}>
            <b>Alta en la Seguridad Social española</b> → ya tienes sanidad pública. La guía de la UGE-CE no pide seguro.
          </div>
          <div style={{ padding: "12px 14px", borderRadius: 12, background: "#fff8e6", ...rise(inn(t, 5500, 400), 8) }}>
            <b>Certificado de tu país sin sanidad en España</b> → seguro privado de aseguradora autorizada para operar en España.
          </div>
        </div>
        <div style={{ display: "grid", gap: 8, marginTop: 16 }}>
          {pols.map((p) => (
            <div key={p.n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 10, border: `2px solid ${p.ok ? OK : "#f3c1bb"}`, ...rise(inn(t, p.at, 400), 8) }}>
              <b style={{ color: p.ok ? OK : BAD, width: 18 }}>{p.ok ? "✓" : "✕"}</b>
              <span style={{ flex: 1, fontSize: 14 }}>{p.n}</span>
              <Tag tone={p.ok ? "ok" : "bad"}>{p.why}</Tag>
            </div>
          ))}
        </div>
      </div>
      <AppWindow x={660} y={60} w={560} h={430} url="dgsfp.mineco.gob.es · registro de entidades" style={rise(inn(t, 15000, 600), 24)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: 20, fontSize: 13.5 }}>
          <b style={{ fontSize: 16 }}>Registro administrativo de entidades aseguradoras</b>
          <div style={{ marginTop: 14, display: "flex", gap: 8 }}>
            <span style={{ flex: 1, padding: "9px 12px", border: `1px solid ${LINE}`, borderRadius: 8 }}>
              {q}
              {t > 15800 && t < 17500 ? <Caret t={t} /> : null}
            </span>
            <span style={{ padding: "9px 14px", borderRadius: 8, background: "#0e7490", color: "#fff", fontWeight: 700 }}>Buscar</span>
          </div>
          <div style={{ marginTop: 16, padding: 14, borderRadius: 10, background: "#f6f5fb", ...rise(inn(t, 18000, 500), 8) }}>
            <b>Resultado</b>
            <div style={{ color: MUTED, marginTop: 4 }}>Nombre ficticio de ejemplo: busca el nombre exacto de tu aseguradora y comprueba que figura como autorizada para el ramo de enfermedad.</div>
          </div>
        </div>
      </AppWindow>
      <Cursor t={t} path={[[15300, [1100, 600]], [15700, [900, 190]], [17600, [1150, 190]], [19500, [1000, 300]]]} clicks={[15800, 17700]} />
    </div>
  );
}

// ── 14 · Documentos ───────────────────────────────────────
const DOCS: [string, string, string, string, number][] = [
  ["01", "Formulario MIT firmado", "Tú", "Tengo", 4500],
  ["02", "Pasaporte completo (todas las páginas)", "Tú", "Tengo", 5200],
  ["03", "Tasa 790-038 pagada", "Tú", "Pendiente", 5900],
  ["04", "Contrato de trabajo (≥ 3 meses)", "Empresa", "Tengo", 6600],
  ["05", "3 nóminas + certificado bancario", "Banco", "Pedido", 7600],
  ["06", "Título universitario apostillado", "Universidad", "Tengo", 11000],
  ["07", "Currículum (traducción simple)", "Tú", "Tengo", 11600],
  ["08", "Carta de la empresa", "Empresa", "Pedido", 12200],
  ["09", "Registro mercantil (Texas)", "Secretaría de Estado", "Falta", 12800],
  ["10", "Antecedentes penales México", "FGR / apostilla", "Falta", 13400],
  ["11", "Declaración responsable 5 años", "Tú", "Tengo", 14000],
  ["12", "Escrito explicativo", "Tú", "Falta", 17000],
];

function Documentos({ t }: SceneProps) {
  const tone = (s: string) => (s === "Tengo" ? "ok" : s === "Falta" ? "bad" : "warn");
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={26} w={900} h={650} url={`${FILE} · Documentos`} style={rise(inn(t, 0, 600), 30)}>
        <SheetShell file={FILE} tabs={TABS} active="Documentos" cell="E5" formula='=CONTAR.SI(E2:E13;"Falta") → 3 por pedir'>
          <Grid
            t={t}
            at={0}
            every={0}
            rowH={38}
            font={13}
            cols={[
              { h: "Nº", w: 46, align: "center" },
              { h: "Documento", w: 380 },
              { h: "Quién lo emite", w: 200 },
              { h: "Estado", w: 120, align: "center" },
              { h: "Apostilla / trad.", w: 140, align: "center" },
            ]}
            rows={DOCS.map(([n, d, w, s, at]) => [
              n,
              <span key="d" style={{ opacity: inn(t, at, 300) }}>{d}</span>,
              <span key="w" style={{ opacity: inn(t, at, 300), color: MUTED }}>{w}</span>,
              t > at + 300 ? <Tag key="s" tone={tone(s)}>{s}</Tag> : "",
              t > at + 300 ? (/apostill|Registro|Antecedentes/.test(d) ? <Tag key="a" tone="info">Sí · jurada</Tag> : <span key="a" style={{ color: MUTED }}>—</span>) : "",
            ])}
          />
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 970, top: 90, width: 270, padding: 20, ...pop(inn(t, 17000, 500)) }}>
        <b style={{ fontSize: 16 }}>El escrito explicativo</b>
        <p style={{ margin: "8px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>La propia guía de la UGE-CE lo recomienda: un índice y una línea por requisito con el documento que lo prueba.</p>
      </div>
      <Turn t={t} at={21500} min={5} />
    </div>
  );
}

// ── 15 · Apostillas y traducciones ────────────────────────
function Apostillas({ t }: SceneProps) {
  const steps: [string, string, number][] = [
    ["Documento original", "Antecedentes, título, registro mercantil", 4000],
    ["Apostilla", "En el país que lo emite (Convenio de La Haya)", 5800],
    ["Traducción jurada", "Traductor de la lista de Exteriores", 10000],
    ["Al expediente", "PDF con apostilla y traducción juntas", 13000],
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Lo que retrasa semanas: <em>apostilla y traducción</em>
      </h2>
      <div style={{ position: "absolute", left: 60, top: 160, display: "flex", gap: 14, alignItems: "center" }}>
        {steps.map(([k, v, at], i) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ ...panel, position: "relative", width: 250, height: 170, padding: 18, ...pop(inn(t, at, 500)) }}>
              <b style={{ fontSize: 32, color: C }}>{i + 1}</b>
              <b style={{ display: "block", fontSize: 17 }}>{k}</b>
              <small style={{ display: "block", color: MUTED, marginTop: 6, fontSize: 13.5, lineHeight: 1.35 }}>{v}</small>
            </div>
            {i < 3 && <span style={{ color: "#ffb547", fontSize: 28, opacity: inn(t, at + 600, 300) }}>→</span>}
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 60, top: 380, width: 560, padding: 22, ...rise(inn(t, 15500, 500), 12) }}>
        <b style={{ fontSize: 16 }}>Traducción simple vale para</b>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, color: "#3d3950" }}>El currículum. Los documentos públicos extranjeros, siempre jurada.</p>
      </div>
      <div style={{ ...panel, left: 660, top: 380, width: 560, padding: 22, background: "#fff8e6", ...pop(inn(t, 19500, 500)) }}>
        <b style={{ color: "#8a5a00", fontSize: 16 }}>Truco: el antecedente penal, el último</b>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.45, color: "#5c4a1e" }}>Tiene fecha y la UGE-CE lo quiere reciente. Pide todo lo demás primero y deja el antecedente para el final.</p>
      </div>
    </div>
  );
}

// ── 16 · Presentar en la UGE-CE ───────────────────────────
function Ugece({ t }: SceneProps) {
  const files = ["01-formulario-MIT.pdf", "02-pasaporte-completo.pdf", "03-tasa-790-038.pdf", "04-contrato.pdf", "05-nominas-y-banco.pdf", "06-titulo.pdf", "08-carta-empresa.pdf", "12-escrito-explicativo.pdf"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={760} h={630} url={t < 6000 ? "sede · modelo 790 código 038" : "inclusion.gob.es · UGE-CE · solicitud"} style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#f7f7f9", color: INK, fontSize: 13.5 }}>
          <GovHeader title={t < 6000 ? "Tasa modelo 790 · código 038" : "Unidad de Grandes Empresas y Colectivos Estratégicos"} sub={t < 6000 ? "Autorizaciones de residencia y trabajo" : "Teletrabajo de carácter internacional · solicitud inicial"} />
          {t < 6000 ? (
            <div style={{ padding: 22, display: "grid", gap: 10 }}>
              {["NIF/NIE o pasaporte", "Apellidos y nombre", "Tipo de autorización"].map((k, i) => (
                <label key={k} style={{ display: "grid", gap: 4, ...rise(inn(t, 400 + i * 400, 300), 6) }}>
                  <small style={{ color: MUTED }}>{k}</small>
                  <span style={{ padding: "8px 10px", background: "#fff", border: `1px solid ${LINE}`, borderRadius: 6 }}>{i === 0 ? "Pasaporte ●●●●●●" : i === 1 ? "ORTIZ, VALERIA" : "Autorización inicial de residencia · Ley 14/2013"}</span>
                </label>
              ))}
              <span style={{ marginTop: 8, padding: "10px 14px", borderRadius: 8, background: GOB, color: "#fff", fontWeight: 700, width: "fit-content", ...pop(inn(t, 2600, 300)) }}>Descargar impreso y pagar</span>
              <Tag tone="info" style={{ width: "fit-content" }}>El importe aparece en el modelo al rellenarlo</Tag>
            </div>
          ) : (
            <div style={{ padding: 20 }}>
              <b>Documentación adjunta</b>
              <div style={{ display: "grid", gap: 6, marginTop: 10 }}>
                {files.map((f, i) => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 10px", background: "#fff", border: `1px solid ${LINE}`, borderRadius: 8, ...rise(inn(t, 6500 + i * 550, 300), 6), ...(t >= 12000 && t < 17000 && i < 3 ? { boxShadow: "inset 0 0 0 2px #e08a00" } : {}) }}>
                    <FileIcon ext="PDF" color="#b91c1c" size={18} />
                    <code style={{ flex: 1, fontSize: 12.5 }}>{f}</code>
                    <Tag tone="ok">Subido</Tag>
                  </div>
                ))}
              </div>
              <span style={{ display: "inline-block", marginTop: 14, padding: "10px 16px", borderRadius: 8, background: t > 20000 ? OK : GOB, color: "#fff", fontWeight: 700 }}>{t > 20000 ? "✓ Solicitud registrada · 01/02/2027" : "Firmar y enviar"}</span>
            </div>
          )}
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 840, top: 70, width: 390, padding: 22, ...rise(inn(t, 12000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Un archivo por requisito</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Con el número del checklist delante. Quien tramita encuentra cada prueba en segundos.</p>
      </div>
      <div style={{ ...panel, left: 840, top: 260, width: 390, padding: 22, background: "#fff8e6", border: "1px solid #f5d38a", ...pop(inn(t, 17000, 500)) }}>
        <b style={{ color: "#8a5a00", fontSize: 16 }}>Guarda la prueba de que estás en España</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#5c4a1e" }}>Tarjeta de embarque y sello de entrada. Pueden pedirte que acredites tu presencia al presentar.</p>
      </div>
      <Cursor t={t} path={[[1800, [400, 640]], [2500, [190, 345]], [19000, [190, 345]], [19700, [150, 585]], [22000, [500, 640]]]} clicks={[2600, 19800]} />
      <Turn t={t} at={21500} min={4} />
    </div>
  );
}

// ── 17 · Plazos y TIE ─────────────────────────────────────
function PlazosTie({ t }: SceneProps) {
  const ms = [
    { d: "01/02", k: "Solicitud", s: "Prorroga tu estancia", at: 0 },
    { d: "≤ 01/03", k: "Resolución", s: "20 días hábiles · silencio positivo", at: 4500 },
    { d: "01/03", k: "Alta en la SS", s: "Antes de empezar a trabajar", at: 9500 },
    { d: "mar–abr", k: "Cita TIE", s: "Autorización > 6 meses", at: 14500 },
    { d: "2030", k: "Renovación", s: "Por 2 años, en línea", at: 19000 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Los plazos de Valeria · <em>2027</em>
      </h2>
      <div style={{ position: "absolute", left: 100, right: 100, top: 300, height: 6, borderRadius: 3, background: "rgba(255,255,255,.15)" }} />
      <div style={{ position: "absolute", left: 100, top: 300, height: 6, borderRadius: 3, background: "#fdba74", width: 1080 * inn(t, 300, 20000) }} />
      {ms.map((m, i) => (
        <div key={m.k} style={{ position: "absolute", left: 100 + i * 255 - 90, top: 200, width: 180, textAlign: "center", ...pop(inn(t, m.at + 200, 500)) }}>
          <b style={{ color: "#fdba74", fontSize: 22 }}>{m.d}</b>
          <i style={{ display: "block", width: 26, height: 26, margin: "26px auto 18px", borderRadius: "50%", background: "#fff", border: `6px solid ${C}` }} />
          <div style={{ ...panel, position: "relative", padding: "12px 10px" }}>
            <b style={{ display: "block", fontSize: 16 }}>{m.k}</b>
            <small style={{ color: MUTED, fontSize: 13 }}>{m.s}</small>
          </div>
        </div>
      ))}
      <div style={{ ...panel, left: 240, top: 540, width: 800, padding: "14px 20px", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 14, ...rise(inn(t, 5000, 500), 10) }}>
        Resolución máx. = DIA.LAB(01/02/2027; 20) → <b>01/03/2027</b> · el reloj de la renovación empieza con la autorización
      </div>
    </div>
  );
}

// ── 18 · Familia ──────────────────────────────────────────
function Familia({ t }: SceneProps) {
  const who = [
    { k: "Cónyuge o pareja", at: 300 },
    { k: "Hijos menores o dependientes", at: 1200 },
    { k: "Ascendientes a cargo", at: 2100 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 560, padding: 24, ...rise(inn(t, 0, 600), 20) }}>
        <Kicker>FAMILIA</Kicker>
        <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
          {who.map((w) => (
            <div key={w.k} style={{ padding: "12px 14px", borderRadius: 12, background: "#f6f5fb", fontSize: 16, fontWeight: 700, ...rise(inn(t, w.at, 400), 8) }}>
              {w.k}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16, padding: "12px 14px", borderRadius: 12, background: "#effaf7", fontSize: 14.5, lineHeight: 1.45, ...rise(inn(t, 5000, 400), 8) }}>
          A la vez que tú o después. Su autorización les permite <b>trabajar sin restricciones</b>, por cuenta propia o ajena (Ley 14/2013, disp. adicional 4.ª).
        </div>
        <div style={{ marginTop: 10, padding: "12px 14px", borderRadius: 12, background: "#fff8e6", fontSize: 14.5, lineHeight: 1.45, ...rise(inn(t, 11000, 400), 8) }}>
          Prueba del vínculo: certificado de matrimonio o de pareja registrada, <b>apostillado y traducido</b>.
        </div>
      </div>
      <div style={{ ...panel, left: 660, top: 60, width: 560, padding: 24, ...rise(inn(t, 16000, 600), 20) }}>
        <b style={{ fontSize: 17 }}>Cómo sube el umbral (2027, al mes)</b>
        <Grid
          t={t}
          at={16300}
          every={400}
          cols={[
            { h: "Unidad familiar", w: 230 },
            { h: "Fórmula", w: 150 },
            { h: "€/mes", w: 120, align: "right" },
          ]}
          rows={[
            ["Titular", "200 % SMI", "3.000,67"],
            ["+ 1 familiar", "+ 75 % SMI", "4.125,92"],
            ["+ 2 familiares", "+ 25 % SMI", "4.501,00"],
            ["+ 3 familiares", "+ 25 % SMI", "4.876,08"],
          ]}
          hl={[1]}
        />
      </div>
    </div>
  );
}

// ── 19 · Beckham ──────────────────────────────────────────
function Beckham({ t }: SceneProps) {
  const yrs = ["2027", "2028", "2029", "2030", "2031", "2032"];
  const base = 60000;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Régimen de impatriados · <em>art. 93 LIRPF</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 140, width: 560, padding: 24, ...rise(inn(t, 5500, 500), 16) }}>
        <b style={{ fontSize: 17 }}>Escala especial (rendimientos del trabajo)</b>
        <div style={{ display: "flex", height: 56, borderRadius: 10, overflow: "hidden", marginTop: 14 }}>
          <span style={{ flex: 6, background: AEAT, color: "#fff", fontWeight: 800, display: "grid", placeItems: "center" }}>24 % · hasta 600.000 €</span>
          <span style={{ flex: 2, background: "#7c2d12", color: "#fff", fontWeight: 800, display: "grid", placeItems: "center", opacity: inn(t, 7500, 400) }}>47 %</span>
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 18 }}>
          {yrs.map((y, i) => (
            <span key={y} style={{ flex: 1, padding: "8px 0", textAlign: "center", borderRadius: 8, background: i === 0 ? C : "#ffedd5", color: i === 0 ? "#fff" : C_DARK, fontWeight: 800, fontSize: 13.5, opacity: inn(t, 11500 + i * 300, 300) }}>
              {y}
            </span>
          ))}
        </div>
        <small style={{ display: "block", color: MUTED, marginTop: 8 }}>Año del cambio + 5 siguientes · sin residencia en España en los 5 anteriores</small>
      </div>
      <div style={{ ...panel, left: 660, top: 140, width: 560, padding: 24, ...rise(inn(t, 17000, 500), 16) }}>
        <b style={{ fontSize: 17 }}>¿Quién encaja por la vía del teletrabajo?</b>
        <div style={{ display: "grid", gap: 8, marginTop: 12, fontSize: 14.5 }}>
          <span style={{ padding: "10px 12px", borderRadius: 10, background: "#effaf7" }}>
            <b style={{ color: OK }}>✓</b> Empleo por cuenta ajena con visado de teletrabajo (art. 93.1.b.1º)
          </span>
          <span style={{ padding: "10px 12px", borderRadius: 10, background: "#fff8e6", ...rise(inn(t, 19500, 400), 6) }}>
            <b style={{ color: "#8a5a00" }}>?</b> Autónomo: otras letras y sin establecimiento permanente. Consúltalo.
          </span>
        </div>
      </div>
      <div style={{ ...panel, left: 290, top: 460, width: 700, padding: "18px 24px", display: "flex", alignItems: "center", gap: 20, ...pop(inn(t, 23000, 500)) }}>
        <span style={{ fontSize: 15, whiteSpace: "nowrap" }}>Valeria · {es(base)} € × 24 % =</span>
        <b style={{ fontSize: 36, color: AEAT, whiteSpace: "nowrap" }}>{es(count(t, 23300, 25000, 0, 14400))} €</b>
        <small style={{ color: MUTED, lineHeight: 1.3 }}>cuota orientativa. Compárala con el régimen general con tu asesoría.</small>
      </div>
    </div>
  );
}

// ── 20 · Modelo 149 ───────────────────────────────────────
function Modelo149({ t }: SceneProps) {
  const pct = inn(t, 12500, 2500);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 1160, padding: "22px 28px", ...rise(inn(t, 0, 600), 16) }}>
        <b style={{ fontSize: 19 }}>El reloj de los 6 meses</b>
        <div style={{ position: "relative", height: 110, marginTop: 18 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 40, height: 18, borderRadius: 9, background: "#eef0f4" }} />
          <div style={{ position: "absolute", left: 0, top: 40, height: 18, borderRadius: 9, width: `${100 * pct}%`, background: `linear-gradient(90deg, ${OK}, #ffb547 70%, ${BAD})` }} />
          {["01/03 alta", "01/04", "01/05", "01/06", "01/07", "01/08", "01/09 límite"].map((m, i) => (
            <span key={m} style={{ position: "absolute", left: `${(i / 6) * 100}%`, top: 66, transform: "translateX(-50%)", fontSize: 12.5, fontWeight: i === 0 || i === 6 ? 800 : 500, color: i === 6 ? BAD : MUTED, whiteSpace: "nowrap" }}>
              {m}
            </span>
          ))}
          <span style={{ position: "absolute", left: `${(0.5 / 6) * 100}%`, top: 0, transform: "translateX(-50%)", ...pop(inn(t, 15000, 500)) }}>
            <Tag tone="ok">✓ Valeria: 15/03</Tag>
          </span>
        </div>
        <p style={{ margin: "4px 0 0", fontSize: 14, color: MUTED, opacity: inn(t, 7500, 400) }}>Fuera de plazo no hay régimen para ese desplazamiento.</p>
      </div>
      <AppWindow x={60} y={280} w={720} h={400} url="sede.agenciatributaria.gob.es · Modelo 149" style={rise(inn(t, 17000, 600), 24)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 13.5 }}>
          <div style={{ padding: "10px 18px", background: AEAT, color: "#fff", fontWeight: 700 }}>Agencia Tributaria · Comunicación de la opción por el régimen especial</div>
          <div style={{ padding: 18, display: "grid", gap: 8 }}>
            {[
              ["Tipo de comunicación", "Opción"],
              ["Fecha de inicio de actividad (alta)", "01/03/2027"],
              ["Fecha de entrada en España", "11/01/2027"],
              ["Circunstancia", "Contrato de trabajo · teletrabajo (visado/autorización Ley 14/2013)"],
            ].map(([k, v], i) => (
              <div key={k} style={{ display: "flex", gap: 10, ...rise(inn(t, 17500 + i * 500, 300), 6) }}>
                <span style={{ width: 250, color: MUTED }}>{k}</span>
                <b>{v}</b>
              </div>
            ))}
            <div style={{ display: "flex", gap: 8, marginTop: 6, ...rise(inn(t, 19800, 300), 6) }}>
              <Tag tone="info">📎 carta-empresa.pdf</Tag>
              <Tag tone="info">📎 resolucion-UGE.pdf</Tag>
              <Tag tone="info">📎 alta-SS.pdf</Tag>
            </div>
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 820, top: 280, width: 400, padding: 22, ...pop(inn(t, 12500, 500)) }}>
        <b style={{ fontSize: 16 }}>Fórmula en la pestaña Beckham</b>
        <code style={{ display: "block", marginTop: 10, padding: "10px 12px", borderRadius: 8, background: "#f6f5fb", fontSize: 14 }}>=FECHA.MES(C5;6) → 01/09/2027</code>
        <p style={{ margin: "10px 0 0", fontSize: 13.5, lineHeight: 1.45, color: "#3d3950" }}>Y un aviso a 30 días en el .ics del kit.</p>
      </div>
      <Turn t={t} at={22000} min={5} />
    </div>
  );
}

// ── 21 · Residencia fiscal ────────────────────────────────
function ResidenciaFiscal({ t }: SceneProps) {
  const M = ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  const arr = t < 6500 ? 0 : 6;
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        ¿Cuándo eres <em>residente fiscal</em>?
      </h2>
      <div style={{ ...panel, left: 60, top: 140, width: 1160, padding: "20px 26px", ...rise(inn(t, 300, 500), 12) }}>
        <div style={{ display: "flex", gap: 6 }}>
          {M.map((m, i) => (
            <div key={i} style={{ flex: 1, textAlign: "center" }}>
              <div style={{ height: 40, borderRadius: 6, background: i >= arr ? C : "#eef0f4", opacity: inn(t, 600 + i * 80, 300) }} />
              <small style={{ color: MUTED }}>{m}</small>
            </div>
          ))}
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 15 }}>
          {t < 6500 ? (
            <>Llegada en enero: <b>más de 183 días</b> en España → residente en 2027 (art. 9 LIRPF).</>
          ) : (
            <>Llegada después del 2 de julio: <b>menos de 183 días</b> → normalmente no residente ese año. El régimen empezaría al año siguiente.</>
          )}
        </p>
      </div>
      <div style={{ ...panel, left: 60, top: 360, width: 560, padding: 22, ...rise(inn(t, 12500, 500), 12) }}>
        <b style={{ fontSize: 16 }}>Si dos países te quieren</b>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.45, color: "#3d3950" }}>Desempata el convenio: vivienda permanente → intereses vitales → estancia habitual → nacionalidad. España tiene convenio con México y con EE. UU.: compruébalo en la lista de Hacienda.</p>
      </div>
      <div style={{ ...panel, left: 660, top: 360, width: 560, padding: 22, background: "#fff8e6", ...pop(inn(t, 17500, 500)) }}>
        <b style={{ color: "#8a5a00", fontSize: 16 }}>Cierra la puerta en tu país</b>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.45, color: "#5c4a1e" }}>Pide a tu administración tributaria la constancia de cambio de residencia o el documento equivalente. Sin él, tu país puede seguir considerándote residente.</p>
      </div>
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
          4 errores que <em>tumban</em> el expediente
        </>
      }
      cards={[
        { at: 3500, title: "Carta sin la frase", fix: "«Exclusivamente telemático»", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Valeria trabaja en remoto con nosotros.»</span>, good: <span style={{ fontSize: 13.5 }}>Funciones, sueldo en €, telemático y autorización desde España.</span> },
        { at: 8500, title: "Seguro de viaje", fix: "Sin copagos ni carencias", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Póliza de viaje con franquicia.</span>, good: <span style={{ fontSize: 13.5 }}>Alta en la SS, o salud completa de aseguradora DGSFP.</span> },
        { at: 13500, title: "Nóminas ≠ banco", fix: "Cobros marcados", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Nómina de 5.000 € y transferencias de 4.730 $ sin explicar.</span>, good: <span style={{ fontSize: 13.5 }}>Certificado sellado con cada cobro marcado y tipo de cambio.</span> },
        { at: 18000, title: "149 fuera de plazo", fix: "El mes del alta", bad: <b style={{ fontSize: 14, color: BAD }}>Alta 01/03 · presentado 10/09</b>, good: <b style={{ fontSize: 14, color: OK }}>Alta 01/03 · presentado 15/03</b> },
      ]}
    />
  );
}

// ── 23 · Revisión con IA y consulta ───────────────────────
function Asesor({ t }: SceneProps) {
  const out = [
    "Requisito «empresa ≥ 1 año»: falta el certificado del registro mercantil (Texas) apostillado.",
    "Antecedentes penales: fecha de emisión, compruébala antes de presentar.",
    "Carta de empresa: incluye la frase literal de trabajo exclusivamente telemático. ✓",
    "Pregunta para tu abogada: ¿la UGE-CE pedirá prueba de presencia en España?",
    "Pregunta para tu asesor: ¿cuota con régimen general frente a especial con 60.000 €?",
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={820} h={630} url="Tu asistente de IA · nuevo chat" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: "#111", padding: "18px 26px", fontSize: 13.5, display: "grid", alignContent: "start", gap: 12 }}>
          <div style={{ justifySelf: "end", maxWidth: "82%", padding: "10px 14px", borderRadius: 16, background: "#f1f1f1", fontSize: 12.3, lineHeight: 1.45, whiteSpace: "pre-wrap", maxHeight: 200, overflow: "hidden" }}>{typed(PROMPT_REVISION, t, 600, 240)}</div>
          <div style={{ display: "grid", gap: 8 }}>
            <b style={{ opacity: inn(t, 5000, 300) }}>Revisión por requisito y preguntas:</b>
            {out.map((q, i) => (
              <div key={q} style={{ display: "flex", gap: 10, ...rise(inn(t, 5400 + i * 1100, 400), 8) }}>
                <b style={{ color: C }}>{i + 1}.</b>
                <span style={{ lineHeight: 1.4 }}>{q}</span>
              </div>
            ))}
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 890, top: 80, width: 340, padding: 22, ...rise(inn(t, 11000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Antes de pegar</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Quita números de pasaporte, de cuenta y direcciones. El prompt no los necesita.</p>
      </div>
      <div style={{ ...panel, left: 890, top: 290, width: 340, padding: 22, background: "#ecebff", ...pop(inn(t, 16000, 500)) }}>
        <b style={{ fontSize: 16, color: "#4a3bd6" }}>Deciden los profesionales</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#2c2370" }}>La IA ordena y pregunta. La abogacía de extranjería y la asesoría fiscal colegiadas firman.</p>
      </div>
      <Turn t={t} at={19500} min={5} />
    </div>
  );
}

// ── 24 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 0, x: 60, y: 110, title: "Umbral", body: <span><b style={{ fontSize: 28, display: "block" }}>4.125,92 €/mes</b>necesarios · gana 5.000 € · ✓</span> },
    { at: 4500, x: 660, y: 110, title: "Checklist", body: <span><Tag tone="ok">12 de 12 documentos</Tag> <Tag tone="info">apostillas y juradas</Tag></span> },
    { at: 9500, x: 60, y: 350, title: "Seguridad Social y tasa", body: <span>Alta en el Régimen General pactada con la empresa · 790-038 pagada · solicitud lista</span> },
    { at: 14000, x: 660, y: 350, title: "Calendario", body: <span>Resolución · alta 01/03 · TIE · <b>modelo 149 antes del 01/09</b> · renovación</span> },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      {checks.map((c) => {
        const ok = t > c.at + 1800;
        return (
          <div key={c.title} style={{ ...panel, left: c.x, top: c.y, width: 560, height: 210, padding: 22, ...rise(inn(t, c.at, 500), 20), ...ring(t >= c.at && t < c.at + 4500) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <b style={{ fontSize: 18, flex: 1 }}>{c.title}</b>
              <span style={{ width: 34, height: 34, borderRadius: "50%", background: ok ? OK : "#e6e4ee", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, ...pop(ok ? 1 : 0.6) }}>✓</span>
            </div>
            <div style={{ marginTop: 16, fontSize: 15, lineHeight: 1.5, color: "#3d3950" }}>{c.body}</div>
          </div>
        );
      })}
      <Turn t={t} at={18500} min={3} />
    </div>
  );
}

// ── 25 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      accent="#fdba74"
      items={[
        ["Resultado", "Expediente UGE-CE completo y el modelo 149 a tiempo"],
        ["El kit", "Hoja, guía, documentos modelo, checklist, calendario y prompts"],
        ["Checklist", "Vía, 20 %, umbral, carta, SS, seguro, apostillas y Beckham"],
      ]}
      next="Portugal: visado D8 e IFICI"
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
  "dos-vias": DosVias,
  requisitos: Requisitos,
  umbral: Umbral,
  "empresa-carta": EmpresaCarta,
  "seguridad-social": SeguridadSocial,
  seguro: Seguro,
  documentos: Documentos,
  apostillas: Apostillas,
  ugece: Ugece,
  "plazos-tie": PlazosTie,
  familia: Familia,
  beckham: Beckham,
  "modelo-149": Modelo149,
  "residencia-fiscal": ResidenciaFiscal,
  errores: Errores,
  asesor: Asesor,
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
const XL = "#107c41";
const INPUT_BG = "#fff4dc";
const CALC_BG = "#f3f2f8";

const panel: CSSProperties = {
  position: "absolute",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(41,29,112,.18)",
  color: INK,
};

const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

function Kicker({ children, color = C }: { children: ReactNode; color?: string }) {
  return <small style={{ color, fontWeight: 800, letterSpacing: ".1em", fontSize: 12.5 }}>{children}</small>;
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

/** Icono de trazo propio: una inicial o un símbolo sobre una baldosa de color. */
function Glyph({ label, bg, fg = "#fff", size = 40 }: { label: string; bg: string; fg?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      <text x="20" y={label.length > 2 ? 24.5 : 26} textAnchor="middle" fontSize={label.length > 2 ? 11 : 15} fontWeight="800" fill={fg}>
        {label}
      </text>
    </svg>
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

/** Hoja de cálculo: barra verde, barra de fórmulas y pestañas. */
function SheetShell({ file, tabs, active, cell, formula, children }: { file: string; tabs: readonly string[]; active: string; cell: string; formula: ReactNode; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 12.5, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", background: XL, color: "#fff" }}>
        <Glyph label="X" bg="#0b5c30" size={22} />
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

/** Una fila etiqueta + valor de una pestaña de supuestos. */
function KV({ r, k, v, input, on, calc }: { r: number; k: ReactNode; v: ReactNode; input?: boolean; on?: boolean; calc?: boolean }) {
  return (
    <div style={{ display: "contents" }}>
      <span style={{ height: 29, display: "grid", placeItems: "center", color: "#9a96ad", background: "#faf9fd", borderBottom: `1px solid ${LINE}` }}>{r}</span>
      <span style={{ height: 29, display: "flex", alignItems: "center", padding: "0 10px", borderBottom: `1px solid ${LINE}`, background: on ? "#fffaf0" : undefined }}>{k}</span>
      <span style={{ height: 29, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 10px", borderBottom: `1px solid ${LINE}`, background: input ? INPUT_BG : calc ? CALC_BG : "#fff", fontWeight: 700, boxShadow: on ? "inset 0 0 0 2px #e08a00" : undefined }}>{v}</span>
    </div>
  );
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
      <div style={{ display: "grid", gridTemplateColumns: tpl, height: 30, background: "#f7f6fb", fontWeight: 700, color: MUTED, fontSize: font - 1, borderBottom: `1px solid ${LINE}` }}>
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

/** La portada: el anillo de 45 minutos y el título palabra a palabra. */
function TitleIntro({ t, d, title, grad }: { t: number; d: number; title: string; grad: [string, string] }) {
  const ringP = ease.inOut(prog(t, 600, d - 1600));
  const Cn = 2 * Math.PI * 120;
  const words = title.split(" ");
  const out = 1 - prog(t, d - 700, d);
  const gid = `ring-${grad[1].slice(1)}`;
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${r2(1 + Math.sin(t / 900) * 0.04)})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke={`url(#${gid})`} strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={Cn} strokeDashoffset={r2(Cn * (1 - ringP))} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id={gid} x1="0" x2="1">
            <stop offset="0" stopColor={grad[0]} />
            <stop offset="1" stopColor={grad[1]} />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ringP * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill={grad[0]} letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Global
        </span>
        <h1 style={{ fontSize: words.length > 6 ? 52 : 62 }}>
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

function Closing({ t, items, next, accent }: { t: number; items: [string, string][]; next: string; accent: string }) {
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
            <span style={{ fontSize: 30, fontWeight: 800, color: accent }}>0{i + 1}</span>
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

/** Lista de pestañas/enlaces que se van marcando. */
function LinkList({ t, rows, cursorX = 560, y0 = 232, step = 75 }: { t: number; rows: { g: ReactNode; name: string; url: string; plan: string; at: number; warn?: boolean }[]; cursorX?: number; y0?: number; step?: number }) {
  const path: [number, [number, number]][] = [
    [rows[0].at - 600, [cursorX + 200, 680]],
    ...rows.map((r, i): [number, [number, number]] => [r.at - 200, [cursorX, y0 + i * step]]),
    [rows[rows.length - 1].at + 2000, [cursorX + 200, 680]],
  ];
  return (
    <>
      <div style={{ display: "grid", gap: 12 }}>
        {rows.map((r, i) => {
          const done = t > r.at + 800;
          return (
            <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "11px 16px", borderRadius: 14, border: `1px solid ${t >= r.at && t < r.at + 2500 ? "#ffb547" : LINE}`, background: done ? "#f4fbf9" : "#fff", ...rise(inn(t, 400 + i * 250, 400), 10) }}>
              <span style={{ width: 26, height: 26, borderRadius: 8, border: `2px solid ${done ? OK : "#cfcbe3"}`, background: done ? OK : "#fff", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{done ? "✓" : ""}</span>
              {r.g}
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
      <Cursor
        t={t}
        path={path}
        clicks={rows.map((r) => r.at)}
      />
    </>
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

function eur(n: number): string {
  const [a, b] = n.toFixed(2).split(".");
  return `${es(Number(a))},${b}`;
}
