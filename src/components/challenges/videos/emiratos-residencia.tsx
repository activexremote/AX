"use client";

import type { ReactNode } from "react";

import { Caret, Cursor, Spot, inn, pop, rise, track, typed, typingDone } from "@/components/challenges/player/anim";
import {
  Agenda,
  BankGlyph,
  Btn,
  Cards,
  Chip,
  EndScene,
  Example,
  Field,
  FileGlyph,
  Files,
  GOLD,
  GREEN,
  GovGlyph,
  H,
  INK,
  IdGlyph,
  MUTED,
  OpenList,
  Phone,
  Portal,
  RED,
  SAND,
  Sheet,
  SheetsGlyph,
  Steps,
  TEAL,
  TitleScene,
  TowerGlyph,
  Turn,
  Upload,
  aed,
  dec,
  type CardItem,
  type SRow,
} from "@/components/challenges/videos/dubai-free-zone";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { CRITERIA, DIAS, RUTAS, RUTAS_CORTO, SCENARIOS, SCORES, TASAS, TOTAL_GDRFA, nota } from "@/lib/challenges/videos/emiratos-residencia";

// ══════════════════════════════════════════════════════════
//  Challenge 78 · Emiratos: visado de trabajo remoto, golden visa y
//  certificado de residencia fiscal (PRO) · 24 escenas
//  El guion está en lib/challenges/videos/emiratos-residencia.ts: los
//  instantes de aquí van atados a sus subtítulos.
//
//  GDRFA, EmaraTax y el registro de alquiler se dibujan con trazo propio y
//  genérico (sin logotipos ni capturas). Caso inventado: Carla Méndez y
//  Nordbeam B.V. Las tasas son las publicadas por GDRFA y la FTA (comprobadas
//  el 4 dic. 2026) y coinciden con scripts/challenges/emiratos-residencia/
//  build.py. Las piezas comunes vienen del challenge 63 (dubai-free-zone).
// ══════════════════════════════════════════════════════════

const FILE = "costes-plazos-residencia-eau.xlsx";
const TABS = ["Instrucciones", "Supuestos", "Rutas", "Costes", "Días", "Cronograma", "Alternativas", "Fuentes"];
const W_BASE = SCENARIOS.base as readonly number[];
const GDRFA = "#7a5c1e";
const FTA = "#8a5300";

function rank(w: readonly number[]): number[] {
  const tot = RUTAS.map((_, i) => nota(i, w));
  const sorted = [...tot].sort((a, b) => b - a);
  return tot.map((x) => sorted.indexOf(x) + 1);
}

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  return <TitleScene t={t} words="Tu residencia en los Emiratos y tu certificado fiscal" eyebrow="ActiveXRemote · 45 MIN CHALLENGE PRO · Global" pills={["Visado remoto", "Golden visa", "Certificado de residencia fiscal"]} from="#5eead4" to="#ffb547" />;
}

// ── 02 · Resultado ────────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const tiles = [
    { k: "Vía elegida", v: "Visado remoto", s: "Nota 3,95 · ajustada", at: 1200, tone: TEAL },
    { k: "Tasas GDRFA del año 1", v: `${aed(TOTAL_GDRFA)} AED`, s: "+ Emirates ID, prueba médica y seguro", at: 2600, tone: TEAL },
    { k: "Test de 90 días", v: DIAS.noventa, s: "Con permiso de residencia y Ejari", at: 5500, tone: GOLD },
    { k: "Test de 183 días", v: DIAS.cientoOchentaYTres, s: "Por si lo pide alguien", at: 7000, tone: GOLD },
    { k: "Días en España (2027)", v: String(DIAS.espana2027), s: "Menos de 183 · con TRC", at: 11000, tone: GREEN },
    { k: "Certificado fiscal", v: "Pedido", s: "Año natural 2027", at: 12500, tone: GREEN },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 90, top: 34, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker" style={{ color: TEAL }}>El resultado · panel de la hoja</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 32, letterSpacing: "-0.03em" }}>Carla Méndez · residencia en Dubái</h3>
      </div>
      {tiles.map((x, i) => (
        <div key={x.k} style={{ position: "absolute", left: 90 + (i % 3) * 375, top: 120 + Math.floor(i / 3) * 190, width: 350, height: 165, padding: "18px 22px", borderRadius: 20, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.14)", borderLeft: `8px solid ${x.tone}`, display: "grid", alignContent: "start", gap: 6, ...pop(inn(t, x.at, 500)) }}>
          <small style={{ color: MUTED, fontWeight: 700 }}>{x.k}</small>
          <b style={{ fontSize: 30, letterSpacing: "-0.03em", color: INK }}>{x.v}</b>
          <span style={{ color: "#45434f", fontSize: 14.5 }}>{x.s}</span>
        </div>
      ))}
      <div style={{ position: "absolute", left: 90, top: 520, width: 1100, display: "flex", gap: 14, alignItems: "center", padding: "14px 18px", borderRadius: 16, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.1)", ...rise(inn(t, 16500, 600)) }}>
        <span style={{ display: "grid", placeItems: "center", width: 44, height: 44, borderRadius: "50%", background: TEAL, color: "#fff", fontWeight: 800 }}>CM</span>
        <span style={{ display: "grid" }}>
          <b style={{ fontSize: 17 }}>Carla Méndez · diseñadora UX en Nordbeam B.V. (Ámsterdam)</b>
          <small style={{ color: MUTED, fontSize: 13.5 }}>Pasaporte español · 5.500 €/mes brutos · llega a Dubái el 01/02/2027 · persona y empresa inventadas</small>
        </span>
      </div>
      <Example y={640} />
    </div>
  );
}

// ── 03 · Lo que no hace un visado ─────────────────────────
function CuandoNo({ t }: SceneProps) {
  const items: CardItem[] = [
    { k: "Más de 183 días en España", v: "Eres residente fiscal en España, tengas el visado que tengas.", src: "Ley 35/2006 IRPF, art. 9.1.a", at: 4500, tone: RED },
    { k: "Tu centro de intereses aquí", v: "Negocio, inversiones o ingresos principales en España: residente.", src: "Ley 35/2006 IRPF, art. 9.1.b", at: 6500, tone: RED },
    { k: "Familia en España", v: "Cónyuge no separado e hijos menores aquí: se presume que resides aquí.", src: "Ley 35/2006 IRPF, art. 9.1", at: 8500, tone: "#c2410c" },
    { k: "El convenio no desempata", v: "Para los EAU, residente es quien vive allí y es nacional de los EAU.", src: "BOE-A-2007-1343, art. 4.1.b", at: 11000, tone: "#c2410c" },
    { k: "Irse de verdad", v: "Vivienda, días, cuentas y vida allí, con pruebas guardadas.", src: "Cumplir, no esconder", at: 18000, tone: TEAL },
    { k: "Asesor de los dos países", v: "Uno colegiado en España; en los EAU, la FTA y GDRFA o ICP.", src: "Antes de irte", at: 20000, tone: GREEN },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        Lo que un visado <em>no</em> hace
      </H>
      <Cards t={t} items={items} y={140} h={180} />
      <Example dark y={640} />
    </div>
  );
}

