"use client";

import type { ReactNode } from "react";

import { ease, inn, pop, prog, rise } from "@/components/challenges/player/anim";
import {
  BAD,
  CalendarScene,
  CardsScene,
  CierreScene,
  CompareScene,
  DocScene,
  FilesScene,
  FixScene,
  GanttScene,
  Head,
  INK,
  LayersScene,
  LinksScene,
  MUTED,
  Note,
  OK,
  PhoneBank,
  PortalScene,
  ProfileScene,
  SheetScene,
  SideCard,
  SummaryScene,
  TitleScene,
  WaterfallScene,
  cuesOf,
  eur,
  withTurn,
  type SRow,
} from "@/components/challenges/videos/chipre-ltd";
import type { SceneProps } from "@/components/challenges/videos/kit";
import { BREAKEVEN, CASE, COSTS, SCENARIOS, TAX, VIDEO, YEAR1, YEARLY, total } from "@/lib/challenges/videos/malta-ltd";

// ══════════════════════════════════════════════════════════
//  Challenge 69 · Malta: Ltd y el sistema de devoluciones · 25 escenas
//
//  Usa el kit de escenas GLOBAL de chipre-ltd.tsx; cada elemento se anima en
//  el instante de su subtítulo (lib/challenges/videos/malta-ltd.ts). Portales
//  y apps con trazo propio y genérico. El caso (Andrés Quiroga, Quiroga
//  Growth Ltd y Quiroga Holdings Ltd) es inventado.
// ══════════════════════════════════════════════════════════

const ACC = "#c8102e";
const GOLD = "#b7862b";
const c = (id: string) => cuesOf(VIDEO, id);
const TABS = ["Perfil", "Devolución", "Costes", "Cronograma", "Comparativa", "Quién", "Fuentes"];
const FILE = "hoja-costes-devoluciones-malta.xlsx";

function MaltaFlag() {
  return (
    <svg width="150" height="100" viewBox="0 0 150 100" aria-hidden>
      <rect width="150" height="100" rx="10" fill="#fff" />
      <rect x="75" width="75" height="100" fill={ACC} />
      <rect width="75" height="100" rx="10" fill="#fff" />
      <path d="M14 12h14v4h-5v5h5v4H14v-4h5v-5h-5z" fill="none" stroke="#9aa0a6" strokeWidth="2" />
    </svg>
  );
}

// ── Diagrama de la estructura ─────────────────────────────
function Node({ x, y, w = 280, title, sub, tone, p }: { x: number; y: number; w?: number; title: string; sub: string; tone: string; p: number }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, padding: "16px 18px", borderRadius: 18, background: "#fff", color: INK, borderTop: `6px solid ${tone}`, boxShadow: "0 20px 50px rgba(41,29,112,.18)", ...pop(p) }}>
      <b style={{ display: "block", fontSize: 19 }}>{title}</b>
      <small style={{ fontSize: 14, color: MUTED }}>{sub}</small>
    </div>
  );
}

function Flow({ x1, y1, x2, y2, label, p, tone, t }: { x1: number; y1: number; x2: number; y2: number; label: string; p: number; tone: string; t: number }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  return (
    <>
      <svg width="1280" height="720" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden>
        <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke={tone} strokeWidth="4" strokeDasharray="10 8" strokeDashoffset={-t / 30} />
        {p > 0.98 && <circle cx={x2} cy={y2} r="7" fill={tone} />}
      </svg>
      <span style={{ position: "absolute", left: (x1 + x2) / 2 + 12, top: (y1 + y2) / 2 - 14, padding: "4px 12px", borderRadius: 999, background: tone, color: "#fff", fontWeight: 800, fontSize: 14, opacity: prog(p, 0.6, 1), whiteSpace: "nowrap", maxWidth: len + 200 }}>{label}</span>
    </>
  );
}

// ══════════════════════════════════════════════════════════
//  Escenas
// ══════════════════════════════════════════════════════════

function Intro({ t }: SceneProps) {
  return <TitleScene t={t} acc={ACC} title="Malta: la Ltd y el sistema de devoluciones" pills={["35 % → 5 %", "15 % final", "Coste real"]} flag={<MaltaFlag />} />;
}

function scenarioRows(t: number, at: number): SRow[] {
  return SCENARIOS.map((s, i) => ({
    cells: [s.k, eur(s.tax), eur(s.cost), eur(s.tax + s.cost)],
    bg: [undefined, undefined, undefined, i === 0 && t > at ? "#dcefd9" : undefined],
    bold: i === 0,
  }));
}

