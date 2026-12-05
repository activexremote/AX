"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Caret, Cursor, ease, inn, pop, prog, rise, typed } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { CASO, DIAS_2027, DIAS_TOTAL, JNC, JNC_FUERA } from "@/lib/challenges/videos/salir-espana";

// ══════════════════════════════════════════════════════════
//  Challenge 82 · Salir de España bien
//  26 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/salir-espana.ts: los instantes de aquí van atados a
//  esos subtítulos.
//
//  Caso inventado: Sara Ibáñez (Barcelona → Lisboa). Normas citadas: BOE y
//  AEAT, comprobadas el 4-12-2026. Las notas de la matriz de destinos son
//  juicios del caso.
// ══════════════════════════════════════════════════════════

const C = "#0d9488";
const C_DARK = "#115e59";
const C_SOFT = "#ccfbf1";
const XL = "#107c41";
const INPUT_BG = "#fff4dc";
const CALC_BG = "#f3f2f8";
const AEAT = "#9f1d20";

const SARA = { ini: "SI", col: "#0f766e" };

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Salir de España bien: residencia fiscal, exit tax y TFI" />;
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
  const p = inn(t, 3500, 2500);
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t >= 3000 && t < 9500)}>
        {head(XL, "sheets", "Contador de días · 2027", "Sara")}
        <div style={{ display: "flex", alignItems: "center", gap: 26, padding: "18px 24px" }}>
          <Donut size={150} parts={[{ v: DIAS_TOTAL * p, c: C }, { v: (365 - DIAS_TOTAL) * p, c: "#ffb547" }]} total={365}>
            <b style={{ fontSize: 34 }}>{count(t, 3500, 6000, 0, DIAS_TOTAL)}</b>
            <small style={{ display: "block", color: MUTED }}>días en España</small>
          </Donut>
          <div style={{ display: "grid", gap: 10, fontSize: 14 }}>
            <span>
              <Dot c={C} /> España: <b>{DIAS_TOTAL}</b>
            </span>
            <span>
              <Dot c="#ffb547" /> Fuera: <b>{365 - DIAS_TOTAL}</b>
            </span>
            <Tag tone="ok" style={pop(inn(t, 6500, 400))}>
              ✓ por debajo de 183
            </Tag>
          </div>
        </div>
      </div>
      <div style={box(660, 40, 300, t >= 6000 && t < 9500)}>
        {head(C_DARK, "law", "Test art. 9 LIRPF")}
        <div style={{ padding: "16px 22px", display: "grid", gap: 10 }}>
          {["Más de 183 días en España", "Núcleo de intereses económicos", "Cónyuge e hijos menores aquí"].map((k, i) => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15, ...rise(inn(t, 6200 + i * 400, 400), 8) }}>
              <span style={{ width: 22, height: 22, borderRadius: "50%", background: OK, color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800 }}>✓</span>
              {k}: <b>No</b>
            </div>
          ))}
          <Tag tone="ok" style={{ justifySelf: "start", fontSize: 13, padding: "4px 10px", ...pop(inn(t, 7800, 400)) }}>
            No residente en 2027 (con pruebas)
          </Tag>
        </div>
      </div>
      <div style={box(60, 310, 600, t >= 9500 && t < 14500)}>
        {head("#5b4bf5", "calc", "Calculadoras")}
        <div style={{ padding: "18px 22px", display: "grid", gap: 14 }}>
          {[
            { k: "Exit tax (art. 95 bis)", v: "No aplica", s: "180.000 € frente a 4.000.000 €" },
            { k: "TFI (art. 91)", v: "Sin sociedad", s: "Nada que imputar" },
          ].map((r, i) => (
            <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 12, border: `1px solid ${LINE}`, ...rise(inn(t, 9800 + i * 600, 400), 8) }}>
              <span style={{ flex: 1 }}>
                <b>{r.k}</b>
                <br />
                <small style={{ color: MUTED }}>{r.s}</small>
              </span>
              <Tag tone="ok">{r.v}</Tag>
            </div>
          ))}
        </div>
      </div>
      <div style={box(660, 310, 900, t >= 14500)}>
        {head("#1a73e8", "drive", "Dossier 2027 · pruebas de vida fuera")}
        <div style={{ padding: "14px 22px", display: "grid", gap: 6, fontSize: 14 }}>
          {["01 Certificado de residencia fiscal", "02 Contrato de alquiler y suministros", "03 Registro y sanidad", "04 Impuestos allí", "05 Viajes y contador"].map((x, i) => (
            <div key={x} style={{ display: "flex", gap: 10, ...rise(inn(t, 14800 + i * 300, 400), 6) }}>
              <span>📁</span>
              {x}
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 290, top: 600, width: 700, padding: "12px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 21, textAlign: "center", ...pop(inn(t, 18500, 600)) }}>Hechos, pruebas y plazos. No un papel.</div>
    </div>
  );
}

// ── 03 · El caso ──────────────────────────────────────────
function Caso({ t }: SceneProps) {
  const rows = [
    { k: "Actividad", v: CASO.rol, at: 1500 },
    { k: "Vive en", v: "Barcelona", at: 2500 },
    { k: "Clientes", v: "Alemania y EE. UU.", at: 6000 },
    { k: "Se muda", v: `${CASO.destino} · ${CASO.salida}`, at: 8500 },
    { k: "Deja en España", v: `Piso alquilado (${es(CASO.alquiler)} €/mes) · ${es(count(t, 12500, 14500, 0, CASO.fondos))} € en fondos`, at: 12500 },
    { k: "Familia", v: "Sin cónyuge ni hijos", at: 18000 },
  ];
  const route = prog(t, 8500, 11500);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 580, height: 560, padding: 28, ...rise(inn(t, 0, 600), 24) }}>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <Avatar p={SARA} size={70} />
          <div>
            <b style={{ fontSize: 28, letterSpacing: "-0.02em" }}>{CASO.nombre}</b>
            <div style={{ color: MUTED, fontSize: 15 }}>{CASO.edad} años · caso inventado</div>
          </div>
          <Tag tone="warn" style={{ marginLeft: "auto" }}>
            Ficticio
          </Tag>
        </div>
        <div style={{ marginTop: 24, display: "grid", gap: 11 }}>
          {rows.map((r) => (
            <div key={r.k} style={{ display: "flex", gap: 14, padding: "11px 14px", borderRadius: 12, background: "#faf9fd", border: `1px solid ${LINE}`, ...rise(inn(t, r.at, 400), 10) }}>
              <small style={{ width: 120, color: MUTED, fontWeight: 700, flex: "none" }}>{r.k}</small>
              <b style={{ fontSize: 14.5 }}>{r.v}</b>
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 680, top: 60, width: 540, height: 560, padding: 0, overflow: "hidden", ...rise(inn(t, 600, 600), 24) }}>
        <svg width="540" height="560" viewBox="0 0 540 560" aria-hidden>
          <rect width="540" height="560" fill="#eaf4f6" />
          <path d="M60 140 C140 110 260 120 330 150 C380 170 430 160 470 190 L470 420 C400 450 300 440 220 460 C150 475 90 450 60 420z" fill="#dfe9d8" stroke="#c7d6c0" />
          <path d="M60 210 C70 260 70 330 60 420" stroke="#c7d6c0" strokeWidth="2" fill="none" />
          <circle cx="430" cy="250" r="9" fill={INK} />
          <text x="430" y="232" textAnchor="middle" fontSize="15" fontWeight="800" fill={INK}>
            Barcelona
          </text>
          <path d="M430 250 C 330 300, 180 330, 82 380" fill="none" stroke={C} strokeWidth="4" strokeDasharray="10 8" pathLength={1} style={{ strokeDasharray: `${route} 1` }} />
          <circle cx="82" cy="380" r={9 + Math.sin(t / 250) * 1.5} fill={C} opacity={route > 0.95 ? 1 : 0.3} />
          <text x="100" y="410" fontSize="15" fontWeight="800" fill={INK}>
            Lisboa
          </text>
          <g style={{ opacity: inn(t, 12500, 500) }}>
            <rect x="380" y="290" width="120" height="44" rx="10" fill="#fff" stroke={LINE} />
            <text x="440" y="317" textAnchor="middle" fontSize="13" fontWeight="700" fill={INK}>
              🏠 Piso alquilado
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}

