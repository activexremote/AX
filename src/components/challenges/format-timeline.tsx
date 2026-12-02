"use client";

import { useEffect, useRef, useState } from "react";

import { ChIcon } from "@/components/challenges/icons";
import "./format-timeline.scss";

// ══════════════════════════════════════════════════════════
//  «Así son los 45 minutos», paso a paso y animado
//
//  Un cabezal recorre los 45 minutos. Cada bloque se enciende con su escena
//  (lo que ves), lo que haces tú y lo que te llevas. Se puede pulsar un
//  bloque para verlo; si no, avanza solo. Las escenas se dibujan con CSS:
//  se vuelven a montar al cambiar de bloque para que la animación arranque
//  de cero.
// ══════════════════════════════════════════════════════════

type Stage = {
  key: string;
  from: number;
  to: number;
  title: string;
  happens: string;
  you: string;
  get: string;
};

const COPY = {
  es: {
    kicker: "Siempre el mismo formato",
    title: "Así son los 45 minutos",
    lead: "No es un vídeo para mirar: es un taller. El vídeo enseña cada paso, se para y lo haces tú con tu proyecto. Al minuto 45 tienes algo publicado.",
    happens: "Qué pasa",
    you: "Lo haces tú",
    get: "Te llevas",
    min: "min",
    stats: [
      ["6–7", "pausas «Tu turno» en cada vídeo"],
      ["5–6", "archivos de trabajo por challenge"],
      ["3", "herramientas comparadas por paso"],
      ["0", "teoría de relleno"],
    ],
    stages: [
      { key: "objetivo", from: 0, to: 5, title: "El objetivo", happens: "Ves el resultado terminado antes de empezar y las herramientas que vas a usar, con la elegida y dos alternativas.", you: "Escribes en una línea qué vas a construir para tu negocio.", get: "El mapa del challenge y el resultado que debes tener al final." },
      { key: "preparacion", from: 5, to: 10, title: "Preparación", happens: "Abres las cuentas con los enlaces directos a la página de alta y descargas los archivos de trabajo.", you: "Creas las cuentas y abres la plantilla con los datos del ejemplo.", get: "Todo listo: cuentas, plantilla y descuentos comprobados." },
      { key: "workshop", from: 10, to: 35, title: "Workshop", happens: "La construcción, pantalla a pantalla: qué menú, qué campo, qué valor. El vídeo se para en cada paso importante.", you: "En cada «Tu turno» repites el paso con tu proyecto. Copias el prompt o la fórmula de un clic.", get: "Lo construido de verdad, no apuntes: tu landing, tu flujo, tu modelo." },
      { key: "optimizacion", from: 35, to: 40, title: "Optimización", happens: "Los errores típicos que vemos siempre y cómo se arreglan, y los trucos que no salen en los tutoriales.", you: "Revisas tu trabajo contra la lista de errores y aplicas los trucos.", get: "La versión que funciona en el mundo real, no la de demo." },
      { key: "resultado", from: 40, to: 45, title: "Resultado final", happens: "Lo compruebas, lo publicas y repasas el checklist punto por punto.", you: "Marcas el checklist hasta el 100 % y publicas.", get: "Tu resultado publicado, la plantilla para repetirlo y el checklist." },
    ] as Stage[],
  },
  en: {
    kicker: "Always the same format",
    title: "How the 45 minutes go",
    lead: "It isn't a video to watch: it's a workshop. The video shows each step, pauses and you do it on your project. At minute 45 you have something live.",
    happens: "What happens",
    you: "You do",
    get: "You get",
    min: "min",
    stats: [
      ["6–7", "«Your turn» pauses per video"],
      ["5–6", "working files per challenge"],
      ["3", "tools compared per step"],
      ["0", "filler theory"],
    ],
    stages: [
      { key: "objetivo", from: 0, to: 5, title: "The goal", happens: "You see the finished result before starting, and the tools: our pick and two alternatives.", you: "You write in one line what you'll build for your business.", get: "The challenge map and the result you must have at the end." },
      { key: "preparacion", from: 5, to: 10, title: "Set-up", happens: "You open the accounts with direct sign-up links and download the working files.", you: "You create the accounts and open the template with the example data.", get: "Everything ready: accounts, template and checked discounts." },
      { key: "workshop", from: 10, to: 35, title: "Workshop", happens: "The build, screen by screen: which menu, which field, which value. The video pauses at every key step.", you: "At each «Your turn» you repeat the step on your project. Copy the prompt or formula in one click.", get: "The real thing built, not notes: your landing, your flow, your model." },
      { key: "optimizacion", from: 35, to: 40, title: "Optimisation", happens: "The usual mistakes and how to fix them, plus the tricks the tutorials leave out.", you: "You check your work against the mistakes list and apply the tricks.", get: "The version that works in the real world, not the demo." },
      { key: "resultado", from: 40, to: 45, title: "Final result", happens: "You test it, publish it and go through the checklist point by point.", you: "You tick the checklist to 100 % and publish.", get: "Your result live, the template to repeat it and the checklist." },
    ] as Stage[],
  },
} as const;

