import { NextResponse, type NextRequest } from "next/server";
import type Stripe from "stripe";

import { stripe } from "@/lib/stripe/client";
import { orderOffer } from "@/lib/stripe/catalog";
import { createAdminClient } from "@/lib/supabase/admin";
import { registerZohoEnrolment } from "@/lib/zoho/crm";
import { grantChallenge } from "@/lib/challenges/access";
import { PASSES, challengeBySlug, challengeTitle, isAnnualPass, slugFromOffer } from "@/lib/challenges/catalog";
import { enviarCompraChallenge } from "@/lib/correo/compra-challenge";
import { withLocale } from "@/lib/i18n/routing";
import { LINK_URL } from "@/lib/seo";
import {
  enlaceDeEntrada,
  ensureUser,
  getOrderBySession,
  getOrderBySubscription,
  grantEnrollments,
  notifySafely,
  sendAccessEmail,
  suspendEnrollments,
  updateOrder,
} from "@/lib/data/orders";
import type { Order } from "@/lib/supabase/types";
import { ajustarPorReembolso, comisionPrimerPago, comisionRenovacion } from "@/lib/afiliados/datos";

// ══════════════════════════════════════════════════════════
//  Webhook de Stripe. Es la ÚNICA vía por la que se concede acceso.
//
//  La página de "gracias" no sirve para eso: el navegador puede no volver
//  nunca (se cierra la pestaña, se pierde la conexión) y, al revés, cualquiera
//  puede abrirla a mano. Sólo lo que Stripe firma cuenta.
//
//  Todo aquí es idempotente: Stripe reintenta los eventos, y varios pueden
//  llegar dos veces o desordenados.
// ══════════════════════════════════════════════════════════