// ── 04 · El mito ──────────────────────────────────────────
function Mito({ t }: SceneProps) {
  const strike = prog(t, 4000, 5200);
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ ...panel, left: 240, top: 90, width: 800, padding: "26px 32px", textAlign: "center", ...pop(inn(t, 0, 500)) }}>
        <b style={{ fontSize: 30, position: "relative", display: "inline-block", color: strike > 0.5 ? MUTED : INK }}>
          «Me doy de baja en Hacienda y ya está»
          <i style={{ position: "absolute", left: 0, top: "52%", height: 4, width: `${strike * 100}%`, background: BAD, borderRadius: 2 }} />
        </b>
        <div style={{ marginTop: 14, fontSize: 19, color: C_DARK, fontWeight: 700, ...rise(inn(t, 5500, 500), 8) }}>La residencia fiscal es un hecho. El modelo 030 comunica; no decide.</div>
      </div>
      <div style={{ ...panel, left: 120, top: 300, width: 1040, padding: "22px 28px", ...rise(inn(t, 11000, 500), 16) }}>
        <b style={{ fontSize: 18 }}>España no parte el año</b>
        {[
          { y: "2026", res: true, at: 11500 },
          { y: "2027", res: false, at: 13000 },
        ].map((r) => (
          <div key={r.y} style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 14, ...rise(inn(t, r.at, 400), 8) }}>
            <b style={{ width: 50 }}>{r.y}</b>
            <div style={{ flex: 1, height: 26, borderRadius: 8, background: r.res ? C_SOFT : "#fff4dc", border: `2px solid ${r.res ? C : "#f5b84a"}`, display: "grid", placeItems: "center", fontWeight: 800, fontSize: 14, color: r.res ? C_DARK : "#8a5a00" }}>
              {r.res ? "Residente en España todo el año" : "No residente todo el año… si los tres criterios están fuera"}
            </div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 120, top: 520, width: 1040, display: "flex", gap: 16 }}>
        {["Hechos", "Pruebas", "Plazos", "Asesor colegiado"].map((k, i) => (
          <div key={k} style={{ ...panel, position: "relative", flex: 1, padding: "16px 18px", textAlign: "center", ...pop(inn(t, 17000 + i * 350, 500)) }}>
            <b style={{ fontSize: 20, color: C_DARK }}>{k}</b>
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
    job: "Comunicar el cambio",
    at: 3500,
    pickAt: 6000,
    opts: [
      { k: "aeat", name: "Sede AEAT · 030", plan: "Gratis · oficial" },
      { k: "key", name: "Cl@ve", plan: "Gratis" },
      { k: "key", name: "Certificado FNMT", plan: "Gratis" },
    ],
    reason: "La vía oficial. Cl@ve y FNMT son la llave.",
  },
  {
    job: "Días y pruebas",
    at: 9000,
    pickAt: 11500,
    opts: [
      { k: "sheets", name: "Google Sheets", plan: "Gratis" },
      { k: "sheets", name: "Excel para la web", plan: "Gratis" },
      { k: "drive", name: "Google Drive", plan: "15 GB gratis" },
    ],
    reason: "Contador en el móvil, con historial de versiones.",
  },
  {
    job: "Revisarlo",
    at: 14500,
    pickAt: 17000,
    opts: [
      { k: "pro", name: "Economistas (REAF)", plan: "Presupuesto" },
      { k: "pro", name: "Gestores administrativos", plan: "Presupuesto" },
      { k: "pro", name: "AEDAF", plan: "Presupuesto" },
    ],
    reason: "Alguien colegiado y con seguro de responsabilidad civil.",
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

// ── 06 · Cuentas ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const rows: { k: GlyphKind; name: string; url: string; plan: string; at: number }[] = [
    { k: "key", name: "Cl@ve", url: "clave.gob.es/clave_Home/registro.html", plan: "Gratis", at: 3500 },
    { k: "key", name: "Certificado de persona física (FNMT)", url: "sede.fnmt.gob.es/certificados/persona-fisica", plan: "Gratis", at: 6000 },
    { k: "aeat", name: "Sede AEAT · modelo 030", url: "sede.agenciatributaria.gob.es › G321", plan: "Gratis · oficial", at: 9500 },
    { k: "law", name: "BOE · Ley 35/2006 del IRPF", url: "boe.es/buscar/act.php?id=BOE-A-2006-20764", plan: "Gratis · oficial", at: 11500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 60, width: 820, height: 560, padding: "24px 28px", ...rise(inn(t, 0, 600), 24) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".1em" }}>PREPARACIÓN · IDENTIDAD DIGITAL Y ENLACES</small>
        <h3 style={{ margin: "6px 0 16px", fontSize: 28, letterSpacing: "-0.02em" }}>Antes de irte</h3>
        <div style={{ display: "grid", gap: 14 }}>
          {rows.map((r, i) => {
            const done = t > r.at + 800;
            return (
              <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 14, border: `1px solid ${t >= r.at && t < r.at + 2500 ? "#ffb547" : LINE}`, background: done ? "#f4fbf9" : "#fff", ...rise(inn(t, 300 + i * 200, 400), 10) }}>
                <span style={{ width: 26, height: 26, borderRadius: 8, border: `2px solid ${done ? OK : "#cfcbe3"}`, background: done ? OK : "#fff", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>{done ? "✓" : ""}</span>
                <Glyph k={r.k} size={36} />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ fontSize: 16 }}>{r.name}</b>
                  <br />
                  <code style={{ fontSize: 12.5, color: C_DARK }}>{r.url}</code>
                </span>
                <Tag tone="ok">{r.plan}</Tag>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 910, top: 140, width: 310, padding: 20, ...pop(inn(t, 5000, 500)) }}>
        <b style={{ fontSize: 16 }}>Pídelo antes de irte</b>
        <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.45, color: "#3d3950" }}>Desde fuera, registrarte en Cl@ve o acreditar tu identidad para el certificado se complica.</p>
      </div>
      <Cursor t={t} path={[[3000, [700, 690]], [3500, [560, 225]], [6000, [560, 312]], [9500, [560, 398]], [11500, [560, 485]], [13500, [760, 690]]]} clicks={[3600, 6100, 9600, 11600]} />
    </div>
  );
}

