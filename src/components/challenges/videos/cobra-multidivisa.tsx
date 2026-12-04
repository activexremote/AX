"use client";

import type { CSSProperties, ReactNode } from "react";

import { Cursor, inn, pop, prog, rise, typed } from "@/components/challenges/player/anim";
import { AppWindow, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import {
  Accounts,
  BAD,
  CALC_BG,
  Closing,
  ErrorsRow,
  Glyph,
  INK,
  INPUT_BG,
  KitGrid,
  LINE,
  MUTED,
  OK,
  Rule,
  SheetShell,
  Tag,
  TitleIntro,
  ToolsCompare,
  Turn,
  VIOLET,
  XL,
  count,
  es,
  esd,
  panel,
  ring,
  type ToolJob,
} from "@/components/challenges/videos/contrato-remoto";
import { MID, ROUTES, USD_MONTH } from "@/lib/challenges/videos/cobra-multidivisa";

// ══════════════════════════════════════════════════════════
//  Challenge 38 · Cobra en dólares y pierde menos en el cambio
//  Versión PRO · 22 escenas. El guion está en
//  lib/challenges/videos/cobra-multidivisa.ts y los instantes de aquí van
//  atados a sus subtítulos. Las piezas comunes (portada, herramientas, kit,
//  errores, cierre, hoja, iconos) vienen de contrato-remoto.tsx, el
//  challenge 37, del que este sigue el caso.
//
//  Caso INVENTADO: Irene Sanz, contractor de «Lumora Health Inc.» (4.900 USD
//  al mes) y de «Nordvik Studio AB» (1.200 € al mes). Tarifas del 4 dic. 2026.
// ══════════════════════════════════════════════════════════

const WISE = "#9fe870";
const WISE_INK = "#163300";
const DEEL = "#15357a";
const IDEAL = USD_MONTH * MID; // 4.538,38 €

// ── Wise ─────────────────────────────────────────────────
function WiseShell({ children, active = "Inicio" }: { children: ReactNode; active?: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#fff", color: "#0e0f0c", fontSize: 13 }}>
      <aside style={{ width: 200, background: "#f2f5ef", padding: 16, display: "grid", alignContent: "start", gap: 6 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 900, fontSize: 18, color: WISE_INK, marginBottom: 10 }}>
          <Glyph k="wise" size={26} /> wise
        </span>
        {["Inicio", "Tarjetas", "Pagos", "Destinatarios", "Datos de cuenta"].map((x) => (
          <span key={x} style={{ padding: "8px 10px", borderRadius: 10, background: x === active ? WISE : undefined, color: WISE_INK, fontWeight: x === active ? 800 : 500 }}>
            {x}
          </span>
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", overflow: "hidden", padding: "20px 28px" }}>{children}</div>
    </div>
  );
}

function Balance({ cur, flag, amount, on, style }: { cur: string; flag: string; amount: string; on?: boolean; style?: CSSProperties }) {
  return (
    <div style={{ width: 200, padding: 16, borderRadius: 16, background: on ? WISE : "#f2f5ef", color: WISE_INK, ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800 }}>
        <span style={{ fontSize: 20 }}>{flag}</span> {cur}
      </div>
      <b style={{ display: "block", fontSize: 24, marginTop: 14 }}>{amount}</b>
    </div>
  );
}

// ── Deel ─────────────────────────────────────────────────
function DeelShell({ children }: { children: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f6f7fb", color: "#101828", fontSize: 13 }}>
      <aside style={{ width: 190, background: DEEL, color: "#fff", padding: 16, display: "grid", alignContent: "start", gap: 6 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 16, marginBottom: 10 }}>
          <Glyph k="deel" size={24} /> deel.
        </span>
        {["Inicio", "Contratos", "Facturas", "Retiradas", "Ajustes"].map((x) => (
          <span key={x} style={{ padding: "7px 10px", borderRadius: 8, background: x === "Retiradas" ? "rgba(255,255,255,.16)" : undefined, fontWeight: x === "Retiradas" ? 700 : 400, opacity: x === "Retiradas" ? 1 : 0.8 }}>
            {x}
          </span>
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", overflow: "hidden", padding: "20px 26px" }}>{children}</div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  Las escenas
// ══════════════════════════════════════════════════════════

function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Cobra en dólares y pierde menos en el cambio" />;
}

// ── 02 · Resultado ───────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const box = (x: number, y: number, at: number, on: boolean): CSSProperties => ({ ...panel, left: x, top: y, width: 560, height: 250, padding: 20, overflow: "hidden", ...rise(inn(t, at, 600), 24), ...ring(on) });
  const top = ROUTES.filter((r) => r.cost !== null).slice(0, 5);
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={box(60, 40, 0, t < 5500)}>
        <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: ".1em", fontSize: 11.5 }}>01 · COSTE REAL POR COBRO · 4.900 USD</small>
        <div style={{ display: "grid", gap: 8, marginTop: 14 }}>
          {top.map((r, i) => (
            <div key={r.key} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, ...rise(inn(t, 500 + i * 250, 300), 6) }}>
              <span style={{ width: 230, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.name}</span>
              <i style={{ display: "block", height: 14, borderRadius: 5, background: i === 0 ? OK : "#c9c6d6", width: `${((r.cost as number) / 40) * 220 * inn(t, 800 + i * 250, 600)}px` }} />
              <b>{esd(r.cost as number)} €</b>
            </div>
          ))}
        </div>
      </div>
      <div style={box(660, 40, 5300, t >= 5500 && t < 11000)}>
        <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: ".1em", fontSize: 11.5 }}>02 · TUS DATOS EN USD</small>
        <div style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: "8px 10px", marginTop: 14, fontSize: 14 }}>
          {[
            ["Titular", "[Tu nombre]"],
            ["ACH routing", "[9 dígitos]"],
            ["Nº de cuenta", "[número]"],
            ["Tipo", "Checking"],
          ].map(([k, v]) => (
            <div key={k} style={{ display: "contents" }}>
              <span style={{ color: MUTED }}>{k}</span>
              <b>{v}</b>
            </div>
          ))}
        </div>
        <Tag tone="ok" style={{ marginTop: 14, fontSize: 13 }}>Recibir por ACH: gratis</Tag>
      </div>
      <div style={box(60, 310, 10800, t >= 11000 && t < 16000)}>
        <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: ".1em", fontSize: 11.5 }}>03 · FACTURA 2027-001</small>
        <div style={{ marginTop: 10, fontSize: 13, lineHeight: 1.55 }}>
          <b>Lumora Health Inc.</b> · Product design services – January 2027
          <br />
          <b style={{ fontSize: 22 }}>4.900,00 USD</b> <span style={{ color: MUTED }}>· contravalor en € al tipo del BCE</span>
          <br />
          <span style={{ display: "inline-block", marginTop: 6, padding: "4px 10px", borderRadius: 8, background: "#fff4dc", fontSize: 12.5 }}>Operación no sujeta a IVA por reglas de localización (art. 69 Ley 37/1992)</span>
        </div>
      </div>
      <div style={box(660, 310, 15800, t >= 16000)}>
        <small style={{ color: VIOLET, fontWeight: 800, letterSpacing: ".1em", fontSize: 11.5 }}>04 · CALENDARIO FISCAL 2027</small>
        <div style={{ display: "grid", gap: 7, marginTop: 12, fontSize: 13.5 }}>
          {[
            ["1 feb.", "130 · 303 · 349 · 390 (4T 2026)"],
            ["31 mar.", "720, si procede"],
            ["20 abr.", "130 · 303 · 349 (1T)"],
            ["20 jul. · 20 oct.", "130 · 303 · 349"],
          ].map(([d, x], i) => (
            <div key={d} style={{ display: "flex", gap: 10, ...rise(inn(t, 16300 + i * 300, 300), 6) }}>
              <b style={{ width: 130, color: "#b45309" }}>{d}</b>
              <span>{x}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 240, top: 582, width: 800, padding: "12px 20px", borderRadius: 16, background: "#ffb547", color: INK, fontWeight: 800, fontSize: 19, textAlign: "center", ...pop(inn(t, 18500, 600)) }}>Informativo: tarifas del 4 dic. 2026 y fiscalidad para confirmar con tu gestoría.</div>
    </div>
  );
}

