"use client";

import type { ReactNode } from "react";

import { Caret, Cursor, ease, inn, pop, prog, rise, typed, typingDone } from "@/components/challenges/player/anim";
import { AppWindow, type SceneProps } from "@/components/challenges/videos/kit";
import {
  AMBER,
  BLUE,
  BankGlyph,
  CalGlyph,
  CaseGlyph,
  FileGlyph,
  GCard,
  GChecklist,
  GChip,
  GCierre,
  GCompare,
  GExample,
  GFiles,
  GHead,
  GIntro,
  GLinks,
  GSheet,
  GTimeline,
  GTurn,
  GovGlyph,
  GovPage,
  GREEN,
  INK,
  MUTED,
  RED,
  VIOLET,
  dec,
  nf,
  type SRow,
} from "@/components/challenges/videos/singapur-pte";
import { COSTS, NEXT, SOURCE_TEST, TAX, YEAR1 } from "@/lib/challenges/videos/hong-kong-ltd";

// ══════════════════════════════════════════════════════════
//  Challenge 65 · Hong Kong: Limited, territorialidad y offshore claim · 25 escenas
//  El guion (tiempos y narración) está en lib/challenges/videos/hong-kong-ltd.ts.
//  Reutiliza los ayudantes genéricos (G*) del challenge hermano de Singapur.
//
//  Companies Registry, e-Registry, la IRD, el proveedor, la cuenta y la hoja
//  se dibujan con trazo propio y genérico («recreación»). Las cifras son las
//  del caso inventado y coinciden con scripts/challenges/hong-kong-ltd/build.py.
// ══════════════════════════════════════════════════════════

const HK = "#c2185b";
const FILE = "hong-kong-ltd-costes-plazos.xlsx";
const TABS = ["Perfil", "Costes", "Impuesto", "Test de fuente", "Cronograma", "Calendario", "Proveedores", "Banca", "Comparativa", "Fuentes"];

const MATRIX = {
  criteria: [
    { k: "Fiscalidad real para tu caso", w: 25 },
    { k: "Coste anual", w: 15 },
    { k: "Requisitos de director y residencia", w: 15 },
    { k: "Banca y cobros", w: 15 },
    { k: "Credibilidad con tus clientes", w: 15 },
    { k: "Traslado y permiso", w: 15 },
  ],
  countries: ["Hong Kong Ltd", "Singapur Pte", "Estonia OÜ", "España"],
  moves: [
    [5, 3, 2, 2],
    [3, 3, 4, 5],
    [4, 3, 5, 5],
    [3, 4, 4, 5],
    [4, 5, 2, 3],
    [5, 2, 1, 1],
  ],
  stays: [
    [1, 1, 1, 4],
    [2, 2, 4, 5],
    [4, 2, 5, 5],
    [3, 4, 4, 5],
    [4, 5, 2, 3],
    [1, 1, 1, 5],
  ],
};

function score(m: number[][], ci: number): number {
  return MATRIX.criteria.reduce((a, c, ri) => a + m[ri][ci] * c.w, 0) / 100;
}

const sourceScore = (k: "spain" | "hk") => SOURCE_TEST.reduce((a, q) => a + q.w * q[k], 0);

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  return <GIntro t={t} id="hk-ring" words="Hong Kong: Limited, territorialidad y offshore claim" pills={["Companies Registry", "IRD", "Test de fuente"]} eyebrow="ActiveXRemote · 45 MIN CHALLENGE · Global" accent={["#ff8ab4", HK]} />;
}

// ── 02 · Resultado ────────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const rows: SRow[] = SOURCE_TEST.map((q, i) => ({
    cells: [q.q, String(q.w), t > 5200 + i * 300 ? String(q.spain) : "", t > 7000 + i * 300 ? String(q.hk) : ""],
  }));
  rows.push({
    cells: ["% que apunta a Hong Kong", "", t > 9500 ? `${sourceScore("spain")} %` : "", t > 9500 ? `${sourceScore("hk")} %` : ""],
    bold: true,
    bg: [undefined, undefined, "#fdecea", "#dcefd9"],
  });
  const badges = [
    { at: 4000, icon: <GovGlyph size={30} color={HK} />, b: "Constitución en e-Registry", s: "3.895 HKD de tasas oficiales" },
    { at: 10500, icon: <CaseGlyph size={30} color={AMBER} />, b: "Expediente de offshore claim", s: "registro mensual de pruebas" },
    { at: 12000, icon: <CalGlyph size={30} color={GREEN} />, b: "Calendario .ics", s: "BR · annual return · BIR51" },
    { at: 13500, icon: <FileGlyph ext="ZIP" color="#4b4860" size={26} />, b: "Documentos modelo", s: "resoluciones, SCR, cartas" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={40} y={40} w={850} h={470} url="docs.google.com/spreadsheets · Test de fuente" style={rise(inn(t, 0, 700), 40)}>
        <GSheet file={FILE} tabs={TABS} tab="Test de fuente" widths={[440, 60, 130, 130]} head={["Pregunta", "Peso", "Vive en Bilbao", "Vive en HK"]} rows={rows} num={[1, 2, 3]} rh={34} />
      </AppWindow>
      {badges.map((x, i) => (
        <div key={x.b} className="axr-vs__badge" style={{ left: 920, top: 60 + i * 112, width: 320, ...pop(inn(t, x.at, 520)) }}>
          {x.icon}
          <span>
            <b>{x.b}</b>
            <small>{x.s}</small>
          </span>
          <i>✓</i>
        </div>
      ))}
      <div style={{ position: "absolute", left: 40, top: 546, display: "flex", gap: 12, alignItems: "center", color: "#fff", ...rise(inn(t, 16500, 500)) }}>
        <span style={{ display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: "50%", background: HK, fontWeight: 800 }}>VO</span>
        <span style={{ display: "grid" }}>
          <b>Valeria Ortiz · Ortiz Product Studio Limited</b>
          <small style={{ color: "#b9b2ff" }}>Persona y empresa inventadas</small>
        </span>
      </div>
      <GExample x={40} y={650} dark />
    </div>
  );
}

