"use client";

import type { ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import {
  Camera,
  Caret,
  Cursor,
  Spot,
  ease,
  inn,
  pop,
  prog,
  rise,
  track,
  typed,
  typingDone,
  window_,
} from "@/components/challenges/player/anim";
import {
  AppWindow,
  CodeLines,
  Keys,
  ORBITA_DEFAULT_HEADLINE,
  ORBITA_HEADLINE,
  OrbitaLanding,
  Toast,
  ToolGlyph,
  type SceneProps,
} from "@/components/challenges/videos/kit";
import { BRIEF_EXAMPLE, PROMPT_HEADLINES } from "@/lib/challenges/videos/landing-page";

// ══════════════════════════════════════════════════════════
//  Challenge 02 · Construye tu landing page en 45 minutos
//  Las 16 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/landing-page.ts: los instantes de aquí van atados a
//  esos subtítulos, así que si se mueve uno hay que mover el otro.
// ══════════════════════════════════════════════════════════

const VIOLET = "#5b4bf5";
const FRAMER_BLUE = "#0a84ff";
const BRAND = "#6a3df0";

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Construye tu landing page en 45 minutos".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle
          cx="150"
          cy="150"
          r="120"
          stroke="url(#vs-ring)"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - ring)}
          transform="rotate(-90 150 150)"
        />
        <defs>
          <linearGradient id="vs-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#8d7dff" />
            <stop offset="1" stopColor="#ff6a4d" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#b9b2ff" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE
        </span>
        <h1>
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

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const scroll = track(t, [
    [0, 0],
    [8800, 0],
    [10600, 300],
    [12200, 300],
    [13800, 640],
  ]);
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [1200, [640, 360, 1]],
          [4600, [500, 260, 1.45]],
          [8600, [500, 260, 1.45]],
          [9600, [640, 360, 1]],
          [16000, [640, 360, 1]],
        ]}
      >
        <AppWindow x={190} y={44} w={900} h={560} url="orbita.framer.website" style={rise(inn(t, 0, 700), 40)}>
          <OrbitaLanding headline={ORBITA_HEADLINE} color={BRAND} showForm scroll={scroll} t={t} />
        </AppWindow>
        <Spot t={t} at={5000} until={9000} x={240} y={178} w={460} h={110} />
        <div className="axr-vs__badge" style={{ left: 1010, top: 150, ...pop(inn(t, 15000, 520)) }}>
          <ToolGlyph tool="ga" size={30} />
          <span>
            <b>Google Analytics</b>
            <small>midiendo · tiempo real</small>
          </span>
          <i>✓</i>
        </div>
        <div className="axr-vs__badge" style={{ left: 1010, top: 236, ...pop(inn(t, 16200, 520)) }}>
          <ToolGlyph tool="meta" size={30} />
          <span>
            <b>Meta Pixel</b>
            <small>evento Lead activo</small>
          </span>
          <i>✓</i>
        </div>
        <div className="axr-vs__badge" style={{ left: 1010, top: 322, ...pop(inn(t, 17400, 520)) }}>
          <ToolGlyph tool="mail" size={30} />
          <span>
            <b>Formulario</b>
            <small>envíos a tu correo</small>
          </span>
          <i>✓</i>
        </div>
      </Camera>
    </div>
  );
}

// ── 03 · Las herramientas ─────────────────────────────────
function Herramientas({ t }: SceneProps) {
  const tools = [
    { tool: "gemini" as const, name: "Gemini", role: "Estructura y textos", at: 4000, x: 110 },
    { tool: "framer" as const, name: "Framer", role: "Construir y publicar", at: 7500, x: 410 },
    { tool: "ga" as const, name: "Google Analytics", role: "Medir visitas y leads", at: 11000, x: 710 },
    { tool: "meta" as const, name: "Meta Pixel", role: "Medir para anuncios", at: 11700, x: 1010 },
  ];
  const flow = prog(t, 4600, 13000);
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        4 herramientas · <em>0 € para empezar</em>
      </h2>
      <svg className="axr-vs__flow" width="1280" height="720" aria-hidden>
        <path
          d="M250 380 C 330 300, 390 300, 470 380 S 610 460, 770 380 S 980 300, 1070 380"
          stroke="rgba(185,178,255,.5)"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 10"
          strokeDashoffset={-t / 30}
          pathLength={1000}
          style={{ clipPath: `inset(0 ${(1 - flow) * 100}% 0 0)` }}
        />
      </svg>
      {tools.map((x) => {
        const p = inn(t, x.at, 600);
        return (
          <div key={x.name} className="axr-vs__tool" style={{ left: x.x, ...pop(p) }}>
            <ToolGlyph tool={x.tool} size={64} />
            <b>{x.name}</b>
            <span>{x.role}</span>
            <small>Plan gratuito</small>
          </div>
        );
      })}
    </div>
  );
}

