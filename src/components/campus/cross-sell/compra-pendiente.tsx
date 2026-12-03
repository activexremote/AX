import Link from "next/link";

import { getMyChallenges, viaFor } from "@/lib/challenges/access";
import { PASSES, challengeBySlug, challengeTitle, isChallengeOffer, isPassOffer, slugFromOffer } from "@/lib/challenges/catalog";
import { getMyEnrollments } from "@/lib/data/enrollment";
import { getCurrentProfile } from "@/lib/data/profile";
import { getI18n } from "@/lib/i18n/server";
import { withLocale } from "@/lib/i18n/routing";
import { createAdminClient } from "@/lib/supabase/admin";
import "@/components/campus/cross-sell/cross-sell.scss";

// ══════════════════════════════════════════════════════════
//  «Tienes una compra a medias»
//
//  Lo mismo que el correo de compra a medias (lib/ventas), pero dentro del
//  campus: si en los últimos 14 días empezó a pagar algo que aún no tiene,
//  se lo recuerda arriba con un botón para terminarla. Si ya lo tiene, no sale.
// ══════════════════════════════════════════════════════════

const PROGRAMAS = new Set(["core", "remote-professional", "remote-founder"]);

export async function CompraPendiente() {
  const profile = await getCurrentProfile();
  if (!profile || profile.role !== "alumno") return null;
  const [{ locale }, mine, matriculas] = await Promise.all([getI18n(), getMyChallenges(), getMyEnrollments()]);
  // Por cuenta y por correo (un pedido sin cuenta todavía), en dos consultas:
  // el correo no se mete en un filtro de texto.
  const admin = createAdminClient();
  const desde = new Date(Date.now() - 14 * 86_400_000).toISOString();
  const base = () => admin.from("orders").select("offer, status, courses, created_at").in("status", ["iniciado", "expirado"]).gte("created_at", desde).order("created_at", { ascending: false }).limit(5);
  const [porCuenta, porCorreo] = await Promise.all([base().eq("user_id", profile.id), profile.email ? base().eq("email", profile.email) : Promise.resolve({ data: [] })]);
  const data = [...(porCuenta.data ?? []), ...(porCorreo.data ?? [])].sort((x, y) => y.created_at.localeCompare(x.created_at));
  const en = locale === "en";
  const conPrograma = matriculas.some((m) => PROGRAMAS.has(m.course));

  for (const o of data) {
    let nombre: string | null = null;
    let href = "/mis-challenges";
    if (isPassOffer(o.offer)) {
      if (mine.pass) continue;
      nombre = PASSES[o.offer]?.plan === "pc_movil" ? (en ? "the 45 MIN pass · computer + phone" : "el pase 45 MIN · ordenador + móvil") : en ? "the 45 MIN pass" : "el pase 45 MIN";
      href = "/mis-challenges#pase";
    } else if (isChallengeOffer(o.offer)) {
      const ch = challengeBySlug(slugFromOffer(o.offer) ?? "");
      if (!ch || viaFor(mine, ch.slug)) continue;
      nombre = challengeTitle(ch, locale);
      href = withLocale(locale, `/challenges/${ch.slug}/ver`);
    } else {
      if (conPrograma) continue;
      const curso = (o.courses ?? []).find((c: string) => c === "remote-founder" || c === "remote-professional");
      nombre = curso === "remote-founder" ? "Remote Founder" : curso === "remote-professional" ? "Remote Professional" : en ? "your enrolment" : "tu matrícula";
      href = withLocale(locale, `/matricula?${curso ? `curso=${curso}&` : ""}oferta=${encodeURIComponent(o.offer)}`);
    }
    return (
      <aside className="axr-xs axr-xs--pend" aria-live="polite">
        <div className="axr-xs__body">
          <span className="axr-xs__k">{en ? "Purchase halfway" : "Compra a medias"}</span>
          <strong>{en ? `You left ${nombre} halfway` : `Te quedaste a mitad de ${nombre}`}</strong>
          <p>{en ? "The payment didn't finish. If something went wrong, you can complete it in a minute." : "El pago no llegó a terminarse. Si algo falló, lo completas en un minuto."}</p>
        </div>
        <Link href={href} className="axr-xs__cta">
          {en ? "Finish my purchase" : "Terminar mi compra"} →
        </Link>
      </aside>
    );
  }
  return null;
}
