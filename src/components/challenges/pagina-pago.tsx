"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { loadStripe } from "@stripe/stripe-js/pure";
import type { Appearance, Stripe } from "@stripe/stripe-js";
import { CheckoutElementsProvider, CurrencySelectorElement, PaymentElement, useCheckoutElements } from "@stripe/react-stripe-js/checkout";

import { correoYaLoTiene, enviarEnlaceYaLoTiene, guardarContactoPago, startChallengeCheckout, type MejoraPago, type YaLoTiene } from "@/app/challenges/actions";
import type { PayLabels } from "@/components/challenges/buy-button";
import { BrandMark } from "@/components/brand-mark";
import { getAttribution } from "@/lib/analytics/atribucion";
import { CATEGORIA_CHALLENGES, pushEcommerce, type ItemEcommerce } from "@/lib/analytics/ecommerce";
import type { challengesCopy } from "@/app/challenges/copy";

// ══════════════════════════════════════════════════════════
//  Página de pago (cliente)
//
//  Abre la sesión de Stripe al entrar y la vuelve a abrir si se acepta o se
//  quita la sugerencia (otro challenge o el pase, -10 %). El pedido es el
//  mismo: el servidor lo actualiza y cierra la sesión anterior.
// ══════════════════════════════════════════════════════════

const PK = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
let stripePromise: Promise<Stripe | null> | null = null;
function getStripe() {
  if (!PK) return null;
  stripePromise ??= loadStripe(PK);
  return stripePromise;
}

const APPEARANCE: Appearance = {
  theme: "stripe",
  variables: {
    colorPrimary: "#0c8a4d",
    colorBackground: "#ffffff",
    colorText: "#161326",
    colorTextSecondary: "#514d69",
    colorDanger: "#c0362c",
    fontFamily: "Inter, system-ui, sans-serif",
    borderRadius: "10px",
    spacingUnit: "4px",
  },
  rules: {
    ".Input": { border: "1px solid #d9d6e8", boxShadow: "none" },
    ".Input:focus": { borderColor: "#0c8a4d", boxShadow: "0 0 0 3px rgba(12, 138, 77, 0.15)" },
    ".Tab": { border: "1px solid #d9d6e8" },
    ".Label": { fontWeight: "600" },
  },
};

type Copy = (typeof challengesCopy)["es"]["checkout"];

export type DatosPago = {
  offerKey: string;
  /** Promo de las landings de anuncios (lib/challenges/promo.ts). */
  promo?: MejoraPago["promo"];
  kind: "single" | "pass" | "plus";
  /** El pase se paga al año. */
  anual?: boolean;
  producto: { name: string; label: string; cadence: string; price: string; points: string[] };
  /** Lo que se cobra, en euros, y la oferta: para el embudo de GA4. */
  analitica: { value: number; itemId: string; itemName: string };
  back: string;
  otros: { slug: string; title: string }[];
  extra: { title: string; body: string } | null;
  mejoraPase: { key: string; name: string; title: string; body: string; then: string; points: string[] } | null;
  passThen: string | null;
  k: Copy;
  pay: PayLabels;
  errors: Record<string, string>;
  locale: string;
};

