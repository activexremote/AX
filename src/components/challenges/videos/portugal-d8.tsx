"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Cursor, ease, inn, pop, prog, rise, typed } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { CASO, DOCUMENTOS, PROMPT_IFICI } from "@/lib/challenges/videos/portugal-d8";

// ══════════════════════════════════════════════════════════
//  Challenge 76 · Portugal: visado D8 de nómada digital y el IFICI.
//  Línea GLOBAL · 25 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/portugal-d8.ts: los instantes de aquí van atados a
//  esos subtítulos.
//
//  Caso inventado: Tomás Ríos y los clientes ficticios Kestrel Data B.V. y
//  Odin Apps LLC. Cifras: vistos.mne.gov.pt (110 €), DL 139/2025 (920 €),
//  folleto IFICI de la AT, Convenio España–Portugal y Bordr (150 $),
//  comprobados el 4 y 5 de diciembre de 2026. Las pantallas son recreaciones
//  simplificadas con trazo propio, no capturas.
// ══════════════════════════════════════════════════════════

const C = "#047857";
const C_DARK = "#064e3b";
const PT_RED = "#c8102e";
const AT = "#0b4f8a";

const TABS = ["Supuestos", "Umbral", "Documentos", "Costes", "Cronograma", "IFICI", "Alternativas", "Fuentes"];
const FILE = "costes-plazos-portugal-d8.xlsx";

function Avatar({ ini, col, size = 40 }: { ini: string; col: string; size?: number }) {
  return <span style={{ flex: "none", width: size, height: size, borderRadius: "50%", background: col, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: size * 0.36 }}>{ini}</span>;
}

/** Cabecera de un portal de la Administración portuguesa (recreación genérica). */
function PtHeader({ title, sub, color = C_DARK }: { title: string; sub: string; color?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 18px", background: "#fff", borderBottom: `3px solid ${color}` }}>
      <span style={{ width: 30, height: 30, borderRadius: 6, background: `linear-gradient(90deg, ${C} 45%, ${PT_RED} 45%)` }} />
      <div style={{ lineHeight: 1.15 }}>
        <b style={{ fontSize: 14, color: INK }}>{title}</b>
        <div style={{ fontSize: 11.5, color: MUTED }}>{sub}</div>
      </div>
    </div>
  );
}

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Portugal: visado D8 de nómada digital y el IFICI, sucesor del NHR" grad={["#6ee7b7", "#047857"]} />;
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
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t < 6000)}>
        {head(C, "Visado de residencia D8 · Tomás Ríos", "4 × RMMG")}
        <div style={{ padding: "16px 20px", display: "grid", gap: 10 }}>
          {CASO.meses.map((m, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 70, fontSize: 13.5, color: MUTED }}>Mes {i + 1}</span>
              <span style={{ flex: 1, height: 14, borderRadius: 7, background: "#eef0f4", overflow: "hidden", position: "relative" }}>
                <i style={{ display: "block", height: "100%", width: `${(m / 5000) * 100 * inn(t, 500 + i * 400, 800)}%`, background: C }} />
                <i style={{ position: "absolute", left: `${(3680 / 5000) * 100}%`, top: 0, bottom: 0, width: 2, background: BAD }} />
              </span>
              <b style={{ width: 70, textAlign: "right" }}>{es(m)} €</b>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", borderRadius: 10, background: "#effaf7", ...pop(inn(t, 2400, 500)) }}>
            <span>Media <b>4.600 €</b> · umbral 2026 3.680 €</span>
            <Tag tone="ok">✓ Cumple</Tag>
          </div>
        </div>
      </div>
      <div style={box(660, 40, 5800, t >= 6000 && t < 11000)}>
        {head("#334155", "Expediente para el consulado", "110 €")}
        {["NIF portugués", "Antecedentes apostillados", "Contratos con clientes", "Certificado de residencia fiscal (AEAT)"].map((d, i) => (
          <div key={d} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", borderBottom: `1px solid ${LINE}`, ...rise(inn(t, 6200 + i * 350, 400), 8) }}>
            <b style={{ color: OK }}>✓</b>
            <span style={{ flex: 1, fontSize: 14.5 }}>{d}</span>
          </div>
        ))}
      </div>
      <div style={box(60, 310, 10800, t >= 11000 && t < 16000)}>
        {head(C_DARK, "Llegada a Lisboa · 01/03/2027")}
        <div style={{ padding: "18px 20px", display: "grid", gap: 10, fontSize: 14.5 }}>
          {[
            ["AIMA", "cita pedida el día de llegada", 11300],
            ["NISS", "pedido en línea", 12300],
            ["Finanças", "domicilio + inicio de actividad", 13300],
          ].map(([k, v, at]) => (
            <div key={k as string} style={{ display: "flex", gap: 12, ...rise(inn(t, at as number, 400), 8) }}>
              <Tag tone="ok">{k}</Tag>
              <span>{v}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={box(660, 310, 15800, t >= 16000)}>
        {head(AT, "IFICI · veredicto")}
        <div style={{ padding: "18px 22px", display: "grid", gap: 10, fontSize: 14.5 }}>
          <span>Freelance con clientes extranjeros: <b style={{ color: BAD }}>no encaja hoy</b></span>
          <span>Encajaría: empresa portuguesa elegible o startup certificada</span>
          <span style={{ ...pop(inn(t, 17500, 500)) }}>
            <Tag tone="info">Fecha límite si encaja: 15/01/2028</Tag>
          </span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 290, top: 600, width: 700, padding: "12px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 21, textAlign: "center", ...pop(inn(t, 19500, 600)) }}>Residencia en Portugal, sin sustos con Hacienda.</div>
    </div>
  );
}

// ── 03 · Herramientas ─────────────────────────────────────
type Opt = { g: [string, string]; name: string; plan: string };
const JOBS: { job: string; at: number; pickAt: number; opts: [Opt, Opt, Opt]; reason: string }[] = [
  {
    job: "Visado",
    at: 3500,
    pickAt: 6500,
    opts: [
      { g: ["MNE", C_DARK], name: "Vistos MNE + consulado", plan: "110 €" },
      { g: ["VFS", "#475569"], name: "Checklist oficial (VFS)", plan: "Gratis" },
      { g: ["OA", "#334155"], name: "Abogado (Ordem)", plan: "Presupuesto" },
    ],
    reason: "Fuente oficial de tipos de visado, tasas y consulado.",
  },
  {
    job: "NIF",
    at: 9000,
    pickAt: 12500,
    opts: [
      { g: ["B", "#111827"], name: "Bordr", plan: "150 $ + 12 meses de rep." },
      { g: ["PF", AT], name: "e-balcão (Finanças)", plan: "Gratis" },
      { g: ["SS", "#0f766e"], name: "NISS en línea", plan: "Gratis" },
    ],
    reason: "Sin viajar y con la contraseña del Portal pedida.",
  },
  {
    job: "Residencia",
    at: 15000,
    pickAt: 17000,
    opts: [
      { g: ["AI", C], name: "AIMA", plan: "Tasa según tabla" },
      { g: ["DR", "#475569"], name: "Lei 23/2007 (DR)", plan: "Gratis" },
      { g: ["SSD", "#0f766e"], name: "Segurança Social Direta", plan: "Gratis" },
    ],
    reason: "La única vía: lo que eliges es cómo te preparas.",
  },
  {
    job: "Hacienda",
    at: 17500,
    pickAt: 20500,
    opts: [
      { g: ["AT", AT], name: "Portal das Finanças · IFICI", plan: "Gratis" },
      { g: ["030", "#1d4f91"], name: "AEAT · modelo 030", plan: "Gratis" },
      { g: ["CDI", "#1f2937"], name: "Convenio ES–PT", plan: "BOE" },
    ],
    reason: "Abrir Portugal y cerrar España, con el convenio a mano.",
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
          <Avatar ini="TR" col={C} size={72} />
          <div>
            <b style={{ fontSize: 26 }}>{CASO.nombre}</b>
            <div style={{ color: MUTED, fontSize: 15 }}>
              {CASO.edad} años · pasaporte de {CASO.pais}
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gap: 10, marginTop: 20, fontSize: 15 }}>
          {[
            ["Trabajo", CASO.rol, 3000],
            ["Vive en", "Valencia · residencia española · autónomo", 5500],
            ["Clientes", "Kestrel Data B.V. (NL) · Odin Apps LLC (EE. UU.)", 7500],
            ["Ingresos", "Media de 4.600 €/mes en 3 meses", 11000],
            ["Plan", "Lisboa desde el 01/03/2027", 13000],
          ].map(([k, v, at]) => (
            <div key={k as string} style={{ display: "flex", gap: 12, padding: "9px 12px", borderRadius: 10, background: "#f6f5fb", ...rise(inn(t, at as number, 400), 8) }}>
              <b style={{ width: 80, color: C_DARK }}>{k}</b>
              <span>{v}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 660, top: 60, width: 540, padding: 24, ...rise(inn(t, 11000, 600), 24) }}>
        <b style={{ fontSize: 18 }}>Valencia → Lisboa</b>
        <svg width="490" height="180" viewBox="0 0 490 180" style={{ display: "block", marginTop: 8 }} aria-hidden>
          <path d="M450 120 C 330 20, 160 20, 40 120" fill="none" stroke="#e3e1ee" strokeWidth="3" strokeDasharray="6 7" />
          <path d="M450 120 C 330 20, 160 20, 40 120" fill="none" stroke={C} strokeWidth="3" pathLength={1} strokeDasharray="1" strokeDashoffset={r2(1 - inn(t, 11500, 2500))} />
          <circle cx="450" cy="120" r="9" fill={INK} />
          <circle cx="40" cy="120" r="11" fill={C} />
          <text x="450" y="152" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>Valencia</text>
          <text x="40" y="152" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>Lisboa</text>
          <text x="245" y="30" textAnchor="middle" fontSize="13" fill={MUTED}>01/03/2027 · 59 días en España ese año</text>
        </svg>
      </div>
      <div style={{ ...panel, left: 660, top: 340, width: 540, padding: "18px 22px", background: "#fff8e6", border: "1px solid #f5d38a", ...rise(inn(t, 16000, 600), 16) }}>
        <b style={{ color: "#8a5a00" }}>Información general, no asesoramiento</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45, color: "#5c4a1e" }}>Fuentes oficiales comprobadas el 4 y 5 de diciembre de 2026. Confírmalo con el consulado, la AIMA, la AT y profesionales colegiados en los dos países.</p>
      </div>
    </div>
  );
}