const STEP_MS = 5200;

function Scene({ k }: { k: string }) {
  switch (k) {
    case "objetivo":
      return (
        <div className="axr-ft-scene axr-ft-scene--goal">
          <div className="axr-ft-win">
            <div className="axr-ft-win__bar"><i /><i /><i /><span>tu-negocio.com</span></div>
            <div className="axr-ft-win__body">
              <span className="axr-ft-l axr-ft-l--h" />
              <span className="axr-ft-l" style={{ width: "62%" }} />
              <span className="axr-ft-btn">Reservar llamada</span>
              <div className="axr-ft-cols"><i /><i /><i /></div>
            </div>
            <span className="axr-ft-badge">Resultado final</span>
          </div>
          <div className="axr-ft-tools">
            <span className="is-pick">La elegida</span>
            <span>Alternativa</span>
            <span>Alternativa</span>
          </div>
        </div>
      );
    case "preparacion":
      return (
        <div className="axr-ft-scene axr-ft-scene--prep">
          {["Cuenta de la herramienta principal", "Cuenta de medición", "Plantilla .xlsx descargada", "Descuento aplicado"].map((t, i) => (
            <div key={t} className="axr-ft-row" style={{ animationDelay: `${0.3 + i * 0.7}s` }}>
              <span className="axr-ft-tick" style={{ animationDelay: `${0.6 + i * 0.7}s` }}>
                <ChIcon name="check" size={14} />
              </span>
              <b>{t}</b>
              <em>Crear cuenta ↗</em>
            </div>
          ))}
        </div>
      );
    case "workshop":
      return (
        <div className="axr-ft-scene axr-ft-scene--work">
          <div className="axr-ft-win">
            <div className="axr-ft-win__bar"><i /><i /><i /><span>editor</span></div>
            <div className="axr-ft-win__body axr-ft-code">
              {[78, 54, 66, 40, 72, 48].map((w, i) => (
                <span key={i} className="axr-ft-type" style={{ width: `${w}%`, animationDelay: `${0.2 + i * 0.35}s` }} />
              ))}
              <span className="axr-ft-cursor" />
            </div>
          </div>
          <div className="axr-ft-pause">
            <span><ChIcon name="play" size={14} /></span>
            <div>
              <b>Tu turno · 4 min</b>
              <small>El vídeo se para: haz este paso con tu proyecto</small>
            </div>
          </div>
          <div className="axr-ft-cps">
            {Array.from({ length: 7 }, (_, i) => (
              <i key={i} style={{ animationDelay: `${0.4 + i * 0.55}s` }} />
            ))}
          </div>
        </div>
      );
    case "optimizacion":
      return (
        <div className="axr-ft-scene axr-ft-scene--opt">
          {["El botón no se ve en el móvil", "El evento de conversión no llega", "El formulario pide demasiado"].map((t, i) => (
            <div key={t} className="axr-ft-err" style={{ animationDelay: `${0.4 + i * 0.9}s` }}>
              <span />
              <b>{t}</b>
              <em>Arreglado</em>
            </div>
          ))}
          <div className="axr-ft-trick">Truco de experto: lo que no sale en los tutoriales</div>
        </div>
      );
    default:
      return (
        <div className="axr-ft-scene axr-ft-scene--done">
          <div className="axr-ft-ring">
            <svg viewBox="0 0 100 100" aria-hidden>
              <circle cx="50" cy="50" r="42" />
              <circle cx="50" cy="50" r="42" className="axr-ft-ring__run" />
            </svg>
            <b>100 %</b>
            <small>checklist</small>
          </div>
          <div className="axr-ft-live">
            <span className="axr-ft-dot" /> Publicado · tu-negocio.com
          </div>
          <div className="axr-ft-files">
            {["XLSX", "ZIP", "DOCX", "PDF", "MD"].map((f, i) => (
              <span key={f} style={{ animationDelay: `${0.5 + i * 0.25}s` }}>{f}</span>
            ))}
          </div>
        </div>
      );
  }
}