// El cuerpo tiene que llegar tal cual para poder verificar la firma; por eso
// se lee con .text() y no con .json().
export async function POST(request: NextRequest) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "STRIPE_WEBHOOK_SECRET no configurado" }, { status: 500 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Sin firma" }, { status: 400 });
  }

  const payload = await request.text();

  let event: Stripe.Event;
  try {
    // La variante async usa Web Crypto y funciona en cualquier runtime.
    event = await stripe().webhooks.constructEventAsync(payload, signature, secret);
  } catch (err) {
    // Firma inválida: o es un intento de falsificar un pago, o el secreto no
    // coincide con el del endpoint. En ningún caso se procesa.
    const detail = err instanceof Error ? err.message : "desconocido";
    return NextResponse.json({ error: `Firma inválida: ${detail}` }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed":
      // Con métodos de pago de notificación diferida (SEPA, transferencia,
      // Bizum en algunos casos) el pago no está cobrado cuando termina el
      // checkout: `completed` llega con la sesión todavía sin pagar y la
      // confirmación buena es ésta, horas o días después. Atender sólo a
      // `completed` daría acceso a pagos que luego fallan y no se lo daría
      // nunca a los que sí acaban entrando.
      case "checkout.session.async_payment_succeeded":
        await onCheckoutCompleted(event.data.object);
        break;
      case "checkout.session.async_payment_failed":
        await onAsyncPaymentFailed(event.data.object);
        break;
      case "checkout.session.expired":
        await onCheckoutExpired(event.data.object);
        break;
      case "customer.subscription.deleted":
        await onSubscriptionEnded(event.data.object);
        break;
      case "invoice.paid":
        await onInvoicePaid(event.data.object);
        break;
      case "invoice.payment_failed":
        await onInvoiceFailed(event.data.object);
        break;
      // Programa de afiliados: un reembolso anula (o reduce) la comisión.
      case "charge.refunded":
        await ajustarPorReembolso(event.data.object, facturaDelPago);
        // Nunca lanza: si se reintentase, lo de afiliados se aplicaría dos veces.
        await onChargeRefunded(event.data.object);
        break;
      default:
        // El resto se acepta sin hacer nada: devolver error haría que Stripe
        // reintentase eternamente eventos que no nos interesan.
        break;
    }
  } catch (err) {
    // Un 500 le dice a Stripe que reintente, que es lo que queremos si el
    // fallo es transitorio (Supabase caído, por ejemplo).
    const detail = err instanceof Error ? err.message : "desconocido";
    console.error(`[stripe] ${event.type} falló: ${detail}`);
    return NextResponse.json({ error: detail }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}

// ── Pago confirmado ──────────────────────────────────────
async function onCheckoutCompleted(session: Stripe.Checkout.Session) {
  // En los pagos únicos, `payment_status` es "paid". En suscripción llega
  // "paid" también cuando la primera factura se cobra en el acto.
  if (session.payment_status === "unpaid") return;

  const order = await getOrderBySession(session.id);
  if (!order) {
    console.error(`[stripe] sesión ${session.id} sin pedido asociado`);
    return;
  }
  // Idempotencia por resultado, no por estado. Lo que dice que un pedido está
  // atendido es tener cuenta y matrícula, no la etiqueta del estado: si se
  // mirase el estado, un pedido cobrado al que le falló la creación de la
  // cuenta quedaría marcado como hecho y el reintento de Stripe saldría por
  // aquí sin arreglar nada. Con user_id, el reintento vuelve a entrar.
  if (order.user_id) return;

  // En una compra directa el pedido nació sin email: aquí es donde llega, y
  // sin él no hay cuenta que crear. Se prefiere el de Stripe al del pedido
  // porque es el que la persona acaba de teclear en la pasarela — si el del
  // formulario tenía una errata, el bueno es éste.
  const email = session.customer_details?.email ?? order.email;
  if (!email) {
    // Que Stripe cobre y no mande correo no debería pasar nunca. Si pasa, se
    // lanza para que Stripe reintente y quede el aviso, en vez de dar el
    // pedido por atendido y dejar a alguien pagando sin acceso.
    throw new Error(`pedido ${order.id}: pago cobrado sin ningún email al que dar acceso`);
  }
  const nombre = [order.first_name, order.last_name].filter(Boolean).join(" ");
  const fullName = nombre || email;

  const offer = orderOffer(order.offer);
  // El pase de challenges también es una suscripción, pero no son plazos: no
  // tiene último cobro, así que ni se cuenta hacia un final ni se corta.
  const isPass = offer?.plan === "mensual";
  const isInstalments = offer?.mode === "subscription" && !isPass;
  const challenge = slugFromOffer(order.offer);

  // Los challenges (sueltos o el pase) mandan su propio correo de compra, con
  // el enlace que entra directo; los programas, el de poner contraseña.
  const esChallenges = Boolean(challenge) || isPass;
  const user = await ensureUser(email, fullName, { correoAcceso: !esChallenges });

  await updateOrder(order.id, {
    // El email se guarda en el pedido: en una compra directa es la única vez
    // que pasa por aquí, y sin esto el histórico quedaría con la columna vacía.
    email,
    status: isPass ? "suscrito" : isInstalments ? "en_plazos" : "pagado",
    amount_total: session.amount_total ?? order.amount_total,
    currency: session.currency ?? order.currency,
    // En el pase cuenta los meses cobrados: es lo que da el ingreso acumulado
    // de cada suscriptor en el panel.
    instalments_paid: isInstalments || isPass ? 1 : 0,
    stripe_customer_id: idOf(session.customer),
    stripe_payment_intent_id: idOf(session.payment_intent),
    stripe_subscription_id: idOf(session.subscription),
    user_id: user?.id ?? null,
  });

  // ¿Ya lo tenía? Pasa si compra sin sesión algo que su cuenta ya tenía (la
  // página de pago lo frena, pero puede colarse). Se mira antes de abrir el
  // acceso, y lo abierto por este mismo pedido no cuenta (reintentos).
  let yaLoTenia = false;
  if (user && !user.created && esChallenges) {
    yaLoTenia = await teniaYa(user.id, order.id, challenge).catch((e) => {
      console.error(`[stripe] ¿ya lo tenía? pedido ${order.id}: ${(e as Error).message}`);
      return false;
    });
  }

  if (user) await abrirAcceso(order, user.id);

  // El correo de «ya es tuyo». No puede tumbar el webhook: el acceso ya está.
  let correoCompra: "enviado" | "fallido" | null = null;
  if (user && esChallenges) {
    correoCompra = (await avisarCompraChallenge({ order, session, email, nombre: nombre || null, challenge, isPass, creada: user.created })) ? "enviado" : "fallido";
  }

  // ── Afiliados ──
  // Como Zoho: si falla, se registra y sigue. El pago y el acceso ya están.
  try {
    await comisionPrimerPago({ ...order, email }, session);
  } catch (e) {
    console.error(`[afiliados] pedido ${order.id}: ${(e as Error).message}`);
  }

  // ── Zoho ──
  // Igual que en el formulario: el CRM no puede tumbar esto. El dinero ya
  // está cobrado y el acceso ya está dado; si Zoho falla, queda el log y se
  // arregla a mano, pero el webhook tiene que seguir su camino.
  try {
    // Si esta persona pidió información antes, su ficha de Zoho está apuntada
    // en nuestra tabla de leads. Ir a buscarla ahí evita depender del
    // buscador de Zoho, que tarda en indexar y devolvería "no existe" para un
    // lead reciente.
    const { data: leadPrevio } = await createAdminClient()
      .from("leads")
      .select("zoho_lead_id")
      .eq("email", email.toLowerCase())
      .not("zoho_lead_id", "is", null)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    await registerZohoEnrolment({
      zohoLeadId: leadPrevio?.zoho_lead_id ?? null,
      firstName: order.first_name ?? "",
      lastName: order.last_name ?? "",
      email,
      courses: order.courses,
      offer: order.offer,
      amount: (session.amount_total ?? 0) / 100,
    });
  } catch (e) {
    console.error(`[zoho] matrícula de ${email} no registrada: ${(e as Error).message}`);
  }

  await notifySafely({
    event: "order_paid",
    title: isPass
      ? "Nuevo pase · 45 MIN CHALLENGES"
      : challenge
        ? "Nueva venta · 45 MIN CHALLENGE"
        : "Nueva matrícula pagada",
    lines: [
      `*Alumno:* ${fullName} (${email})`,
      challenge
        ? `*Challenge:* ${challengeBySlug(challenge)?.title ?? challenge}`
        : `*Curso(s):* ${order.courses.join(" + ")}`,
      `*Oferta:* ${order.offer}`,
      `*Importe:* ${formatCents(session.amount_total, session.currency)}${
        isPass ? (esAnual(order, session) ? " / año" : " / mes") : isInstalments ? ` (plazo 1 de ${offer?.charges ?? "?"})` : ""
      }`,
      ...(yaLoTenia
        ? ["⚠︎ *Ya lo tenía:* esa cuenta ya tenía este challenge o el pase. Ha pagado dos veces: si no lo quería, devuélvele el dinero en Stripe."]
        : []),
      ...(correoCompra === "enviado"
        ? ["*Correo:* compra y enlace de entrada enviados"]
        : correoCompra === "fallido"
          ? ["⚠︎ *Correo:* el de la compra NO salió — avísale tú; puede entrar en /login con su email"]
          : []),
      user
        ? user.created
          ? esChallenges
            ? "*Cuenta:* creada"
            : user.emailSent
            ? "*Cuenta:* creada y correo de acceso enviado"
            : "⚠︎ *Cuenta:* creada, pero el correo de acceso NO salió — avísale tú o que entre con «he olvidado mi contraseña»"
          : "*Cuenta:* ya existía, acceso ampliado"
        : "⚠︎ *Cuenta:* no se pudo crear — Stripe reintentará; si no, hay que darla de alta a mano",
    ],
  });

  // El dinero ya está cobrado, así que el pedido se queda registrado pase lo
  // que pase. Pero si no hubo cuenta, esto NO está terminado: se devuelve un
  // error para que Stripe reintente el evento (lo hace con espera creciente
  // durante tres días) y el fallo se arregle solo si era pasajero.
  if (!user) {
    throw new Error(`pedido ${order.id}: pago cobrado pero no se pudo crear la cuenta de ${email}`);
  }
}

// ── Reembolso ─────────────────────────────────────────────
//  Devuelto entero: un challenge suelto se retira (los de ese pedido) y el
//  pase se cancela ya y se cierra. Las matrículas del programa no se tocan
//  solas: un reembolso de plazos puede ser parcial o pactado, así que se avisa
//  en Slack para decidirlo a mano. Un reembolso parcial sólo se avisa.

async function onChargeRefunded(charge: Stripe.Charge) {
  try {
    const order = await pedidoDelCobro(charge);
    if (!order) return;
    const offer = orderOffer(order.offer);
    const challenge = slugFromOffer(order.offer);
    const isPass = offer?.plan === "mensual";
    const importe = formatCents(charge.amount_refunded, charge.currency);
    const quien = `*Alumno:* ${order.email ?? "—"}`;
    const que = challenge ? `*Challenge:* ${challengeBySlug(challenge)?.title ?? challenge}` : isPass ? "*Pase:* 45 MIN CHALLENGES" : `*Curso(s):* ${order.courses.join(" + ")}`;

    if (!charge.refunded) {
      await notifySafely({ event: "payment_failed", title: "Reembolso parcial", lines: [quien, que, `*Devuelto:* ${importe}`, "El acceso sigue: es un reembolso parcial."] });
      return;
    }
    if (!challenge && !isPass) {
      await notifySafely({
        event: "payment_failed",
        title: "Reembolso de matrícula",
        lines: [quien, que, `*Devuelto:* ${importe}`, "⚠︎ El acceso al programa sigue abierto: quítalo a mano si toca."],
      });
      return;
    }
    if (order.status === "reembolsado") return;

    // Primero el estado: al cancelar la suscripción llega su evento, y con
    // «reembolsado» ya puesto no lo vuelve a cerrar ni a avisar.
    await updateOrder(order.id, { status: "reembolsado" });
    let suscripcion = "";
    if (isPass && order.stripe_subscription_id) {
      try {
        await stripe().subscriptions.cancel(order.stripe_subscription_id);
        suscripcion = " · suscripción cancelada";
      } catch (e) {
        suscripcion = ` · ⚠︎ la suscripción NO se pudo cancelar (${(e as Error).message}): cancélala en Stripe`;
      }
    }
    if (order.user_id) await cortarAcceso(order, order.user_id);
    await notifySafely({
      event: "payment_failed",
      title: isPass ? "Reembolso · pase de challenges" : "Reembolso · 45 MIN CHALLENGE",
      lines: [quien, que, `*Devuelto:* ${importe}`, `*Acceso:* ${order.user_id ? "retirado" : "no tenía cuenta"}${suscripcion}`],
    });
  } catch (e) {
    console.error(`[stripe] reembolso ${charge.id}: ${(e as Error).message}`);
  }
}

/** El pedido de un cobro: por sus metadatos, por su pago o, si es una cuota, por su suscripción. */
async function pedidoDelCobro(charge: Stripe.Charge): Promise<Order | null> {
  const db = createAdminClient();
  const id = charge.metadata?.order_id;
  if (id) {
    const { data } = await db.from("orders").select("*").eq("id", id).maybeSingle();
    if (data) return data as Order;
  }
  const pi = idOf(charge.payment_intent);
  if (!pi) return null;
  const { data: porPago } = await db.from("orders").select("*").eq("stripe_payment_intent_id", pi).maybeSingle();
  if (porPago) return porPago as Order;
  const factura = await facturaDelPago(pi);
  if (!factura) return null;
  const sub = subscriptionOf(await stripe().invoices.retrieve(factura));
  return sub ? getOrderBySubscription(sub) : null;
}

/** Si la cuenta ya tenía el pase (de otro pedido) o este challenge (comprado en otro pedido o dado a mano). */
async function teniaYa(userId: string, orderId: string, slug: string | null): Promise<boolean> {
  const db = createAdminClient();
  const [pase, compra] = await Promise.all([
    db.from("orders").select("id").eq("user_id", userId).in("offer", Object.keys(PASSES)).eq("status", "suscrito").neq("id", orderId).limit(1),
    slug ? db.from("challenge_access").select("order_id").eq("user_id", userId).eq("challenge", slug).maybeSingle() : Promise.resolve({ data: null }),
  ]);
  if (pase.data?.length) return true;
  const fila = compra.data as { order_id: string | null } | null;
  return Boolean(fila && fila.order_id !== orderId);
}

// ── El pago diferido acabó rechazado ─────────────────────
async function onAsyncPaymentFailed(session: Stripe.Checkout.Session) {
  const order = await getOrderBySession(session.id);
  if (!order) return;

  await updateOrder(order.id, { status: "fallido" });
  if (order.user_id) await cortarAcceso(order, order.user_id);

  await notifySafely({
    event: "payment_failed",
    title: "Pago rechazado",
    lines: [
      `*Contacto:* ${order.email}`,
      `*Curso(s):* ${order.courses.join(" + ")}`,
      "El pago diferido no llegó a confirmarse. Acceso suspendido.",
    ],
  });
}

// ── Fin de una suscripción de plazos ─────────────────────
async function onSubscriptionEnded(subscription: Stripe.Subscription) {
  const order = await getOrderBySubscription(subscription.id);
  if (!order) return;

  const offer = orderOffer(order.offer);

  // El pase no tiene final feliz que respetar: si la suscripción se acaba
  // (la cancela la persona, o Stripe tras agotar los reintentos de cobro), se
  // cierra el acceso a todos los challenges. Los comprados sueltos siguen.
  if (offer?.plan === "mensual") {
    // Reembolsado: ya lo cerró el reembolso (y canceló la suscripción).
    if (order.status === "cancelado" || order.status === "reembolsado") return;
    await updateOrder(order.id, { status: "cancelado" });
    if (order.user_id) await cortarAcceso(order, order.user_id);
    await notifySafely({
      event: "payment_failed",
      title: "Pase de challenges cancelado",
      lines: [
        `*Alumno:* ${order.email}`,
        `*Cuotas pagadas:* ${order.instalments_paid}`,
        "Acceso al pase cerrado. Los challenges comprados sueltos siguen abiertos.",
      ],
    });
    return;
  }

  const total = offer?.charges ?? 3;

  // Terminar todos los plazos también cierra la suscripción: eso es el final
  // feliz y el acceso se queda. Lo que hay que atender es lo otro — que se
  // cancele antes de haberlos pagado todos, porque si no quien paga un plazo
  // y cancela se queda el curso entero.
  if (order.instalments_paid >= total) return;

  await updateOrder(order.id, { status: "fallido" });
  if (order.user_id) await cortarAcceso(order, order.user_id);

  await notifySafely({
    event: "payment_failed",
    title: "Plazos cancelados antes de tiempo",
    lines: [
      `*Alumno:* ${order.email}`,
      `*Curso(s):* ${order.courses.join(" + ")}`,
      `*Pagados:* ${order.instalments_paid} de ${total} plazos.`,
      "Acceso suspendido.",
    ],
  });
}

// ── Checkout abandonado ──────────────────────────────────
async function onCheckoutExpired(session: Stripe.Checkout.Session) {
  const order = await getOrderBySession(session.id);
  if (!order || order.status !== "iniciado") return;

  // En una compra directa el email lo escribió en la pasarela, no aquí:
  // Stripe rellena `customer_details` en cuanto lo teclea, aunque después
  // abandone. Ése es el contacto que hay que recuperar, así que se guarda.
  const email = session.customer_details?.email ?? order.email;
  await updateOrder(order.id, { status: "expirado", ...(email ? { email } : {}) });

  const nombre =
    [order.first_name, order.last_name].filter(Boolean).join(" ") ||
    session.customer_details?.name ||
    "";

  await notifySafely({
    event: "order_abandoned",
    title: "Checkout abandonado",
    lines: [
      `*Contacto:* ${[nombre, email].filter(Boolean).join(" ") || "sin datos"}`,
      `*Quería:* ${order.courses.join(" + ")} · ${order.offer}`,
      email
        ? "Dejó el correo y no completó el pago."
        : "Abandonó antes de dejar ningún dato.",
    ],
  });
}

// ── Plazos ───────────────────────────────────────────────
async function onInvoicePaid(invoice: Stripe.Invoice) {
  const subscriptionId = subscriptionOf(invoice);
  if (!subscriptionId) return;

  const order = await getOrderBySubscription(subscriptionId);
  if (!order) return;

  const offer = orderOffer(order.offer);

  // ── Pase de challenges: una cuota más, y nada que cortar ──
  if (offer?.plan === "mensual") {
    // La primera factura ya la contó `checkout.session.completed`. Si llega
    // después, no se suma otra vez; si llega antes, aún no hay suscripción en
    // el pedido y se sale arriba sin encontrarlo.
    const first = invoice.billing_reason === "subscription_create";
    if (order.user_id && order.status === "fallido") await abrirAcceso(order, order.user_id);
    await updateOrder(order.id, {
      instalments_paid: first ? Math.max(order.instalments_paid, 1) : order.instalments_paid + 1,
      status: "suscrito",
    });
    try {
      await comisionRenovacion(order, invoice);
    } catch (e) {
      console.error(`[afiliados] renovación ${invoice.id}: ${(e as Error).message}`);
    }
    return;
  }

  const paid = order.instalments_paid + 1;
  const total = offer?.charges ?? 3;

  // Un impago anterior pudo suspender el acceso: al ponerse al día se
  // reactiva sin tener que tocar nada a mano.
  if (order.user_id && order.status === "fallido") {
    await abrirAcceso(order, order.user_id);
  }

  if (paid >= total) {
    // Checkout no sabe cobrar "N veces y para": la suscripción se corta
    // aquí, contando facturas pagadas. Contarlas es más fiable que calcular
    // una fecha de corte, que se desvía en cuanto hay un reintento.
    try {
      await stripe().subscriptions.update(subscriptionId, { cancel_at_period_end: true });
    } catch (err) {
      console.error(`[stripe] no se pudo cerrar la suscripción ${subscriptionId}: ${err}`);
    }
    await updateOrder(order.id, { instalments_paid: paid, status: "completado" });
    await notifySafely({
      event: "order_paid",
      title: "Plazos completados",
      lines: [
        `*Alumno:* ${order.email}`,
        `*Curso(s):* ${order.courses.join(" + ")}`,
        `Pagados los ${total} plazos. Suscripción cerrada.`,
      ],
    });
    return;
  }

  await updateOrder(order.id, { instalments_paid: paid, status: "en_plazos" });
}

async function onInvoiceFailed(invoice: Stripe.Invoice) {
  const subscriptionId = subscriptionOf(invoice);
  if (!subscriptionId) return;

  const order = await getOrderBySubscription(subscriptionId);
  if (!order) return;

  await updateOrder(order.id, { status: "fallido" });
  if (order.user_id) await cortarAcceso(order, order.user_id);

  if (orderOffer(order.offer)?.plan === "mensual") {
    await notifySafely({
      event: "payment_failed",
      title: "Cuota del pase rechazada",
      lines: [
        `*Alumno:* ${order.email}`,
        `*Cuotas pagadas:* ${order.instalments_paid}`,
        "Acceso al pase suspendido. Stripe reintentará el cobro; si entra, se reabre solo.",
      ],
    });
    return;
  }

  await notifySafely({
    event: "payment_failed",
    title: "Plazo rechazado",
    lines: [
      `*Alumno:* ${order.email}`,
      `*Curso(s):* ${order.courses.join(" + ")}`,
      `*Plazo:* ${order.instalments_paid + 1} de ${orderOffer(order.offer)?.charges ?? "?"}`,
      "Acceso suspendido hasta que se regularice.",
    ],
  });
}

// ── Utilidades ───────────────────────────────────────────

/**
 * Abre lo que se ha comprado.
 *
 * Un challenge suelto NO es una matrícula: su pedido lleva `courses =
 * ['challenges']` (la columna no admite vacío), pero conceder esa matrícula
 * regalaría el pase entero por el precio de uno. Se reconoce por la oferta.
 */
async function abrirAcceso(order: Order, userId: string) {
  const challenge = slugFromOffer(order.offer);
  if (challenge) {
    await grantChallenge(userId, challenge, order.id);
    // El segundo challenge que se añadió en la página de pago.
    for (const extra of order.extra_challenges ?? []) {
      if (challengeBySlug(extra)) await grantChallenge(userId, extra, order.id);
    }
    return;
  }
  return grantEnrollments(userId, order.courses, order.id);
}

/**
 * «Ya es tuyo»: el correo de una compra de challenges, con el enlace que entra
 * directo a lo comprado. Devuelve si salió. Nunca lanza: el acceso ya está
 * dado y un fallo aquí no debe hacer que Stripe reintente el evento.
 */
async function avisarCompraChallenge(p: {
  order: Order;
  session: Stripe.Checkout.Session;
  email: string;
  nombre: string | null;
  challenge: string | null;
  isPass: boolean;
  creada: boolean;
}): Promise<boolean> {
  const { order, session, email, challenge, isPass } = p;
  try {
    const locale = (session.metadata?.locale ?? order.locale) === "en" ? "en" : "es";
    const ch = challenge ? challengeBySlug(challenge) : undefined;
    const extras = (order.extra_challenges ?? []).map((s) => challengeBySlug(s)).filter((x) => x !== undefined);
    const titulos = isPass
      ? [locale === "en" ? "45 MIN CHALLENGES pass" : "Pase 45 MIN CHALLENGES"]
      : [ch, ...extras].filter((x) => x !== undefined).map((x) => challengeTitle(x, locale));
    const destino = ch && !isPass ? withLocale(locale, `/challenges/${ch.slug}/ver`) : "/mis-challenges";
    const enlace = await enlaceDeEntrada(email, destino);
    const login = `${LINK_URL}${withLocale(locale, "/login")}?redirect=${encodeURIComponent(destino)}`;
    const r = await enviarCompraChallenge({
      to: email,
      nombre: p.nombre,
      locale,
      titulos: titulos.length ? titulos : [order.offer],
      esPase: isPass,
      importe: `${formatCents(session.amount_total, session.currency)}${isPass ? (esAnual(order, session) ? (locale === "en" ? " / year" : " / año") : locale === "en" ? " / month" : " / mes") : ""}`,
      enlace,
      login,
    });
    if (r.ok) return true;
    console.error(`[compra] correo a ${email} no enviado: ${r.error}`);
    // Sin el correo propio, al menos el de poner contraseña si la cuenta es nueva.
    if (p.creada) await sendAccessEmail(email);
    return false;
  } catch (e) {
    console.error(`[compra] correo a ${email}: ${(e as Error).message}`);
    return false;
  }
}

/** Lo contrario. Un challenge suelto se retira; una matrícula se suspende. */
async function cortarAcceso(order: Order, userId: string) {
  const challenge = slugFromOffer(order.offer);
  if (challenge) {
    await createAdminClient()
      .from("challenge_access")
      .delete()
      .eq("user_id", userId)
      .in("challenge", [challenge, ...(order.extra_challenges ?? [])])
      .eq("order_id", order.id);
    return;
  }
  return suspendEnrollments(userId, order.courses);
}

/** ¿Se paga al año? Por la oferta o por la promo anual de las landings. */
function esAnual(order: Order, session: Stripe.Checkout.Session): boolean {
  return isAnnualPass(order.offer) || Boolean(session.metadata?.promo?.startsWith("anual"));
}

/** Stripe devuelve o el id o el objeto expandido, según la petición. */
function idOf(value: string | { id: string } | null | undefined): string | null {
  if (!value) return null;
  return typeof value === "string" ? value : value.id;
}

/**
 * De qué suscripción es una factura.
 *
 * ⚠︎ En la API 2026-07-29 el campo `subscription` ya no cuelga directamente de
 * la factura: está en `parent.subscription_details.subscription`. El camino
 * viejo se deja como respaldo por si llega un evento emitido con una versión
 * anterior de la API, cosa que pasa mientras se migra una cuenta.
 */
function subscriptionOf(invoice: Stripe.Invoice): string | null {
  const fromParent = idOf(invoice.parent?.subscription_details?.subscription);
  if (fromParent) return fromParent;

  const legacy = (invoice as unknown as { subscription?: string | { id: string } }).subscription;
  return idOf(legacy);
}

function formatCents(amount: number | null, currency: string | null): string {
  if (amount == null) return "—";
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: (currency ?? "eur").toUpperCase(),
  }).format(amount / 100);
}

/** La factura que pagó un cobro (para el reembolso de una cuota del pase). */
async function facturaDelPago(paymentIntent: string): Promise<string | null> {
  try {
    const r = await stripe().invoicePayments.list({ payment: { type: "payment_intent", payment_intent: paymentIntent }, limit: 1 });
    const inv = r.data[0]?.invoice;
    return typeof inv === "string" ? inv : inv?.id ?? null;
  } catch {
    return null;
  }
}