// ── 05 · Enlaces ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 840, height: 580, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <Kicker>PREPARACIÓN · ENLACES</Kicker>
        <h3 style={{ margin: "6px 0 16px", fontSize: 28, letterSpacing: "-0.02em" }}>Abre estas cinco pestañas</h3>
        <LinkList
          t={t}
          y0={222}
          step={75}
          rows={[
            { g: <Glyph label="MNE" bg={C_DARK} size={36} />, name: "Vistos MNE · tipos de visado y emolumentos", url: "vistos.mne.gov.pt › vistos-nacionais", plan: "110 €", at: 3000 },
            { g: <Glyph label="AI" bg={C} size={36} />, name: "AIMA", url: "aima.gov.pt", plan: "Oficial", at: 7500 },
            { g: <Glyph label="PF" bg={AT} size={36} />, name: "Portal das Finanças", url: "portaldasfinancas.gov.pt", plan: "NIF · IFICI", at: 9500 },
            { g: <Glyph label="PDF" bg="#64748b" size={36} />, name: "Folleto IFICI de la AT", url: "info.portaldasfinancas.gov.pt › incentivos_investigacao.pdf", plan: "14 páginas", at: 12000 },
            { g: <Glyph label="AEAT" bg="#1d4f91" size={36} />, name: "AEAT · certificado de residencia fiscal", url: "sede.agenciatributaria.gob.es", plan: "Gratis", at: 15500 },
          ]}
        />
      </div>
      <div style={{ ...panel, left: 930, top: 150, width: 300, padding: 20, ...pop(inn(t, 12500, 500)) }}>
        <b style={{ fontSize: 16 }}>Lee la tabla del folleto</b>
        <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Páginas 4 a 6: qué actividad, qué entidad y quién lo verifica. Ahí se decide si encajas.</p>
      </div>
    </div>
  );
}

// ── 06 · El kit ───────────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: "#107c41", file: FILE, use: "Umbral, documentos, costes, cronograma, test IFICI y alternativas.", at: 3000 },
  { ext: "DOCX", color: "#2b579a", file: "guia-senior-portugal-d8.docx", use: "Visados, AIMA, residencia fiscal, convenio e IFICI.", at: 9000 },
  { ext: "ZIP", color: "#7c3aed", file: "documentos-modelo-portugal-d8.zip", use: "Cartas a clientes, consulado y banco, y poder para el NIF.", at: 10200 },
  { ext: "CSV", color: "#00897b", file: "checklist-documentacion-portugal.csv", use: "Apostilla, traducción y caducidad de cada papel.", at: 11400 },
  { ext: "ICS", color: C, file: "calendario-obligaciones-portugal.ics (+ .csv)", use: "AIMA, NISS, Finanças, 030 e IFICI con avisos.", at: 13500 },
  { ext: "MD", color: "#3d3950", file: "prompts-portugal-d8.md", use: "Revisión del expediente y consulta IFICI.", at: 14800 },
];