// ── 03 · Cuándo no ────────────────────────────────────────
function CuandoNo({ t }: SceneProps) {
  const mythOut = prog(t, 4000, 4800);
  const steps = [
    { k: "Hong Kong", v: "Grava el beneficio de fuente local. Si el trabajo se hace en España, puede que no lo grave.", tone: HK, at: 4500, ok: true },
    { k: "España · Ley 27/2014, art. 8", v: "La sociedad se dirige desde España: es residente aquí y tributa aquí por todo.", tone: AMBER, at: 11000, ok: false },
    { k: "España · art. 100 y CRS", v: "Transparencia fiscal internacional e intercambio automático de información de la cuenta.", tone: AMBER, at: 17500, ok: false },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", opacity: 1 - mythOut }}>
        <div style={{ display: "inline-block", padding: "20px 34px", borderRadius: 20, background: "#fff", color: INK, fontSize: 34, fontWeight: 800, ...pop(inn(t, 300, 600)) }}>
          «Hong Kong, 0 % con el offshore claim»
        </div>
      </div>
      {t > 4000 && <GHead t={t - 4000} dark kicker="El mito, comprobado" title={<>Cuándo <span style={{ color: "#ff8ab4" }}>no</span> te sirve una Limited</>} />}
      {steps.map((s, i) => (
        <div key={s.k} style={{ position: "absolute", left: 70 + i * 385, top: 150, width: 365, minHeight: 250, padding: "20px 22px", borderRadius: 18, background: "#fff", color: INK, borderTop: `8px solid ${s.tone}`, boxShadow: "0 20px 50px rgba(0,0,0,.35)", ...rise(inn(t, s.at, 600), 20) }}>
          <GChip tone={s.ok ? GREEN : RED}>{s.ok ? "0 HKD en Hong Kong" : "Tributa en España"}</GChip>
          <div style={{ fontSize: 21, fontWeight: 800, margin: "10px 0 8px" }}>{s.k}</div>
          <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.5, color: "#3c3a48" }}>{s.v}</p>
        </div>
      ))}
      <div style={{ position: "absolute", left: 70, top: 440, width: 1140, padding: "18px 24px", borderRadius: 18, background: "#e7f6f1", color: INK, ...rise(inn(t, 21500, 600), 16) }}>
        <b style={{ color: GREEN, fontSize: 18 }}>Conclusión honesta</b>
        <p style={{ margin: "6px 0 0", fontSize: 16 }}>Si vives y trabajas en España, la Limited no te ahorra impuestos y te añade auditoría y doble contabilidad. Valeria decide trasladarse a Hong Kong el 1 mar. 2027.</p>
      </div>
      <div style={{ position: "absolute", left: 70, top: 580, width: 1140, fontSize: 13, color: "#b9b2ff", ...rise(inn(t, 12000), 6) }}>Hong Kong no está en la lista española de jurisdicciones no cooperativas (Orden HFP/115/2023, actualizada en 2026). Hay convenio España–Hong Kong (BOE-A-2012-5039).</div>
    </div>
  );
}

// ── 04 · Herramientas ─────────────────────────────────────
function Herramientas({ t }: SceneProps) {
  return (
    <GCompare
      t={t}
      kicker="Constituir con secretario y domicilio · 3 opciones"
      title="La mejor opción para cada trabajo"
      winAt={9500}
      rowsAt={4000}
      rowsL={["Precio año 1", "Tasas oficiales", "Domicilio y secretario", "Renovación publicada", "Offshore claim"]}
      cols={[
        { name: "Statrys", icon: <CaseGlyph size={30} color={GREEN} />, pick: true, vals: ["7.875 HKD (oferta)", "Incluidas (3.895)", "Incluidos", "6.966 HKD/año", "2.000 HKD/año"] },
        { name: "Osome", icon: <CaseGlyph size={30} color={VIOLET} />, vals: ["7.950 HKD (Comprehensive)", "Incluidas", "Incluidos", "No en la página consultada", "—"] },
        { name: "e-Registry (tú)", icon: <GovGlyph size={30} color={HK} />, vals: ["3.895 HKD + servicios", "1.545 + 2.350", "Contrátalos aparte", "BR 2.350/año + AR 105", "Tu CPA"] },
      ]}
      why={
        <>
          <b>Por qué Statrys:</b> publica año 1, renovación y servicio de offshore claim, y abre la cuenta en el mismo sitio. La auditoría no va en ningún paquete.
        </>
      }
      jobs={[
        { j: "Constituir", p: "Statrys", icon: <CaseGlyph size={26} color={GREEN} />, at: 16500 },
        { j: "Cuenta", p: "Statrys + Airwallex", icon: <BankGlyph size={26} />, at: 17500 },
        { j: "Fuente del beneficio", p: "IRD · DIPN 21", icon: <GovGlyph size={26} color={HK} />, at: 18500 },
        { j: "Impuestos", p: "IRD · BIR51", icon: <GovGlyph size={26} color={BLUE} />, at: 19500 },
      ]}
    />
  );
}

// ── 05 · Enlaces ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  return (
    <GLinks
      t={t}
      title="Abre estas ocho pestañas"
      note="Cifras comprobadas en estas páginas el 4 dic. 2026. La tasa del Business Registration cambia con el año fiscal (1 de abril): mírala el día que constituyas."
      items={[
        { icon: <GovGlyph size={28} color={HK} />, title: "Companies Registry · tasas", url: "cr.gov.hk/en/services/fees.htm", at: 4000 },
        { icon: <GovGlyph size={28} color={BLUE} />, title: "IRD · impuesto sobre beneficios", url: "ird.gov.hk/eng/tax/bus_pft.htm", at: 6000 },
        { icon: <GovGlyph size={28} color={BLUE} />, title: "IRD · fuente y DIPN 21", url: "ird.gov.hk/eng/paf/bus_pft_tsp.htm", at: 7600 },
        { icon: <CaseGlyph size={28} color={GREEN} />, title: "Statrys · precios", url: "statrys.com/pricing", at: 10500 },
        { icon: <CaseGlyph size={28} />, title: "Osome Hong Kong", url: "osome.com/hk/company-registration", at: 11700 },
        { icon: <BankGlyph size={28} />, title: "Airwallex · HSBC", url: "airwallex.com/hk/pricing", at: 12900 },
        { icon: <GovGlyph size={28} color={AMBER} />, title: "BOE · Ley 27/2014", url: "boe.es · BOE-A-2014-12328", at: 16000 },
        { icon: <GovGlyph size={28} color={AMBER} />, title: "BOE · no cooperativas", url: "boe.es · BOE-A-2023-3508", at: 17400 },
      ]}
    />
  );
}

// ── 06 · Descargables ─────────────────────────────────────
function Descargables({ t }: SceneProps) {
  return (
    <GFiles
      t={t}
      files={[
        { ext: "XLSX", color: "#1e7e45", name: "hong-kong-ltd-costes-plazos.xlsx", use: "Con test de fuente", at: 3500 },
        { ext: "DOCX", color: "#2b579a", name: "guia-senior-hong-kong-ltd.docx", use: "De requisitos a riesgos", at: 5200 },
        { ext: "ZIP", color: "#4b4860", name: "documentos-modelo-hong-kong.zip", use: "Expediente y modelos", at: 8500 },
        { ext: "ICS", color: "#c0392b", name: "calendario-obligaciones-hong-kong.ics", use: "Para importar", at: 9700 },
        { ext: "CSV", color: "#0b7a6b", name: "calendario-obligaciones-hong-kong.csv", use: "Con organismo y fuente", at: 10500 },
        { ext: "MD", color: "#6c6880", name: "prompts-hong-kong-ltd.md", use: "Fuente, revisión, asesores", at: 11300 },
      ]}
      hint={
        <>
          Todo trae el caso de Valeria relleno. <b style={{ color: "#fff" }}>Las celdas amarillas son las tuyas</b>; los documentos son modelos que revisa un profesional.
        </>
      }
    />
  );
}

// ── 07 · Caso ─────────────────────────────────────────────
const PERFIL: [string, string][] = [
  ["Actividad y clientes", "Diseño y desarrollo de producto · EE. UU., Europa, HK"],
  ["Dónde vives / traslado", "Bilbao → Hong Kong, 1 mar. 2027"],
  ["Dónde se prestan los servicios", "Hoy en Bilbao; desde marzo, en Hong Kong (Valeria)"],
  ["Quién decide y desde dónde", "Valeria, desde Hong Kong tras el traslado"],
  ["Beneficio previsto", "1.200.000 HKD (año tipo)"],
  ["Visado", "Permiso de trabajo o inversión (immd.gov.hk)"],
  ["Presupuesto anual", "35.000 HKD"],
  ["Alternativas", "Singapur · Estonia · España"],
];

