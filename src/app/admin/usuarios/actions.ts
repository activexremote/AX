"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { notify } from "@/lib/slack/notify";
import type { UserRole } from "@/lib/supabase/types";

async function assertAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("no-auth");
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  if (profile?.role !== "administrador") throw new Error("forbidden");
  return user.id;
}

export async function changeUserRole(userId: string, role: UserRole) {
  const selfId = await assertAdmin();
  if (!["alumno", "profesor", "comercial", "administrador"].includes(role)) return { error: "Rol desconocido." };
  if (userId === selfId && role !== "administrador") {
    return { error: "No puedes quitarte a ti mismo el rol de administrador." };
  }
  const admin = createAdminClient();
  const { error } = await admin.from("profiles").update({ role }).eq("id", userId);
  if (error) return { error: error.message };
  revalidatePath("/admin/usuarios");
  return { ok: true };
}

export async function inviteUser(formData: FormData) {
  await assertAdmin();
  const email = String(formData.get("email") ?? "").trim();
  const fullName = String(formData.get("full_name") ?? "").trim();
  const pedido = String(formData.get("role") ?? "alumno");
  const role: UserRole = pedido === "profesor" || pedido === "administrador" || pedido === "comercial" ? pedido : "alumno";

  if (!email) return { error: "El email es obligatorio." };

  // Sin contraseña a propósito: el campus se entra con un enlace mágico, así
  // que una contraseña temporal aquí sería un secreto que nadie usaría nunca.
  // La cuenta nace con el correo dado por bueno y quien la reciba entra
  // pidiendo su enlace desde /login.
  const admin = createAdminClient();
  const { data, error } = await admin.auth.admin.createUser({
    email,
    email_confirm: true,
    user_metadata: { full_name: fullName || email.split("@")[0] },
  });
  if (error) {
    // Supabase lo dice en inglés; es el error que más se va a ver.
    if (/already|registered|exists/i.test(error.message)) return { error: "Ya hay una cuenta con ese email." };
    return { error: error.message };
  }

  if (data.user) {
    await admin.from("profiles").update({ role, full_name: fullName || null }).eq("id", data.user.id);
  }

  await notify({
    event: "user_created",
    title: "Nuevo usuario en el campus",
    lines: [
      `*Nombre:* ${fullName || email.split("@")[0]}`,
      `*Email:* ${email}`,
      `*Rol:* ${role}`,
    ],
  });

  revalidatePath("/admin/usuarios");
  return { ok: true };
}

/**
 * Cursos que se pueden abrir a mano. El núcleo no: lo abre cualquier camino.
 * `challenges` es el pase de 45 MIN CHALLENGES: abierto a mano, sin pedido
 * «suscrito», funciona como el pase de un PC (ver lib/challenges/access.ts).
 */
const GRANTABLE = ["remote-professional", "remote-founder", "web-abc", "challenges"] as const;
type GrantableCourse = (typeof GRANTABLE)[number];

/**
 * Abre o cierra a mano un curso a un alumno, para quien paga fuera de Stripe
 * (transferencia, beca) o para cortar un acceso.
 *
 * Cerrar no borra: deja la matrícula en `active = false`, como hace el webhook
 * con un plazo impagado, y así el pedido que la abrió sigue enlazado. Abrir
 * una que venía de Stripe la reactiva sin perder ese enlace.
 */
export async function setCourseAccess(userId: string, course: GrantableCourse, active: boolean) {
  await assertAdmin();
  if (!GRANTABLE.includes(course)) return { error: "Curso no válido." };

  const admin = createAdminClient();
  const { error } = active
    ? await admin.from("enrollments").upsert({ user_id: userId, course, active: true }, { onConflict: "user_id,course" })
    : await admin.from("enrollments").update({ active: false }).eq("user_id", userId).eq("course", course);
  if (error) return { error: error.message };

  revalidatePath("/admin/usuarios");
  return { ok: true };
}