function Descargables({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        El kit: <em>7 archivos</em> para tu D8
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
  const cell = t < 4500 ? "C4" : t < 9500 ? "C5" : t < 15000 ? "C9" : "C12";
  const fx = t < 9500 ? "España · TIE en vigor" : t < 15000 ? "=PROMEDIO(C8:C10) → 4.600 €" : "=C12*4 → 3.680 € (2026)";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={30} w={760} h={630} url={`${FILE} · Supuestos`} style={rise(inn(t, 0, 600), 30)}>
        <SheetShell file={FILE} tabs={TABS} active="Supuestos" cell={cell} formula={fx}>
          <div style={{ display: "grid", gridTemplateColumns: "34px 380px 1fr", fontSize: 13 }}>
            <KV r={3} k={<b style={{ color: C_DARK }}>Tú</b>} v="" />
            <KV r={4} k="Nacionalidad (no UE)" v={t > 4800 ? "Argentina" : ""} input on={t >= 4500 && t < 6500} />
            <KV r={5} k="País donde pides y situación" v={t > 6600 ? "España · TIE" : ""} input on={t >= 6500 && t < 9500} />
            <KV r={6} k="Trabajo" v={t > 9800 ? "Freelance" : ""} input on={t >= 9500 && t < 10800} />
            <KV r={7} k="Clientes (países)" v={t > 10800 ? "NL · EE. UU." : ""} input on={t >= 10800 && t < 12000} />
            <KV r={8} k="Ingresos mes 1 (€)" v={t > 12200 ? "4.400" : ""} input on={t >= 12000 && t < 13000} />
            <KV r={9} k="Ingresos mes 2 (€)" v={t > 12900 ? "4.700" : ""} input on={t >= 12700 && t < 13700} />
            <KV r={10} k="Ingresos mes 3 (€)" v={t > 13600 ? "4.700" : ""} input on={t >= 13400 && t < 14400} />
            <KV r={11} k="Media de 3 meses" v={t > 14200 ? "4.600 €" : ""} calc on={t >= 14200 && t < 15000} />
            <KV r={12} k="RMMG del año de solicitud (€)" v={t > 15400 ? typed("920", t, 15400, 6) || "" : ""} input on={t >= 15000 && t < 18000} />
            <KV r={13} k="Umbral (4 × RMMG)" v={t > 17000 ? "3.680 €" : ""} calc on={t >= 17000 && t < 20500} />
            <KV r={14} k="Solicitud · entrada" v="12/01/2027 · 01/03/2027" input />
            <KV r={15} k="Límite para pedir la residencia (AIMA)" v="dentro de los 4 meses del visado" calc />
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 70, width: 370, padding: 22, ...rise(inn(t, 15000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Una celda manda</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>El salario mínimo del año en que presentas. 920 € en 2026. Para 2027 se anunciaron 970 €: cambia la celda cuando se publique el decreto-ley.</p>
      </div>
      <Turn t={t} at={20500} min={4} />
    </div>
  );
}

// ── 08 · ¿Lo necesitas? ───────────────────────────────────
function UeONo({ t }: SceneProps) {
  const node = (x: number, y: number, w: number, at: number, bg: string, children: ReactNode, color = "#fff") => (
    <div style={{ position: "absolute", left: x, top: y, width: w, padding: "16px 20px", borderRadius: 18, background: bg, color, boxShadow: "0 20px 50px rgba(0,0,0,.3)", ...pop(inn(t, at, 600)) }}>{children}</div>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      {node(440, 50, 400, 0, "#fff", <b style={{ fontSize: 22 }}>¿Pasaporte de la UE, EEE o Suiza?</b>, INK)}
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0 }} aria-hidden>
        <path d="M560 130 L330 230" stroke="#fff" strokeWidth="3" opacity={inn(t, 3200, 400)} />
        <path d="M720 130 L950 230" stroke="#fff" strokeWidth="3" opacity={inn(t, 13800, 400)} />
      </svg>
      {node(90, 240, 480, 3500, C, (
        <>
          <b style={{ fontSize: 22 }}>Sí → no necesitas el D8</b>
          <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.45 }}>Libre circulación. A partir de 3 meses, certificado de registro de ciudadano de la UE en la Câmara Municipal.</p>
        </>
      ))}
      {node(710, 240, 480, 14000, PT_RED, (
        <>
          <b style={{ fontSize: 22 }}>No → visado D8</b>
          <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.45 }}>Aunque vivas en España con residencia, como Tomás. Lo pides en el consulado de Portugal de tu demarcación.</p>
        </>
      ))}
      <div style={{ ...panel, left: 90, top: 470, width: 480, padding: 20, ...rise(inn(t, 8500, 500), 10) }}>
        <b>Lo que sí te afecta aunque seas de la UE</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, color: "#3d3950", lineHeight: 1.45 }}>NIF, NISS, residencia fiscal, el convenio con España y el IFICI. Esa parte del challenge es también para ti.</p>
      </div>
    </div>
  );
}

