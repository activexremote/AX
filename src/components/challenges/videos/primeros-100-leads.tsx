"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Camera, Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone, window_ } from "@/components/challenges/player/anim";
import { AppWindow, CodeLines, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { ICP_EXAMPLE, SCORE_FORMULA } from "@/lib/challenges/videos/primeros-100-leads";

// ══════════════════════════════════════════════════════════
//  Challenge 06 · Consigue tus primeros 100 leads con IA
//  Las 16 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/primeros-100-leads.ts: los instantes de aquí van
//  atados a esos subtítulos, así que si se mueve uno hay que mover el otro.
//
//  Caso inventado: «Cifra», finanzas a tiempo parcial para startups de
//  software. Las personas y empresas de las tablas también son inventadas.
// ══════════════════════════════════════════════════════════

const APOLLO = "#1d1b3a";
const APOLLO_Y = "#ffd54a";
const CLAY = "#ff7a1a";
const SHEETS = "#1e8e3e";

type Lead = { n: string; c: string; co: string; web: string; emp: number; email: string; v: "Verificado" | "Arriesgado" | "No válido"; s: string; fit: number };

const LEADS: Lead[] = [
  { n: "Marta Gil", c: "CEO & Co-founder", co: "Tallo Software", web: "tallosoft.io", emp: 24, email: "marta@tallosoft.io", v: "Verificado", s: "Software de turnos para clínicas; contratando ventas en Lisboa.", fit: 5 },
  { n: "Rui Costa", c: "Founder", co: "Nimbo Data", web: "nimbodata.pt", emp: 31, email: "rui@nimbodata.pt", v: "Verificado", s: "Analítica para retail; ronda semilla anunciada este año.", fit: 5 },
  { n: "Lucía Prat", c: "Head of Finance", co: "Ondas CRM", web: "ondascrm.com", emp: 42, email: "lucia.prat@ondascrm.com", v: "Verificado", s: "CRM para inmobiliarias; abre mercado en México.", fit: 4 },
  { n: "Iñaki Sola", c: "CEO", co: "Brisa Labs", web: "brisalabs.es", emp: 15, email: "inaki@brisalabs.es", v: "Arriesgado", s: "Herramienta de encuestas para RR. HH.; 3 ofertas abiertas.", fit: 4 },
  { n: "Joana Reis", c: "Co-founder & COO", co: "Lumo Pay", web: "lumopay.pt", emp: 19, email: "joana@lumopay.pt", v: "Verificado", s: "Pagos para gimnasios; busca responsable de operaciones.", fit: 4 },
  { n: "Daniel Vera", c: "CEO", co: "Pinar Analytics", web: "pinar-analytics.com", emp: 11, email: "daniel@pinar-analytics.com", v: "Verificado", s: "Sin datos", fit: 3 },
  { n: "Sara Lobo", c: "Founder", co: "Sarga Cloud", web: "sargacloud.com", emp: 37, email: "s.lobo@sargacloud.com", v: "No válido", s: "Backups para pymes; nueva oficina en Oporto.", fit: 3 },
  { n: "Hugo Sanz", c: "Managing Partner", co: "Vértice Digital", web: "verticedigital.es", emp: 28, email: "hugo@verticedigital.es", v: "Verificado", s: "Agencia de marketing para marcas de moda.", fit: 1 },
  { n: "Ana Ruiz", c: "CFO", co: "Quanta HR", web: "quantahr.com", emp: 48, email: "ana.ruiz@quantahr.com", v: "Verificado", s: "Nóminas para startups; ya tiene CFO en plantilla.", fit: 2 },
  { n: "Pablo Mena", c: "CEO", co: "Faro Legal", web: "farolegal.app", emp: 22, email: "pablo@farolegal.app", v: "Verificado", s: "Firma electrónica para despachos; contratando producto.", fit: 4 },
];

const score = (l: Lead) => l.fit * 15 + (l.s !== "Sin datos" ? 15 : 0) + (l.v === "Verificado" ? 10 : 0);

function vTag(v: Lead["v"]) {
  return <Tag tone={v === "Verificado" ? "ok" : v === "Arriesgado" ? "warn" : "bad"}>{v}</Tag>;
}

// ── Recreación de Google Sheets ──────────────────────────
function SheetsShell({ title, cellRef, formula, children, menuOpen }: { title: string; cellRef: string; formula: ReactNode; children: ReactNode; menuOpen?: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK, fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 16px 4px" }}>
        <Glyph k="sheets" size={28} />
        <div>
          <b style={{ fontSize: 15 }}>{title}</b>
          <div style={{ display: "flex", gap: 14, color: "#444", fontSize: 12.5, marginTop: 2 }}>
            {["Archivo", "Editar", "Ver", "Insertar", "Formato", "Datos", "Herramientas", "Extensiones"].map((m) => (
              <span key={m} style={m === "Datos" && menuOpen ? { background: "#e8f0fe", borderRadius: 4, padding: "0 4px", margin: "0 -4px" } : undefined}>
                {m}
              </span>
            ))}
          </div>
        </div>
        <span style={{ marginLeft: "auto", padding: "7px 16px", borderRadius: 999, background: "#c2e7ff", fontWeight: 700, fontSize: 12.5 }}>Compartir</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "6px 12px", padding: "5px 10px", borderRadius: 999, background: "#f0f4f9", fontSize: 12.5 }}>
        <b style={{ width: 40, color: "#444" }}>{cellRef}</b>
        <span style={{ color: "#888", fontStyle: "italic" }}>fx</span>
        <span style={{ fontFamily: "ui-monospace, monospace" }}>{formula}</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 92, bottom: 0, overflow: "hidden" }}>{children}</div>
      {menuOpen}
    </div>
  );
}

const SHEET_COLS: GridCol[] = [
  { h: "A · Nombre", w: 118 },
  { h: "C · Empresa", w: 122 },
  { h: "E · Email", w: 190 },
  { h: "F · Verificado", w: 104 },
  { h: "H · Señal", w: 220 },
  { h: "I · Encaje", w: 72, align: "center" },
  { h: "J · Puntos", w: 74, align: "center" },
  { h: "K · Fuente", w: 112 },
  { h: "M · Estado", w: 96 },
];

function sheetRow(l: Lead, opts: { score?: boolean; estado?: string } = {}): ReactNode[] {
  return [
    l.n,
    l.co,
    l.email,
    vTag(l.v),
    <span key="s" style={{ color: l.s === "Sin datos" ? "#9a96ad" : INK }}>{l.s}</span>,
    l.fit,
    opts.score ? <b key="p" style={{ color: score(l) >= 70 ? SHEETS : INK }}>{score(l)}</b> : "",
    <span key="f" style={{ color: MUTED }}>Apollo + Clay · 2/12</span>,
    opts.estado ? <Tag key="e" tone="mute">{opts.estado} ▾</Tag> : "",
  ];
}

const GOOD = LEADS.filter((l) => l.v !== "No válido" && l.fit >= 3).sort((a, b) => score(b) - score(a));

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Consigue tus primeros 100 leads con IA" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [5600, [640, 360, 1]],
          [6800, [700, 300, 1.4]],
          [10400, [700, 300, 1.4]],
          [11400, [860, 300, 1.4]],
          [14600, [860, 300, 1.4]],
          [15600, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={40} w={930} h={560} url="docs.google.com/spreadsheets · Cifra · Base comercial" style={rise(inn(t, 0, 700), 40)}>
          <SheetsShell title="Cifra · Base comercial" cellRef="J2" formula={SCORE_FORMULA}>
            <Grid cols={SHEET_COLS.slice(0, 7)} rows={GOOD.map((l) => sheetRow(l, { score: true }))} t={t} at={700} every={160} numbers rowH={40} rowStyle={(i) => (i < 3 ? { background: "#eaf6ee" } : undefined)} />
            <div style={{ padding: "10px 16px", color: MUTED, fontSize: 12 }}>… 100 filas · ordenadas por puntuación</div>
          </SheetsShell>
        </AppWindow>
        <Spot t={t} at={6000} until={10600} x={545} y={164} w={220} h={250} r={8} />
        <Spot t={t} at={11000} until={14800} x={837} y={164} w={150} h={250} r={8} />
      </Camera>
      <Badge t={t} at={15500} x={1010} y={150} k="apollo" title="100 leads" sub="todos encajan en tu ICP" />
      <Badge t={t} at={16400} x={1010} y={236} k="clay" title="Emails verificados" sub="nada de rebotes" />
      <Badge t={t} at={17300} x={1010} y={322} k="sheets" title="Priorizados" sub="por quién empezar" />
    </div>
  );
}