// ── 07 · Descargables ─────────────────────────────────────
const KIT: { ext: string; color: string; file: string; use: string; at: number }[] = [
  { ext: "XLSX", color: XL, file: "plan-salida-espana.xlsx", use: "Test, días, exit tax, TFI, lista y destinos.", at: 3500 },
  { ext: "DOCX", color: "#2b579a", file: "guia-senior-salir-espana.docx", use: "Toda la salida, con fuentes del BOE y la AEAT.", at: 5500 },
  { ext: "ZIP", color: "#6d5bd0", file: "documentos-modelo-salida.zip", use: "Cartas a bancos y clientes, índice del dossier.", at: 7500 },
  { ext: "CSV", color: "#00897b", file: "checklist-pruebas-vida-fuera.csv", use: "Cada prueba, su fuerza y dónde guardarla.", at: 9500 },
  { ext: "ICS", color: "#0b57d0", file: "calendario-salida-espana.ics", use: "Plazos de tu salida en la agenda.", at: 11000 },
  { ext: "CSV", color: "#0b57d0", file: "calendario-salida-espana.csv", use: "Las mismas fechas, con fuente.", at: 12500 },
  { ext: "MD", color: "#3d3950", file: "prompts-salir-espana.md", use: "Test, dossier y reunión con tu asesor.", at: 14000 },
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

// ── 08 · Los criterios ────────────────────────────────────
function Criterios({ t }: SceneProps) {
  const crit = [
    { at: 5000, n: "a)", k: "Más de 183 días", v: "en España durante el año natural, contando las ausencias esporádicas" },
    { at: 9000, n: "b)", k: "Centro de intereses", v: "el núcleo principal o la base de tus actividades o intereses económicos, directa o indirectamente" },
    { at: 14500, n: "+", k: "Presunción familiar", v: "si residen aquí tu cónyuge no separado legalmente y tus hijos menores que dependan de ti" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Art. 9.1 LIRPF · <em>basta uno</em>
      </h2>
      {crit.map((c, i) => (
        <div key={c.k} style={{ ...panel, left: 60 + i * 395, top: 160, width: 370, height: 300, padding: "22px 24px", ...rise(inn(t, c.at, 500), 16), ...ring(t >= c.at && t < c.at + 5000) }}>
          <span style={{ width: 46, height: 46, borderRadius: "50%", background: C, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 18 }}>{c.n}</span>
          <b style={{ display: "block", fontSize: 23, marginTop: 14 }}>{c.k}</b>
          <p style={{ fontSize: 15.5, color: "#3d3950", marginTop: 8, lineHeight: 1.45 }}>{c.v}</p>
          {i === 2 && <Tag tone="warn">Admite prueba en contrario</Tag>}
        </div>
      ))}
      <div style={{ position: "absolute", left: 60, top: 500, width: 1160, padding: "16px 22px", borderRadius: 16, background: "rgba(255,255,255,.08)", color: "#e8e6f5", fontSize: 15, ...rise(inn(t, 17500, 500), 10) }}>
        Fuente: Ley 35/2006, art. 9.1 (BOE). En jurisdicciones no cooperativas, Hacienda puede exigir que pruebes 183 días de permanencia allí.
      </div>
      <Turn t={t} at={21000} min={4} />
    </div>
  );
}

// ── 09 · Días ─────────────────────────────────────────────
function Dias({ t }: SceneProps) {
  const stays = [
    { e: "01/01/2027", s: "31/01/2027", k: "Antes de salir", d: 31, at: 1500 },
    { e: "22/03/2027", s: "28/03/2027", k: "Semana Santa", d: 7, at: 16000 },
    { e: "09/08/2027", s: "18/08/2027", k: "Agosto", d: 10, at: 17000 },
    { e: "20/12/2027", s: "31/12/2027", k: "Navidad", d: 12, at: 18000 },
  ];
  const shown = stays.filter((s) => t >= s.at);
  const total = shown.reduce((a, s) => a + s.d, 0);
  const cell = t < 16000 ? "D6" : "F20";
  const fx = t < 16000 ? "=MAX(0;MIN(C6;FECHA($C$3;12;31))-MAX(B6;FECHA($C$3;1;1))+1)" : "=SUMA(D6:D19)";
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 40, top: 40, width: 780, height: 620, overflow: "hidden", ...rise(inn(t, 0, 500), 20) }}>
        <SheetShell file="plan-salida-espana.xlsx" tabs={TABS} active="Días" cell={cell} formula={fx}>
          <div style={{ padding: "10px 14px", fontSize: 14, borderBottom: `1px solid ${LINE}` }}>
            Año: <b style={{ background: INPUT_BG, padding: "2px 10px" }}>2027</b>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "40px 150px 150px 80px 1fr", fontSize: 14 }}>
            {["", "Entrada", "Salida", "Días", "Motivo"].map((h, i) => (
              <span key={i} style={hd}>
                {h}
              </span>
            ))}
            {stays.map((s, i) => (
              <div key={s.k} style={{ display: "contents", opacity: t >= s.at ? 1 : 0.15 }}>
                <span style={{ ...cl, justifyContent: "center", color: "#9a96ad", opacity: t >= s.at ? 1 : 0.15 }}>{i + 6}</span>
                <span style={{ ...cl, background: INPUT_BG, opacity: t >= s.at ? 1 : 0.15 }}>{s.e}</span>
                <span style={{ ...cl, background: INPUT_BG, opacity: t >= s.at ? 1 : 0.15 }}>{s.s}</span>
                <span style={{ ...cl, background: CALC_BG, fontWeight: 800, justifyContent: "flex-end", opacity: t >= s.at ? 1 : 0.15 }}>{s.d}</span>
                <span style={{ ...cl, opacity: t >= s.at ? 1 : 0.15 }}>{s.k}</span>
              </div>
            ))}
          </div>
          <div style={{ padding: "18px 16px", display: "flex", gap: 14, alignItems: "center" }}>
            <b style={{ fontSize: 16 }}>Total en España</b>
            <b style={{ fontSize: 34, color: total > 150 ? BAD : OK }}>{total}</b>
            <Tag tone={total > 150 ? "bad" : "ok"}>{total > 183 ? "Residente por días" : total > 150 ? "Cerca del límite" : "Por debajo de 183"}</Tag>
          </div>
          <div style={{ margin: "0 16px", height: 14, borderRadius: 7, background: "#eef0f4", position: "relative" }}>
            <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(total / 365) * 100}%`, borderRadius: 7, background: C }} />
            <i style={{ position: "absolute", left: `${(183 / 365) * 100}%`, top: -6, bottom: -6, width: 3, background: BAD }} />
          </div>
          <small style={{ display: "block", margin: "6px 16px", color: BAD, fontWeight: 700 }}>183</small>
        </SheetShell>
      </div>
      <div style={{ ...panel, left: 850, top: 60, width: 380, padding: 22, background: "#fff8e6", border: "1px solid #f5d38a", ...pop(inn(t, 5000, 500)) }}>
        <b style={{ color: "#8a5a00", fontSize: 17 }}>La trampa</b>
        <p style={{ margin: "8px 0 0", fontSize: 15, color: "#5c4a1e", lineHeight: 1.45 }}>Las ausencias esporádicas cuentan como días en España…</p>
      </div>
      <div style={{ ...panel, left: 850, top: 230, width: 380, padding: 22, ...pop(inn(t, 10500, 500)), ...ring(t > 10500 && t < 16000) }}>
        <b style={{ fontSize: 17, color: C_DARK }}>…salvo certificado de residencia fiscal de otro país</b>
        <p style={{ margin: "8px 0 0", fontSize: 14.5, color: "#3d3950", lineHeight: 1.45 }}>Por eso el certificado del nuevo país es la primera prueba del dossier.</p>
      </div>
      <Turn t={t} at={21500} min={4} />
    </div>
  );
}

// ── 10 · El año de salida ─────────────────────────────────
const MES = ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

function AnoSalida({ t }: SceneProps) {
  const bar = (label: string, inSpain: (m: number) => boolean, at: number, verdict: ReactNode) => (
    <div style={{ ...rise(inn(t, at, 500), 10) }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
        <b style={{ fontSize: 17 }}>{label}</b>
        {verdict}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 4, marginTop: 8 }}>
        {MES.map((m, i) => (
          <div key={i} style={{ height: 40, borderRadius: 8, background: inSpain(i) ? C : "#ffb547", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, opacity: inn(t, at + i * 60, 300) }}>
            {m}
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        El año de la <em>salida</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 140, width: 1160, padding: 26, display: "grid", gap: 22 }}>
        {bar("2026", () => true, 3000, <Tag tone="info">Residente todo el año · último IRPF como residente</Tag>)}
        {bar("2027 · sale el 1 de febrero", (m) => m === 0, 8500, <Tag tone="ok">No residente si los tres criterios están fuera</Tag>)}
        {bar("Si saliera en septiembre", (m) => m < 8, 15000, <Tag tone="bad">2027 entero: residente en España</Tag>)}
        <div style={{ display: "flex", gap: 16, fontSize: 14, color: MUTED }}>
          <span>
            <Dot c={C} /> En España
          </span>
          <span>
            <Dot c="#ffb547" /> Fuera
          </span>
        </div>
      </div>
    </div>
  );
}

// ── 11 · Centro de intereses ──────────────────────────────
function Centro({ t }: SceneProps) {
  const es_ = [
    { k: "Piso en Barcelona alquilado a un tercero", w: 1, at: 11000 },
    { k: "Fondos en un banco español", w: 1, at: 12000 },
  ];
  const pt = [
    { k: "Trabajo desde Lisboa", w: 3, at: 4500 },
    { k: "Clientes en Alemania y EE. UU.", w: 3, at: 6000 },
    { k: "Vivienda habitual y vida en Lisboa", w: 2, at: 8000 },
  ];
  const risk = [
    { k: "SL española dirigida por ella", at: 16000 },
    { k: "Mayoría del patrimonio en España", at: 17500 },
  ];
  const wl = es_.filter((x) => t >= x.at).reduce((a, x) => a + x.w, 0) + (t > 16000 ? 3 : 0);
  const wr = pt.filter((x) => t >= x.at).reduce((a, x) => a + x.w, 0);
  const tilt = Math.max(-12, Math.min(12, (wl - wr) * 2.2));
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        ¿Dónde está tu <em>centro de intereses</em>?
      </h2>
      <svg style={{ position: "absolute", left: 340, top: 130 }} width="600" height="140" viewBox="0 0 600 140" aria-hidden>
        <path d="M300 30 L300 130 M250 130 h100" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <g transform={`rotate(${r2(tilt)} 300 30)`}>
          <path d="M60 30 H540" stroke="#ffb547" strokeWidth="5" strokeLinecap="round" />
          <circle cx="60" cy="30" r="10" fill={C} />
          <circle cx="540" cy="30" r="10" fill="#ffb547" />
        </g>
      </svg>
      <div style={{ ...panel, left: 60, top: 290, width: 560, height: 330, padding: 22 }}>
        <b style={{ fontSize: 19, color: C_DARK }}>En España</b>
        <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
          {es_.map((x) => (
            <div key={x.k} style={{ padding: "10px 14px", borderRadius: 12, background: "#faf9fd", border: `1px solid ${LINE}`, fontSize: 15, ...rise(inn(t, x.at, 400), 8) }}>
              {x.k}
            </div>
          ))}
          {risk.map((x) => (
            <div key={x.k} style={{ padding: "10px 14px", borderRadius: 12, background: "#fdecea", color: "#b3261e", fontWeight: 700, fontSize: 15, ...pop(inn(t, x.at, 400)) }}>
              Si tuviera: {x.k} → sube el riesgo
            </div>
          ))}
        </div>
      </div>
      <div style={{ ...panel, left: 660, top: 290, width: 560, height: 330, padding: 22 }}>
        <b style={{ fontSize: 19, color: "#8a5a00" }}>En Portugal</b>
        <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
          {pt.map((x) => (
            <div key={x.k} style={{ padding: "10px 14px", borderRadius: 12, background: "#fff8e6", border: "1px solid #f5d38a", fontSize: 15, ...rise(inn(t, x.at, 400), 8) }}>
              {x.k}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── 12 · Modelo 030 ───────────────────────────────────────
function Modelo030({ t }: SceneProps) {
  const fields = [
    { k: "Domicilio fiscal", v: "Rua [calle y número], Lisboa (Portugal)", at: 4200 },
    { k: "Fecha desde la que tiene efectos", v: "01/02/2027", at: 10500 },
  ];
  const checked = t > 7600;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={40} w={760} h={600} url="sede.agenciatributaria.gob.es › Modelo 030 · Declaración censal">
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK }}>
          <div style={{ padding: "14px 22px", background: AEAT, color: "#fff", display: "flex", alignItems: "center", gap: 10 }}>
            <Glyph k="aeat" size={26} />
            <b>Agencia Tributaria · Sede electrónica</b>
          </div>
          <div style={{ padding: "18px 24px" }}>
            <b style={{ fontSize: 19 }}>Modelo 030 · Cambio de domicilio y datos personales</b>
            <div style={{ color: MUTED, fontSize: 13, marginTop: 4 }}>Identificado con Cl@ve · Sara Ibáñez (caso inventado)</div>
            <div style={{ display: "grid", gap: 14, marginTop: 18 }}>
              <label style={{ display: "grid", gap: 4, fontSize: 13, color: MUTED, fontWeight: 700 }}>
                {fields[0].k}
                <span style={{ padding: "9px 12px", borderRadius: 8, border: `1px solid ${t >= fields[0].at && t < 7000 ? C : LINE}`, color: INK, fontWeight: 600, fontSize: 14, minHeight: 20 }}>
                  {typed(fields[0].v, t, fields[0].at, 30)}
                  {t >= fields[0].at && t < 6000 && <Caret t={t} />}
                </span>
              </label>
              <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, border: `2px solid ${checked ? C : LINE}`, fontSize: 14.5 }}>
                <span style={{ width: 20, height: 20, borderRadius: 4, border: `2px solid ${checked ? C : "#bbb"}`, background: checked ? C : "#fff", color: "#fff", display: "grid", placeItems: "center", fontSize: 13, fontWeight: 800 }}>{checked ? "✓" : ""}</span>
                <b>No residente fiscal en España</b>
              </div>
              <label style={{ display: "grid", gap: 4, fontSize: 13, color: MUTED, fontWeight: 700 }}>
                {fields[1].k}
                <span style={{ padding: "9px 12px", borderRadius: 8, border: `1px solid ${t >= fields[1].at && t < 13000 ? C : LINE}`, color: INK, fontWeight: 600, fontSize: 14, minHeight: 20 }}>
                  {typed(fields[1].v, t, fields[1].at, 12)}
                  {t >= fields[1].at && t < 12000 && <Caret t={t} />}
                </span>
              </label>
              <span style={{ justifySelf: "start", padding: "10px 22px", borderRadius: 10, background: t > 18500 ? OK : AEAT, color: "#fff", fontWeight: 700 }}>{t > 18500 ? "✓ Presentado · justificante guardado" : "Firmar y enviar"}</span>
            </div>
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 60, width: 380, padding: 22, ...rise(inn(t, 15000, 500), 14), ...ring(t > 15000 && t < 20000) }}>
        <b style={{ fontSize: 17 }}>Plazo: 3 meses</b>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, color: "#3d3950", lineHeight: 1.45 }}>Desde el cambio, para quien no está en el censo de empresarios. Sara: antes del 30/04/2027.</p>
      </div>
      <div style={{ ...panel, left: 850, top: 230, width: 380, padding: 22, ...rise(inn(t, 16500, 500), 14) }}>
        <b style={{ fontSize: 17 }}>Si eras autónoma o autónomo</b>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, color: "#3d3950", lineHeight: 1.45 }}>Baja de la actividad con el 036/037 y baja en la Seguridad Social. Confírmalo con tu asesor.</p>
      </div>
      <Cursor t={t} path={[[7000, [400, 500]], [7500, [104, 352]], [17500, [300, 690]], [18300, [180, 507]], [19500, [420, 690]]]} clicks={[7600, 18400]} />
      <Turn t={t} at={20000} min={4} />
    </div>
  );
}

// ── 13 · Certificado de residencia ────────────────────────
function Certificado({ t }: SceneProps) {
  const uses = [
    { k: "Ausencias esporádicas", v: "No cuentan como días en España si acreditas residencia fuera (art. 9.1.a)", at: 11000 },
    { k: "Convenio, artículo 4", v: "Prueba tu residencia si los dos países te reclaman", at: 12500 },
    { k: "Clientes y bancos", v: "Para aplicar el convenio y evitar retenciones", at: 14000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 540, height: 600, padding: "30px 36px", fontFamily: "Georgia, serif", ...rise(inn(t, 0, 600), 20) }}>
        <small style={{ fontFamily: "inherit", color: MUTED, letterSpacing: ".12em" }}>MODELO ILUSTRATIVO · NO ES UN DOCUMENTO REAL</small>
        <h3 style={{ margin: "12px 0 6px", fontSize: 24 }}>Certificado de residencia fiscal</h3>
        <div style={{ color: MUTED }}>Administración fiscal del nuevo país</div>
        {[
          ["Contribuyente", "Sara Ibáñez"],
          ["Periodo", "Año 2027"],
          ["A efectos de", "Convenio de doble imposición con España"],
          ["Emitido", "[fecha]"],
        ].map(([k, v], i) => (
          <div key={k} style={{ display: "flex", gap: 14, padding: "12px 0", borderBottom: "1px dashed #ddd", fontSize: 16, ...rise(inn(t, 5000 + i * 500, 400), 6) }}>
            <span style={{ width: 130, color: MUTED }}>{k}</span>
            <b>{v}</b>
          </div>
        ))}
        <div style={{ marginTop: 30, width: 140, height: 140, borderRadius: "50%", border: `4px solid ${C}`, color: C, display: "grid", placeItems: "center", fontWeight: 800, transform: "rotate(-12deg)", fontFamily: "system-ui", ...pop(inn(t, 7500, 500)) }}>
          SELLO
        </div>
      </div>
      {uses.map((u, i) => (
        <div key={u.k} style={{ ...panel, left: 640, top: 70 + i * 150, width: 590, padding: "18px 22px", ...rise(inn(t, u.at, 500), 14), ...ring(t >= u.at && t < u.at + 2500) }}>
          <b style={{ fontSize: 18 }}>{u.k}</b>
          <p style={{ margin: "6px 0 0", fontSize: 14.5, color: "#3d3950" }}>{u.v}</p>
        </div>
      ))}
      <div style={{ ...panel, left: 640, top: 530, width: 590, padding: "16px 22px", background: C_SOFT, ...pop(inn(t, 17000, 500)) }}>
        <b style={{ color: C_DARK, fontSize: 17 }}>Uno por año. En el calendario.</b>
      </div>
    </div>
  );
}

// ── 14 · Jurisdicciones no cooperativas ──────────────────
function Jnc({ t }: SceneProps) {
  const all = [...JNC.slice(0, 2), "Barbados", JNC[2], "Dominica", JNC[3], "Gibraltar", ...JNC.slice(4, 16), "Samoa (offshore)", JNC[16], "Seychelles", "Trinidad y Tobago", JNC[17]];
  const strikeAt = 14500;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 40, top: 40, width: 640, height: 620, padding: 22, ...rise(inn(t, 0, 500), 20) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>ORDEN HFP/115/2023 · ORDEN HAC/649/2026 (BOE 27-6-2026)</small>
        <b style={{ display: "block", fontSize: 19, margin: "6px 0 12px" }}>Jurisdicciones no cooperativas</b>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5px 16px", fontSize: 14 }}>
          {all.map((x, i) => {
            const out = JNC_FUERA.includes(x);
            const s = out ? prog(t, strikeAt + i * 40, strikeAt + 600 + i * 40) : 0;
            return (
              <span key={x} style={{ position: "relative", justifySelf: "start", color: out && s > 0.5 ? MUTED : INK, ...rise(inn(t, 600 + i * 50, 300), 4) }}>
                {x}
                {out && <i style={{ position: "absolute", left: 0, top: "55%", height: 2, width: `${s * 100}%`, background: BAD }} />}
              </span>
            );
          })}
          <span style={{ color: BAD, fontWeight: 800, ...pop(inn(t, 20500, 400)) }}>+ Rusia (holdings, desde 28-12-2026)</span>
        </div>
        <div style={{ marginTop: 16, padding: "10px 14px", borderRadius: 10, background: "#fff8e6", border: "1px solid #f5d38a", fontSize: 14, color: "#5c4a1e", ...pop(inn(t, 22000, 400)) }}>
          <b style={{ color: "#8a5a00" }}>Transitoria:</b> para periodos impositivos no concluidos, se aplica la lista anterior. IRPF 2026: Gibraltar sigue contando.
        </div>
      </div>
      <div style={{ ...panel, left: 720, top: 40, width: 510, padding: 22, ...rise(inn(t, 4500, 500), 14), ...ring(t > 4500 && t < 14500) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>ART. 8.2 LIRPF</small>
        <b style={{ display: "block", fontSize: 18, margin: "6px 0 10px" }}>Nacionalidad española + destino en la lista</b>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6 }}>
          {["Año 1", "Año 2", "Año 3", "Año 4", "Año 5"].map((y, i) => (
            <div key={y} style={{ padding: "14px 0", borderRadius: 10, background: C, color: "#fff", textAlign: "center", fontWeight: 800, fontSize: 13, ...pop(inn(t, 10500 + i * 300, 400)) }}>
              {y}
            </div>
          ))}
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 14.5, color: "#3d3950", lineHeight: 1.45 }}>Sigues siendo contribuyente del IRPF el año del cambio y los cuatro siguientes.</p>
      </div>
      <div style={{ ...panel, left: 720, top: 330, width: 510, padding: 22, ...rise(inn(t, 8000, 500), 14) }}>
        <b style={{ fontSize: 17 }}>Sara → Portugal</b>
        <div style={{ marginTop: 8 }}>
          <Tag tone="ok" style={{ fontSize: 13, padding: "4px 10px" }}>
            No está en la lista · no aplica
          </Tag>
        </div>
        <p style={{ margin: "10px 0 0", fontSize: 14, color: MUTED }}>Comprueba la lista en el BOE el día que decidas, no en un blog.</p>
      </div>
    </div>
  );
}

// ── 15 · Exit tax ─────────────────────────────────────────
function ExitTax({ t }: SceneProps) {
  const val = count(t, 16000, 17500, 0, CASO.fondos);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Exit tax · <em>art. 95 bis LIRPF</em>
      </h2>
      <div style={{ ...panel, left: 60, top: 150, width: 560, padding: 24, ...rise(inn(t, 3500, 500), 16) }}>
        <b style={{ fontSize: 18 }}>Aplica si se cumplen las dos</b>
        <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
          <div style={{ padding: "12px 14px", borderRadius: 12, background: "#faf9fd", border: `1px solid ${LINE}`, ...rise(inn(t, 4000, 400), 8) }}>
            <b>1.</b> Residente al menos <b>10 de los 15</b> periodos anteriores
          </div>
          <div style={{ padding: "12px 14px", borderRadius: 12, background: "#faf9fd", border: `1px solid ${LINE}`, ...rise(inn(t, 10000, 400), 8) }}>
            <b>2.</b> Acciones o participaciones de más de <b>4.000.000 €</b>, o <b>más del 25 %</b> de una entidad valorada en más de <b>1.000.000 €</b>
          </div>
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED }}>Tributa la diferencia entre el valor de mercado y el de adquisición, como renta del ahorro, en el último IRPF como residente.</small>
      </div>
      <div style={{ ...panel, left: 660, top: 150, width: 560, padding: 24, ...rise(inn(t, 15500, 500), 16), ...ring(t > 16000 && t < 20000) }}>
        <b style={{ fontSize: 18 }}>Sara</b>
        <div style={{ marginTop: 14, fontSize: 14 }}>Fondos: <b>{es(val)} €</b></div>
        <div style={{ position: "relative", height: 26, marginTop: 8, borderRadius: 8, background: "#eef0f4" }}>
          <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(val / 4000000) * 100}%`, minWidth: 4, borderRadius: 8, background: C }} />
          <small style={{ position: "absolute", right: 8, top: 5, color: MUTED, fontWeight: 700 }}>4.000.000 €</small>
        </div>
        <Tag tone="ok" style={{ marginTop: 14, fontSize: 14, padding: "6px 12px", ...pop(inn(t, 17800, 400)) }}>
          No aplica
        </Tag>
      </div>
      <div style={{ ...panel, left: 660, top: 410, width: 560, padding: 22, background: C_SOFT, ...pop(inn(t, 20000, 500)) }}>
        <b style={{ color: C_DARK, fontSize: 17 }}>Te vas a la UE o al EEE</b>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, color: "#134e4a", lineHeight: 1.45 }}>Puedes optar por autoliquidar sólo si vendes, dejas de residir en la UE/EEE o incumples la comunicación, en los 10 ejercicios siguientes. Hay que comunicarlo a la AEAT.</p>
      </div>
    </div>
  );
}