function Caso({ t }: SceneProps) {
  const starts = [4000, 6000, 13500, 7800, 9000, 10600, 11800, 12600];
  const order = [0, 1, 3, 4, 5, 6, 7, 2];
  const cur = order.filter((i) => t >= starts[i]).pop() ?? -1;
  const rows: SRow[] = PERFIL.map(([q, a], i) => ({
    cells: [
      q,
      <span key="a">
        {typed(a, t, starts[i], 46)}
        {i === cur && !typingDone(a, t, starts[i], 46) && <Caret t={t} color={BLUE} />}
      </span>,
    ],
    hl: i === 2 && t > 13500,
  }));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={900} h={520} url="docs.google.com/spreadsheets · Perfil" style={rise(inn(t, 0, 600), 30)}>
        <GSheet file={FILE} tabs={TABS} tab="Perfil" widths={[260, 560]} head={["Pregunta", "Respuesta"]} rows={rows} inputCols={[1]} rh={38} sel={cur >= 0 ? [cur + 1, 1] : undefined} fxRef={cur >= 0 ? `B${cur + 4}` : "B4"} fx={cur >= 0 ? PERFIL[cur][1] : ""} />
      </AppWindow>
      <div style={{ position: "absolute", left: 980, top: 92, width: 260, display: "grid", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 16, background: "#fff", color: INK, boxShadow: "0 12px 30px rgba(41,29,112,.14)", ...pop(inn(t, 600, 500)) }}>
          <span style={{ display: "grid", placeItems: "center", width: 42, height: 42, borderRadius: "50%", background: HK, color: "#fff", fontWeight: 800 }}>VO</span>
          <span style={{ display: "grid" }}>
            <b>Valeria Ortiz</b>
            <small style={{ color: MUTED }}>Producto digital · inventada</small>
          </span>
        </div>
        <div style={{ padding: "12px 14px", borderRadius: 16, background: "#fff", color: INK, boxShadow: "0 12px 30px rgba(41,29,112,.14)", ...pop(inn(t, 9000, 500)) }}>
          <small style={{ color: MUTED }}>Beneficio año tipo</small>
          <b style={{ display: "block", fontSize: 24 }}>1,2 M HKD</b>
        </div>
      </div>
      <div className="axr-vs__rule" style={{ left: 980, top: 282, bottom: "auto", width: 260, ...pop(inn(t, 13800, 500)) }}>
        <b>La fila clave</b>
        Dónde se prestan físicamente los servicios y quién los presta. Es lo que mira la IRD.
      </div>
      <GExample x={50} y={580} />
      <GTurn t={t} at={19500} min={3} />
    </div>
  );
}

// ── 08 · Requisitos ───────────────────────────────────────
function Requisitos({ t }: SceneProps) {
  const reqs = [
    { k: "Director", v: "Al menos una persona física. Sin requisito de residencia.", at: 4000, ok: "Valeria" },
    { k: "Secretario", v: "Persona residente en HK o sociedad con domicilio en HK. Un director único no puede ser secretario único.", at: 10000, ok: "Proveedor" },
    { k: "Domicilio social", v: "En Hong Kong.", at: 13000, ok: "Proveedor" },
    { k: "Capital", v: "Sin mínimo.", at: 16500, ok: "1 acción" },
    { k: "Registro de controladores", v: "Obligatorio, con un representante designado.", at: 18500, ok: "Día 1" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={820} h={570} url="cr.gov.hk · FAQ · incorporation of local companies" style={rise(inn(t, 0, 600), 30)}>
        <GovPage org="Companies Registry · Companies Ordinance (Cap. 622)" color={HK}>
          <div style={{ display: "grid", gap: 10 }}>
            {reqs.map((r) => (
              <div key={r.k} style={{ display: "grid", gridTemplateColumns: "190px 1fr 110px", gap: 12, alignItems: "center", padding: "12px 14px", borderRadius: 12, background: "#f7f6fb", fontSize: 14.5, ...rise(inn(t, r.at, 400), 8) }}>
                <b>{r.k}</b>
                <span style={{ lineHeight: 1.4 }}>{r.v}</span>
                <GChip tone={GREEN} style={{ justifySelf: "end" }}>{r.ok}</GChip>
              </div>
            ))}
          </div>
        </GovPage>
      </AppWindow>
      <GCard x={900} y={80} w={330} p={inn(t, 6000, 500)}>
        <small style={{ color: MUTED, fontWeight: 700 }}>Diferencia con Singapur</small>
        <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.45 }}>Aquí no hace falta director residente: Valeria puede ser directora desde Bilbao. Lo que sí necesitas es secretario y domicilio en Hong Kong.</p>
      </GCard>
      <GCard x={900} y={300} w={330} p={inn(t, 19500, 500)} tone="#fff4dc">
        <small style={{ color: "#8a5300", fontWeight: 800 }}>REGISTRO DE CONTROLADORES</small>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.45 }}>Lo guarda la sociedad y sólo lo pueden ver las autoridades. Representante: accionista, director o empleado residente, o un profesional o proveedor TCSP.</p>
      </GCard>
    </div>
  );
}

// ── 09 · Paquete ──────────────────────────────────────────
function Paquete({ t }: SceneProps) {
  const inc = ["Constitución con tasas oficiales (3.895 HKD)", "Domicilio social", "Secretario", "Sellos de la empresa", "Ayuda con la cuenta"];
  const picked = t > 21000;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={30} w={760} h={570} url="statrys.com/pricing" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fbfaf7", color: INK, padding: "20px 28px" }}>
          <small style={{ color: MUTED, fontWeight: 700 }}>Proveedor · recreación</small>
          <h4 style={{ margin: "4px 0 12px", fontSize: 22 }}>Constitución de empresa en Hong Kong</h4>
          <div style={{ padding: "18px 22px", borderRadius: 16, background: "#fff", border: `2px solid ${picked ? GREEN : "#ecebe6"}`, ...rise(inn(t, 4000, 500), 10) }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
              <span style={{ fontSize: 38, fontWeight: 800 }}>7.875 HKD</span>
              <s style={{ color: MUTED }}>8.750</s>
              <GChip tone={HK}>Oferta hasta el 31 dic.</GChip>
            </div>
            <ul style={{ margin: "12px 0 0", padding: 0, listStyle: "none", display: "grid", gap: 6, fontSize: 14.5 }}>
              {inc.map((x, i) => (
                <li key={x} style={{ opacity: t > 5500 + i * 600 ? 1 : 0.25 }}>✓ {x}</li>
              ))}
            </ul>
            <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
              <GChip tone={VIOLET} style={pop(inn(t, 12000, 400))}>Renovación 6.966 HKD/año (con BR)</GChip>
              <GChip tone={AMBER} style={pop(inn(t, 14500, 400))}>Offshore claim 2.000 HKD/año</GChip>
              <GChip tone={RED} style={pop(inn(t, 19000, 400))}>Auditoría: no incluida</GChip>
            </div>
          </div>
          <div style={{ marginTop: 16, textAlign: "center", padding: "10px 0", borderRadius: 999, background: picked ? GREEN : INK, color: "#fff", fontWeight: 700 }}>{picked ? "✓ Elegido por Valeria" : "Empezar"}</div>
        </div>
      </AppWindow>
      <GCard x={830} y={92} w={410} p={inn(t, 17500, 500)}>
        <b style={{ fontSize: 17 }}>Osome Hong Kong</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.45 }}>Essential 4.650 HKD (si ya tienes dirección) · Comprehensive 7.950 HKD con domicilio. Incluyen 1.545 + 2.350 de tasas, secretaría y annual return.</p>
      </GCard>
      <GCard x={830} y={282} w={410} p={inn(t, 21500, 500)} tone="#fff4dc">
        <b>Pide siempre</b>
        <ul style={{ margin: "6px 0 0", paddingLeft: 18, fontSize: 14, lineHeight: 1.5 }}>
          <li>Tasas oficiales separadas</li>
          <li>Precio del año 2 y de la auditoría</li>
          <li>Número de licencia TCSP</li>
        </ul>
      </GCard>
      <Cursor t={t} path={[[17000, [600, 680]], [20600, [420, 572]], [23000, [420, 572]]]} clicks={[20900]} />
      <GTurn t={t} at={21500} min={5} />
    </div>
  );
}

