import { ListaMatriculas, type FilaPedido } from "@/components/admin/listas/lista-matriculas";
import { Icono } from "@/components/admin/publicaciones/iconos";
import { PASSES, challengeBySlug, challengeTitle, isChallengeOffer, isPassOffer, slugFromOffer } from "@/lib/challenges/catalog";
import { adminChallengesCopy } from "@/lib/i18n/admin-challenges";
import { adminV2BCopy } from "@/lib/i18n/admin-v2-b";
import { fill } from "@/lib/i18n/publicaciones";
import { getI18n } from "@/lib/i18n/server";
import { LINK_URL } from "@/lib/seo";
import { withLocale } from "@/lib/i18n/routing";
import { formatAmount } from "@/lib/stripe/catalog";
import { createClient } from "@/lib/supabase/server";
import type { Order } from "@/lib/supabase/types";
import { cobrado, cuotasDe, esCobrado, paraRecuperar, porCobrar } from "./cifras";

// ══════════════════════════════════════════════════════════
//  Matrículas y pagos
//
//  Lo importante de esta pantalla no son los pagos —esos ya están cobrados—
//  sino los abandonos: gente con nombre, email y curso concreto que se quedó
//  a un paso. Por eso van arriba y en tarjetas con el botón de escribirles.
//
//  Cifras (cifras.ts, compartidas con el Resumen): en un pago a plazos,
//  `amount_total` es lo que se cobra en cada plazo, así que lo cobrado es
//  importe × plazos pagados; en el pase de 45 MIN CHALLENGES, cuotas
//  pagadas × precio del pase.
// ══════════════════════════════════════════════════════════

export default async function AdminOrdersPage() {
  const supabase = await createClient();
  const [{ t, locale }, { data }] = await Promise.all([getI18n(), supabase.from("orders").select("*").order("created_at", { ascending: false })]);
  const copy = adminV2BCopy[locale];
  const cc = adminChallengesCopy[locale];
  const orders = (data ?? []) as Order[];

  // Lo que se enseña en «Oferta»: el challenge o el pase, no la clave.
  const oferta = (o: Order) => {
    if (isPassOffer(o.offer)) return PASSES[o.offer].plan === "pc_movil" ? cc.passPlus : cc.passPc;
    const slug = slugFromOffer(o.offer);
    const ch = slug ? challengeBySlug(slug) : undefined;
    return ch ? challengeTitle(ch, locale) : o.offer;
  };
  const importe = (o: Order) => {
    if (isPassOffer(o.offer)) return `${formatAmount(PASSES[o.offer].priceCents, locale)}${PASSES[o.offer].months === 12 ? cc.perYear : cc.perMonth}`;
    return o.amount_total != null ? formatAmount(o.amount_total, locale) : "—";
  };

  const nombre = (o: Order) => [o.first_name, o.last_name].filter(Boolean).join(" ") || o.email?.split("@")[0] || copy.mNoName;
  const fila = (o: Order): FilaPedido => ({
    id: o.id,
    created_at: o.created_at,
    nombre: nombre(o),
    email: o.email,
    cursos: o.courses,
    oferta: oferta(o),
    plazos: o.plan === "plazos" ? fill(copy.mInstalments, o.instalments_paid) : isPassOffer(o.offer) && o.instalments_paid > 0 ? fill(copy.mPassMonths, o.instalments_paid) : null,
    importe: importe(o),
    status: o.status,
    challenge: isChallengeOffer(o.offer),
    pase: isPassOffer(o.offer),
    userId: o.user_id,
    // Para el correo de recuperación de un challenge: su página o el marketplace.
    enlace: isChallengeOffer(o.offer) ? `${LINK_URL}${withLocale(locale, slugFromOffer(o.offer) ? `/challenges/${slugFromOffer(o.offer)}` : "/challenges")}` : null,
    anonimo: !o.email && !o.first_name && !o.last_name,
  });

  // Para recuperar: abandonos de gente que no ha acabado pagando por otro
  // pedido de la misma línea, y una sola vez por persona (la última vez que
  // lo intentó). La regla vive en cifras.ts: el Resumen cuenta lo mismo.
  const recuperar = paraRecuperar(orders);

  const totalCobrado = orders.reduce((n, o) => n + cobrado(o), 0);
  const totalPendiente = orders.reduce((n, o) => n + porCobrar(o), 0);
  const nCobrados = orders.filter(esCobrado).length;

  return (
    <div className="axr-admin-page">
      <div className="axr-admin-page__header">
        <div>
          <h1>{copy.mTitle}</h1>
          <p>{copy.mLead}</p>
        </div>
      </div>

      <div className="axr-adm-stats axr-al-stats">
        <div className="axr-adm-stat">
          <span className="axr-adm-stat__label">
            <Icono n="euro" /> {copy.mStatCollected}
          </span>
          <span className="axr-adm-stat__value">{formatAmount(totalCobrado, locale)}</span>
          <span className="axr-adm-stat__hint">{fill(copy.mStatCollectedHint, nCobrados)}</span>
        </div>
        <div className="axr-adm-stat">
          <span className="axr-adm-stat__label">
            <Icono n="calendario" /> {copy.mStatPending}
          </span>
          <span className="axr-adm-stat__value">{formatAmount(totalPendiente, locale)}</span>
          <span className="axr-adm-stat__hint">{copy.mStatPendingHint}</span>
        </div>
        <div className="axr-adm-stat">
          <span className="axr-adm-stat__label">
            <Icono n="aviso" /> {copy.mStatRecover}
          </span>
          <span className="axr-adm-stat__value" style={recuperar.length ? { color: "var(--adm-warn)" } : undefined}>
            {recuperar.length}
          </span>
          <span className="axr-adm-stat__hint">{copy.mStatRecoverHint}</span>
        </div>
        <div className="axr-adm-stat">
          <span className="axr-adm-stat__label">
            <Icono n="tarjeta" /> {copy.mStatTotal}
          </span>
          <span className="axr-adm-stat__value">{orders.length}</span>
          <span className="axr-adm-stat__hint">{copy.mStatTotalHint}</span>
        </div>
      </div>

      <ListaMatriculas
        pedidos={orders.map(fila)}
        recuperar={recuperar.map(fila)}
        estados={t.admin.orderStatus}
        filtros={copy.mFilter}
        copy={copy}
        locale={locale}
      />
    </div>
  );
}