// ── 03 · Herramientas ────────────────────────────────────
const JOBS: ToolJob[] = [
  {
    job: "Recibir dólares",
    at: 3500,
    pickAt: 6500,
    opts: [
      { k: "wise", name: "Wise", plan: "ACH gratis · convertir ≈0,31 %" },
      { k: "revolut", name: "Revolut", plan: "1.000 €/mes sin comisión · luego 1 %" },
      { k: "payoneer", name: "Payoneer", plan: "Recibir hasta 1 % · convertir 0,5 %" },
    ],
    reason: "Datos ACH: el cliente paga como un pago local y conviertes al tipo medio.",
  },
  {
    job: "Retirar desde Deel",
    at: 10500,
    pickAt: 14000,
    opts: [
      { k: "wise", name: "Deel → Wise (USD)", plan: "Sin comisión de Deel · ≤ 1 día" },
      { k: "revolut", name: "Deel → Revolut", plan: "Sin comisión · solo USD" },
      { k: "bank", name: "Deel → tu banco", plan: "Sin coste · con tipo de cambio" },
    ],
    reason: "Retiras en dólares sin comisión y decides tú cuándo convertir.",
  },
  {
    job: "Calcular y organizarte",
    at: 17500,
    pickAt: 19500,
    opts: [
      { k: "sheets", name: "Google Sheets", plan: "Gratis" },
      { k: "excel", name: "Excel para la web", plan: "Gratis con cuenta Microsoft" },
      { k: "numbers", name: "Numbers", plan: "Gratis con cuenta Apple" },
    ],
    reason: "La compartes con tu gestoría y el calendario va a Google Calendar.",
  },
];

function Herramientas({ t }: SceneProps) {
  return <ToolsCompare t={t} jobs={JOBS} />;
}

function Cuentas({ t }: SceneProps) {
  return (
    <Accounts
      t={t}
      title="Abre estas 4 pestañas"
      rows={[
        { k: "wise", name: "Wise · registro", url: "wise.com/register", plan: "Gratis · sin cuota", at: 0 },
        { k: "deel", name: "Deel · Retiradas", url: "app.deel.com/login", plan: "Gratis para ti", at: 5000 },
        { k: "revolut", name: "Revolut (si ya lo usas)", url: "app.revolut.com/start", plan: "Estándar gratis", at: 9500 },
        { k: "sheets", name: "Google Sheets", url: "sheets.new", plan: "Gratis", at: 13500 },
      ]}
      side={{
        at: 14500,
        title: "Tarifas del 4 dic. 2026",
        lines: [
          ["Wise", "ACH gratis · wire 6,11 USD"],
          ["Revolut", "Estándar: 1.000 €/mes sin comisión"],
          ["Deel", "Retirar a Wise o Revolut: 0"],
        ],
        foot: "Fuentes oficiales en la pestaña Tarifas de la calculadora.",
      }}
    />
  );
}

function Descargables({ t }: SceneProps) {
  return (
    <KitGrid
      t={t}
      files={[
        { ext: "XLSX", color: XL, file: "calculadora-cobros-multidivisa.xlsx", use: "Tarifas, 7 rutas, registro y trimestres. 6 pestañas.", at: 3500 },
        { ext: "ICS", color: "#1a73e8", file: "calendario-fiscal-2027.ics", use: "Plazos de 2027 con avisos, para tu agenda.", at: 8000 },
        { ext: "CSV", color: "#00897b", file: "calendario-fiscal-2027.csv", use: "Los mismos plazos, para Sheets o Notion.", at: 9500 },
        { ext: "DOCX", color: "#2b579a", file: "plantilla-factura-cliente-extranjero.docx", use: "Factura EE. UU. y UE con menciones de IVA.", at: 12500 },
        { ext: "DOCX", color: "#2b579a", file: "guia-cobros-y-fiscalidad.docx", use: "Rutas, tarifas, IVA y modelos, con fuentes.", at: 14000 },
        { ext: "MD", color: "#3d3950", file: "emails-instrucciones-de-pago.md", use: "Datos ACH, cambio de cuenta seguro y recordatorios.", at: 15500 },
      ]}
    />
  );
}

// ── 06 · El coste real ───────────────────────────────────
function CosteReal({ t }: SceneProps) {
  const offered = 0.903; // tipo de un banco de EJEMPLO, inventado
  const eur = USD_MONTH * offered;
  const hidden = IDEAL - eur;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 90, top: 60, width: 1100, height: 150, padding: "24px 30px", display: "flex", alignItems: "center", justifyContent: "center", gap: 18, fontSize: 30, fontWeight: 800, ...rise(inn(t, 0, 600), 20) }}>
        <span>Coste</span>
        <span style={{ color: MUTED }}>=</span>
        <span style={{ padding: "8px 16px", borderRadius: 12, background: "#ecebff", color: "#4a3bd6", ...ring(t >= 1500 && t < 5500) }}>comisión visible</span>
        <span style={{ color: MUTED }}>+</span>
        <span style={{ padding: "8px 16px", borderRadius: 12, background: "#fdecea", color: "#b3261e", ...ring(t >= 5500 && t < 11000) }}>(tipo medio − tipo aplicado) × importe</span>
      </div>
      <div style={{ ...panel, left: 90, top: 240, width: 620, height: 380, padding: 24, ...rise(inn(t, 11000, 500), 20) }}>
        <Tag tone="mute">EJEMPLO ILUSTRATIVO · banco inventado</Tag>
        <b style={{ display: "block", fontSize: 22, margin: "10px 0 4px" }}>«Transferencia internacional sin comisiones»</b>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "10px 20px", marginTop: 14, fontSize: 17 }}>
          <span>Recibes</span>
          <b>4.900,00 USD</b>
          <span>Tipo medio del día</span>
          <b>0,9262</b>
          <span>Tipo que te aplican</span>
          <b style={{ color: BAD }}>{esd(offered, 4)}</b>
          <span>Te llegan</span>
          <b>{esd(eur)} €</b>
          <span>Al tipo medio serían</span>
          <b>{esd(IDEAL)} €</b>
        </div>
      </div>
      <div style={{ ...panel, left: 740, top: 240, width: 450, height: 380, padding: 26, background: "#fff8f6", ...pop(inn(t, 17000, 500)) }}>
        <small style={{ color: BAD, fontWeight: 800, letterSpacing: ".08em" }}>COMISIÓN QUE NO VES</small>
        <div style={{ fontSize: 60, fontWeight: 800, color: BAD, letterSpacing: "-0.03em", marginTop: 8 }}>{esd(count(t, 17200, 19500, 0, Math.round(hidden * 100)) / 100)} €</div>
        <div style={{ fontSize: 16, color: "#3d3950" }}>por cobro · {esd((hidden / IDEAL) * 100, 1)} % del importe</div>
        <div style={{ marginTop: 22, padding: "14px 16px", borderRadius: 14, background: "#fff", fontSize: 18 }}>
          Al año: <b style={{ color: BAD }}>{es(hidden * 12)} €</b>
        </div>
      </div>
      <Turn t={t} at={21500} min={3} />
    </div>
  );
}