export function PaginaPago({ datos }: { datos: DatosPago }) {
  const { k } = datos;
  const href = (p: string) => (datos.locale === "en" ? `/en${p}` : p);
  const [sesion, setSesion] = useState<{ clientSecret: string; needsEmail: boolean } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [mejora, setMejora] = useState<MejoraPago>(datos.promo ? { promo: datos.promo } : {});
  const [cambiando, setCambiando] = useState(false);
  const [elegido, setElegido] = useState(datos.otros[0]?.slug ?? "");
  const abierta = useRef(false);

  // Aviso al salir sin pagar (sólo sin sesión: con sesión ya tenemos el email).
  const [salida, setSalida] = useState<Salida | null>(null);
  const avisado = useRef(false);
  const pagando = useRef(false);
  const infoPago = useRef(false);
  const emailEscrito = useRef("");
  const avisos = useRef<Avisos>({
    onEmail: (v) => (emailEscrito.current = v),
    onPaying: (v) => {
      // Primer «Pagar» pulsado: add_payment_info, una sola vez por visita.
      if (v && !pagando.current && !infoPago.current) {
        infoPago.current = true;
        pushEcommerce("add_payment_info", { value: datos.analitica.value, items: [itemAnalitica(datos)] }, { axr_plan: datos.kind });
      }
      pagando.current = v;
    },
  }).current;
  const puedeAvisar = Boolean(sesion?.needsEmail);
  const avisar = (destino: Salida["destino"]) => {
    if (!puedeAvisar || avisado.current || pagando.current) return false;
    avisado.current = true;
    setSalida({ destino });
    return true;
  };
  const cerrarAviso = useCallback(() => setSalida(null), []);
  useEffect(() => {
    if (!puedeAvisar) return;
    // Atrás en el móvil: una entrada más en el historial para poder avisar antes de irse.
    window.history.pushState({ axrPago: 1 }, "");
    const atras = () => {
      if (avisar("atras")) window.history.pushState({ axrPago: 1 }, "");
      else if (!pagando.current) window.history.back();
    };
    // Ordenador: el ratón sale por arriba (hacia las pestañas o la barra).
    const raton = (e: MouseEvent) => {
      if (!e.relatedTarget && e.clientY <= 0) avisar(null);
    };
    window.addEventListener("popstate", atras);
    document.addEventListener("mouseout", raton);
    return () => {
      window.removeEventListener("popstate", atras);
      document.removeEventListener("mouseout", raton);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [puedeAvisar]);
  const alSalir = (destino: string) => (e: React.MouseEvent) => {
    if (avisar(destino)) e.preventDefault();
  };

  // Una sola sesión al entrar (en desarrollo React monta dos veces).
  useEffect(() => {
    if (abierta.current) return;
    abierta.current = true;
    // Si la red falla, se enseña el error con «Volver a intentarlo» en vez
    // de dejar «Cargando» para siempre.
    startChallengeCheckout(datos.offerKey, true, datos.promo ? { promo: datos.promo } : {}, undefined, getAttribution())
      .then((r) => {
        if ("error" in r) setError(r.error);
        else if ("clientSecret" in r) {
          setSesion(r);
          // El embudo de GA4 empieza aquí: el pago ya está abierto.
          pushEcommerce("begin_checkout", { value: datos.analitica.value, items: [itemAnalitica(datos)] }, { axr_plan: datos.kind });
        }
      })
      .catch(() => setError("stripe"));
  }, [datos.offerKey, datos.promo]);

  async function cambiar(m: MejoraPago) {
    if (!sesion || cambiando) return;
    setCambiando(true);
    const r = await startChallengeCheckout(datos.offerKey, true, m, sesion.clientSecret, getAttribution()).catch(() => ({ error: "stripe" }) as const);
    setCambiando(false);
    if ("error" in r) {
      setError(r.error);
      return;
    }
    if ("clientSecret" in r) {
      setMejora(m);
      setSesion(r);
    }
  }

  const conPase = Boolean(mejora.pase && datos.mejoraPase);
  const producto = conPase ? { ...datos.producto, name: datos.mejoraPase!.name, label: datos.mejoraPase!.name, cadence: k.monthly, points: datos.mejoraPase!.points } : datos.producto;
  const esPase = conPase || datos.kind !== "single";

  const top = (
    <header className="axr-pago__top">
      <a href={href("/challenges")} onClick={alSalir(href("/challenges"))} className="axr-pago__brand" aria-label="ActiveXRemote">
        <BrandMark size={20} />
        <span>ACTIVEXREMOTE</span>
      </a>
      <span className="axr-pago__lock">
        <Candado /> {k.secure}
      </span>
      <a href={href(datos.back)} onClick={alSalir(href(datos.back))} className="axr-pago__back">
        ← {k.back}
      </a>
    </header>
  );

  // Tres bloques en la rejilla: el pedido (con el total), el formulario y lo
  // demás (sugerencias, qué incluye, garantías). En escritorio el formulario
  // va a la derecha, fijo; en el móvil va justo después del total, para que
  // el resumen no lo empuje fuera de la primera pantalla.
  const layout = (totales: React.ReactNode, form: React.ReactNode) => (
    <div className="axr-pago__grid">
      <section className="axr-pago__resumen" aria-label={k.summary}>
        <h1>{k.summary}</h1>
        <div className="axr-pago__item">
          <div>
            <small>{producto.label}</small>
            <b>{producto.name}</b>
            <span>{producto.cadence}</span>
          </div>
        </div>
        {totales}
      </section>

      <section className="axr-pago__form">{form}</section>

      <div className="axr-pago__extra">
        {(datos.extra || datos.mejoraPase) && (
          <div className={`axr-pago__ofertas${cambiando ? " is-busy" : ""}`} aria-busy={cambiando}>
            <span className="axr-pago__kicker">{k.offerKicker}</span>
            {datos.extra && !conPase && (
              <div className={`axr-pago__oferta${mejora.extra ? " is-on" : ""}`}>
                <b>{datos.extra.title}</b>
                <p>{datos.extra.body}</p>
                <div className="axr-pago__oferta-row">
                  <select
                    aria-label={k.addPick}
                    value={mejora.extra ?? elegido}
                    disabled={cambiando || !sesion}
                    onChange={(e) => {
                      setElegido(e.target.value);
                      if (mejora.extra) cambiar({ extra: e.target.value });
                    }}
                  >
                    {datos.otros.map((o) => (
                      <option key={o.slug} value={o.slug}>
                        {o.title}
                      </option>
                    ))}
                  </select>
                  <button type="button" disabled={cambiando || !sesion} onClick={() => cambiar(mejora.extra ? {} : { extra: elegido })}>
                    {mejora.extra ? k.remove : k.add}
                  </button>
                </div>
              </div>
            )}
            {datos.mejoraPase && (
              <div className={`axr-pago__oferta${conPase ? " is-on" : ""}`}>
                <b>{datos.mejoraPase.title}</b>
                <p>{datos.mejoraPase.body}</p>
                <div className="axr-pago__oferta-row">
                  <button type="button" disabled={cambiando || !sesion} onClick={() => cambiar(conPase ? {} : { pase: true })}>
                    {conPase ? k.remove : k.add}
                  </button>
                </div>
              </div>
            )}
            {cambiando && (
              <small className="axr-pago__updating" role="status">
                {k.updating}
              </small>
            )}
          </div>
        )}

        <h2>{k.included}</h2>
        <ul className="axr-pago__points">
          {producto.points.map((p) => (
            <li key={p}>
              <Check /> {p}
            </li>
          ))}
        </ul>

        <ul className="axr-pago__trust">
          {k.trust.map((t) => (
            <li key={t}>
              <Candado /> {t}
            </li>
          ))}
          {esPase && (
            <li>
              <Check /> {datos.anual ? k.yearTrust : k.passTrust}
            </li>
          )}
        </ul>
        <p className="axr-pago__help">{k.help}</p>
      </div>
    </div>
  );

  if (error) {
    return (
      <main className="axr-pago">
        {top}
        <div className="axr-pago__error">
          <p role="alert">{datos.errors[error] ?? datos.errors.stripe}</p>
          {error === "already_owned" || error === "pass_active" ? (
            <a className="axr-pago__btn" href="/mis-challenges">
              {k.mine}
            </a>
          ) : (
            <button type="button" className="axr-pago__btn" onClick={() => window.location.reload()}>
              {k.retry}
            </button>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="axr-pago">
      {top}
      {sesion ? (
        <CheckoutElementsProvider
          key={sesion.clientSecret}
          stripe={getStripe()}
          options={{
            clientSecret: sesion.clientSecret,
            elementsOptions: { appearance: APPEARANCE, loader: "auto" },
            adaptivePricing: { allowed: true },
          }}
        >
          <Contenido layout={layout} labels={datos.pay} k={k} secret={sesion.clientSecret} needsEmail={sesion.needsEmail} avisos={avisos} then={conPase ? datos.mejoraPase!.then : datos.passThen} />
        </CheckoutElementsProvider>
      ) : (
        layout(null, <p className="axr-pago__loading">{datos.pay.loading}</p>)
      )}
      {salida && sesion && <AvisoSalida k={k} secret={sesion.clientSecret} email={emailEscrito.current} salida={salida} cerrar={cerrarAviso} />}
    </main>
  );
}

function Contenido({
  layout,
  labels,
  k,
  secret,
  needsEmail,
  avisos,
  then,
}: {
  layout: (totales: React.ReactNode, form: React.ReactNode) => React.ReactNode;
  labels: PayLabels;
  k: Copy;
  secret: string;
  needsEmail: boolean;
  avisos: Avisos;
  then: string | null;
}) {
  const state = useCheckoutElements();
  if (state.type !== "success") {
    return layout(null, state.type === "error" ? <p className="axr-pago__err">{state.error.message}</p> : <p className="axr-pago__loading">{labels.loading}</p>);
  }
  const { checkout } = state;
  const descuento = checkout.total.discount.minorUnitsAmount > 0;
  // Con una sola línea y sin descuento, el desglose repetiría el nombre que
  // ya está en la tarjeta del pedido: basta con el total.
  const desglose = checkout.lineItems.length > 1 || descuento;

  const totales = (
    <div className="axr-pago__totales" aria-label={k.lines}>
      {desglose && checkout.lineItems.map((li) => (
        <div key={li.id} className="axr-pago__linea">
          <span>{li.name}</span>
          <span>{li.subtotal.amount}</span>
        </div>
      ))}
      {descuento && (
        <div className="axr-pago__linea is-desc">
          <span>{checkout.discountAmounts?.[0]?.displayName ?? k.discount}</span>
          <span>−{checkout.total.discount.amount}</span>
        </div>
      )}
      <div className={`axr-pago__linea is-total${desglose ? "" : " is-solo"}`}>
        <span>
          {k.total}
          <small>{k.vat}</small>
        </span>
        <span>{checkout.total.total.amount}</span>
      </div>
      {then && <p className="axr-pago__then">{then}</p>}
    </div>
  );

  return layout(totales, <PayForm labels={labels} k={k} secret={secret} needsEmail={needsEmail} avisos={avisos} />);
}

const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** El artículo del pedido tal como llega a GA4. */
function itemAnalitica(datos: DatosPago): ItemEcommerce {
  return {
    item_id: datos.analitica.itemId,
    item_name: datos.analitica.itemName,
    item_category: CATEGORIA_CHALLENGES,
    item_variant: datos.kind,
    price: datos.analitica.value,
    quantity: 1,
  };
}

type Avisos = { onEmail: (email: string) => void; onPaying: (paying: boolean) => void };

function PayForm({ labels, k, secret, needsEmail, avisos }: { labels: PayLabels; k: Copy; secret: string; needsEmail: boolean; avisos: Avisos }) {
  const state = useCheckoutElements();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const checkout = state.type === "success" ? state.checkout : null;

  // Sin sesión: si la cuenta de ese email ya tiene lo que va a pagar, no se
  // le deja pagar otra vez y se le ofrece el enlace que entra directo.
  const [tiene, setTiene] = useState<{ email: string; r: YaLoTiene } | null>(null);
  const [enlace, setEnlace] = useState<"no" | "enviando" | "enviado" | "error">("no");
  const comprobar = useCallback(
    async (valor: string): Promise<YaLoTiene> => {
      const limpio = valor.trim().toLowerCase();
      if (!needsEmail || !EMAIL_OK.test(limpio)) return { tiene: null };
      const r = await correoYaLoTiene(secret, limpio).catch(() => ({ tiene: null }) as YaLoTiene);
      setTiene({ email: limpio, r });
      setEnlace("no");
      return r;
    },
    [needsEmail, secret],
  );
  const bloqueo = tiene && tiene.email === email.trim().toLowerCase() && tiene.r.tiene ? tiene.r : null;
  async function mandarEnlace() {
    setEnlace("enviando");
    const r = await enviarEnlaceYaLoTiene(secret, email.trim().toLowerCase()).catch(() => ({ ok: false }));
    setEnlace(r.ok ? "enviado" : "error");
  }

  // Sin sesión iniciada, la sesión de Stripe no trae email y `canConfirm` se
  // queda en false hasta que se le da uno: pasarlo sólo al confirmar dejaba
  // el botón de pagar apagado para siempre. Se guarda en Stripe al salir del
  // campo y, mientras se escribe, en cuanto lleva un rato con forma de email
  // (Stripe pide no llamarlo en cada tecla).
  const guardarEmail = useCallback(
    async (valor: string) => {
      const limpio = valor.trim();
      if (!checkout || !EMAIL_OK.test(limpio)) return true;
      if ((checkout.email ?? "").toLowerCase() === limpio.toLowerCase()) return true;
      const r = await checkout.updateEmail(limpio);
      if (r.type === "error") {
        setError(r.error.message);
        return false;
      }
      setError(null);
      return true;
    },
    [checkout],
  );
  useEffect(() => {
    if (!needsEmail || !EMAIL_OK.test(email.trim())) return;
    const t = window.setTimeout(() => {
      void guardarEmail(email);
      void comprobar(email);
    }, 700);
    return () => window.clearTimeout(t);
  }, [email, needsEmail, guardarEmail, comprobar]);

  if (!checkout) return null;
  const total = checkout.total.total.amount;

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!checkout) return;
    setBusy(true);
    setError(null);
    avisos.onPaying(true);
    if (needsEmail && !(await guardarEmail(email))) {
      setBusy(false);
      avisos.onPaying(false);
      return;
    }
    // Última comprobación antes de cobrar: por si pulsa antes de que llegue la otra.
    if (needsEmail && (await comprobar(email)).tiene) {
      setBusy(false);
      avisos.onPaying(false);
      return;
    }
    // Stripe cobra y vuelve a la página de gracias (return_url); si el banco
    // pide 3DS, lo enseña antes.
    const r = await checkout.confirm(needsEmail ? { email: email.trim() } : undefined);
    if (r.type === "error") {
      setError(r.error.message);
      setBusy(false);
      avisos.onPaying(false);
    }
  }

  return (
    <form className="axr-pago__pay" onSubmit={submit}>
      <div className="axr-pago__pay-head">
        <b>
          <Candado /> {labels.title}
        </b>
        <span>{total}</span>
      </div>
      {needsEmail && (
        <label className="axr-pago__email">
          <span>{labels.email}</span>
          <input
            type="email"
            required
            inputMode="email"
            autoComplete="email"
            autoCapitalize="off"
            spellCheck={false}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              avisos.onEmail(e.target.value);
            }}
            onBlur={() => {
              void guardarEmail(email);
              void comprobar(email);
            }}
            placeholder={labels.emailPlaceholder ?? "tu@email.com"}
          />
          <small>{labels.emailHint}</small>
        </label>
      )}
      {bloqueo && (
        <div className="axr-pago__ya" role="status">
          <b>{bloqueo.tiene === "extra" ? k.yaLoTiene.extra.replace("{t}", bloqueo.titulo) : k.yaLoTiene[bloqueo.tiene]}</b>
          {bloqueo.tiene === "extra" ? (
            <p>{k.yaLoTiene.bodyExtra}</p>
          ) : (
            <>
              <p>{k.yaLoTiene.body}</p>
              {enlace === "enviado" ? (
                <p className="is-ok">{k.yaLoTiene.enviado}</p>
              ) : (
                <button type="button" onClick={() => void mandarEnlace()} disabled={enlace === "enviando"}>
                  {enlace === "enviando" ? k.yaLoTiene.enviando : k.yaLoTiene.boton}
                </button>
              )}
              {enlace === "error" && <p className="axr-pago__err">{k.yaLoTiene.error}</p>}
            </>
          )}
          <small>{k.yaLoTiene.otro}</small>
        </div>
      )}
      {checkout.currencyOptions?.length ? <CurrencySelectorElement /> : null}
      {/* Sin el alta de Link: pediría otra vez email, móvil y nombre, y
          alarga mucho el formulario en el móvil. */}
      <PaymentElement options={{ layout: { type: "tabs" }, wallets: { link: "never" } }} />
      {error && (
        <p className="axr-pago__err" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="axr-pago__cta" disabled={busy || !checkout.canConfirm || Boolean(bloqueo)}>
        {!busy && <Candado />}
        {busy ? labels.processing : labels.cta.replace("{total}", total)}
      </button>
      <p className="axr-pago__secure">{labels.secure}</p>
      <p className="axr-pago__secure">
        {k.terms}{" "}
        <a href={typeof window !== "undefined" && window.location.pathname.startsWith("/en/") ? "/en/legal/terms" : "/legal/terminos"} target="_blank" rel="noopener">
          {k.termsLink}
        </a>
        .
      </p>
    </form>
  );
}

// ── Aviso al salir sin pagar ─────────────────────────────
//  Sólo para quien no ha iniciado sesión (de quien la tiene ya sabemos el
//  email). Sale una vez: al pulsar «Volver» o la marca, al ir atrás en el
//  móvil o al llevar el ratón fuera de la ventana en el ordenador.

type Salida = { destino: string | "atras" | null };

function AvisoSalida({
  k,
  secret,
  email: emailInicial,
  salida,
  cerrar,
}: {
  k: Copy;
  secret: string;
  email: string;
  salida: Salida;
  cerrar: () => void;
}) {
  const t = k.exit;
  const [email, setEmail] = useState(EMAIL_OK.test(emailInicial.trim()) ? emailInicial.trim() : "");
  const [phone, setPhone] = useState("");
  const [estado, setEstado] = useState<"form" | "guardando" | "hecho" | "error">("form");
  const caja = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && cerrar();
    window.addEventListener("keydown", esc);
    caja.current?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", esc);
    };
  }, [cerrar]);

  function salir() {
    if (salida.destino === "atras") window.history.go(-2);
    else if (salida.destino) window.location.href = salida.destino;
    else cerrar();
  }

  async function guardar(e: FormEvent) {
    e.preventDefault();
    if (!EMAIL_OK.test(email.trim())) return setEstado("error");
    setEstado("guardando");
    const r = await guardarContactoPago(secret, email.trim(), phone.trim()).catch(() => ({ ok: false }));
    setEstado(r.ok ? "hecho" : "error");
  }

  return (
    <div className="axr-pago__aviso" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && cerrar()}>
      <div className="axr-pago__aviso-caja" role="dialog" aria-modal="true" aria-labelledby="axr-aviso-t" ref={caja}>
        <button type="button" className="axr-pago__aviso-x" aria-label={t.stay} onClick={cerrar}>
          ×
        </button>
        {estado === "hecho" ? (
          <>
            <h2 id="axr-aviso-t">{t.doneTitle}</h2>
            <p>{t.doneBody.replace("{email}", email.trim())}</p>
            <button type="button" className="axr-pago__cta" onClick={cerrar}>
              {t.finish}
            </button>
            <button type="button" className="axr-pago__aviso-sec" onClick={salir}>
              {t.exit}
            </button>
          </>
        ) : (
          <form onSubmit={guardar}>
            <h2 id="axr-aviso-t">{t.title}</h2>
            <p>{t.body}</p>
            <label className="axr-pago__email">
              <span>{t.email}</span>
              <input
                type="email"
                required
                inputMode="email"
                autoComplete="email"
                autoCapitalize="off"
                spellCheck={false}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
              />
            </label>
            <label className="axr-pago__email">
              <span>
                {t.phone} <em>({t.optional})</em>
              </span>
              <input type="tel" inputMode="tel" autoComplete="tel" maxLength={32} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+34 600 000 000" />
            </label>
            {estado === "error" && (
              <p className="axr-pago__err" role="alert">
                {t.error}
              </p>
            )}
            <small className="axr-pago__aviso-legal">{t.privacy}</small>
            <button type="submit" className="axr-pago__cta" disabled={estado === "guardando"}>
              {estado === "guardando" ? t.saving : t.save}
            </button>
            <div className="axr-pago__aviso-acc">
              <button type="button" className="axr-pago__aviso-sec" onClick={cerrar}>
                {t.stay}
              </button>
              <button type="button" className="axr-pago__aviso-sec is-muted" onClick={salir}>
                {t.leave}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function Candado() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="axr-pago__ico">
      <path fill="currentColor" d="M8 1a3.5 3.5 0 0 0-3.5 3.5V6H4a1.5 1.5 0 0 0-1.5 1.5v6A1.5 1.5 0 0 0 4 15h8a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 12 6h-.5V4.5A3.5 3.5 0 0 0 8 1Zm2 5H6V4.5a2 2 0 1 1 4 0V6Z" />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="axr-pago__ico">
      <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="m3 8.5 3.2 3L13 4.5" />
    </svg>
  );
}
