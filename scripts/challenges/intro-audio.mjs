// Voces de la entradilla de los vídeos (ElevenLabs).
//   node --env-file=.env.local scripts/challenges/intro-audio.mjs
// La foley (riser, brillo, impacto, aire, cola) se sintetiza con ffmpeg: ver
// el bloque «foley» de abajo, que se ejecuta con el ffmpeg del proyecto.
import { writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";

const KEY = process.env.ELEVENLABS_API_KEY;
if (!KEY) throw new Error("Falta ELEVENLABS_API_KEY");
const OUT = "public/audio/intro";
const VOCES = [
  // Christopher - Smooth, Deep and Engaging
  ["marca", "SSfU0eLfP3qeuR4j2bwD", "Active X Remote.", { stability: 0.55, similarity_boost: 0.85, style: 0.45, use_speaker_boost: true }],
  // Allison - Inviting and Velvety (británica)
  ["claim", "Se2Vw1WbHmGbBbyWTuu4", "The Remote Business School.", { stability: 0.5, similarity_boost: 0.85, style: 0.35, use_speaker_boost: true }],
];
for (const [nombre, voz, texto, ajustes] of VOCES) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voz}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": KEY, "content-type": "application/json" },
    body: JSON.stringify({ text: texto, model_id: "eleven_multilingual_v2", language_code: "en", voice_settings: ajustes }),
  });
  if (!r.ok) throw new Error(`${nombre}: ${r.status} ${(await r.text()).slice(0, 200)}`);
  await writeFile(`${OUT}/${nombre}.mp3`, Buffer.from(await r.arrayBuffer()));
  console.log("ok", nombre);
}

// ── Foley: una sola pista de 6,4 s, alineada con la animación ──
//  0,0–1,9 riser grave que sube · 0,4–1,9 brillo del trazo · 1,95 impacto
//  2,0 aire (barrido de luz) · 2,1–6,4 cola de acorde con reverberación.
const FF = "node_modules/ffmpeg-static/ffmpeg";
const expr = [
  // riser: seno que sube de 40 a 110 Hz con ruido filtrado creciendo
  "0.35*sin(2*PI*(40*t+18*t*t))*min(t/1.9,1)*lt(t,1.95)",
  "0.10*(random(0)*2-1)*pow(min(t/1.9,1),3)*lt(t,1.95)",
  // brillo: campanillas agudas que acompañan el trazo
  "0.05*sin(2*PI*2637*t)*(0.5+0.5*sin(2*PI*9*t))*gte(t,0.4)*lt(t,1.9)",
  "0.04*sin(2*PI*3520*t)*(0.5+0.5*sin(2*PI*13*t))*gte(t,0.8)*lt(t,1.9)",
  // impacto: golpe sub + chasquido
  "0.9*sin(2*PI*(58-25*(t-1.95))*(t-1.95))*exp(-3.2*(t-1.95))*gte(t,1.95)",
  "0.35*(random(1)*2-1)*exp(-30*(t-1.95))*gte(t,1.95)",
  // aire del barrido de luz
  "0.18*(random(2)*2-1)*pow(sin(PI*min(max((t-2.0)/0.9,0),1)),2)",
  // cola: acorde (Re mayor 9) que se abre
  "0.06*(sin(2*PI*146.83*t)+sin(2*PI*220*t)+sin(2*PI*293.66*t)+sin(2*PI*369.99*t)+0.7*sin(2*PI*659.25*t))*gte(t,2.0)*min((t-2.0)/0.4,1)*exp(-0.35*(t-2.0))",
].join("+");
execFileSync(FF, ["-y", "-loglevel", "error", "-f", "lavfi", "-i", `aevalsrc='${expr}':s=44100:d=6.4`, "-af", "lowpass=f=9000,aecho=0.8:0.75:120|260:0.35|0.22,afade=t=out:st=5.4:d=1,volume=1.2", "-ac", "2", "-b:a", "160k", `${OUT}/foley.mp3`]);
console.log("ok foley");