// ── 03 · Herramientas ─────────────────────────────────────
function Herramientas({ t }: SceneProps) {
  return (
    <ToolsRow
      t={t}
      heading={
        <>
          3 herramientas · <em>0 € para empezar</em>
        </>
      }
      tools={[
        { k: "apollo", name: "Apollo", role: "Encontrar a quien decide", at: 3800, plan: "Gratis · créditos al mes" },
        { k: "clay", name: "Clay", role: "Completar y puntuar con IA", at: 7600, plan: "Gratis · créditos al mes" },
        { k: "sheets", name: "Google Sheets", role: "Tu base comercial", at: 11200 },
      ]}
    />
  );
}

// ── 04 · Cuentas ──────────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  return (
    <AccountsCard
      t={t}
      kicker="Preparación · 1 de 2"
      title="Ten estas cuentas abiertas"
      items={[
        { k: "apollo", title: "Apollo (plan Free)", detail: "Regístrate con tu email de trabajo", at: 3200 },
        { k: "clay", title: "Clay (plan Free)", detail: "Créditos mensuales para enriquecer", at: 6600 },
        { k: "google", title: "Cuenta de Google", detail: "Para Google Sheets", at: 12800 },
      ]}
      note={{
        at: 9800,
        text: (
          <>
            <b>Ojo con los créditos</b> Ver un email o enriquecer una fila gasta créditos. Úsalos sólo en quien encaje.
          </>
        ),
      }}
    />
  );
}

// ── 05 · El cliente ideal ─────────────────────────────────
function Icp({ t }: SceneProps) {
  return (
    <div className="axr-vs axr-vs--soft">
      <NoteCard t={t} title="Mi cliente ideal" sub="6 líneas · 4 minutos" rows={ICP_EXAMPLE} starts={[10000, 11300, 12500, 13300, 14600, 17000]} color={CLAY} keyWidth={250} style={{ left: 70, top: 100, width: 790 }} />
      <div style={{ ...panel, left: 900, top: 110, width: 320, padding: 22, ...rise(inn(t, 4200, 600), 20) }}>
        <small style={{ color: CLAY, fontWeight: 800, letterSpacing: ".1em", fontSize: 12 }}>CASO DE EJEMPLO (INVENTADO)</small>
        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "10px 0 8px" }}>
          <span style={{ width: 38, height: 38, borderRadius: 10, background: INK, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>C</span>
          <b style={{ fontSize: 22 }}>Cifra</b>
        </div>
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.45, color: "#3d3950" }}>Dirección financiera a tiempo parcial para startups de software. Trabaja 100 % en remoto.</p>
        <div style={{ marginTop: 14, display: "flex", gap: 6, flexWrap: "wrap" }}>
          <Tag tone="info">CFO fraccional</Tag>
          <Tag tone="info">B2B</Tag>
          <Tag tone="info">ES · PT</Tag>
        </div>
      </div>
      <div style={{ ...panel, left: 900, top: 380, width: 320, padding: 18, background: "#fdecea", boxShadow: "none", ...pop(inn(t, 17200, 500)) }}>
        <b style={{ color: "#b3261e", fontSize: 14 }}>La línea que más ahorra</b>
        <p style={{ margin: "6px 0 0", fontSize: 14, color: "#5a2420" }}>Lo que excluyes no gasta créditos ni tiempo.</p>
      </div>
      <Turn t={t} at={20500} min={4} />
    </div>
  );
}