// ── 09 · Dos visados ──────────────────────────────────────
function DosVisados({ t }: SceneProps) {
  const col = (x: number, at: number, on: boolean, head: string, rows: [string, string][], tone: string) => (
    <div style={{ ...panel, left: x, top: 140, width: 540, padding: 0, overflow: "hidden", ...rise(inn(t, at, 600), 20), ...ring(on) }}>
      <div style={{ padding: "14px 20px", background: tone, color: "#fff" }}>
        <b style={{ fontSize: 22 }}>{head}</b>
      </div>
      <div style={{ padding: "8px 20px 16px" }}>
        {rows.map(([k, v], i) => (
          <div key={k} style={{ display: "flex", gap: 12, padding: "11px 0", borderBottom: `1px solid ${LINE}`, fontSize: 15, ...rise(inn(t, at + 500 + i * 350, 400), 6) }}>
            <b style={{ width: 110, color: MUTED }}>{k}</b>
            <span>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Trabajo remoto: <em>dos visados</em>
      </h2>
      {col(70, 3500, t >= 3500 && t < 9500, "Estada temporal", [
        ["Duración", "Menos de 1 año"],
        ["Entradas", "Múltiples"],
        ["Para", "Probar sin residencia"],
        ["Después", "Sales al terminar"],
      ], "#475569")}
      {col(670, 9500, t >= 9500, "Residencia (D8)", [
        ["Duración", "4 meses"],
        ["Entradas", "2"],
        ["Para", "Mudarte y vivir allí"],
        ["Después", "Residencia en la AIMA dentro de los 4 meses"],
      ], C)}
      <div style={{ ...panel, left: 390, top: 520, width: 500, padding: "14px 20px", textAlign: "center", ...pop(inn(t, 16000, 500)) }}>
        <b style={{ fontSize: 26, color: C_DARK }}>110 €</b> <span style={{ color: MUTED }}>en los dos (vistos.mne.gov.pt)</span>
      </div>
    </div>
  );
}

// ── 10 · Umbral ───────────────────────────────────────────
/** Altura de barra: escala de 2.000 a 5.000 € para que se vea la distancia al umbral. */
const hU = (v: number) => ((v - 2000) / 3000) * 280;

function Umbral({ t }: SceneProps) {
  const line = (v: number, at: number, col: string, label: string, dy: number) => (
    <div style={{ position: "absolute", left: 20, right: 0, bottom: 22 + hU(v), height: 0, opacity: inn(t, at, 400) }}>
      <div style={{ position: "absolute", left: 0, right: 170, borderTop: `3px dashed ${col}` }} />
      <small style={{ position: "absolute", right: 0, top: dy, width: 160, lineHeight: 1.15, color: col, fontWeight: 800, fontSize: 13 }}>{label}</small>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 720, height: 600, padding: "22px 26px", ...rise(inn(t, 0, 600), 20) }}>
        <Kicker>UMBRAL · INGRESOS MEDIOS DE LOS 3 ÚLTIMOS MESES ≥ 4 × RMMG</Kicker>
        <div style={{ position: "relative", height: 360, marginTop: 24 }}>
          <div style={{ position: "absolute", left: 40, right: 190, bottom: 0, display: "flex", alignItems: "flex-end", gap: 34 }}>
            {CASO.meses.map((m, i) => (
              <div key={i} style={{ flex: 1, textAlign: "center" }}>
                <b style={{ fontSize: 15, display: "block", height: 22 }}>{t > 17500 + i * 500 ? `${es(m)} €` : ""}</b>
                <div style={{ height: hU(m) * inn(t, 17500 + i * 500, 900), background: C, borderRadius: "8px 8px 0 0", opacity: 0.9 }} />
                <small style={{ display: "block", height: 22, lineHeight: "22px", color: MUTED }}>Mes {i + 1}</small>
              </div>
            ))}
          </div>
          {line(3680, 5500, BAD, "2026 · 3.680 €", 2)}
          {line(3880, 11000, "#b36b00", "2027 · 3.880 € (anunciado)", -34)}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 22, padding: "12px 16px", borderRadius: 12, background: "#effaf7", ...pop(inn(t, 20000, 500)) }}>
          <span style={{ fontSize: 16 }}>Media: <b>{es(count(t, 20000, 21500, 0, 4600))} €</b></span>
          <Tag tone="ok">✓ Cumple con 2026 y con 2027</Tag>
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>Eje desde 2.000 € para ver la distancia al umbral.</small>
      </div>
      <div style={{ ...panel, left: 820, top: 110, width: 400, padding: 22, ...rise(inn(t, 5500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>2026 · DL 139/2025</b>
        <div style={{ fontSize: 15, marginTop: 8 }}>RMMG 920 € × 4 = <b style={{ fontSize: 22, color: C_DARK }}>3.680 €</b></div>
      </div>
      <div style={{ ...panel, left: 820, top: 250, width: 400, padding: 22, background: "#fff8e6", border: "1px solid #f5d38a", ...rise(inn(t, 11000, 500), 16) }}>
        <b style={{ fontSize: 16, color: "#8a5a00" }}>2027 · anunciado, sin decreto</b>
        <div style={{ fontSize: 15, marginTop: 8, color: "#5c4a1e" }}>970 € × 4 = <b>3.880 €</b>. Confírmalo en el Diário da República antes de presentar.</div>
      </div>
      <Turn t={t} at={22000} min={4} />
    </div>
  );
}

// ── 11 · Documentos ───────────────────────────────────────
function Documentos({ t }: SceneProps) {
  const ats = [5000, 5600, 6200, 7400, 10500, 12000, 15500, 17500, 20000, 21000];
  const est = ["Tengo", "Tengo", "Tengo", "Tengo", "Pedido", "Falta", "Tengo", "Tengo", "Falta", "Pedido"];
  const tone = (s: string) => (s === "Tengo" ? "ok" : s === "Falta" ? "bad" : "warn");
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={26} w={1000} h={650} url={`${FILE} · Documentos`} style={rise(inn(t, 0, 600), 30)}>
        <SheetShell file={FILE} tabs={TABS} active="Documentos" cell="D12" formula='=CONTAR.SI(D2:D11;"Falta") → 2 por pedir'>
          <Grid
            t={t}
            every={0}
            rowH={44}
            font={12.5}
            cols={[
              { h: "Documento", w: 560 },
              { h: "Quién", w: 160 },
              { h: "Estado", w: 110, align: "center" },
              { h: "Apostilla", w: 140, align: "center" },
            ]}
            rows={DOCUMENTOS.map((x, i) => [
              <span key="d" style={{ opacity: inn(t, ats[i], 300) }}>{x.d}</span>,
              <span key="q" style={{ opacity: inn(t, ats[i], 300), color: MUTED }}>{x.q}</span>,
              t > ats[i] + 300 ? <Tag key="s" tone={tone(est[i])}>{est[i]}</Tag> : "",
              t > ats[i] + 300 ? <span key="a" style={{ color: x.ap === "Sí" ? C_DARK : MUTED, fontWeight: x.ap === "Sí" ? 800 : 400 }}>{x.ap}</span> : "",
            ])}
          />
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 1060, top: 100, width: 190, padding: 18, ...pop(inn(t, 15500, 500)) }}>
        <b style={{ fontSize: 14.5 }}>Freelance</b>
        <p style={{ margin: "6px 0 0", fontSize: 13, lineHeight: 1.4, color: "#3d3950" }}>Contratos, o un documento de servicios prestados por cliente. Modelo en el zip.</p>
      </div>
      <Turn t={t} at={21500} min={5} />
    </div>
  );
}

// ── 12 · NIF ──────────────────────────────────────────────
function Nif({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 520, padding: 24, ...rise(inn(t, 0, 600), 20) }}>
        <Kicker>NIF · NÚMERO DE IDENTIFICAÇÃO FISCAL</Kicker>
        <div style={{ display: "grid", gap: 8, marginTop: 14 }}>
          {["Contrato de alquiler", "Cuenta bancaria", "Alta de luz e internet", "Inicio de actividad"].map((x, i) => (
            <span key={x} style={{ padding: "9px 12px", borderRadius: 10, background: "#f6f5fb", fontSize: 15, ...rise(inn(t, 1500 + i * 600, 300), 6) }}>
              <b style={{ color: C }}>NIF →</b> {x}
            </span>
          ))}
        </div>
        <div style={{ marginTop: 16, display: "grid", gap: 8, fontSize: 14.5 }}>
          <div style={{ padding: "12px 14px", borderRadius: 12, border: `2px solid ${LINE}`, ...rise(inn(t, 5500, 400), 8) }}>
            <b>Gratis:</b> oficina de Finanças, o e-balcão del Portal das Finanças a través de un representante.
          </div>
          <div style={{ padding: "12px 14px", borderRadius: 12, border: `2px solid ${OK}`, background: "#effaf7", ...rise(inn(t, 11500, 400), 8) }}>
            <b>Bordr:</b> 150 $ con 12 meses de representación fiscal y la contraseña del Portal pedida.
          </div>
        </div>
      </div>
      <AppWindow x={620} y={60} w={600} h={420} url="bordr.com/nif" style={rise(inn(t, 11000, 600), 24)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: 24, fontSize: 14 }}>
          <b style={{ fontSize: 22 }}>Portugal NIF</b>
          <div style={{ fontSize: 34, fontWeight: 800, margin: "10px 0", color: "#111" }}>150 $</div>
          {["Tu NIF", "12 meses de representación fiscal", "Contraseña del Portal das Finanças"].map((x, i) => (
            <div key={x} style={{ display: "flex", gap: 8, padding: "6px 0", ...rise(inn(t, 12000 + i * 400, 300), 6) }}>
              <b style={{ color: OK }}>✓</b> {x}
            </div>
          ))}
          <small style={{ display: "block", marginTop: 10, color: MUTED }}>Después, 150 $/año si mantienes la representación (precio publicado).</small>
          <span style={{ display: "inline-block", marginTop: 14, padding: "10px 18px", borderRadius: 8, background: "#111", color: "#fff", fontWeight: 700 }}>Get my NIF</span>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 620, top: 510, width: 600, padding: 20, background: "#fff8e6", border: "1px solid #f5d38a", ...pop(inn(t, 16500, 500)) }}>
        <b style={{ color: "#8a5a00" }}>Truco:</b> <span style={{ color: "#5c4a1e" }}>pídelo antes del visado. Y si vives en la UE, la AT indica que al pedir el NIF como no residente no es obligatorio nombrar representante fiscal.</span>
      </div>
    </div>
  );
}