// ── 04 · Las cuatro vías ──────────────────────────────────
function Rutas({ t }: SceneProps) {
  const r = [
    { k: RUTAS[0], v: "Empleo o clientes fuera de los EAU · ≥ 3.500 USD/mes · seguro", d: "1 año, renovable", src: "gdrfad.gov.ae", at: 3000, icon: <IdGlyph size={36} color={TEAL} /> },
    { k: RUTAS[1], v: "Tu sociedad con cupo de visado · puedes facturar desde allí", d: "Según la free zone", src: "Challenge 63", at: 9000, icon: <TowerGlyph size={36} /> },
    { k: RUTAS[2], v: "Inmueble con valor de compra ≥ 2.000.000 AED", d: "10 años, renovable", src: "dubailand.gov.ae", at: 14000, icon: <BankGlyph size={36} color="#8a5300" /> },
    { k: RUTAS[3], v: "Talento o especialidad: cada categoría con sus requisitos", d: "Hasta 10 años", src: "u.ae", at: 19000, icon: <GovGlyph size={36} color="#5b4bf5" /> },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        Cuatro vías para <em>vivir allí</em>
      </H>
      {r.map((x, i) => (
        <div key={x.k} style={{ position: "absolute", left: 70 + (i % 2) * 580, top: 140 + Math.floor(i / 2) * 210, width: 560, height: 190, padding: "20px 22px", borderRadius: 20, background: "#fff", color: INK, display: "grid", gridTemplateColumns: "44px 1fr", gap: 14, alignContent: "start", ...pop(inn(t, x.at, 500)) }}>
          {x.icon}
          <span style={{ display: "grid", gap: 6 }}>
            <b style={{ fontSize: 21, letterSpacing: "-0.02em" }}>{x.k}</b>
            <span style={{ fontSize: 15, color: "#3c3a48", lineHeight: 1.4 }}>{x.v}</span>
            <span style={{ display: "flex", gap: 8 }}>
              <Chip tone={TEAL}>{x.d}</Chip>
              <Chip tone={MUTED}>Fuente: {x.src}</Chip>
            </span>
          </span>
        </div>
      ))}
      <Example dark y={640} />
    </div>
  );
}

