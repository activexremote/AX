// Narra challenges con ElevenLabs: un audio por subtítulo.
//
//   npm run challenges:voz -- <slug…>               → dice cuántos caracteres y créditos gasta
//   npm run challenges:voz -- <slug…> --aplicar     → genera lo que falta o cambió y lo sube
//   npm run challenges:voz -- <slug…> --aplicar --rehacer     → rehace todos
//   npm run challenges:voz -- <slug…> --aplicar --sin-subir   → genera y guarda, sin tocar el bucket
//
// Cada subtítulo es un clip (`<escena>-<n>.mp3`) en el bucket privado
// `challenge-voice` de Supabase; el reproductor los pide a
// /challenges/<slug>/voz/<clip>, que comprueba el acceso. La duración de
// cada clip queda en src/lib/challenges/voz/<slug>.json: con ella el
// reproductor estira el tramo del subtítulo si la voz necesita más tiempo,
// así nunca se corta ni se pisa. El manifiesto sólo se escribe cuando el
// challenge está completo: a medias no se publica.
//
// Todo lo generado se guarda en VOZ_CACHE (~/ax-voz-clips) con la huella de
// su texto, voz y modelo: si se corta (créditos, red), al repetir la orden
// sigue donde iba sin pagar nada dos veces. Sin --aplicar no gasta nada.
//
// La lectura de siglas, comandos y cifras está en lectura.mjs.
// Necesita ELEVENLABS_API_KEY en .env.local.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { lectura } from "./lectura.mjs";

for (const file of [".env.local", ".env"]) {
  if (!fs.existsSync(file)) continue;
  for (const line of fs.readFileSync(file, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const { videoFor } = await import("@/lib/challenges/videos/index.ts");

const slugs = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const flag = (f) => process.argv.includes(`--${f}`);
const aplicar = flag("aplicar");
const rehacer = flag("rehacer");
const subir = !flag("sin-subir");
const KEY = process.env.ELEVENLABS_API_KEY;
// La voz de todos los challenges: castellano peninsular.
const VOICE = "65VNM37FKjF8AQsaRvIu";
const MODEL = process.env.ELEVENLABS_MODEL ?? "eleven_v4";
const FORMATO = "mp3_44100_96";
const BUCKET = "challenge-voice";
const CACHE = process.env.VOZ_CACHE ?? path.join(os.homedir(), "ax-voz-clips");
const DIR = "src/lib/challenges/voz";
const EN_PARALELO = 3; // el límite de peticiones a la vez de la cuenta
const CREDITOS_POR_CARACTER = 0.4; // medido en la cabecera character-cost

if (!slugs.length || slugs.some((s) => !videoFor(s))) {
  console.error(`Uso: npm run challenges:voz -- <slug…> [--aplicar] [--rehacer] [--sin-subir]\nNo existe: ${slugs.filter((s) => !videoFor(s)).join(", ") || "—"}`);
  process.exit(1);
}
if (aplicar && !KEY) {
  console.error("Falta ELEVENLABS_API_KEY en .env.local.");
  process.exit(1);
}

const huella = (texto) => createHash("sha1").update(`${VOICE}|${MODEL}|${FORMATO}|${texto}`).digest("hex").slice(0, 16);
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const admin = aplicar && subir
  ? createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { autoRefreshToken: false, persistSession: false } })
  : null;

/** Duración real del mp3, con afinfo (macOS). */
function duracionMs(file) {
  const m = execFileSync("afinfo", [file], { encoding: "utf8" }).match(/estimated duration:\s*([\d.]+)/);
  if (!m) throw new Error(`Sin duración: ${file}`);
  return Math.round(Number(m[1]) * 1000);
}

/** Lanza fn sobre cada elemento, n a la vez. Al primer fallo no empieza más. */
async function enParalelo(items, n, fn) {
  let i = 0;
  let fallo = null;
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (i < items.length && !fallo) {
        const it = items[i++];
        try {
          await fn(it);
        } catch (e) {
          fallo ??= e;
        }
      }
    }),
  );
  if (fallo) throw fallo;
}

let conContexto = true;
let creditos = 0;

