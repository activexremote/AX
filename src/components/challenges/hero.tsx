import { LocaleLink } from "@/components/locale-link";
import { ChIcon } from "@/components/challenges/icons";

// ══════════════════════════════════════════════════════════
//  Cabecera de 45 MIN CHALLENGES
//
//  Tono de acceso privado: casi negro, dorado fino, una tarjeta de acceso
//  en 3D y una cinta con los veinte títulos. Todo en CSS (sin JS): la aurora,
//  el brillo de la tarjeta, el anillo de 45:00 y la cinta se paran con
//  prefers-reduced-motion.
// ══════════════════════════════════════════════════════════

type Props = {
  eyebrow: string;
  title: [string, string];
  lead: string;
  facts: { v: string; l: string }[];
  ringLabel: string;
  primary: { href: string; label: string } | null;
  secondary: { href: string; label: string };
  trust: string[];
  card: { kicker: string; tier: string; devices: string; foot: string };
  ticker: string[];
};

export function ChallengesHero({ eyebrow, title, lead, facts, ringLabel, primary, secondary, trust, card, ticker }: Props) {
  return (
    <section className="axr-chx">
      <div className="axr-chx__bg" aria-hidden>
        <i className="axr-chx__aurora" />
        <i className="axr-chx__grid" />
        <i className="axr-chx__grain" />
      </div>

      <div className="axr-chx__inner">
        <div className="axr-chx__copy">
          <span className="axr-chx__eyebrow">
            <i /> {eyebrow}
          </span>
          <h1 className="axr-chx__title">
            <span>{title[0]}</span>
            <strong>{title[1]}</strong>
          </h1>
          <p className="axr-chx__lead">{lead}</p>
          <dl className="axr-chx__facts">
            {facts.map((f) => (
              <div key={f.l}>
                <dt>{f.v}</dt>
                <dd>{f.l}</dd>
              </div>
            ))}
          </dl>
          <div className="axr-chx__cta">
            {primary && (
              <LocaleLink href={primary.href} className="axr-chx__btn">
                <span className="axr-chx__btn-play">
                  <ChIcon name="play" size={12} />
                </span>
                {primary.label}
              </LocaleLink>
            )}
            <a href={secondary.href} className="axr-chx__link">
              {secondary.label}
              <ChIcon name="arrow" size={16} />
            </a>
          </div>
          <ul className="axr-chx__trust">
            {trust.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        {/* La tarjeta de acceso: dos, una detrás de otra (PC y PC + móvil). */}
        <div className="axr-chx__stage" aria-hidden>
          <div className="axr-chx__ring">
            <svg viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="92" className="axr-chx__ring-track" />
              <circle cx="100" cy="100" r="92" className="axr-chx__ring-run" />
            </svg>
            <b>
              45:00
              <small>{ringLabel}</small>
            </b>
          </div>
          <div className="axr-chx__card axr-chx__card--back">
            <span className="axr-chx__card-k">{card.kicker}</span>
          </div>
          <div className="axr-chx__card">
            <div className="axr-chx__card-top">
              <span className="axr-chx__card-mark">ΔX</span>
              <span className="axr-chx__card-k">{card.kicker}</span>
            </div>
            <span className="axr-chx__chip" />
            <div className="axr-chx__card-tier">
              <b>{card.tier}</b>
              <span>{card.devices}</span>
            </div>
            <div className="axr-chx__card-foot">
              <span>{card.foot}</span>
              <span className="axr-chx__card-n">01 — {String(ticker.length).padStart(2, "0")}</span>
            </div>
            <i className="axr-chx__sheen" />
          </div>
        </div>
      </div>

      <div className="axr-chx__ticker" aria-hidden>
        {/* Velocidad de lectura constante (~40 px/s), sea cual sea el número de títulos. */}
        <div style={{ ["--axr-ticker-dur" as string]: `${Math.round(ticker.reduce((n, t) => n + t.length * 8.6 + 58, 0) / 40)}s` }}>
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i}>
              {t}
              <i />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