// ── 07 · El tipo medio ───────────────────────────────────
function MedioMercado({ t }: SceneProps) {
  const offered = 0.903;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={620} h={420} url="wise.com/es/currency-converter/usd-to-eur-rate" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: WISE, color: WISE_INK, padding: 28 }}>
          <b style={{ fontSize: 26 }}>Conversor de divisas</b>
          <div style={{ marginTop: 18, background: "#fff", borderRadius: 18, padding: 20 }}>
            <small style={{ color: "#555" }}>Importe</small>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, fontWeight: 800, marginTop: 4 }}>
              <span>{typed("4900", t, 1500, 8) || "1"}</span>
              <span>🇺🇸 USD</span>
            </div>
            <div style={{ height: 1, background: "#e5e5e5", margin: "14px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, fontWeight: 800 }}>
              <span>{t > 2400 ? esd(IDEAL) : "0,93"}</span>
              <span>🇪🇺 EUR</span>
            </div>
            <div style={{ marginTop: 14, fontSize: 15, fontWeight: 700, ...ring(t > 3000 && t < 7000) }}>1 USD = 0,9262 EUR · tipo medio del mercado</div>
          </div>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 710, top: 30, width: 510, height: 250, padding: 22, ...rise(inn(t, 7000, 500), 16), ...ring(t >= 7000 && t < 17000) }}>
        <Tag tone="info">Banco Central Europeo</Tag>
        <b style={{ display: "block", fontSize: 19, margin: "10px 0 6px" }}>Tipos de cambio de referencia del euro</b>
        <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.5 }}>Uno al día, cada día laborable. Es el de referencia para pasar a euros los importes de una factura en dólares.</p>
        <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 10, background: "#f6f5fb", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 13 }}>ecb.europa.eu › Statistics › Euro foreign exchange reference rates</div>
      </div>
      <div style={{ ...panel, left: 60, top: 480, width: 1160, height: 150, padding: "22px 28px", display: "flex", alignItems: "center", gap: 28, ...rise(inn(t, 17000, 500), 18) }}>
        <div style={{ fontSize: 22, fontWeight: 800 }}>
          Margen oculto = 1 − <span style={{ color: BAD }}>tipo aplicado</span> / <span style={{ color: OK }}>tipo medio</span>
        </div>
        <div style={{ fontSize: 20 }}>
          1 − {esd(offered, 4)} / 0,9262 = <b style={{ color: BAD, fontSize: 30 }}>{esd((1 - offered / MID) * 100, 2)} %</b>
        </div>
      </div>
    </div>
  );
}

