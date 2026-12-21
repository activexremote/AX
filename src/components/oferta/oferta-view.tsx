import Link from "next/link";
import { preconnect } from "react-dom";

import { BrandMark } from "@/components/brand-mark";
import { ChallengePlayer } from "@/components/challenges/player/challenge-player";
import { AgenteSheet, BarraFija, CuentaAtras, OfertaTrack } from "@/components/oferta/cliente";
import {
  CATEGORIES,
  CHALLENGE_PRICE_CENTS,
  LEVELS,
  PASS_PLUS_PRICE_CENTS,
  challengeOfferKey,
  nDisponibles,
  type Challenge,
} from "@/lib/challenges/catalog";
import {
  ANUAL_LISTA_CENTS,
  PROMO_ANUAL_CENTS,
  PROMO_ANUAL_MES_CENTS,
  PROMO_ANUAL_PCT,
  PROMO_HASTA,
  PROMO_MES_CENTS,
  PROMO_MES_PCT,
  PROMO_OFFER,
  promoActiva,
} from "@/lib/challenges/promo";
import { getMyChallenges, viaFor } from "@/lib/challenges/access";
import { proFor, videoFor } from "@/lib/challenges/videos";
import { preciosVisita } from "@/lib/moneda/servidor";
import "@/components/challenges/player/player.scss";
import "./oferta.scss";

// ══════════════════════════════════════════════════════════
//  Landings de anuncios de Meta (/oferta/…)
//
//  Una sola plantilla para las tres: un challenge, un grupo temático
//  (empleo, chatbots) y la de la newsletter de Remote & Talent. Pensadas para
//  el móvil y para el tráfico de Instagram: fondo claro, una idea por bloque,
//  un botón de compra en cada pantalla y la barra fija abajo.
//
//  Todos los botones de compra van a nuestra página de pago con la promo en
//  la URL (?promo=…). El servidor la vuelve a validar: aquí sólo se enseña.
// ══════════════════════════════════════════════════════════

export type OfertaConfig = {
  /** Para el CRM y el píxel: «challenge cv-ats», «empleo»… */
  interes: string;
  /** Si la landing es de un único challenge. */
  single?: Challenge;
  /** El challenge cuya vista previa se enseña. */
  preview: Challenge;
  /** Bloque de contexto encima del titular (la newsletter de Remote & Talent). */
  contexto?: { logo?: string; marca: string; texto: string };
  kicker: string;
  titulo: string;
  sub: string;
  /** Tres frases cortas debajo del titular. */
  puntos: string[];
  /** Bloque de «por qué»: antes de la vista previa. */
  porque?: { titulo: string; items: { t: string; d: string }[] };
  /** Los challenges del grupo. */
  lista?: { titulo: string; sub: string; items: Challenge[] };
  faq: [string, string][];
  cierre: { titulo: string; sub: string };
};

const PAGAR = "/challenges/pagar";

