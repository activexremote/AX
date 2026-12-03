import { redirect } from "next/navigation";

import { getCurrentProfile } from "@/lib/data/profile";
import { LandingView } from "@/components/landing/landing-view";
import { AssistantWidget } from "@/components/campus/assistant-chat";
import { hasKnowledge } from "@/lib/asistente/knowledge";
import { getMyEnrollments } from "@/lib/data/enrollment";
import { PendingAccess } from "@/components/campus/pending-access";
import { tieneModulosSueltos } from "@/lib/dry-run/datos";
import { createAdminClient } from "@/lib/supabase/admin";
import "./campus.scss";

/** ¿Ha comprado o empezado algún challenge? (El gratuito cuenta en cuanto lo abre.) */
async function soloChallenges(userId: string): Promise<boolean> {
  const admin = createAdminClient();
  const [{ count: compras }, { count: vistas }] = await Promise.all([
    admin.from("challenge_access").select("challenge", { count: "exact", head: true }).eq("user_id", userId),
    admin.from("challenge_views").select("challenge", { count: "exact", head: true }).eq("user_id", userId),
  ]);
  return (compras ?? 0) + (vistas ?? 0) > 0;
}

export default async function CampusLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();
  // Invitados sólo pueden llegar aquí por la raíz "/" (el middleware bloquea el
  // resto de rutas del campus): les servimos la landing pública en esa URL.
  if (!profile) return <LandingView />;
  // El equipo comercial no tiene clases: su sitio es el gestor.
  if (profile.role === "comercial") redirect("/admin/comercial");

  // Las dos consultas a la vez: no dependen la una de la otra.
  const [matriculas, conAsistente] = await Promise.all([
    profile.role === "alumno" ? getMyEnrollments() : null,
    hasKnowledge(),
  ]);

  // Un alumno sin matrícula activa tiene cuenta, pero no campus: se le explica
  // qué le falta en vez de enseñarle módulos vacíos. El equipo entra siempre.
  // Un módulo suelto (la plaza de un dry run) también es campus.
  if (matriculas && matriculas.length === 0 && !(await tieneModulosSueltos(profile.id))) {
    // Quien sólo tiene 45 MIN CHALLENGES (comprados o empezados) tiene su
    // campus en «Mis challenges», no la pantalla de matrícula pendiente.
    if (await soloChallenges(profile.id)) redirect("/mis-challenges");
    return <PendingAccess profile={profile} />;
  }

  return (
    <div className="axr-page">
      {children}
      {/* Sin nada subido desde el panel, el chat no sabría contestar nada. */}
      {conAsistente ? <AssistantWidget /> : null}
    </div>
  );
}