// ── 13 · NISS ─────────────────────────────────────────────
function Niss({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={50} w={720} h={560} url="seg-social.pt · pedido de NISS" style={rise(inn(t, 0, 600), 24)}>
        <div style={{ position: "absolute", inset: 0, background: "#f7f7f9", color: INK, fontSize: 13.5 }}>
          <PtHeader title="Segurança Social" sub="Pedir o número de identificação de segurança social (NISS)" color="#0f766e" />
          <div style={{ padding: 22, display: "grid", gap: 10 }}>
            {[
              ["Nome", "TOMÁS RÍOS", 4200],
              ["Documento de identificação", "Passaporte · ●●●●●●", 5000],
              ["NIF", "2●● ●●● ●●●", 5800],
              ["Morada em Portugal", "Lisboa", 6600],
              ["Motivo", "Início de atividade independente", 9200],
            ].map(([k, v, at]) => (
              <label key={k as string} style={{ display: "grid", gap: 4, ...rise(inn(t, at as number, 300), 6) }}>
                <small style={{ color: MUTED }}>{k}</small>
                <span style={{ padding: "8px 10px", background: "#fff", border: `1px solid ${LINE}`, borderRadius: 6 }}>{v}</span>
              </label>
            ))}
            <span style={{ marginTop: 6, padding: "10px 14px", borderRadius: 8, background: t > 12500 ? OK : "#0f766e", color: "#fff", fontWeight: 700, width: "fit-content" }}>{t > 12500 ? "✓ Pedido enviado" : "Submeter"}</span>
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 820, top: 70, width: 400, padding: 22, ...rise(inn(t, 9000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Para qué lo necesitas</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Alta como trabajador independiente, declaraciones trimestrales y, después, el centro de salud.</p>
      </div>
      <div style={{ ...panel, left: 820, top: 270, width: 400, padding: 22, background: "#fff8e6", border: "1px solid #f5d38a", ...pop(inn(t, 14000, 500)) }}>
        <b style={{ color: "#8a5a00", fontSize: 16 }}>Pregunta por el primer año</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#5c4a1e" }}>Existe una exención de cotización al inicio de actividad independiente. Confirma con la Segurança Social si te aplica y desde cuándo.</p>
      </div>
      <Cursor t={t} path={[[11000, [700, 650]], [12000, [190, 498]], [13500, [500, 650]]]} clicks={[12300]} />
    </div>
  );
}

// ── 14 · Consulado ────────────────────────────────────────
function Consulado({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 640, height: 630, padding: "24px 28px", ...rise(inn(t, 0, 600), 20) }}>
        <PtHeader title="Pedido de visto nacional" sub="Visto de residência · atividade profissional prestada de forma remota" />
        <div style={{ display: "grid", gap: 8, marginTop: 16, fontSize: 14 }}>
          {[
            ["Tipo de visto", "Residência · nómada digital", 1000],
            ["Requerente", "RÍOS, TOMÁS · Argentina", 2000],
            ["Residência atual", "Valencia (España) · TIE", 3000],
            ["Assinatura", "igual à do passaporte ✓", 5500],
            ["Emolumentos", "110 €", 10000],
          ].map(([k, v, at]) => (
            <div key={k as string} style={{ display: "flex", gap: 10, padding: "9px 12px", borderRadius: 8, background: "#f6f5fb", ...rise(inn(t, at as number, 300), 6) }}>
              <span style={{ width: 160, color: MUTED }}>{k}</span>
              <b>{v}</b>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 18, padding: "14px 16px", borderRadius: 12, border: "2px dashed #f5d38a", background: "#fffbeb", fontSize: 13.5, lineHeight: 1.5, ...rise(inn(t, 14500, 500), 8) }}>
          <b>Declaração</b>: si faltan documentos, el análisis se suspende hasta que los entregues. Los emolumentos no se devuelven si se deniega.
        </div>
      </div>
      <div style={{ ...panel, left: 740, top: 60, width: 480, padding: 22, ...rise(inn(t, 5500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Tu carpeta, en el orden del checklist</b>
        <div style={{ display: "grid", gap: 6, marginTop: 10 }}>
          {["01 formulário", "02 fotos", "03 passaporte + cópia", "04 TIE", "05 seguro", "06 antecedentes", "07 contratos", "08 rendimentos 3 meses", "09 residência fiscal"].map((f, i) => (
            <span key={f} style={{ fontSize: 13.5, padding: "5px 10px", borderRadius: 6, background: "#f6f5fb", ...rise(inn(t, 6000 + i * 350, 250), 4) }}>
              {f}
            </span>
          ))}
        </div>
      </div>
      <Toast t={t} at={17000} until={24000} x={740} y={560}>
        ✓ Cita: consulado de tu demarcación
      </Toast>
      <Turn t={t} at={19500} min={4} />
    </div>
  );
}

// ── 15 · AIMA ─────────────────────────────────────────────
function Aima({ t }: SceneProps) {
  const p = inn(t, 1000, 4000);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        El reloj del visado: <em>4 meses</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 140, width: 1160, padding: "22px 26px", ...rise(inn(t, 300, 500), 12) }}>
        <div style={{ position: "relative", height: 70 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 24, height: 16, borderRadius: 8, background: "#eef0f4" }} />
          <div style={{ position: "absolute", left: 0, top: 24, height: 16, borderRadius: 8, width: `${100 * p}%`, background: `linear-gradient(90deg, ${OK}, #ffb547 75%, ${BAD})` }} />
          {["Entrada · 01/03", "abril", "mayo", "junio", "fin del visado"].map((m, i) => (
            <span key={m} style={{ position: "absolute", left: `${(i / 4) * 100}%`, top: 48, transform: "translateX(-50%)", fontSize: 12.5, fontWeight: i === 0 || i === 4 ? 800 : 500, color: i === 4 ? BAD : MUTED, whiteSpace: "nowrap" }}>
              {m}
            </span>
          ))}
          <span style={{ position: "absolute", left: "2%", top: 0, ...pop(inn(t, 18000, 500)) }}>
            <Tag tone="ok">Cita pedida el día 1</Tag>
          </span>
        </div>
      </div>
      <div style={{ ...panel, left: 60, top: 300, width: 370, height: 250, padding: 22, ...rise(inn(t, 6000, 500), 12) }}>
        <Kicker>CANAL</Kicker>
        <b style={{ display: "block", fontSize: 17, margin: "6px 0" }}>Canales oficiales de la AIMA</b>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Como titular de visado consular. Nada de intermediarios que «venden» citas.</p>
      </div>
      <div style={{ ...panel, left: 455, top: 300, width: 370, height: 250, padding: 22, ...rise(inn(t, 12000, 500), 12) }}>
        <Kicker color={BAD}>LA REALIDAD</Kicker>
        <b style={{ display: "block", fontSize: 17, margin: "6px 0" }}>Plazos largos y variables</b>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>La AIMA ha acumulado retrasos en citas y tarjetas. La ley prevé 90 días para decidir; la práctica varía.</p>
      </div>
      <div style={{ ...panel, left: 850, top: 300, width: 370, height: 250, padding: 22, background: "#effaf7", ...rise(inn(t, 18000, 500), 12) }}>
        <Kicker>QUÉ HACER</Kicker>
        <div style={{ display: "grid", gap: 6, marginTop: 8, fontSize: 14 }}>
          {["Pide la cita el primer día", "Guarda capturas y justificantes", "Carpeta lista para la cita", "No dejes caducar el visado sin pedirla"].map((x, i) => (
            <span key={x} style={{ ...rise(inn(t, 18300 + i * 400, 300), 6) }}>
              <b style={{ color: OK }}>✓</b> {x}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── 16 · Permiso ──────────────────────────────────────────
function Permiso({ t }: SceneProps) {
  const items = ["Pasaporte y visado", "NIF y NISS", "Alojamiento", "Seguro", "Ingresos actualizados", "Antecedentes (si los piden)"];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 520, padding: 24, ...rise(inn(t, 0, 600), 20) }}>
        <Kicker>A LA CITA DE LA AIMA</Kicker>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 14 }}>
          {items.map((x, i) => (
            <span key={x} style={{ padding: "10px 12px", borderRadius: 10, background: "#f6f5fb", fontSize: 14.5, ...rise(inn(t, 400 + i * 500, 300), 6) }}>
              <b style={{ color: OK }}>✓</b> {x}
            </span>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 660, top: 70, width: 500, height: 300, borderRadius: 22, background: `linear-gradient(135deg, ${C} 0%, ${C_DARK} 100%)`, color: "#fff", padding: 26, boxShadow: "0 24px 60px rgba(0,0,0,.25)", ...pop(inn(t, 5500, 700)) }}>
        <small style={{ letterSpacing: ".14em", opacity: 0.85 }}>PORTUGAL · TÍTULO DE RESIDÊNCIA</small>
        <div style={{ display: "flex", gap: 18, marginTop: 22 }}>
          <span style={{ width: 96, height: 120, borderRadius: 10, background: "rgba(255,255,255,.2)" }} />
          <div style={{ display: "grid", gap: 6, fontSize: 15 }}>
            <b style={{ fontSize: 19 }}>RÍOS, TOMÁS</b>
            <span>Residência temporária</span>
            <span style={{ opacity: 0.85 }}>Validade: según resolución</span>
            <span style={{ opacity: 0.6, fontSize: 12.5 }}>Modelo ilustrativo, no es un documento real</span>
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 660, top: 400, width: 500, padding: 20, background: "#fff8e6", border: "1px solid #f5d38a", ...pop(inn(t, 11500, 500)) }}>
        <b style={{ color: "#8a5a00" }}>Tasas y duración: mira la fuente el día de tu cita</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45, color: "#5c4a1e" }}>La AIMA ha actualizado su tabla de tasas en 2026. La hoja deja esa celda en amarillo para que pongas la cifra vigente.</p>
      </div>
      <div style={{ ...panel, left: 60, top: 400, width: 520, padding: 20, ...rise(inn(t, 15500, 500), 10) }}>
        <b>Con la tarjeta</b>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, color: "#3d3950" }}>Circulas por el espacio Schengen como residente de Portugal.</p>
      </div>
    </div>
  );
}

