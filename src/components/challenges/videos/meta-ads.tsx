"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Camera, Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone, window_ } from "@/components/challenges/player/anim";
import { AppWindow, CodeLines, Keys, Toast, type SceneProps } from "@/components/challenges/videos/kit";
import { AD_COPY_EXAMPLE, PLAN_EXAMPLE } from "@/lib/challenges/videos/meta-ads";

// ══════════════════════════════════════════════════════════
//  Challenge 08 · Lanza tu primera campaña de publicidad en Meta Ads
//  Las 16 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/meta-ads.ts: los instantes de aquí van atados a
//  esos subtítulos.
//
//  Caso inventado: «Kora», preparación de entrevistas en inglés para
//  trabajos en remoto. Las cifras de las métricas son las del ejemplo.
// ══════════════════════════════════════════════════════════

const FB = "#1877f2";
const FB_GREEN = "#42b72a";
const KORA = "#3b1f8f";
const KORA_ACC = "#ffcf5c";

const copyOf = (k: string) =>
  AD_COPY_EXAMPLE.split("\n")
    .find((l) => l.startsWith(k))
    ?.split(": ")
    .slice(1)
    .join(": ") ?? "";
const PRIMARY = copyOf("Texto principal");
const HEADLINE = copyOf("Titular");

// ── La creatividad de Kora ───────────────────────────────
function KoraAd({ w, vertical, built = 1, style }: { w: number; vertical?: boolean; built?: number; style?: CSSProperties }) {
  const h = vertical ? (w * 1920) / 1080 : w;
  const s = w / 300;
  const step = (i: number) => prog(built, i * 0.22, i * 0.22 + 0.3);
  return (
    <div style={{ position: "relative", width: w, height: h, overflow: "hidden", borderRadius: 4 * s, background: `linear-gradient(160deg, ${KORA}, #5b2fd1)`, color: "#fff", ...style }}>
      <svg width={w} height={h} viewBox={`0 0 300 ${vertical ? 533 : 300}`} style={{ position: "absolute", inset: 0, opacity: step(0) }} aria-hidden>
        <circle cx="250" cy={vertical ? 120 : 60} r="80" fill="#fff" opacity=".07" />
        <g transform={`translate(${vertical ? 70 : 150} ${vertical ? 300 : 150})`} opacity={step(2)}>
          <rect x="0" y="0" width="140" height="84" rx="8" fill="#fff" opacity=".95" />
          <rect x="-12" y="84" width="164" height="8" rx="4" fill="#ddd6ff" />
          <circle cx="44" cy="40" r="14" fill={KORA_ACC} />
          <path d="M28 70c3-10 9-14 16-14s13 4 16 14" fill={KORA_ACC} />
          <rect x="74" y="28" width="50" height="22" rx="11" fill="#5b2fd1" />
          <text x="99" y="43" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">Hi!</text>
        </g>
      </svg>
      <div style={{ position: "absolute", left: 20 * s, top: (vertical ? 70 : 26) * s, width: (vertical ? 260 : 150) * s, fontSize: (vertical ? 30 : 23) * s, fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.02em", opacity: step(1), transform: `translateY(${(1 - step(1)) * 10 * s}px)` }}>
        Tu entrevista en inglés, <span style={{ color: KORA_ACC }}>sin nervios</span>
      </div>
      <div style={{ position: "absolute", left: 20 * s, bottom: (vertical ? 60 : 22) * s, padding: `${6 * s}px ${12 * s}px`, borderRadius: 999, background: KORA_ACC, color: KORA, fontWeight: 800, fontSize: 11 * s, opacity: step(3) }}>
        Clase de prueba gratis · 20 min
      </div>
      <div style={{ position: "absolute", right: 14 * s, top: 14 * s, fontSize: 10 * s, fontWeight: 800, letterSpacing: ".12em", opacity: step(3) * 0.9 }}>KORA</div>
    </div>
  );
}

// ── Un teléfono con un feed genérico ─────────────────────
function Phone({ x, y, scale = 1, children, style }: { x: number; y: number; scale?: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 300, height: 600, padding: 12, borderRadius: 44, background: "#0d0b1c", boxShadow: "0 40px 90px rgba(0,0,0,.5), inset 0 0 0 2px #3a3555", transform: `scale(${scale})`, transformOrigin: "top left", ...style }}>
      <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 34, background: "#fff", color: INK }}>{children}</div>
    </div>
  );
}

function FeedAd({ t, cta = "Registrarte" }: { t: number; cta?: string }) {
  return (
    <div style={{ fontSize: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 14px 8px", fontWeight: 800 }}>
        <span>Inicio</span>
        <span style={{ color: MUTED }}>···</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 12px" }}>
        <span style={{ width: 28, height: 28, borderRadius: "50%", background: KORA, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 11 }}>K</span>
        <span>
          <b>kora.english</b>
          <br />
          <small style={{ color: MUTED }}>Publicidad</small>
        </span>
      </div>
      <KoraAd w={276} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", background: "#f3f2f8" }}>
        <b>{HEADLINE}</b>
        <span style={{ padding: "5px 10px", borderRadius: 6, background: FB, color: "#fff", fontWeight: 700, boxShadow: t % 3000 < 400 ? "0 0 0 3px rgba(24,119,242,.3)" : undefined }}>{cta}</span>
      </div>
      <p style={{ margin: 0, padding: "8px 12px", lineHeight: 1.4 }}>
        <b>kora.english</b> {PRIMARY}
      </p>
    </div>
  );
}

// ── Recreación del Administrador de anuncios ─────────────
function AdsShell({ children, tab = "Campañas", right }: { children: ReactNode; tab?: string; right?: ReactNode }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f0f2f5", color: "#1c2b33", fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", background: "#fff", borderBottom: "1px solid #dadde1" }}>
        <Glyph k="ads" size={24} />
        <b>Administrador de anuncios</b>
        <span style={{ marginLeft: 16, padding: "4px 10px", borderRadius: 6, background: "#f0f2f5", fontSize: 12 }}>Cuenta: Kora (EUR)</span>
        <span style={{ marginLeft: "auto" }}>{right}</span>
      </div>
      <div style={{ display: "flex", gap: 2, padding: "10px 16px 0" }}>
        {["Campañas", "Conjuntos de anuncios", "Anuncios"].map((x) => (
          <span key={x} style={{ padding: "9px 16px", borderRadius: "8px 8px 0 0", background: x === tab ? "#fff" : "transparent", fontWeight: x === tab ? 700 : 500, color: x === tab ? FB : "#606770" }}>
            {x}
          </span>
        ))}
      </div>
      <div style={{ position: "absolute", left: 16, right: 16, top: 92, bottom: 16, background: "#fff", borderRadius: "0 8px 8px 8px", overflow: "hidden" }}>{children}</div>
    </div>
  );
}

function Editor({ t, level, children }: { t: number; level: 0 | 1 | 2; children: ReactNode }) {
  const tree = ["Campaña · Kora · Leads · Dic", "Conjunto · España 25–45", "Anuncio · Entrevista sin nervios"];
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", background: "#f0f2f5", color: "#1c2b33", fontSize: 13 }}>
      <aside style={{ width: 250, background: "#fff", borderRight: "1px solid #dadde1", padding: 14 }}>
        {tree.map((n, i) => (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 10px", marginLeft: i * 14, borderRadius: 8, background: i === level ? "#e7f0ff" : undefined, fontWeight: i === level ? 700 : 500, opacity: i <= level ? 1 : 0.5 }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: i === level ? FB : "#bcc0c4" }} />
            {n}
          </div>
        ))}
      </aside>
      <div style={{ flex: 1, position: "relative", padding: 18, overflow: "hidden" }}>{children}</div>
      <div style={{ position: "absolute", right: 16, bottom: 14, display: "flex", gap: 8 }}>
        <span style={{ padding: "8px 14px", borderRadius: 6, background: "#e4e6eb", fontWeight: 700 }}>Cerrar</span>
        <span style={{ padding: "8px 16px", borderRadius: 6, background: level === 2 ? FB_GREEN : FB, color: "#fff", fontWeight: 700, opacity: 0.6 + inn(t, 0, 400) * 0.4 }}>{level === 2 ? "Publicar" : "Siguiente"}</span>
      </div>
    </div>
  );
}