// ── 10 · Nombre ───────────────────────────────────────────
function Nombre({ t }: SceneProps) {
  const name = "Ortiz Product Studio Limited";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={40} w={760} h={500} url="cr.gov.hk · Cyber Search Centre · índice de nombres" style={rise(inn(t, 0, 600), 30)}>
        <GovPage org="Companies Registry · búsqueda de nombres" color={HK}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: MUTED }}>Nombre en inglés</label>
          <div style={{ marginTop: 6, padding: "12px 14px", borderRadius: 10, border: `2px solid ${BLUE}`, fontSize: 18 }}>
            {typed(name, t, 1000, 22)}
            <Caret t={t} color={BLUE} />
          </div>
          {t > 4500 && (
            <div style={{ marginTop: 16, padding: "14px 16px", borderRadius: 12, background: "#e7f6f1", ...rise(inn(t, 4500, 400), 8) }}>
              <b style={{ color: GREEN }}>✓ Sin coincidencias en el índice</b>
            </div>
          )}
          <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: MUTED, marginTop: 18, opacity: inn(t, 8500) }}>Nombre en chino (opcional)</label>
          <div style={{ marginTop: 6, padding: "12px 14px", borderRadius: 10, border: "1.5px dashed #c9c6d6", fontSize: 15, color: MUTED, opacity: inn(t, 8500) }}>Puedes registrar inglés, chino o ambos</div>
        </GovPage>
      </AppWindow>
      <GCard x={860} y={90} w={370} p={inn(t, 14000, 500)} tone="#fff4dc">
        <small style={{ color: "#8a5300", fontWeight: 800 }}>TRUCO</small>
        <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.45 }}>«Limited» va al final. Un nombre casi idéntico a otro existente se rechaza: busca variantes antes de diseñar el logo.</p>
      </GCard>
      <GExample x={60} y={580} text="Recreación · nombre inventado" />
    </div>
  );
}