// ── 08 · Alta en Wise ────────────────────────────────────
function WiseAlta({ t }: SceneProps) {
  const step = t < 6000 ? 0 : t < 11500 ? 1 : t < 16500 ? 2 : 3;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={step < 2 ? "wise.com/register" : "wise.com/home"} style={rise(inn(t, 0, 600), 30)}>
        {step < 2 ? (
          <div style={{ position: "absolute", inset: 0, background: "#fff", display: "grid", placeItems: "center" }}>
            <div style={{ width: 460, display: "grid", gap: 12 }}>
              <b style={{ fontSize: 28, color: WISE_INK }}>Crea tu cuenta Wise</b>
              <div style={{ display: "flex", gap: 10 }}>
                {["Cuenta personal", "Cuenta de empresa"].map((x, i) => (
                  <span key={x} style={{ flex: 1, padding: "14px 12px", borderRadius: 12, border: `2px solid ${(i === 0 && step === 0) || (i === 1 && step === 1) ? WISE_INK : "#ddd"}`, fontWeight: 700, textAlign: "center" }}>
                    {x}
                  </span>
                ))}
              </div>
              <div style={{ padding: "12px 14px", borderRadius: 12, border: "1px solid #ddd", fontSize: 14 }}>{typed("irene@ejemplo.com", t, 1200, 14)}</div>
              <span style={{ padding: "12px 14px", borderRadius: 999, background: WISE, color: WISE_INK, fontWeight: 800, textAlign: "center" }}>Continuar</span>
              <div style={{ display: "flex", gap: 8, fontSize: 13, color: "#555" }}>
                {["Email", "Teléfono", "Documento de identidad", "Selfie"].map((x, i) => (
                  <span key={x} style={{ display: "flex", alignItems: "center", gap: 4, opacity: inn(t, 3000 + i * 600, 300) }}>
                    <b style={{ color: OK }}>✓</b> {x}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <WiseShell active={step === 3 ? "Datos de cuenta" : "Inicio"}>
            <b style={{ fontSize: 24 }}>Tus saldos</b>
            <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
              <Balance cur="EUR" flag="🇪🇺" amount="0,00 EUR" />
              {t >= 13000 && <Balance cur="USD" flag="🇺🇸" amount="0,00 USD" on style={pop(inn(t, 13000, 400))} />}
              <div style={{ width: 200, padding: 16, borderRadius: 16, border: "2px dashed #c9d3c0", display: "grid", placeItems: "center", fontWeight: 800, color: WISE_INK, ...ring(t >= 11500 && t < 13000) }}>＋ Abrir un saldo</div>
            </div>
            {t >= 11800 && t < 13200 && (
              <div style={{ ...panel, left: 420, top: 160, width: 300, padding: 16, ...pop(inn(t, 11800, 300)) }}>
                <div style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid #ddd" }}>⌕ dólar</div>
                <div style={{ padding: "10px", marginTop: 6, borderRadius: 8, background: "#f2f5ef", fontWeight: 700 }}>🇺🇸 USD · Dólar estadounidense</div>
              </div>
            )}
            {step === 3 && (
              <div style={{ marginTop: 22, padding: 18, borderRadius: 16, border: "1px solid #e1e6dc", width: 620, ...rise(inn(t, 16500, 400), 10) }}>
                <b style={{ fontSize: 17 }}>Saldo en USD › Datos de la cuenta</b>
                <p style={{ margin: "6px 0 0", fontSize: 14, color: "#454745" }}>Recibe dólares como si tuvieras una cuenta en Estados Unidos: para transferencias locales (ACH) y wires.</p>
              </div>
            )}
          </WiseShell>
        )}
      </AppWindow>
      <Rule t={t} at={6000} until={11300} label="¿Personal o empresa?" style={{ left: "auto", right: 90, bottom: 110 }}>
        Para empezar como autónoma basta la personal. La de empresa añade funciones de facturación.
      </Rule>
      <Cursor t={t} path={[[11000, [700, 500]], [11400, [575, 175]], [12300, [560, 290]], [16200, [300, 300]]]} clicks={[11500, 12500, 16500]} />
    </div>
  );
}

// ── 09 · Los datos en USD ────────────────────────────────
function WiseDatos({ t }: SceneProps) {
  const rows: [string, string, number, string?][] = [
    ["Titular de la cuenta", "Irene Sanz Ortega", 600],
    ["Número de cuenta", "[número de cuenta]", 1200],
    ["Routing number (ACH)", "[9 dígitos · ACH]", 5000, "ach"],
    ["Routing number (wire)", "[9 dígitos · wire]", 10500, "wire"],
    ["Tipo de cuenta", "Checking", 1800],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={760} h={600} url="wise.com · Datos de la cuenta · USD" style={rise(inn(t, 0, 600), 30)}>
        <WiseShell active="Datos de cuenta">
          <b style={{ fontSize: 22 }}>🇺🇸 Datos de tu cuenta en USD</b>
          <div style={{ display: "flex", gap: 8, margin: "12px 0" }}>
            <span style={{ padding: "6px 14px", borderRadius: 999, background: WISE_INK, color: "#fff", fontWeight: 700 }}>Desde EE. UU.</span>
            <span style={{ padding: "6px 14px", borderRadius: 999, border: "1px solid #ccc", fontWeight: 600 }}>Internacional (SWIFT)</span>
          </div>
          <div style={{ display: "grid", gap: 8 }}>
            {rows.map(([k, v, at, kind]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px", borderRadius: 12, background: "#f7f8f5", opacity: inn(t, at, 300), boxShadow: (kind === "ach" && t >= 5000 && t < 10500) || (kind === "wire" && t >= 10500 && t < 15500) ? "0 0 0 3px #ffb547" : undefined }}>
                <span style={{ color: "#555" }}>{k}</span>
                <b style={{ fontFamily: "ui-monospace, Menlo, monospace" }}>{v}</b>
              </div>
            ))}
          </div>
          <span style={{ display: "inline-block", marginTop: 14, padding: "9px 16px", borderRadius: 999, background: WISE, fontWeight: 800 }}>Copiar datos</span>
          <small style={{ display: "block", marginTop: 10, color: MUTED }}>Datos de ejemplo: los tuyos salen en tu cuenta.</small>
        </WiseShell>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 90, width: 370, padding: 20, ...rise(inn(t, 5000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Recibir 4.900 USD en Wise</b>
        {[
          ["ACH (transferencia local)", "Gratis", OK, 5300],
          ["Wire o SWIFT", "6,11 USD por pago", BAD, 10800],
        ].map(([k, v, c, at]) => (
          <div key={k as string} style={{ marginTop: 12, padding: "12px 14px", borderRadius: 12, border: `2px solid ${c}`, display: "flex", justifyContent: "space-between", ...rise(inn(t, at as number, 400), 8) }}>
            <span style={{ fontSize: 14 }}>{k}</span>
            <b style={{ color: c as string }}>{v}</b>
          </div>
        ))}
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>wise.com/es/pricing/receive · 4 dic. 2026</small>
      </div>
      <div style={{ ...panel, left: 850, top: 350, width: 370, padding: 20, background: "#effaf3", ...pop(inn(t, 15500, 500)) }}>
        <small style={{ color: XL, fontWeight: 800 }}>DA LOS DATOS ACH</small>
        <div style={{ fontSize: 44, fontWeight: 800, color: XL }}>{esd(count(t, 15800, 17800, 0, 7332) / 100)} USD</div>
        <small style={{ color: MUTED }}>al año que no pagas, con un cobro al mes</small>
      </div>
      <Turn t={t} at={20000} min={4} />
    </div>
  );
}

// ── 10 · Retiradas de Deel ───────────────────────────────
const DEEL_METHODS: [string, string, string, "ok" | "warn" | "bad", number][] = [
  ["Wise", "Sin comisión de retirada de Deel", "≤ 1 día hábil", "ok", 5000],
  ["Revolut (solo USD)", "Sin comisión de retirada", "≤ 1 día hábil", "ok", 7500],
  ["Transferencia local", "Sin coste para ti · tipo de cambio si cambias de moneda", "1–5 días hábiles", "warn", 11000],
  ["PayPal (solo USD)", "2,5 % (mín. 0,25 USD)", "≤ 1 día hábil", "bad", 16500],
  ["Payoneer (solo USD)", "1 %", "≤ 1 día hábil", "bad", 18000],
  ["Tarjeta instantánea", "2 % fuera de EE. UU. (tope 15 USD) + cambio", "Al momento", "bad", 19500],
  ["SWIFT internacional", "Comisiones de intermediarios imprevisibles", "5–7 días hábiles", "bad", 21500],
];

function DeelRetirada({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={24} w={1160} h={620} url="app.deel.com · Retiradas" style={rise(inn(t, 0, 600), 30)}>
        <DeelShell>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div>
              <small style={{ color: MUTED }}>Saldo disponible</small>
              <div style={{ fontSize: 34, fontWeight: 800 }}>{es(count(t, 600, 2600, 0, 4900))},00 USD</div>
            </div>
            <span style={{ marginLeft: "auto", padding: "9px 18px", borderRadius: 10, background: DEEL, color: "#fff", fontWeight: 700 }}>Retirar</span>
          </div>
          <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "220px 1fr 160px", border: `1px solid ${LINE}`, borderRadius: 12, overflow: "hidden", background: "#fff" }}>
            {["Método", "Coste para ti", "Plazo"].map((h) => (
              <span key={h} style={{ padding: "9px 12px", fontWeight: 800, background: "#f2f4f9", fontSize: 12.5 }}>
                {h}
              </span>
            ))}
            {DEEL_METHODS.map(([m, c, p, tone, at]) => {
              const o = inn(t, at, 300);
              const cell: CSSProperties = { padding: "10px 12px", borderTop: `1px solid ${LINE}`, opacity: o, fontSize: 13.5 };
              return (
                <div key={m} style={{ display: "contents" }}>
                  <b style={cell}>{m}</b>
                  <span style={cell}>
                    <Tag tone={tone}>{c}</Tag>
                  </span>
                  <span style={{ ...cell, color: MUTED }}>{p}</span>
                </div>
              );
            })}
          </div>
          <small style={{ display: "block", marginTop: 10, color: MUTED }}>Fuente: Deel, «contractor payment withdrawal options», actualizado el 22 jul. 2026. Comprueba siempre tu pantalla de retirada.</small>
        </DeelShell>
      </AppWindow>
    </div>
  );
}

// ── 11 · Deel → Wise en USD ──────────────────────────────
function DeelWise({ t }: SceneProps) {
  const sel = t >= 6000;
  const preferred = t >= 10000;
  const auto = t >= 15500;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={24} w={1160} h={620} url="app.deel.com · Retiradas · Añadir método" style={rise(inn(t, 0, 600), 30)}>
        <DeelShell>
          <b style={{ fontSize: 22 }}>Métodos de retirada</b>
          <div style={{ display: "flex", gap: 16, marginTop: 16 }}>
            <div style={{ width: 430, padding: 18, borderRadius: 14, background: "#fff", border: `1px solid ${LINE}`, ...rise(inn(t, 4500, 400), 10) }}>
              <small style={{ color: MUTED }}>Añadir método</small>
              <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
                {[
                  ["wise", "Wise"],
                  ["revolut", "Revolut"],
                  ["bank", "Transferencia bancaria"],
                ].map(([k, n], i) => (
                  <div key={n} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, border: `2px solid ${sel && i === 0 ? DEEL : LINE}` }}>
                    <Glyph k={k as "wise"} size={28} />
                    <b>{n}</b>
                    {sel && i === 0 && <Tag tone="info" style={{ marginLeft: "auto" }}>Seleccionado</Tag>}
                  </div>
                ))}
              </div>
              {sel && (
                <div style={{ marginTop: 12, display: "grid", gap: 8, ...rise(inn(t, 6500, 400), 8) }}>
                  <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", borderRadius: 10, background: "#f6f7fb" }}>
                    <span>Moneda</span>
                    <b>{t >= 7500 ? "USD · dólar" : "Elige…"}</b>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 12px", borderRadius: 10, background: "#f6f7fb" }}>
                    <span>Titular</span>
                    <b>Irene Sanz Ortega</b>
                  </div>
                </div>
              )}
            </div>
            <div style={{ flex: 1, display: "grid", gap: 12, alignContent: "start" }}>
              {t >= 9500 && (
                <div style={{ padding: 16, borderRadius: 14, background: "#fff", border: `2px solid ${preferred ? OK : LINE}`, display: "flex", alignItems: "center", gap: 12, ...pop(inn(t, 9500, 400)) }}>
                  <Glyph k="wise" size={34} />
                  <span style={{ flex: 1 }}>
                    <b>Wise · USD</b>
                    <br />
                    <small style={{ color: MUTED }}>Cuenta a tu nombre · sin comisión de retirada</small>
                  </span>
                  {preferred && <Tag tone="ok">★ Preferido</Tag>}
                </div>
              )}
              {t >= 13500 && (
                <div style={{ padding: 16, borderRadius: 14, background: "#fff", border: `1px solid ${LINE}`, display: "flex", alignItems: "center", gap: 12, ...rise(inn(t, 13500, 400), 8) }}>
                  <span style={{ flex: 1 }}>
                    <b>Retirada automática</b>
                    <br />
                    <small style={{ color: MUTED }}>Envía cada pago al método preferido al llegar</small>
                  </span>
                  <span style={{ width: 46, height: 26, borderRadius: 13, background: auto ? OK : "#c9c6d6", position: "relative" }}>
                    <i style={{ position: "absolute", top: 3, left: auto ? 23 : 3, width: 20, height: 20, borderRadius: "50%", background: "#fff" }} />
                  </span>
                </div>
              )}
            </div>
          </div>
        </DeelShell>
      </AppWindow>
      <Rule t={t} at={4500} until={9800} label="Ojo" style={{ left: "auto", right: 80, bottom: 110 }}>
        La cuenta de retirada tiene que estar a tu nombre: Deel no envía a cuentas de terceros.
      </Rule>
      <Cursor t={t} path={[[4800, [700, 520]], [5800, [420, 220]], [9800, [1100, 220]], [15000, [1130, 330]]]} clicks={[6000, 10000, 15500]} />
      <Turn t={t} at={18000} min={3} />
    </div>
  );
}

