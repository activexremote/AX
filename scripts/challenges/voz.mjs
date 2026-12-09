// Narra un challenge con ElevenLabs: un audio por subtítulo.
//
//   npm run challenges:voz -- <slug>               → dice cuántos caracteres y créditos gasta
//   npm run challenges:voz -- <slug> --aplicar     → genera lo que falta o cambió y lo sube
//   npm run challenges:voz -- <slug> --aplicar --rehacer   → rehace todos
//
// Cada subtítulo es un clip (`<escena>-<n>.mp3`) en el bucket privado
// `challenge-voice` de Supabase; el reproductor los pide a
// /challenges/<slug>/voz/<clip>, que comprueba el acceso. La duración de
// cada clip queda en src/lib/challenges/voz/<slug>.json: con ella el
// reproductor estira el tramo del subtítulo si la voz necesita más tiempo,
// así nunca se corta ni se pisa.
//
// Sólo rehace los clips cuyo texto, voz o modelo cambiaron (huella en el
// manifiesto). Sin --aplicar no gasta nada.
//
// Necesita ELEVENLABS_API_KEY en .env.local, y la voz: la del challenge en
// VOCES o, si no tiene, ELEVENLABS_VOICE_ID.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

for (const file of [".env.local", ".env"]) {
  if (!fs.existsSync(file)) continue;
  for (const line of fs.readFileSync(file, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const { videoFor } = await import("@/lib/challenges/videos/index.ts");

const slug = process.argv[2];
const aplicar = process.argv.includes("--aplicar");
const rehacer = process.argv.includes("--rehacer");
const KEY = process.env.ELEVENLABS_API_KEY;
// Voz propia de algunos challenges (si no, la de .env.local).
const VOCES = {
  "whatsapp-ia": "cfW1oSxRwpFZVHzLbThp", // «Oriol cast», castellano peninsular
};
const VOICE = VOCES[slug] ?? process.env.ELEVENLABS_VOICE_ID;
const MODEL = process.env.ELEVENLABS_MODEL ?? "eleven_v4";
const FORMATO = "mp3_44100_96";
const BUCKET = "challenge-voice";

const video = slug ? videoFor(slug) : null;
if (!video) {
  console.error("Uso: npm run challenges:voz -- <slug> [--aplicar] [--rehacer]");
  process.exit(1);
}
if (!KEY || !VOICE) {
  console.error("Faltan ELEVENLABS_API_KEY o ELEVENLABS_VOICE_ID en .env.local.");
  process.exit(1);
}

// ── Cómo se lee ───────────────────────────────────────────
// El subtítulo se queda como está; lo que se le manda a la voz se adapta
// para que siglas, marcas y símbolos suenen como los diría una persona.
const LECTURA = [
  [/\b45 MIN CHALLENGES\b/g, "challenges de cuarenta y cinco minutos"],
  [/\b45 MIN CHALLENGE\b/g, "challenge de cuarenta y cinco minutos"],
  [/\bversión PRO\b/g, "versión pro"],
  [/\bLTV sobre CAC\b/g, "ele te uve sobre cac"],
  [/\butm_source\b/g, "utm source"],
  [/\bigual a dm\b/g, "igual a de eme"],
  [/\bF5Bot\b/g, "Efe cinco Bot"],
  [/\bCAMBIA:/g, "«cambia»"],
  [/\bRGPD\b/g, "erre ge pe de"],
  // whatsapp-ia
  [/\bgpt-6\.1-terra\b/g, "ge pe te seis punto uno Terra"],
  [/\bn8n\b/g, "ene ocho ene"],
  [/\bHMAC SHA-256\b/g, "hache mac sha doscientos cincuenta y seis"],
  [/\bIPv6\b/g, "IP versión seis"],
  [/\bIPv4\b/g, "IP versión cuatro"],
  [/\bSQL\b/g, "ese cu ele"],
  [/\bJSON\b/g, "yeison"],
  [/\bURL\b/g, "u erre ele"],
  [/\bALB-10482\b/g, "a ele be, uno cero cuatro ocho dos"],
  [/\b131047\b/g, "uno tres uno cero cuatro siete"],
  [/\b0,0166 euros\b/g, "cero coma cero uno seis seis euros"],
  [/\b360dialog\b/g, "trescientos sesenta dialog"],
  [/\bBAJA, STOP\b/g, "baja, stop"],
  [/\bGET\b/g, "get"],
  [/\b(\w+)_(\w+)\b/g, "$1 $2"],
  [/^…\s*/, ""],
];
const lectura = (t) => LECTURA.reduce((s, [re, by]) => s.replace(re, by), t).trim();

const clips = video.scenes.flatMap((s) => s.captions.map(([, text], i) => ({ key: `${s.id}-${i}`, text })));
const huella = (t) => createHash("sha1").update(`${VOICE}|${MODEL}|${FORMATO}|${lectura(t)}`).digest("hex").slice(0, 16);

const dir = path.join("src/lib/challenges/voz");
const manPath = path.join(dir, `${slug}.json`);
const previo = fs.existsSync(manPath) ? JSON.parse(fs.readFileSync(manPath, "utf8")) : { clips: {} };
const pendientes = clips.filter((c) => rehacer || previo.clips?.[c.key]?.h !== huella(c.text));
const chars = pendientes.reduce((n, c) => n + lectura(c.text).length, 0);

console.log(`${slug}: ${clips.length} clips, ${pendientes.length} por generar, ${chars} caracteres (≈ ${chars} créditos con ${MODEL}).`);
if (!aplicar) {
  console.log("Sin --aplicar no se genera nada.");
  process.exit(0);
}

const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});
const { data: buckets } = await admin.storage.listBuckets();
if (!buckets?.some((b) => b.id === BUCKET)) {
  const { error } = await admin.storage.createBucket(BUCKET, { public: false });
  if (error) throw new Error(`No se pudo crear el bucket: ${error.message}`);
}

/** Duración real del mp3, con afinfo (macOS). */
function duracionMs(file) {
  const out = execFileSync("afinfo", [file], { encoding: "utf8" });
  const m = out.match(/estimated duration:\s*([\d.]+)/);
  if (!m) throw new Error(`Sin duración: ${file}`);
  return Math.round(Number(m[1]) * 1000);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `voz-${slug}-`));
