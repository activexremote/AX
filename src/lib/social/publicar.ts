import "server-only";

import { revalidatePath, revalidateTag } from "next/cache";

import { parseBody } from "@/lib/social/canales";
import { createAdminClient } from "@/lib/supabase/admin";
import type { SocialImage } from "@/lib/supabase/types";

// ══════════════════════════════════════════════════════════
//  El publicador
//
//  pg_cron llama a /api/cron/publicaciones cada 10 minutos (0053). En cada
//  vuelta, todo canal «Programada» cuya hora ya ha llegado sale:
//
//   · X y LinkedIn, por Upload-Post (POST /api/upload_text, o upload_photos
//     si la publicación lleva imágenes). Queda «Publicada» con el enlace al
//     post, o «Error» con lo que dijo Upload-Post.
//   · Blog: no hay que mandarlo a ningún sitio. Pasa a «Publicada» y /blog
//     lo enseña desde ese momento (app/blog/publicados.ts).
//
//  Cada envío lleva Idempotency-Key = id del canal: si dos vueltas se pisan,
//  Upload-Post no lo publica dos veces.
// ══════════════════════════════════════════════════════════

const API = "https://api.upload-post.com/api";
/** Por vuelta: con un post al día por canal sobra; el tope evita sustos. */
const POR_VUELTA = 6;
/** Más de un día tarde ya no se publica solo: queda en Error para que alguien decida. */
const MAX_RETRASO_MS = 24 * 3_600_000;

type Fila = {
  id: string;
  channel: "x" | "linkedin" | "blog";
  body: Record<string, unknown>;
  scheduled_at: string;
  social_posts: { language: "es" | "en"; images: SocialImage[] } | null;
};

export type ResultadoPublicar = { publicadas: number; errores: number; pendientes: number; sinClave?: boolean; detalle: string[] };

async function ajustes() {
  const { data } = await createAdminClient()
    .from("social_settings")
    .select("uploadpost_api_key, uploadpost_user, uploadpost_linkedin_page")
    .eq("id", "default")
    .maybeSingle();
  return {
    key: ((data?.uploadpost_api_key as string | null) || process.env.UPLOADPOST_API_KEY || "").trim(),
    user: ((data?.uploadpost_user as string | null) || "default").trim(),
    pagina: ((data?.uploadpost_linkedin_page as string | null) || "").trim(),
  };
}

/** El texto que sale en cada red. El hilo de X va como posts seguidos: Upload-Post lo parte. */
function texto(f: Fila): string {
  if (f.channel === "x") {
    const b = parseBody("x", f.body);
    return [b.text, ...b.thread].filter(Boolean).join("\n\n");
  }
  return parseBody("linkedin", f.body).text;
}

async function aUploadPost(f: Fila, cfg: Awaited<ReturnType<typeof ajustes>>): Promise<{ ok: true; url: string | null } | { ok: false; error: string }> {
  const imgs = (f.social_posts?.images ?? []).filter((i) => i.url?.startsWith("https://")).slice(0, 4);
  const form = new FormData();
  form.append("user", cfg.user);
  form.append("platform[]", f.channel);
  form.append("title", texto(f));
  if (f.channel === "linkedin" && cfg.pagina) form.append("target_linkedin_page_id", cfg.pagina);
  for (const i of imgs) form.append("photos[]", i.url);
  if (imgs.length && f.channel === "x") form.append("x_alt_text", imgs.map((i) => i.alt).join(" | ").slice(0, 1000));

  try {
    const res = await fetch(`${API}/${imgs.length ? "upload_photos" : "upload_text"}`, {
      method: "POST",
      headers: { Authorization: `Apikey ${cfg.key}`, "Idempotency-Key": `axr-${f.id}` },
      body: form,
      signal: AbortSignal.timeout(55_000),
    });
    const data = (await res.json().catch(() => ({}))) as {
      success?: boolean;
      message?: string;
      error?: string;
      results?: Record<string, { success?: boolean; url?: string; error?: string }>;
    };
    const r = data.results?.[f.channel];
    if (res.ok && data.success !== false && r?.success !== false) return { ok: true, url: r?.url ?? null };
    return { ok: false, error: `Upload-Post ${res.status}: ${r?.error ?? data.error ?? data.message ?? "sin detalle"}`.slice(0, 500) };
  } catch (e) {
    return { ok: false, error: `Upload-Post no contesta: ${e instanceof Error ? e.message : "error"}` };
  }
}

export async function vueltaPublicaciones(): Promise<ResultadoPublicar> {
  const admin = createAdminClient();
  const ahora = Date.now();
  const { data } = await admin
    .from("social_variants")
    .select("id, channel, body, scheduled_at, social_posts(language, images)")
    .eq("status", "programado")
    .lte("scheduled_at", new Date(ahora).toISOString())
    .order("scheduled_at")
    .limit(POR_VUELTA);
  const filas = (data ?? []) as unknown as Fila[];
  const r: ResultadoPublicar = { publicadas: 0, errores: 0, pendientes: filas.length, detalle: [] };
  if (!filas.length) return r;

  const cfg = await ajustes();
  let blog = false;
  for (const f of filas) {
    const marcar = (cambios: Record<string, unknown>) =>
      admin.from("social_variants").update({ ...cambios, updated_at: new Date().toISOString() }).eq("id", f.id).eq("status", "programado");

    if (ahora - new Date(f.scheduled_at).getTime() > MAX_RETRASO_MS) {
      await marcar({ status: "error", error: "No salió a su hora (más de 24 h de retraso). Vuelve a programarla." });
      r.errores++;
      continue;
    }
    if (f.channel === "blog") {
      await marcar({ status: "publicado", published_at: f.scheduled_at, error: null });
      r.publicadas++;
      blog = true;
      r.detalle.push(`blog ${f.id}`);
      continue;
    }
    if (!cfg.key) {
      r.sinClave = true;
      continue;
    }
    const res = await aUploadPost(f, cfg);
    if (res.ok) {
      await marcar({ status: "publicado", published_at: new Date().toISOString(), external_url: res.url, error: null });
      r.publicadas++;
      r.detalle.push(`${f.channel} ${res.url ?? f.id}`);
    } else {
      await marcar({ status: "error", error: res.error });
      r.errores++;
      r.detalle.push(`${f.channel} ERROR ${res.error}`);
    }
  }
  if (blog) {
    // Lo llama pg_cron desde fuera: el artículo tiene que verse ya, no en la siguiente visita.
    revalidateTag("blog-publicados", { expire: 0 });
    revalidatePath("/blog");
    revalidatePath("/blog/[slug]", "page");
    revalidatePath("/sitemap.xml");
  }
  return r;
}