// ── 04 · Las cuentas ──────────────────────────────────────
function Cuentas({ t }: SceneProps) {
  const items = [
    { tool: "google" as const, title: "Cuenta de Google", detail: "Para Gemini y Google Analytics", at: 3500 },
    { tool: "framer" as const, title: "Framer (plan Free)", detail: "framer.com → Sign up", at: 8000 },
    { tool: "meta" as const, title: "Meta Business", detail: "business.facebook.com · sólo si harás anuncios", at: 11500 },
  ];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__card axr-vs__card--list" style={rise(inn(t, 0, 600), 30)}>
        <span className="axr-vs__card-kicker">Preparación · 1 de 2</span>
        <h3>Ten estas cuentas abiertas</h3>
        <ul>
          {items.map((it, i) => {
            const done = t > it.at + 700;
            return (
              <li key={it.title} style={rise(inn(t, 500 + i * 300), 12)} className={done ? "is-done" : undefined}>
                <span className="axr-vs__check" style={{ transform: `scale(${done ? 1 : 0.9})` }}>
                  {done ? "✓" : ""}
                </span>
                <ToolGlyph tool={it.tool} size={34} />
                <span>
                  <b>{it.title}</b>
                  <small>{it.detail}</small>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <Cursor
        t={t}
        path={[
          [1500, [900, 620]],
          [3300, [392, 268]],
          [7700, [392, 268]],
          [8100, [392, 356]],
          [11300, [392, 356]],
          [11700, [392, 444]],
          [14000, [620, 560]],
        ]}
        clicks={[3500, 8100 + 200, 11700]}
      />
    </div>
  );
}

// ── 05 · El brief ─────────────────────────────────────────
function Brief({ t }: SceneProps) {
  const lines = BRIEF_EXAMPLE.split("\n").map((l) => {
    const [k, ...v] = l.split(":");
    return { k, v: v.join(":").trim() };
  });
  const starts = [4600, 6600, 8600, 10200, 12400];
  return (
    <div className="axr-vs axr-vs--soft">
      <div className="axr-vs__note" style={rise(inn(t, 0, 600), 30)}>
        <div className="axr-vs__note-head">
          <span>📝 Mi brief</span>
          <small>5 líneas · 3 minutos</small>
        </div>
        {lines.map((l, i) => {
          const txt = typed(l.v, t, starts[i], 46);
          const active = t >= starts[i] && !typingDone(l.v, t, starts[i], 46);
          return (
            <div key={l.k} className={`axr-vs__note-row${t >= starts[i] ? " is-on" : ""}`}>
              <b>{l.k}</b>
              <span>
                {txt}
                {active && <Caret t={t} color={VIOLET} />}
              </span>
            </div>
          );
        })}
      </div>
      <div className="axr-vs__arrow" style={{ ...rise(inn(t, 16000)), left: 960, top: 300 }}>
        <span>se lo damos a</span>
        <ToolGlyph tool="gemini" size={44} />
        <b>Gemini</b>
      </div>
      <div className="axr-vs__turn" style={pop(inn(t, 20500, 500))}>
        Tu turno <span>3 min</span>
      </div>
    </div>
  );
}

// ── Gemini ────────────────────────────────────────────────
function GeminiShell({ children, input, focus }: { children: ReactNode; input: ReactNode; focus?: boolean }) {
  return (
    <div className="axr-gem">
      <aside className="axr-gem__side">
        <span className="axr-gem__burger" />
        <span className="axr-gem__new">＋ Nuevo chat</span>
        <small>Recientes</small>
        <i />
        <i />
        <i style={{ width: "60%" }} />
      </aside>
      <div className="axr-gem__main">
        <div className="axr-gem__top">
          <b>Gemini</b>
          <span className="axr-gem__avatar">O</span>
        </div>
        <div className="axr-gem__thread">{children}</div>
        <div className={`axr-gem__input${focus ? " is-focus" : ""}`}>{input}</div>
      </div>
    </div>
  );
}

const STRUCT = [
  ["1 · Hero", "Trabaja desde cualquier país sin miedo a Hacienda. Botón: «Quiero mi diagnóstico gratis»."],
  ["2 · Problema", "No sabes dónde tributar, cada gestor te dice una cosa y temes una multa."],
  ["3 · Solución", "Te decimos dónde tributar y lo dejamos todo en regla, 100 % online."],
  ["4 · Prueba", "+300 nómadas asesorados · 4,9 ★ · gestores colegiados."],
  ["5 · Cómo funciona", "Reservas → hablamos 20 minutos → todo en regla."],
  ["6 · Preguntas", "¿Cuánto cuesta? ¿Y si ya tengo gestor? ¿En cuánto tiempo?"],
  ["7 · Llamada a la acción", "Tu diagnóstico, gratis y en 20 minutos. Formulario: nombre y email."],
] as const;

function GeminiPrompt({ t }: SceneProps) {
  const prompt =
    "Actúa como copywriter de conversión. Con el brief de abajo, escribe la estructura de una landing de 7 bloques… Escribe para freelancers españoles que trabajan desde otro país. Hay una sola acción: reservar un diagnóstico gratuito de 20 minutos.\n\nBRIEF: asesoría fiscal online para nómadas digitales…";
  const sent = t > 17600;
  const txt = typed(prompt, t, 2200, 38);
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [5200, [640, 360, 1]],
          [6600, [620, 470, 1.55]],
          [16800, [620, 470, 1.55]],
          [18200, [640, 360, 1]],
          [23500, [640, 360, 1]],
          [25000, [660, 330, 1.25]],
        ]}
      >
        <AppWindow x={90} y={36} w={1100} h={590} url="gemini.google.com/app" style={rise(inn(t, 0, 600), 30)}>
          <GeminiShell
            focus={t > 1700 && !sent}
            input={
              sent ? (
                <span className="axr-gem__ph">Pregunta a Gemini</span>
              ) : txt ? (
                <span className="axr-gem__typed">
                  {txt.length > 230 ? `…${txt.slice(-230)}` : txt}
                  <Caret t={t} color="#4f8cff" />
                </span>
              ) : (
                <span className="axr-gem__ph">Pregunta a Gemini</span>
              )
            }
          >
            {!sent && (
              <div className="axr-gem__hello" style={{ opacity: 1 - prog(t, 1800, 2400) }}>
                <span>Hola</span>
                <b>¿En qué te ayudo hoy?</b>
              </div>
            )}
            {sent && (
              <>
                <div className="axr-gem__user" style={rise(inn(t, 17800, 400))}>
                  Actúa como copywriter de conversión. Con el brief de abajo, escribe la estructura de una landing de 7 bloques…
                </div>
                <div className="axr-gem__answer" style={rise(inn(t, 18600, 400))}>
                  <ToolGlyph tool="gemini" size={22} />
                  <div>
                    <p className="axr-gem__lead">{typed("Aquí tienes la estructura de tu landing, bloque a bloque:", t, 18800, 60)}</p>
                    {STRUCT.map(([h, b], i) => {
                      const at = 19800 + i * 1150;
                      if (t < at) return null;
                      return (
                        <p key={h} className="axr-gem__block" style={rise(inn(t, at, 300), 8)}>
                          <b>{h}</b> — {typed(b, t, at, 90)}
                        </p>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </GeminiShell>
        </AppWindow>
        <Spot t={t} at={12600} until={16600} x={320} y={538} w={600} h={40} r={8} />
      </Camera>
      <Cursor
        t={t}
        path={[
          [800, [1000, 650]],
          [1700, [640, 560]],
          [16900, [640, 560]],
          [17500, [1120, 580]],
          [20000, [1180, 640]],
        ]}
        clicks={[1700, 17500]}
        hidden={t > 6000 && t < 16900}
      />
    </div>
  );
}

function GeminiTitulares({ t }: SceneProps) {
  const ask = typed(PROMPT_HEADLINES.split("\n")[0], t, 600, 30);
  const sent = t > 3800;
  const opts = [
    "Asesoría fiscal para nómadas digitales",
    "Trabaja desde cualquier país sin miedo a Hacienda",
    "Tus impuestos, resueltos estés donde estés",
  ];
  const picked = t > 10600;
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [4200, [640, 360, 1]],
          [5600, [640, 330, 1.3]],
        ]}
      >
        <AppWindow x={90} y={36} w={1100} h={590} url="gemini.google.com/app">
          <GeminiShell
            focus={!sent}
            input={
              !sent && ask ? (
                <span className="axr-gem__typed">
                  {ask}
                  <Caret t={t} color="#4f8cff" />
                </span>
              ) : (
                <span className="axr-gem__ph">Pregunta a Gemini</span>
              )
            }
          >
            <div className="axr-gem__user is-small">Actúa como copywriter de conversión…</div>
            <div className="axr-gem__answer is-faded">
              <ToolGlyph tool="gemini" size={22} />
              <p>Aquí tienes la estructura de tu landing, bloque a bloque: 1 · Hero — Trabaja desde cualquier país…</p>
            </div>
            {sent && (
              <>
                <div className="axr-gem__user" style={rise(inn(t, 3900, 400))}>
                  Dame 3 titulares alternativos para el hero.
                </div>
                <div className="axr-gem__answer" style={rise(inn(t, 4500, 400))}>
                  <ToolGlyph tool="gemini" size={22} />
                  <div className="axr-gem__opts">
                    {opts.map((o, i) => {
                      const at = 5000 + i * 1300;
                      const sel = picked && i === 1;
                      return (
                        <div
                          key={o}
                          className={`axr-gem__opt${sel ? " is-picked" : ""}${picked && i !== 1 ? " is-dim" : ""}`}
                          style={rise(inn(t, at, 400), 10)}
                        >
                          <i>{i + 1}</i>
                          {typed(o, t, at, 70)}
                          {sel && <span className="axr-gem__pick">Elegido ✓</span>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </GeminiShell>
        </AppWindow>
      </Camera>
      <div className="axr-vs__rule" style={{ ...rise(inn(t, 4800)), opacity: window_(t, 4800, 10200) }}>
        <b>La regla</b> El resultado del cliente, no tu empresa.
      </div>
      <Cursor
        t={t}
        path={[
          [8200, [1100, 660]],
          [10300, [660, 400]],
          [14000, [700, 470]],
        ]}
        clicks={[10500]}
      />
      <div className="axr-vs__turn" style={pop(inn(t, 15600, 500))}>
        Tu turno <span>6 min</span>
      </div>
    </div>
  );
}

// ── Framer ────────────────────────────────────────────────
function FramerShell({
  children,
  right,
  left,
  publish,
}: {
  children: ReactNode;
  right?: ReactNode;
  left?: ReactNode;
  publish?: boolean;
}) {
  return (
    <div className="axr-fr">
      <div className="axr-fr__top">
        <ToolGlyph tool="framer" size={18} />
        <span className="axr-fr__menu">Insert</span>
        <span className="axr-fr__menu">Layout</span>
        <span className="axr-fr__menu">Text</span>
        <span className="axr-fr__menu">CMS</span>
        <span className="axr-fr__title">Órbita — Home</span>
        <span className="axr-fr__site">⚙</span>
        <span className={`axr-fr__publish${publish ? " is-press" : ""}`}>Publish</span>
      </div>
      <div className="axr-fr__body">
        <div className="axr-fr__left">{left ?? <FramerLayers />}</div>
        <div className="axr-fr__canvas">{children}</div>
        <div className="axr-fr__right">{right ?? <FramerProps />}</div>
      </div>
    </div>
  );
}

function FramerLayers() {
  return (
    <div className="axr-fr__layers">
      <small>Pages</small>
      <span className="is-on">▸ Home</span>
      <small>Layers</small>
      {["Navigation", "Hero", "Problems", "Proof", "Steps", "CTA", "Footer"].map((l) => (
        <span key={l}>▢ {l}</span>
      ))}
    </div>
  );
}

function FramerProps({ color = FRAMER_BLUE, pickAt, t }: { color?: string; pickAt?: number; t?: number }) {
  const sw = ["#0a84ff", "#111111", BRAND, "#0f9d8a", "#e4462f"];
  return (
    <div className="axr-fr__props">
      <small>Hero · Stack</small>
      <div className="axr-fr__row">
        <span>Direction</span>
        <b>Horizontal</b>
      </div>
      <div className="axr-fr__row">
        <span>Gap</span>
        <b>40</b>
      </div>
      <small>Style</small>
      <div className="axr-fr__row">
        <span>Brand color</span>
        <b className="axr-fr__chip" style={{ background: color }} />
      </div>
      <div className="axr-fr__swatches">
        {sw.map((c) => (
          <i
            key={c}
            style={{ background: c }}
            className={c === color ? "is-on" : undefined}
            data-pulse={pickAt !== undefined && t !== undefined && c === BRAND && t > pickAt - 900 && t < pickAt ? "1" : undefined}
          />
        ))}
      </div>
      <small>Typography</small>
      <div className="axr-fr__row">
        <span>Font</span>
        <b>Inter Display</b>
      </div>
      <div className="axr-fr__row">
        <span>Size</span>
        <b>56</b>
      </div>
    </div>
  );
}

function FramerAi({ t }: SceneProps) {
  const modal = window_(t, 2600, 11000, 300);
  const pasted = t > 7600;
  const built = prog(t, 11200, 17600);
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [17800, [640, 360, 1]],
          [19500, [640, 340, 1.08]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url="framer.com/projects/orbita" dark style={rise(inn(t, 0, 600), 30)}>
          {t < 2600 ? (
            <div className="axr-fr-dash">
              <b>Projects</b>
              <div className="axr-fr-dash__grid">
                <span className="axr-fr-dash__new">＋ New project</span>
                <i />
                <i />
                <i />
              </div>
            </div>
          ) : (
            <FramerShell>
              <div className="axr-fr__page" style={{ opacity: t > 11000 ? 1 : 0.18 }}>
                <OrbitaLanding headline={ORBITA_DEFAULT_HEADLINE} color={FRAMER_BLUE} built={built} t={t} />
                {built > 0 && built < 1 && (
                  <div className="axr-fr__gen" style={{ top: `${built * 100}%` }}>
                    <span>Generating…</span>
                  </div>
                )}
              </div>
            </FramerShell>
          )}
        </AppWindow>
        {modal > 0 && (
          <div className="axr-fr-ai" style={{ opacity: modal, transform: `translate(-50%, -50%) scale(${0.94 + modal * 0.06})` }}>
            <div className="axr-fr-ai__head">
              <span>✦</span> Start with AI
            </div>
            <div className={`axr-fr-ai__box${pasted ? " is-full" : ""}`}>
              {pasted ? (
                <>
                  <p>Landing page de una sola página para Órbita, asesoría fiscal para nómadas digitales.</p>
                  <p>Estilo: limpio, mucho aire, color principal violeta.</p>
                  <p>Usa exactamente estos bloques y textos:</p>
                  {STRUCT.slice(0, 5).map(([h]) => (
                    <p key={h} className="is-dim">
                      {h} — …
                    </p>
                  ))}
                </>
              ) : (
                <span className="axr-fr-ai__ph">Describe the site you want to create…</span>
              )}
            </div>
            <span className={`axr-fr-ai__go${t > 10400 && t < 10900 ? " is-press" : ""}`}>Generate ↵</span>
          </div>
        )}
      </Camera>
      <Keys t={t} at={7200} label="⌘ V" x={640} y={600} />
      <Cursor
        t={t}
        path={[
          [400, [900, 600]],
          [1900, [268, 196]],
          [3600, [268, 196]],
          [5400, [640, 300]],
          [9600, [640, 300]],
          [10400, [800, 470]],
          [13000, [1000, 640]],
        ]}
        clicks={[2000, 5500, 10500]}
      />
      <Toast t={t} at={22000} until={26000} x={520} y={588} tone="ok">
        ✓ Página generada: 7 bloques
      </Toast>
    </div>
  );
}

function FramerEditar({ t }: SceneProps) {
  const oldGone = t > 2400;
  const headline = oldGone ? typed(ORBITA_HEADLINE, t, 2600, 26) : ORBITA_DEFAULT_HEADLINE;
  const color = t > 7600 ? BRAND : FRAMER_BLUE;
  const scroll = track(t, [
    [0, 0],
    [11000, 0],
    [13000, 260],
    [24000, 260],
  ]);
  const cut = prog(t, 18000, 21500);
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [520, 250, 1.5]],
          [6200, [520, 250, 1.5]],
          [7000, [900, 300, 1.35]],
          [9800, [900, 300, 1.35]],
          [11000, [640, 360, 1]],
          [17000, [640, 360, 1]],
          [18000, [520, 330, 1.45]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url="framer.com/projects/orbita" dark>
          <FramerShell right={<FramerProps color={color} pickAt={7600} t={t} />}>
            <div className="axr-fr__page">
              <OrbitaLanding headline={headline} color={color} scroll={scroll} cut={t > 17000 ? cut : undefined} t={t} />
              {t > 900 && t < 2400 && <div className="axr-fr__select" style={{ left: 26, top: 92, width: 400, height: 86 }} />}
              {t > 2400 && t < 7000 && (
                <div className="axr-fr__select is-edit" style={{ left: 26, top: 92, width: 400, height: 86 }}>
                  <span>Text</span>
                </div>
              )}
            </div>
          </FramerShell>
        </AppWindow>
        {/* Dentro de la cámara: el puntero va en coordenadas de la pantalla
            simulada y se acerca con el zoom, así siempre cae en su sitio. */}
        <Cursor
          t={t}
          path={[
            [300, [700, 420]],
            [1000, [560, 250]],
            [6400, [560, 250]],
            [7300, [1083, 305]],
            [9000, [1083, 305]],
            [17600, [700, 400]],
            [18100, [560, 412]],
            [22000, [620, 470]],
          ]}
          clicks={[1100, 1400, 7500, 18100]}
        />
      </Camera>
      <Keys t={t} at={18300} label="⌫" x={640} y={610} />
    </div>
  );
}

function FramerFormulario({ t }: SceneProps) {
  const panel = window_(t, 4600, 11000, 300);
  const drag = prog(t, 6600, 9200);
  const dropped = t > 9200;
  const btn = t > 12000 ? typed("Quiero mi diagnóstico gratis", t, 12200, 30) : "Submit";
  return (
    <div className="axr-vs axr-vs--dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [10500, [640, 360, 1]],
          [11800, [560, 470, 1.5]],
          [16200, [560, 470, 1.5]],
          [17300, [900, 380, 1.35]],
        ]}
      >
        <AppWindow x={60} y={30} w={1160} h={600} url="framer.com/projects/orbita" dark>
          <FramerShell
            left={
              panel > 0 ? (
                <div className="axr-fr__insert" style={{ opacity: panel }}>
                  <small>Insert</small>
                  {["Navigation", "Hero", "Features", "Forms", "Pricing", "FAQ", "Footer"].map((x) => (
                    <span key={x} className={x === "Forms" ? "is-on" : undefined}>
                      {x}
                    </span>
                  ))}
                  <div className="axr-fr__thumb">
                    <i />
                    <i />
                    <b />
                  </div>
                </div>
              ) : undefined
            }
            right={
              t > 16800 ? (
                <div className="axr-fr__props">
                  <small>Form</small>
                  <div className="axr-fr__row">
                    <span>Fields</span>
                    <b>Name, Email</b>
                  </div>
                  <div className="axr-fr__row">
                    <span>Send to</span>
                    <b className={t > 18200 ? "is-new" : undefined}>{typed("hola@orbita.es", t, 17800, 26) || "—"}</b>
                  </div>
                  <div className="axr-fr__row">
                    <span>Success</span>
                    <b>Show message</b>
                  </div>
                </div>
              ) : undefined
            }
          >
            <div className="axr-fr__page">
              <OrbitaLanding headline={ORBITA_HEADLINE} color={BRAND} scroll={420} showForm={dropped} button={btn} t={t} />
              {dropped && t < 9900 && <div className="axr-fr__drop" />}
            </div>
          </FramerShell>
        </AppWindow>
        {drag > 0 && !dropped && (
          <div className="axr-fr__ghost" style={{ left: 150 + drag * 340, top: 320 + drag * 150, transform: `rotate(${(1 - drag) * -4}deg)` }}>
            <i />
            <i />
            <b />
          </div>
        )}
      </Camera>
      <Cursor
        t={t}
        path={[
          [800, [800, 600]],
          [4400, [140, 70]],
          [5600, [170, 254]],
          [6600, [190, 340]],
          [9200, [530, 490]],
          [11600, [600, 520]],
          [16600, [1140, 220]],
          [22000, [1000, 400]],
        ]}
        clicks={[4500, 5700, 9200, 11700, 17000]}
      />
      <div className="axr-vs__turn" style={pop(inn(t, 20600, 500))}>
        Tu turno <span>12 min</span>
      </div>
    </div>
  );
}

function Publicar({ t }: SceneProps) {
  const modal = window_(t, 900, 7400, 300);
  const progress = prog(t, 2900, 4900);
  const live = t > 4900;
  const phone = inn(t, 7800, 800);
  const domain = window_(t, 13800, 19500, 400);
  return (
    <div className="axr-vs axr-vs--dark">
      <AppWindow x={60} y={30} w={1160} h={600} url="framer.com/projects/orbita" dark style={{ opacity: 1 - phone * 0.7 }}>
        <FramerShell publish={t > 400 && t < 900}>
          <div className="axr-fr__page">
            <OrbitaLanding headline={ORBITA_HEADLINE} color={BRAND} showForm button="Quiero mi diagnóstico gratis" t={t} />
          </div>
        </FramerShell>
      </AppWindow>
      {modal > 0 && (
        <div className="axr-fr-pub" style={{ opacity: modal, transform: `scale(${0.95 + modal * 0.05})` }}>
          <b>Publish site</b>
          <div className="axr-fr-pub__url">
            <span>https://</span>orbita<span>.framer.website</span>
          </div>
          <div className="axr-fr-pub__bar">
            <i style={{ width: `${progress * 100}%` }} />
          </div>
          <span className={`axr-fr-pub__go${live ? " is-live" : ""}`}>{live ? "● Live" : progress > 0 ? "Publishing…" : "Publish"}</span>
        </div>
      )}
      {live &&
        Array.from({ length: 14 }).map((_, i) => {
          const p = prog(t, 4900, 6900);
          const a = (i / 14) * Math.PI * 2;
          return (
            <span
              key={i}
              className="axr-vs__confetti"
              style={{
                left: 990 + Math.cos(a) * p * 140,
                top: 262 + Math.sin(a) * p * 90 + p * p * 60,
                opacity: 1 - p,
                background: ["#8d7dff", "#ff6a4d", "#ffb547", "#0f9d8a"][i % 4],
              }}
            />
          );
        })}
      {phone > 0 && (
        <div className="axr-vs__phone" style={{ transform: `translate(-50%, ${(1 - phone) * 300}px) rotate(${(1 - phone) * 8}deg)`, opacity: phone }}>
          <div className="axr-vs__phone-screen">
            <OrbitaLanding
              headline={ORBITA_HEADLINE}
              color={BRAND}
              showForm
              mobile
              scroll={track(t, [
                [8800, 0],
                [11500, 360],
                [13000, 360],
              ])}
              t={t}
            />
          </div>
        </div>
      )}
      {domain > 0 && (
        <div className="axr-vs__side-card" style={{ opacity: domain, transform: `translateX(${(1 - domain) * 30}px)` }}>
          <small>Site settings → Domains</small>
          <div>
            <span>orbita.framer.website</span>
            <i>Free</i>
          </div>
          <div className="is-custom">
            <span>orbita.es</span>
            <i>+ Connect</i>
          </div>
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [0, [800, 300]],
          [500, [1148, 52]],
          [1800, [1148, 52]],
          [2700, [760, 420]],
          [6500, [900, 560]],
        ]}
        clicks={[600, 2800]}
        hidden={t > 7400}
      />
      <div className="axr-vs__turn" style={pop(inn(t, 17100, 500))}>
        Tu turno <span>3 min</span>
      </div>
    </div>
  );
}

// ── Google Analytics ──────────────────────────────────────
function Ga4Shell({ children, crumb }: { children: ReactNode; crumb: string }) {
  return (
    <div className="axr-ga">
      <div className="axr-ga__top">
        <ToolGlyph tool="ga" size={22} />
        <b>Analytics</b>
        <span className="axr-ga__prop">Órbita ▾</span>
        <span className="axr-ga__search">Buscar</span>
      </div>
      <div className="axr-ga__body">
        <aside className="axr-ga__nav">
          <i>⌂</i>
          <i>▤</i>
          <i>◎</i>
          <i className="axr-ga__gear">⚙</i>
        </aside>
        <div className="axr-ga__main">
          <small className="axr-ga__crumb">{crumb}</small>
          {children}
        </div>
      </div>
    </div>
  );
}

const GTAG = [
  "<!-- Google tag (gtag.js) -->",
  '<script async src="https://www.googletagmanager.com/gtag/js?id=G-7QX2LM4KPD"></script>',
  "<script>",
  "  window.dataLayer = window.dataLayer || [];",
  "  function gtag(){dataLayer.push(arguments);}",
  "  gtag('js', new Date());",
  "  gtag('config', 'G-7QX2LM4KPD');",
  "</script>",
];

function CustomCode({ t, at, lines, extra, extraAt }: { t: number; at: number; lines: string[]; extra?: string[]; extraAt?: number }) {
  return (
    <div className="axr-fr-code">
      <b>Site settings · Custom code</b>
      <small>Start of &lt;head&gt; tag</small>
      <div className="axr-fr-code__area">
        <CodeLines lines={lines} t={t} at={at} every={70} hl={[1, 6]} />
        {extra && extraAt !== undefined && <CodeLines lines={extra} t={t} at={extraAt} every={70} hl={[0]} />}
      </div>
    </div>
  );
}

function Analytics({ t }: SceneProps) {
  const step = t < 4500 ? 0 : t < 7800 ? 1 : t < 15500 ? 2 : 3;
  return (
    <div className="axr-vs axr-vs--soft">
      {step < 3 ? (
        <AppWindow x={60} y={30} w={1160} h={600} url="analytics.google.com" style={rise(inn(t, 0, 600), 30)}>
          {step === 0 && (
            <Ga4Shell crumb="Inicio">
              <div className="axr-ga__hero">
                <b>Te damos la bienvenida a Google Analytics</b>
                <span className="axr-ga__btn">Empezar a medir</span>
              </div>
            </Ga4Shell>
          )}
          {step === 1 && (
            <Ga4Shell crumb="Administrar › Crear propiedad">
              <div className="axr-ga__form">
                <label>
                  Nombre de la propiedad
                  <span>
                    {typed("Órbita", t, 5000, 14)}
                    <Caret t={t} color="#1a73e8" />
                  </span>
                </label>
                <label>
                  Zona horaria <span>España · (GMT+01:00)</span>
                </label>
                <label>
                  Moneda <span>Euro (€)</span>
                </label>
                <span className="axr-ga__btn">Siguiente</span>
              </div>
            </Ga4Shell>
          )}
          {step === 2 && (
            <Ga4Shell crumb="Administrar › Flujos de datos › Web">
              <div className="axr-ga__stream" style={rise(inn(t, 7800, 500), 14)}>
                <div className="axr-ga__stream-head">
                  <b>Detalles del flujo web</b>
                  <span className="axr-ga__ok">● Recibiendo datos en breve</span>
                </div>
                <div className="axr-ga__kv">
                  <span>URL del flujo</span>
                  <b>https://orbita.framer.website</b>
                </div>
                <div className="axr-ga__kv">
                  <span>Nombre del flujo</span>
                  <b>Órbita web</b>
                </div>
                <div className="axr-ga__kv is-id">
                  <span>ID de medición</span>
                  <b>G-7QX2LM4KPD</b>
                  <i>⧉</i>
                </div>
                <div className="axr-ga__kv">
                  <span>Medición mejorada</span>
                  <b>Activada · páginas vistas, scroll, clics, formularios</b>
                </div>
              </div>
              <Spot t={t} at={10200} until={15200} x={150} y={232} w={760} h={40} r={8} />
            </Ga4Shell>
          )}
        </AppWindow>
      ) : (
        <AppWindow x={60} y={30} w={1160} h={600} url="framer.com/projects/orbita" dark>
          <FramerShell right={<CustomCode t={t} at={18200} lines={GTAG} />}>
            <div className="axr-fr__page" style={{ opacity: 0.5 }}>
              <OrbitaLanding headline={ORBITA_HEADLINE} color={BRAND} t={t} />
            </div>
          </FramerShell>
        </AppWindow>
      )}
      <Toast t={t} at={12400} until={15000} x={760} y={190}>
        ✓ ID copiado
      </Toast>
      <Keys t={t} at={17900} label="⌘ V" x={1000} y={600} />
      <Toast t={t} at={23600} until={27800} x={500} y={80} tone="ok">
        ✓ Guardado y publicado · la etiqueta ya está en el &lt;head&gt;
      </Toast>
      <Cursor
        t={t}
        path={[
          [600, [700, 500]],
          [3600, [122, 520]],
          [4400, [122, 520]],
          [5000, [400, 260]],
          [7000, [420, 410]],
          [11500, [905, 297]],
          [16500, [1100, 300]],
          [17600, [1040, 220]],
          [21500, [1040, 220]],
          [22400, [1148, 52]],
          [26000, [900, 300]],
        ]}
        clicks={[3800, 7200, 12000, 17700, 22500]}
      />
    </div>
  );
}

// ── Meta Pixel ────────────────────────────────────────────
const FBQ = [
  "<!-- Meta Pixel Code -->",
  "<script>!function(f,b,e,v,n,t,s){…}(window, document,'script',",
  "'https://connect.facebook.net/en_US/fbevents.js');",
  "fbq('init', '1184093527716425');",
  "fbq('track', 'PageView');</script>",
];

function Pixel({ t }: SceneProps) {
  const step = t < 4000 ? 0 : t < 9500 ? 1 : t < 12500 ? 2 : 3;
  return (
    <div className="axr-vs axr-vs--soft">
      {step < 3 ? (
        <AppWindow x={60} y={30} w={1160} h={600} url="business.facebook.com/events_manager">
          <div className="axr-meta">
            <div className="axr-meta__top">
              <ToolGlyph tool="meta" size={24} />
              <b>Administrador de eventos</b>
            </div>
            <div className="axr-meta__body">
              {step === 0 && (
                <div className="axr-meta__empty" style={rise(inn(t, 0, 500))}>
                  <b>Conecta tu web para medir lo que pasa en ella</b>
                  <span className="axr-meta__btn">＋ Conectar orígenes de datos</span>
                </div>
              )}
              {step === 1 && (
                <div className="axr-meta__modal" style={pop(inn(t, 4000, 400))}>
                  <b>Conectar un nuevo origen de datos</b>
                  <div className="axr-meta__opts">
                    <span className={t > 5800 ? "is-on" : undefined}>🌐 Web</span>
                    <span>📱 App</span>
                    <span>🏬 Sin conexión</span>
                    <span>💬 Mensajes</span>
                  </div>
                  <label>
                    Nombre del píxel
                    <span>
                      {typed("Píxel de Órbita", t, 6600, 18)}
                      <Caret t={t} color="#1877f2" />
                    </span>
                  </label>
                  <span className="axr-meta__btn">Crear píxel</span>
                </div>
              )}
              {step === 2 && (
                <div className="axr-meta__code" style={rise(inn(t, 9500, 400))}>
                  <b>Instalar el código base manualmente</b>
                  <CodeLines lines={FBQ} t={t} at={9700} every={90} />
                  <span className="axr-meta__btn">⧉ Copiar código</span>
                </div>
              )}
            </div>
          </div>
        </AppWindow>
      ) : (
        <AppWindow x={60} y={30} w={1160} h={600} url="framer.com/projects/orbita" dark>
          <FramerShell right={<CustomCode t={t} at={-99999} lines={GTAG.slice(0, 2).concat(["…"])} extra={FBQ.concat(["", "<!-- Al enviar el formulario -->", "gtag('event', 'generate_lead');", "fbq('track', 'Lead');"])} extraAt={12900} />}>
            <div className="axr-fr__page" style={{ opacity: 0.5 }}>
              <OrbitaLanding headline={ORBITA_HEADLINE} color={BRAND} showForm scroll={420} t={t} />
            </div>
          </FramerShell>
        </AppWindow>
      )}
      <Spot t={t} at={15600} until={21000} x={856} y={398} w={326} h={60} r={8} />
      <Toast t={t} at={11300} until={12500} x={560} y={540}>
        ✓ Código copiado
      </Toast>
      <Cursor
        t={t}
        path={[
          [500, [800, 520]],
          [3000, [640, 370]],
          [4600, [640, 370]],
          [5600, [430, 290]],
          [8200, [640, 470]],
          [10500, [640, 490]],
          [11000, [640, 512]],
          [12400, [1040, 230]],
          [16000, [1000, 440]],
        ]}
        clicks={[3300, 5700, 8400, 11000, 12600]}
      />
    </div>
  );
}

// ── Errores habituales ────────────────────────────────────
function Errores({ t }: SceneProps) {
  const cards = [
    {
      at: 3500,
      bad: "Somos líderes en asesoría con 20 años de experiencia",
      good: "Trabaja desde cualquier país sin miedo a Hacienda",
      title: "Titular sobre ti",
      fix: "Sobre el resultado del cliente",
    },
    { at: 8500, bad: "3 botones", good: "1 botón", title: "Tres acciones", fix: "Una landing, una acción" },
    { at: 13000, bad: "Sin probar en móvil", good: "Probada en el móvil", title: "Sólo en el ordenador", fix: "El 70 % llega desde el móvil" },
  ];
  return (
    <div className="axr-vs axr-vs--dark">
      <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
        3 errores que vemos <em>siempre</em>
      </h2>
      {cards.map((c, i) => {
        const p = inn(t, c.at, 600);
        const fixed = prog(t, c.at + 2600, c.at + 3400);
        return (
          <div key={c.title} className="axr-vs__err" style={{ left: 90 + i * 380, ...pop(p) }}>
            <span className="axr-vs__err-n">0{i + 1}</span>
            <b>{c.title}</b>
            <div className="axr-vs__err-mock">
              {i === 0 && (
                <p style={{ color: fixed > 0.5 ? "#161326" : "#8a8597" }}>
                  {fixed > 0.5 ? c.good : c.bad}
                </p>
              )}
              {i === 1 && (
                <div className="axr-vs__err-btns">
                  {[0, 1, 2].map((k) => (
                    <i key={k} style={{ opacity: k === 0 ? 1 : 1 - fixed, transform: `scale(${k === 0 ? 1 + fixed * 0.2 : 1 - fixed})`, background: k === 0 ? BRAND : ["", "#e4462f", "#ffb547"][k] }} />
                  ))}
                </div>
              )}
              {i === 2 && (
                <div className="axr-vs__err-dev">
                  <i style={{ width: 120 - fixed * 70, height: 70 + fixed * 30 }} />
                </div>
              )}
            </div>
            <span className={`axr-vs__err-tag${fixed > 0.5 ? " is-ok" : ""}`}>{fixed > 0.5 ? `✓ ${c.fix}` : "✕ Error"}</span>
          </div>
        );
      })}
      <div className="axr-vs__turn" style={pop(inn(t, 17600, 500))}>
        Tu turno <span>5 min</span>
      </div>
    </div>
  );
}

// ── La prueba final ───────────────────────────────────────
function Prueba({ t }: SceneProps) {
  const name = t > 1800 ? typed("Laura", t, 2000, 12) : undefined;
  const email = t > 3600 ? typed("laura@email.com", t, 3800, 16) : undefined;
  const sent: "no" | "sending" | "ok" = t > 8600 ? "ok" : t > 6600 ? "sending" : "no";
  const split = inn(t, 12600, 800);
  const users = Math.round(track(t, [
    [13400, 0],
    [14600, 1],
  ]));
  return (
    <div className="axr-vs axr-vs--soft">
      <AppWindow
        x={60 - split * 20}
        y={30}
        w={1160 - split * 560}
        h={600}
        url="orbita.framer.website"
        style={{ transition: "none" }}
      >
        <OrbitaLanding headline={ORBITA_HEADLINE} color={BRAND} showForm scroll={420} name={name} email={email} sent={sent} t={t} mobile={split > 0.5} />
      </AppWindow>
      <Toast t={t} at={9200} until={12400} x={760} y={60}>
        <ToolGlyph tool="mail" size={22} /> Nuevo envío del formulario · Laura (laura@email.com)
      </Toast>
      {split > 0 && (
        <div className="axr-vs__rt" style={{ opacity: split, transform: `translateX(${(1 - split) * 60}px)` }}>
          <div className="axr-vs__rt-card">
            <div className="axr-vs__rt-head">
              <ToolGlyph tool="ga" size={20} /> <b>Tiempo real</b> <small>últimos 30 min</small>
            </div>
            <div className="axr-vs__rt-big">
              {users}
              <small>usuario</small>
            </div>
            <ul>
              <li>
                <span>page_view</span>
                <b>2</b>
              </li>
              <li className={t > 15200 ? "is-hl" : undefined}>
                <span>generate_lead</span>
                <b>{t > 15200 ? 1 : 0}</b>
              </li>
              <li>
                <span>form_start</span>
                <b>1</b>
              </li>
            </ul>
          </div>
          <div className="axr-vs__rt-card" style={rise(inn(t, 19300, 500), 16)}>
            <div className="axr-vs__rt-head">
              <ToolGlyph tool="meta" size={20} /> <b>Probar eventos</b>
            </div>
            <ul>
              <li>
                <span>PageView</span>
                <b className="is-ok">Recibido</b>
              </li>
              <li className={t > 20200 ? "is-hl" : undefined}>
                <span>Lead</span>
                <b className="is-ok">{t > 20200 ? "Recibido · hace 2 s" : "…"}</b>
              </li>
            </ul>
          </div>
        </div>
      )}
      <Cursor
        t={t}
        path={[
          [0, [900, 500]],
          [1600, [560, 404]],
          [3300, [560, 404]],
          [3600, [560, 470]],
          [6200, [560, 470]],
          [6500, [560, 530]],
          [9000, [700, 600]],
        ]}
        clicks={[1700, 3700, 6500]}
        hidden={t > 12000}
      />
    </div>
  );
}

// ── Cierre ────────────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { k: "Resultado", v: "Landing publicada, con formulario y midiendo", icon: "🚀" },
    { k: "Plantilla", v: "Estructura de 7 bloques + los prompts", icon: "🧩" },
    { k: "Checklist", v: "Analytics, Pixel, Ads, formularios, dominio y eventos", icon: "✅" },
  ];
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 14600, 15400);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" />
      <div style={{ opacity: 1 - end }}>
        <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
          Lo que te llevas
        </h2>
        {items.map((it, i) => (
          <div key={it.k} className="axr-vs__take" style={{ left: 110 + i * 360, ...pop(inn(t, 600 + i * 500, 600)) }}>
            <span>{it.icon}</span>
            <b>{it.k}</b>
            <small>{it.v}</small>
            <i style={{ opacity: inn(t, 5600 + i * 400, 400) }}>✓</i>
          </div>
        ))}
        <div className="axr-vs__next" style={rise(inn(t, 11000, 600), 24)}>
          <small>Siguiente challenge</small>
          <b>Consigue tus primeros 100 leads con IA →</b>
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

export const LANDING_SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  brief: Brief,
  "gemini-prompt": GeminiPrompt,
  "gemini-titulares": GeminiTitulares,
  "framer-ai": FramerAi,
  "framer-editar": FramerEditar,
  "framer-formulario": FramerFormulario,
  publicar: Publicar,
  analytics: Analytics,
  pixel: Pixel,
  errores: Errores,
  prueba: Prueba,
  cierre: Cierre,
};