// ── 11 · e-Registry ───────────────────────────────────────
function ERegistry({ t }: SceneProps) {
  const fees = [
    { k: "Constitución online", v: 1545, at: 4500 },
    { k: "Business Registration 1 año", v: 2200, at: 7500 },
    { k: "Levy (desde 1 abr. 2026)", v: 150, at: 9500 },
  ];
  const total = fees.filter((f) => t > f.at).reduce((a, f) => a + f.v, 0);
  const cert = inn(t, 13500, 700);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={40} w={620} h={520} url="eregistry.gov.hk · solicitud de constitución" style={rise(inn(t, 0, 600), 30)}>
        <GovPage org="e-Registry · constitución + Business Registration" color={HK}>
          {fees.map((f) => (
            <div key={f.k} style={{ display: "flex", justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid #efeef5", fontSize: 16, ...rise(inn(t, f.at, 400), 8) }}>
              <span>{f.k}</span>
              <b>{nf(f.v)} HKD</b>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", fontSize: 20 }}>
            <b>Total oficial</b>
            <b style={{ color: total === 3895 ? GREEN : INK }}>{nf(total)} HKD</b>
          </div>
          <p style={{ margin: 0, fontSize: 13, color: MUTED, opacity: inn(t, 12500) }}>En papel: 1.720 HKD y 4 días hábiles. Online: certificado normalmente en 1 hora.</p>
        </GovPage>
      </AppWindow>
      <div style={{ position: "absolute", left: 710, top: 50, width: 520, display: "grid", gap: 14, opacity: cert, transform: `scale(${0.94 + cert * 0.06})` }}>
        {["Certificado de constitución", "Certificado de Business Registration"].map((x, i) => (
          <div key={x} style={{ padding: "20px 24px", borderRadius: 16, background: "#fff", border: `2px solid ${HK}33`, boxShadow: "0 20px 50px rgba(41,29,112,.16)", color: INK }}>
            <small style={{ color: HK, fontWeight: 800, letterSpacing: "0.08em" }}>{x.toUpperCase()} · RECREACIÓN</small>
            <div style={{ fontSize: 21, fontWeight: 800, margin: "6px 0 2px" }}>Ortiz Product Studio Limited</div>
            <small style={{ color: MUTED }}>{i === 0 ? "Fecha: 1 feb. 2027 · datos ficticios" : "Válido 1 año · renovar antes del 31 ene. 2028"}</small>
          </div>
        ))}
      </div>
      <GCard x={710} y={330} w={520} p={inn(t, 17500, 500)} tone="#fff4dc">
        <b>Guárdalos juntos</b>
        <p style={{ margin: "4px 0 0", fontSize: 14 }}>El banco, los clientes y la IRD te pedirán los dos. El número de BR va en tus facturas.</p>
      </GCard>
    </div>
  );
}

// ── 12 · Secretario y SCR ─────────────────────────────────
function Secretario({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <GHead t={t} kicker="Desde el día 1" title="Secretario y registro de controladores" />
      <div style={{ position: "absolute", left: 70, top: 120, width: 560, height: 420, padding: "20px 24px", borderRadius: 18, background: "#fff", color: INK, boxShadow: "0 18px 46px rgba(41,29,112,.14)", ...rise(inn(t, 1000, 500), 14) }}>
        <b style={{ fontSize: 18 }}>Organigrama de Ortiz Product Studio Limited</b>
        <svg width="510" height="320" viewBox="0 0 510 320" aria-hidden>
          {[
            { x: 180, y: 20, k: "Accionista 100 %", n: "Valeria", c: VIOLET, at: 2000 },
            { x: 40, y: 150, k: "Directora", n: "Valeria", c: GREEN, at: 4500 },
            { x: 320, y: 150, k: "Secretario", n: "Proveedor (TCSP)", c: HK, at: 6500 },
          ].map((b) => {
            const p = inn(t, b.at, 400);
            return (
              <g key={b.k} opacity={p}>
                <rect x={b.x} y={b.y} width="160" height="70" rx="12" fill="#fff" stroke={b.c} strokeWidth="2.5" />
                <text x={b.x + 80} y={b.y + 30} textAnchor="middle" fontSize="13" fill={MUTED}>
                  {b.k}
                </text>
                <text x={b.x + 80} y={b.y + 52} textAnchor="middle" fontSize="16" fontWeight="800" fill={INK}>
                  {b.n}
                </text>
              </g>
            );
          })}
          <path d="M260 90 V120 H120 V150 M260 120 H400 V150" stroke="#c9c6d6" strokeWidth="2" fill="none" opacity={inn(t, 6500)} />
          <g opacity={inn(t, 10000, 400)}>
            <rect x="120" y="250" width="280" height="56" rx="12" fill="#fff4dc" stroke={AMBER} strokeWidth="2" />
            <text x="260" y="274" textAnchor="middle" fontSize="13" fill="#8a5300">
              Registro de controladores
            </text>
            <text x="260" y="294" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>
              Representante designado: proveedor
            </text>
          </g>
        </svg>
      </div>
      <GCard x={670} y={120} w={540} p={inn(t, 4500, 500)} tone="#fdecea">
        <b style={{ color: RED }}>Directora única ≠ secretaria única</b>
        <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.45 }}>Si Valeria es la única directora, no puede ser además la única secretaria. Y el secretario persona física tiene que residir en Hong Kong.</p>
      </GCard>
      <GCard x={670} y={300} w={540} p={inn(t, 10000, 500)}>
        <b>Registro de controladores</b>
        <p style={{ margin: "6px 0 0", fontSize: 15, lineHeight: 1.45 }}>Lo guarda la sociedad en su domicilio o donde indique. Sólo lo pueden consultar autoridades como la IRD o la policía.</p>
      </GCard>
      <GTurn t={t} at={16500} min={4} />
    </div>
  );
}

// ── 13 · Banco ────────────────────────────────────────────
function Banco({ t }: SceneProps) {
  const cols = [
    { n: "Statrys", rows: ["0 HKD/mes", "Alta 100 % online", "FX desde 0,1 %", "SWIFT 60 recibir · 85 enviar"], at: 4000, tag: "Principal", tone: GREEN },
    { n: "Airwallex", rows: ["Explore gratis", "Grow 499 HKD/mes", "FX desde 0,2 %", "Multidivisa"], at: 9500, tag: "Respaldo", tone: VIOLET },
    { n: "HSBC", rows: ["Banco tradicional", "Cuota según saldo medio", "BusinessVantage: 450/mes < 100.000", "Exento ≥ 500.000 HKD"], at: 14500, tag: "Más adelante", tone: RED },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <GHead t={t} kicker="Cuenta para no residentes" title="Dónde cobra Ortiz Product Studio" />
      {cols.map((c, i) => (
        <div key={c.n} style={{ position: "absolute", left: 70 + i * 385, top: 120, width: 365, padding: "18px 22px", borderRadius: 18, background: "#fff", borderTop: `6px solid ${c.tone}`, boxShadow: "0 18px 46px rgba(41,29,112,.14)", color: INK, ...rise(inn(t, c.at, 500), 16) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <BankGlyph size={30} color={c.tone} />
            <b style={{ fontSize: 20 }}>{c.n}</b>
            <GChip tone={c.tone} style={{ marginLeft: "auto", ...pop(inn(t, 19500 + i * 300, 400)) }}>{c.tag}</GChip>
          </div>
          <ul style={{ margin: "12px 0 0", padding: 0, listStyle: "none", display: "grid", gap: 8, fontSize: 15 }}>
            {c.rows.map((r) => (
              <li key={r}>· {r}</li>
            ))}
          </ul>
        </div>
      ))}
      <GCard x={70} y={400} w={1140} p={inn(t, 19500, 500)} tone="#fff4dc">
        <b>Truco: dos cuentas desde el principio.</b> Una revisión de cumplimiento puede congelar una cuenta semanas. Misma descripción de actividad y misma carpeta de documentos en las dos: certificados, artículos, registro de accionistas, pasaporte, prueba de domicilio, contratos con clientes.
      </GCard>
      <GTurn t={t} at={23000} min={4} />
    </div>
  );
}

// ── 14 · Dos tramos ───────────────────────────────────────
function DosTramos({ t }: SceneProps) {
  const g = ease.out(prog(t, 10000, 11500));
  const tax = TAX.twoTier * g;
  return (
    <div className="axr-vs axr-vs--soft">
      <GHead t={t} kicker="IRD · profits tax" title="El impuesto a dos tramos" />
      <div style={{ position: "absolute", left: 70, top: 130, width: 700, height: 360, padding: "20px 24px", borderRadius: 18, background: "#fff", boxShadow: "0 18px 46px rgba(41,29,112,.14)", color: INK, ...rise(inn(t, 2000, 500), 14) }}>
        <b>Beneficio de la sociedad (HKD)</b>
        <svg width="650" height="280" viewBox="0 0 650 280" aria-hidden>
          <rect x="20" y="60" width={400 * inn(t, 4000, 900)} height="70" rx="10" fill={GREEN} opacity="0.85" />
          <text x="30" y="102" fontSize="16" fontWeight="800" fill="#fff" opacity={inn(t, 4500)}>
            8,25 % · primeros 2.000.000
          </text>
          <rect x="420" y="60" width={210 * inn(t, 6000, 900)} height="70" rx="10" fill={HK} opacity="0.85" />
          <text x="430" y="102" fontSize="16" fontWeight="800" fill="#fff" opacity={inn(t, 6500)}>
            16,5 % · resto
          </text>
          <line x1={20 + 400 * (TAX.profit / 2000000)} x2={20 + 400 * (TAX.profit / 2000000)} y1="40" y2="160" stroke={INK} strokeWidth="3" strokeDasharray="6 5" opacity={inn(t, 10000)} />
          <text x={20 + 400 * (TAX.profit / 2000000)} y="186" textAnchor="middle" fontSize="15" fontWeight="700" fill={INK} opacity={inn(t, 10000)}>
            Valeria: 1.200.000
          </text>
          <text x="20" y="240" fontSize="28" fontWeight="800" fill={INK} opacity={inn(t, 10500)}>
            Impuesto: {nf(tax)} HKD
          </text>
        </svg>
      </div>
      <GCard x={810} y={130} w={400} p={inn(t, 10500, 500)} tone="#e7f6f1">
        <small style={{ color: MUTED }}>Tipo efectivo del caso</small>
        <div style={{ fontSize: 44, fontWeight: 800 }}>8,25 %</div>
      </GCard>
      <GCard x={810} y={300} w={400} p={inn(t, 15000, 500)} tone="#fff4dc">
        <b>Sociedades vinculadas</b>
        <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.45 }}>Sólo una de las entidades vinculadas puede elegir los dos tramos. Si abres una segunda Limited, tributa al 16,5 % desde el primer dólar.</p>
      </GCard>
      <GExample x={70} y={650} text="Caso inventado · tipos de la IRD a 4 dic. 2026" />
    </div>
  );
}

// ── 15 · Fuente ───────────────────────────────────────────
function Fuente({ t }: SceneProps) {
  const weights = [
    { k: "Dónde se trabaja", w: 95, at: 11000, c: GREEN },
    { k: "Dónde está el cliente", w: 20, at: 16500, c: "#b9b2ff" },
    { k: "Dónde se factura", w: 15, at: 17200, c: "#b9b2ff" },
    { k: "Dónde está el banco", w: 10, at: 17900, c: "#b9b2ff" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <GHead t={t} dark kicker="Territorialidad · IRD" title="Hong Kong sólo grava el beneficio de fuente local" />
      <div style={{ position: "absolute", left: 70, top: 140, width: 560, padding: "22px 26px", borderRadius: 18, background: "#fff", color: INK, ...rise(inn(t, 4500, 600), 16) }}>
        <small style={{ color: HK, fontWeight: 800, letterSpacing: "0.06em" }}>LA REGLA DE LA IRD</small>
        <p style={{ margin: "8px 0 0", fontSize: 20, lineHeight: 1.4, fontWeight: 700 }}>Qué ha hecho la sociedad para obtener el beneficio, y dónde lo ha hecho.</p>
        <p style={{ margin: "14px 0 0", fontSize: 16, lineHeight: 1.45, opacity: inn(t, 11000) }}>
          Comisiones por servicios: tributan <b>si los servicios se prestan en Hong Kong</b>.
        </p>
        <small style={{ display: "block", marginTop: 12, color: MUTED }}>ird.gov.hk · fuente del beneficio · DIPN 21</small>
      </div>
      <div style={{ position: "absolute", left: 670, top: 140, width: 540, padding: "22px 26px", borderRadius: 18, background: "rgba(255,255,255,.08)", color: "#fff", ...rise(inn(t, 10500, 600), 16) }}>
        <b style={{ fontSize: 17 }}>Qué pesa para un negocio de servicios (orientativo)</b>
        {weights.map((w) => {
          const g = ease.out(prog(t, w.at, w.at + 700));
          return (
            <div key={w.k} style={{ marginTop: 16 }}>
              <div style={{ fontSize: 15, marginBottom: 6 }}>{w.k}</div>
              <div style={{ height: 18, borderRadius: 9, background: "rgba(255,255,255,.12)" }}>
                <div style={{ height: "100%", width: `${w.w * g}%`, borderRadius: 9, background: w.c }} />
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 70, top: 520, width: 1140, color: "#fff", fontSize: 22, fontWeight: 800, textAlign: "center", ...rise(inn(t, 21500, 500)) }}>Lo que pesa es dónde se trabaja.</div>
    </div>
  );
}

// ── 16 · Test de fuente ───────────────────────────────────
function Test({ t }: SceneProps) {
  const showSpain = (i: number) => t > 4500 + i * 400;
  const showHk = (i: number) => t > 16000 + i * 300;
  const rows: SRow[] = SOURCE_TEST.map((q, i) => ({
    cells: [q.q, String(q.w), showSpain(i) ? String(q.spain) : "", showHk(i) ? String(q.hk) : ""],
    bg: [undefined, undefined, showSpain(i) ? (q.spain ? "#dcefd9" : "#fdecea") : undefined, showHk(i) ? "#dcefd9" : undefined],
  }));
  rows.push({ cells: ["% que apunta a Hong Kong", "100", t > 8000 ? `${sourceScore("spain")} %` : "", t > 18500 ? `${sourceScore("hk")} %` : ""], bold: true });
  rows.push({ cells: ["Lectura", "", t > 8500 ? "Fuera de HK" : "", t > 19000 ? "Onshore" : ""], bold: true });
  rows.push({ cells: ["Y en tu país de residencia", "", t > 11000 ? <b key="e" style={{ color: RED }}>España: residente</b> : "", t > 19000 ? "—" : ""], bold: true, hl: t > 11000 && t < 16000 });
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={900} h={500} url="docs.google.com/spreadsheets · Test de fuente" style={rise(inn(t, 0, 600), 30)}>
        <GSheet file={FILE} tabs={TABS} tab="Test de fuente" widths={[440, 60, 160, 130]} head={["Pregunta (1 = Hong Kong)", "Peso", "Vive en Bilbao", "Vive en HK"]} rows={rows} num={[1]} inputCols={[2, 3]} inputRows={[1, 2, 3, 4, 5, 6, 7]} rh={33} sel={t > 16000 ? [8, 3] : [8, 2]} fxRef={t > 16000 ? "D11" : "C11"} fx={t > 16000 ? "=SUMPRODUCT($B$4:$B$10;D4:D10)" : "=SUMPRODUCT($B$4:$B$10;C4:C10)"} />
      </AppWindow>
      <div style={{ position: "absolute", left: 970, top: 92, width: 270, display: "grid", gap: 12 }}>
        <div style={{ padding: 16, borderRadius: 16, color: INK, background: "#fff", boxShadow: "0 14px 34px rgba(41,29,112,.14)", ...pop(inn(t, 8500, 500)) }}>
          <small style={{ color: MUTED }}>Bilbao · en Hong Kong</small>
          <b style={{ display: "block", fontSize: 22 }}>0 HKD (si lo aceptan)</b>
        </div>
        <div style={{ padding: 16, borderRadius: 16, color: INK, background: "#fdecea", boxShadow: "0 14px 34px rgba(41,29,112,.14)", ...pop(inn(t, 11000, 500)) }}>
          <small style={{ color: MUTED }}>Bilbao · en España (25 %)</small>
          <b style={{ display: "block", fontSize: 22 }}>{nf(TAX.spainIfStays)} HKD</b>
        </div>
        <div style={{ padding: 16, borderRadius: 16, color: INK, background: "#e7f6f1", boxShadow: "0 14px 34px rgba(41,29,112,.14)", ...pop(inn(t, 19000, 500)) }}>
          <small style={{ color: MUTED }}>Hong Kong · 8,25 %</small>
          <b style={{ display: "block", fontSize: 22 }}>{nf(TAX.twoTier)} HKD</b>
        </div>
      </div>
      <GExample x={40} y={560} text="Test orientativo del caso inventado · no sustituye la valoración de un CPA" />
      <GTurn t={t} at={21000} min={6} />
    </div>
  );
}

// ── 17 · Expediente ───────────────────────────────────────
function Expediente({ t }: SceneProps) {
  const items = [
    { k: "Contratos con lugar y fecha de firma", at: 12000 },
    { k: "Correos de negociación (quién, desde dónde)", at: 13200 },
    { k: "Registro mensual: dónde trabajó cada persona", at: 14400 },
    { k: "Viajes: billetes, sellos del pasaporte", at: 15600 },
    { k: "Facturas y cobros por cliente", at: 16800 },
    { k: "Quién presta el servicio: contratos con el equipo", at: 18000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <GHead t={t} kicker="Offshore claim · prepararlo antes" title="El expediente que querrás tener cuando llegue la carta" />
      <AppWindow x={70} y={120} w={560} h={470} url="ird.gov.hk · notas a la BIR51" style={rise(inn(t, 5000, 600), 16)}>
        <GovPage org="IRD · reclamación de beneficio offshore" color={BLUE}>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.5 }}>
            La reclamación debe ir acompañada de <b>una declaración con los motivos</b>, que se puedan <b style={{ background: t > 7000 ? "#fff1a8" : undefined }}>probar con pruebas si se piden</b>.
          </p>
          <p style={{ margin: "14px 0 0", fontSize: 15, lineHeight: 1.5, color: "#3c3a48", opacity: inn(t, 8000) }}>El beneficio offshore se resta en la declaración, que se sigue presentando a partir de los estados financieros.</p>
          <p style={{ margin: "14px 0 0", fontSize: 13, color: MUTED, opacity: inn(t, 9500) }}>Las preguntas habituales (según guías de proveedores, no un formulario oficial publicado): contratos, facturas, quién trabajó y dónde, viajes y oficinas.</p>
        </GovPage>
      </AppWindow>
      <div style={{ position: "absolute", left: 670, top: 120, width: 540, padding: "20px 24px", borderRadius: 18, background: "#fffdf5", border: "1px solid #f0e9cf", color: INK, boxShadow: "0 18px 46px rgba(41,29,112,.14)", ...rise(inn(t, 11500, 500), 14) }}>
        <span className="axr-vs__card-kicker" style={{ color: "#8a5300" }}>expediente-offshore-claim.md</span>
        {items.map((x) => {
          const on = t > x.at + 300;
          return (
            <div key={x.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderTop: "1px dashed #e6dfc4", fontSize: 15.5, ...rise(inn(t, x.at, 400), 6) }}>
              <span style={{ display: "grid", placeItems: "center", width: 22, height: 22, borderRadius: 6, background: on ? GREEN : "transparent", border: on ? "none" : "2px solid #cfcbe3", color: "#fff", fontWeight: 800, fontSize: 12 }}>{on ? "✓" : ""}</span>
              {x.k}
            </div>
          );
        })}
      </div>
      <div className="axr-vs__rule" style={{ left: 670, top: 530, bottom: "auto", width: 540, maxWidth: 540, ...pop(inn(t, 19000, 500)) }}>
        <b>Y además</b>
        La declaración sigue siendo obligatoria, con cuentas auditadas.
      </div>
    </div>
  );
}

// ── 18 · Auditoría ────────────────────────────────────────
function Auditoria({ t }: SceneProps) {
  const steps = [
    { d: "1 feb. 2027", k: "Constitución" },
    { d: "Cada mes", k: "Contabilidad al día" },
    { d: "31 mar. 2028", k: "Cierre (14 meses)" },
    { d: "abr.–jul. 2028", k: "Auditoría por un CPA" },
    { d: "≈ ago. 2028", k: "Llega la primera BIR51", tone: HK },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <GHead t={t} dark kicker="IRD · estados financieros" title="La auditoría: en Hong Kong, siempre" />
      <div style={{ position: "absolute", left: 70, top: 120, width: 1140, padding: "20px 26px", borderRadius: 18, background: "#fff", color: INK, ...rise(inn(t, 4000, 600), 14) }}>
        <small style={{ color: BLUE, fontWeight: 800 }}>IRD</small>
        <p style={{ margin: "6px 0 0", fontSize: 18, lineHeight: 1.45 }}>
          Para sociedades, <b>los estados financieros auditados se presentan con la declaración en todos los casos</b>, salvo excepciones como las sociedades inactivas.
        </p>
      </div>
      <div style={{ position: "absolute", left: 70, top: 290, width: 1140, height: 220, borderRadius: 18, background: "#fff", ...rise(inn(t, 10500, 500), 10) }}>
        <GTimeline t={t} x={70} y={50} w={1000} items={steps} start={11000} every={1200} color={VIOLET} />
      </div>
    </div>
  );
}

// ── 19 · Calendario ───────────────────────────────────────
function Calendario({ t }: SceneProps) {
  const items = [
    { d: "1 feb. 2027", k: "Constitución + BR", tone: HK },
    { d: "31 ene. 2028", k: "Renovar el BR", tone: VIOLET },
    { d: "14 mar. 2028", k: "Annual return (42 días)", tone: HK },
    { d: "31 mar. 2028", k: "Cierre del ejercicio", tone: VIOLET },
    { d: "≈ ago. 2028", k: "Primera BIR51", tone: GREEN },
  ];
  const late = [
    ["≤ 42 días", "105"],
    ["42 días – 3 meses", "870"],
    ["3 – 6 meses", "1.740"],
    ["6 – 9 meses", "2.610"],
    ["> 9 meses", "3.480"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <GHead t={t} kicker="Pestaña Calendario · fechas que se recalculan" title="El primer año de Ortiz Product Studio" />
      <GTimeline t={t} x={140} y={140} w={1000} items={items} start={1500} every={3200} />
      <GCard x={140} y={330} w={480} p={inn(t, 9000, 500)}>
        <b>Annual return · tasa (HKD)</b>
        <div style={{ display: "grid", gap: 4, marginTop: 8, fontSize: 14.5 }}>
          {late.map(([k, v], i) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", borderRadius: 8, background: i === 0 ? "#e7f6f1" : "#fdecea", ...rise(inn(t, 9500 + i * 300, 300), 4) }}>
              <span>{k}</span>
              <b>{v}</b>
            </div>
          ))}
        </div>
      </GCard>
      <GCard x={660} y={330} w={480} p={inn(t, 15500, 500)}>
        <b>Importa el calendario</b>
        <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 10, fontSize: 14 }}>
          <FileGlyph ext="ICS" color="#c0392b" size={26} />
          calendario-obligaciones-hong-kong.ics
        </div>
        <p style={{ margin: "10px 0 0", fontSize: 13.5, color: MUTED }}>Cada evento con aviso previo. Cambia las fechas amarillas de la hoja y vuelve a exportar si tu constitución es otra.</p>
      </GCard>
    </div>
  );
}

