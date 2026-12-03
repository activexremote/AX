"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { H, W } from "@/components/challenges/player/anim";
import { SCENES } from "@/components/challenges/videos/registry";
import { videoFor } from "@/lib/challenges/videos";
import { timeline } from "@/lib/challenges/videos/types";

// ══════════════════════════════════════════════════════════
//  Mini vista previa de un challenge
//
//  Las escenas del primer capítulo, en bucle y sin sonido, con su subtítulo:
//  el mismo dibujo que el reproductor, en pequeño. Es lo que se ve del
//  siguiente challenge al terminar uno. Se para si la persona prefiere menos
//  movimiento o si no está a la vista.
// ══════════════════════════════════════════════════════════

/** Hasta dónde se enseña: el primer capítulo, como mucho 40 s. */
const MAX_MS = 40_000;

export function MiniPreview({ slug, className, label = "Vista previa" }: { slug: string; className?: string; label?: string }) {
  const script = videoFor(slug);
  const scenes = SCENES[slug];
  const tl = useMemo(() => (script ? timeline(script) : []), [script]);
  const fin = useMemo(() => {
    const primero = tl[0]?.chapter;
    const end = tl.filter((s) => s.chapter === primero).at(-1)?.end ?? 0;
    return Math.min(end, MAX_MS);
  }, [tl]);

  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.25);
  const [t, setT] = useState(2500);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.getBoundingClientRect().width / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!fin) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (box.current) io.observe(box.current);
    const step = (now: number) => {
      const dt = now - last;
      last = now;
      if (visible) setT((x) => (x + dt) % fin);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [fin]);

  if (!script || !scenes) return null;
  const scene = tl.find((s) => t >= s.start && t < s.end) ?? tl[0];
  const local = t - scene.start;
  const Render = scenes[scene.id];
  const caption = [...scene.captions].reverse().find(([at]) => local >= at)?.[1] ?? "";

  return (
    <div ref={box} className={`axr-mini${className ? ` ${className}` : ""}`} style={{ height: H * scale }} aria-hidden>
      <div className="axr-vid__stage axr-mini__stage" style={{ width: W, height: H, transform: `scale(${scale})` }}>
        {mounted && Render ? <Render t={local} d={scene.ms} /> : null}
      </div>
      {caption ? (
        <span className="axr-mini__cc" key={caption}>
          {caption}
        </span>
      ) : null}
      <span className="axr-mini__badge">{label}</span>
    </div>
  );
}