function Section({ title, children, on, style }: { title: string; children: ReactNode; on?: boolean; style?: CSSProperties }) {
  return (
    <div style={{ padding: 14, borderRadius: 8, background: "#fff", border: `1px solid ${on ? FB : "#dadde1"}`, boxShadow: on ? "0 0 0 3px rgba(24,119,242,.15)" : undefined, marginBottom: 10, ...style }}>
      <b style={{ fontSize: 14 }}>{title}</b>
      <div style={{ marginTop: 8 }}>{children}</div>
    </div>
  );
}

function Field({ k, v }: { k: string; v: ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "170px 1fr", alignItems: "center", gap: 10, marginTop: 6 }}>
      <span style={{ color: "#606770" }}>{k}</span>
      <span style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid #ccd0d5", minHeight: 30 }}>{v}</span>
    </div>
  );
}

// ── Administrador de eventos ─────────────────────────────
function EventsShell({ children, crumb }: { children: ReactNode; crumb: string }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f0f2f5", color: "#1c2b33", fontSize: 13 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", background: "#fff", borderBottom: "1px solid #dadde1" }}>
        <Glyph k="events" size={24} />
        <b>Administrador de eventos</b>
        <small style={{ marginLeft: 12, color: "#606770" }}>{crumb}</small>
      </div>
      <div style={{ position: "absolute", left: 16, right: 16, top: 62, bottom: 16 }}>{children}</div>
    </div>
  );
}

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t, d }: SceneProps) {
  return <TitleIntro t={t} d={d} title="Lanza tu primera campaña en Meta Ads" />;
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const leads = t > 11000 ? count(t, 11000, 14000, 0, 6) : 0;
  return (
    <div className="axr-vs axr-vs--dark">
      <Phone x={120} y={60} style={rise(inn(t, 0, 700), 50)}>
        <FeedAd t={t} />
      </Phone>
      <div style={{ ...panel, left: 480, top: 120, width: 700, padding: 0, overflow: "hidden", ...rise(inn(t, 5000, 600), 20) }}>
        <div style={{ padding: "12px 16px", borderBottom: "1px solid #dadde1", display: "flex", gap: 10, alignItems: "center" }}>
          <Glyph k="ads" size={22} />
          <b>Campañas</b>
        </div>
        <Grid
          cols={[
            { h: "Campaña", w: 230 },
            { h: "Entrega", w: 100 },
            { h: "Presupuesto", w: 120 },
            { h: "Finaliza", w: 110 },
            { h: "Resultados", w: 110, align: "right" },
          ]}
          rows={[[<b key="c">Kora · Leads · Dic</b>, <Tag key="a" tone="ok">● Activa</Tag>, "5 € / día", "en 7 días", <b key="r">{leads} leads</b>]]}
          t={t}
          at={5400}
          rowH={46}
          font={13.5}
        />
      </div>
      <div style={{ ...panel, left: 480, top: 280, width: 340, padding: 18, ...rise(inn(t, 9500, 600), 20) }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Glyph k="events" size={24} />
          <b>Píxel de Kora</b>
          <Tag tone="ok" style={{ marginLeft: "auto" }}>Activo</Tag>
        </div>
        {[
          ["PageView", "hace 1 min"],
          ["Lead", t > 11000 ? "hace unos segundos" : "…"],
        ].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", marginTop: 10, padding: "8px 10px", borderRadius: 8, background: k === "Lead" && t > 11000 ? "#fff4dc" : "#f7f6fb", fontSize: 14 }}>
            <span>{k}</span>
            <b style={{ color: "#0b7a6b" }}>{v}</b>
          </div>
        ))}
      </div>
      <div style={{ ...panel, left: 850, top: 280, width: 330, padding: 18, ...rise(inn(t, 15000, 600), 20) }}>
        <small style={{ color: MUTED }}>Coste por cliente potencial · ejemplo</small>
        <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.03em" }}>{(count(t, 15400, 17600, 0, 250) / 100).toFixed(2).replace(".", ",")} €</div>
        <small style={{ color: MUTED }}>15 € gastados ÷ 6 contactos. Medido, no estimado.</small>
      </div>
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
          Lo que vas a usar · <em>y lo que cuesta</em>
        </>
      }
      tools={[
        { k: "ads", name: "Ads Manager", role: "La campaña y los anuncios", at: 3800, plan: "Pagas el anuncio", paid: true },
        { k: "events", name: "Eventos", role: "Medir con el píxel", at: 8600 },
        { k: "canva", name: "Canva", role: "Las imágenes", at: 11800 },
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
      title="Necesitas esto antes de empezar"
      items={[
        { k: "ads", title: "Portfolio comercial de Meta", detail: "business.facebook.com", at: 3000 },
        { k: "page", title: "Página de Facebook (e Instagram profesional)", detail: "La identidad que firma el anuncio", at: 6500 },
        { k: "card", title: "Cuenta publicitaria + método de pago", detail: "Moneda y zona horaria: no se cambian después", at: 10000 },
        { k: "canva", title: "Canva (plan gratuito) y tu landing", detail: "Con formulario: es donde llegan los clics", at: 13000 },
      ]}
    />
  );
}

