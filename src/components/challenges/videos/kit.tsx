"use client";

import type { CSSProperties, ReactNode } from "react";

import { Caret, inn, prog, rise } from "@/components/challenges/player/anim";

// ══════════════════════════════════════════════════════════
//  Las pantallas que salen en los vídeos
//
//  Recreaciones simplificadas de cada herramienta —la distribución, los
//  botones y los textos que el alumno va a buscar—, dibujadas con nuestro
//  propio trazo. No son capturas ni copian logotipos: basta con que quien
//  abra Gemini o Framer después reconozca dónde estaba cada cosa.
// ══════════════════════════════════════════════════════════

export type SceneProps = { t: number; d: number };

// ── Navegador ─────────────────────────────────────────────
export function AppWindow({
  x,
  y,
  w,
  h,
  url,
  dark,
  children,
  style,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  url: string;
  dark?: boolean;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div className={`axr-vk-win${dark ? " is-dark" : ""}`} style={{ left: x, top: y, width: w, height: h, ...style }}>
      <div className="axr-vk-win__bar">
        <span className="axr-vk-win__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="axr-vk-win__url">
          <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden>
            <path d="M2 5V3.5a3 3 0 0 1 6 0V5M1 5h8v6H1z" fill="none" stroke="currentColor" strokeWidth="1.3" />
          </svg>
          {url}
        </span>
      </div>
      <div className="axr-vk-win__body">{children}</div>
    </div>
  );
}

// ── Iconos de herramienta (trazo propio, no logotipos) ────
export function ToolGlyph({ tool, size = 40 }: { tool: "gemini" | "framer" | "ga" | "meta" | "mail" | "google"; size?: number }) {
  switch (tool) {
    case "gemini":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <defs>
            <linearGradient id="vk-gem" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#4f8cff" />
              <stop offset="1" stopColor="#a35cff" />
            </linearGradient>
          </defs>
          <path d="M20 3c1.6 9 7.4 15.4 17 17-9.6 1.6-15.4 8-17 17-1.6-9-7.4-15.4-17-17 9.6-1.6 15.4-8 17-17z" fill="url(#vk-gem)" />
        </svg>
      );
    case "framer":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect width="40" height="40" rx="10" fill="#111" />
          <path d="M12 8h16v8H20zM12 16h8l8 8H12zM12 24h8v8z" fill="#fff" />
        </svg>
      );
    case "ga":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect x="7" y="22" width="7" height="11" rx="3.5" fill="#f9ab00" />
          <rect x="16.5" y="14" width="7" height="19" rx="3.5" fill="#f9ab00" opacity=".8" />
          <rect x="26" y="6" width="7" height="27" rx="3.5" fill="#e37400" />
        </svg>
      );
    case "meta":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <path
            d="M6 25c0-6 3-12 7-12 5 0 9 13 14 13 3 0 5-2.5 5-6 0-5-2.5-8-5-8-4 0-7 7-10 12-2 3.5-4 5-6.5 5C7.5 29 6 27.6 6 25z"
            fill="none"
            stroke="#1877f2"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "mail":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <rect x="5" y="9" width="30" height="22" rx="4" fill="#fff" stroke="#d6d6e0" />
          <path d="M6 11l14 11 14-11" fill="none" stroke="#e4462f" strokeWidth="2.4" />
        </svg>
      );
    case "google":
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
          <circle cx="20" cy="20" r="15" fill="none" stroke="#4285f4" strokeWidth="5" strokeDasharray="70 25" />
          <path d="M20 20h14" stroke="#4285f4" strokeWidth="5" />
        </svg>
      );
  }
}

// ── La landing que se construye: «Órbita» ──────────────────
export type OrbitaState = {
  headline: string;
  /** Color de marca: los botones y el fondo del hero. */
  color: string;
  /** 0..1: lo que se ha «generado» (de esqueleto a contenido). */
  built?: number;
  showForm?: boolean;
  button?: string;
  /** Desplazamiento vertical del contenido, en px. */
  scroll?: number;
  /** El párrafo que sobra, tachándose (0..1) y desapareciendo. */
  cut?: number;
  name?: string;
  email?: string;
  sent?: "no" | "sending" | "ok";
  mobile?: boolean;
  t?: number;
};

