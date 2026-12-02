import { readFile } from "node:fs/promises";
import path from "node:path";

import { getMyChallenges, viaFor } from "@/lib/challenges/access";
import { challengeBySlug, isAvailable } from "@/lib/challenges/catalog";
import { proFor } from "@/lib/challenges/videos";

// Los descargables de un challenge (hojas de cálculo, plantillas web,
// frameworks…). Viven en private/challenges/<slug>/, fuera de public/: sólo
// los baja quien tiene el challenge. Sólo se sirven los archivos que el
// módulo declara en PRO.files, nunca una ruta que llegue en la URL.

const TYPES: Record<string, string> = {
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ".pdf": "application/pdf",
  ".zip": "application/zip",
  ".csv": "text/csv; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string; file: string }> }) {
  const { slug, file } = await params;
  const ch = challengeBySlug(slug);
  if (!ch || !isAvailable(ch)) return new Response("Not found", { status: 404 });

  const mine = await getMyChallenges();
  if (!mine.signedIn) return new Response("Unauthorized", { status: 401 });
  if (!viaFor(mine, slug)) return new Response("Forbidden", { status: 403 });

  const entry = proFor(slug)?.files.find((f) => f.file === file);
  if (!entry) return new Response("Not found", { status: 404 });

  const ext = path.extname(entry.file).toLowerCase();
  const data = await readFile(path.join(process.cwd(), "private/challenges", slug, entry.file));
  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": TYPES[ext] ?? "application/octet-stream",
      "Content-Disposition": `attachment; filename="${entry.file}"`,
      "Cache-Control": "private, max-age=300",
    },
  });
}