// ── 12 · Revolut ─────────────────────────────────────────
function Revolut({ t }: SceneProps) {
  const used = Math.min(IDEAL, (IDEAL * prog(t, 1000, 9000)));
  const free = Math.min(used, 1000);
  const over = Math.max(0, used - 1000);
  return (
    <div className="axr-vs axr-vs--dark">
      <div style={{ ...panel, left: 60, top: 50, width: 700, height: 290, padding: 24, ...rise(inn(t, 0, 600), 20) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Glyph k="revolut" size={32} />
          <b style={{ fontSize: 20 }}>Plan Estándar · cambio de divisas este mes</b>
        </div>
        <div style={{ position: "relative", height: 40, borderRadius: 10, background: "#f1f0f6", marginTop: 22, overflow: "hidden" }}>
          <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(free / IDEAL) * 100}%`, background: OK }} />
          <i style={{ position: "absolute", left: `${(1000 / IDEAL) * 100}%`, top: 0, bottom: 0, width: `${(over / IDEAL) * 100}%`, background: BAD }} />
          <span style={{ position: "absolute", left: `${(1000 / IDEAL) * 100}%`, top: -2, bottom: -2, width: 3, background: INK }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: MUTED, marginTop: 6 }}>
          <span>0 €</span>
          <span style={{ marginLeft: `${(1000 / IDEAL) * 100 - 8}%` }}>1.000 € · límite</span>
          <span style={{ marginLeft: "auto" }}>{es(IDEAL)} €</span>
        </div>
        <div style={{ display: "flex", gap: 20, marginTop: 18, fontSize: 16 }}>
          <span>
            Sin comisión: <b style={{ color: OK }}>{es(free)} €</b>
          </span>
          <span style={{ opacity: inn(t, 5500, 300) }}>
            Al 1 %: <b style={{ color: BAD }}>{es(over)} €</b> → <b style={{ color: BAD }}>{esd(over * 0.01)} €</b>
          </span>
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED }}>Comisiones del plan Estándar de Revolut, en vigor desde el 1 sep. 2026.</small>
      </div>
      <div style={{ ...panel, left: 790, top: 50, width: 430, height: 290, padding: 24, ...rise(inn(t, 11000, 500), 20) }}>
        <b style={{ fontSize: 18 }}>Fin de semana: +1 %</b>
        {[
          ["Nueva York", "vie. 17:00 → dom. 18:00"],
          ["España", "vie. 23:00 → lun. 00:00"],
        ].map(([k, v], i) => (
          <div key={k} style={{ marginTop: 14, padding: "12px 14px", borderRadius: 12, background: i ? "#fdecea" : "#f6f5fb", display: "flex", justifyContent: "space-between", fontSize: 15, ...rise(inn(t, 11500 + i * 1500, 400), 8) }}>
            <span>{k}</span>
            <b style={{ color: i ? BAD : INK }}>{v}</b>
          </div>
        ))}
        <small style={{ display: "block", marginTop: 12, color: MUTED, lineHeight: 1.4 }}>Convierte de lunes a viernes, antes de las 23:00.</small>
      </div>
      <div style={{ position: "absolute", left: 60, top: 370, width: 1160, display: "flex", gap: 16 }}>
        {[
          ["Estándar", "Gratis", "1.000 €/mes · luego 1 %"],
          ["Plus", "3,99 €/mes", "3.000 €/mes · luego 0,5 %"],
          ["Premium", "9,99 €/mes", "Sin límite de cambio"],
          ["Metal", "15,99 €/mes", "Sin límite de cambio (Ultra, también)"],
        ].map(([k, p, l], i) => (
          <div key={k} style={{ ...panel, position: "relative", flex: 1, padding: 20, ...pop(inn(t, 16500 + i * 300, 400)), ...ring(k === "Premium" && t > 18500) }}>
            <b style={{ fontSize: 19 }}>{k}</b>
            <div style={{ fontSize: 15, color: VIOLET, fontWeight: 800, marginTop: 4 }}>{p}</div>
            <div style={{ fontSize: 14, marginTop: 8 }}>{l}</div>
          </div>
        ))}
      </div>
      <small style={{ position: "absolute", left: 60, bottom: 30, color: "#b9b2ff", fontSize: 13 }}>Precios publicados por Revolut para España, 4 dic. 2026. El tipo de Revolut es el suyo: compáralo con el tipo medio.</small>
    </div>
  );
}

// ── 13 · La calculadora ──────────────────────────────────
const CALC_TABS = ["Instrucciones", "Tarifas", "Calculadora", "Registro", "Trimestres", "Fuentes"];

function Calculadora({ t }: SceneProps) {
  const ranked = [...ROUTES].sort((a, b) => (a.cost ?? 1e9) - (b.cost ?? 1e9));
  const appear: Record<string, number> = { wise: 6500, wire: 8500, standard: 11500, payoneer: 13500, premium: 16500, plus: 18000, bank: 19500 };
  const sorted = t >= 21500;
  const order = sorted ? ranked : ROUTES.slice().sort((a, b) => appear[a.key] - appear[b.key]);
  const sel = t < 6500 ? "C6" : t < 21500 ? "E12" : "G12";
  const fx = t < 6500 ? "=C4*C5" : t < 21500 ? "=$C$6-D12" : "=RANK(E12,$E$10:$E$16,1)";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={40} y={24} w={1200} h={620} url="calculadora-cobros-multidivisa.xlsx · Calculadora" style={rise(inn(t, 0, 600), 30)}>
        <SheetShell tabs={CALC_TABS} active="Calculadora" cell={sel} formula={fx} file="calculadora-cobros-multidivisa.xlsx">
          <div style={{ padding: "10px 14px", display: "flex", gap: 18, fontSize: 13.5 }}>
            {[
              ["Importe (USD)", "4.900"],
              ["Tipo medio (EUR/USD)", "0,9262"],
              ["Al tipo medio (EUR)", esd(IDEAL)],
            ].map(([k, v], i) => (
              <span key={k} style={{ display: "flex", gap: 8, alignItems: "center" }}>
                {k}
                <b style={{ padding: "4px 10px", borderRadius: 4, background: i < 2 ? INPUT_BG : CALC_BG, boxShadow: i === 2 && t < 6500 ? "inset 0 0 0 2px #107c41" : undefined }}>{t > 600 + i * 900 ? v : ""}</b>
              </span>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "300px 1fr 150px 120px 120px 90px", fontSize: 13, margin: "0 14px", border: `1px solid ${LINE}` }}>
            {["Ruta", "Cómo", "Recibes (EUR)", "Coste/cobro", "Coste/año", "Puesto"].map((h) => (
              <span key={h} style={{ padding: "8px 10px", fontWeight: 800, background: "#f7f6fb", color: MUTED, borderBottom: `1px solid ${LINE}` }}>
                {h}
              </span>
            ))}
            {order.map((r) => {
              const at = appear[r.key];
              const o = inn(t, at, 300);
              const pos = ranked.indexOf(r) + 1;
              const best = sorted && pos === 1;
              const cell: CSSProperties = { padding: "9px 10px", borderBottom: `1px solid ${LINE}`, opacity: o, background: best ? "#effaf3" : r.cost === null ? "#fffaf0" : undefined, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" };
              return (
                <div key={r.key} style={{ display: "contents" }}>
                  <b style={cell}>{r.name}</b>
                  <span style={{ ...cell, color: MUTED }}>{r.how}</span>
                  <span style={{ ...cell, textAlign: "right" }}>{r.eur === null ? "tus datos" : esd(r.eur)}</span>
                  <b style={{ ...cell, textAlign: "right", color: r.cost === null ? MUTED : (r.cost as number) > 30 ? BAD : INK }}>{r.cost === null ? "—" : `${esd(r.cost)} €`}</b>
                  <span style={{ ...cell, textAlign: "right" }}>{r.cost === null ? "—" : `${es((r.cost as number) * 12)} €`}</span>
                  <span style={{ ...cell, textAlign: "center", fontWeight: 800, color: best ? XL : INK }}>{sorted && r.cost !== null ? pos : ""}</span>
                </div>
              );
            })}
          </div>
          <div style={{ margin: "10px 14px", fontSize: 12, color: MUTED }}>Revolut: si conviertes entre semana y su tipo coincide con el medio (pon su margen en «Margen del tipo»). Las cuotas de plan cuentan entera como coste.</div>
        </SheetShell>
      </AppWindow>
      <Turn t={t} at={23500} min={7} />
    </div>
  );
}

// ── 14 · Cuota fija o porcentaje ─────────────────────────
function ConvertirCuando({ t }: SceneProps) {
  const pts = [1000, 2000, 3000, 4000, 5000, 6000];
  const X = (u: number) => 110 + ((u - 1000) / 5000) * 560;
  const Y = (e: number) => 330 - (e / 20) * 260;
  const wise = (u: number) => u * MID * 0.0031;
  const p = prog(t, 4500, 9500);
  const be = 9.99 / (MID * 0.0031);
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 40, width: 760, height: 470, padding: 22, ...rise(inn(t, 0, 600), 20) }}>
        <b style={{ fontSize: 19 }}>Coste de convertir al mes (€) según lo que cobras (USD)</b>
        <svg width="716" height="390" viewBox="0 0 716 390" style={{ marginTop: 8 }} aria-hidden>
          {[0, 5, 10, 15, 20].map((e) => (
            <g key={e}>
              <path d={`M110 ${Y(e)}H690`} stroke={LINE} />
              <text x={100} y={Y(e) + 4} textAnchor="end" fontSize="12" fill={MUTED}>
                {e} €
              </text>
            </g>
          ))}
          {pts.map((u) => (
            <text key={u} x={X(u)} y={356} textAnchor="middle" fontSize="12" fill={MUTED}>
              {es(u)}
            </text>
          ))}
          <path d={`M${X(1000)} ${Y(9.99)}H${X(1000 + 5000 * p)}`} stroke={VIOLET} strokeWidth="4" />
          <path d={`M${X(1000)} ${Y(wise(1000))}L${X(1000 + 5000 * p)} ${Y(wise(1000 + 5000 * p))}`} stroke={OK} strokeWidth="4" />
          {p >= 1 && (
            <g style={pop(inn(t, 9500, 500))}>
              <circle cx={X(be)} cy={Y(9.99)} r="8" fill="#ffb547" stroke={INK} strokeWidth="2" />
              <path d={`M${X(be)} ${Y(9.99)}V330`} stroke="#ffb547" strokeDasharray="5 5" strokeWidth="2" />
              <text x={X(be)} y={Y(9.99) - 16} textAnchor="middle" fontSize="15" fontWeight="800" fill={INK}>
                ≈ {es(be)} USD/mes
              </text>
            </g>
          )}
          <text x={X(5900)} y={Y(9.99) - 10} textAnchor="end" fontSize="13" fontWeight="700" fill={VIOLET}>
            Cuota fija 9,99 €
          </text>
          <text x={X(5900)} y={Y(wise(5900)) + 22} textAnchor="end" fontSize="13" fontWeight="700" fill={OK}>
            Wise ≈0,31 %
          </text>
          <circle cx={X(4900)} cy={Y(wise(4900))} r={p >= 0.8 ? 6 : 0} fill={OK} />
        </svg>
      </div>
      <div style={{ ...panel, left: 850, top: 40, width: 370, padding: 20, ...rise(inn(t, 11500, 500), 16) }}>
        <Tag tone="warn">Compara el tipo, no solo la cuota</Tag>
        <p style={{ margin: "10px 0 0", fontSize: 14.5, lineHeight: 1.45 }}>Revolut usa su propio tipo de cambio. Si es un 0,2 % peor que el medio, en 4.900 USD son unos 9 € más al mes.</p>
      </div>
      <div style={{ ...panel, left: 850, top: 250, width: 370, padding: 20, ...rise(inn(t, 16500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Alerta del tipo de cambio</b>
        <div style={{ marginTop: 10, padding: "10px 12px", borderRadius: 10, background: "#f2f5ef", fontSize: 14 }}>
          Avísame cuando 1 USD ≥ <b>0,9300 EUR</b>
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED }}>Wise › Alertas del tipo de cambio. Convierte con un plan, no por impulso.</small>
      </div>
    </div>
  );
}

// ── 15 · La factura ──────────────────────────────────────
function Factura({ t }: SceneProps) {
  const eu = t >= 11000;
  const ecb = t >= 16500;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 30, width: 720, height: 610, padding: "26px 32px", borderRadius: 8, fontSize: 13, ...rise(inn(t, 0, 600), 20) }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span>
            <b style={{ fontSize: 15 }}>Irene Sanz Ortega</b>
            <br />
            NIF [12345678Z] · NIF-IVA ES[12345678Z]
            <br />
            Valencia, España
          </span>
          <span style={{ textAlign: "right" }}>
            <b style={{ fontSize: 22, color: VIOLET }}>FACTURA / INVOICE</b>
            <br />
            Nº <b>{eu ? "2027-002" : "2027-001"}</b> · 31/01/2027
          </span>
        </div>
        <div style={{ marginTop: 16, padding: "10px 12px", borderRadius: 8, background: "#f6f5fb" }}>
          <small style={{ color: MUTED }}>Cliente / Bill to</small>
          <br />
          {eu ? (
            <>
              <b>Nordvik Studio AB</b> · Estocolmo, Suecia · VAT <b style={{ background: t < 14000 ? "#fff4dc" : undefined }}>SE[número]01</b>
            </>
          ) : (
            <>
              <b>Lumora Health Inc.</b> · Wilmington, Delaware, EE. UU. · EIN [xx-xxxxxxx]
            </>
          )}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 160px", marginTop: 16, borderTop: `2px solid ${INK}` }}>
          <span style={{ padding: "10px 0", borderBottom: `1px solid ${LINE}` }}>{eu ? "Diseño de producto – enero 2027 / Product design – January 2027" : "Product design services – January 2027"}</span>
          <b style={{ padding: "10px 0", textAlign: "right", borderBottom: `1px solid ${LINE}` }}>{eu ? "1.200,00 EUR" : "4.900,00 USD"}</b>
          <span style={{ padding: "8px 0" }}>IVA / VAT</span>
          <b style={{ padding: "8px 0", textAlign: "right" }}>0,00</b>
          <span style={{ padding: "8px 0", fontSize: 15, fontWeight: 800 }}>Total</span>
          <b style={{ padding: "8px 0", textAlign: "right", fontSize: 18 }}>{eu ? "1.200,00 EUR" : "4.900,00 USD"}</b>
        </div>
        {!eu && ecb && (
          <div style={{ marginTop: 6, padding: "8px 12px", borderRadius: 8, background: "#ecebff", ...rise(inn(t, 16500, 400), 6) }}>
            Contravalor: 4.900,00 USD × [tipo BCE del 31/01/2027] = [importe] EUR
          </div>
        )}
        <div style={{ marginTop: 14, padding: "12px 14px", borderRadius: 10, background: "#fff4dc", fontWeight: 600, lineHeight: 1.45, ...ring(t >= 5000 && t < 16500) }}>
          {eu ? "Inversión del sujeto pasivo – art. 196 Directiva 2006/112/CE / Reverse charge" : "Operación no sujeta a IVA por aplicación de las reglas de localización (art. 69 Ley 37/1992) / Not subject to Spanish VAT"}
        </div>
        <div style={{ marginTop: 14, fontSize: 12.5, color: "#3d3950" }}>
          <b>Pago / Payment:</b> {eu ? "SEPA · IBAN [tu IBAN en EUR]" : "ACH · [titular] · routing [9 dígitos] · cuenta [número]"} · Vencimiento / Due: 15/02/2027
        </div>
        <small style={{ display: "block", marginTop: 12, color: MUTED }}>Ejemplo inventado. Confirma las menciones con tu gestoría.</small>
      </div>
      <div style={{ ...panel, left: 810, top: 90, width: 410, padding: 20, ...rise(inn(t, 1500, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Qué cambia según el cliente</b>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12, fontSize: 13 }}>
          {[
            ["Empresa de EE. UU.", "Sin IVA · no sujeta (art. 69 LIVA) · casilla 120 del 303", !eu],
            ["Empresa de la UE", "Sin IVA · inversión del sujeto pasivo · casilla 59 + modelo 349 · ROI", eu],
          ].map(([k, v, on]) => (
            <div key={k as string} style={{ padding: 12, borderRadius: 12, border: `2px solid ${on ? VIOLET : LINE}`, background: on ? "#f4f2ff" : "#fff" }}>
              <b>{k}</b>
              <div style={{ marginTop: 4, lineHeight: 1.4 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
      <Rule t={t} at={11000} until={16300} label="Antes de facturar a la UE" style={{ left: 810, top: 360, bottom: "auto", maxWidth: 410 }}>
        Comprueba el NIF-IVA del cliente en VIES (Comisión Europea) y guarda la captura.
      </Rule>
      <Turn t={t} at={18500} min={5} />
    </div>
  );
}

// ── 16 · Casillas del 303 y el 349 ───────────────────────
function IvaCasillas({ t }: SceneProps) {
  const boxes: { n: string; k: string; v: string; at: number; who: string }[] = [
    { n: "120", k: "Operaciones no sujetas por reglas de localización", v: "[3 × contravalor de 4.900 USD]", at: 4500, who: "Lumora · EE. UU." },
    { n: "59", k: "Entregas intracomunitarias de bienes y servicios", v: "3.600,00", at: 10000, who: "Nordvik · Suecia" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={760} h={600} url="sede.agenciatributaria.gob.es · Modelo 303 · 1T 2027" style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: 22, fontSize: 13 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, paddingBottom: 12, borderBottom: "3px solid #a4372a" }}>
            <Glyph k="aeat" size={30} />
            <b style={{ fontSize: 17 }}>Modelo 303 · IVA · Autoliquidación</b>
            <Tag tone="mute" style={{ marginLeft: "auto" }}>Ejercicio 2027 · 1T</Tag>
          </div>
          <div style={{ marginTop: 12, color: MUTED }}>Información adicional</div>
          {boxes.map((b) => (
            <div key={b.n} style={{ display: "grid", gridTemplateColumns: "60px 1fr 220px", alignItems: "center", gap: 10, marginTop: 12, padding: "12px", borderRadius: 10, border: `1px solid ${LINE}`, opacity: t >= b.at - 300 ? 1 : 0.35, boxShadow: t >= b.at && t < b.at + 5500 ? "0 0 0 3px #ffb547" : undefined }}>
              <b style={{ fontSize: 18, color: "#a4372a" }}>[{b.n}]</b>
              <span>
                {b.k}
                <br />
                <small style={{ color: MUTED }}>{b.who}</small>
              </span>
              <b style={{ padding: "8px 10px", borderRadius: 6, background: t >= b.at ? INPUT_BG : "#f6f6f8", textAlign: "right", fontFamily: "ui-monospace, Menlo, monospace", fontSize: 12 }}>{t >= b.at ? b.v : ""}</b>
            </div>
          ))}
          <div style={{ marginTop: 18, padding: 12, borderRadius: 10, background: "#f6f5fb", lineHeight: 1.5 }}>
            <b>Base del modelo 130 (1T):</b> ingresos del trimestre − gastos deducibles. Pago: 20 % del rendimiento neto acumulado, menos lo ya pagado.
          </div>
          <small style={{ display: "block", marginTop: 12, color: MUTED }}>Casillas según las instrucciones oficiales del modelo 303 (AEAT). Ejemplo inventado e informativo.</small>
        </div>
      </AppWindow>
      <div style={{ ...panel, left: 850, top: 60, width: 370, padding: 20, ...rise(inn(t, 10000, 500), 16) }}>
        <b style={{ fontSize: 16 }}>Modelo 349 · operaciones intracomunitarias</b>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "6px 12px", marginTop: 10, fontSize: 13.5 }}>
          <span>NIF-IVA</span>
          <b>SE[número]01</b>
          <span>Clave</span>
          <b>S · servicios</b>
          <span>Base</span>
          <b>3.600,00 €</b>
        </div>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Trimestral, en los mismos plazos que el 303.</small>
      </div>
      <div style={{ ...panel, left: 850, top: 310, width: 370, padding: 20, border: "2px solid #a4372a", ...pop(inn(t, 15500, 500)) }}>
        <Tag tone="bad">Requisito</Tag>
        <p style={{ margin: "10px 0 0", fontSize: 14.5, lineHeight: 1.45 }}>
          Alta en el <b>ROI</b> (Registro de Operadores Intracomunitarios) con el <b>modelo 036</b> antes de facturar sin IVA a empresas de la UE.
        </p>
      </div>
    </div>
  );
}

// ── 17 · Calendario fiscal ───────────────────────────────
const CAL: { d: string; m: number; day: number; models: string; note?: string; at: number }[] = [
  { d: "1 feb.", m: 1, day: 1, models: "4T 2026", note: "130 · 303 · 349 · 390", at: 16000 },
  { d: "31 mar.", m: 2, day: 31, models: "720", note: "si procede", at: 17000 },
  { d: "20 abr.", m: 3, day: 20, models: "1T", note: "130 · 303 · 349", at: 11000 },
  { d: "30 jun.", m: 5, day: 30, models: "Renta 2026", note: "fecha habitual: confírmala", at: 17800 },
  { d: "20 jul.", m: 6, day: 20, models: "2T", note: "130 · 303 · 349", at: 12000 },
  { d: "20 oct.", m: 9, day: 20, models: "3T", note: "130 · 303 · 349", at: 13000 },
];
const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

function Calendario({ t }: SceneProps) {
  const imported = t >= 20500;
  return (
    <div className="axr-vs axr-vs--soft">
      <div style={{ ...panel, left: 60, top: 84, width: 1160, height: 180, padding: 20, ...rise(inn(t, 0, 600), 20) }}>
        <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
          <div style={{ flex: 1 }}>
            <Tag tone="bad">Sin retención de IRPF</Tag>
            <p style={{ margin: "10px 0 0", fontSize: 17, lineHeight: 1.45 }}>Lumora y Nordvik no tienen establecimiento en España: no te retienen. Te toca el <b>modelo 130</b> cada trimestre.</p>
          </div>
          <div style={{ width: 420, padding: 16, borderRadius: 14, background: "#f6f5fb", fontSize: 15, ...rise(inn(t, 5500, 400), 8) }}>
            <b>Modelo 130</b> = 20 % × rendimiento neto acumulado del año − pagos de trimestres anteriores
            <small style={{ display: "block", marginTop: 6, color: MUTED }}>Fuera solo si el 70 % o más de tus ingresos del año anterior tuvo retención (AEAT).</small>
          </div>
        </div>
      </div>
      <div style={{ ...panel, left: 60, top: 280, width: 1160, height: 250, padding: "20px 26px", ...rise(inn(t, 10500, 500), 20) }}>
        <b style={{ fontSize: 17 }}>2027 · persona autónoma con clientes extranjeros</b>
        <div style={{ position: "relative", height: 150, marginTop: 10 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 60, height: 4, background: LINE, borderRadius: 2 }} />
          {MONTHS.map((m, i) => (
            <span key={m} style={{ position: "absolute", left: `${(i / 12) * 100}%`, top: 72, fontSize: 12, color: MUTED }}>
              {m}
            </span>
          ))}
          {CAL.map((c, i) => {
            const x = ((c.m + c.day / 31) / 12) * 100;
            const up = i % 2 === 0;
            return (
              <div key={c.d} style={{ position: "absolute", left: `${x}%`, top: up ? 0 : 92, width: 0, display: "flex", justifyContent: "center" }}>
                <div style={{ textAlign: "center", flex: "none", ...pop(inn(t, c.at, 400)) }}>
                {!up && <i style={{ display: "block", width: 2, height: 26, margin: "-30px auto 4px", background: "#ffb547" }} />}
                <b style={{ display: "block", padding: "3px 10px", borderRadius: 999, background: c.models === "720" ? "#fdecea" : "#fff4dc", fontSize: 12.5, whiteSpace: "nowrap" }}>
                  {c.d} · {c.models}
                </b>
                <small style={{ color: MUTED, whiteSpace: "nowrap", fontSize: 11 }}>{c.note}</small>
                {up && <i style={{ display: "block", width: 2, height: 16, margin: "2px auto 0", background: "#ffb547" }} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ ...panel, left: 60, top: 548, width: 760, height: 100, padding: "16px 20px", display: "flex", alignItems: "center", gap: 14, ...rise(inn(t, 20500, 500), 14) }}>
        <Glyph k="calendar" size={40} />
        <span style={{ flex: 1, fontSize: 14 }}>
          <b>Google Calendar › Configuración › Importar y exportar › Importar</b>
          <br />
          <span style={{ color: MUTED }}>calendario-fiscal-2027.ics → calendario «Impuestos» · aviso 5 días antes</span>
        </span>
        {imported && <Tag tone="ok" style={{ ...pop(inn(t, 22500, 400)) }}>✓ 16 eventos importados</Tag>}
      </div>
      <Rule t={t} at={16000} until={20300} label="Día inhábil" style={{ left: 850, top: 552, bottom: "auto", maxWidth: 370 }}>
        Si el último día cae en sábado, domingo o festivo, pasa al siguiente hábil.
      </Rule>
      <Turn t={t} at={23000} min={5} />
    </div>
  );
}

// ── 18 · Modelo 720 ──────────────────────────────────────
function Modelo720({ t }: SceneProps) {
  const ibans: [string, string, boolean, number][] = [
    ["ES12 3456 7890 …", "España", false, 10000],
    ["BE68 5390 0754 …", "Bélgica · en el extranjero", true, 11000],
    ["LT12 1000 0111 …", "Lituania · en el extranjero", true, 12000],
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        El modelo <em>720</em>: el que casi nadie cuenta
      </h2>
      <div style={{ ...panel, left: 90, top: 170, width: 520, height: 380, padding: 26, ...rise(inn(t, 3500, 500), 20) }}>
        <b style={{ fontSize: 20 }}>Cuentas fuera de España</b>
        <div style={{ position: "relative", height: 40, borderRadius: 10, background: "#f1f0f6", marginTop: 20, overflow: "hidden" }}>
          <i style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${Math.min(100, 70 * prog(t, 4000, 8000) + 40 * prog(t, 8000, 9500))}%`, background: t > 8500 ? BAD : VIOLET }} />
          <span style={{ position: "absolute", left: "90%", top: 0, bottom: 0, width: 3, background: INK }} />
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", fontSize: 13, color: MUTED, marginTop: 6 }}>50.000 € · umbral</div>
        <p style={{ margin: "18px 0 0", fontSize: 16, lineHeight: 1.5 }}>Si el saldo a 31 de diciembre, o el saldo medio del último trimestre, de tus cuentas en el extranjero supera <b>50.000 €</b> en conjunto, se presenta el modelo 720 del <b>1 de enero al 31 de marzo</b>.</p>
        <small style={{ display: "block", marginTop: 10, color: MUTED }}>Ficha oficial: sede.agenciatributaria.gob.es (modelo 720). Informativo.</small>
      </div>
      <div style={{ ...panel, left: 640, top: 170, width: 550, height: 380, padding: 26, ...rise(inn(t, 10000, 500), 20) }}>
        <b style={{ fontSize: 20 }}>Mira las dos primeras letras de tu IBAN</b>
        <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
          {ibans.map(([i, p, ext, at]) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 12, background: ext ? "#fdecea" : "#effaf3", ...rise(inn(t, at, 400), 8) }}>
              <b style={{ fontFamily: "ui-monospace, Menlo, monospace", fontSize: 17 }}>{i}</b>
              <span style={{ marginLeft: "auto", fontWeight: 700, color: ext ? BAD : OK }}>{p}</span>
            </div>
          ))}
        </div>
        <p style={{ margin: "16px 0 0", fontSize: 14.5, color: "#3d3950", lineHeight: 1.45 }}>IBAN de ejemplo. El país lo dice el IBAN de cada cuenta en la app de tu proveedor.</p>
      </div>
    </div>
  );
}