// ── Recreación de Apollo ─────────────────────────────────
function ApolloShell({ children, side, count: n }: { children: ReactNode; side: ReactNode; count: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f6f6f9", color: INK }}>
      <nav style={{ width: 54, background: APOLLO, display: "grid", alignContent: "start", justifyItems: "center", gap: 18, paddingTop: 14 }}>
        <span style={{ width: 26, height: 26, borderRadius: 8, background: APOLLO_Y }} />
        {[0, 1, 2, 3].map((i) => (
          <i key={i} style={{ width: 20, height: 20, borderRadius: 6, background: i === 0 ? "#fff" : "rgba(255,255,255,.25)" }} />
        ))}
      </nav>
      <aside style={{ width: 290, background: "#fff", borderRight: `1px solid ${LINE}`, padding: "14px 14px", overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <b style={{ fontSize: 16 }}>People</b>
          <small style={{ color: MUTED }}>Filters</small>
        </div>
        {side}
      </aside>
      <main style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", background: "#fff", borderBottom: `1px solid ${LINE}` }}>
          <b>Total</b>
          <span style={{ fontVariantNumeric: "tabular-nums", fontWeight: 800, fontSize: 18 }}>{n}</span>
          <span style={{ marginLeft: "auto", padding: "6px 12px", border: `1px solid ${LINE}`, borderRadius: 8, fontSize: 12.5 }}>Save</span>
          <span style={{ padding: "6px 12px", border: `1px solid ${LINE}`, borderRadius: 8, fontSize: 12.5 }}>Export</span>
        </div>
        {children}
      </main>
    </div>
  );
}

function FilterBlock({ t, label, chips, at, every = 500, neg }: { t: number; label: string; chips: string[]; at: number; every?: number; neg?: boolean }) {
  const open = t >= at - 300;
  return (
    <div style={{ borderTop: `1px solid ${LINE}`, padding: "10px 2px", background: open && t < at + chips.length * every + 900 ? "#fffbe8" : undefined }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 13 }}>
        <span>{label}</span>
        <span style={{ color: MUTED }}>{open ? "▴" : "▾"}</span>
      </div>
      {open && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 7 }}>
          {chips.map((c, i) => {
            const p = inn(t, at + i * every, 300);
            if (p <= 0) return null;
            return (
              <span key={c} style={{ ...pop(p), padding: "3px 8px", borderRadius: 6, fontSize: 12, fontWeight: 600, background: neg ? "#fdecea" : "#ecebff", color: neg ? "#b3261e" : "#3b2fb8" }}>
                {neg ? "– " : ""}
                {c} ×
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}

const APOLLO_COLS: GridCol[] = [
  { h: "", w: 30, align: "center" },
  { h: "Name", w: 140 },
  { h: "Title", w: 150 },
  { h: "Company", w: 130 },
  { h: "Location", w: 100 },
  { h: "Employees", w: 80, align: "center" },
  { h: "Email", w: 110 },
];

function apolloRows(t: number, checkAt?: number): ReactNode[][] {
  return LEADS.slice(0, 9).map((l, i) => {
    const on = checkAt !== undefined && t > checkAt + i * 180 && l.fit >= 3;
    return [
      <span key="c" style={{ width: 14, height: 14, borderRadius: 4, border: `2px solid ${on ? "#4a3bd6" : "#cfcbe3"}`, background: on ? "#4a3bd6" : "#fff", color: "#fff", fontSize: 10, display: "grid", placeItems: "center" }}>{on ? "✓" : ""}</span>,
      <b key="n">{l.n}</b>,
      l.c,
      l.co,
      i % 3 === 1 ? "Lisboa, PT" : i % 3 === 2 ? "Madrid, ES" : "Barcelona, ES",
      l.emp,
      <span key="e" style={{ padding: "2px 8px", borderRadius: 6, background: "#f1f0f6", fontSize: 11.5 }}>Access email</span>,
    ];
  });
}

// ── 06 · Filtros en Apollo ────────────────────────────────
function ApolloFiltros({ t }: SceneProps) {
  const n = t < 4500 ? "—" : t < 9500 ? es(count(t, 5200, 8200, 0, 48210)) : t < 12000 ? es(count(t, 9800, 11000, 48210, 3950)) : t < 15500 ? es(count(t, 12600, 13600, 3950, 1284)) : t < 18000 ? es(count(t, 15800, 16800, 1284, 362)) : es(count(t, 18400, 19400, 362, 214));
  return (
    <div className="axr-vs axr-vs--soft">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [3800, [640, 360, 1]],
          [4800, [330, 330, 1.45]],
          [19500, [330, 330, 1.45]],
          [20800, [640, 360, 1]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url="app.apollo.io/#/people" style={rise(inn(t, 0, 600), 30)}>
          <ApolloShell
            count={n}
            side={
              <>
                <FilterBlock t={t} label="Job Titles" chips={["CEO", "Founder", "Co-founder", "Head of Finance"]} at={5000} every={700} />
                <FilterBlock t={t} label="Location" chips={["Spain", "Portugal"]} at={9800} every={800} />
                <FilterBlock t={t} label="# Employees" chips={["11–20", "21–50"]} at={12400} every={800} />
                <FilterBlock t={t} label="Industry & Keywords" chips={["Computer Software", "SaaS"]} at={15700} every={700} />
                <FilterBlock t={t} label="Exclude keywords" chips={["agency", "consulting"]} at={18100} every={600} neg />
              </>
            }
          >
            <div style={{ opacity: t < 4500 ? 0.35 : 1 }}>
              <Grid cols={APOLLO_COLS} rows={apolloRows(t)} t={t} at={t < 18000 ? 400 : 18600} every={90} rowH={44} font={12.5} head="#fafafc" />
            </div>
          </ApolloShell>
        </AppWindow>
      </Camera>
      <Toast t={t} at={21000} until={27400} x={760} y={60} tone="ok">
        De 48.210 a 214 personas · una lista con sentido
      </Toast>
      <Cursor
        t={t}
        path={[
          [600, [700, 500]],
          [4600, [230, 175]],
          [9400, [230, 175]],
          [9800, [230, 255]],
          [12200, [230, 320]],
          [15500, [230, 385]],
          [17900, [230, 450]],
          [20000, [700, 400]],
        ]}
        clicks={[4800, 9800, 12400, 15700, 18100]}
        hidden={t > 4700 && t < 19600}
      />
    </div>
  );
}

// ── 07 · Lista y exportación ──────────────────────────────
function ApolloLista({ t }: SceneProps) {
  const modal = t >= 1800 && t < 5600;
  const exportMenu = t >= 6000 && t < 14000;
  const listName = typed("Primeros 100", t, 2600, 14);
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.apollo.io/#/people">
        <ApolloShell
          count="214"
          side={
            <div style={{ color: MUTED, fontSize: 12.5, display: "grid", gap: 8 }}>
              {["Job Titles · 4", "Location · 2", "# Employees · 2", "Industry · 2", "Exclude · 2"].map((f) => (
                <span key={f} style={{ padding: "8px 10px", borderRadius: 8, background: "#f7f6fb" }}>
                  {f}
                </span>
              ))}
              <span style={{ marginTop: 10, color: INK, fontWeight: 700 }}>Seleccionadas: {t > 900 ? count(t, 900, 1700, 0, 128) : 0}</span>
            </div>
          }
        >
          <Grid cols={APOLLO_COLS} rows={apolloRows(t, 200)} t={t} at={-1000} rowH={44} head="#fafafc" />
        </ApolloShell>
      </AppWindow>
      {modal && (
        <div style={{ ...panel, left: 470, top: 180, width: 380, padding: 22, ...pop(inn(t, 1800, 400)) }}>
          <b style={{ fontSize: 17 }}>Add to list</b>
          <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 8, border: "2px solid #4a3bd6", fontSize: 15 }}>
            {listName}
            <Caret t={t} color="#4a3bd6" />
          </div>
          <div style={{ marginTop: 14, display: "flex", justifyContent: "flex-end" }}>
            <span style={{ padding: "8px 16px", borderRadius: 8, background: APOLLO, color: "#fff", fontWeight: 700, fontSize: 13 }}>Save 128</span>
          </div>
        </div>
      )}
      <Toast t={t} at={4800} until={6400} x={460} y={60} tone="ok">
        128 personas añadidas a «Primeros 100»
      </Toast>
      {exportMenu && (
        <div style={{ ...panel, left: 760, top: 120, width: 420, padding: 20, ...pop(inn(t, 6000, 400)) }}>
          <b style={{ fontSize: 16 }}>Export · 128 contacts</b>
          <div style={{ marginTop: 12, display: "grid", gap: 8 }}>
            <div style={{ padding: "10px 12px", borderRadius: 10, border: `1px solid ${LINE}`, opacity: t > 9000 ? 0.45 : 1 }}>
              <b style={{ fontSize: 14 }}>CSV con emails</b>
              <div style={{ fontSize: 12.5, color: MUTED }}>Gasta un crédito por email</div>
            </div>
            <div style={{ padding: "10px 12px", borderRadius: 10, border: `2px solid ${t > 9200 ? OK : LINE}`, background: t > 9200 ? "#f1fbf8" : "#fff" }}>
              <b style={{ fontSize: 14 }}>CSV sin emails</b>
              <div style={{ fontSize: 12.5, color: MUTED }}>Nombre, cargo, empresa y web · 0 créditos</div>
            </div>
          </div>
          <div style={{ marginTop: 12, textAlign: "right" }}>
            <span style={{ padding: "8px 16px", borderRadius: 8, background: APOLLO, color: "#fff", fontWeight: 700, fontSize: 13 }}>Export CSV</span>
          </div>
        </div>
      )}
      {t > 12000 && (
        <div style={{ position: "absolute", left: 800, top: 470, display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 14, background: "#fff", boxShadow: "0 16px 40px rgba(0,0,0,.2)", transform: `translateX(${track(t, [[12000, 0], [13600, 160]])}px)`, opacity: 1 - prog(t, 15500, 16400) }}>
          <span style={{ width: 34, height: 40, borderRadius: 6, background: "#e6f4ea", border: "1px solid #b7dfc3", display: "grid", placeItems: "center", fontSize: 10, fontWeight: 800, color: SHEETS }}>CSV</span>
          <span style={{ fontSize: 14 }}>
            <b>primeros-100.csv</b>
            <br />
            <small style={{ color: MUTED }}>→ a Clay, que buscará los emails</small>
          </span>
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [0, [300, 150]],
          [900, [140, 520]],
          [1500, [1015, 75]],
          [3800, [760, 300]],
          [4300, [800, 290]],
          [5700, [1090, 75]],
          [8800, [1000, 260]],
          [9800, [1000, 260]],
          [10400, [1120, 330]],
          [12000, [900, 500]],
        ]}
        clicks={[1600, 4300, 5900, 9200, 10500]}
      />
      <Turn t={t} at={17500} min={8} />
    </div>
  );
}

// ── Recreación de Clay ───────────────────────────────────
function ClayShell({ children, panelBody, rows }: { children: ReactNode; panelBody?: ReactNode; rows: number }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", color: INK }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", borderBottom: `1px solid ${LINE}` }}>
        <Glyph k="clay" size={26} />
        <b>Cifra · Primeros 100</b>
        <Tag tone="mute">{rows} rows</Tag>
        <span style={{ marginLeft: "auto", fontSize: 12.5, color: MUTED }}>Credits this month</span>
        <span style={{ width: 120, height: 8, borderRadius: 4, background: "#f1f0f6", overflow: "hidden" }}>
          <i style={{ display: "block", width: "38%", height: "100%", background: CLAY }} />
        </span>
      </div>
      <div style={{ position: "absolute", left: 0, top: 50, bottom: 0, right: panelBody ? 360 : 0, overflow: "hidden" }}>{children}</div>
      {panelBody && <aside style={{ position: "absolute", right: 0, top: 50, bottom: 0, width: 360, borderLeft: `1px solid ${LINE}`, background: "#fcfbff", padding: 18, overflow: "hidden" }}>{panelBody}</aside>}
    </div>
  );
}

function Spinner({ t }: { t: number }) {
  return <i style={{ display: "inline-block", width: 12, height: 12, borderRadius: "50%", border: `2px solid ${CLAY}`, borderRightColor: "transparent", transform: `rotate(${t / 2}deg)` }} />;
}

