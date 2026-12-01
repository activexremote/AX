"use server";

import { revalidatePath } from "next/cache";

import { getCurrentProfile } from "@/lib/data/profile";
import { releaseAllForStaff } from "@/lib/challenges/devices";
import { createAdminClient } from "@/lib/supabase/admin";

/** Soporte: libera todos los dispositivos de un alumno (por email). */
export async function liberarDispositivos(formData: FormData) {
  const me = await getCurrentProfile();
  if (me?.role !== "administrador") return;
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!email) return;
  const { data } = await createAdminClient().from("profiles").select("id").eq("email", email).maybeSingle();
  if (!data) return;
  await releaseAllForStaff(data.id, me.email);
  revalidatePath("/admin/challenges");
}