// ── 19 · Errores ─────────────────────────────────────────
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
        { at: 3000, title: "Dar los datos SWIFT", fix: "Datos ACH", bad: <p>6,11 USD × 12</p>, good: <p>0 USD por ACH</p> },
        { at: 8000, title: "Convertir el sábado", fix: "Entre semana", bad: <p style={{ fontSize: 18 }}>+1 % en Revolut Estándar</p>, good: <p style={{ fontSize: 18 }}>Lunes a viernes, antes de las 23:00</p> },
        { at: 13000, title: "Factura sin mención", fix: "Plantilla del kit", bad: <p style={{ fontSize: 18 }}>«IVA 0 %» sin más</p>, good: <p style={{ fontSize: 16 }}>No sujeta · art. 69 LIVA</p> },
        { at: 18000, title: "Olvidar el 130", fix: "Calendario", bad: <p style={{ fontSize: 18 }}>«Nadie me retiene»</p>, good: <p style={{ fontSize: 18 }}>130 cada trimestre</p> },
      ]}
    />
  );
}

// ── 20 · Rutina mensual ──────────────────────────────────
function Rutina({ t }: SceneProps) {
  const steps: [string, string, string, number][] = [
    ["Día 1", "Factura", "Numeración correlativa, mención de IVA y contravalor en euros (BCE).", 3000],
    ["Al cobrar", "Registro", "Pestaña Registro: USD, EUR recibidos y tipo real. El coste sale solo.", 7000],
    ["Entre semana", "Convertir", "De lunes a viernes, o cuando salte tu alerta de tipo de cambio.", 11000],
    ["Cada trimestre", "Gestoría", "Pestaña Trimestres: casillas 120 y 59, y base del 130.", 15000],
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        La rutina, en <em>4 pasos</em>
      </h2>
      {steps.map(([w, k, v, at], i) => (
        <div key={k} style={{ ...panel, left: 70 + i * 290, top: 190, width: 270, height: 330, padding: 22, ...pop(inn(t, at, 500)) }}>
          <span style={{ display: "grid", placeItems: "center", width: 44, height: 44, borderRadius: 12, background: VIOLET, color: "#fff", fontWeight: 800, fontSize: 20 }}>{i + 1}</span>
          <small style={{ display: "block", marginTop: 14, color: "#b45309", fontWeight: 800 }}>{w}</small>
          <b style={{ display: "block", fontSize: 24, marginTop: 2 }}>{k}</b>
          <p style={{ margin: "10px 0 0", fontSize: 15, lineHeight: 1.45, color: "#3d3950" }}>{v}</p>
        </div>
      ))}
    </div>
  );
}