// ── 16 · TFI y sede de dirección efectiva ─────────────────
function Tfi({ t }: SceneProps) {
  const node = (x: number, y: number, w: number, at: number, children: ReactNode, tone?: "bad") => (
    <div style={{ ...panel, left: x, top: y, width: w, padding: "16px 18px", ...pop(inn(t, at, 500)), border: tone === "bad" ? `2px solid ${BAD}` : undefined }}>{children}</div>
  );
  return (
    <div className="axr-vs axr-vs--soft">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), color: INK }}>
        Las estructuras que <em>salen caras</em>
      </h2>
      {node(
        80,
        170,
        300,
        5500,
        <>
          <b style={{ fontSize: 17 }}>Persona residente en España</b>
          <div style={{ color: MUTED, fontSize: 14 }}>controla el 50 % o más (con familia)</div>
        </>,
      )}
      <b style={{ position: "absolute", left: 400, top: 200, fontSize: 30, color: C, opacity: inn(t, 7000, 300) }}>→</b>
      {node(
        460,
        170,
        330,
        7000,
        <>
          <b style={{ fontSize: 17 }}>Sociedad extranjera</b>
          <div style={{ color: MUTED, fontSize: 14 }}>paga menos del 75 % del impuesto que pagaría en España</div>
        </>,
      )}
      <b style={{ position: "absolute", left: 810, top: 200, fontSize: 30, color: BAD, opacity: inn(t, 13000, 300) }}>→</b>
      {node(
        870,
        170,
        330,
        13000,
        <>
          <b style={{ fontSize: 17, color: BAD }}>Imputación en tu IRPF</b>
          <div style={{ color: MUTED, fontSize: 14 }}>art. 91 LIRPF: rentas pasivas, o toda la renta si no tiene medios materiales y personales</div>
        </>,
        "bad",
      )}
      {node(
        80,
        400,
        560,
        17000,
        <>
          <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>ART. 8 LEY 27/2014</small>
          <b style={{ display: "block", fontSize: 18, marginTop: 4 }}>Sede de dirección efectiva</b>
          <p style={{ margin: "6px 0 0", fontSize: 14.5, color: "#3d3950", lineHeight: 1.45 }}>Una sociedad extranjera dirigida desde España puede ser residente en España. Y tu SL española no se muda contigo.</p>
        </>,
      )}
      {node(
        680,
        400,
        520,
        19500,
        <>
          <b style={{ fontSize: 17 }}>Sara</b>
          <p style={{ margin: "6px 0 0", fontSize: 14.5, color: "#3d3950", lineHeight: 1.45 }}>Autónoma, sin sociedades: nada que imputar. Si pensaba en una sociedad fuera, que la decida y dirija desde donde vive.</p>
        </>,
      )}
      <Turn t={t} at={22500} min={4} />
    </div>
  );
}