// ── 08 · Importar en Clay ─────────────────────────────────
function ClayImportar({ t }: SceneProps) {
  const fileX = track(t, [
    [1200, 1100],
    [3600, 560],
  ]);
  const dropped = t > 4200;
  const menu = t > 11800;
  const cols: GridCol[] = [
    { h: "Name", w: 140 },
    { h: "Title", w: 160 },
    { h: "Company", w: 140 },
    { h: "Web", w: 160 },
    { h: "Employees", w: 90, align: "center" },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.clay.com/workspaces/tables" style={rise(inn(t, 0, 600), 30)}>
        <ClayShell rows={dropped ? 128 : 0}>
          {!dropped ? (
            <div style={{ position: "absolute", inset: 40, border: `2px dashed ${t > 2600 ? CLAY : "#d6d3e6"}`, borderRadius: 16, display: "grid", placeItems: "center", color: MUTED, background: t > 2600 ? "#fff7f0" : "#fff" }}>
              <div style={{ textAlign: "center" }}>
                <b style={{ fontSize: 20, color: INK }}>Import CSV</b>
                <p style={{ margin: "6px 0 0" }}>Suelta aquí el archivo de Apollo</p>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex" }}>
              <Grid cols={cols} rows={LEADS.map((l) => [<b key="n">{l.n}</b>, l.c, l.co, l.web, l.emp])} t={t} at={4400} every={120} numbers rowH={40} />
              <div style={{ width: 170, borderLeft: `1px solid ${LINE}`, padding: 8 }}>
                <span
                  style={{
                    display: "block",
                    padding: "6px 10px",
                    borderRadius: 8,
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: CLAY,
                    border: `1px dashed ${CLAY}`,
                    boxShadow: t > 10500 && t < 15500 ? `0 0 0 ${3 + Math.sin(t / 180) * 2}px rgba(255,122,26,.25)` : undefined,
                  }}
                >
                  ＋ Add column
                </span>
                {menu && (
                  <div style={{ marginTop: 6, ...panel, position: "relative", padding: 6, fontSize: 12.5, ...pop(inn(t, 11800, 300)) }}>
                    {["Add enrichment", "Use AI", "Formula", "Text"].map((m, i) => (
                      <div key={m} style={{ padding: "7px 8px", borderRadius: 6, background: i === 0 && t > 15500 ? "#fff1e2" : undefined, fontWeight: i < 2 ? 700 : 500 }}>
                        {m}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </ClayShell>
      </AppWindow>
      {!dropped && t > 1200 && (
        <div style={{ position: "absolute", left: fileX, top: 300, display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 12, background: "#fff", boxShadow: "0 16px 40px rgba(0,0,0,.25)", zIndex: 30 }}>
          <span style={{ width: 30, height: 36, borderRadius: 5, background: "#e6f4ea", display: "grid", placeItems: "center", fontSize: 9, fontWeight: 800, color: SHEETS }}>CSV</span>
          <b style={{ fontSize: 14 }}>primeros-100.csv</b>
        </div>
      )}
      <Spot t={t} at={5600} until={10200} x={95} y={80} w={725} h={30} r={6} />
      <Rule t={t} at={6200} until={10300} label="Así se lee" style={{ left: 820, top: 430, bottom: "auto" }}>
        Una fila = una persona. Una columna = un dato.
      </Rule>
      <Cursor
        t={t}
        path={[
          [1200, [1140, 320]],
          [3600, [600, 320]],
          [4600, [700, 420]],
          [10800, [1010, 99]],
          [15200, [1010, 140]],
          [17500, [1000, 150]],
        ]}
        clicks={[3700, 11000, 15500]}
      />
    </div>
  );
}

// ── 09 · Email y validación ───────────────────────────────
function ClayEnriquecer({ t }: SceneProps) {
  const providers = ["Proveedor A", "Proveedor B", "Proveedor C", "Proveedor D"];
  const prov = Math.min(3, Math.floor(prog(t, 4800, 9600) * 4));
  const cols: GridCol[] = [
    { h: "Name", w: 120 },
    { h: "Company", w: 120 },
    { h: <span style={{ color: CLAY }}>IA · Work email</span>, w: 200 },
    { h: <span style={{ color: CLAY }}>IA · Validation</span>, w: 110 },
  ];
  const rows = LEADS.map((l, i) => {
    const at = 2200 + i * 650;
    const val = 10600 + i * 380;
    const out = l.v === "No válido" && t > 16200;
    return [
      <span key="n" style={{ textDecoration: out ? "line-through" : undefined }}>{l.n}</span>,
      l.co,
      t < at ? <Spinner key="s" t={t} /> : <span key="e" style={{ color: out ? "#b3261e" : INK }}>{l.email}</span>,
      t < 10000 ? "" : t < val ? <Spinner key="v" t={t} /> : vTag(l.v),
    ];
  });
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.clay.com/workspaces/tables">
        <ClayShell
          rows={128}
          panelBody={
            t < 10000 ? (
              <div style={rise(inn(t, 300, 400), 10)}>
                <small style={{ color: MUTED, fontWeight: 700 }}>ENRICHMENT</small>
                <b style={{ display: "block", fontSize: 17, margin: "4px 0 10px" }}>Find work email</b>
                <div style={{ fontSize: 12.5, color: MUTED, marginBottom: 6 }}>Waterfall · se para en el primero que lo encuentra</div>
                {providers.map((p, i) => (
                  <div key={p} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 10px", marginBottom: 6, borderRadius: 8, border: `1px solid ${i === prov && t > 4500 ? CLAY : LINE}`, background: i < prov ? "#f1fbf8" : "#fff", fontSize: 13 }}>
                    <span style={{ width: 18, height: 18, borderRadius: "50%", background: i < prov ? OK : "#f1f0f6", color: "#fff", fontSize: 11, display: "grid", placeItems: "center" }}>{i < prov ? "✓" : i + 1}</span>
                    {p}
                    <span style={{ marginLeft: "auto", color: MUTED, fontSize: 11.5 }}>{i < prov ? "encontrados" : i === prov && t > 4500 ? "buscando…" : "en espera"}</span>
                  </div>
                ))}
                <div style={{ marginTop: 10, fontSize: 12.5 }}>
                  Entrada: <Tag tone="info">Name</Tag> <Tag tone="info">Web</Tag>
                </div>
              </div>
            ) : (
              <div style={rise(inn(t, 10000, 400), 10)}>
                <small style={{ color: MUTED, fontWeight: 700 }}>ENRICHMENT</small>
                <b style={{ display: "block", fontSize: 17, margin: "4px 0 10px" }}>Validate email</b>
                {[
                  ["Verificado", "ok", "Se puede escribir"],
                  ["Arriesgado", "warn", "Dominio que acepta todo: con cuidado"],
                  ["No válido", "bad", "Rebotaría: fuera de la lista"],
                ].map(([k, tone, d]) => (
                  <div key={k} style={{ padding: "9px 10px", marginBottom: 6, borderRadius: 8, border: `1px solid ${LINE}`, fontSize: 12.5 }}>
                    <Tag tone={tone as "ok" | "warn" | "bad"}>{k}</Tag> <span style={{ color: MUTED }}>{d}</span>
                  </div>
                ))}
                <div style={{ marginTop: 16, padding: 14, borderRadius: 12, background: "#fff", border: `1px solid ${LINE}`, ...pop(inn(t, 21500, 500)) }}>
                  <small style={{ color: MUTED }}>Emails encontrados</small>
                  <div style={{ fontSize: 34, fontWeight: 800 }}>
                    {t > 21500 ? count(t, 21500, 23000, 0, 112) : 0}
                    <small style={{ fontSize: 15, color: MUTED }}> / 128</small>
                  </div>
                </div>
              </div>
            )
          }
        >
          <Grid cols={cols} rows={rows} t={t} at={-1000} numbers rowH={42} rowStyle={(i) => (LEADS[i].v === "No válido" && t > 16200 ? { opacity: 0.45, background: "#fdf3f2" } : undefined)} />
        </ClayShell>
      </AppWindow>
      <Rule t={t} at={16200} until={21200} label="Por qué" style={{ left: 60, bottom: 110 }}>
        Un email que rebota daña la reputación de tu dominio.
      </Rule>
    </div>
  );
}

// ── 10 · Las columnas de IA ───────────────────────────────
function ClayIa({ t }: SceneProps) {
  const prompt = "Visita la web de la empresa: /Web. En una sola frase de menos de 20 palabras, dime a qué se dedica y a quién vende. Si ves señales de que está creciendo, añádelas. Si no encuentras información fiable, responde: Sin datos. No inventes nada.";
  const encaje = t > 11000;
  const cols: GridCol[] = [
    { h: "Company", w: 120 },
    { h: <span style={{ color: CLAY }}>IA · Señal</span>, w: 300 },
    { h: <span style={{ color: CLAY }}>IA · Encaje</span>, w: 150 },
  ];
  const rows = LEADS.map((l, i) => {
    const at = 6200 + i * 420;
    const fa = 12400 + i * 330;
    return [
      l.co,
      t < at ? <Spinner key="s" t={t} /> : <span key="v" style={{ color: l.s === "Sin datos" ? "#9a96ad" : INK, fontStyle: l.s === "Sin datos" ? "italic" : undefined }}>{typed(l.s, t, at, 90)}</span>,
      !encaje ? "" : t < fa ? <Spinner key="f" t={t} /> : (
        <span key="f" style={{ display: "flex", gap: 3 }}>
          {[1, 2, 3, 4, 5].map((k) => (
            <i key={k} style={{ width: 12, height: 12, borderRadius: 3, background: k <= l.fit ? (l.fit >= 3 ? CLAY : "#d6d3e6") : "#f1f0f6" }} />
          ))}
          <b style={{ marginLeft: 6 }}>{l.fit}</b>
        </span>
      ),
    ];
  });
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="app.clay.com/workspaces/tables">
        <ClayShell
          rows={112}
          panelBody={
            <div>
              <small style={{ color: MUTED, fontWeight: 700 }}>USE AI · {encaje ? "Encaje" : "Señal"}</small>
              <div style={{ marginTop: 8, padding: 12, borderRadius: 10, border: `1px solid ${LINE}`, background: "#fff", fontSize: 13, lineHeight: 1.5, minHeight: 190 }}>
                {encaje ? (
                  <span>
                    Este es mi cliente ideal: <Tag tone="info">ICP</Tag> Puntúa de 1 a 5 cuánto encaja <Tag tone="info">Company</Tag> <Tag tone="info">Señal</Tag>. Responde sólo con el número, un guion y el motivo.
                  </span>
                ) : (
                  <span>
                    {typed(prompt, t, 800, 60)}
                    {!typingDone(prompt, t, 800, 60) && <Caret t={t} color={CLAY} />}
                  </span>
                )}
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <span style={{ padding: "7px 12px", borderRadius: 8, border: `1px solid ${LINE}`, fontSize: 12.5 }}>Run 10 rows</span>
                <span style={{ padding: "7px 12px", borderRadius: 8, background: CLAY, color: "#fff", fontWeight: 700, fontSize: 12.5 }}>Save & run</span>
              </div>
              <div style={{ marginTop: 18, padding: 12, borderRadius: 10, background: "#fff4dc", fontSize: 13, ...pop(inn(t, 16500, 500)) }}>
                <b>Sin datos ≠ error.</b> Es la IA diciendo que no lo sabe, en lugar de inventarlo.
              </div>
            </div>
          }
        >
          <Grid cols={cols} rows={rows} t={t} at={-1000} numbers rowH={42} hl={t > 16500 && t < 21000 ? [5] : undefined} />
        </ClayShell>
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [400, [1000, 300]],
          [5400, [1100, 368]],
          [10600, [1100, 368]],
          [11200, [1100, 368]],
          [16000, [600, 330]],
        ]}
        clicks={[5600, 11300]}
      />
      <Turn t={t} at={21000} min={10} />
    </div>
  );
}

// ── 11 · La base en Sheets ────────────────────────────────
function SheetsBase({ t }: SceneProps) {
  const menu = t > 15300 && t < 18800;
  const sub = t > 16200;
  const dialog = t > 17200 && t < 18800;
  const rows = LEADS.filter((l) => l.v !== "No válido" && l.fit >= 3).concat([LEADS[0], LEADS[2]]);
  const removed = t > 18900;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="docs.google.com/spreadsheets · Cifra · Base comercial" style={rise(inn(t, 0, 600), 30)}>
        <SheetsShell
          title="Cifra · Base comercial"
          cellRef="A1"
          formula="Nombre"
          menuOpen={
            menu && (
              <div style={{ position: "absolute", left: 300, top: 52, ...panel, borderRadius: 8, padding: 6, width: 230, fontSize: 13, zIndex: 5 }}>
                {["Ordenar hoja", "Crear un filtro", "Validación de datos", "Limpieza de datos ›", "Dividir texto en columnas"].map((m) => (
                  <div key={m} style={{ padding: "7px 10px", borderRadius: 6, background: m.startsWith("Limpieza") && sub ? "#e8f0fe" : undefined }}>
                    {m}
                  </div>
                ))}
                {sub && (
                  <div style={{ position: "absolute", left: 226, top: 100, ...panel, borderRadius: 8, padding: 6, width: 200 }}>
                    <div style={{ padding: "7px 10px", borderRadius: 6, background: "#e8f0fe" }}>Quitar duplicados</div>
                    <div style={{ padding: "7px 10px" }}>Quitar espacios</div>
                  </div>
                )}
              </div>
            )
          }
        >
          <Grid
            cols={SHEET_COLS}
            rows={(removed ? rows.slice(0, rows.length - 2) : rows).map((l) => sheetRow(l, { estado: "" }))}
            t={t}
            at={1200}
            every={140}
            numbers
            rowH={38}
            rowStyle={(i) => (!removed && i >= rows.length - 2 && t > 15000 ? { background: "#fdecea" } : undefined)}
          />
          <div style={{ padding: "8px 16px", color: MUTED, fontSize: 12 }}>{removed ? "100 filas" : "104 filas"}</div>
        </SheetsShell>
      </AppWindow>
      <Spot t={t} at={4600} until={9600} x={100} y={155} w={1090} h={30} r={4} />
      <Spot t={t} at={10000} until={15000} x={1010} y={155} w={150} h={300} r={6} />
      <Rule t={t} at={10400} until={15200} label="Casi nadie lo pone" style={{ left: 60, bottom: 110 }}>
        Fuente: de dónde salió el dato. Base legal: por qué puedes usarlo.
      </Rule>
      {dialog && (
        <div style={{ ...panel, left: 440, top: 210, width: 400, padding: 22, ...pop(inn(t, 17200, 300)) }}>
          <b style={{ fontSize: 17 }}>Quitar duplicados</b>
          <div style={{ marginTop: 12, fontSize: 13.5, display: "grid", gap: 6 }}>
            <span><i style={{ display: "inline-block", width: 12, height: 12, borderRadius: 3, background: "#0b57d0", marginRight: 6, verticalAlign: -1 }} />Los datos tienen fila de cabecera</span>
            <span>Columnas que analizar:</span>
            <span style={{ paddingLeft: 12 }}><i style={{ display: "inline-block", width: 12, height: 12, borderRadius: 3, border: "2px solid #9a96ad", marginRight: 6, verticalAlign: -1 }} />A · Nombre</span>
            <span style={{ paddingLeft: 12, fontWeight: 700 }}><i style={{ display: "inline-block", width: 12, height: 12, borderRadius: 3, background: "#0b57d0", marginRight: 6, verticalAlign: -1 }} />E · Email</span>
          </div>
          <div style={{ marginTop: 14, textAlign: "right" }}>
            <span style={{ padding: "8px 16px", borderRadius: 8, background: "#0b57d0", color: "#fff", fontWeight: 700, fontSize: 13 }}>Quitar duplicados</span>
          </div>
        </div>
      )}
      <Toast t={t} at={19000} until={21800} x={420} y={560} tone="ok">
        4 filas duplicadas quitadas · quedan 100 filas únicas
      </Toast>
      <Cursor
        t={t}
        path={[
          [14600, [600, 400]],
          [15300, [395, 110]],
          [16100, [400, 178]],
          [16900, [560, 178]],
          [17700, [760, 345]],
          [18500, [780, 360]],
          [20000, [700, 450]],
        ]}
        clicks={[15400, 16300, 17000, 18500]}
      />
    </div>
  );
}

// ── 12 · La puntuación ────────────────────────────────────
function SheetsPuntuacion({ t }: SceneProps) {
  const f = typed(SCORE_FORMULA, t, 900, 22);
  const filled = (i: number) => t > 9800 + i * 160;
  const sorted = t > 12000;
  const base = LEADS.filter((l) => l.v !== "No válido" && l.fit >= 3);
  const list = sorted ? GOOD : base;
  const dd = t > 14500 && t < 19300;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="docs.google.com/spreadsheets · Cifra · Base comercial">
        <SheetsShell
          title="Cifra · Base comercial"
          cellRef="J2"
          formula={
            <>
              {f}
              {t < 9000 && <Caret t={t} color="#0b57d0" />}
            </>
          }
        >
          <Grid
            cols={SHEET_COLS}
            rows={list.map((l, i) => {
              const r = sheetRow(l, { score: sorted || filled(i), estado: t > 14500 ? (i === 0 && t > 17000 ? "Contactado" : "Nuevo") : "" });
              if (!sorted && i === 0 && !filled(0) && t > 900) r[6] = <span key="w" style={{ color: "#0b57d0" }}>…</span>;
              return r;
            })}
            t={t}
            at={-1000}
            numbers
            rowH={38}
            rowStyle={(i) => (sorted && i < 3 ? { background: "#eaf6ee" } : undefined)}
          />
        </SheetsShell>
      </AppWindow>
      <div style={{ ...panel, left: 760, top: 420, width: 420, padding: 18, ...rise(inn(t, 4000, 500), 14), opacity: window_(t, 4000, 9800) }}>
        <b style={{ fontSize: 15 }}>Cómo se reparten los 100 puntos</b>
        {[
          ["Encaje (1–5) × 15", 75, CLAY],
          ["Hay señal de crecimiento", 15, "#5b4bf5"],
          ["Email verificado", 10, OK],
        ].map(([k, v, c], i) => (
          <div key={k as string} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8, fontSize: 13 }}>
            <span style={{ width: 170 }}>{k}</span>
            <span style={{ flex: 1, height: 10, borderRadius: 5, background: "#f1f0f6" }}>
              <i style={{ display: "block", height: "100%", borderRadius: 5, width: `${(v as number) * inn(t, 4600 + i * 600, 700)}%`, background: c as string }} />
            </span>
            <b style={{ width: 30, textAlign: "right" }}>{v}</b>
          </div>
        ))}
      </div>
      {dd && (
        <div style={{ ...panel, left: 1000, top: 200, width: 170, padding: 6, borderRadius: 8, fontSize: 13, ...pop(inn(t, 14800, 300)) }}>
          {["Nuevo", "Contactado", "Respondió", "Reunión", "Descartado"].map((o) => (
            <div key={o} style={{ padding: "6px 10px", borderRadius: 6, background: o === "Contactado" && t > 16400 ? "#e8f0fe" : undefined }}>
              {o}
            </div>
          ))}
        </div>
      )}
      <Toast t={t} at={12000} until={14200} x={480} y={570}>
        Ordenado por J · de mayor a menor
      </Toast>
      <Cursor
        t={t}
        path={[
          [9200, [930, 162]],
          [9600, [935, 168]],
          [11000, [935, 520]],
          [12000, [800, 450]],
          [14300, [1110, 172]],
          [16200, [1080, 250]],
          [18000, [900, 400]],
        ]}
        clicks={[9600, 14600, 16800]}
      />
      <Turn t={t} at={19500} min={8} />
    </div>
  );
}

