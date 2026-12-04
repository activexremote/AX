"use client";

import { useEffect, useRef, useState } from "react";

import { BotonSonido, useSonido } from "@/components/challenges/player/anuncios";

// ══════════════════════════════════════════════════════════
//  La entradilla de los vídeos: la marca, 6,4 s
//
//  Negro, polvo en suspensión y dos haces de luz. El ΔX se dibuja con un
//  trazo de oro, encaja con un golpe (onda y destello), un barrido de luz lo
//  recorre y entra ACTIVEXREMOTE letra a letra; debajo, THE REMOTE BUSINESS
//  SCHOOL. Voz de hombre para la marca y de mujer para el lema (ElevenLabs,
//  public/audio/intro); la foley va sincronizada en una sola pista.
// ══════════════════════════════════════════════════════════

const DURACION = 6_400;
const MARCA = "ACTIVEXREMOTE";
const A = (f: string) => `/audio/intro/${f}.mp3`;

export function Entradilla({ en, onDone }: { en: boolean; onDone: () => void }) {
  const fin = useRef(false);
  const [saliendo, setSaliendo] = useState(false);
  const [mudo, setMudo] = useSonido([
    { at: 0, src: A("foley"), vol: 0.9 },
    { at: 2_250, src: A("marca"), vol: 1 },
    { at: 3_750, src: A("claim"), vol: 0.95 },
  ]);
  const cerrar = () => {
    if (fin.current) return;
    fin.current = true;
    onDone();
  };
  useEffect(() => {
    const a = setTimeout(() => setSaliendo(true), DURACION - 700);
    const b = setTimeout(cerrar, DURACION);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`axr-ad axr-intro${saliendo ? " is-out" : ""}`} onClick={(e) => e.stopPropagation()} role="img" aria-label="ActiveXRemote · The Remote Business School">
      <div className="axr-intro__beams" aria-hidden>
        <i />
        <i />
      </div>
      <div className="axr-intro__dust" aria-hidden>
        {Array.from({ length: 34 }, (_, i) => (
          <i
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 61) % 100}%`,
              animationDelay: `${-(i % 9) * 0.7}s`,
              animationDuration: `${6 + (i % 5)}s`,
              opacity: 0.25 + (i % 4) * 0.12,
            }}
          />
        ))}
      </div>

      <div className="axr-intro__cam">
        <span className="axr-intro__ring" aria-hidden />
        <span className="axr-intro__flash" aria-hidden />
        <svg className="axr-intro__logo" viewBox="0 0 46 28" aria-hidden>
          <defs>
            <linearGradient id="axr-intro-oro" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff4d6" />
              <stop offset="0.45" stopColor="#e3c27a" />
              <stop offset="1" stopColor="#a87a32" />
            </linearGradient>
          </defs>
          <path className="is-a" d="M11 2 L20 26 L2 26 Z" pathLength={1} />
          <path className="is-x1" d="M26 2 L44 2 L35 14 Z" pathLength={1} />
          <path className="is-x2" d="M26 26 L44 26 L35 14 Z" pathLength={1} />
        </svg>
        <div className="axr-intro__word" aria-hidden>
          {MARCA.split("").map((l, i) => (
            <span key={i} style={{ animationDelay: `${2.2 + i * 0.045}s` }} className={i >= 7 ? "is-remote" : ""}>
              {l}
            </span>
          ))}
        </div>
        <div className="axr-intro__claim" aria-hidden>
          THE REMOTE BUSINESS SCHOOL
        </div>
      </div>

      <div className="axr-intro__vignette" aria-hidden />
      <BotonSonido mudo={mudo} setMudo={setMudo} en={en} />
      <button type="button" className="axr-intro__skip" onClick={cerrar}>
        {en ? "Skip intro" : "Saltar intro"} ›
      </button>
    </div>
  );
}