// ── 21 · Comprobación ────────────────────────────────────
function Prueba({ t }: SceneProps) {
  const items: [string, string, number][] = [
    ["Saldo en USD con datos ACH", "Email enviado al cliente y confirmado por teléfono", 0],
    ["Retirada de Deel", "Wise · USD · preferido", 4500],
    ["Ruta elegida", "Coste al año comparado en la calculadora", 8500],
    ["Factura y calendario", "Plantilla con menciones · 16 plazos en tu agenda", 12500],
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card" style={rise(inn(t, 0, 600), 24)}>
        <span className="axr-vs__card-kicker">Comprobación final</span>
        <h3>Cobros y plazos, listos</h3>
        <ul>
          {items.map(([k, v, at]) => (
            <li key={k} className={t > at + 900 ? "is-done" : undefined} style={rise(inn(t, at, 400), 8)}>
              <span className="axr-vs__check">{t > at + 900 ? "✓" : ""}</span>
              <span>
                <b>{k}</b>
                <small>{v}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <Toast t={t} at={16500} until={21800} x={470} y={620}>
        Pestaña Trimestres → a tu gestoría
      </Toast>
      <Turn t={t} at={16500} min={3} />
    </div>
  );
}

function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Tu ruta de cobro", "ACH, Deel → Wise y el coste real de cada opción"],
        ["Tu factura", "Menciones de IVA y contravalor en euros"],
        ["Tu calendario", "130, 303, 349, 390, Renta y 720 con avisos"],
      ]}
      next="Nómada digital legal: visado, seguro y fiscalidad"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  descargables: Descargables,
  "coste-real": CosteReal,
  "medio-mercado": MedioMercado,
  "wise-alta": WiseAlta,
  "wise-datos": WiseDatos,
  "deel-retirada": DeelRetirada,
  "deel-wise": DeelWise,
  revolut: Revolut,
  calculadora: Calculadora,
  "convertir-cuando": ConvertirCuando,
  factura: Factura,
  "iva-casillas": IvaCasillas,
  calendario: Calendario,
  "modelo-720": Modelo720,
  errores: Errores,
  rutina: Rutina,
  prueba: Prueba,
  cierre: Cierre,
};
