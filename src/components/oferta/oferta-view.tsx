import Link from "next/link";
import { cookies } from "next/headers";
import { preconnect } from "react-dom";

import { BrandMark } from "@/components/brand-mark";
import { ArtGovernor } from "@/components/challenges/art-governor";
import { ChIcon } from "@/components/challenges/icons";
import { ChallengeArt } from "@/components/challenges/illustrations";
import { ChallengePlayer } from "@/components/challenges/player/challenge-player";
import { AgenteSheet, BarraFija, CuentaAtras, OfertaTrack } from "@/components/oferta/cliente";
import { CATEGORIA_CHALLENGES, type ItemEcommerce } from "@/lib/analytics/ecommerce";
import { textoClaro } from "@/app/oferta/claros";
import {
  CATEGORIES,
  CHALLENGE_PRICE_CENTS,
  LEVELS,
  PASS_PLUS_PRICE_CENTS,
  PASS_PRICE_CENTS,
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
import { COOKIE_COMPRAS, leerCompras } from "@/lib/challenges/compras-cookie";
import { proFor, videoFor } from "@/lib/challenges/videos";
import { preciosVisita } from "@/lib/moneda/servidor";
import "@/components/challenges/player/player.scss";
import "./oferta.scss";

// ══════════════════════════════════════════════════════════
//  Landings de anuncios de Meta (/oferta/…)
//
//  Una plantilla para las tres: un challenge, un grupo temático (empleo,
//  chatbots) y la de la newsletter de Remote & Talent.
//
//  La regla: en la PRIMERA pantalla del móvil está todo lo que hace falta
//  para comprar —imagen animada, qué es, precio y los dos botones (suelto a
//  su precio y pase con la promo)—. Lo de abajo es para quien quiere más.
//
//  Los botones van a nuestra página de pago; la promo viaja en ?promo= y el
//  servidor la vuelve a validar.
// ══════════════════════════════════════════════════════════

export type OfertaConfig = {
  /** Para el CRM y el píxel: «challenge cv-ats», «empleo»… */
  interes: string;
  /** Si la landing es de un único challenge. */
  single?: Challenge;
  /** El challenge cuya vista previa se enseña. */
  preview: Challenge;
  /** Una línea encima del titular (la newsletter de Remote & Talent). */
  contexto?: { logo?: string; texto: string };
  kicker: string;
  titulo: string;
  /** Qué es, para quién y con qué terminas: dos frases como máximo. */
  sub: string;
  /** El nombre del challenge en el catálogo y en el pago, en pequeño bajo los botones. */
  nombreOficial?: string;
  /** Tres etiquetas cortas (chips) bajo el titular. */
  puntos: string[];
  /** Bloque de «por qué», debajo de la primera pantalla. */
  porque?: { titulo: string; items: { t: string; d: string }[] };
  /** Los challenges del grupo. */
  lista?: { titulo: string; sub: string; items: Challenge[] };
  faq: [string, string][];
  cierre: { titulo: string; sub: string };
};

const PAGAR = "/challenges/pagar";
const urlSuelto = (slug: string) => `${PAGAR}?oferta=${challengeOfferKey(slug)}`;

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
  // Sin sesión, lo comprado en este navegador (la cookie de la página de
  // gracias): no abre nada, sólo cambia «Comprar» por «Acceder», que lleva a
  // iniciar sesión y de ahí al challenge.
  const local = !mine.signedIn;
  const compradas = local ? leerCompras((await cookies()).get(COOKIE_COMPRAS)?.value) : new Set<string>();
  const paseAqui = compradas.has("pase");
  const tiene = (slug: string) => tienePase || Boolean(viaFor(mine, slug)) || paseAqui || compradas.has(slug);
  const conPase = tienePase || paseAqui;
  const entrar = (destino: string) => (local ? `/login?redirect=${encodeURIComponent(destino)}` : destino);
  // Quien ya compró y vuelve sin sesión (otro dispositivo, otro anuncio):
  // que encuentre la entrada antes que el botón de comprar otra vez.
  const destinoEntrar = c.single ? `/challenges/${c.single.slug}/ver` : "/mis-challenges";
  const urlEntrar = `/login?redirect=${encodeURIComponent(destinoEntrar)}`;

  const urlAnual = `${PAGAR}?oferta=${PROMO_OFFER}&promo=enero-anual`;
  const urlMes = activa ? `${PAGAR}?oferta=${PROMO_OFFER}&promo=enero-mes` : `${PAGAR}?oferta=${PROMO_OFFER}`;
  const urlPase = activa ? urlAnual : urlMes;
  const pasePrecio = activa ? PROMO_ANUAL_MES_CENTS : PASS_PLUS_PRICE_CENTS;
  const paseCobro = activa ? PROMO_ANUAL_CENTS : PASS_PLUS_PRICE_CENTS;
  const pasePlan = activa ? "anual" : "mensual";
  const suelto = P.fmt(CHALLENGE_PRICE_CENTS);

  const precioBarra = c.single ? suelto : `${P.fmt(pasePrecio)}/mes`;
  const notaBarra = c.single ? "Pago único · tuyo para siempre" : activa ? `Pase anual -${PROMO_ANUAL_PCT} % · hasta el 31 dic.` : `Los ${n} challenges`;
  const hrefBarra = c.single && !tiene(c.single.slug) ? urlSuelto(c.single.slug) : "#planes";
  // Quien ya lo tiene no ve «Comprar» en ningún sitio: ve «Acceder».
  const yaEsSuyo = conPase || Boolean(c.single && tiene(c.single.slug));
  const urlAcceder = entrar(c.single && !conPase ? `/challenges/${c.single.slug}/ver` : "/mis-challenges");
  const textoSuyo = local ? "Ya lo compraste" : "Ya es tuyo";

  const incluye = [
    `Los ${n} challenges de 45 minutos, y los que publiquemos mientras tengas el pase`,
    "En tu ordenador y en tu móvil",
    "Plantillas, archivos de trabajo y checklist en cada challenge",
    "Acceso inmediato en cuanto se confirma el pago",
  ];

  // Lo que se compra con cada botón, para el embudo de GA4 (data-item*).
  const itemPase = { id: PROMO_OFFER, name: "Pase 45 MIN CHALLENGES · PC + móvil" };
  const itemSuelto = c.single ? { id: challengeOfferKey(c.single.slug), name: c.single.title } : itemPase;
  const itemsTrack: ItemEcommerce[] = (c.single ? [c.single] : (c.lista?.items ?? [c.preview])).map((x) => ({
    item_id: challengeOfferKey(x.slug),
    item_name: x.title,
    item_category: CATEGORIA_CHALLENGES,
    price: CHALLENGE_PRICE_CENTS / 100,
  }));

  const cta = (href: string, txt: React.ReactNode, plan: string, cents: number, variante = "go", extra = "") => {
    const item = plan === "suelto" ? itemSuelto : itemPase;
    return (
      <Link
        href={href}
        prefetch
        className={`axr-of-btn axr-of-btn--${variante} ${extra}`}
        data-cta={plan}
        data-value={(cents / 100).toFixed(2)}
        data-item={item.id}
        data-item-name={item.name}
      >
        {txt}
      </Link>
    );
  };

  const botonPase = (variante: string) =>
    cta(
      urlPase,
      <span className="axr-of-btn__dos">
        <span>
          {c.single ? `Los ${n} challenges` : "Todos con el pase"}
          {activa && <em>-{PROMO_ANUAL_PCT} %</em>}
        </span>
        <small>
          {P.fmt(pasePrecio)}/mes{activa ? " · pase anual" : ""}
          {activa && <s>{P.fmt(PASS_PLUS_PRICE_CENTS)}</s>}
        </small>
      </span>,
      pasePlan,
      paseCobro,
      variante,
      "axr-of-btn--full",
    );

  // ── Los botones de la primera pantalla ──
  const botonesHero = conPase ? (
    <Link href={entrar("/mis-challenges")} className="axr-of-btn axr-of-btn--go axr-of-btn--full">
      {textoSuyo} · Acceder a mis challenges
    </Link>
  ) : c.single ? (
    tiene(c.single.slug) ? (
      <>
        <Link href={urlAcceder} className="axr-of-btn axr-of-btn--go axr-of-btn--full">
          {textoSuyo} · Acceder al challenge
        </Link>
        {local && (
          <p className="axr-of-hero__ya">
            <Link href={urlSuelto(c.single.slug)} prefetch={false}>
              ¿Es para otra cuenta? Comprar · {suelto}
            </Link>
          </p>
        )}
      </>
    ) : (
      <>
        {cta(
          urlSuelto(c.single.slug),
          <>
            Comprar este challenge · <b>{suelto}</b>
          </>,
          "suelto",
          CHALLENGE_PRICE_CENTS,
          "go",
          "axr-of-btn--full",
        )}
        {botonPase("line")}
      </>
    )
  ) : (
    <>
      {botonPase("go")}
      <a href="#lista" className="axr-of-btn axr-of-btn--line axr-of-btn--full">
        O elige uno suelto · <b>{suelto}</b>
      </a>
    </>
  );

  // ── La imagen de la primera pantalla ──
  const carrusel = (c.lista?.items ?? []).slice(0, 8);
  const visual = c.single ? (
    <a href={video ? "#vista-previa" : "#planes"} className="axr-of-visual" style={{ ["--c" as string]: CATEGORIES[c.single.category].color }}>
      <ChallengeArt slug={c.single.slug} color={CATEGORIES[c.single.category].color} className="axr-of-visual__art" />
      <span className="axr-of-visual__chips">
        <span>
          <ChIcon name="clock" size={12} /> 45 min
        </span>
        <span>{LEVELS[c.single.level].label}</span>
      </span>
      {video && (
        <span className="axr-of-visual__play">
          <i>
            <ChIcon name="play" size={12} />
          </i>
          Vista previa gratis
        </span>
      )}
    </a>
  ) : (
    <div className="axr-of-carrusel" aria-hidden>
      <div className="axr-of-carrusel__pista">
        {[...carrusel, ...carrusel].map((x, i) => (
          <span key={`${x.slug}-${i}`} className="axr-of-carrusel__item" style={{ ["--c" as string]: CATEGORIES[x.category].color }}>
            <ChallengeArt slug={x.slug} color={CATEGORIES[x.category].color} />
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <main className="axr-of">
      <OfertaTrack interes={c.interes} items={itemsTrack} unico={Boolean(c.single)} />
      <ArtGovernor />

      {activa && !conPase && (
        <a href="#planes" className="axr-of-promo">
          <span>
            <b>-{PROMO_ANUAL_PCT} %</b> anual · <b>-{PROMO_MES_PCT} %</b> mensual · acaba en
          </span>
          <CuentaAtras hasta={PROMO_HASTA} className="axr-of-promo__reloj" segundos={false} />
        </a>
      )}

      <header className="axr-of-top">
        <Link href="/challenges" className="axr-of-top__marca" aria-label="ActiveXRemote">
          <BrandMark size={18} />
          <span>ACTIVEXREMOTE</span>
        </Link>
        <div className="axr-of-top__der">
          {mine.signedIn ? (
            <Link href="/mis-challenges" prefetch={false} className="axr-of-top__entrar">
              Mis challenges
            </Link>
          ) : (
            <Link href={urlEntrar} prefetch={false} className="axr-of-top__entrar">
              Entrar
            </Link>
          )}
          <button type="button" className="axr-of-top__agente" data-agente>
            <ChIcon name="phone" size={13} /> Hablar con un agente
          </button>
        </div>
      </header>

      {/* ── Primera pantalla: todo lo necesario para comprar ── */}
      <section className="axr-of-hero" id="axr-of-hero">
        {visual}
        <div className="axr-of-hero__txt">
          {c.contexto && (
            <p className="axr-of-contexto">
              {c.contexto.logo && <img src={c.contexto.logo} alt="Remote & Talent" width={26} height={26} />}
              <span>{c.contexto.texto}</span>
            </p>
          )}
          <span className="axr-of-kicker">{c.kicker}</span>
          <h1 className={c.titulo.length > 60 ? "is-largo" : undefined}>{c.titulo}</h1>
          <p className="axr-of-hero__sub">{c.sub}</p>
          <ul className="axr-of-chips">
            {c.puntos.map((p) => (
              <li key={p}>
                <ChIcon name="check" size={12} /> {p}
              </li>
            ))}
          </ul>
          <div className="axr-of-hero__ctas">{botonesHero}</div>
          {local && !yaEsSuyo && (
            <p className="axr-of-hero__ya">
              <Link href={urlEntrar} prefetch={false}>
                ¿Ya lo compraste? Entra con tu email →
              </Link>
            </p>
          )}
          {c.nombreOficial && <p className="axr-of-hero__oficial">{c.nombreOficial}</p>}
          <p className="axr-of-hero__pie">
            <span>
              <ChIcon name="lock" size={12} /> Pago seguro
            </span>
            <span>
              <ChIcon name="spark" size={12} /> Acceso inmediato
            </span>
            <button type="button" className="axr-of-link" data-agente>
              ¿Dudas? Te llamamos
            </button>
          </p>
        </div>
      </section>

      {/* ── Lo de abajo ── */}

      {c.lista && (
        <section className="axr-of-sec" id="lista">
          <span className="axr-of-kicker">{c.lista.items.length} cursos en vídeo · 45 min cada uno</span>
          <h2>{c.lista.titulo}</h2>
          <p className="axr-of-sec__sub">{c.lista.sub}</p>
          <ul className="axr-of-lista">
            {c.lista.items.map((x) => {
              const color = CATEGORIES[x.category].color;
              return (
                <li key={x.slug}>
                  <Link href={`/oferta/${x.slug}`} prefetch={false} className="axr-of-lista__art" style={{ ["--c" as string]: color }} aria-label={x.title}>
                    <ChallengeArt slug={x.slug} color={color} />
                  </Link>
                  <div className="axr-of-lista__txt">
                    <Link href={`/oferta/${x.slug}`} prefetch={false} className="axr-of-lista__t">
                      {textoClaro(x).titulo}
                    </Link>
                    <small>
                      <i style={{ background: color }} /> {LEVELS[x.level].label} · 45 min
                    </small>
                    {tiene(x.slug) ? (
                      <Link href={entrar(`/challenges/${x.slug}/ver`)} prefetch={false} className="axr-of-lista__tuyo">
                        ✓ {textoSuyo} · Acceder
                      </Link>
                    ) : (
                      <Link
                        href={urlSuelto(x.slug)}
                        prefetch={false}
                        className="axr-of-lista__comprar"
                        data-cta="suelto"
                        data-value={(CHALLENGE_PRICE_CENTS / 100).toFixed(2)}
                        data-item={challengeOfferKey(x.slug)}
                        data-item-name={x.title}
                      >
                        Comprar · {suelto}
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
          {!conPase && <div className="axr-of-sec__cta">{botonPase("go")}</div>}
        </section>
      )}

      {video && (
        <section className="axr-of-sec axr-of-sec--tint" id="vista-previa">
          <span className="axr-of-kicker">Vista previa gratuita</span>
          <h2>Así es por dentro</h2>
          <p className="axr-of-sec__sub">{c.single ? "Dale al play: el primer capítulo es abierto." : `Un capítulo de «${c.preview.title}», abierto.`}</p>
          <div className="axr-of-video">
            <ChallengePlayer
              slug={c.preview.slug}
              mode="preview"
              locked={
                yaEsSuyo ? (
                  <div className="axr-of-lock">
                    <b>{textoSuyo}</b>
                    <p>Sigue dentro, con el vídeo entero y sus archivos.</p>
                    <Link href={urlAcceder} className="axr-of-btn axr-of-btn--go">
                      Acceder
                    </Link>
                  </div>
                ) : (
                  <div className="axr-of-lock">
                    <b>¿Seguimos?</b>
                    <p>El resto, comprándolo suelto o con el pase.</p>
                    <a href="#planes" className="axr-of-btn axr-of-btn--go">
                      Ver precios
                    </a>
                  </div>
                )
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
                ["result", "Resultado", c.single.delivers.result],
                ["template", "Plantilla", c.single.delivers.template],
                ["checklist", "Checklist", c.single.delivers.checklist],
              ] as const
            ).map(([icon, t, d]) => (
              <li key={t}>
                <span className="axr-of-cards__ico">
                  <ChIcon name={icon} size={22} />
                </span>
                <div>
                  <b>{t}</b>
                  <p>{d}</p>
                </div>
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

      <section className="axr-of-sec axr-of-sec--tint" id="planes">
        <span className="axr-of-kicker">{activa ? "Solo hasta el 31 de diciembre" : "Precios"}</span>
        <h2>{conPase ? "Ya tienes el pase" : "Elige cómo empezar"}</h2>
        {activa && !conPase && (
          <p className="axr-of-planes__reloj">
            La oferta termina en <CuentaAtras hasta={PROMO_HASTA} />
          </p>
        )}

        {conPase ? (
          <div className="axr-of-sec__cta">
            <Link href={entrar("/mis-challenges")} className="axr-of-btn axr-of-btn--go axr-of-btn--full">
              Acceder a mis challenges
            </Link>
          </div>
        ) : (
          <div className="axr-of-planes">
            {c.single && tiene(c.single.slug) && (
              <article className="axr-of-plan axr-of-plan--top">
                <span className="axr-of-plan__badge">{textoSuyo}</span>
                <h3>{c.single.title}</h3>
                <p className="axr-of-plan__nota">Lo tienes para siempre, con todos sus archivos.</p>
                <Link href={urlAcceder} className="axr-of-btn axr-of-btn--go axr-of-btn--full">
                  Acceder al challenge
                </Link>
              </article>
            )}
            {c.single && !tiene(c.single.slug) && (
              <article className="axr-of-plan axr-of-plan--top">
                <span className="axr-of-plan__badge">Solo este challenge</span>
                <h3>{c.single.title}</h3>
                <p className="axr-of-plan__precio">
                  <b>{suelto}</b>
                  <span>pago único</span>
                </p>
                <p className="axr-of-plan__nota">Tuyo para siempre, con todos sus archivos.</p>
                {cta(urlSuelto(c.single.slug), `Comprar por ${suelto}`, "suelto", CHALLENGE_PRICE_CENTS, "go", "axr-of-btn--full")}
              </article>
            )}
            {activa && (
              <article className={`axr-of-plan${c.single ? "" : " axr-of-plan--top"}`}>
                <span className="axr-of-plan__badge">{c.single ? `Los ${n} · ` : "Recomendado · "}-{PROMO_ANUAL_PCT} %</span>
                <h3>Pase anual · todos, en ordenador y móvil</h3>
                <p className="axr-of-plan__precio">
                  <b>{P.fmt(PROMO_ANUAL_MES_CENTS)}</b>
                  <span>/mes</span>
                </p>
                <p className="axr-of-plan__nota">
                  Un pago de {P.fmt(PROMO_ANUAL_CENTS)} al año <s>{P.fmt(ANUAL_LISTA_CENTS)}</s>
                </p>
                {cta(urlAnual, "Quiero el anual", "anual", PROMO_ANUAL_CENTS, c.single ? "line" : "go", "axr-of-btn--full")}
              </article>
            )}
            <article className={`axr-of-plan${activa || c.single ? "" : " axr-of-plan--top"}`}>
              {activa && <span className="axr-of-plan__badge axr-of-plan__badge--soft">-{PROMO_MES_PCT} % cada mes</span>}
              <h3>Pase mensual · todos, en ordenador y móvil</h3>
              <p className="axr-of-plan__precio">
                <b>{P.fmt(activa ? PROMO_MES_CENTS : PASS_PLUS_PRICE_CENTS)}</b>
                <span>/mes</span>
                {activa && <s>{P.fmt(PASS_PLUS_PRICE_CENTS)}</s>}
              </p>
              <p className="axr-of-plan__nota">{activa ? "Precio bloqueado mientras mantengas el pase" : "Sin permanencia"}</p>
              {cta(urlMes, "Quiero el mensual", "mensual", activa ? PROMO_MES_CENTS : PASS_PLUS_PRICE_CENTS, "line", "axr-of-btn--full")}
            </article>
            <ul className="axr-of-incluye">
              {incluye.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="axr-of-single">
              Los precios del pase son los del pase de ordenador y móvil, que normalmente cuesta {P.fmt(PASS_PLUS_PRICE_CENTS)}/mes. El pase solo para ordenador cuesta {P.fmt(PASS_PRICE_CENTS)}/mes y no entra en la oferta.
            </p>
            {!c.single && (
              <p className="axr-of-single">
                ¿Prefieres ir uno a uno? <a href="#lista">Cada challenge suelto cuesta {suelto}</a>, pago único y tuyo para siempre.
              </p>
            )}
            {P.convertido && <p className="axr-of-moneda">Precios orientativos en tu moneda. Se cobra en euros; tu banco aplica el cambio del día.</p>}
          </div>
        )}
      </section>

      <section className="axr-of-sec">
        <h2>Cómo funciona</h2>
        <ol className="axr-of-pasos">
          {(
            [
              ["shield", "Eliges y pagas", "En una página segura, sin formularios largos."],
              ["laptop", "Entras al campus", "Te llega el acceso al email y empiezas en el momento."],
              ["result", "Lo construyes en 45 minutos", "El vídeo se para en cada «Tu turno» y lo haces tú, con tu caso."],
            ] as const
          ).map(([icon, t, d]) => (
            <li key={t}>
              <span className="axr-of-pasos__ico">
                <ChIcon name={icon} size={20} />
              </span>
              <div>
                <b>{t}</b>
                <p>{d}</p>
              </div>
            </li>
          ))}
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
        <div className="axr-of-hero__ctas">{botonesHero}</div>
        <button type="button" className="axr-of-link" data-agente>
          Prefiero que me llame un agente →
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

      {yaEsSuyo ? (
        <BarraFija precio={textoSuyo} nota={conPase ? "Todos los challenges, cuando quieras" : "Entra cuando quieras"} href={urlAcceder} cta="Acceder" medir={false} />
      ) : (
        <BarraFija precio={precioBarra} nota={notaBarra} href={hrefBarra} cta={c.single ? "Comprar" : "Ver oferta"} />
      )}
      <AgenteSheet interes={c.interes} />
    </main>
  );
}