// ── 20 · Costes ───────────────────────────────────────────
function Costes({ t }: SceneProps) {
  const rows: SRow[] = [
    ...COSTS.year1.map((c) => ({ cells: [c.k, nf(c.v), "", c.src], hl: c.k.includes("supuesto") && t > 4000 && t < 10500 })),
    ...COSTS.next.map((c) => ({ cells: [c.k, "", nf(c.v), c.src], hl: c.k.includes("Auditoría") && t > 16000 })),
    { cells: ["Total HKD", t > 1200 ? nf(YEAR1) : "", t > 10500 ? nf(NEXT) : ""], bold: true, bg: [undefined, "#dcefd9", t > 10500 ? "#dcefd9" : undefined] },
    { cells: ["Total EUR (tipo de la celda F3, ilustrativo)", t > 2500 ? nf(YEAR1 * 0.11) : "", t > 11500 ? nf(NEXT * 0.11) : ""], bg: [undefined, "#eef0ff", "#eef0ff"] },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={1200} h={490} url="docs.google.com/spreadsheets · Costes" style={rise(inn(t, 0, 600), 30)}>
        <GSheet rh={26} file={FILE} tabs={TABS} tab="Costes" widths={[440, 100, 110, 470]} head={["Concepto", "Año 1", "Siguientes", "Fuente"]} rows={rows} num={[1, 2]} inputCols={[1, 2]} sel={t > 10500 ? [10, 2] : [10, 1]} fxRef={t > 10500 ? "C13" : "B13"} fx={t > 10500 ? "=SUM(C4:C12)" : "=SUM(B4:B12)"} />
      </AppWindow>
      <div className="axr-vs__rule" style={{ left: 40, top: 548, bottom: "auto", maxWidth: 1200, width: 1200, ...pop(inn(t, 16000, 500)) }}>
        <b>La partida que más sorprende</b>
        La auditoría: ningún paquete la incluye. Pide dos presupuestos a CPA de Hong Kong antes de constituir.
      </div>
      <GTurn t={t} at={19500} min={4} />
    </div>
  );
}