// ── 17 · Lo que sigue en España ──────────────────────────
function NoResidente({ t }: SceneProps) {
  const cards = [
    { at: 3500, k: "Alquiler del piso", v: "Impuesto sobre la Renta de no Residentes · modelo 210", big: "19 %", s: "residente en la UE/EEE, con gastos deducibles" },
    { at: 13000, k: "Bancos", v: "Certificado de no residente y dirección nueva", big: "✓", s: "evita retenciones y avisos a tu antigua dirección" },
    { at: 17500, k: "Patrimonio", v: "Obligación real por los bienes en España", big: "?", s: "revísalo si tus bienes aquí son grandes" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Lo que <em>sigue en España</em>
      </h2>
      {cards.map((c, i) => (
        <div key={c.k} style={{ ...panel, left: 60 + i * 395, top: 170, width: 370, height: 380, padding: 24, ...pop(inn(t, c.at, 500)), ...ring(t >= c.at && t < c.at + 4000) }}>
          <b style={{ fontSize: 21 }}>{c.k}</b>
          <p style={{ fontSize: 15, color: "#3d3950", margin: "8px 0 0", lineHeight: 1.45 }}>{c.v}</p>
          <b style={{ display: "block", fontSize: 64, color: C_DARK, marginTop: 30, letterSpacing: "-0.03em" }}>{c.big}</b>
          <small style={{ color: MUTED, fontSize: 14 }}>{c.s}</small>
        </div>
      ))}
    </div>
  );
}

// ── 18 · Inspección ───────────────────────────────────────
function Inspeccion({ t }: SceneProps) {
  const signals = [
    { k: "Vivienda disponible en España", p: "Contrato de alquiler a un tercero", at: 10000 },
    { k: "Empadronamiento", p: "Baja en el padrón e inscripción consular", at: 11200 },
    { k: "Médico de cabecera aquí", p: "Sanidad o seguro en el nuevo país", at: 12400 },
    { k: "Coche matriculado aquí", p: "Venta o uso documentado", at: 13600 },
    { k: "Cuentas con domicilio español", p: "Certificado de no residente", at: 14800 },
    { k: "Gastos con tarjeta aquí", p: "Extractos del nuevo país", at: 17000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 1160, padding: "20px 26px", ...rise(inn(t, 2500, 500), 14) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>DIRECTRICES DEL PLAN ANUAL DE CONTROL TRIBUTARIO 2026 · BOE 12-3-2026</small>
        <p style={{ margin: "8px 0 0", fontSize: 17, lineHeight: 1.5 }}>
          «…conductas extremadamente lesivas… relacionadas con la <mark style={{ background: C_SOFT, padding: "0 3px" }}>simulación de la residencia fiscal fuera del territorio español</mark> o por el <mark style={{ background: C_SOFT, padding: "0 3px" }}>acogimiento improcedente a convenios de doble imposición</mark>…»
        </p>
      </div>
      {signals.map((s, i) => {
        const flip = t > s.at + 1500;
        return (
          <div key={s.k} style={{ ...panel, left: 60 + (i % 3) * 390, top: 230 + Math.floor(i / 3) * 200, width: 370, height: 175, padding: 20, ...pop(inn(t, s.at, 500)) }}>
            <Tag tone={flip ? "ok" : "bad"}>{flip ? "Prueba" : "Señal"}</Tag>
            <b style={{ display: "block", fontSize: 18, marginTop: 10, color: flip ? MUTED : INK, textDecoration: flip ? "line-through" : undefined }}>{s.k}</b>
            <div style={{ fontSize: 16, marginTop: 8, color: C_DARK, fontWeight: 700, opacity: flip ? 1 : 0 }}>→ {s.p}</div>
          </div>
        );
      })}
    </div>
  );
}

// ── 19 · Dossier ──────────────────────────────────────────
const CARPETAS = [
  { k: "01 Certificado de residencia fiscal", s: "Prueba fuerte", at: 3500 },
  { k: "02 Contrato de alquiler y suministros", s: "Prueba fuerte", at: 5000 },
  { k: "03 Registro como residente y sanidad", s: "Prueba fuerte", at: 6500 },
  { k: "04 Seguridad social del nuevo país", s: "Prueba fuerte", at: 8000 },
  { k: "05 Declaración de impuestos allí", s: "Prueba fuerte", at: 10500 },
  { k: "06 Extractos y recibos", s: "Apoyo", at: 12000 },
  { k: "07 Billetes y contador de días", s: "Apoyo", at: 13500 },
];

function Dossier({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={40} w={760} h={600} url="drive.google.com › Mi unidad › Dossier residencia › 2027">
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: "16px 22px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <Glyph k="drive" size={28} />
            <b style={{ fontSize: 18 }}>Dossier residencia · 2027</b>
          </div>
          <div style={{ display: "grid", gap: 8 }}>
            {CARPETAS.map((c) => (
              <div key={c.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 14px", borderRadius: 10, border: `1px solid ${LINE}`, ...rise(inn(t, c.at, 400), 8) }}>
                <span style={{ fontSize: 20 }}>📁</span>
                <b style={{ flex: 1, fontSize: 15 }}>{c.k}</b>
                <Tag tone={c.s === "Apoyo" ? "mute" : "ok"}>{c.s}</Tag>
              </div>
            ))}
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 80, width: 380, padding: 24, background: C_SOFT, ...pop(inn(t, 16500, 500)) }}>
        <b style={{ color: C_DARK, fontSize: 19 }}>Una carpeta por año</b>
        <p style={{ margin: "8px 0 0", fontSize: 15, color: "#134e4a", lineHeight: 1.45 }}>Si un inspector escribe dentro de cuatro años, la abres y contestas en una tarde.</p>
      </div>
      <Toast t={t} at={14500} until={18500} x={880} y={330} tone="ok">
        ✓ 7 carpetas creadas
      </Toast>
      <Turn t={t} at={20000} min={5} />
    </div>
  );
}

// ── 20 · Volver: art. 93 ──────────────────────────────────
function Beckham({ t }: SceneProps) {
  const years = ["−5", "−4", "−3", "−2", "−1", "Llega", "+1", "+2", "+3", "+4", "+5"];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        ¿Y si <em>vuelves</em>?
      </h2>
      <div style={{ ...panel, left: 60, top: 160, width: 1160, padding: 26, ...rise(inn(t, 3000, 500), 16) }}>
        <small style={{ color: C, fontWeight: 800, letterSpacing: ".08em" }}>ART. 93 LIRPF · RÉGIMEN DE DESPLAZADOS</small>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(11, 1fr)", gap: 6, marginTop: 16 }}>
          {years.map((y, i) => (
            <div key={y} style={{ padding: "16px 0", borderRadius: 10, textAlign: "center", fontWeight: 800, fontSize: 14, background: i < 5 ? "#ffb547" : C, color: "#fff", ...pop(inn(t, i < 5 ? 3500 + i * 200 : 9000 + (i - 5) * 200, 400)) }}>
              {y}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", marginTop: 10, fontSize: 14, fontWeight: 700 }}>
          <span style={{ flex: 5, color: "#8a5a00" }}>No residente los 5 periodos anteriores</span>
          <span style={{ flex: 6, color: C_DARK, textAlign: "right" }}>Año de llegada + 5 siguientes</span>
        </div>
      </div>
      <div style={{ ...panel, left: 60, top: 390, width: 560, padding: 24, ...rise(inn(t, 9000, 500), 14) }}>
        <b style={{ fontSize: 46, color: C_DARK }}>24 %</b>
        <div style={{ color: MUTED, fontSize: 15 }}>hasta 600.000 € (47 % a partir de ahí), con los requisitos del art. 93: contrato, teletrabajo, administración, emprendimiento…</div>
      </div>
      <div style={{ ...panel, left: 660, top: 390, width: 560, padding: 24, ...rise(inn(t, 15000, 500), 14) }}>
        <b style={{ fontSize: 17 }}>Exit tax aplazado</b>
        <p style={{ margin: "6px 0 0", fontSize: 15, color: "#3d3950", lineHeight: 1.45 }}>Si vuelves dentro de los 5 ejercicios sin haber vendido, la deuda aplazada se extingue (art. 95 bis.4).</p>
      </div>
    </div>
  );
}

// ── 21 · Trucos ───────────────────────────────────────────
function Trucos({ t }: SceneProps) {
  const cards = [
    { at: 3500, k: "Sal en el primer semestre", v: "Y no vuelvas a sumar días por inercia: el año de salida es todo o nada.", g: "calendar" as GlyphKind },
    { at: 9000, k: "Contador cada trimestre", v: "31/3, 30/6, 30/9 y mediados de diciembre. No en Nochevieja.", g: "sheets" as GlyphKind },
    { at: 13500, k: "Certificado a tus clientes", v: "Con la primera factura del año: evita retenciones difíciles de recuperar.", g: "doc" as GlyphKind },
    { at: 19000, k: "La lista, en el BOE", v: "El día que decidas. Cambió en junio de 2026 y tiene transitoria.", g: "law" as GlyphKind },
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
          4 errores que vemos <em>siempre</em>
        </>
      }
      cards={[
        { at: 3500, title: "«Ya presenté el 030»", fix: "Pruebas, no papeles", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Un trámite y nada más.</span>, good: <span style={{ fontSize: 13.5 }}>Certificado, alquiler, registro y contador.</span> },
        { at: 8500, title: "Días a ojo", fix: "Contador con cada viaje", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>«Unos cuatro meses aquí, creo.»</span>, good: <span style={{ fontSize: 13.5 }}>60 días, con billetes.</span> },
        { at: 13500, title: "La SL sigue aquí", fix: "Sede de dirección efectiva", bad: <span style={{ color: MUTED, fontSize: 13.5 }}>Me voy y la dirijo igual desde el portátil.</span>, good: <span style={{ fontSize: 13.5 }}>Decidido con tu asesor antes de irte.</span> },
        { at: 18500, title: "Destino en la lista", fix: "5 años más o cambiar", bad: <b style={{ fontSize: 15, color: BAD }}>«Me voy a una isla sin impuestos.»</b>, good: <span style={{ fontSize: 13.5 }}>Lista del BOE revisada el día de decidir.</span> },
      ]}
    />
  );
}

// ── 23 · Asesor ───────────────────────────────────────────
function Asesor({ t }: SceneProps) {
  const blocks = ["Año de salida", "030 y certificado", "Convenio, art. 4", "Centro de intereses", "Exit tax", "Lista no cooperativa", "TFI y sociedades", "Rentas en España y regreso"];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 50, width: 700, height: 600, padding: 24, ...rise(inn(t, 0, 500), 16) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="pro" size={34} />
          <b style={{ fontSize: 19 }}>Reunión con tu asesor fiscal colegiado</b>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 18 }}>
          {blocks.map((b, i) => (
            <div key={b} style={{ padding: "14px 16px", borderRadius: 12, background: "#faf9fd", border: `1px solid ${LINE}`, fontSize: 15, ...rise(inn(t, 3800 + i * 400, 400), 8) }}>
              <b style={{ color: C }}>{i + 1}.</b> {b}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 18, display: "flex", gap: 8, flexWrap: "wrap", ...rise(inn(t, 9500, 400), 6) }}>
          {["test-residencia.pdf", "contador-dias.xlsx", "dossier-indice.pdf"].map((x) => (
            <Tag key={x} tone="info">📎 {x}</Tag>
          ))}
          <Tag tone="warn">48 h antes</Tag>
        </div>
      </div>
      <div style={{ ...panel, left: 800, top: 120, width: 420, padding: 24, background: C_SOFT, ...pop(inn(t, 14000, 500)) }}>
        <b style={{ color: C_DARK, fontSize: 19 }}>El prompt prepara preguntas.</b>
        <p style={{ margin: "8px 0 0", fontSize: 16, color: "#134e4a" }}>La respuesta, el asesor.</p>
      </div>
      <Turn t={t} at={17500} min={5} />
    </div>
  );
}