function Resultado({ t }: SceneProps) {
  const k = c("resultado");
  const badges = [
    { at: k[1], b: "3 escenarios", s: "35 % + 6/7 · 15 % final · sin devolución" },
    { at: k[2], b: "Coste de 2 sociedades", s: `${eur(YEARLY)}/año · año 1 ${eur(YEAR1)}` },
    { at: k[2] + 1800, b: "Punto de equilibrio", s: `≈ ${eur(BREAKEVEN)} de beneficio` },
    { at: k[3], b: "Guía, modelos y calendario", s: "7 modelos · .ics · 20 preguntas" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <SheetScene
        t={t}
        file={FILE}
        tabs={TABS}
        tab="Devolución"
        widths={[330, 140, 150, 150]}
        head={["Escenario (beneficio 200.000 €)", "Impuesto Malta", "Estructura/año", "Total"]}
        rows={scenarioRows(t, k[2])}
        at={[k[1], k[1] + 500, k[1] + 1000]}
        num={[1, 2, 3]}
        rh={44}
        side={
          <div style={{ display: "grid", gap: 14 }}>
            {badges.map((x) => (
              <div key={x.b} style={{ padding: "14px 16px", borderRadius: 16, background: "#fff", color: INK, boxShadow: "0 16px 40px rgba(0,0,0,.3)", ...pop(inn(t, x.at, 500)) }}>
                <b style={{ display: "block", fontSize: 16 }}>✓ {x.b}</b>
                <small style={{ color: MUTED, fontSize: 13 }}>{x.s}</small>
              </div>
            ))}
          </div>
        }
      />
      <Note x={40} y={660} dark />
    </div>
  );
}

function Comparativa({ t }: SceneProps) {
  const k = c("comparativa");
  return (
    <CompareScene
      t={t}
      c={k}
      acc={ACC}
      kicker="Constituir y mantener · 3 proveedores"
      title="¿Quién publica lo que cuesta mantener?"
      colAt={[k[1], k[2], k[2] + 2500]}
      winAt={k[3]}
      rows={["Alta publicada", "Holding + operativa", "Domicilio / secretaría al año", "Contabilidad al año", "Auditoría", "Coste anual publicado"]}
      cols={[
        { name: "Binderr · GCS Malta", sub: "Marketplace con proveedor local", pick: true, vals: ["Desde 1.299 € (con tasa)", "Desde 1.750 € + IVA", "900 € + 900 € + IVA", "Desde 1.500 € + IVA", "Hasta ≈ 3.000 €", "Sí, partida a partida"] },
        { name: "Icon Partners", sub: "Oferta hasta 31-12-2026", vals: ["Start 3.460 €", "No publicado", "Año 1 incluido (secretaría desde Lite)", "No publicado", "No publicado", "No"] },
        { name: "KPMG Malta", sub: "Firma grande", vals: ["Presupuesto", "Presupuesto", "Presupuesto", "Presupuesto", "Presupuesto", "No"] },
      ]}
      why={<><b>Por qué Binderr:</b> en Malta lo caro es mantener dos sociedades. Es el único que publica cada servicio anual. Fuentes: binderr.com, icon.partners, kpmg.com/mt (consultadas el 4-12-2026). Precios «desde»: pide el tuyo por escrito.</>}
    />
  );
}

function Cuentas({ t }: SceneProps) {
  const k = c("cuentas");
  return (
    <LinksScene
      t={t}
      c={k}
      acc={ACC}
      kicker="Preparación · enlaces"
      title="Abre estas seis pestañas"
      items={[
        { tag: "MBR", title: "Malta Business Registry · tasas", url: "mbr.mt/fees", at: k[1] },
        { tag: "B", title: "BAROS · portal del Registro", url: "mbr.mt → Online filing", at: k[1] + 1500 },
        { tag: "MTCA", title: "MTCA (antes CFR)", url: "mtca.gov.mt", at: k[2] },
        { tag: "R", title: "Revolut Business", url: "business.revolut.com/signup", at: k[3], color: "#191c1f" },
        { tag: "MJ", title: "Apostilla electrónica", url: "sede.mjusticia.gob.es", at: k[4], color: "#8a1c1c" },
        { tag: "BOE", title: "Convenio España–Malta", url: "boe.es · BOE-A-2006-15574", at: k[4] + 1500, color: "#8a1c1c" },
      ]}
      note="Cifras comprobadas el 4-12-2026. La MTCA protege su web contra robots: ábrela tú en el navegador."
    />
  );
}

function Descargables({ t }: SceneProps) {
  const k = c("descargables");
  return (
    <FilesScene
      t={t}
      footAt={k[3] + 1500}
      foot={<>Sube el .xlsx a Google Drive y ábrelo con Sheets: <b style={{ color: "#fff" }}>fórmulas y listas desplegables se conservan</b>.</>}
      files={[
        { ext: "XLSX", color: "#1e7e45", name: "hoja-costes-devoluciones-malta.xlsx", use: "7 pestañas con fórmulas", at: k[1] },
        { ext: "DOCX", color: "#2b579a", name: "guia-senior-malta-ltd.docx", use: "Guía senior completa", at: k[2] },
        { ext: "ZIP", color: "#7a4cc2", name: "documentos-modelo-malta.zip", use: "7 modelos editables", at: k[2] + 1200 },
        { ext: "ICS", color: ACC, name: "calendario-obligaciones-malta.ics", use: "Obligaciones del año", at: k[3] },
        { ext: "CSV", color: "#0b7a6b", name: "calendario-obligaciones-malta.csv", use: "Mismas fechas, con fuente", at: k[3] + 700 },
        { ext: "MD", color: "#4b4860", name: "prompts-malta-ltd.md", use: "Revisar y preguntar", at: k[3] + 1400 },
      ]}
    />
  );
}

function Caso({ t }: SceneProps) {
  const k = c("caso");
  return (
    <ProfileScene
      t={t}
      c={k}
      acc={ACC}
      file={FILE}
      tabs={TABS}
      keyRow={4}
      starts={[1200, 5000, 7400, 10500, 12000, 13300, 14400, 15200]}
      person={{ initials: "AQ", name: "Andrés Quiroga", place: "Madrid → La Valeta", note: "Persona y sociedades inventadas para el ejemplo." }}
      rows={[
        ["Actividad", "Consultoría de marketing de resultados B2B"],
        ["Clientes y moneda", "50 % UE · 30 % UK · 20 % EE. UU."],
        ["Beneficio previsto año 1", "200.000 €"],
        ["Dónde vivirás", "La Valeta desde el 1-02-2027"],
        ["Quién dirige y desde dónde", "Andrés, desde Malta, las dos sociedades"],
        ["Domicilio de origen", "Argentina → non-dom en Malta"],
        ["Holding", "Sí: la devolución la cobra la holding"],
        ["Presupuesto anual", "16.000 €"],
      ]}
    />
  );
}

function Capas({ t }: SceneProps) {
  const k = c("capas");
  return (
    <LayersScene
      t={t}
      acc={ACC}
      kicker="Antes de Malta"
      title={<>¿Desde dónde <em style={{ color: "#ffcf7a", fontStyle: "normal" }}>diriges</em>?</>}
      layers={[
        { k: "1 · Dónde se registra", v: "La Valeta · Growth Ltd + Holdings Ltd", note: "Malta Business Registry", col: "#4f8cff", at: k[0] + 1000 },
        { k: "2 · Desde dónde se dirige", v: "¿Madrid o La Valeta?", note: "Quién decide, firma y maneja la cuenta", col: ACC, at: k[1] },
        { k: "3 · Dónde vive Andrés", v: "Su residencia fiscal personal", note: "183 días, centro de intereses, familia", col: GOLD, at: k[1] + 2500 },
      ]}
      law={{
        kicker: "Ley 27/2014 · arts. 8 y 100",
        text: <>Con la sede de dirección efectiva en España, la sociedad es residente aquí. Y si tributa menos del 75 % de lo que pagaría en España y no tiene medios, <b>transparencia fiscal internacional</b>.</>,
        src: "Fuente: boe.es · BOE-A-2014-12328. Un 5 % efectivo está muy por debajo. Confírmalo con tu asesor.",
        at: k[2],
        extra: { text: <>Malta es para quien <b>vive allí o fuera de España</b>. Si diriges desde aquí, no sigas.</>, at: k[3] },
      }}
    />
  );
}

function Sistema({ t }: SceneProps) {
  const k = c("sistema");
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Imputación total" title="La sociedad paga el 35 %; la socia recupera casi todo" acc={ACC} />
      <Node x={80} y={200} title="Ltd operativa" sub="Paga el 35 % sobre su beneficio" tone={ACC} p={inn(t, k[0] + 800, 500)} />
      <Node x={80} y={440} title="MTCA" sub="Recibe el 35 % · devuelve 6/7" tone={GOLD} p={inn(t, k[2], 500)} />
      <Node x={880} y={200} title="Persona socia registrada" sub="Cobra el dividendo con su crédito" tone="#2b579a" p={inn(t, k[1], 500)} />
      <Flow t={t} x1={360} y1={245} x2={880} y2={245} label="Dividendo + crédito del 35 %" tone="#2b579a" p={ease.out(prog(t, k[1] + 500, k[1] + 2500))} />
      <Flow t={t} x1={220} y1={290} x2={220} y2={440} label="35 %" tone={ACC} p={ease.out(prog(t, k[0] + 1500, k[0] + 3500))} />
      <Flow t={t} x1={360} y1={490} x2={980} y2={290} label="Devolución 6/7" tone={OK} p={ease.out(prog(t, k[2] + 600, k[2] + 2800))} />
      <div style={{ position: "absolute", left: 520, top: 520, width: 700, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, ...rise(inn(t, k[3], 500)) }}>
        {[
          { f: "6/7", s: "Beneficio comercial", e: "≈ 5 %" },
          { f: "5/7", s: "Intereses y cánones pasivos", e: "≈ 10 %" },
          { f: "2/3", s: "Si pediste alivio por doble imposición", e: "según caso" },
        ].map((x, i) => (
          <div key={x.f} style={{ padding: "12px 14px", borderRadius: 14, background: i ? "#fff" : "#e9f6ec", color: INK, boxShadow: "0 12px 30px rgba(41,29,112,.12)" }}>
            <b style={{ fontSize: 26, color: i ? INK : OK }}>{x.f}</b>
            <small style={{ display: "block", fontSize: 13, color: MUTED }}>{x.s}</small>
            <b style={{ fontSize: 15 }}>Efectivo {x.e}</b>
          </div>
        ))}
      </div>
      <span style={{ position: "absolute", left: 80, top: 650, fontSize: 13, color: MUTED }}>Fuentes: Ley del Impuesto sobre la Renta de Malta (art. 48) · resumen KPMG Malta «Malta tax system». Confírmalo con tu asesor.</span>
    </div>
  );
}