// ── 05 · El plan ──────────────────────────────────────────
function Plan({ t }: SceneProps) {
  const spent = track(t, [
    [16000, 0],
    [20500, 35],
  ]);
  return (
    <div className="axr-vs axr-vs--soft">
      <NoteCard t={t} title="Mi plan de campaña" sub="5 líneas · 4 minutos" rows={PLAN_EXAMPLE} starts={[9500, 11000, 12300, 13600, 14800]} color={FB} keyWidth={230} style={{ left: 60, top: 100, width: 820 }} />
      <div style={{ ...panel, left: 920, top: 100, width: 300, padding: 22, ...rise(inn(t, 3500, 600), 20) }}>
        <small style={{ color: KORA, fontWeight: 800, letterSpacing: ".1em", fontSize: 12 }}>CASO DE EJEMPLO (INVENTADO)</small>
        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "10px 0 8px" }}>
          <span style={{ width: 38, height: 38, borderRadius: 10, background: KORA, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800 }}>K</span>
          <b style={{ fontSize: 22 }}>Kora</b>
        </div>
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.45, color: "#3d3950" }}>Preparación de entrevistas en inglés para quien busca trabajo en empresas remotas.</p>
      </div>
      <div style={{ ...panel, left: 920, top: 340, width: 300, padding: 20, ...rise(inn(t, 15500, 600), 16) }}>
        <b style={{ fontSize: 15 }}>Tu tope, a la vista</b>
        <div style={{ display: "flex", gap: 4, marginTop: 12 }}>
          {[1, 2, 3, 4, 5, 6, 7].map((d) => (
            <div key={d} style={{ flex: 1, textAlign: "center" }}>
              <div style={{ height: 50, borderRadius: 6, background: "#f1f0f6", position: "relative", overflow: "hidden" }}>
                <i style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${Math.min(1, Math.max(0, spent / 5 - (d - 1))) * 100}%`, background: FB }} />
              </div>
              <small style={{ color: MUTED, fontSize: 11 }}>D{d}</small>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", fontSize: 14 }}>
          <span>Máximo</span>
          <b>{Math.round(spent)} € / 35 €</b>
        </div>
        <small style={{ display: "block", marginTop: 8, color: MUTED, fontSize: 12.5 }}>Dinero para aprender. Meta no garantiza resultados.</small>
      </div>
      <Turn t={t} at={21500} min={4} />
    </div>
  );
}

// ── 06 · El píxel ─────────────────────────────────────────
const PIXEL_CODE = [
  "<!-- Meta Pixel Code -->",
  "<script>!function(f,b,e,v,n,t,s){…}(window, document,'script',",
  "'https://connect.facebook.net/en_US/fbevents.js');",
  "fbq('init', '4410927731180256');",
  "fbq('track', 'PageView');</script>",
];

function Pixel({ t }: SceneProps) {
  const step = t < 4000 ? 0 : t < 9000 ? 1 : t < 13800 ? 2 : 3;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={step < 3 ? "business.facebook.com/events_manager" : "kora.framer.website · Ajustes · Código personalizado"} dark={step === 3} style={rise(inn(t, 0, 600), 30)}>
        {step < 3 ? (
          <EventsShell crumb={step === 0 ? "Orígenes de datos" : "Conectar orígenes de datos"}>
            {step === 0 && (
              <div style={{ height: "100%", display: "grid", placeItems: "center", background: "#fff", borderRadius: 8 }}>
                <div style={{ textAlign: "center" }}>
                  <b style={{ fontSize: 20 }}>Conecta tu web para medir lo que pasa en ella</b>
                  <div style={{ marginTop: 14 }}>
                    <span style={{ padding: "10px 18px", borderRadius: 6, background: FB, color: "#fff", fontWeight: 700 }}>＋ Conectar orígenes de datos</span>
                  </div>
                </div>
              </div>
            )}
            {step === 1 && (
              <div style={{ ...panel, position: "relative", margin: "40px auto", width: 520, padding: 24, ...pop(inn(t, 4000, 400)) }}>
                <b style={{ fontSize: 17 }}>Conectar un nuevo origen de datos</b>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 14 }}>
                  {["Web", "App", "Sin conexión", "Mensajes"].map((o) => (
                    <span key={o} style={{ padding: "14px 12px", borderRadius: 8, border: `2px solid ${o === "Web" && t > 5400 ? FB : "#dadde1"}`, fontWeight: 700, background: o === "Web" && t > 5400 ? "#e7f0ff" : "#fff" }}>
                      {o}
                    </span>
                  ))}
                </div>
                <div style={{ marginTop: 14 }}>
                  <small style={{ color: "#606770" }}>Nombre</small>
                  <div style={{ marginTop: 4, padding: "8px 10px", borderRadius: 6, border: "1px solid #ccd0d5" }}>
                    {typed("Píxel de Kora", t, 6400, 16)}
                    <Caret t={t} color={FB} />
                  </div>
                </div>
              </div>
            )}
            {step === 2 && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, height: "100%" }}>
                <div style={{ background: "#fff", borderRadius: 8, padding: 18 }}>
                  <b>¿Cómo quieres instalarlo?</b>
                  {["Usar una integración de socio", "Instalar el código manualmente"].map((o, i) => (
                    <div key={o} style={{ marginTop: 10, padding: 12, borderRadius: 8, border: `2px solid ${i === 1 && t > 10200 ? FB : "#dadde1"}`, background: i === 1 && t > 10200 ? "#e7f0ff" : "#fff", fontWeight: 600 }}>
                      {o}
                    </div>
                  ))}
                </div>
                <div style={{ background: "#1c1e21", borderRadius: 8, padding: 14, opacity: inn(t, 10800, 400) }}>
                  <small style={{ color: "#bcc0c4" }}>Código base</small>
                  <CodeLines lines={PIXEL_CODE} t={t} at={11000} every={150} />
                  <span style={{ display: "inline-block", marginTop: 10, padding: "7px 12px", borderRadius: 6, background: FB, color: "#fff", fontWeight: 700, fontSize: 12 }}>⧉ Copiar código</span>
                </div>
              </div>
            )}
          </EventsShell>
        ) : (
          <div style={{ position: "absolute", inset: 0, padding: 24, background: "#111", color: "#ddd" }}>
            <b style={{ color: "#fff" }}>Ajustes del sitio · Código personalizado</b>
            <small style={{ display: "block", color: "#999", marginTop: 4 }}>Inicio de la etiqueta &lt;head&gt;</small>
            <div style={{ marginTop: 10, padding: 14, borderRadius: 8, background: "#0b0b0c", border: "1px solid #333", minHeight: 160 }}>
              <CodeLines lines={PIXEL_CODE} t={t} at={14300} every={90} hl={[3, 4]} />
            </div>
            <small style={{ display: "block", color: "#999", marginTop: 16 }}>Al enviar el formulario</small>
            <div style={{ marginTop: 6, padding: 14, borderRadius: 8, background: "#0b0b0c", border: `1px solid ${t > 19000 ? KORA_ACC : "#333"}` }}>
              <CodeLines lines={["<!-- Evento de conversión -->", "fbq('track', 'Lead');"]} t={t} at={19300} every={300} hl={[1]} />
            </div>
          </div>
        )}
      </AppWindow>
      <Toast t={t} at={12400} until={13800} x={540} y={560}>
        ✓ Código copiado
      </Toast>
      <Keys t={t} at={14000} label="⌘ V" x={900} y={560} />
      <Toast t={t} at={23000} until={25800} x={430} y={70} tone="ok">
        ✓ Publicado · el píxel ya está en tu landing
      </Toast>
      <Cursor
        t={t}
        path={[
          [600, [800, 500]],
          [3000, [640, 395]],
          [4800, [640, 395]],
          [5300, [500, 250]],
          [8400, [700, 450]],
          [9800, [440, 245]],
          [12000, [760, 430]],
          [13000, [760, 470]],
        ]}
        clicks={[3300, 5400, 10200, 12300]}
        hidden={t > 13600}
      />
    </div>
  );
}

// ── 07 · Probar eventos ───────────────────────────────────
function PixelPrueba({ t }: SceneProps) {
  const pv = t > 4200;
  const lead = t > 8400;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={640} h={600} url="business.facebook.com/events_manager · Probar eventos" style={rise(inn(t, 0, 600), 30)}>
        <EventsShell crumb="Píxel de Kora › Probar eventos">
          <div style={{ background: "#fff", borderRadius: 8, padding: 18, height: "100%" }}>
            <b>Probar eventos del navegador</b>
            <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
              <span style={{ flex: 1, padding: "8px 10px", borderRadius: 6, border: "1px solid #ccd0d5" }}>https://kora.framer.website</span>
              <span style={{ padding: "8px 12px", borderRadius: 6, background: FB, color: "#fff", fontWeight: 700 }}>Abrir web</span>
            </div>
            <small style={{ display: "block", marginTop: 16, color: "#606770" }}>Eventos recibidos</small>
            {[
              { k: "PageView", on: pv, at: 4200 },
              { k: "Lead", on: lead, at: 8400 },
            ].map((e) => (
              <div key={e.k} style={{ marginTop: 8, padding: "12px 14px", borderRadius: 8, border: "1px solid #dadde1", display: "flex", justifyContent: "space-between", background: e.on && t < e.at + 2500 ? "#fff4dc" : "#fff", opacity: e.on ? 1 : 0.4, ...(e.on ? rise(inn(t, e.at, 400), 8) : {}) }}>
                <b>{e.k}</b>
                <span style={{ color: e.on ? "#0b7a6b" : "#606770", fontWeight: 700 }}>{e.on ? "Recibido" : "Esperando…"}</span>
              </div>
            ))}
            {t > 11500 && (
              <div style={{ marginTop: 16, padding: 12, borderRadius: 8, background: "#fdecea", color: "#5a2420", ...rise(inn(t, 11500, 400), 8) }}>
                <b>¿No llega?</b> Revisa que el código está en el &lt;head&gt;, que has vuelto a publicar y que no hay un bloqueador activo.
              </div>
            )}
          </div>
        </EventsShell>
      </AppWindow>
      <AppWindow x={730} y={60} w={490} h={540} url="kora.framer.website" style={rise(inn(t, 3000, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, padding: 26, background: "#faf8ff", color: INK }}>
          <b style={{ fontSize: 13, letterSpacing: ".12em", color: KORA }}>KORA</b>
          <h3 style={{ margin: "14px 0 8px", fontSize: 28, lineHeight: 1.1, letterSpacing: "-0.02em" }}>Tu entrevista en inglés, sin nervios</h3>
          <p style={{ margin: 0, color: MUTED, fontSize: 14 }}>Clase de prueba gratis de 20 minutos con una persona.</p>
          <div style={{ marginTop: 20, display: "grid", gap: 10 }}>
            <div style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #ddd", background: "#fff" }}>{typed("Alex", t, 5600, 10) || <span style={{ color: "#aaa" }}>Nombre</span>}</div>
            <div style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #ddd", background: "#fff" }}>{typed("alex@correo.test", t, 6300, 20) || <span style={{ color: "#aaa" }}>Email</span>}</div>
            <span style={{ padding: "12px", borderRadius: 8, background: lead ? OK : KORA, color: "#fff", fontWeight: 800, textAlign: "center" }}>{lead ? "✓ ¡Hecho! Te escribimos hoy" : "Quiero mi clase gratis"}</span>
          </div>
        </div>
      </AppWindow>
      <Cursor
        t={t}
        path={[
          [1500, [500, 250]],
          [2800, [612, 168]],
          [5200, [900, 330]],
          [6100, [900, 380]],
          [7800, [975, 432]],
          [9500, [900, 520]],
        ]}
        clicks={[2900, 5300, 6200, 8000]}
      />
      <Turn t={t} at={16500} min={7} />
    </div>
  );
}

// ── 08 · Canva ────────────────────────────────────────────
function CanvaScene({ t }: SceneProps) {
  const built = prog(t, 3500, 15500);
  const vertical = t > 16000;
  const words = ["Tu", "entrevista", "en", "inglés,", "sin", "nervios"];
  const wc = Math.min(6, Math.floor(prog(t, 6500, 9500) * 6.99));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url={vertical ? "canva.com/design · Historia 1080 × 1920" : "canva.com/design · Publicación 1080 × 1080"} style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "#ebecf0", color: INK }}>
          <nav style={{ width: 70, background: "#fff", borderRight: `1px solid ${LINE}`, display: "grid", alignContent: "start", gap: 16, padding: "14px 0", justifyItems: "center", fontSize: 10.5, color: MUTED }}>
            {["Diseño", "Elementos", "Texto", "Marca", "Subidos"].map((x, i) => (
              <span key={x} style={{ display: "grid", justifyItems: "center", gap: 4, color: (i === 2 && t > 5500 && t < 10500) || (i === 1 && t > 10500 && t < 15500) ? "#7d2ae8" : MUTED }}>
                <i style={{ width: 22, height: 22, borderRadius: 6, background: "#f1f0f6" }} />
                {x}
              </span>
            ))}
          </nav>
          <aside style={{ width: 250, background: "#fff", borderRight: `1px solid ${LINE}`, padding: 14 }}>
            <b style={{ fontSize: 13 }}>{t < 10500 ? "Texto" : "Elementos"}</b>
            <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
              {(t < 10500 ? ["Añadir un título", "Añadir un subtítulo", "Añadir texto"] : ["Ilustraciones", "Formas", "Fotos"]).map((x, i) => (
                <span key={x} style={{ padding: "10px 12px", borderRadius: 8, background: "#f4f4f7", fontWeight: i === 0 ? 800 : 500, fontSize: i === 0 ? 15 : 13 }}>
                  {x}
                </span>
              ))}
            </div>
          </aside>
          <div style={{ flex: 1, display: "grid", placeItems: "center", position: "relative" }}>
            {!vertical ? (
              <div style={{ position: "relative", boxShadow: "0 10px 30px rgba(0,0,0,.15)" }}>
                <KoraAd w={380} built={built} />
                {t > 6500 && t < 9800 && (
                  <div style={{ position: "absolute", left: 22, top: 30, padding: 4, border: "2px solid #7d2ae8", borderRadius: 4, fontSize: 30, fontWeight: 800, color: "transparent", width: 190, height: 120 }}>
                    <span style={{ position: "absolute", top: -26, left: 0, fontSize: 12, color: "#7d2ae8", fontWeight: 700 }}>{wc} / 6 palabras</span>
                    {words.slice(0, wc).join(" ")}
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: "flex", gap: 30, alignItems: "center" }}>
                <KoraAd w={180} style={{ boxShadow: "0 10px 30px rgba(0,0,0,.15)", opacity: 0.6 }} />
                <KoraAd w={250} vertical built={prog(t, 20500, 23500)} style={{ boxShadow: "0 10px 30px rgba(0,0,0,.15)", transform: "scale(.92)" }} />
              </div>
            )}
            <span style={{ position: "absolute", top: 12, right: 14, padding: "7px 14px", borderRadius: 8, background: "#7d2ae8", color: "#fff", fontWeight: 700, fontSize: 12.5 }}>Compartir · Descargar PNG</span>
          </div>
        </div>
      </AppWindow>
      <Rule t={t} at={6000} until={11000} label="La regla" style={{ left: 60, bottom: 110 }}>
        Una idea. Seis palabras como mucho.
      </Rule>
      <Rule t={t} at={20000} until={23400} label="Plan gratuito" style={{ left: 60, bottom: 110 }}>
        Diseño nuevo de 1080 × 1920 y copia los elementos.
      </Rule>
      <Turn t={t} at={23500} min={8} />
    </div>
  );
}

// ── 09 · La campaña ───────────────────────────────────────
function Campana({ t }: SceneProps) {
  const modal = t > 1800 && t < 12000;
  const objs = ["Reconocimiento", "Tráfico", "Interacción", "Clientes potenciales", "Promoción de la app", "Ventas"];
  const pick = t > 4200;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="adsmanager.facebook.com" style={rise(inn(t, 0, 600), 30)}>
        {t < 12000 ? (
          <AdsShell right={<span style={{ padding: "7px 16px", borderRadius: 6, background: FB_GREEN, color: "#fff", fontWeight: 700 }}>＋ Crear</span>}>
            <div style={{ padding: 30, color: "#606770", textAlign: "center" }}>Todavía no tienes campañas.</div>
          </AdsShell>
        ) : (
          <Editor t={t} level={0}>
            <Section title="Nombre de la campaña" on={t < 16000}>
              <Field k="Nombre" v={<b>Kora · Leads · Dic</b>} />
            </Section>
            <Section title="Categorías especiales de anuncios" on={t > 16000}>
              <div style={{ color: "#606770" }}>Declara si tus anuncios tratan de crédito, empleo, vivienda o temas sociales, electorales o políticos.</div>
              <Field k="Categorías" v={<span style={{ color: "#606770" }}>Ninguna (no aplica a Kora)</span>} />
            </Section>
            <Section title="Objetivo">
              <Field k="Objetivo de la campaña" v={<b>Clientes potenciales</b>} />
            </Section>
          </Editor>
        )}
        {modal && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.35)", display: "grid", placeItems: "center" }}>
            <div style={{ ...panel, position: "relative", width: 640, padding: 24, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, ...pop(inn(t, 1800, 400)) }}>
              <div>
                <b style={{ fontSize: 17 }}>Elige un objetivo</b>
                <div style={{ marginTop: 12, display: "grid", gap: 6 }}>
                  {objs.map((o) => (
                    <div key={o} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 8, background: o === "Clientes potenciales" && pick ? "#e7f0ff" : undefined, fontWeight: o === "Clientes potenciales" && pick ? 700 : 500 }}>
                      <span style={{ width: 16, height: 16, borderRadius: "50%", border: `2px solid ${o === "Clientes potenciales" && pick ? FB : "#bcc0c4"}`, boxShadow: o === "Clientes potenciales" && pick ? `inset 0 0 0 3px #fff, inset 0 0 0 8px ${FB}` : undefined }} />
                      {o}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ padding: 14, borderRadius: 10, background: "#f7f8fa", opacity: pick ? 1 : 0.3 }}>
                <b>Clientes potenciales</b>
                <p style={{ fontSize: 13, color: "#606770", lineHeight: 1.45 }}>Consigue contactos para tu negocio: formularios, mensajes, llamadas o registros en tu web.</p>
                <small style={{ color: "#606770" }}>Encaja con: dejar el email en tu landing.</small>
              </div>
              {t > 8000 && (
                <div style={{ gridColumn: "1 / 3", ...rise(inn(t, 8000, 400), 8) }}>
                  <small style={{ color: "#606770" }}>Nombre de la campaña</small>
                  <div style={{ marginTop: 4, padding: "8px 10px", borderRadius: 6, border: `2px solid ${FB}` }}>
                    {typed("Kora · Leads · Dic", t, 8400, 12)}
                    <Caret t={t} color={FB} />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </AppWindow>
      <Rule t={t} at={9200} until={12400} label="El nombre" style={{ left: 60, bottom: 110 }}>
        Negocio · objetivo · mes. Lo entenderás dentro de tres meses.
      </Rule>
      <Cursor
        t={t}
        path={[
          [500, [700, 500]],
          [1500, [1150, 75]],
          [3600, [500, 330]],
          [4100, [470, 323]],
          [7600, [600, 420]],
          [11000, [700, 500]],
          [16000, [540, 330]],
        ]}
        clicks={[1600, 4200, 8200]}
      />
    </div>
  );
}

// ── 10 · El conjunto de anuncios ──────────────────────────
function Conjunto({ t }: SceneProps) {
  const scroll = track(t, [
    [0, 0],
    [10500, 0],
    [11500, 150],
    [17000, 150],
    [18000, 330],
    [22500, 330],
    [23500, 470],
  ]);
  const age = [Math.round(track(t, [[19000, 18], [20500, 25]])), Math.round(track(t, [[19000, 65], [20500, 45]]))];
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="adsmanager.facebook.com · Editar conjunto de anuncios">
        <Editor t={t} level={1}>
          <div style={{ transform: `translateY(${-scroll}px)` }}>
            <Section title="Conversión" on={t > 5000 && t < 11000}>
              <Field k="Ubicación de la conversión" v={t > 5800 ? <b>Sitio web</b> : "—"} />
              <Field k="Objetivo de rendimiento" v="Maximizar el número de conversiones" />
              <Field k="Píxel" v={t > 7600 ? <b>Píxel de Kora</b> : "—"} />
              <Field k="Evento de conversión" v={t > 9000 ? <b>Cliente potencial</b> : "—"} />
            </Section>
            <Section title="Presupuesto y calendario" on={t > 11000 && t < 17500}>
              <Field k="Presupuesto" v={<span>Diario · <b>{typed("5,00 €", t, 12000, 8)}</b></span>} />
              <Field k="Inicio" v="Hoy" />
              <Field k="Finalización" v={t > 14200 ? <b>Dentro de 7 días</b> : "Sin fecha de finalización"} />
              <div style={{ marginTop: 8, color: "#0b7a6b", fontWeight: 700, opacity: inn(t, 15000, 400) }}>Gasto máximo: 35 € (5 € × 7 días)</div>
            </Section>
            <Section title="Público" on={t > 17500 && t < 23000}>
              <Field k="Ubicaciones" v={<b>España</b>} />
              <Field k="Edad" v={<b>{age[0]} – {age[1]}</b>} />
              <Field k="Idioma" v="Cualquiera" />
              <div style={{ marginTop: 8, color: "#606770" }}>Si Meta propone ampliar el público, déjalo: con poco presupuesto ayuda a aprender.</div>
            </Section>
            <Section title="Ubicaciones" on={t > 23000}>
              <Field k="Ubicaciones Advantage+" v={<b>Activadas (recomendado)</b>} />
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                {["Feed", "Historias", "Reels", "Explorar"].map((p, i) => (
                  <Tag key={p} tone="info" style={pop(inn(t, 23600 + i * 300, 300))}>
                    {p}
                  </Tag>
                ))}
              </div>
            </Section>
          </div>
        </Editor>
      </AppWindow>
      <div style={{ ...panel, left: 940, top: 120, width: 250, padding: 16, ...rise(inn(t, 17800, 500), 12) }}>
        <small style={{ color: "#606770" }}>Tamaño estimado del público</small>
        <div style={{ height: 10, borderRadius: 5, marginTop: 10, background: "linear-gradient(90deg,#e4462f,#ffb547,#42b72a)", position: "relative" }}>
          <i style={{ position: "absolute", top: -4, left: `${track(t, [[19000, 30], [20800, 62]])}%`, width: 4, height: 18, background: INK, borderRadius: 2 }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#606770", marginTop: 4 }}>
          <span>Específico</span>
          <span>Amplio</span>
        </div>
      </div>
    </div>
  );
}

// ── 11 · El anuncio ───────────────────────────────────────
function Anuncio({ t }: SceneProps) {
  const prim = typed(PRIMARY, t, 5600, 26);
  const head = typed(HEADLINE, t, 12300, 20);
  const url = typed("https://kora.framer.website", t, 16800, 26);
  const utm = typed("utm_source=meta&utm_medium=paid&utm_campaign=kora-leads-dic", t, 18200, 34);
  const chars = PRIMARY.length;
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="adsmanager.facebook.com · Editar anuncio">
        <Editor t={t} level={2}>
          <div style={{ display: "flex", gap: 14 }}>
            <div style={{ flex: 1 }}>
              <Section title="Contenido multimedia" on={t < 5000}>
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ ...pop(inn(t, 1500, 400)) }}>
                    <KoraAd w={64} />
                  </div>
                  <div style={{ ...pop(inn(t, 2600, 400)) }}>
                    <KoraAd w={40} vertical />
                  </div>
                  <small style={{ color: "#606770", alignSelf: "center" }}>1:1 para feed · 9:16 para historias y reels</small>
                </div>
              </Section>
              <Section title="Texto principal" on={t > 5000 && t < 12000}>
                <div style={{ minHeight: 44, padding: "6px 10px", borderRadius: 6, border: "1px solid #ccd0d5", lineHeight: 1.4 }}>
                  {prim}
                  {t > 5600 && t < 11500 && <Caret t={t} color={FB} />}
                </div>
                <small style={{ color: prim.length <= 125 ? "#0b7a6b" : BAD }}>{prim.length} / 125 caracteres{prim.length === chars ? " · se lee sin cortar" : ""}</small>
              </Section>
              <Section title="Titular y botón" on={t > 12000 && t < 16500}>
                <Field k="Titular" v={head} />
                <Field k="Llamada a la acción" v={t > 14200 ? <b>Registrarte</b> : "Más información"} />
              </Section>
              <Section title="Destino" on={t > 16500 && t < 21500}>
                <Field k="URL del sitio web" v={url} />
                <Field k="Parámetros de URL" v={<span style={{ fontSize: 11.5 }}>{utm}</span>} />
              </Section>
            </div>
            <div style={{ width: 250, flex: "none" }}>
              <small style={{ color: "#606770" }}>Vista previa · {t > 22500 ? "Historias" : "Feed"}</small>
              <div style={{ marginTop: 6, borderRadius: 12, overflow: "hidden", background: "#fff", border: "1px solid #dadde1", boxShadow: t > 21500 ? `0 0 0 3px rgba(24,119,242,.25)` : undefined }}>
                {t > 22500 ? (
                  <div style={{ display: "grid", placeItems: "center", background: "#111", padding: 8 }}>
                    <KoraAd w={150} vertical />
                  </div>
                ) : (
                  <div style={{ fontSize: 11 }}>
                    <div style={{ padding: "8px 10px" }}>
                      <b>kora.english</b> · <span style={{ color: MUTED }}>Publicidad</span>
                    </div>
                    <div style={{ padding: "0 10px 8px", lineHeight: 1.35 }}>{prim || "…"}</div>
                    <KoraAd w={248} />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 10px", background: "#f3f2f8" }}>
                      <b>{head || "Titular"}</b>
                      <span style={{ padding: "4px 8px", borderRadius: 6, background: "#e4e6eb", fontWeight: 700 }}>{t > 14200 ? "Registrarte" : "Más información"}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Editor>
      </AppWindow>
    </div>
  );
}