// ── 13 · Protección de datos ──────────────────────────────
function Rgpd({ t }: SceneProps) {
  const items = [
    { at: 4000, h: "Interés legítimo", p: "Base legal habitual para contactar a empresas. Escríbela en una nota de una página." },
    { at: 10000, h: "Sólo datos profesionales", p: "Email de trabajo, cargo y empresa. Nada personal." },
    { at: 11800, h: "Apunta la fuente", p: "Cada fila dice de dónde salió el dato y cuándo." },
    { at: 14000, h: "Transparencia", p: "Quién eres, por qué escribes, de dónde sale su dato y cómo darse de baja." },
    { at: 19000, h: "Si lo piden, se borra", p: "De la hoja y de todas las herramientas." },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        Los datos son de <em>personas</em>
      </h2>
      <div style={{ position: "absolute", left: 90, top: 160, width: 620, display: "grid", gap: 12 }}>
        {items.map((it) => (
          <div key={it.h} style={{ display: "flex", gap: 14, alignItems: "flex-start", padding: "14px 18px", borderRadius: 16, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.14)", color: "#fff", ...rise(inn(t, it.at, 500), 16) }}>
            <span style={{ flex: "none", width: 26, height: 26, borderRadius: 8, background: OK, display: "grid", placeItems: "center", fontWeight: 800 }}>✓</span>
            <span>
              <b style={{ fontSize: 18 }}>{it.h}</b>
              <br />
              <small style={{ fontSize: 14.5, color: "#d4cffa" }}>{it.p}</small>
            </span>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 780, top: 190, width: 410, padding: 22, ...rise(inn(t, 14000, 600), 20) }}>
        <small style={{ color: MUTED }}>Primer mensaje · el pie</small>
        <p style={{ margin: "10px 0 0", fontSize: 15, lineHeight: 1.5 }}>
          Hola, Marta: soy de Cifra. Te escribo porque Tallo está creciendo y ayudamos a startups como la tuya con sus finanzas.
        </p>
        <p style={{ margin: "12px 0 0", padding: "10px 12px", borderRadius: 10, background: "#f7f6fb", fontSize: 13, color: "#3d3950", boxShadow: t > 15000 && t < 19000 ? `inset 0 0 0 2px ${WARN}` : undefined }}>
          Encontré tu contacto profesional en una base de datos B2B. Si prefieres no recibir más mensajes, respóndeme «no» y borro tus datos.
        </p>
      </div>
      <div style={{ position: "absolute", left: 780, top: 520, width: 410, color: "#b9b2ff", fontSize: 13, opacity: inn(t, 19500, 600) }}>
        Guía práctica, no asesoría legal. Si tienes dudas sobre tu caso, consúltalo.
      </div>
    </div>
  );
}

// ── 14 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  const big = (n: string, s: string, c: string) => (
    <div style={{ textAlign: "center" }}>
      <b style={{ fontSize: 46, color: c, letterSpacing: "-0.03em" }}>{n}</b>
      <div style={{ fontSize: 14, color: MUTED }}>{s}</div>
    </div>
  );
  return (
    <ErrorsRow
      t={t}
      heading={
        <>
          3 errores que vemos <em>siempre</em>
        </>
      }
      cards={[
        { at: 3500, title: "Lista enorme", fix: "Cien que encajan", bad: big("5.000", "contactos «por si acaso»", BAD), good: big("100", "que cumplen tu ICP", OK) },
        {
          at: 8500,
          title: "Email sin verificar",
          fix: "Verificado o fuera",
          bad: (
            <div style={{ display: "grid", gap: 6, width: "100%" }}>
              <span>s.lobo@sargacloud.com</span>
              <Tag tone="bad">Rebotado · 550 user unknown</Tag>
            </div>
          ),
          good: (
            <div style={{ display: "grid", gap: 6, width: "100%" }}>
              <span>marta@tallosoft.io</span>
              <Tag tone="ok">Verificado</Tag>
            </div>
          ),
        },
        {
          at: 12500,
          title: "Sin fuente ni estado",
          fix: "Cada fila, su origen y su paso",
          bad: <span style={{ color: MUTED }}>¿A esta persona ya le escribí?</span>,
          good: (
            <div style={{ display: "grid", gap: 6 }}>
              <Tag tone="mute">Fuente: Apollo + Clay · 2/12</Tag>
              <Tag tone="info">Estado: Contactado</Tag>
            </div>
          ),
        },
      ]}
    />
  );
}