function Devolucion({ t }: SceneProps) {
  const k = c("devolucion");
  return (
    <WaterfallScene
      t={t}
      acc={ACC}
      max={CASE.profit}
      kicker="Pestaña Devolución · caso de Andrés"
      title="200.000 € de beneficio, paso a paso"
      bars={[
        { k: "Beneficio", v: CASE.profit, kind: "total", at: k[1] },
        { k: "Impuesto 35 %", v: TAX.paid, kind: "minus", at: k[1] + 2200 },
        { k: "Dividendo a la holding", v: TAX.divNet, kind: "total", at: k[2] },
        { k: "Caja de la holding", v: TAX.holdCash, kind: "total", at: k[3], sub: "130.000 + 60.000 de devolución" },
      ]}
      side={
        <>
          <SideCard t={t} at={k[3]} kicker="Impuesto neto en Malta">
            <b style={{ fontSize: 26 }}>{eur(TAX.net)}</b> = 70.000 − 60.000 → <b>5 %</b>
          </SideCard>
          <SideCard t={t} at={k[4]} kicker="Caja" tone="#fbeceb" kc={BAD}>
            Primero pagas los 70.000 € y la devolución llega después de pagar y reclamar. Plazo: confírmalo con tu asesor.
          </SideCard>
        </>
      }
    />
  );
}