// ── 12 · Publicar ─────────────────────────────────────────
function Publicar({ t }: SceneProps) {
  const status = t < 2500 ? "Borrador" : t < 7500 ? "En revisión" : "Activa";
  const tone = status === "Activa" ? "ok" : status === "En revisión" ? "warn" : "mute";
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow x={60} y={30} w={1160} h={600} url="adsmanager.facebook.com">
        <AdsShell>
          <Grid
            cols={[
              { h: "Campaña", w: 260 },
              { h: "Entrega", w: 150 },
              { h: "Presupuesto", w: 130 },
              { h: "Finaliza", w: 140 },
              { h: "Importe gastado", w: 140, align: "right" },
              { h: "Resultados", w: 110, align: "right" },
            ]}
            rows={[[<b key="c">Kora · Leads · Dic</b>, <Tag key="s" tone={tone}>● {status}</Tag>, "5,00 € diario", "en 7 días", status === "Activa" ? `${track(t, [[8000, 0], [12000, 0.42]]).toFixed(2).replace(".", ",")} €` : "0,00 €", "—"]]}
            t={t}
            at={-1000}
            rowH={50}
            font={13.5}
          />
          {t > 2500 && t < 7500 && (
            <div style={{ margin: 20, padding: 16, borderRadius: 10, background: "#fff8e6", fontSize: 14, ...rise(inn(t, 2600, 400), 8) }}>
              <b>Tu anuncio se está revisando.</b> Meta comprueba que cumple sus políticas. Suele tardar unas horas; te avisará cuando termine.
            </div>
          )}
          {t > 11500 && (
            <div style={{ margin: 20, display: "flex", gap: 14, ...rise(inn(t, 11500, 500), 10) }}>
              {[
                ["Presupuesto", "5 € al día"],
                ["Fecha de fin", "en 7 días"],
                ["Gasto máximo", "35 €"],
              ].map(([k, v]) => (
                <div key={k} style={{ flex: 1, padding: 16, borderRadius: 10, background: "#f1fbf8", border: "1px solid #bfe7dd" }}>
                  <small style={{ color: "#0b7a6b", fontWeight: 700 }}>{k}</small>
                  <div style={{ fontSize: 24, fontWeight: 800 }}>{v}</div>
                </div>
              ))}
            </div>
          )}
        </AdsShell>
      </AppWindow>
      <Toast t={t} at={600} until={2400} x={500} y={560} tone="ok">
        ✓ Publicado
      </Toast>
      <Turn t={t} at={15000} min={10} />
    </div>
  );
}

