"use client";

import { useEffect, useRef, useState } from "react";

import { COHORT_START } from "@/app/bienvenida/cohort";

// ══════════════════════════════════════════════════════════
//  Los anuncios del reproductor de los challenges
//
//  · Al empezar (desde el principio): 15 s sobre los programas completos,
//    Remote Founder y Remote Professional, con una tarjeta flotante para
//    reservar plaza con el precio y la fecha de inicio. Se salta a los 5 s.
//  · Al terminar: el programa de afiliados, «compártelo y gana».
//
//  Los datos son los de las páginas de los cursos (cursos/copy.ts) y la
//  convocatoria (bienvenida/cohort.ts); los precios, los de lib/stripe/
//  catalog.ts. Las personas del fondo son los vídeos de marca de la web
//  (public/video): ambiente, no alumnos ni profesores.
// ══════════════════════════════════════════════════════════

const DURACION = 15_000;
const SALTAR_EN = 5_000;
/** Una vez al día por challenge: quien reinicia el vídeo no lo ve otra vez. */
const CLAVE = "axr-ad-pre";

const COPY = {
  es: {
    ad: "Anuncio",
    skipIn: "Saltar en {s}",
    skip: "Saltar anuncio",
    kicker: "¿Y después de este challenge?",
    t1: ["Esto es un challenge.", "Imagina el programa completo."],
    t2: "Dos caminos. Clases en directo cada semana.",
    founder: { name: "Remote Founder", line: "Construye un negocio que vende fuera", facts: ["13 semanas", "26 h en directo", "39 h de vídeo"] },
    pro: { name: "Remote Professional", line: "Consigue tu empleo remoto internacional", facts: ["8 semanas", "16 h en directo", "24 h de vídeo"] },
    t3: "Empieza el {date}",
    days: "Quedan {d} días",
    popKicker: "Próxima convocatoria",
    popFrom: "desde",
    popOr: "o 5 cuotas de {q}",
    popCta: "Ver el programa y la plaza",
    popCtaCorto: "Ver programa",
    live: "En directo",
  },
  en: {
    ad: "Ad",
    skipIn: "Skip in {s}",
    skip: "Skip ad",
    kicker: "And after this challenge?",
    t1: ["This is one challenge.", "Imagine the full programme."],
    t2: "Two paths. Live classes every week.",
    founder: { name: "Remote Founder", line: "Build a business that sells abroad", facts: ["13 weeks", "26 h live", "39 h of video"] },
    pro: { name: "Remote Professional", line: "Land your international remote job", facts: ["8 weeks", "16 h live", "24 h of video"] },
    t3: "Starts on {date}",
    days: "{d} days to go",
    popKicker: "Next intake",
    popFrom: "from",
    popOr: "or 5 instalments of {q}",
    popCta: "See the programme",
    popCtaCorto: "See it",
    live: "Live",
  },
};

// Lib/stripe/catalog.ts: OFFERS (contado y cuota de los plazos).
const PRECIOS = {
  founder: { full: 149000, cuota: 31800, path: "/cursos/remote-founder" },
  pro: { full: 89000, cuota: 19800, path: "/cursos/remote-professional" },
};

export function preRollPendiente(slug: string): boolean {
  try {
    const hoy = new Date().toISOString().slice(0, 10);
    return localStorage.getItem(`${CLAVE}:${slug}`) !== hoy;
  } catch {
    return true;
  }
}
function marcarVisto(slug: string) {
  try {
    localStorage.setItem(`${CLAVE}:${slug}`, new Date().toISOString().slice(0, 10));
  } catch {
    // Sin almacenamiento: se volverá a ver, sin más.
  }
}