export async function OfertaView({ c }: { c: OfertaConfig }) {
  preconnect("https://js.stripe.com");
  preconnect("https://api.stripe.com");

  const P = await preciosVisita("es");
  const mine = await getMyChallenges();
  const activa = promoActiva();
  const n = nDisponibles();
  const video = videoFor(c.preview.slug);
  const pro = c.single ? proFor(c.single.slug) : null;
  const tienePase = Boolean(mine.pass);
  const tieneSingle = c.single ? Boolean(viaFor(mine, c.single.slug)) : false;

  const urlAnual = `${PAGAR}?oferta=${PROMO_OFFER}&promo=enero-anual`;
  const urlMes = activa ? `${PAGAR}?oferta=${PROMO_OFFER}&promo=enero-mes` : `${PAGAR}?oferta=${PROMO_OFFER}`;
  const urlSingle = c.single ? `${PAGAR}?oferta=${challengeOfferKey(c.single.slug)}` : null;
  const principal = tienePase ? "/mis-challenges" : activa ? urlAnual : urlMes;
  const principalTxt = tienePase ? "Ir a mis challenges" : activa ? `Empezar con un ${PROMO_ANUAL_PCT} % menos` : "Empezar ahora";

  const precioBarra = activa ? `${P.fmt(PROMO_ANUAL_MES_CENTS)}/mes` : `${P.fmt(PASS_PLUS_PRICE_CENTS)}/mes`;
  const notaBarra = activa ? `Pase anual -${PROMO_ANUAL_PCT} % · hasta el 31 dic.` : `Los ${n} challenges · sin permanencia`;

  const incluye = [
    `Los ${n} challenges de 45 minutos, y los que publiquemos mientras tengas el pase`,
    "En tu ordenador y en tu móvil",
    "Plantillas, archivos de trabajo y checklist en cada challenge",
    "Acceso inmediato en cuanto se confirma el pago",
  ];

  const boton = (href: string, txt: string, plan: string, value: number, variante = "go", extra = "") => (
    <Link href={href} prefetch className={`axr-of-btn axr-of-btn--${variante} ${extra}`} data-cta={plan} data-value={(value / 100).toFixed(2)}>
      {txt}
    </Link>
  );

  return (
    <main className="axr-of">
      <OfertaTrack interes={c.interes} />

      {activa && !tienePase && (
        <a href="#planes" className="axr-of-promo">
          <span>
            <b>Oferta hasta el 31 de diciembre:</b> -{PROMO_ANUAL_PCT} % en el pase anual o -{PROMO_MES_PCT} % cada mes
          </span>
          <CuentaAtras hasta={PROMO_HASTA} className="axr-of-promo__reloj" />
        </a>
      )}

      <header className="axr-of-top">
        <Link href="/challenges" className="axr-of-top__marca" aria-label="ActiveXRemote">
          <BrandMark size={20} />
          <span>ACTIVEXREMOTE</span>
        </Link>
        <button type="button" className="axr-of-top__agente" data-agente>
          Hablar con un agente
        </button>
      </header>

      <section className="axr-of-hero" id="axr-of-hero">
        {c.contexto && (
          <p className="axr-of-contexto">
            {c.contexto.logo && <img src={c.contexto.logo} alt="" width={34} height={34} />}
            <span>
              <b>{c.contexto.marca}</b> {c.contexto.texto}
            </span>
          </p>
        )}
        <span className="axr-of-kicker">{c.kicker}</span>
        <h1>{c.titulo}</h1>
        <p className="axr-of-hero__sub">{c.sub}</p>
        <ul className="axr-of-checks">
          {c.puntos.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className="axr-of-hero__ctas">
          {tieneSingle ? (
            <Link href={`/challenges/${c.single!.slug}/ver`} className="axr-of-btn axr-of-btn--go axr-of-btn--full">
              Entrar al challenge
            </Link>
          ) : (
            boton(principal, principalTxt, activa ? "anual" : "mensual", activa ? PROMO_ANUAL_CENTS : PASS_PLUS_PRICE_CENTS, "go", "axr-of-btn--full")
          )}
          {!tienePase && activa && (
            <small className="axr-of-hero__precio">
              {P.fmt(PROMO_ANUAL_MES_CENTS)}/mes con el pase anual <s>{P.fmt(PASS_PLUS_PRICE_CENTS)}</s>
            </small>
          )}
          <button type="button" className="axr-of-link" data-agente>
            Prefiero que me llame un agente →
          </button>
        </div>
        <ul className="axr-of-confianza">
          <li>Pago seguro con Stripe</li>
          <li>Acceso inmediato</li>
          <li>Sin permanencia</li>
        </ul>
      </section>

      {c.porque && (
        <section className="axr-of-sec">
          <h2>{c.porque.titulo}</h2>
          <ol className="axr-of-porque">
            {c.porque.items.map((x, i) => (
              <li key={x.t}>
                <span>{i + 1}</span>
                <div>
                  <b>{x.t}</b>
                  <p>{x.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {video && (
        <section className="axr-of-sec axr-of-sec--tint">
          <span className="axr-of-kicker">Vista previa gratuita</span>
          <h2>Así es por dentro</h2>
          <p className="axr-of-sec__sub">
            {c.single ? "Dale al play: el primer capítulo es abierto." : `Un capítulo de «${c.preview.title}». Dale al play: es abierto.`}
          </p>
          <div className="axr-of-video">
            <ChallengePlayer
              slug={c.preview.slug}
              mode="preview"
              locked={
                <div className="axr-of-lock">
                  <b>¿Seguimos?</b>
                  <p>El resto del challenge, con el pase o comprándolo suelto.</p>
                  <a href="#planes" className="axr-of-btn axr-of-btn--go">
                    Ver la oferta
                  </a>
                </div>
              }
            />
          </div>
        </section>
      )}

      {c.single?.delivers && (
        <section className="axr-of-sec">
          <span className="axr-of-kicker">En 45 minutos</span>
          <h2>Lo que te llevas</h2>
          <ul className="axr-of-cards">
            {(
              [
                ["Resultado", c.single.delivers.result],
                ["Plantilla", c.single.delivers.template],
                ["Checklist", c.single.delivers.checklist],
              ] as const
            ).map(([t, d]) => (
              <li key={t}>
                <b>{t}</b>
                <p>{d}</p>
              </li>
            ))}
          </ul>
          {pro && pro.files.length > 0 && (
            <div className="axr-of-files">
              <small>Archivos incluidos</small>
              <ul>
                {pro.files.slice(0, 6).map((f) => (
                  <li key={f.file}>{f.label}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="axr-of-tools">
            <small>Herramientas</small>
            {c.single.tools.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </section>
      )}

      {c.lista && (
        <section className="axr-of-sec">
          <span className="axr-of-kicker">{c.lista.items.length} challenges · 45 min cada uno</span>
          <h2>{c.lista.titulo}</h2>
          <p className="axr-of-sec__sub">{c.lista.sub}</p>
          <ul className="axr-of-lista">
            {c.lista.items.map((x) => (
              <li key={x.slug}>
                <details>
                  <summary>
                    <i style={{ background: CATEGORIES[x.category].color }} />
                    <span>{x.title}</span>
                  </summary>
                  <p>{x.outcome}</p>
                  <small>
                    {LEVELS[x.level].label} · {x.tools.slice(0, 4).join(" · ")}
                  </small>
                </details>
              </li>
            ))}
          </ul>
          <div className="axr-of-sec__cta">{boton(principal, principalTxt, activa ? "anual" : "mensual", activa ? PROMO_ANUAL_CENTS : PASS_PLUS_PRICE_CENTS, "go", "axr-of-btn--full")}</div>
        </section>
      )}

      <section className="axr-of-sec axr-of-sec--tint" id="planes">
        <span className="axr-of-kicker">{activa ? "Solo hasta el 31 de diciembre" : "Elige cómo empezar"}</span>
        <h2>{tienePase ? "Ya tienes el pase" : "Elige tu plan"}</h2>
        {activa && !tienePase && (
          <p className="axr-of-planes__reloj">
            La oferta termina en <CuentaAtras hasta={PROMO_HASTA} />
          </p>
        )}

        {tienePase ? (
          <div className="axr-of-sec__cta">
            <Link href="/mis-challenges" className="axr-of-btn axr-of-btn--go axr-of-btn--full">
              Ir a mis challenges
            </Link>
          </div>
        ) : (
          <div className="axr-of-planes">
            {activa && (
              <article className="axr-of-plan axr-of-plan--top">
                <span className="axr-of-plan__badge">Recomendado · -{PROMO_ANUAL_PCT} %</span>
                <h3>Pase anual</h3>
                <p className="axr-of-plan__precio">
                  <b>{P.fmt(PROMO_ANUAL_MES_CENTS)}</b>
                  <span>/mes</span>
                </p>
                <p className="axr-of-plan__nota">
                  Un pago de {P.fmt(PROMO_ANUAL_CENTS)} al año <s>{P.fmt(ANUAL_LISTA_CENTS)}</s>
                </p>
                {boton(urlAnual, "Quiero el anual", "anual", PROMO_ANUAL_CENTS, "go", "axr-of-btn--full")}
              </article>
            )}
            <article className={`axr-of-plan${activa ? "" : " axr-of-plan--top"}`}>
              {activa && <span className="axr-of-plan__badge axr-of-plan__badge--soft">-{PROMO_MES_PCT} % cada mes</span>}
              <h3>Pase mensual</h3>
              <p className="axr-of-plan__precio">
                <b>{P.fmt(activa ? PROMO_MES_CENTS : PASS_PLUS_PRICE_CENTS)}</b>
                <span>/mes</span>
                {activa && <s>{P.fmt(PASS_PLUS_PRICE_CENTS)}</s>}
              </p>
              <p className="axr-of-plan__nota">{activa ? "Precio bloqueado mientras mantengas el pase" : "Sin permanencia"}</p>
              {boton(urlMes, "Quiero el mensual", "mensual", activa ? PROMO_MES_CENTS : PASS_PLUS_PRICE_CENTS, activa ? "line" : "go", "axr-of-btn--full")}
            </article>
            <ul className="axr-of-incluye">
              {incluye.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            {urlSingle && !tieneSingle && (
              <p className="axr-of-single">
                ¿Solo te interesa este?{" "}
                <Link href={urlSingle} prefetch data-cta="suelto" data-value={(CHALLENGE_PRICE_CENTS / 100).toFixed(2)}>
                  Cómpralo suelto por {P.fmt(CHALLENGE_PRICE_CENTS)}
                </Link>
                , pago único y tuyo para siempre.
              </p>
            )}
            {P.convertido && <p className="axr-of-moneda">Precios orientativos en tu moneda. Se cobra en euros; tu banco aplica el cambio del día.</p>}
          </div>
        )}
      </section>

      <section className="axr-of-sec">
        <h2>Cómo funciona</h2>
        <ol className="axr-of-pasos">
          <li>
            <b>Eliges tu plan</b>
            <p>Pagas en una página segura. Sin formularios largos.</p>
          </li>
          <li>
            <b>Entras al campus</b>
            <p>Te llega el acceso al email y empiezas en el momento.</p>
          </li>
          <li>
            <b>Construyes en 45 minutos</b>
            <p>El vídeo se para en cada «Tu turno» y lo haces tú, con tu caso.</p>
          </li>
        </ol>
      </section>

      <section className="axr-of-sec axr-of-sec--tint">
        <h2>Preguntas frecuentes</h2>
        <div className="axr-of-faq">
          {c.faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="axr-of-cierre">
        <h2>{c.cierre.titulo}</h2>
        <p>{c.cierre.sub}</p>
        {tieneSingle
          ? null
          : boton(principal, principalTxt, activa ? "anual" : "mensual", activa ? PROMO_ANUAL_CENTS : PASS_PLUS_PRICE_CENTS, "go", "axr-of-btn--full")}
        <button type="button" className="axr-of-btn axr-of-btn--line axr-of-btn--full" data-agente>
          Que me llame un agente
        </button>
      </section>

      <footer className="axr-of-pie">
        <span>© {new Date().getFullYear()} ActiveXRemote · The Remote Business School</span>
        <nav>
          <a href="/legal/aviso-legal">Aviso legal</a>
          <a href="/legal/privacidad">Privacidad</a>
          <a href="/legal/terminos">Términos</a>
          <a href="mailto:admin@activexremote.com">Contacto</a>
        </nav>
      </footer>

      {!tienePase && <BarraFija precio={precioBarra} nota={notaBarra} />}
      <AgenteSheet interes={c.interes} />
    </main>
  );
}
