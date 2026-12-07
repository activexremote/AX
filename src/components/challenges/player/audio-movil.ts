// ══════════════════════════════════════════════════════════
//  Sonido en el iPhone
//
//  Safari en iOS sólo deja sonar un <audio> que ya ha sonado una vez dentro
//  de un toque del usuario. La entradilla, el anuncio y la voz del vídeo
//  arrancan segundos después del toque (con temporizadores), así que en el
//  iPhone se quedaban mudos. Al tocar «play» se «bendicen» unos cuantos
//  elementos con un silencio y luego se reparten a quien vaya a sonar.
// ══════════════════════════════════════════════════════════

const pool: HTMLAudioElement[] = [];
let silencio = "";

/** Un WAV de 0,1 s de silencio, creado en el navegador. */
function silencioUrl() {
  if (silencio) return silencio;
  const n = 800;
  const b = new ArrayBuffer(44 + n);
  const v = new DataView(b);
  const s = (o: number, t: string) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  s(0, "RIFF");
  v.setUint32(4, 36 + n, true);
  s(8, "WAVE");
  s(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, 8000, true);
  v.setUint32(28, 8000, true);
  v.setUint16(32, 1, true);
  v.setUint16(34, 8, true);
  s(36, "data");
  v.setUint32(40, n, true);
  for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
  silencio = URL.createObjectURL(new Blob([b], { type: "audio/wav" }));
  return silencio;
}

/** Llamar dentro del toque (onClick): deja listos `n` elementos de audio. */
export function desbloquearAudio(n = 16) {
  if (typeof window === "undefined") return;
  const src = silencioUrl();
  while (pool.length < n) {
    const a = new Audio();
    a.src = src;
    const p = a.play();
    if (p) p.then(() => a.pause()).catch(() => {});
    pool.push(a);
  }
}

/** Un elemento de audio ya desbloqueado si lo hay (si no, uno nuevo). */
export function audioListo(src?: string): HTMLAudioElement {
  const a = pool.shift() ?? new Audio();
  a.pause();
  a.muted = false;
  a.volume = 1;
  if (src) a.src = src;
  return a;
}