// ── 24 · Calendario ───────────────────────────────────────
const EVENTOS: { m: number; k: string; c: string; at: number }[] = [
  { m: 1, k: "Salida 01/02", c: C, at: 3000 },
  { m: 2, k: "Contador T1", c: "#64748b", at: 6500 },
  { m: 3, k: "030 antes del 30/04", c: AEAT, at: 4000 },
  { m: 3, k: "Renta 2026 (abre)", c: "#7c3aed", at: 5500 },
  { m: 5, k: "Renta 2026 (cierra)", c: "#7c3aed", at: 5500 },
  { m: 5, k: "Contador T2", c: "#64748b", at: 6500 },
  { m: 8, k: "Contador T3", c: "#64748b", at: 6500 },
  { m: 11, k: "Contador anual", c: "#64748b", at: 6500 },
  { m: 11, k: "Cerrar dossier 2027", c: C_DARK, at: 10000 },
];

function Calendario({ t }: SceneProps) {
  const M = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={1200} h={640} url="calendar.google.com · Importar → calendario-salida-espana.ics">
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <Glyph k="calendar" size={28} />
            <b style={{ fontSize: 18 }}>Salida de España · 2027</b>
            <Tag tone="info" style={{ marginLeft: 10 }}>
              Enero 2028: pedir certificado de residencia 2027
            </Tag>
            <Tag tone="warn" style={{ marginLeft: "auto" }}>
              Fechas de la renta: confírmalas
            </Tag>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
            {M.map((m, i) => (
              <div key={m} style={{ height: 128, borderRadius: 12, border: `1px solid ${LINE}`, padding: 10, ...pop(inn(t, 400 + i * 80, 400)) }}>
                <b style={{ fontSize: 14 }}>{m}</b>
                <div style={{ display: "grid", gap: 4, marginTop: 6 }}>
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
        ✓ 12 eventos importados
      </Toast>
      <Turn t={t} at={15500} min={4} />
    </div>
  );
}

// ── 25 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 3000, x: 60, y: 110, title: "Test y días", body: <span>Test en verde · <b>{DIAS_TOTAL}</b> días en España en 2027 ({DIAS_2027.length} estancias)</span>, k: "sheets" as GlyphKind },
    { at: 5000, x: 660, y: 110, title: "030 y destino", body: <span>030 preparado · Portugal fuera de la lista de no cooperativas</span>, k: "aeat" as GlyphKind },
    { at: 9000, x: 60, y: 350, title: "Exit tax y TFI", body: <span><Tag tone="ok">No aplica</Tag> <Tag tone="ok">Sin sociedades</Tag></span>, k: "calc" as GlyphKind },
    { at: 11000, x: 660, y: 350, title: "Dossier y asesor", body: <span>7 carpetas creadas · reunión pedida con 15 preguntas</span>, k: "drive" as GlyphKind },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      {checks.map((c) => {
        const ok = t > c.at + 1800;
        return (
          <div key={c.title} style={{ ...panel, left: c.x, top: c.y, width: 560, height: 210, padding: 22, ...rise(inn(t, c.at, 500), 20), ...ring(t >= c.at && t < c.at + 3000) }}>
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
        ["Resultado", "Salida planificada: test, días, 030, exit tax, TFI y dossier"],
        ["El kit", "Plan .xlsx, guía senior, cartas, checklist, calendario y prompts"],
        ["Checklist", "Hecho, días, intereses, 030, certificado, lista, sociedades y asesor"],
      ]}
      next="Andorra: SL y residencia activa"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  caso: Caso,
  mito: Mito,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  criterios: Criterios,
  dias: Dias,
  "ano-salida": AnoSalida,
  centro: Centro,
  modelo030: Modelo030,
  certificado: Certificado,
  jnc: Jnc,
  "exit-tax": ExitTax,
  tfi: Tfi,
  "no-residente": NoResidente,
  inspeccion: Inspeccion,
  dossier: Dossier,
  beckham: Beckham,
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

const TABS = ["Test", "Días", "ExitTax", "TFI", "Lista", "Destinos", "Costes", "Calendario", "Fuentes"];

const panel: CSSProperties = {
  position: "absolute",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(41,29,112,.18)",
  color: INK,
};

const hd: CSSProperties = { height: 38, display: "flex", alignItems: "center", padding: "0 12px", background: "#f7f6fb", fontWeight: 700, color: MUTED, fontSize: 13, borderBottom: `1px solid ${LINE}`, borderRight: `1px solid ${LINE}` };
const cl: CSSProperties = { height: 42, display: "flex", alignItems: "center", padding: "0 12px", borderBottom: `1px solid ${LINE}`, borderRight: `1px solid ${LINE}` };

const ring = (on: boolean): CSSProperties => (on ? { boxShadow: "0 0 0 3px #ffb547, 0 24px 60px rgba(41,29,112,.25)" } : {});

function Dot({ c }: { c: string }) {
  return <i style={{ display: "inline-block", width: 12, height: 12, borderRadius: 3, background: c, marginRight: 8 }} />;
}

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

type GlyphKind = "aeat" | "key" | "law" | "doc" | "sheets" | "drive" | "calendar" | "pro" | "calc";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "aeat":
      return tile(
        "#fdecea",
        <>
          <rect x="9" y="9" width="22" height="22" rx="4" fill="none" stroke={AEAT} strokeWidth="2.4" />
          <path d="M14 16h12M14 21h12M14 26h7" stroke={AEAT} strokeWidth="2" />
        </>,
      );
    case "key":
      return tile(
        "#eef2ff",
        <>
          <circle cx="15" cy="20" r="6" fill="none" stroke="#4338ca" strokeWidth="2.6" />
          <path d="M21 20h11M28 20v5M32 20v4" stroke="#4338ca" strokeWidth="2.6" strokeLinecap="round" />
        </>,
      );
    case "law":
      return tile(
        C_SOFT,
        <>
          <path d="M20 8v24M12 32h16" stroke={C_DARK} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M10 14h20" stroke={C_DARK} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M10 14l-4 8h8zM30 14l-4 8h8z" fill={C} />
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
    case "sheets":
      return tile(
        "#e6f4ea",
        <>
          <rect x="10" y="7" width="20" height="26" rx="3" fill="#1e8e3e" />
          <path d="M13 15h14M13 20h14M13 25h14M20 15v13" stroke="#e6f4ea" strokeWidth="1.6" />
        </>,
      );
    case "drive":
      return tile(
        "#e8f0fe",
        <>
          <path d="M15 8h10l9 15-5 9H11l-5-9z" fill="none" stroke="#1a73e8" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M11 32l9-15M29 32l-9-15" stroke="#1a73e8" strokeWidth="1.6" opacity=".6" />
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
    case "pro":
      return tile(
        "#fff4dc",
        <>
          <circle cx="20" cy="15" r="6" fill="#b45309" />
          <path d="M9 32c1-7 6-10 11-10s10 3 11 10" fill="#b45309" />
        </>,
      );
    case "calc":
      return tile(
        "#ecebff",
        <>
          <rect x="11" y="7" width="18" height="26" rx="3" fill="#5b4bf5" />
          <rect x="14" y="10" width="12" height="6" rx="1" fill="#fff" />
          <path d="M15 21h2M19 21h2M23 21h2M15 26h2M19 26h2M23 26h2" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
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
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#se-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={Cn} strokeDashoffset={Cn * (1 - ringP)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="se-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#99f6e4" />
            <stop offset="1" stopColor={C} />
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

/** Redondeo a 2 decimales: Math.sin/cos no da el mismo último decimal en el servidor y en el navegador. */
function r2(n: number): number {
  return Math.round(n * 100) / 100;
}

function count(t: number, a: number, b: number, from: number, to: number): number {
  return Math.round(from + (to - from) * ease.out(prog(t, a, b)));
}

function es(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
