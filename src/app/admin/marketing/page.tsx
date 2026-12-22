import { redirect } from "next/navigation";

import { PanelMarketing, vistaDe } from "@/components/admin/marketing/panel-marketing";
import { getCurrentProfile } from "@/lib/data/profile";
import { getLocale } from "@/lib/i18n/server";
import "../comercial/comercial.scss";
import "../comercial/kpis/kpis.scss";
import "./marketing.scss";

export const metadata = { title: "Marketing · Panel" };

// Marketing: inversión, leads y ventas por línea de negocio y por canal.
// Sólo administración, como los KPIs de ventas: lleva inversión e ingresos.
export default async function MarketingPage({ searchParams }: { searchParams: Promise<{ vista?: string }> }) {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login?redirect=%2Fadmin%2Fmarketing");
  if (profile.role !== "administrador") redirect("/admin");
  const { vista } = await searchParams;
  return <PanelMarketing locale={await getLocale()} vista={vistaDe(vista)} />;
}