const eur = (c: number, en: boolean) =>
  new Intl.NumberFormat(en ? "en-IE" : "es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0, useGrouping: "always" } as Intl.NumberFormatOptions).format(c / 100);

export function PreRoll({ slug, en, onDone }: { slug: string; en: boolean; onDone: () => void }) {
  const t = COPY[en ? "en" : "es"];
  const [ms, setMs] = useState(0);
  const [curso, setCurso] = useState<"founder" | "pro">("founder");
  const fin = useRef(false);
  const inicio = new Date(COHORT_START);
  const fecha = inicio.toLocaleDateString(en ? "en-GB" : "es-ES", { day: "numeric", month: "long", year: "numeric" });
  const dias = Math.max(0, Math.ceil((inicio.getTime() - Date.now()) / 86_400_000));

  const cerrar = () => {
    if (fin.current) return;
    fin.current = true;
    marcarVisto(slug);
    onDone();
  };

  useEffect(() => {
    const t0 = performance.now();
    let raf = 0;
    const paso = (now: number) => {
      const x = Math.max(0, now - t0);
      setMs(x);
      if (x >= DURACION) return cerrar();
      raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // La tarjeta va con el curso que sale en pantalla, y alterna después.
  useEffect(() => {
    if (ms > 9_500) setCurso(Math.floor(ms / 2_500) % 2 ? "pro" : "founder");
    else if (ms > 7_200) setCurso("pro");
    else setCurso("founder");
  }, [ms]);

  const quedan = Math.ceil((SALTAR_EN - ms) / 1000);
  const p = PRECIOS[curso];
  const c = t[curso];
  const href = (path: string) => `${en ? "/en" : ""}${path}`;

  return (
    <div className="axr-ad" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={t.ad}>
      {/* Fondo: los vídeos de marca, con velo y grano */}
      <video className={`axr-ad__bg ${ms < 7_000 ? "is-on" : ""}`} src="/video/hero-lp.mp4" poster="/video/hero-lp.jpg" autoPlay muted playsInline loop preload="auto" />
      <video className={`axr-ad__bg ${ms >= 7_000 ? "is-on" : ""}`} src="/video/clase-directo.mp4" poster="/video/clase-directo.jpg" autoPlay muted playsInline loop preload="auto" />
      <div className="axr-ad__veil" />
      <div className="axr-ad__grain" />
      <div className="axr-ad__orb" />

      {/* Escena 1: del challenge al programa */}
      <div className={`axr-ad__scene ${ms < 4_200 ? "is-on" : ""}`}>
        <span className="axr-ad__kicker">{t.kicker}</span>
        <h2>
          <span>{t.t1[0]}</span>
          <em>{t.t1[1]}</em>
        </h2>
      </div>

      {/* Escena 2: dos caminos */}
      <div className={`axr-ad__scene axr-ad__scene--paths ${ms >= 4_200 && ms < 11_000 ? "is-on" : ""}`}>
        <span className="axr-ad__live">
          <i /> {t.live}
        </span>
        <h3>{t.t2}</h3>
        <div className="axr-ad__paths">
          {(["founder", "pro"] as const).map((k, i) => (
            <div key={k} className={`axr-ad__path is-${k} ${curso === k ? "is-hi" : ""}`} style={{ animationDelay: `${4.5 + i * 0.35}s` }}>
              <small>{t[k].name}</small>
              <b>{t[k].line}</b>
              <ul>
                {t[k].facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Escena 3: la fecha */}
      <div className={`axr-ad__scene axr-ad__scene--date ${ms >= 11_000 ? "is-on" : ""}`}>
        <span className="axr-ad__kicker">{t.popKicker}</span>
        <h2>
          <em>{t.t3.replace("{date}", fecha)}</em>
        </h2>
        {dias > 0 && <span className="axr-ad__days">{t.days.replace("{d}", String(dias))}</span>}
      </div>

      {/* La tarjeta para reservar, encima durante todo el anuncio */}
      <aside className={`axr-ad__pop ${ms > 1_200 ? "is-in" : ""}`} key={curso}>
        <span className="axr-ad__pop-k">
          {t.popKicker} · {fecha}
        </span>
        <b>{c.name}</b>
        <span className="axr-ad__pop-l">{c.line}</span>
        <span className="axr-ad__pop-p">
          <small>{t.popFrom}</small> {eur(p.full, en)}
        </span>
        <span className="axr-ad__pop-q">{t.popOr.replace("{q}", eur(p.cuota, en))}</span>
        <a className="axr-ad__pop-cta" href={href(p.path)} target="_blank" rel="noopener">
          <span className="is-l">{t.popCta}</span>
          <span className="is-s">{t.popCtaCorto}</span> →
        </a>
      </aside>

      {/* Barra del anuncio */}
      <div className="axr-ad__top">
        <span className="axr-ad__tag">{t.ad}</span>
        <span className="axr-ad__brand">ΔX ACTIVEXREMOTE</span>
      </div>
      <button type="button" className="axr-ad__skip" disabled={quedan > 0} onClick={cerrar}>
        {quedan > 0 ? t.skipIn.replace("{s}", String(quedan)) : `${t.skip} ›`}
      </button>
      <div className="axr-ad__progress">
        <i style={{ transform: `scaleX(${Math.min(1, ms / DURACION)})` }} />
      </div>
    </div>
  );
}

const FIN = {
  es: {
    kicker: "Challenge terminado",
    title: ["¿Conoces a alguien a quien le serviría", "igual que te ha servido a ti?"],
    body: "Compártelo con tu enlace de afiliado y llévate el {first} de su compra. Si se queda con el pase, también el {renewal} de cada mes durante {months} meses.",
    cta: "Conseguir mi enlace",
    more: "Cómo funciona",
    close: "Ahora no",
    chips: ["Banners con tu QR", "Textos listos", "Pago trimestral"],
  },
  en: {
    kicker: "Challenge complete",
    title: ["Know someone it would help", "the way it helped you?"],
    body: "Share it with your affiliate link and get {first} of their purchase. If they keep the pass, {renewal} of every month for {months} months too.",
    cta: "Get my link",
    more: "How it works",
    close: "Not now",
    chips: ["Banners with your QR", "Ready-made copy", "Quarterly payouts"],
  },
};

export function EndRoll({ en, onClose, tasas = { first: 20, renewal: 5, months: 12 } }: { en: boolean; onClose: () => void; tasas?: { first: number; renewal: number; months: number } }) {
  const t = FIN[en ? "en" : "es"];
  const pre = en ? "/en" : "";
  const body = t.body.replace("{first}", `${tasas.first} %`).replace("{renewal}", `${tasas.renewal} %`).replace("{months}", String(tasas.months));
  return (
    <div className="axr-ad axr-ad--end" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={t.kicker}>
      <div className="axr-ad__veil axr-ad__veil--end" />
      <div className="axr-ad__sparks" aria-hidden>
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 53) % 100}%`, animationDelay: `${(i % 6) * 0.35}s`, animationDuration: `${3 + (i % 4)}s` }} />
        ))}
      </div>
      <button type="button" className="axr-ad__x" onClick={onClose} aria-label={t.close}>
        ×
      </button>
      <div className="axr-ad__end">
        <span className="axr-ad__check" aria-hidden>
          <svg viewBox="0 0 24 24" width="30" height="30">
            <path d="m5 12.5 4.5 4.5L19 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="axr-ad__kicker">{t.kicker}</span>
        <h2>
          <span>{t.title[0]}</span> <em>{t.title[1]}</em>
        </h2>
        <p>{body}</p>
        <div className="axr-ad__chips">
          {t.chips.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
        <div className="axr-ad__end-cta">
          <a className="axr-ad__btn axr-ad__btn--gold" href="/afiliados">
            {t.cta} →
          </a>
          <a className="axr-ad__btn axr-ad__btn--ghost" href={`${pre}/challenges/afiliados`} target="_blank" rel="noopener">
            {t.more}
          </a>
        </div>
        <button type="button" className="axr-ad__close" onClick={onClose}>
          {t.close}
        </button>
      </div>
    </div>
  );
}