const manifiesto = { voice: VOICE, model: MODEL, clips: { ...(previo.clips ?? {}) } };
const idx = new Map(clips.map((c, i) => [c.key, i]));

for (const c of pendientes) {
  const i = idx.get(c.key);
  const body = {
    text: lectura(c.text),
    model_id: MODEL,
    language_code: "es",
    previous_text: i > 0 ? lectura(clips[i - 1].text) : undefined,
    next_text: i < clips.length - 1 ? lectura(clips[i + 1].text) : undefined,
  };
  let r;
  for (let intento = 0; intento < 3; intento++) {
    r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=${FORMATO}`, {
      method: "POST",
      headers: { "xi-api-key": KEY, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    // Algunos modelos no aceptan el contexto: se reintenta sin él.
    if (r.status === 400 && (body.previous_text || body.next_text)) {
      delete body.previous_text;
      delete body.next_text;
      continue;
    }
    if (r.status !== 429 && r.status < 500) break;
    await new Promise((res) => setTimeout(res, 2000 * (intento + 1)));
  }
  if (!r.ok) {
    console.error(`✗ ${c.key}: ${r.status} ${(await r.text()).slice(0, 300)}`);
    process.exit(1);
  }
  const file = path.join(tmp, `${c.key}.mp3`);
  fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
  const ms = duracionMs(file);
  const { error } = await admin.storage.from(BUCKET).upload(`${slug}/${c.key}.mp3`, fs.readFileSync(file), { contentType: "audio/mpeg", upsert: true });
  if (error) {
    console.error(`✗ ${c.key}: subida: ${error.message}`);
    process.exit(1);
  }
  manifiesto.clips[c.key] = { ms, h: huella(c.text) };
  console.log(`✓ ${c.key} · ${ms} ms`);
}

// Fuera los clips de subtítulos que ya no existen.
for (const k of Object.keys(manifiesto.clips)) if (!idx.has(k)) delete manifiesto.clips[k];
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(manPath, JSON.stringify(manifiesto, null, 2) + "\n");

// El índice que importa el reproductor.
const slugs = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).sort();
const ident = (s) => "V_" + s.replace(/-/g, "_").toUpperCase();
fs.writeFileSync(
  path.join(dir, "index.ts"),
  `// Generado por scripts/challenges/voz.mjs. No editar a mano.\n` +
    `// Duración (ms) de cada clip de narración, por challenge.\n` +
    slugs.map((s) => `import ${ident(s)} from "./${s}.json";`).join("\n") +
    `\n\nexport type VozClip = { ms: number; h: string };\nexport type Voz = { voice: string; model: string; clips: Record<string, VozClip> };\n\n` +
    `export const VOZ: Record<string, Voz> = {\n${slugs.map((s) => `  "${s}": ${ident(s)},`).join("\n")}\n};\n`,
);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Listo: ${manPath}`);