// ── 17 · Residencia fiscal ────────────────────────────────
function ResidenciaFiscal({ t }: SceneProps) {
  const M = ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        2027: <em>¿dónde eres residente?</em>
      </h2>
      {[
        { k: "Portugal (art. 16 CIRS)", from: 2, col: C, at: 1000, note: "Residente desde el primer día de estancia: el año se parte." },
        { k: "España (art. 9 LIRPF)", from: -1, col: "#c2410c", at: 11500, note: "Sin año partido: > 183 días aquí = residente todo el año." },
      ].map((r, ri) => (
        <div key={r.k} style={{ ...panel, left: 60, top: 140 + ri * 190, width: 1160, padding: "18px 24px", ...rise(inn(t, r.at, 500), 12) }}>
          <b style={{ fontSize: 17 }}>{r.k}</b>
          <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
            {M.map((m, i) => {
              const on = ri === 0 ? i >= r.from : i < 2;
              return (
                <div key={i} style={{ flex: 1, textAlign: "center" }}>
                  <div style={{ height: 34, borderRadius: 6, background: on ? r.col : "#eef0f4", opacity: inn(t, r.at + 300 + i * 70, 300) }} />
                  <small style={{ color: MUTED }}>{m}</small>
                </div>
              );
            })}
          </div>
          <small style={{ display: "block", marginTop: 6, color: "#3d3950", fontSize: 13.5 }}>{r.note}</small>
        </div>
      ))}
      <div style={{ ...panel, left: 290, top: 540, width: 700, padding: "16px 22px", display: "flex", alignItems: "center", gap: 18, ...pop(inn(t, 17000, 500)) }}>
        <b style={{ fontSize: 36, color: "#c2410c" }}>{count(t, 17200, 18500, 0, 59)}</b>
        <span style={{ fontSize: 15 }}>días en España en 2027 → por debajo de 183. Residente en Portugal desde el 01/03.</span>
      </div>
    </div>
  );
}

// ── 18 · Convenio ─────────────────────────────────────────
function Convenio({ t }: SceneProps) {
  const steps = ["Vivienda permanente", "Centro de intereses vitales", "Estancia habitual", "Nacionalidad"];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Convenio España–Portugal (1993): <em>el desempate</em>
      </h2>
      <div style={{ position: "absolute", left: 60, top: 160, display: "flex", alignItems: "center", gap: 10 }}>
        {steps.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ ...panel, position: "relative", width: 250, padding: "18px 16px", textAlign: "center", ...pop(inn(t, 5500 + i * 1300, 500)) }}>
              <b style={{ display: "block", fontSize: 30, color: C }}>{i + 1}</b>
              <b style={{ fontSize: 16 }}>{s}</b>
            </div>
            {i < 3 && <span style={{ color: "#ffb547", fontSize: 28, opacity: inn(t, 6000 + i * 1300, 400) }}>→</span>}
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 60, top: 360, width: 560, padding: 22, ...rise(inn(t, 11000, 500), 12) }}>
        <b style={{ fontSize: 16 }}>Mueve tu centro de intereses contigo</b>
        <div style={{ display: "grid", gap: 6, marginTop: 10, fontSize: 14.5 }}>
          {["Piso de Valencia: fin del alquiler", "Actividad: baja en España, alta en Portugal", "Cuentas y clientes: facturación desde Portugal"].map((x, i) => (
            <span key={x} style={rise(inn(t, 11500 + i * 500, 300), 6)}>
              <b style={{ color: OK }}>✓</b> {x}
            </span>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 660, top: 360, width: 560, padding: 22, background: "#ecf2fb", ...pop(inn(t, 16000, 500)) }}>
        <b style={{ fontSize: 16, color: AT }}>Tu prueba ante la Agencia Tributaria</b>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.45, color: "#1e3a5f" }}>El certificado de residencia fiscal portugués (Portal das Finanças). Pídelo en cuanto conste tu residencia.</p>
      </div>
    </div>
  );
}

