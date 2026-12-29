// Genera la voz y los efectos de los anuncios del reproductor (ElevenLabs).
//   node --env-file=.env.local scripts/challenges/anuncios-audio.mjs [solo-esto]
// Salida: public/audio/anuncios/*.mp3. Se suben al repo: no se generan en
// cada visita.
import { writeFile } from "node:fs/promises";

const KEY = process.env.ELEVENLABS_API_KEY;
if (!KEY) throw new Error("Falta ELEVENLABS_API_KEY");
// Lydia - Warm, Energetic and Confident (biblioteca, español de España).
const VOZ = process.env.ANUNCIOS_VOICE_ID ?? "SDVJaMLoJa7wc3s2sn7d";
const MODEL = process.env.ELEVENLABS_MODEL ?? "eleven_multilingual_v2";
const OUT = "public/audio/anuncios";

const VOCES = {
  "pre-1-es": "¿Y después de este challenge? Imagina el programa completo.",
  "pre-2-es": "Remote Founder, para construir un negocio que vende fuera. Remote Professional, para conseguir tu empleo remoto internacional. Con clases en directo cada semana.",
  "pre-3-es": "Empieza el veinticinco de enero. Mira el programa y elige tu camino.",
  "fin-es": "¡Challenge terminado! ¿Conoces a alguien a quien le serviría tanto como a ti? Compártelo con tu enlace y llévate el veinte por ciento de su compra.",
  "pre-1-en": "And after this challenge? Imagine the full programme.",
  "pre-2-en": "Remote Founder, to build a business that sells abroad. Remote Professional, to land your international remote job. With live classes every week.",
  "pre-3-en": "It starts on January twenty-fifth. See the programme and choose your path.",
  "fin-en": "Challenge complete! Know someone it would help as much as it helped you? Share it with your link and get twenty percent of their purchase.",
};

const EFECTOS = {
  "sfx-intro": ["Cinematic deep bass impact with a rising shimmer, premium tech brand logo reveal", 2.5],
  "sfx-whoosh": ["Smooth airy whoosh transition, modern UI, clean", 1],
  "sfx-pop": ["Soft elegant UI pop notification sound, glassy", 0.7],
  "sfx-fin": ["Bright success chime with gentle sparkle, celebratory but elegant", 2],
  "musica-pre": ["Inspiring modern cinematic corporate background music, soft pulsing synth and light percussion, premium, no vocals", 15],
  "musica-fin": ["Warm uplifting ambient background music with soft piano and shimmering pads, no vocals", 9],
};

async function guardar(nombre, res) {
  if (!res.ok) throw new Error(`${nombre}: ${res.status} ${(await res.text()).slice(0, 300)}`);
  await writeFile(`${OUT}/${nombre}.mp3`, Buffer.from(await res.arrayBuffer()));
  console.log("ok", nombre);
}

const solo = process.argv[2];
for (const [nombre, texto] of Object.entries(VOCES)) {
  if (solo && !nombre.startsWith(solo)) continue;
  await guardar(
    nombre,
    await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOZ}?output_format=mp3_44100_128`, {
      method: "POST",
      headers: { "xi-api-key": KEY, "content-type": "application/json" },
      body: JSON.stringify({
        text: texto,
        model_id: MODEL,
        language_code: nombre.endsWith("-en") ? "en" : "es",
        voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true },
      }),
    }),
  );
}
for (const [nombre, [texto, dur]] of Object.entries(EFECTOS)) {
  if (solo && !nombre.startsWith(solo)) continue;
  await guardar(
    nombre,
    await fetch("https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128", {
      method: "POST",
      headers: { "xi-api-key": KEY, "content-type": "application/json" },
      body: JSON.stringify({ text: texto, duration_seconds: dur, prompt_influence: 0.5 }),
    }),
  );
}
