import { getMyChallenges, viaFor } from "@/lib/challenges/access";
import { challengeBySlug, isAvailable } from "@/lib/challenges/catalog";
import { VOZ } from "@/lib/challenges/voz";
import { videoFor } from "@/lib/challenges/videos";
import { chapterStarts, timeline } from "@/lib/challenges/videos/types";
import { createAdminClient } from "@/lib/supabase/admin";

// Un clip de la narración de un challenge (scripts/challenges/voz.mjs).
// Los del primer capítulo son de la vista previa y los oye cualquiera; el
// resto, sólo quien tiene el challenge. Se responde con un enlace firmado
// al bucket privado, que caduca en una hora.

const BUCKET = "challenge-voice";

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string; clip: string }> }) {
  const { slug, clip } = await params;
  const key = clip.replace(/\.mp3$/, "");
  const ch = challengeBySlug(slug);
  const video = videoFor(slug);
  if (!ch || !isAvailable(ch) || !video || !VOZ[slug]?.clips[key]) return new Response("Not found", { status: 404 });

  const sceneId = key.replace(/-\d+$/, "");
  const scene = timeline(video).find((s) => s.id === sceneId);
  if (!scene) return new Response("Not found", { status: 404 });
  const preview = scene.start < (chapterStarts(video)[0]?.end ?? 0);
  if (!preview) {
    const mine = await getMyChallenges();
    if (!mine.signedIn) return new Response("Unauthorized", { status: 401 });
    if (!viaFor(mine, slug)) return new Response("Forbidden", { status: 403 });
  }

  const { data, error } = await createAdminClient().storage.from(BUCKET).createSignedUrl(`${slug}/${key}.mp3`, 3600);
  if (error || !data) return new Response("Not found", { status: 404 });
  return new Response(null, { status: 302, headers: { Location: data.signedUrl, "Cache-Control": "private, max-age=1800" } });
}