function Holding({ t }: SceneProps) {
  const k = c("holding");
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="La estructura habitual" title="Por qué casi siempre hay una holding" acc={ACC} />
      <Node x={80} y={160} w={300} title="Andrés Quiroga" sub="Persona socia final (caso inventado)" tone={GOLD} p={inn(t, k[0] + 600, 500)} />
      <Node x={80} y={330} w={300} title={CASE.hold} sub="Holding · cobra la devolución" tone="#2b579a" p={inn(t, k[1], 500)} />
      <Node x={80} y={500} w={300} title={CASE.trade} sub="Operativa · factura y paga el 35 %" tone={ACC} p={inn(t, k[0] + 1200, 500)} />
      <Flow t={t} x1={230} y1={500} x2={230} y2={420} label="Dividendo" tone="#2b579a" p={ease.out(prog(t, k[1] + 300, k[1] + 1800))} />
      <Flow t={t} x1={230} y1={330} x2={230} y2={250} label="Sólo cuando lo decide" tone={GOLD} p={ease.out(prog(t, k[3], k[3] + 1600))} />
      <div style={{ position: "absolute", left: 470, top: 160, width: 740, display: "grid", gap: 12 }}>
        {[
          { b: "La devolución la cobra una sociedad", s: "No llega a tu bolsillo hasta que la holding reparte: cómo tributa entonces depende de tu residencia.", at: k[1] },
          { b: "Separa el riesgo", s: "El dinero acumulado no queda expuesto a las deudas de la operativa.", at: k[2] },
          { b: "Acumula para reinvertir", s: "La holding guarda la caja sin repartirte cada año.", at: k[3] },
          { b: "El precio", s: `Dos sociedades: dos domicilios, secretarías, contabilidades y declaraciones. En el caso, ${eur(YEARLY)} al año.`, at: k[4], tone: BAD },
        ].map((x) => (
          <div key={x.b} style={{ padding: "16px 18px", borderRadius: 16, background: "#fff", color: INK, borderLeft: `6px solid ${x.tone ?? ACC}`, boxShadow: "0 12px 30px rgba(41,29,112,.12)", ...rise(inn(t, x.at, 500), 14) }}>
            <b style={{ display: "block", fontSize: 18 }}>{x.b}</b>
            <small style={{ fontSize: 14.5, color: "#45434f" }}>{x.s}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

function Fitwi({ t }: SceneProps) {
  const k = c("fitwi");
  return (
    <CompareScene
      t={t}
      c={k}
      acc={ACC}
      kicker="Novedad · impuesto final del 15 % (LN 188/2025)"
      title="Dos caminos para la misma Ltd"
      colAt={[k[0] + 1200, k[1]]}
      winAt={k[3] + 4000}
      rows={["Impuesto", "Devolución a la socia", "Holding", "Caja", "Permanencia", "Con 200.000 € de beneficio"]}
      cols={[
        { name: "35 % + devolución", sub: "Imputación total", vals: ["35 % y luego 6/7 de vuelta", "Sí", "Habitual", "Adelantas el 35 %", "No", `${eur(TAX.net)} + 2 sociedades`] },
        { name: "15 % final", sub: "Sin imputación", vals: ["15 % y punto", "No", "No hace falta", "Sin esperar devoluciones", "Mínimo 5 años", `${eur(TAX.fitwi)} + 1 sociedad`] },
      ]}
      why={<><b>Ojo:</b> el 15 % nunca puede dejar menos impuesto que el sistema de devoluciones, y la elección tiene plazo (para 2025 venció el 28-11-2025). Plazos de años siguientes: confírmalos con la MTCA. Fuentes: Deloitte, KPMG y EY Malta (2025).</>}
      side={
        <>
          <SideCard t={t} at={k[2]} kicker="Cuándo mirarlo">
            Si tu beneficio es moderado, no quieres holding o no puedes adelantar el 35 %.
          </SideCard>
          <SideCard t={t} at={k[3]} kicker="Te ata" tone="#fbeceb" kc={BAD}>
            Al menos <b>5 años</b>; si sales, otros 5 en el régimen ordinario.
          </SideCard>
        </>
      }
    />
  );
}

function Capital({ t }: SceneProps) {
  const k = c("capital");
  return (
    <PortalScene
      t={t}
      acc={ACC}
      url="mbr.mt · BAROS · New company"
      org="Malta Business Registry · BAROS"
      orgColor="#7a0c1e"
      title="Registration of a private limited liability company"
      fields={[
        { label: "Company name", value: "QUIROGA HOLDINGS LIMITED", at: k[0] + 1200 },
        { label: "Authorised share capital", value: "EUR 1,200 · 1,200 ordinary shares of EUR 1", at: k[1] },
        { label: "Issued and paid up", value: "1,200 shares · 20 % paid up (EUR 240)", at: k[1] + 2600, hint: "Mínimo legal: 1.164,69 € con al menos el 20 % desembolsado" },
        { label: "Submitted by", value: "Company service provider (CSP)", at: k[2] },
        { label: "Registration fee", value: "EUR 100 (authorised capital up to EUR 1,500)", at: k[3] },
      ]}
      button="Submit and pay"
      clickAt={k[3] + 2200}
      toastAt={k[3] + 2700}
      toast="Solicitud enviada por BAROS"
      side={
        <>
          <SideCard t={t} at={k[2]} kicker="Desde el 1-3-2025">
            Constituciones sólo por BAROS (mbr.mt). Lo presenta tu CSP.
          </SideCard>
          <SideCard t={t} at={k[3]} kicker="Tasa oficial" tone="#eef0ff" kc="#3b2fb0">
            <b style={{ fontSize: 24 }}>100 €</b> hasta 1.500 € de capital autorizado; sube por tramos (mbr.mt/fees).
          </SideCard>
        </>
      }
    />
  );
}

function Documentos({ t }: SceneProps) {
  const k = c("documentos");
  return (
    <DocScene
      t={t}
      file="Expediente · Quiroga Growth Ltd"
      heading="Expediente de cada sociedad"
      blocks={[
        { h: "Memorandum and articles", p: "Objeto, capital, clases de acciones. Comprueba que las acciones de la holding dan derecho a dividendos y a reclamar la devolución.", at: k[1], tag: "revisar", tone: ACC },
        { h: "Administración y secretaría", p: "Andrés, administrador único; la secretaría la lleva el CSP: un administrador único no puede ser también secretario.", at: k[2], tag: "obligatoria", tone: "#2b579a" },
        { h: "Domicilio social en Malta", p: "El del CSP: 900 € + IVA al año por sociedad (Binderr, desde).", at: k[3] },
        { h: "Titulares reales", p: "Declaración del titular real con la constitución: Andrés, 100 % indirecto a través de la holding.", at: k[3] + 1400 },
        { h: "Diligencia debida", p: "Pasaporte y domicilio legitimados y apostillados, referencia bancaria, CV y origen de fondos.", at: k[3] + 2800, tag: "apostilla", tone: OK },
      ]}
      side={
        <>
          <SideCard t={t} at={k[1]} kicker="En tu carpeta de modelos">
            02 Nombres y estructura · 03 Acta de nombramiento · 04 Contrato con el CSP · 07 Pacto de socios.
          </SideCard>
          <SideCard t={t} at={k[3]} kicker="Fuente" tone="#eef0ff" kc="#3b2fb0">
            Companies Act (Cap. 386) y guías de MBR. Modelos genéricos: los revisa el abogado o el CSP.
          </SideCard>
        </>
      }
    />
  );
}

function Cronograma({ t }: SceneProps) {
  const k = c("cronograma");
  return (
    <GanttScene
      t={t}
      acc={ACC}
      kicker="Pestaña Cronograma"
      title="De la diligencia debida a facturar"
      days={90}
      marks={[
        { d: 1, label: "Día 1" },
        { d: 30, label: "Día 30" },
        { d: 60, label: "Día 60" },
        { d: 90, label: "Día 90" },
      ]}
      tasks={[
        { k: "Documentos legitimados y apostillados", from: 1, to: 7, who: "Tú · notaría · Ministerio", at: k[1] },
        { k: "Diligencia debida del CSP", from: 3, to: 10, who: "CSP", at: k[1] + 1000 },
        { k: "Registro de la holding (BAROS)", from: 10, to: 13, who: "CSP · MBR", at: k[2], tone: "#2b579a" },
        { k: "Registro de la operativa", from: 13, to: 16, who: "CSP · MBR", at: k[2] + 1200 },
        { k: "Alta de IVA", from: 16, to: 35, who: "CSP · MTCA", at: k[2] + 2400, tone: GOLD },
        { k: "Revolut Business", from: 16, to: 23, who: "Tú", at: k[3], tone: "#191c1f" },
        { k: "Banco local", from: 16, to: 90, who: "Tú · banco", at: k[3] + 1500, tone: "#7a0c1e" },
      ]}
      foot={<>El registro puede salir en muy poco tiempo con el expediente completo; lo que manda es la diligencia debida y el banco. Plazos ilustrativos: cambia la fecha en <b>B3</b>.</>}
      footAt={k[4] - 1500}
    />
  );
}

function Fiscal({ t }: SceneProps) {
  const k = c("fiscal");
  return (
    <PortalScene
      t={t}
      acc={GOLD}
      url="mtca.gov.mt · Servicios en línea"
      org="Malta Tax and Customs Administration (MTCA)"
      orgColor="#5a4410"
      title="Alta fiscal de la sociedad"
      fields={[
        { label: "Company", value: "QUIROGA GROWTH LIMITED (C xxxxx)", at: k[0] + 1500 },
        { label: "Income tax number", value: "Asignado al registrar la sociedad", at: k[1] },
        { label: "VAT registration", value: "Intra-community (B2B services to EU)", at: k[2] },
        { label: "Registered shareholder", value: "QUIROGA HOLDINGS LIMITED · 100 %", at: k[3], hint: "Necesario para reclamar la devolución" },
      ]}
      button="Submit"
      clickAt={k[3] + 2200}
      toastAt={k[3] + 2700}
      toast="Alta presentada · revisa el calendario"
      side={
        <>
          <SideCard t={t} at={k[0] + 1000} kicker="CFR = MTCA">
            La antigua Commissioner for Revenue hoy es la MTCA. Si un folleto sólo dice CFR, revisa sus cifras.
          </SideCard>
          <SideCard t={t} at={k[2]} kicker="IVA" tone="#eef0ff" kc="#3b2fb0">
            Servicios B2B a la UE: factura sin IVA maltés con número intracomunitario y mención de inversión del sujeto pasivo. Confírmalo con tu contable.
          </SideCard>
        </>
      }
    />
  );
}

function Numeros({ t }: SceneProps) {
  const k = c("numeros");
  const max = 80000;
  const at = [k[1], k[2], k[3]];
  return (
    <div className="axr-vs axr-vs--soft">
      <Head t={t} kicker="Pestaña Devolución · escenarios" title="Impuesto + estructura, con 200.000 € de beneficio" acc={ACC} />
      <div style={{ position: "absolute", left: 60, top: 130, width: 820, height: 500, borderRadius: 20, background: "#fff", boxShadow: "0 30px 80px rgba(41,29,112,.14)" }}>
        {SCENARIOS.map((s, i) => {
          const g = ease.out(prog(t, at[i], at[i] + 1200));
          const y = 50 + i * 150;
          const wt = (s.tax / max) * 560 * g;
          const wc = (s.cost / max) * 560 * g;
          return (
            <div key={s.k} style={{ position: "absolute", left: 30, top: y, width: 770, ...rise(inn(t, at[i] - 200, 400), 8) }}>
              <b style={{ fontSize: 17, color: INK }}>{s.k}</b>
              <div style={{ display: "flex", marginTop: 10, height: 44 }}>
                <span style={{ width: wt, background: ACC, borderRadius: "8px 0 0 8px" }} />
                <span style={{ width: wc, background: "#9aa0a6", borderRadius: "0 8px 8px 0" }} />
                <b style={{ marginLeft: 12, alignSelf: "center", fontSize: 22, color: i === 0 ? OK : INK, opacity: g }}>{eur((s.tax + s.cost) * g)}</b>
              </div>
              <small style={{ fontSize: 13, color: MUTED }}>
                Impuesto {eur(s.tax)} · estructura {eur(s.cost)}
              </small>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 30, top: 465, display: "flex", gap: 18, fontSize: 13, color: INK }}>
          <span><i style={{ display: "inline-block", width: 12, height: 12, background: ACC, borderRadius: 3, marginRight: 6 }} />Impuesto en Malta</span>
          <span><i style={{ display: "inline-block", width: 12, height: 12, background: "#9aa0a6", borderRadius: 3, marginRight: 6 }} />Coste de estructura/año</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 910, top: 130, width: 310 }}>
        <SideCard t={t} at={k[3]} kicker="Punto de equilibrio">
          <b style={{ fontSize: 28 }}>≈ {eur(BREAKEVEN)}</b>
          <br />
          de beneficio. Por debajo, el 15 % final con una sola sociedad sale mejor.
          <code style={{ display: "block", fontSize: 12, marginTop: 8 }}>B18 =Costes!C13/(B6-B4*(1-B5))</code>
        </SideCard>
        <SideCard t={t} at={k[3] + 2000} kicker="Falta una capa" tone="#fbeceb" kc={BAD}>
          Cómo tributas tú cuando la holding reparte depende de tu residencia. Es la pregunta 1 para el asesor.
        </SideCard>
      </div>
      <Note x={60} y={650} />
    </div>
  );
}

function Costes({ t }: SceneProps) {
  const k = c("costes");
  const rows: SRow[] = COSTS.trade.map(([n, v], i) => ({ cells: [n, eur(v), eur(COSTS.hold[i]?.[1] ?? 0)], hl: i === 4 && t > k[2] }));
  rows.push({ cells: [COSTS.hold[8][0], "—", eur(COSTS.hold[8][1])] });
  rows.push({ cells: ["Total anual por sociedad", eur(total(COSTS.trade)), eur(total(COSTS.hold))], bold: true, bg: [undefined, "#eef0ff", "#eef0ff"] });
  rows.push({ cells: ["Total anual (las dos)", eur(YEARLY), ""], bold: true, bg: [undefined, "#e8f5ea"] });
  return (
    <SheetScene
      t={t}
      file={FILE}
      tabs={TABS}
      tab="Costes"
      widths={[400, 130, 130]}
      head={["Partida (EUR sin IVA)", "Operativa", "Holding"]}
      rows={rows}
      at={rows.map((_, i) => (i < 4 ? k[1] + i * 400 : i < 9 ? k[2] - 1500 + (i - 4) * 300 : k[3]))}
      num={[1, 2]}
      rh={36}
      side={
        <>
          <SideCard t={t} at={k[2]} kicker="Auditoría" tone="#fbeceb" kc={BAD}>
            Exentas sólo las sociedades que no superan dos de tres umbrales: 46.600 € de balance, 93.000 € de facturación y 2 empleados (Companies Act art. 185(2); KPMG Malta, 2025).
          </SideCard>
          <SideCard t={t} at={k[3]} kicker="Año 1 / siguientes">
            <b style={{ fontSize: 22 }}>{eur(YEAR1)}</b> el año 1
            <br />
            <b style={{ fontSize: 22 }}>{eur(YEARLY)}</b> cada año + IVA 18 %
          </SideCard>
        </>
      }
    />
  );
}

function Quien({ t }: SceneProps) {
  const k = c("quien");
  return (
    <CardsScene
      t={t}
      c={k}
      acc={ACC}
      kicker="Pestaña Quién · sí y no"
      title="¿A quién le sirve una Ltd en Malta?"
      cols={2}
      check={false}
      items={[
        { tag: "Sí", b: "Vives en Malta o fuera de España", s: "Y diriges las sociedades desde allí, con sustancia.", tone: OK },
        { tag: "No", b: "Diriges desde España", s: "Sede de dirección efectiva y transparencia fiscal internacional.", tone: BAD },
        { tag: "Sí", b: "Beneficio alto y clientes internacionales", s: `Por encima de ≈ ${eur(BREAKEVEN)} la holding con devolución empieza a compensar.`, tone: OK },
        { tag: "No", b: "Beneficio pequeño", s: "Los costes fijos de dos sociedades se comen el ahorro.", tone: BAD },
        { tag: "Sí", b: "Puedes adelantar el 35 %", s: "La devolución llega después de pagar y reclamar.", tone: OK },
        { tag: "No", b: "Necesitas banco en dos semanas", s: "La banca local maltesa es lenta con holdings.", tone: BAD },
      ]}
      at={[k[1], k[2], k[1] + 1800, k[2] + 1500, k[3], k[2] + 3000]}
    />
  );
}

function Banca({ t }: SceneProps) {
  const k = c("banca");
  return (
    <CompareScene
      t={t}
      c={k}
      acc={ACC}
      kicker="Banca · la parte difícil"
      title="Cuenta de pago primero, banco local en paralelo"
      colAt={[k[2], k[2] + 1500, k[1]]}
      winAt={k[2] + 2500}
      rows={["Alta", "Plazo", "Precio publicado", "Para qué"]}
      cols={[
        { name: "Revolut Business", sub: "Cuenta de pago", pick: true, vals: ["Online", "Días", "Basic 10 €/mes · 1 mes de prueba", "EUR, GBP y USD desde el principio"] },
        { name: "Wise Business", sub: "Cuenta de pago", vals: ["Online", "Días", "Sin cuota mensual", "Datos locales en 3 monedas"] },
        { name: "Bank of Valletta", sub: "Banco local", vals: ["Con cita", "Semanas o meses", "Tarifa del banco", "Sustancia y pagos locales"] },
      ]}
      why={<><b>Dosier para el banco local:</b> certificados, estatutos, organigrama holding → operativa, contratos con clientes, facturación prevista, CV y origen de fondos.</>}
      side={<PhoneBank t={t} at={k[2] + 1000} company={CASE.trade} iban="LT•• •••• •••• •••• 7710" acc="#191c1f" rows={[{ k: "Cliente UE · factura 001", v: "+ 9.200 €", at: k[3] }, { k: "Cliente EE. UU. · USD", v: "+ 9.200 €", at: k[3] + 1200 }]} />}
    />
  );
}

function Obligaciones({ t }: SceneProps) {
  const k = c("obligaciones");
  return (
    <CalendarScene
      t={t}
      acc={ACC}
      kicker="calendario-obligaciones-malta.ics"
      title="El año de las dos sociedades"
      items={[
        { mon: "+42 d", date: "AR", k: "Declaración anual al Registro", s: "En los 42 días siguientes a su fecha. 85 € en el tramo más bajo (confírmalo).", at: k[1] },
        { mon: "+10 m", date: "FS", k: "Cuentas aprobadas", s: "10 meses tras el cierre; se depositan en los 42 días siguientes.", at: k[2] },
        { mon: "+9 m", date: "TR", k: "Declaración del impuesto", s: "9 meses tras el cierre, o el 31 de marzo según el ejercicio.", at: k[2] + 1500, tone: GOLD },
        { mon: "Plazos", date: "PT", k: "Pagos a cuenta", s: "Impuesto provisional en plazos: confirma fechas con tu contable.", at: k[2] + 3000, tone: GOLD },
        { mon: "Trim.", date: "IVA", k: "Declaración de IVA", s: "Según tu régimen. Confírmalo con tu contable.", at: k[3] - 1000, tone: "#2b579a" },
        { mon: "Tras pagar", date: "6/7", k: "Reclamar la devolución", s: "En cuanto la operativa paga el impuesto y reparte.", at: k[3], tone: OK },
      ]}
      foot={<>Dos sociedades, dos juegos de fechas: el .ics trae las de la operativa y la holding del caso.</>}
      footAt={k[3] + 2000}
    />
  );
}

function Trucos({ t }: SceneProps) {
  const k = c("trucos");
  return (
    <FixScene
      t={t}
      acc="#ffcf7a"
      kicker="Triquiñuelas legales"
      title="Cuatro trucos de quien lo ha hecho muchas veces"
      cards={[
        { title: "Holding primero", bad: "Constituir la operativa a tu nombre y aportar las acciones a la holding después.", good: "Registra la holding y úsala como socia fundadora de la operativa.", at: k[1] },
        { title: "Precio de la reclamación", bad: "Firmar con el CSP sin preguntar cuánto cobra por cada reclamación.", good: "Pídelo por escrito: muchos lo cobran aparte, y repartirás varias veces.", at: k[2] },
        { title: "Impuesto a tiempo", bad: "Retrasar el pago del 35 % para tener caja.", good: "La devolución depende del impuesto pagado: paga y reclama a la vez.", at: k[3] },
        { title: "CFR ya es MTCA", bad: "Fiarte de un folleto que sólo habla de CFR.", good: "Si no menciona la MTCA ni el 15 % final, está desactualizado.", at: k[4] },
      ]}
    />
  );
}

function Espana({ t }: SceneProps) {
  const k = c("espana");
  return (
    <CardsScene
      t={t}
      c={k}
      acc={BAD}
      dark
      kicker="Cuándo NO te sirve"
      title="Cuatro señales para no hacerlo"
      cols={2}
      items={[
        { tag: "183", b: "Sigues siendo residente en España", s: "Más de 183 días, tu centro de intereses o tu familia aquí (art. 9 LIRPF).", tone: BAD },
        { tag: "Art8", b: "Diriges desde España", s: "Las sociedades serían residentes en España (art. 8 LIS).", tone: BAD },
        { tag: "TFI", b: "Sin medios propios", s: "Con un 5 % efectivo y sin sustancia, transparencia fiscal internacional (art. 100 LIS).", tone: BAD },
        { tag: "CRS", b: "Crees que nadie se entera", s: "Malta intercambia información (CRS). No está en la lista española de jurisdicciones no cooperativas.", tone: BAD },
      ]}
      at={[k[1], k[2], k[2] + 2000, k[3]]}
      foot={<>Fuentes: boe.es (Ley 35/2006, Ley 27/2014, Orden HFP/115/2023 consolidada a 27-06-2026) · OCDE (CRS). Consulta a un asesor fiscal colegiado de los dos países.</>}
      footAt={k[3] + 1500}
    />
  );
}

function Asesoria({ t }: SceneProps) {
  const k = c("asesoria");
  return (
    <DocScene
      t={t}
      file="prompts-malta-ltd.md → 20 preguntas"
      heading="Preguntas para tus dos asesores"
      blocks={[
        { h: "5 · Dividendos de la holding a mí", p: "¿Cómo tributo yo, como non-dom residente en Malta, cuando la holding me reparte? ¿Y si me mudo de país?", at: k[2], tag: "la que más mueve", tone: BAD },
        { h: "1 · Mi residencia", p: "¿Cuándo dejo de ser residente en España y cómo desempata el convenio España–Malta?", at: k[1] },
        { h: "2 · Dirección efectiva y TFI", p: "¿Qué documento para que las dos sociedades se dirijan desde Malta?", at: k[1] + 900 },
        { h: "3 · Devolución de 6/7", p: "Requisitos, plazo de pago y qué la bloquea.", at: k[1] + 1800 },
        { h: "4 · El 15 % final", p: "¿Me conviene con mi beneficio? ¿Qué plazo de elección tengo?", at: k[1] + 2700 },
        { h: "8 · Coste", p: "Presupuesto anual cerrado de las dos sociedades, con auditoría y reclamaciones.", at: k[3], tag: "por escrito", tone: OK },
      ]}
      side={
        <>
          <SideCard t={t} at={k[1]} kicker="Ocho bloques">
            Residencia · dirección efectiva y TFI · devolución · 15 % final · dividendos a ti · IVA · auditoría y sustancia · coste.
          </SideCard>
          <SideCard t={t} at={k[3]} kicker="Envíalo así" tone="#eef0ff" kc="#3b2fb0">
            A un asesor fiscal colegiado en España y a otro en Malta, con tu perfil y la hoja, 48 h antes.
          </SideCard>
        </>
      }
    />
  );
}

function Decision({ t }: SceneProps) {
  const k = c("decision");
  return (
    <SummaryScene
      t={t}
      acc={ACC}
      kicker="Resultado"
      title="Tu decisión sobre Malta, en una página"
      rows={[
        { k: "Residencia", v: "La Valeta desde el 1-02-2027 · revisada", at: k[1] },
        { k: "Estructura", v: "35 % + 6/7 con holding (gana a 200.000 €)", at: k[1] + 1000 },
        { k: "Proveedor", v: "Presupuesto escrito de las dos sociedades", at: k[1] + 2000 },
        { k: "Capital y registro", v: "20 % desembolsado · BAROS", at: k[2] },
        { k: "Alta fiscal y banca", v: "MTCA, IVA · Revolut + banco local", at: k[2] + 1500 },
        { k: "Impuesto en Malta", v: `${eur(TAX.net)} (5 %)`, at: k[3] },
      ]}
      big={{ k: "Impuesto + estructura/año", v: eur(SCENARIOS[0].tax + SCENARIOS[0].cost), at: k[3] }}
    />
  );
}

function Cierre({ t }: SceneProps) {
  return (
    <CierreScene
      t={t}
      c={c("cierre")}
      next="Andorra: SL, residencia activa y el 10 %"
      items={[
        { n: "3", k: "Escenarios con fórmulas", v: "35 % + 6/7, 15 % final y sin devolución" },
        { n: "7", k: "Documentos modelo", v: "Apostillas, actas, CSP, banco, devolución, pacto" },
        { n: "20", k: "Preguntas", v: "Para un asesor en España y otro en Malta" },
      ]}
    />
  );
}

const RAW: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  comparativa: Comparativa,
  cuentas: Cuentas,
  descargables: Descargables,
  caso: Caso,
  capas: Capas,
  sistema: Sistema,
  devolucion: Devolucion,
  holding: Holding,
  fitwi: Fitwi,
  capital: Capital,
  documentos: Documentos,
  cronograma: Cronograma,
  fiscal: Fiscal,
  numeros: Numeros,
  costes: Costes,
  quien: Quien,
  banca: Banca,
  obligaciones: Obligaciones,
  trucos: Trucos,
  espana: Espana,
  asesoria: Asesoria,
  decision: Decision,
  cierre: Cierre,
};

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = Object.fromEntries(Object.entries(RAW).map(([id, f]) => [id, withTurn(VIDEO, id, f)]));