// ── 15 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const total = t < 4200 ? 104 : count(t, 4200, 6400, 104, 100);
  const green = t > 10000;
  const detail = t > 15000;
  const l = LEADS[0];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={detail ? 760 : 1160} h={600} url="docs.google.com/spreadsheets · Cifra · Base comercial">
        <SheetsShell title="Cifra · Base comercial" cellRef="F1" formula={<span>Filtro: F = Verificado · I ≥ 3</span>}>
          <div style={{ display: "flex", gap: 8, padding: "6px 12px" }}>
            <Tag tone="info" style={pop(inn(t, 800, 400))}>F · Verificado</Tag>
            <Tag tone="info" style={pop(inn(t, 2200, 400))}>I · Encaje ≥ 3</Tag>
            <Tag tone="ok" style={{ ...pop(inn(t, 6000, 400)), marginLeft: "auto" }}>
              {total} leads · 0 sin fuente
            </Tag>
          </div>
          <Grid
            cols={SHEET_COLS}
            rows={GOOD.map((x) => sheetRow(x, { score: true, estado: "Nuevo" }))}
            t={t}
            at={-1000}
            numbers
            rowH={40}
            hl={t > 15000 ? [0] : undefined}
            rowStyle={(i) => (green && i < 4 && t <= 15000 ? { background: "#eaf6ee", boxShadow: `inset 4px 0 0 ${SHEETS}` } : undefined)}
          />
          <div style={{ padding: "8px 16px", fontSize: 12.5, color: SHEETS, fontWeight: 700, opacity: inn(t, 10400, 500) }}>Filas 2–21 en verde: tus 20 primeros</div>
        </SheetsShell>
      </AppWindow>
      {detail && (
        <div style={{ ...panel, left: 850, top: 40, width: 380, padding: 22, ...rise(inn(t, 15000, 600), 20) }}>
          <small style={{ color: MUTED }}>Fila 2 · revisión al azar</small>
          <b style={{ display: "block", fontSize: 20, marginTop: 4 }}>{l.n}</b>
          <span style={{ color: MUTED, fontSize: 14 }}>
            {l.c} · {l.co} · {l.emp} personas
          </span>
          {[
            ["Email", l.email, true],
            ["Señal", l.s, true],
            ["Encaje", `${l.fit} · SaaS, tamaño y zona del ICP`, true],
            ["Fuente", "Apollo + Clay · 2/12", true],
            ["Próximo paso", "Escribir el martes", t > 18000],
          ].map(([k, v, ok], i) => (
            <div key={k as string} style={{ display: "grid", gridTemplateColumns: "100px 1fr 20px", gap: 8, alignItems: "start", marginTop: 10, fontSize: 13.5, ...rise(inn(t, 15600 + i * 500, 400), 8) }}>
              <span style={{ color: MUTED }}>{k}</span>
              <span>{v}</span>
              <span style={{ color: OK, fontWeight: 800 }}>{ok ? "✓" : ""}</span>
            </div>
          ))}
        </div>
      )}
      <Turn t={t} at={19500} min={5} />
    </div>
  );
}

