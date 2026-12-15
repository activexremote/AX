import "server-only";

import { unstable_cache } from "next/cache";

import type { Article } from "@/app/blog/types";
import { ALL_ARTICLES, getArticle } from "@/app/blog/registry";
import { articuloDesdeBlog, parseBlog } from "@/lib/social/blog";
import { diaMadrid } from "@/lib/social/calendario";
import { createAdminClient } from "@/lib/supabase/admin";
import type { SocialImage } from "@/lib/supabase/types";

// ══════════════════════════════════════════════════════════
//  Los artículos del panel de publicaciones que ya han salido
//
//  El blog tiene dos fuentes: los artículos escritos en código (registry.ts)
//  y los del panel de publicaciones con el canal Blog «Publicada». Éstos los
//  marca el publicador (lib/social/publicar.ts) a su hora. Si un slug está en
//  los dos sitios, gana el de código.
// ══════════════════════════════════════════════════════════

const leer = unstable_cache(
  async (): Promise<Article[]> => {
    const { data } = await createAdminClient()
      .from("social_variants")
      .select("body, published_at, social_posts(language, images)")
      .eq("channel", "blog")
      .eq("status", "publicado")
      .order("published_at", { ascending: false })
      .limit(500);
    const codigo = new Set(ALL_ARTICLES.map((a) => a.slug));
    const out: Article[] = [];
    for (const v of data ?? []) {
      const post = v.social_posts as unknown as { language: "es" | "en"; images: SocialImage[] } | null;
      const b = parseBlog(v.body);
      if (!b.slug || !b.title || codigo.has(b.slug) || out.some((a) => a.slug === b.slug)) continue;
      out.push(
        articuloDesdeBlog(b, {
          locale: post?.language ?? "es",
          fecha: diaMadrid(new Date((v.published_at as string) ?? Date.now())),
          hero: post?.images?.[0] ?? null,
        }),
      );
    }
    return out;
  },
  ["blog-publicados"],
  { revalidate: 600, tags: ["blog-publicados"] },
);

export async function articulosPublicados(): Promise<Article[]> {
  try {
    return await leer();
  } catch {
    return [];
  }
}

/** Un artículo, venga de código o del panel. */
export async function articuloPorSlug(slug: string): Promise<Article | undefined> {
  return getArticle(slug) ?? (await articulosPublicados()).find((a) => a.slug === slug);
}