export const ORBITA_DEFAULT_HEADLINE = "Asesoría fiscal para nómadas digitales";
export const ORBITA_HEADLINE = "Trabaja desde cualquier país sin miedo a Hacienda";

export function OrbitaLanding(s: OrbitaState) {
  const built = s.built ?? 1;
  const sk = (i: number) => prog(built, i * 0.12, i * 0.12 + 0.3);
  const cls = (i: number) => (sk(i) < 1 ? " is-skel" : "");
  const m = s.mobile;
  return (
    <div className={`axr-orb${m ? " is-mobile" : ""}`} style={{ transform: `translateY(${-(s.scroll ?? 0)}px)` }}>
      <header className="axr-orb__nav">
        <b>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
            <circle cx="9" cy="9" r="3.4" fill={s.color} />
            <ellipse cx="9" cy="9" rx="8" ry="3.6" fill="none" stroke={s.color} strokeWidth="1.3" transform="rotate(-25 9 9)" />
          </svg>
          Órbita
        </b>
        {!m && (
          <span>
            Cómo funciona · Precios · FAQ
          </span>
        )}
        <i style={{ background: s.color }}>Diagnóstico gratis</i>
      </header>

      <section className={`axr-orb__hero${cls(0)}`} style={{ opacity: 0.25 + sk(0) * 0.75 }}>
        <div className="axr-orb__hero-text">
          <span className="axr-orb__kicker" style={{ color: s.color }}>
            Para freelancers que trabajan desde otro país
          </span>
          <h1>{s.headline}</h1>
          <p>Te decimos dónde tributar, lo dejamos en regla y te olvidas. Gestores colegiados, 100 % online.</p>
          <span className="axr-orb__btn" style={{ background: s.color }}>
            Quiero mi diagnóstico gratis →
          </span>
        </div>
        {!m && (
          <svg className="axr-orb__globe" viewBox="0 0 220 220" aria-hidden>
            <circle cx="110" cy="110" r="62" fill={s.color} opacity=".14" />
            <circle cx="110" cy="110" r="44" fill={s.color} opacity=".9" />
            <path d="M70 102c18 8 62 8 80 0M76 128c16 6 52 6 68 0M110 66c-14 18-14 70 0 88M110 66c14 18 14 70 0 88" stroke="#fff" strokeWidth="2" fill="none" opacity=".55" />
            <ellipse cx="110" cy="110" rx="100" ry="34" fill="none" stroke={s.color} strokeWidth="2" transform="rotate(-24 110 110)" />
            <circle
              cx={110 + Math.cos((s.t ?? 0) / 900) * 100}
              cy={110 + Math.sin((s.t ?? 0) / 900) * 34}
              r="7"
              fill="#ffb547"
              transform="rotate(-24 110 110)"
            />
          </svg>
        )}
      </section>

      <section className={`axr-orb__problems${cls(1)}`} style={{ opacity: 0.25 + sk(1) * 0.75 }}>
        <h2>¿Te suena?</h2>
        <ul>
          <li>«No sé si tengo que tributar en España o aquí.»</li>
          <li>«Me da miedo que llegue una carta de Hacienda.»</li>
          <li>«Cada gestor me dice una cosa distinta.»</li>
        </ul>
        {s.cut !== undefined && s.cut < 1.05 && (
          <p
            className="axr-orb__cut"
            style={{
              opacity: 1 - prog(s.cut, 0.6, 1),
              maxHeight: 60 * (1 - prog(s.cut, 0.6, 1)),
              backgroundSize: `${Math.min(1, s.cut / 0.55) * 100}% 2px`,
            }}
          >
            Somos un equipo apasionado con años de experiencia en el sector, comprometidos con la excelencia.
          </p>
        )}
      </section>

      <section className={`axr-orb__proof${cls(2)}`} style={{ opacity: 0.25 + sk(2) * 0.75 }}>
        <div>
          <b>+300</b>
          <span>nómadas asesorados</span>
        </div>
        <div>
          <b>4,9 ★</b>
          <span>valoración media</span>
        </div>
        <div>
          <b>20 min</b>
          <span>primer diagnóstico</span>
        </div>
      </section>

      <section className={`axr-orb__steps${cls(3)}`} style={{ opacity: 0.25 + sk(3) * 0.75 }}>
        <h2>Cómo funciona</h2>
        <ol>
          <li>
            <i style={{ background: s.color }}>1</i>Reservas
          </li>
          <li>
            <i style={{ background: s.color }}>2</i>Hablamos 20 min
          </li>
          <li>
            <i style={{ background: s.color }}>3</i>Todo en regla
          </li>
        </ol>
      </section>

      <section className={`axr-orb__cta${cls(4)}`} style={{ opacity: 0.25 + sk(4) * 0.75, background: `${s.color}14` }}>
        <h2>Tu diagnóstico, gratis y en 20 minutos</h2>
        {s.showForm ? (
          <div className="axr-orb__form">
            <label>
              Nombre
              <span>
                {s.name}
                {s.name !== undefined && s.email === undefined && s.t !== undefined ? <Caret t={s.t} /> : null}
              </span>
            </label>
            <label>
              Email
              <span>
                {s.email}
                {s.email !== undefined && s.sent === "no" && s.t !== undefined ? <Caret t={s.t} /> : null}
              </span>
            </label>
            <span className="axr-orb__btn" style={{ background: s.sent === "ok" ? "#0f9d8a" : s.color }}>
              {s.sent === "sending" ? "Enviando…" : s.sent === "ok" ? "✓ ¡Recibido! Te escribimos hoy" : s.button ?? "Quiero mi diagnóstico gratis"}
            </span>
          </div>
        ) : (
          <p className="axr-orb__empty">Aquí irá el formulario</p>
        )}
      </section>
    </div>
  );
}