// ── 19 · Salida de España ─────────────────────────────────
function SalidaEspana({ t }: SceneProps) {
  const steps: [string, string, string, number][] = [
    ["España", "Baja de actividad en el censo (036/037) y en el RETA", "#c2410c", 0],
    ["España", "Modelo 030: cambio de domicilio fiscal al extranjero", "#c2410c", 5500],
    ["España", "Renta 2027: confirma con tu asesoría si no te toca como residente", "#c2410c", 10000],
    ["Portugal", "Finanças: morada en Portugal + início de atividade", C, 16500],
    ["Portugal", "Segurança Social: alta como independiente con tu NISS", C, 18000],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 760, height: 630, padding: "22px 26px", ...rise(inn(t, 0, 600), 20) }}>
        <Kicker>CIERRA ESPAÑA · ABRE PORTUGAL</Kicker>
        <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
          {steps.map(([p, s, col, at]) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: 12, border: `2px solid ${t > at + 800 ? col : LINE}`, ...rise(inn(t, at, 400), 8) }}>
              <Tag tone={p === "España" ? "warn" : "ok"}>{p}</Tag>
              <span style={{ fontSize: 15 }}>{s}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 860, top: 60, width: 360, padding: 22, ...rise(inn(t, 5500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Modelo 030</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>sede.agenciatributaria.gob.es › Censo de obligados tributarios › cambio de domicilio.</p>
      </div>
      <div style={{ ...panel, left: 860, top: 260, width: 360, padding: 22, background: "#fff8e6", border: "1px solid #f5d38a", ...pop(inn(t, 10500, 500)) }}>
        <b style={{ color: "#8a5a00", fontSize: 16 }}>El año de salida importa</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#5c4a1e" }}>Con 59 días en España y la vida en Lisboa, Tomás deja de ser residente aquí en 2027. Si te vas en verano, hazlo con asesoría.</p>
      </div>
      <Turn t={t} at={20500} min={4} />
    </div>
  );
}

// ── 20 · IFICI ────────────────────────────────────────────
function Ifici({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        IFICI · <em>art. 58-A del EBF</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 140, width: 360, height: 220, padding: 22, ...pop(inn(t, 5000, 500)) }}>
        <b style={{ fontSize: 54, color: AT }}>20 %</b>
        <p style={{ margin: "4px 0 0", fontSize: 14.5, lineHeight: 1.45, color: "#3d3950" }}>Rendimientos netos de categorías A y B obtenidos en Portugal en actividades elegibles.</p>
      </div>
      <div style={{ ...panel, left: 460, top: 140, width: 360, height: 220, padding: 22, ...pop(inn(t, 8500, 500)) }}>
        <b style={{ fontSize: 54, color: C }}>10</b> <b style={{ fontSize: 20 }}>años</b>
        <div style={{ display: "flex", gap: 4, marginTop: 14 }}>
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} style={{ flex: 1, height: 22, borderRadius: 4, background: C, opacity: inn(t, 9000 + i * 150, 200) }} />
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 860, top: 140, width: 360, height: 220, padding: 22, ...pop(inn(t, 12000, 500)) }}>
        <b style={{ fontSize: 18 }}>Rentas de fuera</b>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.45, color: "#3d3950" }}>En general, exentas. Las pagadas desde territorios con régimen claramente más favorable: <b>35 %</b>.</p>
      </div>
      <div style={{ ...panel, left: 60, top: 400, width: 760, padding: 22, ...rise(inn(t, 18500, 500), 12) }}>
        <b style={{ fontSize: 16 }}>Condiciones generales</b>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 10, fontSize: 14 }}>
          {["Residente en Portugal ese año", "No residente en los 5 anteriores", "Sin NHR ni Programa Regressar", "No haber tenido IFICI antes"].map((x, i) => (
            <span key={x} style={rise(inn(t, 18800 + i * 400, 300), 6)}>
              <b style={{ color: OK }}>✓</b> {x}
            </span>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 860, top: 400, width: 360, padding: 22, background: "#fdecea", ...pop(inn(t, 23000, 500)) }}>
        <b style={{ color: "#b3261e", fontSize: 16 }}>Lo que más se olvida</b>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.45, color: "#5c1d18" }}>Actividad elegible <b>y</b> entidad elegible. No basta con mudarse.</p>
      </div>
    </div>
  );
}

// ── 21 · ¿Encajas en el IFICI? ────────────────────────────
function IficiEncaje({ t }: SceneProps) {
  const qs: [string, string, boolean][] = [
    ["¿Residente en Portugal en 2027?", "Sí", true],
    ["¿Residente en los 5 años anteriores?", "No", true],
    ["¿Licenciatura + 3 años o doctorado?", "Sí (ingeniería informática)", true],
    ["¿Profesión del anexo I (p. ej. CPP 25 TIC)?", "Sí", true],
    ["¿Entidad elegible en Portugal?", "No: clientes extranjeros", false],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={760} h={630} url={`${FILE} · IFICI`} style={rise(inn(t, 0, 600), 30)}>
        <SheetShell file={FILE} tabs={TABS} active="IFICI" cell="C12" formula={'=SI(Y(C5="Sí";C6="No";C9="Sí");"Encajas: confírmalo";"No encajas hoy")'}>
          <div style={{ padding: "10px 16px", display: "grid", gap: 8, fontSize: 13.5 }}>
            {["Docencia e investigación (FCT)", "Startups certificadas (Startup Portugal)", "I+D con SIFIDE (ANI)", "Profesión altamente cualificada en empresa que exporta ≥ 50 % (AT)"].map((v, i) => (
              <div key={v} style={{ padding: "7px 10px", borderRadius: 8, background: i === 3 && t > 6000 ? "#effaf7" : "#f6f5fb", ...rise(inn(t, 300 + i * 900, 300), 6) }}>
                Vía {i + 1}: {v}
              </div>
            ))}
            <div style={{ height: 6 }} />
            {qs.map(([q, a, ok], i) => (
              <div key={q} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderBottom: `1px solid ${LINE}`, ...rise(inn(t, 8000 + i * 900, 300), 6) }}>
                <span style={{ flex: 1 }}>{q}</span>
                <span style={{ padding: "3px 10px", borderRadius: 6, background: INPUT_BG, fontWeight: 700 }}>{a}</span>
                <b style={{ color: ok ? OK : BAD, width: 18 }}>{ok ? "✓" : "✕"}</b>
              </div>
            ))}
            <div style={{ marginTop: 6, padding: "12px 14px", borderRadius: 10, background: t > 13500 ? "#fdecea" : CALC_BG, fontWeight: 800, color: t > 13500 ? "#b3261e" : MUTED }}>{t > 13500 ? "Resultado: no encajas hoy (falta entidad elegible)" : "Resultado: …"}</div>
          </div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 840, top: 60, width: 390, padding: 22, ...rise(inn(t, 18500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Cuándo sí encajaría</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Contratado como especialista TIC por una empresa portuguesa con CAE del anexo II que exporte ≥ 50 %, o por una startup certificada. La empresa confirma en su Portal antes del 15 de marzo.</p>
      </div>
      <div style={{ ...panel, left: 840, top: 330, width: 390, padding: 22, background: "#ecf2fb", ...pop(inn(t, 22500, 500)) }}>
        <b style={{ fontSize: 16, color: AT }}>Inscripción</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#1e3a5f" }}>Portal das Finanças › Benefícios Fiscais › Inscrição no IFICI, hasta el <b>15 de enero</b> del año siguiente al de residencia.</p>
        <code style={{ display: "block", marginTop: 6, fontSize: 12, color: MUTED }}>{typed(PROMPT_IFICI.slice(0, 64), t, 23500, 30)}</code>
      </div>
      <Turn t={t} at={23000} min={5} />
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
        { at: 3500, title: "Umbral del año pasado", fix: "RMMG del año de solicitud", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Con 3.500 € llego, lo leí en un blog.»</span>, good: <span style={{ fontSize: 13.5 }}>3.680 € en 2026; 2027 confirmado en el Diário da República.</span> },
        { at: 8500, title: "IFICI = NHR", fix: "Actividad + entidad", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Me mudo y pago el 20 %.»</span>, good: <span style={{ fontSize: 13.5 }}>Test hecho: freelance con clientes de fuera no encaja.</span> },
        { at: 13500, title: "Visado caducado", fix: "Cita pedida el día 1", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Ya pediré la AIMA cuando me instale.»</span>, good: <span style={{ fontSize: 13.5 }}>Cita pedida al entrar, con justificantes guardados.</span> },
        { at: 18000, title: "Mudarse en agosto", fix: "Contar los 183 días", bad: <b style={{ fontSize: 14, color: BAD }}>215 días en España: residente en los dos</b>, good: <b style={{ fontSize: 14, color: OK }}>Salida 01/03: 59 días en España</b> },
      ]}
    />
  );
}