// ── 16 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "100 leads verificados, enriquecidos y priorizados"],
        ["Plantilla", "El sistema en 5 pasos + los prompts de Clay"],
        ["Checklist", "ICP, emails, señal, puntuación, fuente y estado"],
      ]}
      next="Crea tu primer sistema de ventas automatizado"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  icp: Icp,
  "apollo-filtros": ApolloFiltros,
  "apollo-lista": ApolloLista,
  "clay-importar": ClayImportar,
  "clay-enriquecer": ClayEnriquecer,
  "clay-ia": ClayIa,
  "sheets-base": SheetsBase,
  "sheets-puntuacion": SheetsPuntuacion,
  rgpd: Rgpd,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};

// ══════════════════════════════════════════════════════════
//  Piezas comunes de la escena
//
//  Las mismas en todos los challenges de Growth: portada, herramientas,
//  cuentas, «Tu turno», errores y cierre. Viven aquí (y no en kit.tsx) para
//  que cada vídeo se pueda tocar sin mover los demás.
// ══════════════════════════════════════════════════════════

const INK = "#161326";
const MUTED = "#6c6880";
const LINE = "#ebe9f4";
const OK = "#0f9d8a";
const WARN = "#ffb547";
const BAD = "#e4462f";

const panel: CSSProperties = {
  position: "absolute",
  background: "#fff",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(41,29,112,.18)",
  color: INK,
};

type GlyphKind =
  | "apollo"
  | "clay"
  | "sheets"
  | "hubspot"
  | "calendly"
  | "make"
  | "ads"
  | "events"
  | "canva"
  | "linkedin"
  | "navigator"
  | "chatgpt"
  | "beehiiv"
  | "mail"
  | "google"
  | "card"
  | "page";

/** Iconos de trazo propio: sugieren la herramienta sin copiar su logotipo. */
function Glyph({ k, size = 40 }: { k: GlyphKind; size?: number }) {
  const tile = (bg: string, body: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden style={{ flex: "none" }}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (k) {
    case "apollo":
      return tile(
        "#1d1b3a",
        <>
          <circle cx="18" cy="18" r="9" fill="none" stroke="#ffd54a" strokeWidth="3" />
          <path d="M25 25l7 7" stroke="#ffd54a" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="18" cy="15.5" r="2.6" fill="#fff" />
          <path d="M13.6 22.4c1-2.3 2.6-3.3 4.4-3.3s3.4 1 4.4 3.3" fill="none" stroke="#fff" strokeWidth="1.8" />
        </>,
      );
    case "clay":
      return tile(
        "#fff1e2",
        <>
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect key={`${r}${c}`} x={8 + c * 8.4} y={9 + r * 8} width="7" height="6" rx="1.6" fill={c === 2 ? "#ff7a1a" : "#e8b98f"} />
            )),
          )}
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
    case "hubspot":
      return tile(
        "#fff0ea",
        <>
          <rect x="8" y="10" width="24" height="20" rx="4" fill="#ff7a59" />
          <circle cx="16" cy="18" r="3.2" fill="#fff" />
          <path d="M11.5 26c1-2.6 2.6-3.6 4.5-3.6s3.5 1 4.5 3.6M23 16h6M23 20h6M23 24h4" stroke="#fff" strokeWidth="1.8" fill="none" />
        </>,
      );
    case "calendly":
      return tile(
        "#e8f1ff",
        <>
          <rect x="8" y="10" width="24" height="22" rx="4" fill="none" stroke="#006bff" strokeWidth="2.6" />
          <path d="M8 17h24M14 7v6M26 7v6" stroke="#006bff" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="20" cy="24.5" r="3" fill="#006bff" />
        </>,
      );
    case "make":
      return tile(
        "#2a0d4d",
        <>
          <path d="M11 26L20 14L29 26" stroke="#c77dff" strokeWidth="2.4" fill="none" />
          <circle cx="11" cy="26" r="4" fill="#ff4fd8" />
          <circle cx="20" cy="14" r="4" fill="#a259ff" />
          <circle cx="29" cy="26" r="4" fill="#6d5dfc" />
        </>,
      );
    case "ads":
      return tile(
        "#e7f0ff",
        <>
          <path d="M9 22v-5l15-6v18l-15-6z" fill="#1877f2" />
          <rect x="10" y="22" width="5" height="8" rx="2" fill="#1877f2" />
          <path d="M28 15c2 1.4 2 8.6 0 10" stroke="#1877f2" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </>,
      );
    case "events":
      return tile(
        "#e7f0ff",
        <path d="M7 21h7l3-8 5 15 3-7h8" stroke="#1877f2" strokeWidth="2.8" fill="none" strokeLinejoin="round" strokeLinecap="round" />,
      );
    case "canva":
      return tile(
        "#e3fbf8",
        <>
          <circle cx="20" cy="20" r="12" fill="#00c4cc" />
          <path d="M14 25c3-1 4-9 9-10 2.6-.5 3.6 1.4 2.8 3" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <circle cx="26" cy="25" r="2.2" fill="#7d2ae8" />
        </>,
      );
    case "linkedin":
      return tile(
        "#e8f1fb",
        <>
          <circle cx="20" cy="14" r="4" fill="#0a66c2" />
          <path d="M13 28c1.2-5 3.8-7 7-7s5.8 2 7 7z" fill="#0a66c2" />
          <circle cx="9" cy="24" r="2.4" fill="#0a66c2" opacity=".55" />
          <circle cx="31" cy="24" r="2.4" fill="#0a66c2" opacity=".55" />
        </>,
      );
    case "navigator":
      return tile(
        "#0b3b6f",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke="#8cc4ff" strokeWidth="2.2" />
          <path d="M20 11l3.4 9L20 29l-3.4-9z" fill="#fff" />
          <circle cx="20" cy="20" r="1.8" fill="#0b3b6f" />
        </>,
      );
    case "chatgpt":
      return tile(
        "#1f1f1f",
        <>
          <path d="M9 13a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-8l-6 5v-5h0a4 4 0 0 1-4-4z" fill="#fff" />
          <path d="M20 12.5l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z" fill="#1f1f1f" />
        </>,
      );
    case "beehiiv":
      return tile(
        "#fff6d6",
        <>
          <path d="M20 7l11 6.3v13.4L20 33 9 26.7V13.3z" fill="#ffcf33" />
          <path d="M13 17l7 5 7-5M13 17v9h14v-9" stroke="#2b2100" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
        </>,
      );
    case "mail":
      return tile(
        "#fff",
        <>
          <rect x="6" y="10" width="28" height="20" rx="4" fill="#fff" stroke="#d6d6e0" />
          <path d="M7 12l13 10 13-10" fill="none" stroke={BAD} strokeWidth="2.4" />
        </>,
      );
    case "google":
      return tile(
        "#fff",
        <>
          <circle cx="20" cy="20" r="11" fill="none" stroke="#4285f4" strokeWidth="4.4" strokeDasharray="52 18" />
          <path d="M20 20h11" stroke="#4285f4" strokeWidth="4.4" />
        </>,
      );
    case "card":
      return tile(
        "#f1effa",
        <>
          <rect x="7" y="12" width="26" height="17" rx="3" fill="#5b4bf5" />
          <path d="M7 17h26" stroke="#fff" strokeWidth="3" />
          <rect x="11" y="22" width="8" height="3" rx="1.5" fill="#fff" />
        </>,
      );
    case "page":
      return tile(
        "#e7f0ff",
        <>
          <path d="M12 8v25" stroke="#1877f2" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M12 9h16l-3.5 5 3.5 5H12z" fill="#1877f2" />
        </>,
      );
  }
}