// ── 21 · Alternativas ─────────────────────────────────────
function Alternativas({ t }: SceneProps) {
  const stays = t > 9500;
  const m = stays ? MATRIX.stays : MATRIX.moves;
  const tot = MATRIX.countries.map((_, ci) => score(m, ci));
  const best = tot.indexOf(Math.max(...tot));
  const rows: SRow[] = MATRIX.criteria.map((c, ri) => ({
    cells: [c.k, String(c.w), ...MATRIX.countries.map((_, ci) => (t > 1500 + ri * 300 ? String(m[ri][ci]) : ""))],
  }));
  rows.push({
    cells: ["Nota ponderada (sobre 5)", "", ...tot.map((v, ci) => (t > 4500 + ci * 250 ? dec(v) : ""))],
    bold: true,
    bg: [undefined, undefined, ...tot.map((_, ci) => (t > 5500 && ci === best ? "#bfe5c6" : undefined))],
  });
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={900} h={420} url="docs.google.com/spreadsheets · Comparativa" style={rise(inn(t, 0, 600), 30)}>
        <GSheet file={FILE} tabs={TABS} tab="Comparativa" widths={[290, 56, 120, 120, 110, 110]} head={["Criterio", "Peso", ...MATRIX.countries]} rows={rows} num={[1, 2, 3, 4, 5]} sel={[7, 2 + best]} fxRef={stays ? "C21" : "C10"} fx={stays ? "=SUMPRODUCT($B$15:$B$20;C15:C20)/100" : "=SUMPRODUCT($B$4:$B$9;C4:C9)/100"} />
      </AppWindow>
      <div style={{ position: "absolute", left: 970, top: 92, width: 270, display: "grid", gap: 12 }}>
        <div style={{ padding: 16, borderRadius: 16, color: INK, background: stays ? "#fff" : "#e7f6f1", boxShadow: "0 14px 34px rgba(41,29,112,.14)", ...pop(inn(t, 4500, 500)) }}>
          <small style={{ color: MUTED }}>Valeria se muda</small>
          <b style={{ display: "block", fontSize: 22 }}>Hong Kong {dec(score(MATRIX.moves, 0))}</b>
        </div>
        <div style={{ padding: 16, borderRadius: 16, color: INK, background: stays ? "#fff4dc" : "#fff", boxShadow: "0 14px 34px rgba(41,29,112,.14)", ...pop(inn(t, 9500, 500)) }}>
          <small style={{ color: MUTED }}>Si se quedara en España</small>
          <b style={{ display: "block", fontSize: 22 }}>España {dec(score(MATRIX.stays, 3))}</b>
        </div>
      </div>
      <GCard x={40} y={480} w={900} p={inn(t, 15500, 500)}>
        Cambia los pesos (columna B) y comprueba si el ganador aguanta. Si la ventaja es menor de 0,2, lleva la duda a tus asesores.
      </GCard>
      <GExample x={40} y={650} text="Notas del caso inventado · ilustrativas" />
    </div>
  );
}