// ── 23 · Costes ───────────────────────────────────────────
function Costes({ t }: SceneProps) {
  const rows: [string, string, string, number][] = [
    ["Visado nacional (emolumentos)", "110 €", "vistos.mne.gov.pt", 700],
    ["NIF con Bordr (incl. 12 meses de representación)", "150 $", "bordr.com", 1500],
    ["Apostilla de antecedentes", "presupuesto", "autoridad del país", 2300],
    ["Traducciones (si las pide el consulado)", "presupuesto", "traductor", 3100],
    ["Seguro (asistencia urgente y repatriación)", "presupuesto", "aseguradora", 3900],
    ["Tasa de la AIMA (concesión y título)", "confírmalo", "tabla de tasas AIMA", 4700],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={820} h={630} url={`${FILE} · Costes`} style={rise(inn(t, 0, 600), 30)}>
        <SheetShell file={FILE} tabs={TABS} active="Costes" cell="C10" formula="=SUMA(C3:C8) → total año 1 (con tus presupuestos)">
          <Grid
            t={t}
            every={0}
            rowH={46}
            font={13}
            cols={[
              { h: "Concepto (año 1)", w: 400 },
              { h: "Importe", w: 140, align: "right" },
              { h: "Fuente", w: 230 },
            ]}
            rows={rows.map(([k, v, f, at]) => [
              <span key="k" style={{ opacity: inn(t, at, 300) }}>{k}</span>,
              <span key="v" style={{ opacity: inn(t, at, 300), padding: "2px 8px", borderRadius: 4, background: /presupuesto|confírmalo/.test(v) ? INPUT_BG : undefined, fontWeight: 700 }}>{v}</span>,
              <span key="f" style={{ opacity: inn(t, at, 300), color: MUTED }}>{f}</span>,
            ])}
          />
          <div style={{ padding: "14px 16px", fontWeight: 800, ...rise(inn(t, 12000, 400), 6) }}>Años siguientes: representación fiscal (150 $/año si la mantienes) · seguro · contabilidad · renovación</div>
        </SheetShell>
      </AppWindow>
      <div style={{ ...panel, left: 890, top: 70, width: 340, padding: 22, ...rise(inn(t, 7000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Amarillo = tu presupuesto</b>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Lo que no tiene precio publicado no lo inventamos: la celda espera tu cifra.</p>
      </div>
      <div style={{ ...panel, left: 890, top: 280, width: 340, padding: 22, ...pop(inn(t, 17000, 500)) }}>
        <b style={{ fontSize: 16 }}>Pestaña Alternativas</b>
        <div style={{ display: "grid", gap: 6, marginTop: 8, fontSize: 14 }}>
          {[["Portugal D8", 81], ["Quedarse en España", 75], ["Malta nómada", 62]].map(([k, v], i) => (
            <div key={k as string} style={{ display: "flex", alignItems: "center", gap: 8, ...rise(inn(t, 17300 + i * 400, 300), 6) }}>
              <span style={{ width: 130 }}>{k}</span>
              <span style={{ flex: 1, height: 10, borderRadius: 5, background: "#eef0f4" }}>
                <i style={{ display: "block", height: "100%", borderRadius: 5, width: `${(v as number) * inn(t, 17500 + i * 400, 800)}%`, background: i === 0 ? OK : C }} />
              </span>
              <b>{v}</b>
            </div>
          ))}
          <small style={{ color: MUTED }}>Puntuación del caso con sus pesos, no un ranking.</small>
        </div>
      </div>
    </div>
  );
}

// ── 24 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 0, x: 60, y: 110, title: "Visado y umbral", body: <span><b style={{ fontSize: 26, display: "block" }}>D8 de residencia</b>Media 4.600 € ≥ 3.680 € · ✓</span> },
    { at: 4500, x: 660, y: 110, title: "Expediente", body: <span><Tag tone="ok">NIF</Tag> <Tag tone="ok">antecedentes apostillados</Tag> <Tag tone="ok">contratos</Tag> <Tag tone="ok">residencia fiscal</Tag></span> },
    { at: 9500, x: 60, y: 350, title: "Llegada", body: <span>AIMA dentro de los 4 meses · NISS · Finanças</span> },
    { at: 14000, x: 660, y: 350, title: "Hacienda", body: <span>Modelo 030 y baja en España · IFICI: no encaja hoy (revisar si cambia de empleador)</span> },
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
            <div style={{ marginTop: 16, fontSize: 15, lineHeight: 1.6, color: "#3d3950" }}>{c.body}</div>
          </div>
        );
      })}
      <Turn t={t} at={18500} min={4} />
    </div>
  );
}

// ── 25 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      accent="#6ee7b7"
      items={[
        ["Resultado", "D8 preparado, llegada a la AIMA planificada y el IFICI claro"],
        ["El kit", "Hoja, guía, documentos modelo, checklist, calendario y prompts"],
        ["Checklist", "Umbral, documentos, NIF, AIMA, NISS, residencia fiscal e IFICI"],
      ]}
      next="Tailandia: el DTV"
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
  "dos-visados": DosVisados,
  umbral: Umbral,
  documentos: Documentos,
  nif: Nif,
  niss: Niss,
  consulado: Consulado,
  aima: Aima,
  permiso: Permiso,
  "residencia-fiscal": ResidenciaFiscal,
  convenio: Convenio,
  "salida-espana": SalidaEspana,
  ifici: Ifici,
  "ifici-encaje": IficiEncaje,
  errores: Errores,
  costes: Costes,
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