/** La portada: el anillo de 45 minutos y el título palabra a palabra. */
function TitleIntro({ t, d, title }: { t: number; d: number; title: string }) {
  const ring = ease.inOut(prog(t, 600, d - 1600));
  const C = 2 * Math.PI * 120;
  const words = title.split(" ");
  const out = 1 - prog(t, d - 700, d);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle
          cx="150"
          cy="150"
          r="120"
          stroke="url(#gr-ring)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - ring)}
          transform="rotate(-90 150 150)"
        />
        <defs>
          <linearGradient id="gr-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#ff8a6a" />
            <stop offset="1" stopColor="#e4462f" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#ffc2b3" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · Growth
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

type ToolCard = { k: GlyphKind; name: string; role: string; at: number; plan?: string; paid?: boolean };

/** Las herramientas del challenge, en fila y unidas por el flujo. */
function ToolsRow({ t, heading, tools }: { t: number; heading: ReactNode; tools: ToolCard[] }) {
  const gap = tools.length > 3 ? 140 : 200;
  const total = tools.length * 160 + (tools.length - 1) * gap;
  const x0 = (1280 - total) / 2;
  const flow = prog(t, tools[0].at + 400, tools[tools.length - 1].at + 1200);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        {heading}
      </h2>
      <svg className="axr-vs__flow" width="1280" height="720" aria-hidden>
        <path
          d={`M${x0 + 80} 380 L${x0 + total - 80} 380`}
          stroke="rgba(255,180,160,.5)"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 10"
          strokeDashoffset={-t / 30}
          style={{ clipPath: `inset(0 ${(1 - flow) * 100}% 0 0)` }}
        />
      </svg>
      {tools.map((x, i) => (
        <div key={x.name} className="axr-vs__tool" style={{ left: x0 + i * (160 + gap), ...pop(inn(t, x.at, 600)) }}>
          <Glyph k={x.k} size={64} />
          <b>{x.name}</b>
          <span>{x.role}</span>
          <small style={x.paid ? { background: "#fff4dc", color: "#8a5a00" } : undefined}>{x.plan ?? "Plan gratuito"}</small>
        </div>
      ))}
    </div>
  );
}

type Account = { k: GlyphKind; title: string; detail: string; at: number };

/** La lista de cuentas que hay que tener abiertas, marcándose una a una. */
function AccountsCard({ t, kicker, title, items, note }: { t: number; kicker: string; title: string; items: Account[]; note?: { at: number; text: ReactNode } }) {
  const path: [number, readonly [number, number]][] = [[1200, [900, 640]]];
  items.forEach((it, i) => {
    path.push([it.at - 300, [392, 268 + i * 88]]);
    path.push([it.at + 500, [392, 268 + i * 88]]);
  });
  path.push([items[items.length - 1].at + 1800, [700, 620]]);
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={{ ...rise(inn(t, 0, 600), 30), top: items.length > 3 ? 70 : 120 }}>
        <span className="axr-vs__card-kicker">{kicker}</span>
        <h3>{title}</h3>
        <ul>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={rise(inn(t, 500 + i * 300), 12)} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check">{done ? "✓" : ""}</span>
                <Glyph k={it.k} size={34} />
                <span>
                  <b>{it.title}</b>
                  <small>{it.detail}</small>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      {note && (
        <div className="axr-vs__rule" style={{ left: 1010, top: 250, bottom: "auto", width: 240, ...pop(inn(t, note.at, 500)) }}>
          {note.text}
        </div>
      )}
      <Cursor t={t} path={path.map(([k, v]) => [k, [v[0], v[1] - (items.length > 3 ? 50 : 0)]] as const)} clicks={items.map((it) => it.at)} />
    </div>
  );
}

/** La píldora de «Tu turno». */
function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  return (
    <div className="axr-vs__turn" style={pop(inn(t, at, 500))}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

/** La nota amarilla con una regla corta. */
function Rule({ t, at, until, label = "La regla", children, style }: { t: number; at: number; until: number; label?: string; children: ReactNode; style?: CSSProperties }) {
  const o = window_(t, at, until);
  if (o <= 0) return null;
  return (
    <div className="axr-vs__rule" style={{ ...rise(inn(t, at)), opacity: o, ...style }}>
      <b>{label}</b> {children}
    </div>
  );
}

/** Un bloc con filas que se teclean (brief, ICP, promesa…). */
function NoteCard({ t, title, sub, rows, starts, cps = 46, color = "#5b4bf5", keyWidth = 260, style }: { t: number; title: string; sub: string; rows: string; starts: number[]; cps?: number; color?: string; keyWidth?: number; style?: CSSProperties }) {
  const lines = rows.split("\n").map((l) => {
    const [k, ...v] = l.split(":");
    return { k, v: v.join(":").trim() };
  });
  return (
    <div className="axr-vs__note" style={{ ...rise(inn(t, 0, 600), 30), ...style }}>
      <div className="axr-vs__note-head">
        <span>{title}</span>
        <small>{sub}</small>
      </div>
      {lines.map((l, i) => {
        const at = starts[i] ?? 0;
        const txt = typed(l.v, t, at, cps);
        const active = t >= at && !typingDone(l.v, t, at, cps);
        return (
          <div key={l.k} className={`axr-vs__note-row${t >= at ? " is-on" : ""}`} style={{ gridTemplateColumns: `${keyWidth}px 1fr`, fontSize: 17, padding: "10px 0" }}>
            <b>{l.k}</b>
            <span>
              {txt}
              {active && <Caret t={t} color={color} />}
            </span>
          </div>
        );
      })}
    </div>
  );
}

type ErrCard = { at: number; title: string; fix: string; bad: ReactNode; good: ReactNode };

/** Los tres errores: cada tarjeta empieza mal y se corrige sola. */
function ErrorsRow({ t, heading, cards, turn }: { t: number; heading: ReactNode; cards: ErrCard[]; turn?: { at: number; min: number } }) {
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        {heading}
      </h2>
      {cards.map((c, i) => {
        const fixed = prog(t, c.at + 2600, c.at + 3400) > 0.5;
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 90 + i * 380, ...pop(inn(t, c.at, 600)) }}>
            <span className="axr-vs__err-n">0{i + 1}</span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock" style={{ fontSize: 15, color: INK }}>
              {fixed ? c.good : c.bad}
            </div>
            <span className={`axr-vs__err-tag${fixed ? " is-ok" : ""}`}>{fixed ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
      {turn && <Turn t={t} at={turn.at} min={turn.min} />}
    </div>
  );
}

/** El cierre: lo que te llevas, el siguiente challenge y el lema. */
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

/** Tarjeta flotante con icono, título y un tic verde. */
function Badge({ t, at, x, y, k, title, sub }: { t: number; at: number; x: number; y: number; k: GlyphKind; title: string; sub: string }) {
  return (
    <div className="axr-vs__badge" style={{ left: x, top: y, ...pop(inn(t, at, 520)) }}>
      <Glyph k={k} size={30} />
      <span>
        <b>{title}</b>
        <small>{sub}</small>
      </span>
      <i>✓</i>
    </div>
  );
}

/** Etiqueta de color (estado, verificación, puntuación…). */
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

/** Una tabla (hoja, CRM, lista de prospectos) cuyas filas entran una a una. */
function Grid({
  cols,
  rows,
  t,
  at = 0,
  every = 110,
  hl,
  rowH = 34,
  font = 12.5,
  head = "#f7f6fb",
  numbers,
  style,
  rowStyle,
}: {
  cols: GridCol[];
  rows: ReactNode[][];
  t: number;
  at?: number;
  every?: number;
  hl?: number[];
  rowH?: number;
  font?: number;
  head?: string;
  numbers?: boolean;
  style?: CSSProperties;
  rowStyle?: (i: number) => CSSProperties | undefined;
}) {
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
    <div style={{ fontSize: font, color: INK, ...style }}>
      <div style={{ display: "grid", gridTemplateColumns: tpl, height: rowH - 4, background: head, fontWeight: 700, color: MUTED, fontSize: font - 1, borderBottom: `1px solid ${LINE}` }}>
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
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: tpl,
              height: rowH,
              borderBottom: `1px solid ${LINE}`,
              background: hl?.includes(i) ? "#fff4dc" : "#fff",
              opacity: p,
              transform: `translateY(${(1 - p) * 8}px)`,
              ...rowStyle?.(i),
            }}
          >
            {numbers && <span style={{ ...cell("center"), color: "#9a96ad", background: "#faf9fd" }}>{i + 2}</span>}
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

/** Un número que cuenta de `from` a `to` entre `a` y `b`. */
function count(t: number, a: number, b: number, from: number, to: number): number {
  return Math.round(from + (to - from) * ease.out(prog(t, a, b)));
}

/** Formato español de miles (1.284). */
function es(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
