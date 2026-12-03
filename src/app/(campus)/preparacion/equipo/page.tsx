import type { Metadata } from "next";
import Link from "next/link";

import { CampusHeader } from "@/components/campus-header";
import { PruebaEquipo } from "@/components/campus/dry-run/prueba-equipo";
import { redirect } from "next/navigation";

import { getMiDryRun } from "@/lib/dry-run/datos";
import { getCurrentProfile } from "@/lib/data/profile";
import { getI18n } from "@/lib/i18n/server";
import { preparacionCopy } from "@/lib/i18n/preparacion";
import "@/app/(campus)/preparacion/preparacion.scss";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getI18n();
  return { title: `${preparacionCopy[locale].eqTitle} · ActiveXRemote` };
}

// La prueba de cámara, micrófono y conexión antes de la clase. Si todo
// funciona, marca el paso «equipo» de la lista de preparación.
export default async function EquipoPage() {
  // Sólo con un dry run en marcha (o para el equipo, que lo prueba).
  const [{ locale }, mio, profile] = await Promise.all([getI18n(), getMiDryRun(), getCurrentProfile()]);
  const equipo = profile?.role === "administrador" || profile?.role === "profesor";
  if (!equipo && (!mio || Date.now() > new Date(mio.run.ends_at).getTime())) redirect("/");
  const c = preparacionCopy[locale];
  return (
    <>
      <CampusHeader />
      <div className="axr-c-wrap axr-prep">
        <p>
          <Link href="/preparacion">{c.eqBack}</Link>
        </p>
        <section className="axr-c-card">
          <h1 className="axr-eq__title">{c.eqTitle}</h1>
          <p className="axr-prep__text">{c.eqLead}</p>
          <PruebaEquipo copy={c} />
          <p className="axr-prep__text">{c.eqTips}</p>
        </section>
      </div>
    </>
  );
}