export function FormatTimeline({ locale }: { locale: string }) {
  const t = COPY[locale === "en" ? "en" : "es"];
  const [idx, setIdx] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const clock = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Sin estado por fotograma: el relleno de la barra es una animación CSS
  // y el reloj se escribe directo en el DOM cuatro veces por segundo.
  useEffect(() => {
    if (!inView) return;
    const st = t.stages[idx];
    const start = performance.now();
    const paint = () => {
      const k = Math.min(1, (performance.now() - start) / STEP_MS);
      const minute = st.from + (st.to - st.from) * k;
      const mm = Math.floor(minute);
      const ss = Math.floor((minute - mm) * 60);
      if (clock.current) clock.current.textContent = `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
    };
    paint();
    const tick = setInterval(paint, 250);
    const next = auto ? setTimeout(() => setIdx((i) => (i + 1) % t.stages.length), STEP_MS) : undefined;
    return () => {
      clearInterval(tick);
      if (next) clearTimeout(next);
    };
  }, [idx, auto, inView, t.stages]);

  const s = t.stages[idx];

  return (
    <div className="axr-ft" ref={root}>
      <header className="axr-ft__head">
        <span className="axr-ft__kicker">{t.kicker}</span>
        <h2>{t.title}</h2>
        <p>{t.lead}</p>
      </header>

      {/* La barra de los 45 minutos, a escala, con el cabezal. */}
      <div className="axr-ft__track" role="tablist">
        {t.stages.map((st, i) => (
          <button
            key={st.key}
            type="button"
            role="tab"
            aria-selected={i === idx}
            className={`axr-ft__seg${i === idx ? " is-on" : ""}${i < idx ? " is-done" : ""}${st.key === "workshop" ? " is-work" : ""}`}
            style={{ flexGrow: st.to - st.from }}
            onClick={() => {
              setAuto(false);
              setIdx(i);
            }}
          >
            <span
              key={i === idx ? `run-${idx}` : "still"}
              className={`axr-ft__fill${i < idx ? " is-done" : i === idx ? (auto && inView ? " is-run" : " is-full") : ""}`}
              style={{ ["--d" as string]: `${STEP_MS}ms` }}
            />
            <small>
              {String(st.from).padStart(2, "0")}–{st.to}
            </small>
            <b>{st.title}</b>
          </button>
        ))}
        <span className="axr-ft__clock" aria-hidden>
          <span ref={clock}>{String(s.from).padStart(2, "0")}:00</span>
          <small> / 45:00</small>
        </span>
      </div>

      <div className="axr-ft__stage">
        <div className="axr-ft__info" key={`i-${s.key}`}>
          <span className="axr-ft__no">
            {String(idx + 1).padStart(2, "0")} <i>/ 05</i>
          </span>
          <h3>{s.title}</h3>
          <dl>
            <div>
              <dt>{t.happens}</dt>
              <dd>{s.happens}</dd>
            </div>
            <div className="is-you">
              <dt>{t.you}</dt>
              <dd>{s.you}</dd>
            </div>
            <div className="is-get">
              <dt>{t.get}</dt>
              <dd>{s.get}</dd>
            </div>
          </dl>
        </div>
        <div className={`axr-ft__screen${inView ? "" : " is-paused"}`} key={`s-${s.key}`} aria-hidden>
          <Scene k={s.key} />
        </div>
      </div>

      <ul className="axr-ft__stats">
        {t.stats.map(([v, l]) => (
          <li key={l}>
            <b>{v}</b>
            <span>{l}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