// ── 13 · Las métricas ─────────────────────────────────────
function Metricas({ t }: SceneProps) {
  const cards = [
    { k: "Impresiones", v: es(count(t, 1000, 3000, 0, 4200)), at: 600, hl: [6000, 12000] },
    { k: "CTR del enlace", v: `${(count(t, 6200, 8000, 0, 145) / 100).toFixed(2).replace(".", ",")} %`, at: 6000, hl: [6000, 12000] },
    { k: "Clics en el enlace", v: String(count(t, 12000, 13500, 0, 61)), at: 12000, hl: [12000, 17500] },
    { k: "Coste por cliente potencial", v: `${(count(t, 17600, 19500, 0, 250) / 100).toFixed(2).replace(".", ",")} €`, at: 17500, hl: [17500, 22500] },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={{ ...rise(inn(t, 0)), top: 50 }}>
        Día 3 · <em>cuatro números</em>
      </h2>
      <div style={{ position: "absolute", left: 0, right: 0, top: 112, textAlign: "center", color: "#d4cffa", fontSize: 15, opacity: inn(t, 800, 500) }}>Números del ejemplo, con 15 € gastados. Los tuyos serán otros.</div>
      {cards.map((c, i) => {
        const on = t >= c.hl[0] && t < c.hl[1];
        return (
          <div key={c.k} style={{ ...panel, left: 90 + i * 280, top: 170, width: 250, padding: 20, ...pop(inn(t, c.at, 500)), boxShadow: on ? "0 0 0 3px #ffb547, 0 24px 60px rgba(0,0,0,.35)" : panel.boxShadow }}>
            <small style={{ color: MUTED }}>{c.k}</small>
            <div style={{ fontSize: 38, fontWeight: 800, letterSpacing: "-0.03em" }}>{c.v}</div>
          </div>
        );
      })}
      {[
        { at: 7500, until: 12000, txt: "Casi nadie hace clic → cambia la imagen, no el público." },
        { at: 12500, until: 17500, txt: "Clics pero ningún contacto → revisa la landing." },
        { at: 18000, until: 22500, txt: "Compara el coste por contacto con lo que vale para ti un cliente." },
        { at: 22500, until: 27000, txt: "No edites cada día: los cambios grandes reinician el aprendizaje." },
      ].map((r) => {
        const o = window_(t, r.at, r.until);
        if (o <= 0) return null;
        return (
          <div key={r.txt} style={{ position: "absolute", left: 190, right: 190, top: 330, padding: "22px 26px", borderRadius: 18, background: "#ffb547", color: INK, fontSize: 24, fontWeight: 700, textAlign: "center", opacity: o, transform: `translateY(${(1 - o) * 14}px)` }}>
            {r.txt}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 190, right: 190, top: 450, display: "flex", justifyContent: "space-between", opacity: inn(t, 22500, 500) }}>
        {["D1", "D2", "D3", "D4", "D5", "D6", "D7"].map((d, i) => (
          <span key={d} style={{ width: 70, padding: "10px 0", textAlign: "center", borderRadius: 10, background: i === 2 || i === 6 ? "#fff" : "rgba(255,255,255,.1)", color: i === 2 || i === 6 ? INK : "#d4cffa", fontWeight: 700 }}>
            {d}
            <br />
            <small style={{ fontSize: 11 }}>{i === 2 ? "mirar" : i === 6 ? "decidir" : "esperar"}</small>
          </span>
        ))}
      </div>
    </div>
  );
}

// ── 14 · Errores ──────────────────────────────────────────
function Errores({ t }: SceneProps) {
  return (
    <ErrorsRow
      t={t}
      heading={
        <>
          3 errores que vemos <em>siempre</em>
        </>
      }
      cards={[
        {
          at: 3500,
          title: "Píxel sin probar",
          fix: "Lead recibido antes de publicar",
          bad: (
            <div style={{ display: "grid", gap: 6, width: "100%" }}>
              <span>PageView · esperando…</span>
              <span>Lead · esperando…</span>
            </div>
          ),
          good: (
            <div style={{ display: "grid", gap: 6, width: "100%" }}>
              <Tag tone="ok">PageView · Recibido</Tag>
              <Tag tone="ok">Lead · Recibido</Tag>
            </div>
          ),
        },
        {
          at: 8000,
          title: "Público diminuto",
          fix: "País y edad, sin afinar de más",
          bad: <span style={{ color: MUTED }}>Madrid · 31–33 · interés en «entrevistas en inglés para UX»</span>,
          good: <span>España · 25–45 · ampliación de Meta activada</span>,
        },
        {
          at: 12500,
          title: "Imagen llena de texto",
          fix: "Una idea, grande",
          bad: <span style={{ fontSize: 11, color: MUTED, lineHeight: 1.3 }}>Clases de inglés con profesionales nativos expertos en entrevistas para empresas remotas internacionales. ¡Apúntate ya a nuestra clase gratis!</span>,
          good: <KoraAd w={130} />,
        },
      ]}
    />
  );
}

// ── 15 · Comprobación final ───────────────────────────────
function Prueba({ t }: SceneProps) {
  const checks = [
    { at: 2500, k: "Campaña activa", v: "5 € al día · fin en 7 días" },
    { at: 7000, k: "Vista previa en el móvil", v: "Feed e historias, legibles" },
    { at: 12000, k: "Evento Lead", v: "Recibido al enviar el formulario" },
    { at: 16000, k: "Revisión del día 3", v: "Apuntada en el calendario" },
  ];
  const story = t > 9200 && t < 12000;
  return (
    <div className="axr-vs axr-vs--dark">
      <Phone x={130} y={56} scale={1}>
        {story ? (
          <div style={{ position: "absolute", inset: 0, background: "#111", display: "grid", placeItems: "center" }}>
            <KoraAd w={276} vertical />
          </div>
        ) : (
          <FeedAd t={t} />
        )}
      </Phone>
      <div style={{ ...panel, left: 520, top: 80, width: 640, padding: 26 }}>
        <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: ".1em", color: "#5b4bf5" }}>COMPROBACIÓN FINAL</span>
        <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
          {checks.map((c) => {
            const done = t > c.at + 900;
            return (
              <div key={c.k} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 14, border: `1px solid ${done ? "#bfe7dd" : LINE}`, background: done ? "#f1fbf8" : "#fff", ...rise(inn(t, c.at, 500), 10) }}>
                <span style={{ width: 28, height: 28, borderRadius: 8, display: "grid", placeItems: "center", background: done ? OK : "#fff", border: `2px solid ${done ? OK : "#cfcbe3"}`, color: "#fff", fontWeight: 800 }}>{done ? "✓" : ""}</span>
                <span>
                  <b style={{ fontSize: 18 }}>{c.k}</b>
                  <br />
                  <small style={{ color: MUTED, fontSize: 14 }}>{c.v}</small>
                </span>
              </div>
            );
          })}
        </div>
      </div>
      {t > 16200 && (
        <div style={{ ...panel, left: 520, top: 520, width: 640, padding: "14px 18px", display: "flex", alignItems: "center", gap: 12, ...rise(inn(t, 16200, 500), 10) }}>
          <Glyph k="calendly" size={30} />
          <span>
            <b>Jueves · 10:00 · Revisar campaña Kora</b>
            <br />
            <small style={{ color: MUTED }}>CTR del enlace, clics, leads y coste por lead</small>
          </span>
        </div>
      )}
      <Turn t={t} at={19500} min={4} />
    </div>
  );
}

// ── 16 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  return (
    <Closing
      t={t}
      items={[
        ["Resultado", "Campaña publicada, midiendo leads y con tope de gasto"],
        ["Plantilla", "Plan, estructura de campaña y fórmulas de texto"],
        ["Checklist", "Tope, píxel, Lead, creatividades, UTM y revisión"],
      ]}
      next="LinkedIn B2B: tus primeros 20 clientes potenciales"
    />
  );
}

export const SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  plan: Plan,
  pixel: Pixel,
  "pixel-prueba": PixelPrueba,
  canva: CanvaScene,
  campana: Campana,
  conjunto: Conjunto,
  anuncio: Anuncio,
  publicar: Publicar,
  metricas: Metricas,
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
