import "server-only";

import satori from "satori";
import sharp from "sharp";

import { dibujoEn, escenaArte, ESCENA, puntosTrazado, recorte, type Encuadre, type Texto } from "@/lib/banners/arte";
import { fuentes } from "@/lib/banners/render";

// ══════════════════════════════════════════════════════════
//  La animación del challenge, pintada en el servidor
//
//  La escena es un SVG (arte.tsx). Para la pieza y el MP4 hace falta en
//  píxeles, y quien la pinta (sharp) no tiene fuentes en el servidor: los
//  pocos textos del dibujo («?», «OKR», «$»…) se cambian por su silueta,
//  sacada con Satori de la misma Inter que usa la pieza. Cada texto se
//  calcula una vez y se guarda.
// ══════════════════════════════════════════════════════════

type Silueta = { paths: string; x0: number; x1: number; base: number };

const siluetas = new Map<string, Promise<Silueta | null>>();

async function silueta(texto: string, size: number, weight: number, fill: string): Promise<Silueta | null> {
  const fonts = await fuentes();
  const peso = weight >= 800 ? 800 : weight >= 600 ? 700 : 500;
  const svg = await satori(
    <div style={{ display: "flex", fontFamily: "Inter", fontSize: size, fontWeight: peso, color: fill, lineHeight: 1 }}>
      <span>{texto}</span>
      <span style={{ marginLeft: size }}>H</span>
    </div>,
    { width: Math.ceil(size * (texto.length + 4)), height: Math.ceil(size * 1.6), fonts },
  );
  const paths = [...svg.matchAll(/<path[^>]*\/>/g)].map((m) => m[0]);
  if (paths.length < 2) return null;
  // La última silueta es la «H» de referencia: su pie es la línea base.
  const caja = (p: string) => {
    const pts = puntosTrazado(/\sd="([^"]+)"/.exec(p)?.[1] ?? "");
    return pts.length ? [Math.min(...pts.map((q) => q[0])), Math.max(...pts.map((q) => q[0])), Math.max(...pts.map((q) => q[1]))] : null;
  };
  const h = caja(paths[paths.length - 1]);
  const cajas = paths.slice(0, -1).map(caja).filter((c): c is number[] => Boolean(c));
  if (!h || !cajas.length) return null;
  return {
    paths: paths.slice(0, -1).join(""),
    x0: Math.min(...cajas.map((c) => c[0])),
    x1: Math.max(...cajas.map((c) => c[1])),
    base: h[2],
  };
}

/** Las siluetas de los textos de una escena, ya calculadas, y el sustituto para aSvg. */
async function textosDe(slug: string): Promise<Texto> {
  const pedidos: Parameters<Texto>[0][] = [];
  escenaArte(slug, {
    t: null,
    texto: (t) => {
      pedidos.push(t);
      return null;
    },
  });
  const listas = new Map<string, Silueta | null>();
  await Promise.all(
    pedidos.map(async (p) => {
      const k = `${p.texto}|${p.size}|${p.weight}|${p.fill}`;
      if (!siluetas.has(k)) siluetas.set(k, silueta(p.texto, p.size, p.weight, p.fill).catch(() => null));
      listas.set(k, await siluetas.get(k)!);
    }),
  );
  return (t) => {
    const s = listas.get(`${t.texto}|${t.size}|${t.weight}|${t.fill}`);
    if (!s) return "";
    const ancho = s.x1 - s.x0;
    const x = t.anchor === "middle" ? t.x - ancho / 2 : t.anchor === "end" ? t.x - ancho : t.x;
    return `<g transform="translate(${(x - s.x0).toFixed(2)} ${(t.y - s.base).toFixed(2)})">${s.paths}</g>`;
  };
}

const textosCache = new Map<string, Promise<Texto>>();
const textos = (slug: string) => {
  let p = textosCache.get(slug);
  if (!p) {
    p = textosDe(slug);
    textosCache.set(slug, p);
  }
  return p;
};

/** La escena en PNG (la pose, a tamaño de foto): la imagen de la pieza. */
export async function pngArte(slug: string, encuadre: Encuadre = "centro"): Promise<Buffer> {
  const svg = escenaArte(slug, { t: null, encuadre, texto: await textos(slug) });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 8 }).toBuffer();
}

export async function imagenArte(slug: string, encuadre: Encuadre = "centro"): Promise<string> {
  return `data:image/png;base64,${(await pngArte(slug, encuadre)).toString("base64")}`;
}

/**
 * La animación lista para el vídeo, al tamaño de la caja de la foto. El fondo
 * no se mueve: se pinta una vez. En cada fotograma sólo se pinta el dibujo
 * (transparente, y sólo su zona) y se funde encima.
 */
export async function videoArte(slug: string, w: number, h: number, encuadre: Encuadre = "centro") {
  const DIBUJO = dibujoEn(encuadre);
  const texto = await textos(slug);
  const caja = { w, h };
  const base = recorte(caja);
  const escala = w / base[2];
  const crudo = async (svg: string, canales: 3 | 4) => {
    let img = sharp(Buffer.from(svg));
    img = canales === 3 ? img.flatten({ background: "#07060D" }).removeAlpha() : img.ensureAlpha();
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
    return { px: new Uint8Array(data.buffer, data.byteOffset, data.length), w: info.width, h: info.height };
  };
  const fondo = (await crudo(escenaArte(slug, { t: null, caja, capa: "fondo", encuadre }), 3)).px;

  // La zona del dibujo, con margen para lo que se sale al moverse, dentro del recorte.
  const m = 44 * DIBUJO.k;
  const x0 = Math.max(base[0], DIBUJO.x - m);
  const y0 = Math.max(base[1], DIBUJO.y - m);
  const x1 = Math.min(base[0] + base[2], DIBUJO.x + DIBUJO.w + m);
  const y1 = Math.min(base[1] + base[3], DIBUJO.y + DIBUJO.h + m);
  // En píxeles, enteros: la vista se ajusta a ellos para que no haya medio píxel de desfase.
  const px0 = Math.floor((x0 - base[0]) * escala);
  const py0 = Math.floor((y0 - base[1]) * escala);
  const pw = Math.min(w - px0, Math.ceil((x1 - x0) * escala));
  const ph = Math.min(h - py0, Math.ceil((y1 - y0) * escala));
  const vista: [number, number, number, number] = [base[0] + px0 / escala, base[1] + py0 / escala, pw / escala, ph / escala];

  return {
    fondo,
    async fotograma(t: number): Promise<Uint8Array> {
      const d = await crudo(escenaArte(slug, { t, caja, vista, capa: "dibujo", texto, encuadre }), 4);
      const out = new Uint8Array(fondo);
      const cw = Math.min(d.w, pw);
      const ch = Math.min(d.h, ph);
      for (let y = 0; y < ch; y++) {
        let q = y * d.w * 4;
        let k = ((py0 + y) * w + px0) * 3;
        for (let x = 0; x < cw; x++, q += 4, k += 3) {
          const a = d.px[q + 3];
          if (a === 0) continue;
          if (a === 255) {
            out[k] = d.px[q];
            out[k + 1] = d.px[q + 1];
            out[k + 2] = d.px[q + 2];
            continue;
          }
          const r = 255 - a;
          out[k] = (d.px[q] * a + out[k] * r + 127) / 255;
          out[k + 1] = (d.px[q + 1] * a + out[k + 1] * r + 127) / 255;
          out[k + 2] = (d.px[q + 2] * a + out[k + 2] * r + 127) / 255;
        }
      }
      return out;
    },
  };
}

export { ESCENA };