// ── 22 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  const errs = [
    { n: "01", k: "Creer que el offshore claim es automático", v: "Es una declaración con motivos que tienes que poder probar.", at: 3500 },
    { n: "02", k: "Olvidar la auditoría", v: "Va con la declaración salvo excepciones. Presupuéstala.", at: 8500 },
    { n: "03", k: "Proveedor sin licencia TCSP", v: "Pide el número y búscalo en el registro de licencias.", at: 12500 },
    { n: "04", k: "Una sola cuenta", v: "Si te la revisan, te quedas sin cobrar semanas.", at: 17500 },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ top: 40, ...rise(inn(t, 0)) }}>
        Cuatro errores <em>que vemos siempre</em>
      </h2>
      {errs.map((x, i) => (
        <div key={x.n} style={{ position: "absolute", left: 90 + (i % 2) * 560, top: 150 + Math.floor(i / 2) * 210, width: 540, minHeight: 180, padding: "22px 24px", borderRadius: 20, background: "#fff", color: INK, boxShadow: "0 24px 60px rgba(0,0,0,.35)", ...pop(inn(t, x.at, 600)) }}>
          <span style={{ fontSize: 14, fontWeight: 800, color: RED }}>{x.n}</span>
          <b style={{ display: "block", fontSize: 22, letterSpacing: "-0.02em", margin: "4px 0 8px" }}>{x.k}</b>
          <span style={{ fontSize: 16, color: "#3c3a48", lineHeight: 1.45 }}>{x.v}</span>
        </div>
      ))}
    </div>
  );
}

// ── 23 · Asesores ─────────────────────────────────────────
const QS = [
  "¿Desde qué fecha la sociedad se dirige desde Hong Kong y yo dejo de ser residente en España?",
  "¿Qué parte de mis ingresos es de fuente local según DIPN 21 y cuál podría no serlo?",
  "¿Me afecta la transparencia fiscal internacional en algún momento?",
  "¿Cómo tributan los dividendos si vuelvo a España (convenio España–Hong Kong)?",
  "¿Qué auditoría necesito y cuánto cuesta en mi caso?",
];

function Asesor({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={760} h={570} url="guia-senior-hong-kong-ltd.docx · Preguntas" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, padding: "20px 30px" }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
            <GChip tone={AMBER}>Asesor fiscal colegiado · España</GChip>
            <GChip tone={HK}>CPA · Hong Kong</GChip>
          </div>
          <b style={{ fontSize: 16, color: VIOLET }}>Residencia, fuente y auditoría</b>
          {QS.map((q, i) => (
            <p key={i} style={{ margin: "9px 0", fontSize: 14, lineHeight: 1.4, padding: i === 0 && t > 11000 ? "6px 8px" : undefined, background: i === 0 && t > 11000 ? "#fff4dc" : undefined, borderRadius: 8, ...rise(inn(t, 4000 + i * 900, 400), 6) }}>
              <b>{i + 1}.</b> {q}
              <br />
              <span style={{ color: "#b0adbf" }}>Respuesta y norma: ____________________</span>
            </p>
          ))}
        </div>
      </AppWindow>
      <div style={{ position: "absolute", left: 850, top: 96, width: 380, display: "grid", gap: 14 }}>
        {[
          { k: "15 preguntas · 7 bloques", v: "Generadas con el prompt y revisadas por ti", at: 4000 },
          { k: "Cada una con su norma", v: "Art. 8 y 100 LIS, convenio, DIPN 21, Cap. 622", at: 8000 },
          { k: "Envíalas 48 h antes", v: "Con tu test de fuente y la hoja de costes", at: 17000 },
        ].map((x) => (
          <div key={x.k} style={{ padding: "16px 18px", borderRadius: 16, background: "#fff", color: INK, boxShadow: "0 14px 34px rgba(41,29,112,.14)", ...pop(inn(t, x.at, 500)) }}>
            <b style={{ fontSize: 16 }}>{x.k}</b>
            <small style={{ display: "block", color: MUTED, fontSize: 13.5, marginTop: 4 }}>{x.v}</small>
          </div>
        ))}
      </div>
      <GTurn t={t} at={17000} min={4} />
    </div>
  );
}

// ── 24 · Checklist ────────────────────────────────────────
function Checklist({ t }: SceneProps) {
  return (
    <GChecklist
      t={t}
      title="Diez comprobaciones antes de constituir"
      items={["Residencia y dirección", "Test de fuente", "Presupuesto y licencia TCSP", "Documentos", "Secretario y SCR", "Dos cuentas", "Impuesto calculado", "Expediente de pruebas", "Calendario importado", "Preguntas a los asesores"]}
      foot="Diez en verde: ya puedes constituir."
    />
  );
}

// ── 25 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <GCierre
      t={t}
      items={[
        { n: "01", k: "Resultado", v: "Tu Limited planificada y la fuente de tu beneficio, comprobada" },
        { n: "02", k: "Archivos", v: "Hoja con test de fuente, guía senior, expediente, .ics y prompts" },
        { n: "03", k: "Checklist", v: "Diez comprobaciones antes de constituir" },
      ]}
      next="Estonia: OÜ 100 % online con e-Residency →"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  "cuando-no": CuandoNo,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  caso: Caso,
  requisitos: Requisitos,
  paquete: Paquete,
  nombre: Nombre,
  eregistry: ERegistry,
  secretario: Secretario,
  banco: Banco,
  "dos-tramos": DosTramos,
  fuente: Fuente,
  test: Test,
  expediente: Expediente,
  auditoria: Auditoria,
  calendario: Calendario,
  costes: Costes,
  alternativas: Alternativas,
  errores: Errores,
  asesor: Asesor,
  checklist: Checklist,
  cierre: Cierre,
};