async function locuta(clip, antes, despues) {
  for (let intento = 0; ; intento++) {
    const contexto = conContexto;
    let r;
    let error;
    try {
      r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=${FORMATO}`, {
        method: "POST",
        headers: { "xi-api-key": KEY, "Content-Type": "application/json" },
        body: JSON.stringify({
          text: clip.texto,
          model_id: MODEL,
          language_code: "es",
          ...(contexto ? { previous_text: antes, next_text: despues } : {}),
        }),
        signal: AbortSignal.timeout(120_000),
      });
      if (r.ok) {
        const audio = Buffer.from(await r.arrayBuffer());
        creditos += Number(r.headers.get("character-cost") ?? 0);
        return audio;
      }
      error = `${r.status} ${(await r.text()).slice(0, 300)}`;
    } catch (e) {
      error = String(e);
    }
    // Algunos modelos no aceptan el contexto: se sigue sin él.
    if (r?.status === 400 && contexto && /previous_text|next_text/.test(error)) {
      conContexto = false;
      continue;
    }
    const pasajero = !r || r.status === 429 || r.status >= 500 || r.ok;
    if (!pasajero || intento >= 5) throw new Error(`${clip.key}: ${error}`);
    await espera(2000 * (intento + 1));
  }
}

async function sube(slug, clip) {
  for (let intento = 0; ; intento++) {
    const { error } = await admin.storage
      .from(BUCKET)
      .upload(`${slug}/${clip.key}.mp3`, fs.readFileSync(clip.file), { contentType: "audio/mpeg", upsert: true });
    if (!error) return;
    if (intento >= 4) throw new Error(`${clip.key}: subida: ${error.message}`);
    await espera(1500 * (intento + 1));
  }
}

/** El índice que importa el reproductor. */
function escribeIndice() {
  const hechos = fs.readdirSync(DIR).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).sort();
  const ident = (s) => "V_" + s.replace(/-/g, "_").toUpperCase();
  fs.writeFileSync(
    path.join(DIR, "index.ts"),
    `// Generado por scripts/challenges/voz.mjs. No editar a mano.\n` +
      `// Duración (ms) de cada clip de narración, por challenge.\n` +
      hechos.map((s) => `import ${ident(s)} from "./${s}.json";`).join("\n") +
      `\n\nexport type VozClip = { ms: number; h: string };\nexport type Voz = { voice: string; model: string; clips: Record<string, VozClip> };\n\n` +
      `export const VOZ: Record<string, Voz> = {\n${hechos.map((s) => `  "${s}": ${ident(s)},`).join("\n")}\n};\n`,
  );
}

let total = 0;
for (const slug of slugs) {
  const dir = path.join(CACHE, slug);
  const clips = videoFor(slug).scenes.flatMap((s) =>
    s.captions.map(([, t], i) => {
      const key = `${s.id}-${i}`;
      const texto = lectura(t);
      const h = huella(texto);
      return { key, texto, h, file: path.join(dir, `${key}.${h}.mp3`) };
    }),
  );
  const pendientes = clips.filter((c) => rehacer || !fs.existsSync(c.file));
  const chars = pendientes.reduce((n, c) => n + c.texto.length, 0);
  total += chars;
  console.log(`${slug}: ${clips.length} clips, ${pendientes.length} por generar, ${chars} caracteres (≈ ${Math.ceil(chars * CREDITOS_POR_CARACTER)} créditos).`);
  if (!aplicar) continue;

  fs.mkdirSync(dir, { recursive: true });
  try {
    await enParalelo(pendientes, EN_PARALELO, async (c) => {
      const i = clips.indexOf(c);
      const audio = await locuta(c, clips[i - 1]?.texto, clips[i + 1]?.texto);
      fs.writeFileSync(`${c.file}.tmp`, audio);
      fs.renameSync(`${c.file}.tmp`, c.file);
    });
    if (subir) await enParalelo(clips, 6, (c) => sube(slug, c));
  } catch (e) {
    console.error(`✗ ${slug} · ${e.message}\nCréditos gastados: ${creditos}. Repite la orden para seguir donde iba.`);
    process.exit(1);
  }
  const manifiesto = { voice: VOICE, model: MODEL, clips: Object.fromEntries(clips.map((c) => [c.key, { ms: duracionMs(c.file), h: c.h }])) };
  fs.writeFileSync(path.join(DIR, `${slug}.json`), JSON.stringify(manifiesto, null, 2) + "\n");
  escribeIndice();
  console.log(`✓ ${slug} · ${creditos} créditos hasta ahora`);
}
console.log(aplicar ? `Listo: ${slugs.length} challenges, ${creditos} créditos.` : `Total: ${total} caracteres. Sin --aplicar no se genera nada.`);