// ── Código ────────────────────────────────────────────────
/** Un bloque de código que aparece línea a línea a partir de `at`. */
export function CodeLines({ lines, t, at, every = 140, hl }: { lines: string[]; t: number; at: number; every?: number; hl?: number[] }) {
  return (
    <pre className="axr-vk-code">
      {lines.map((l, i) => {
        const p = inn(t, at + i * every, 260);
        if (p <= 0) return null;
        return (
          <div key={i} style={{ opacity: p }} className={hl?.includes(i) ? "is-hl" : undefined}>
            {l || " "}
          </div>
        );
      })}
    </pre>
  );
}

/** Aviso flotante («Copiado», «Publicado»…). */
export function Toast({ t, at, until, x, y, children, tone = "dark" }: { t: number; at: number; until: number; x: number; y: number; children: ReactNode; tone?: "dark" | "ok" }) {
  const p = Math.min(inn(t, at, 300), 1 - prog(t, until - 300, until));
  if (p <= 0) return null;
  return (
    <div className={`axr-vk-toast is-${tone}`} style={{ left: x, top: y, ...rise(p, 10) }}>
      {children}
    </div>
  );
}

/** Tecla pulsada en pantalla (⌘V, ⌘C…), para que se vea el atajo. */
export function Keys({ t, at, label, x, y }: { t: number; at: number; label: string; x: number; y: number }) {
  const p = Math.min(inn(t, at, 200), 1 - prog(t, at + 900, at + 1200));
  if (p <= 0) return null;
  return (
    <div className="axr-vk-keys" style={{ left: x, top: y, opacity: p, transform: `translate(-50%, 0) scale(${0.9 + p * 0.1})` }}>
      {label.split(" ").map((k) => (
        <kbd key={k}>{k}</kbd>
      ))}
    </div>
  );
}