// ── 05 · Herramientas ─────────────────────────────────────
function Herramientas({ t }: SceneProps) {
  const tools = [
    { k: "GDRFA Dubái", v: "Visado y permiso de trabajo virtual · UAE Pass o centro Amer · 48 h", icon: <IdGlyph size={40} color={GDRFA} />, at: 3000 },
    { k: "EmaraTax (FTA)", v: "Certificado de residencia fiscal de persona física", icon: <GovGlyph size={40} color={FTA} />, at: 9000 },
    { k: "Dubai Land Department", v: "Registro del alquiler en Ejari (web o app Dubai REST)", icon: <BankGlyph size={40} color={TEAL} />, at: 14000 },
    { k: "La hoja del challenge", v: "Vías, tasas, días y cronograma", icon: <SheetsGlyph size={40} />, at: 18000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 90, top: 40, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker" style={{ color: TEAL }}>Herramientas · todas oficiales</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 32, letterSpacing: "-0.03em" }}>Dónde se hace cada trámite</h3>
      </div>
      {tools.map((x, i) => (
        <div key={x.k} style={{ position: "absolute", left: 90, top: 140 + i * 112, width: 1100, display: "flex", alignItems: "center", gap: 18, padding: "18px 22px", borderRadius: 18, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.12)", ...rise(inn(t, x.at, 500), 16) }}>
          {x.icon}
          <span style={{ display: "grid", flex: 1 }}>
            <b style={{ fontSize: 20 }}>{x.k}</b>
            <span style={{ color: "#45434f", fontSize: 15 }}>{x.v}</span>
          </span>
          {i < 3 && <Chip tone={GREEN}>Oficial</Chip>}
        </div>
      ))}
    </div>
  );
}

// ── 06 · Cuentas ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { icon: <IdGlyph size={30} color={GDRFA} />, title: "GDRFA Dubái", url: "gdrfad.gov.ae → Visa Issuance (Virtual Work)", at: 3000 },
    { icon: <IdGlyph size={30} color="#5b4bf5" />, title: "ICP (otros emiratos)", url: "smartservices.icp.gov.ae", at: 4800 },
    { icon: <IdGlyph size={30} color={TEAL} />, title: "UAE Pass", url: "uaepass.ae", at: 8000 },
    { icon: <GovGlyph size={30} color={FTA} />, title: "EmaraTax", url: "eservices.tax.gov.ae", at: 9300 },
    { icon: <BankGlyph size={30} color={TEAL} />, title: "Dubai Land Department", url: "dubailand.gov.ae → Ejari", at: 10600 },
    { icon: <GovGlyph size={30} color={RED} />, title: "Agencia Tributaria", url: "sede.agenciatributaria.gob.es", at: 13000 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <OpenList t={t} title="Abre estas seis pestañas" items={items} />
      <Cursor
        t={t}
        path={[
          [1400, [900, 640]],
          [2800, [234, 170]],
          [4600, [700, 170]],
          [7800, [234, 245]],
          [9100, [700, 245]],
          [10400, [234, 322]],
          [12800, [700, 322]],
          [16000, [760, 560]],
        ]}
        clicks={[3000, 4800, 8000, 9300, 10600, 13000]}
      />
    </div>
  );
}

// ── 07 · Descargables ─────────────────────────────────────
function Descargables({ t }: SceneProps) {
  return (
    <Files
      t={t}
      title={
        <>
          6 archivos <em>de trabajo</em>
        </>
      }
      files={[
        { ext: "XLSX", color: "#1e7e45", name: "costes-plazos-residencia-eau.xlsx", use: "Vías, tasas, días", at: 3500 },
        { ext: "DOCX", color: "#2b579a", name: "guia-senior-residencia-eau.docx", use: "Guía senior con fuentes", at: 4500 },
        { ext: "ZIP", color: "#8a5300", name: "documentos-modelo-residencia-eau.zip", use: "8 modelos + checklists", at: 5500 },
        { ext: "ICS", color: "#0b7a6b", name: "calendario-residencia-eau.ics", use: "Tu año, con avisos", at: 9000 },
        { ext: "CSV", color: "#0b7a6b", name: "calendario-residencia-eau.csv", use: "Con fuente oficial", at: 9800 },
        { ext: "MD", color: "#4b4860", name: "prompts-residencia-eau.md", use: "Empleador, FTA, asesor", at: 10600 },
      ]}
    />
  );
}

// ── 08 · Perfil ───────────────────────────────────────────
const PERFIL_ROWS: [string, string][] = [
  ["Persona y pasaporte", "Carla Méndez (ficticia) · española"],
  ["Trabajo", "Empleada · diseñadora UX en Nordbeam B.V."],
  ["País de la empresa", "Países Bajos (fuera de los EAU)"],
  ["Ingresos brutos al mes", "5.500 € (más de 3.500 USD)"],
  ["Llegada", "01/02/2027 · Dubái"],
  ["Vivienda", "Alquiler de 12 meses con Ejari"],
  ["Familia", "Viene sola · nadie a su cargo en España"],
  ["Qué deja en España", "Una cuenta y un fondo · sin vivienda"],
  ["Facturar en los EAU", "No, por ahora"],
  ["Horizonte", "3 años"],
];

function Perfil({ t }: SceneProps) {
  const starts = [900, 4500, 6800, 8600, 10500, 12600, 14200, 15500, 18000, 19300];
  const cur = starts.findIndex((s, i) => t >= s && (i === starts.length - 1 || t < starts[i + 1]));
  const rows: SRow[] = PERFIL_ROWS.map(([q, a], i) => ({
    cells: [
      q,
      <span key="a">
        {typed(a, t, starts[i], 60)}
        {i === cur && !typingDone(a, t, starts[i], 60) && <Caret t={t} color="#1a73e8" />}
      </span>,
    ],
    hl: i === 7 && t > 15500,
  }));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={50} y={36} w={900} h={560} url="docs.google.com/spreadsheets · Supuestos" style={rise(inn(t, 0, 600), 30)}>
        <Sheet lead={1} file={FILE} tabs={TABS} tab="Supuestos" widths={[250, 540]} head={["Pregunta", "Tu respuesta"]} rows={rows} inputCols={[1]} rh={34} sel={cur >= 0 ? [cur + 1, 1] : undefined} fxRef={cur >= 0 ? `C${cur + 4}` : "C4"} fx={cur >= 0 ? PERFIL_ROWS[cur][1] : ""} />
      </AppWindow>
      <div className="axr-vs__rule" style={{ left: 975, top: 90, bottom: "auto", width: 270, ...pop(inn(t, 15800, 500)) }}>
        <b>La fila clave</b>
        Lo que dejas en España: vivienda, familia, negocio, inversiones. Es lo primero que mirará tu asesor.
      </div>
      <div style={{ position: "absolute", left: 975, top: 340, width: 270, padding: 16, borderRadius: 16, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.14)", fontSize: 14.5, lineHeight: 1.4, ...pop(inn(t, 9000, 500)) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>Supuestos!C16</small>
        <p style={{ margin: "6px 0 0" }}>Pon el cambio EUR → USD del día. La hoja comprueba si llegas a 3.500 USD al mes.</p>
      </div>
      {t > 20500 && <Turn t={t} at={20500} min={4} />}
      <Example y={640} />
    </div>
  );
}

// ── 09 · Requisitos ───────────────────────────────────────
function Requisitos({ t }: SceneProps) {
  const req = [
    { k: "Pasaporte con más de 6 meses de validez", d: "pasaporte-mendez.pdf", at: 4000 },
    { k: "Foto reciente en color, fondo blanco", d: "foto-mendez.jpg", at: 5000 },
    { k: "Seguro médico válido", d: "poliza-salud.pdf", at: 6200 },
    { k: "Prueba de trabajo remoto para una entidad de fuera de los EAU", d: "carta-empleador.pdf", at: 9500 },
    { k: "Ingreso mensual de al menos 3.500 USD", d: "nominas-3-meses.pdf", at: 14500 },
  ];
  const gauge = inn(t, 15000, 1500);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 70, top: 36, width: 680, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker" style={{ color: TEAL }}>GDRFA · Visa Issuance (Virtual Work)</span>
        <h3 style={{ margin: "6px 0 14px", fontSize: 30, letterSpacing: "-0.03em" }}>Requisitos publicados</h3>
        <div style={{ display: "grid", gap: 10 }}>
          {req.map((r) => {
            const done = t > r.at + 600;
            return (
              <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 12, background: "#fff", boxShadow: "0 10px 24px rgba(41,29,112,.1)", ...rise(inn(t, r.at, 400), 8) }}>
                <span className="axr-vs__check" style={done ? { background: GREEN, borderColor: GREEN } : undefined}>
                  {done ? "✓" : ""}
                </span>
                <span style={{ display: "grid", flex: 1 }}>
                  <b style={{ fontSize: 15.5 }}>{r.k}</b>
                  <small style={{ color: MUTED }}>{r.d}</small>
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 790, top: 90, width: 420, padding: "22px 24px", borderRadius: 20, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.14)", ...pop(inn(t, 14500, 500)) }}>
        <small style={{ color: MUTED, fontWeight: 700 }}>¿Llegas al umbral?</small>
        <div style={{ position: "relative", height: 26, marginTop: 14, borderRadius: 13, background: "#eceaf3", overflow: "hidden" }}>
          <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${78 * gauge}%`, background: `linear-gradient(90deg, ${TEAL}, ${GREEN})` }} />
          <i style={{ position: "absolute", left: "48%", top: 0, bottom: 0, width: 3, background: INK }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 13 }}>
          <span>Umbral: 3.500 USD/mes</span>
          <b style={{ color: GREEN }}>Carla: 5.500 €/mes ✓</b>
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>Supuestos!C17 compara con el cambio del día que pongas en C16.</small>
      </div>
      <div className="axr-vs__rule" style={{ left: 790, top: 300, bottom: "auto", maxWidth: 420, ...pop(inn(t, 19500, 500)) }}>
        <b>Truco · la carta del empleador</b>
        Salario mensual y moneda, trabajo en remoto para una entidad de fuera, duración del contrato y «no presta servicios a empresas de los EAU». En inglés, firmada y sellada.
      </div>
      <Example y={640} />
    </div>
  );
}

// ── 10 · Solicitud en GDRFA ───────────────────────────────
function Solicitud({ t }: SceneProps) {
  const step = t < 4500 ? 0 : t < 10000 ? 1 : t < 15500 ? 2 : 3;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={900} h={570} url="portal de residencia de Dubái (recreación)" style={rise(inn(t, 0, 600), 30)}>
        <Portal brand="Servicios de residencia · Dubái" sub="Recreación genérica · no es la web oficial" color={GDRFA} steps={["Acceso", "Formulario", "Documentos", "Pago"]} active={step} user="Carla M.">
          {step === 0 && (
            <div style={{ display: "grid", gap: 14, maxWidth: 420 }}>
              <b style={{ fontSize: 20 }}>Inicia sesión</b>
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "12px", borderRadius: 10, background: INK, color: "#fff", fontWeight: 800, transform: `scale(${t > 2500 && t < 2800 ? 0.95 : 1})` }}>
                <IdGlyph size={22} color="#fff" /> Entrar con UAE Pass
              </span>
              <span style={{ textAlign: "center", color: MUTED, fontSize: 13 }}>o con usuario y contraseña</span>
            </div>
          )}
          {step === 1 && (
            <div style={{ display: "grid", gap: 12 }}>
              <Field label="Buscar servicio" value="Virtual Work" t={t} at={4800} />
              <div style={{ padding: "10px 12px", borderRadius: 10, background: `${GDRFA}14`, border: `1px solid ${GDRFA}55`, fontSize: 14, fontWeight: 700, ...rise(inn(t, 6000, 400), 6) }}>Visa Issuance (Virtual Work) · plazo previsto 48 h</div>
              <div style={{ display: "flex", gap: 12 }}>
                <Field label="Nombre (como en el pasaporte)" value="CARLA MENDEZ" t={t} at={6800} w={300} />
                <Field label="Nacionalidad" value="Spain" t={t} at={7600} w={180} />
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <Field label="Empleador (fuera de los EAU)" value="Nordbeam B.V. · Netherlands" t={t} at={8200} w={300} />
                <Field label="Ingreso mensual" value="5,500 EUR" t={t} at={9000} w={180} />
              </div>
            </div>
          )}
          {step === 2 && (
            <div style={{ display: "grid", gap: 10 }}>
              <b style={{ fontSize: 20 }}>Documentos</b>
              <Upload name="Foto en color, fondo blanco" file="foto-mendez.jpg" t={t} at={10200} />
              <Upload name="Pasaporte (≥ 6 meses)" file="pasaporte-mendez.pdf" t={t} at={11000} />
              <Upload name="Prueba de trabajo remoto" file="carta-empleador.pdf" t={t} at={11800} />
              <Upload name="Prueba de ingresos" file="nominas-3-meses.pdf" t={t} at={12600} />
              <Upload name="Seguro médico" file="poliza-salud.pdf" t={t} at={13400} />
            </div>
          )}
          {step === 3 && (
            <div style={{ display: "grid", gap: 10, maxWidth: 460 }}>
              <b style={{ fontSize: 20 }}>Tasas</b>
              {[
                ["Visado de trabajo virtual", `${TASAS.visado}`],
                ["IVA 5 %", `${TASAS.ivaVisado}`],
                ["Si estás dentro del país: +10 +10 +500", "no aplica"],
              ].map(([a, b], i) => (
                <div key={a} style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", borderRadius: 10, background: "#fff", border: "1px solid #e3e2ec", fontSize: 14, ...rise(inn(t, 15800 + i * 400, 400), 6) }}>
                  <span>{a}</span>
                  <b>{b}{i < 2 ? " AED" : ""}</b>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", fontSize: 16, fontWeight: 800 }}>
                <span>Total desde fuera</span>
                <span>{TASAS.visado + TASAS.ivaVisado} AED</span>
              </div>
              <div>
                <Btn color={GDRFA} press={t > 18500 && t < 18800}>
                  Pagar y enviar
                </Btn>
              </div>
            </div>
          )}
        </Portal>
      </AppWindow>
      <div style={{ position: "absolute", left: 965, top: 110, width: 280, display: "grid", gap: 14 }}>
        <div style={{ padding: 16, borderRadius: 16, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.14)", fontSize: 14, lineHeight: 1.4, ...pop(inn(t, 4000, 500)) }}>
          <small style={{ color: MUTED, fontWeight: 700 }}>Canales oficiales</small>
          <p style={{ margin: "6px 0 0" }}>Web o app 24/7 con UAE Pass o usuario; o un centro Amer en horario de atención.</p>
        </div>
        <div className="axr-vs__rule" style={{ position: "relative", left: 0, bottom: "auto", ...pop(inn(t, 15800, 500)) }}>
          <b>Fuente</b>
          gdrfad.gov.ae · Visa Issuance (Virtual Work), consultada el 04/12/2026. Comprueba las tasas del día antes de pagar.
        </div>
      </div>
      <Toast t={t} at={19000} until={25800} x={300} y={620} tone="ok">
        ✓ Solicitud enviada · plazo previsto 48 horas
      </Toast>
      <Cursor t={t} path={[[1200, [700, 640]], [2400, [500, 250]], [17500, [500, 250]], [18300, [330, 470]], [22000, [700, 600]]]} clicks={[2600, 18500]} />
      {t > 21000 && <Turn t={t} at={21000} min={5} />}
    </div>
  );
}

// ── 11 · Permiso de residencia ────────────────────────────
function Residencia({ t }: SceneProps) {
  const steps = [
    { k: "Entrada con el visado", d: "Día 0", at: 500, who: "Aeropuerto" },
    { k: "Seguro médico en vigor", d: "Antes de la prueba", at: 4000, who: "Aseguradora" },
    { k: "Prueba médica", d: "Centro autorizado", at: 5500, who: "Autoridad sanitaria" },
    { k: "Biometría", d: "Emirates ID", at: 7500, who: "ICP" },
    { k: "Permiso de residencia", d: "48 h previstas", at: 9500, who: "GDRFA" },
  ];
  const fees = [
    ["Permiso de residencia", TASAS.permiso],
    ["Tasa de conocimiento", TASAS.conocimiento],
    ["Tasa de innovación", TASAS.innovacion],
    ["Emisión dentro del país", TASAS.dentro],
    ["Envío", TASAS.envio],
  ] as const;
  const sum = TASAS.permiso + TASAS.conocimiento + TASAS.innovacion + TASAS.dentro + TASAS.envio;
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t} top={30}>
        Permiso de residencia y <em>Emirates ID</em>
      </H>
      <Steps t={t} steps={steps} y={120} color={TEAL} />
      <div style={{ position: "absolute", left: 90, top: 380, width: 520, padding: "16px 20px", borderRadius: 18, background: "#fff", color: INK, ...rise(inn(t, 10000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Tasas publicadas por GDRFA (AED)</b>
        <div style={{ display: "grid", gap: 4, marginTop: 8 }}>
          {fees.map(([k, v], i) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, ...rise(inn(t, 10400 + i * 500, 400), 6) }}>
              <span>{k}</span>
              <b>{v}</b>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 800, borderTop: "1px solid #e6e6ec", paddingTop: 6, opacity: inn(t, 13500, 400) }}>
            <span>Total</span>
            <span>{sum}</span>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 650, top: 380, width: 540, display: "grid", gap: 12 }}>
        <div style={{ padding: "16px 18px", borderRadius: 16, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.18)", color: "#fff", fontSize: 15, lineHeight: 1.4, ...pop(inn(t, 17500, 500)) }}>
          <b style={{ color: "#99f6e4" }}>Un año, renovable.</b> Puedes patrocinar a tu familia por el mismo periodo.
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: "#fff", color: INK, fontSize: 14, lineHeight: 1.4, ...pop(inn(t, 19000, 500)) }}>
          Emirates ID, prueba médica y seguro: tarifas según centro y póliza. Apúntalas en la pestaña Costes cuando las tengas.
        </div>
      </div>
      <Example dark y={640} text="Tasas de gdrfad.gov.ae consultadas el 04/12/2026 · pueden cambiar" />
    </div>
  );
}

// ── 12 · Golden visa ──────────────────────────────────────
function Golden({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        La <em>golden visa</em>, para comparar
      </H>
      <div style={{ position: "absolute", left: 90, top: 140, width: 520, padding: "22px 24px", borderRadius: 20, background: "#fff", color: INK, ...pop(inn(t, 3500, 500)) }}>
        <Chip tone="#8a5300">Inmueble · dubailand.gov.ae</Chip>
        <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: "-0.04em", margin: "10px 0 4px" }}>2.000.000 AED</div>
        <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.4 }}>Valor de compra del inmueble igual o superior, en el momento de la compra. Residencia de <b>10 años, renovable</b>.</p>
      </div>
      <div style={{ position: "absolute", left: 660, top: 140, width: 530, padding: "22px 24px", borderRadius: 20, background: "#fff", color: INK, ...pop(inn(t, 9000, 500)) }}>
        <Chip tone="#5b4bf5">Talento · u.ae</Chip>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "14px 0" }}>
          {["Médicos", "Científicos", "Creativos", "Ejecutivos", "Doctorados", "Especialistas"].map((x, i) => (
            <span key={x} style={{ padding: "6px 12px", borderRadius: 999, background: "#f1effc", fontWeight: 700, fontSize: 14, ...pop(inn(t, 9500 + i * 250, 400)) }}>
              {x}
            </span>
          ))}
        </div>
        <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.4 }}>Cada categoría tiene sus requisitos y, a veces, una nominación. Compruébalo con la herramienta de elegibilidad de ICP.</p>
      </div>
      <div style={{ position: "absolute", left: 90, top: 440, width: 1100, padding: "18px 22px", borderRadius: 18, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.18)", color: "#fff", fontSize: 17, ...rise(inn(t, 15500, 500)) }}>
        Más estable, pero otro presupuesto u otro perfil. <b style={{ color: "#ffe3a3" }}>Para Carla, hoy no</b>: se queda en la matriz para el año 3.
      </div>
      <Example dark y={640} />
    </div>
  );
}

// ── 13 · Visado de inversor ───────────────────────────────
function Inversor({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 90, top: 40, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker" style={{ color: GOLD }}>Visado de inversor · tu propia free zone</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 32, letterSpacing: "-0.03em" }}>La vía para facturar desde los Emiratos</h3>
      </div>
      <div style={{ position: "absolute", left: 90, top: 150, width: 520, display: "grid", gap: 12 }}>
        {[
          { k: "Visado de trabajo remoto", v: "Para empleo o clientes de fuera. No permite trabajar para empresas de los EAU.", tone: TEAL, at: 1500 },
          { k: "Visado de inversor", v: "Tu sociedad de free zone te patrocina: puedes facturar desde allí, dentro de tus actividades.", tone: GOLD, at: 4000 },
        ].map((x) => (
          <div key={x.k} style={{ padding: "18px 20px", borderRadius: 16, background: "#fff", borderLeft: `8px solid ${x.tone}`, boxShadow: "0 16px 40px rgba(41,29,112,.12)", ...pop(inn(t, x.at, 500)) }}>
            <b style={{ fontSize: 18 }}>{x.k}</b>
            <p style={{ margin: "6px 0 0", fontSize: 15, color: "#3c3a48", lineHeight: 1.4 }}>{x.v}</p>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 660, top: 150, width: 530, padding: "22px 24px", borderRadius: 20, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.14)", ...pop(inn(t, 9500, 500)) }}>
        <TowerGlyph size={40} />
        <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.04em", margin: "10px 0 4px", color: INK }}>14.000 AED/año</div>
        <p style={{ margin: 0, fontSize: 15, color: "#3c3a48", lineHeight: 1.4 }}>Ejemplo publicado: paquete RAKEZ con licencia y un visado de residencia (rakez.com, 04/12/2026). Todo el detalle, en el challenge 63.</p>
      </div>
      <div className="axr-vs__rule" style={{ left: 90, top: 470, bottom: "auto", maxWidth: 1100, ...pop(inn(t, 14500, 500)) }}>
        <b>Regla del caso</b>
        Empleada hoy: visado remoto. Si pasa a freelance con clientes: sociedad y visado de inversor.
      </div>
    </div>
  );
}

// ── 14 · Matriz de vías ───────────────────────────────────
function Matriz({ t }: SceneProps) {
  const HEAT = ["", "#f8d7d3", "#fbe5cf", "#fdf3c4", "#dcefd9", "#bfe5c6"];
  const rk = rank(W_BASE);
  const showAt = 5500;
  const rows: SRow[] = CRITERIA.map((c, ci) => ({
    cells: [c.k, String(W_BASE[ci]), ...RUTAS.map((_, ri) => (t > showAt + (ci * 4 + ri) * 50 ? String(SCORES[ci][ri]) : ""))],
    bg: [undefined, undefined, ...RUTAS.map((_, ri) => (t > showAt + (ci * 4 + ri) * 50 ? HEAT[SCORES[ci][ri]] : undefined))],
    hl: (ci === 1 || ci === 0) && t > 4500 && t < 9500,
  }));
  rows.push({ cells: ["Suma de pesos", "100"], bold: true, bg: [undefined, "#dcefd9"] });
  rows.push({ cells: ["Nota ponderada (sobre 5)", "", ...RUTAS.map((_, ri) => (t > 10000 + ri * 400 ? dec(nota(ri)) : ""))], bold: true, bg: [undefined, undefined, ...RUTAS.map((_, ri) => (t > 10000 + ri * 400 ? "#eef0ff" : undefined))] });
  rows.push({ cells: ["Puesto", "", ...RUTAS.map((_, ri) => (t > 12000 ? `${rk[ri]}.º` : ""))], bold: true, bg: [undefined, undefined, ...RUTAS.map((_, ri) => (t > 12000 && rk[ri] === 1 ? "#bfe5c6" : undefined))] });
  const sc = [
    { k: "Base", w: SCENARIOS.base },
    { k: "Paso a freelance", w: SCENARIOS.freelance },
    { k: "Estabilidad", w: SCENARIOS.estabilidad },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={880} h={560} url="docs.google.com/spreadsheets · Rutas" style={rise(inn(t, 0, 600), 30)}>
        <Sheet lead={1} file={FILE} tabs={TABS} tab="Rutas" widths={[250, 56, 106, 106, 126, 120]} head={["Criterio", "Peso", ...RUTAS_CORTO]} rows={rows} num={[1, 2, 3, 4, 5]} inputCols={[1]} inputRows={[1, 2, 3, 4, 5, 6]} rh={34} sel={t > 10000 ? [8, 2] : t > 4500 ? [2, 1] : undefined} fxRef={t > 10000 ? "D12" : "C5"} fx={t > 10000 ? "=SUMPRODUCT($C$4:$C$9,D4:D9)/100" : "25"} />
      </AppWindow>
      <div style={{ position: "absolute", left: 945, top: 100, width: 300, display: "grid", gap: 12 }}>
        {sc.map((s, i) => {
          const tot = RUTAS.map((_, ri) => nota(ri, s.w));
          const best = tot.indexOf(Math.max(...tot));
          return (
            <div key={s.k} style={{ padding: "14px 16px", borderRadius: 14, background: "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...pop(inn(t, 15500 + i * 600, 450)) }}>
              <small style={{ color: MUTED, fontWeight: 800 }}>{s.k}</small>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                <b style={{ fontSize: 16 }}>{RUTAS_CORTO[best]}</b>
                <Chip tone={best === 0 ? TEAL : GOLD}>{dec(tot[best])}</Chip>
              </div>
            </div>
          );
        })}
        <div style={{ padding: 14, borderRadius: 14, background: SAND, fontSize: 14, fontWeight: 600, ...pop(inn(t, 17500, 500)) }}>Ventaja de 0,10: ajustada. Decide por el año 1 y revisa cada año.</div>
      </div>
      <Example y={640} />
      {t > 19000 && <Turn t={t} at={19000} min={4} />}
    </div>
  );
}

// ── 15 · Ejari ────────────────────────────────────────────
function Ejari({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        La joya: <em>Ejari</em> y el test de 90 días
      </H>
      <Phone x={90} y={110} style={{ height: 520, ...rise(inn(t, 500, 600), 30) }}>
        <div style={{ padding: "24px 18px", display: "grid", gap: 12 }}>
          <small style={{ color: MUTED, fontWeight: 700 }}>Registro de alquiler · recreación</small>
          <b style={{ fontSize: 19 }}>Contrato registrado</b>
          {[
            ["Inquilina", "Carla Méndez"],
            ["Duración", "12 meses"],
            ["Inicio", "03/02/2027"],
            ["Uso", "Residencial"],
          ].map(([a, b], i) => (
            <div key={a} style={{ display: "flex", justifyContent: "space-between", padding: "9px 10px", borderRadius: 10, background: "#f6f5fb", fontSize: 13.5, ...rise(inn(t, 1500 + i * 400, 400), 6) }}>
              <span>{a}</span>
              <b>{b}</b>
            </div>
          ))}
          <span style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px", borderRadius: 12, background: "#e7f6f3", color: "#0b7a6b", fontWeight: 800, ...pop(inn(t, 15500, 500)) }}>
            <FileGlyph ext="PDF" color="#c0392b" size={18} /> Certificado Ejari.pdf
          </span>
        </div>
      </Phone>
      <div style={{ position: "absolute", left: 450, top: 130, width: 760, display: "grid", gap: 14 }}>
        <div style={{ padding: "18px 22px", borderRadius: 18, background: SAND, color: INK, ...pop(inn(t, 4500, 500)) }}>
          <small style={{ fontWeight: 800, color: "#8a5300", letterSpacing: "0.06em", textTransform: "uppercase" }}>Ministerial Decision 27/2023</small>
          <p style={{ margin: "6px 0 0", fontSize: 17, lineHeight: 1.4, fontWeight: 600 }}>Prueba de vivienda permanente: escritura de propiedad o contrato de alquiler registrado (Ejari) u otro contrato de larga duración.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {[
            { k: "Sin vivienda permanente", v: "183 días en 12 meses", tone: MUTED, at: 9500 },
            { k: "Permiso de residencia + Ejari", v: "90 días en 12 meses", tone: GREEN, at: 10500 },
          ].map((x) => (
            <div key={x.k} style={{ padding: "18px 20px", borderRadius: 16, background: "#fff", color: INK, borderTop: `6px solid ${x.tone}`, ...pop(inn(t, x.at, 500)) }}>
              <small style={{ color: MUTED, fontWeight: 700 }}>{x.k}</small>
              <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: x.tone === GREEN ? GREEN : INK }}>{x.v}</div>
            </div>
          ))}
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 14, background: "rgba(255,255,255,.08)", color: "#fff", fontSize: 14.5, ...rise(inn(t, 15500, 500)) }}>
          Cabinet Decision 85/2022: 90 días con permiso de residencia válido y vivienda permanente o empleo en los EAU. Confírmalo con la FTA.
        </div>
      </div>
      <Example dark y={640} />
    </div>
  );
}

// ── 16 · Días ─────────────────────────────────────────────
const STAYS: [string, string, string, number, number | null][] = [
  ["España", "01/01/2027", "31/01/2027", 31, null],
  ["EAU", "01/02/2027", "09/04/2027", 68, 68],
  ["España", "10/04/2027", "24/04/2027", 15, null],
  ["EAU", "25/04/2027", "31/07/2027", 98, 166],
  ["España", "01/08/2027", "21/08/2027", 21, null],
  ["EAU", "22/08/2027", "09/10/2027", 49, 215],
  ["Portugal", "10/10/2027", "13/10/2027", 4, null],
  ["EAU", "14/10/2027", "19/12/2027", 67, 282],
  ["España", "20/12/2027", "31/12/2027", 12, null],
];

function Dias({ t }: SceneProps) {
  const rows: SRow[] = STAYS.map(([p, a, b, d, acc], i) => {
    const on = t > 4500 + i * 600;
    return {
      cells: on ? [p, a, b, String(d), "", acc === null ? "" : String(acc)] : [],
      bg: [p === "EAU" ? "#e7f6f3" : p === "España" ? "#fdecea" : undefined],
      hl: (i === 3 && t > 11000 && t < 17000) || (i === 5 && t > 13000 && t < 17000),
    };
  });
  const eau = t > 17000 ? DIAS.eau2027 : 0;
  const es = t > 17000 ? DIAS.espana2027 : 0;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={820} h={520} url="docs.google.com/spreadsheets · Días" style={rise(inn(t, 0, 600), 30)}>
        <Sheet lead={2} file={FILE} tabs={TABS} tab="Días" widths={[100, 116, 116, 110, 60, 140]} head={["País", "Entrada", "Salida", "Días en el año", "Nota", "Acumulado EAU"]} rows={rows} num={[3, 5]} inputCols={[0, 1, 2]} rh={36} firstRow={5} sel={t > 11000 ? [4, 5] : undefined} fxRef={t > 11000 ? "H9" : "F6"} fx={t > 11000 ? '=SUMIFS($F$6:F9,$C$6:C9,"EAU")' : "=MAX(0,MIN(E6,$F$2)-MAX(D6,$E$2)+1)"} />
      </AppWindow>
      <div style={{ position: "absolute", left: 885, top: 100, width: 360, display: "grid", gap: 12 }}>
        {[
          { k: "Llega a 90 días en los EAU", v: DIAS.noventa, s: "Dentro de la estancia de abril a julio", at: 11000, tone: GREEN },
          { k: "Llega a 183 días en los EAU", v: DIAS.cientoOchentaYTres, s: "Tras volver de España en agosto", at: 13000, tone: TEAL },
        ].map((x) => (
          <div key={x.k} style={{ padding: "14px 16px", borderRadius: 14, background: "#fff", borderLeft: `6px solid ${x.tone}`, boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...pop(inn(t, x.at, 450)) }}>
            <small style={{ color: MUTED, fontWeight: 700 }}>{x.k}</small>
            <b style={{ display: "block", fontSize: 24 }}>{x.v}</b>
            <small style={{ color: MUTED }}>{x.s}</small>
          </div>
        ))}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, ...pop(inn(t, 17000, 500)) }}>
          <div style={{ padding: "14px", borderRadius: 14, background: "#e7f6f3" }}>
            <small style={{ fontWeight: 700 }}>EAU 2027</small>
            <b style={{ display: "block", fontSize: 30 }}>{Math.round(track(t, [[17000, 0], [18500, eau]]))}</b>
          </div>
          <div style={{ padding: "14px", borderRadius: 14, background: "#fdecea" }}>
            <small style={{ fontWeight: 700 }}>España 2027</small>
            <b style={{ display: "block", fontSize: 30 }}>{Math.round(track(t, [[17000, 0], [18500, es]]))}</b>
          </div>
        </div>
        <small style={{ color: MUTED, fontSize: 12.5, opacity: inn(t, 18000, 400) }}>Cuenta cualquier parte de un día (Ministerial Decision 27/2023): en los días de viaje, apunta los dos países y pregunta a tu asesor cómo los computa España.</small>
      </div>
      <Example y={640} />
      {t > 21500 && <Turn t={t} at={21500} min={4} />}
    </div>
  );
}

// ── 17 · Certificado de residencia fiscal ─────────────────
function Trc({ t }: SceneProps) {
  const docs = [
    ["Pasaporte", "pasaporte-mendez.pdf"],
    ["Emirates ID", "emirates-id.pdf"],
    ["Permiso de residencia", "permiso-residencia.pdf"],
    ["Ejari (12 meses)", "ejari.pdf"],
    ["Informe de entradas y salidas (ICP)", "entradas-salidas.pdf"],
    ["Certificado de salario y extractos de 6 meses", "salario-extractos.pdf"],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={36} w={880} h={580} url="portal fiscal de los EAU (recreación)" style={rise(inn(t, 0, 600), 30)}>
        <Portal brand="Portal fiscal · certificados" sub="Recreación genérica · no es la web oficial" color={FTA} steps={["Solicitante", "Periodo", "Documentos", "Pago"]} active={t < 4500 ? 0 : t < 11500 ? 2 : t < 17000 ? 3 : 1} user="Carla M.">
          {t < 4500 && (
            <div style={{ display: "grid", gap: 12, maxWidth: 460 }}>
              <b style={{ fontSize: 20 }}>Tax Residency Certificate · persona física</b>
              <Field label="Acceso" value="UAE Pass ✓" t={t} at={1200} />
              <Field label="Uso del certificado" value="Spain · Agencia Tributaria" t={t} at={2200} />
            </div>
          )}
          {t >= 4500 && t < 11500 && (
            <div style={{ display: "grid", gap: 8 }}>
              <b style={{ fontSize: 20 }}>Documentos</b>
              {docs.map(([k, f], i) => (
                <Upload key={k} name={k} file={f} t={t} at={4800 + i * 900} />
              ))}
            </div>
          )}
          {t >= 11500 && t < 17000 && (
            <div style={{ display: "grid", gap: 10, maxWidth: 460 }}>
              <b style={{ fontSize: 20 }}>Tasas (tabla de la FTA)</b>
              {[
                ["Solicitud", TASAS.trcSolicitud],
                ["Certificado · persona física sin TRN", TASAS.trcCertificado],
              ].map(([a, b], i) => (
                <div key={a} style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", borderRadius: 10, background: "#fff", border: "1px solid #e3e2ec", fontSize: 14, ...rise(inn(t, 11800 + i * 500, 400), 6) }}>
                  <span>{a}</span>
                  <b>{aed(Number(b))} AED</b>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", fontSize: 16, fontWeight: 800 }}>
                <span>Total</span>
                <span>{aed(TASAS.trcSolicitud + TASAS.trcCertificado)} AED</span>
              </div>
            </div>
          )}
          {t >= 17000 && (
            <div style={{ display: "grid", gap: 12, maxWidth: 460 }}>
              <b style={{ fontSize: 20 }}>Periodo del certificado</b>
              <div style={{ display: "flex", gap: 12 }}>
                <Field label="Desde" value="01/01/2027" t={t} at={17300} w={200} />
                <Field label="Hasta" value="31/12/2027" t={t} at={18000} w={200} />
              </div>
              <span style={{ padding: "10px 12px", borderRadius: 10, background: "#e7f6f3", color: "#0b7a6b", fontWeight: 700, fontSize: 14, ...rise(inn(t, 19000, 400), 6) }}>Año natural: el que mide la Agencia Tributaria</span>
              <div>
                <Btn color={FTA} press={t > 20500 && t < 20800}>
                  Enviar solicitud
                </Btn>
              </div>
            </div>
          )}
        </Portal>
      </AppWindow>
      <div style={{ position: "absolute", left: 945, top: 110, width: 300, display: "grid", gap: 14 }}>
        <div className="axr-vs__rule" style={{ position: "relative", left: 0, bottom: "auto", ...pop(inn(t, 17000, 500)) }}>
          <b>Joya</b>
          Pide el del 1 de enero al 31 de diciembre en cuanto cierre el año. Si lo necesitas antes, pide uno de los 12 meses que ya cumplas.
        </div>
        <div style={{ padding: 16, borderRadius: 16, background: "#fff", boxShadow: "0 16px 40px rgba(41,29,112,.14)", fontSize: 13.5, lineHeight: 1.4, ...pop(inn(t, 12000, 500)) }}>
          <small style={{ color: MUTED, fontWeight: 700 }}>Fuente de las tasas</small>
          <p style={{ margin: "6px 0 0" }}>Tabla de tasas de la FTA (uaelegislation.gov.ae). Confírmalas en EmaraTax antes de pagar.</p>
        </div>
      </div>
      <Cursor t={t} path={[[19500, [700, 640]], [20300, [330 + 40, 36 + 40 + 50 + 20 + 160]], [24000, [700, 600]]]} clicks={[20500]} />
      {t > 21500 && <Turn t={t} at={21500} min={5} />}
    </div>
  );
}

// ── 18 · El certificado en España ─────────────────────────
function EspanaCdi({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        Para qué te sirve el certificado <em>en España</em>
      </H>
      <div style={{ position: "absolute", left: 70, top: 130, width: 580, padding: "22px", borderRadius: 20, background: SAND, color: INK, ...pop(inn(t, 4000, 600)) }}>
        <small style={{ fontWeight: 800, color: "#8a5300", letterSpacing: "0.08em", textTransform: "uppercase" }}>Ley 35/2006 IRPF · art. 9.1.a</small>
        <p style={{ margin: "10px 0", fontSize: 18, lineHeight: 1.4, fontWeight: 600 }}>Para los 183 días se computan las ausencias esporádicas, <b>salvo que el contribuyente acredite su residencia fiscal en otro país</b>.</p>
        <small style={{ color: "#6a5f2e" }}>boe.es · BOE-A-2006-20764</small>
      </div>
      <div style={{ position: "absolute", left: 690, top: 130, width: 520, display: "grid", gap: 12 }}>
        <div style={{ padding: "16px 18px", borderRadius: 16, background: "#fff", color: INK, ...pop(inn(t, 11500, 500)) }}>
          <b>Con certificado</b>
          <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.4 }}>Tus 282 días en los EAU cuentan como días fuera. En España, 79.</p>
        </div>
        <div style={{ padding: "16px 18px", borderRadius: 16, background: "#fdecea", color: INK, ...pop(inn(t, 13000, 500)) }}>
          <b style={{ color: RED }}>Sin certificado</b>
          <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.4 }}>Esos meses pueden tratarse como ausencias esporádicas y sumar como días en España.</p>
        </div>
        <div style={{ padding: "16px 18px", borderRadius: 16, background: "#fff", color: INK, ...pop(inn(t, 18000, 500)) }}>
          <b>Presunción por familia</b>
          <p style={{ margin: "6px 0 0", fontSize: 14.5, lineHeight: 1.4 }}>Si tu cónyuge no separado y tus hijos menores que dependen de ti viven en España, se presume que resides aquí, salvo prueba en contrario.</p>
        </div>
      </div>
      <div style={{ position: "absolute", left: 70, top: 420, width: 580, padding: "16px 18px", borderRadius: 16, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.18)", color: "#fff", fontSize: 14.5, lineHeight: 1.45, ...rise(inn(t, 8000, 500)) }}>
        Y recuerda el convenio (art. 4.1.b): con pasaporte español no hay desempate. El certificado prueba tu residencia en los EAU; la decisión sobre España la toma España.
      </div>
      <Example dark y={640} />
    </div>
  );
}

// ── 19 · La lista española ────────────────────────────────
function Lista({ t }: SceneProps) {
  const hitos = [
    { y: "1991", k: "RD 1080/1991: los EAU, en la lista de paraísos fiscales", at: 3500, tone: RED },
    { y: "2007", k: "Convenio España–EAU en vigor (02/04/2007): salen de la lista", at: 6500, tone: GREEN },
    { y: "2023", k: "Orden HFP/115/2023: nueva lista de jurisdicciones no cooperativas, sin los EAU", at: 9500, tone: GREEN },
    { y: "2026", k: "Orden HAC/649/2026 (en vigor el 28/06/2026): quita jurisdicciones; los EAU siguen fuera", at: 11500, tone: GREEN },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        ¿Están los Emiratos en la <em>lista española</em>?
      </H>
      <div style={{ position: "absolute", left: 120, top: 150, width: 1040 }}>
        <div style={{ position: "absolute", left: 60, top: 0, bottom: 0, width: 3, background: "rgba(255,255,255,.2)", height: 380 }} />
        {hitos.map((h, i) => (
          <div key={h.y} style={{ position: "relative", display: "flex", alignItems: "center", gap: 20, marginBottom: 22, ...rise(inn(t, h.at, 500), 14) }}>
            <span style={{ display: "grid", placeItems: "center", width: 120, height: 56, borderRadius: 14, background: h.tone, color: "#fff", fontWeight: 800, fontSize: 22 }}>{h.y}</span>
            <span style={{ flex: 1, padding: "14px 18px", borderRadius: 14, background: "#fff", color: INK, fontSize: 16, fontWeight: 600 }}>{h.k}</span>
            {i === 3 && <Chip tone={GREEN} style={{ position: "absolute", right: -10, top: -12, background: "#e7f6f3" }}>Hoy</Chip>}
          </div>
        ))}
      </div>
      <div className="axr-vs__rule" style={{ left: 120, top: 500, bottom: "auto", maxWidth: 1040, ...pop(inn(t, 15000, 500)) }}>
        <b>Por qué importa</b>
        Si un país entra en la lista, quien se traslada allí con nacionalidad española sigue siendo contribuyente en España ese año y los 4 siguientes (art. 8.2 LIRPF). Revísala cada junio.
      </div>
      <Example dark y={640} text="Fuente: sede.agenciatributaria.gob.es (manual de no residentes, actualizado el 13/11/2026) · BOE" />
    </div>
  );
}

// ── 20 · Salida de España ─────────────────────────────────
function Salida({ t }: SceneProps) {
  const items = [
    { k: "Modelo 030: domicilio en el extranjero", s: "Sede de la Agencia Tributaria", at: 3000 },
    { k: "Baja en el padrón", s: "Al inscribirte en el consulado", at: 4800 },
    { k: "Registro de matrícula consular", s: "Oficina consular de España en los EAU", at: 8000 },
    { k: "Aviso a tu empresa", s: "Nómina, retenciones y su asesoría (modelo 07)", at: 10000 },
    { k: "Aviso a tus bancos españoles", s: "Cambio de residencia fiscal: CRS", at: 13500 },
    { k: "Pruebas guardadas", s: "Ejari, Emirates ID, días, TRC, billetes", at: 15500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 90, top: 36, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker" style={{ color: TEAL }}>Salida de España · en orden</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 32, letterSpacing: "-0.03em" }}>Lo que haces antes y justo después de irte</h3>
      </div>
      {items.map((x, i) => {
        const done = t > x.at + 700;
        return (
          <div key={x.k} className={done ? "is-done" : undefined} style={{ position: "absolute", left: 90 + (i % 2) * 560, top: 140 + Math.floor(i / 2) * 120, width: 540, display: "flex", alignItems: "center", gap: 14, padding: "18px 20px", borderRadius: 16, background: done ? "#f1fbf8" : "#fff", boxShadow: "0 12px 30px rgba(41,29,112,.1)", ...rise(inn(t, x.at, 450), 12) }}>
            <span className="axr-vs__check" style={done ? { background: GREEN, borderColor: GREEN } : undefined}>
              {done ? "✓" : ""}
            </span>
            <span style={{ display: "grid" }}>
              <b style={{ fontSize: 17 }}>{x.k}</b>
              <small style={{ color: MUTED, fontSize: 14 }}>{x.s}</small>
            </span>
          </div>
        );
      })}
      <Spot t={t} at={13500} until={17000} x={90} y={380} w={540} h={74} />
      {t > 19000 && <Turn t={t} at={19000} min={5} />}
      <Example y={640} />
    </div>
  );
}

// ── 21 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  const items: CardItem[] = [
    { k: "Creer que el visado basta", v: "España mira días, centro de intereses y familia. Arreglo: irte de verdad y guardar pruebas.", at: 3000, tone: RED },
    { k: "Certificado sin Ejari", v: "Arreglo: alquiler de 12 meses registrado desde el primer mes.", at: 8000, tone: RED },
    { k: "Escapadas sin apuntar", v: "Arreglo: una fila por estancia; compara con el informe de ICP.", at: 12500, tone: RED },
    { k: "Periodo equivocado", v: "Arreglo: certificado del año natural para España.", at: 14000, tone: "#c2410c" },
    { k: "Seguro caducado", v: "Sin seguro no renuevas el permiso. Arreglo: renovación en el calendario.", at: 17500, tone: "#c2410c" },
    { k: "Trabajar para empresas de los EAU", v: "No con el visado remoto. Arreglo: visado de inversor con tu free zone.", at: 18500, tone: GOLD },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t}>
        Errores que <em>vemos siempre</em>
      </H>
      <Cards t={t} items={items} y={140} h={170} />
      <Example dark y={640} />
    </div>
  );
}

// ── 22 · Calendario ───────────────────────────────────────
function Calendario({ t }: SceneProps) {
  const months = [
    { m: "Enero 2027", at: 800, ev: [{ d: "05", k: "Solicitud del visado de trabajo virtual" }, { d: "25", k: "Modelo 030 y seguro médico" }] },
    { m: "Febrero 2027", at: 3500, ev: [{ d: "01", k: "Llegada a Dubái" }, { d: "03", k: "Alquiler 12 meses + Ejari" }, { d: "—", k: "Prueba médica, biometría, permiso y Emirates ID" }] },
    { m: "Marzo 2027", at: 5000, ev: [{ d: "—", k: "Registro de matrícula consular · baja en el padrón" }] },
    { m: "Mayo 2027", at: 6200, ev: [{ d: "16", k: "90 días en los EAU: certificado de 12 meses si lo necesitas", tone: GREEN }] },
    { m: "Junio 2027", at: 9500, ev: [{ d: "30", k: "Revisa la lista española de jurisdicciones no cooperativas" }] },
    { m: "Septiembre 2027", at: 7200, ev: [{ d: "07", k: "183 días en los EAU", tone: TEAL }] },
    { m: "Enero 2028", at: 8200, ev: [{ d: "05", k: "Certificado del año natural 2027", tone: GREEN }, { d: "15", k: "Renovación del seguro y del permiso (caduca en febrero)" }] },
    { m: "Febrero 2028", at: 10500, ev: [{ d: "03", k: "Renovación del alquiler y del Ejari" }] },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <H t={t} top={30}>
        Tu <em>año</em> en el calendario
      </H>
      <Agenda t={t} months={months} y={110} color={TEAL} />
      <Example dark y={640} text="Fechas del caso (llegada 01/02/2027) · cámbialas por las tuyas" />
      {t > 15000 && <Turn t={t} at={15000} min={3} />}
    </div>
  );
}

// ── 23 · Decisión ─────────────────────────────────────────
function Decision({ t }: SceneProps) {
  const tiles = [
    { k: "Vía", v: "Visado remoto", s: "Revisar si pasa a freelance", at: 4000, tone: TEAL },
    { k: "Tasas GDRFA año 1", v: `${aed(TOTAL_GDRFA)} AED`, s: "+ Emirates ID, prueba médica, seguro", at: 5000, tone: TEAL },
    { k: "Días 2027", v: "282 · 79", s: "EAU · España", at: 6000, tone: GOLD },
    { k: "Tests", v: "16/05 · 07/09", s: "90 y 183 días", at: 9500, tone: GREEN },
    { k: "Certificado", v: "Pedido", s: "Año natural 2027 · 1.050 AED", at: 10500, tone: GREEN },
    { k: "Asesor en España", v: "20 preguntas", s: "Enviadas antes de irse", at: 14500, tone: "#5b4bf5" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ position: "absolute", left: 90, top: 40, color: INK, ...rise(inn(t, 0)) }}>
        <span className="axr-vs__card-kicker" style={{ color: TEAL }}>Comprobación final · panel</span>
        <h3 style={{ margin: "4px 0 0", fontSize: 32, letterSpacing: "-0.03em" }}>Carla Méndez · residencia y certificado</h3>
      </div>
      {tiles.map((x, i) => (
        <div key={x.k} style={{ position: "absolute", left: 90 + (i % 3) * 375, top: 140 + Math.floor(i / 3) * 210, width: 350, height: 180, padding: "20px 22px", borderRadius: 20, background: "#fff", boxShadow: "0 20px 50px rgba(41,29,112,.14)", borderLeft: `8px solid ${x.tone}`, display: "grid", alignContent: "start", gap: 6, ...pop(inn(t, x.at, 500)) }}>
          <small style={{ color: MUTED, fontWeight: 700 }}>{x.k}</small>
          <b style={{ fontSize: 30, letterSpacing: "-0.03em", color: INK }}>{x.v}</b>
          <span style={{ color: "#45434f", fontSize: 14.5 }}>{x.s}</span>
        </div>
      ))}
      <Example y={600} />
    </div>
  );
}

// ── 24 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <EndScene
      t={t}
      items={[
        { n: "01", k: "Resultado", v: "Vía elegida, visado planificado, días contados y certificado preparado" },
        { n: "02", k: "Archivos", v: "Hoja, guía senior, 8 modelos, calendario y prompts" },
        { n: "03", k: "Checklist", v: "Diez comprobaciones antes y después de irte" },
      ]}
      next="Dubái: tu empresa en una free zone"
    />
  );
}


export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  "cuando-no": CuandoNo,
  rutas: Rutas,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  perfil: Perfil,
  requisitos: Requisitos,
  solicitud: Solicitud,
  residencia: Residencia,
  golden: Golden,
  inversor: Inversor,
  matriz: Matriz,
  ejari: Ejari,
  dias: Dias,
  trc: Trc,
  "espana-cdi": EspanaCdi,
  lista: Lista,
  salida: Salida,
  errores: Errores,
  calendario: Calendario,
  decision: Decision,
  cierre: Cierre,
};
