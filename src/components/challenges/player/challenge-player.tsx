"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { trackPreview, trackView } from "@/app/challenges/actions";
import { H, W } from "@/components/challenges/player/anim";
import { SCENES } from "@/components/challenges/videos/registry";
import { FORMAT } from "@/lib/challenges/catalog";
import { videoFor } from "@/lib/challenges/videos";
import { VOZ } from "@/lib/challenges/voz";
import { recursosDe } from "@/lib/challenges/recursos";
import { abrirAyuda } from "@/components/challenges/panel/abrir-ayuda";
import { panelCopy } from "@/lib/challenges/panel-copy";
import { useI18n } from "@/lib/i18n/provider";
import { EndRoll, PreRoll, preRollPendiente } from "@/components/challenges/player/anuncios";
import "@/components/challenges/player/anuncios.scss";
import { Entradilla } from "@/components/challenges/player/entradilla";
import { audioListo, desbloquearAudio } from "@/components/challenges/player/audio-movil";
import "@/components/challenges/player/entradilla.scss";
import { chapterStarts, durationOf, timeline, type Checkpoint } from "@/lib/challenges/videos/types";

/** Narración con speechSynthesis. Apagada: suena robótica. */
const VOZ_NAVEGADOR = false;

// ══════════════════════════════════════════════════════════
//  El reproductor de los 45 MIN CHALLENGES
//
//  Un «vídeo» que se dibuja en directo: cada fotograma es la escena del
//  momento pintada con el tiempo actual. Por eso pesa kilobytes y no megas,
//  se ve nítido a cualquier tamaño y se puede pausar en cualquier punto con
//  la pantalla de la herramienta exactamente como el alumno la va a ver.
//
//  Dos modos:
//    · preview — el primer capítulo, abierto a todo el mundo. Al terminar,
//      se para y enseña cómo seguir (comprarlo o el pase).
//    · full — el vídeo entero, con las pausas de «tu turno» y midiendo el
//      consumo (lo que se ve, hasta dónde, qué pausas se hacen).
// ══════════════════════════════════════════════════════════

type Props = {
  slug: string;
  mode: "full" | "preview";
  /** Donde lo dejó la última vez (sólo full). */
  startAtMs?: number;
  /** Pausas que ya hizo: no se vuelven a parar ahí. */
  doneCheckpoints?: string[];
  /** Lo que se enseña al acabar la vista previa (los botones de compra). */
  locked?: ReactNode;
  /** Lo que se enseña al terminar el vídeo completo. */
  finished?: ReactNode;
  showChapters?: boolean;
  /**
   * La página tiene el chat de Ayuda: «Tu turno» ofrece preguntar ahí.
   * También dice que la página tiene #descargas y #entregables.
   */
  ayuda?: boolean;
};

/** Lo que el reproductor cuenta a la página (el panel del challenge lo escucha). */
export type ProgresoVideo = { slug: string; time: number; total: number; done: string[]; playing: boolean; ended: boolean; turno: string | null };


const EXT: Record<string, string> = { xlsx: "XLS", csv: "CSV", docx: "DOC", pdf: "PDF", md: "MD", zip: "ZIP", png: "IMG", sql: "SQL", json: "JSON" };
const extDe = (f: string) => EXT[f.split(".").pop()?.toLowerCase() ?? ""] ?? "ARCH";

const RATES = [1, 1.25, 1.5, 2];
/** Respiro tras cada frase narrada antes de pasar a la siguiente. */
const RESPIRO = 350;

/**
 * Un tramo de subtítulo con su clip de voz. Si la voz dura más que el tramo,
 * el tramo se estira: el tiempo del guion avanza a `factor` (< 1) mientras
 * suena, y la animación va un poco más despacio en vez de cortar la frase.
 */
type Tramo = { start: number; end: number; key: string; ms: number; factor: number };
const PING_EVERY = 15_000;

function fmt(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function ChallengePlayer({ slug, mode, startAtMs = 0, doneCheckpoints = [], locked, finished, showChapters, ayuda = false }: Props) {
  const { locale } = useI18n();
  const en = locale === "en";
  const P = panelCopy[en ? "en" : "es"].player;
  const r = (t: string, v: Record<string, string | number>) => t.replace(/\{(\w)\}/g, (_, k) => String(v[k] ?? ""));
  const script = videoFor(slug);
  const scenes = SCENES[slug];
  const tl = useMemo(() => (script ? timeline(script) : []), [script]);
  const total = script ? durationOf(script) : 0;
  const chapters = useMemo(() => (script ? chapterStarts(script) : []), [script]);
  const limit = mode === "preview" ? chapters[0]?.end ?? total : total;

  const [time, setTime] = useState(() => Math.min(startAtMs, limit - 1));
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(startAtMs > 0);
  const [rate, setRate] = useState(1);
  const [cc, setCc] = useState(true);
  const voz = VOZ[slug];
  const [voice, setVoice] = useState(Boolean(voz));
  const [checkpoint, setCheckpoint] = useState<Checkpoint | null>(null);
  const [atLimit, setAtLimit] = useState(false);
  const [ended, setEnded] = useState(false);
  const [scale, setScale] = useState(0.5);
  const [hover, setHover] = useState<number | null>(null);
  const [nativeFull, setNativeFull] = useState(false);
  // Pantalla completa «a mano»: el iPhone no deja poner en pantalla completa
  // nada que no sea un <video>, así que el reproductor ocupa la pantalla con
  // CSS (y en vertical se gira para verse apaisado).
  const [pseudo, setPseudo] = useState(false);
  // Ventana flotante (Document Picture-in-Picture: Chrome y Edge de escritorio).
  const [pipWin, setPipWin] = useState<Window | null>(null);
  const [canPip, setCanPip] = useState(false);
  const full = nativeFull || pseudo || Boolean(pipWin);
  const [copied, setCopied] = useState(false);
  const [timer, setTimer] = useState<number | null>(null);
  // Los anuncios: antes de empezar desde el principio y al terminar.
  const [anuncio, setAnuncio] = useState<"pre" | "intro" | "fin" | null>(null);
  const finVisto = useRef(false);
  const recursos = useMemo(() => (checkpoint ? recursosDe(slug, checkpoint) : null), [checkpoint, slug]);
  // El fotograma se pinta sólo en el navegador: las animaciones son decimales
  // largos y el servidor los redondea distinto, lo que daría avisos de
  // hidratación en cada carga.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    setCanPip("documentPictureInPicture" in window);
  }, []);

  const wrap = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const timeRef = useRef(time);
  const done = useRef(new Set(doneCheckpoints));
  const watched = useRef(0);
  const firstPing = useRef(true);
  const lastPing = useRef(0);
  const previewLogged = useRef(false);
  const lastCaption = useRef("");
  const audio = useRef<HTMLAudioElement | null>(null);
  const audioKey = useRef("");
  const [sync, setSync] = useState(0);
  timeRef.current = time;

  // ── Los tramos narrados ──
  const tramos = useMemo<Tramo[]>(() => {
    if (!voz) return [];
    return tl.flatMap((sc) =>
      sc.captions.flatMap(([at], i) => {
        const key = `${sc.id}-${i}`;
        const clip = voz.clips[key];
        if (!clip) return [];
        const start = sc.start + at;
        const end = sc.start + (i + 1 < sc.captions.length ? sc.captions[i + 1][0] : sc.ms);
        const slot = Math.max(1, end - start);
        return [{ start, end, key, ms: clip.ms, factor: slot / Math.max(slot, clip.ms + RESPIRO) }];
      }),
    );
  }, [tl, voz]);
  const conVoz = voice && tramos.length > 0;
  const tramoEn = useCallback((t: number) => tramos.find((x) => t >= x.start && t < x.end), [tramos]);

  // ── Escala: el escenario mide 1280 × 720 y se ajusta al hueco ──
  // Mide sin transformaciones (offsetWidth): en la pantalla completa girada
  // del iPhone el rectángulo en pantalla sale con ancho y alto cambiados.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const RO = (el.ownerDocument.defaultView as (Window & typeof globalThis) | null)?.ResizeObserver ?? ResizeObserver;
    const ro = new RO(() => {
      const d = document as Document & { webkitFullscreenElement?: Element | null };
      const fs = document.fullscreenElement === el || d.webkitFullscreenElement === el;
      setNativeFull(fs);
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (!w) return;
      setScale(fs || pseudo || pipWin ? Math.min(w / W, h / H) : w / W);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [pseudo, pipWin]);

  // Pantalla completa «a mano»: sin scroll detrás y Escape para salir.
  useEffect(() => {
    if (!pseudo) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setPseudo(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", esc);
    };
  }, [pseudo]);

  // ── Consumo ──
  const flush = useCallback(
    (extra?: { checkpoint?: string }) => {
      if (mode !== "full") return;
      const delta = watched.current;
      watched.current = 0;
      lastPing.current = performance.now();
      const start = firstPing.current;
      firstPing.current = false;
      void trackView({ slug, positionMs: timeRef.current, deltaMs: delta, start, ...extra }).catch(() => {});
    },
    [mode, slug],
  );

  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden") flush();
    };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      flush();
    };
  }, [flush]);

  // ── El reloj ──
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const cur = timeRef.current;
      const factor = conVoz ? tramoEn(cur)?.factor ?? 1 : 1;
      const dt = (now - last) * rate * factor;
      last = now;
      let next = cur + dt;

      // ¿Cruza el final de una escena con «tu turno» pendiente?
      if (mode === "full" && script) {
        const hit = tl.find((s) => s.checkpoint && !done.current.has(s.checkpoint) && cur < s.end && next >= s.end);
        if (hit) {
          next = hit.end - 1;
          const cp = script.checkpoints.find((c) => c.id === hit.checkpoint) ?? null;
          watched.current += next - cur;
          setTime(next);
          setPlaying(false);
          setCheckpoint(cp);
          setTimer(null);
          flush();
          return;
        }
      }
      if (next >= limit) {
        watched.current += limit - cur;
        setTime(mode === "preview" ? limit - 1 : limit);
        setPlaying(false);
        if (mode === "preview") {
          setAtLimit(true);
          if (!previewLogged.current) {
            previewLogged.current = true;
            void trackPreview(slug, "preview_end").catch(() => {});
          }
        } else {
          setEnded(true);
          flush();
        }
        return;
      }
      watched.current += dt;
      // El ref se adelanta al render: si React tarda un fotograma en pintar,
      // el siguiente paso no puede partir del tiempo viejo y perder ese trozo.
      timeRef.current = next;
      setTime(next);
      if (now - lastPing.current > PING_EVERY) flush();
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, rate, limit, mode, tl, script, slug, flush, conVoz, tramoEn]);

  // ── La escena y el subtítulo de este instante ──
  const idx = Math.max(0, tl.findIndex((s) => time >= s.start && time < s.end));
  const sceneIdx = time >= total ? tl.length - 1 : idx;
  const scene = tl[sceneIdx];
  const local = scene ? time - scene.start : 0;
  const Render = scene ? scenes?.[scene.id] : undefined;
  const caption = scene ? [...scene.captions].reverse().find(([at]) => local >= at)?.[1] ?? "" : "";
  const chapterIdx = chapters.findIndex((c) => time >= c.start && time < c.end);

  // Voz: lee el subtítulo nuevo con la síntesis del navegador. Es opcional
  // —las voces cambian mucho de un sistema a otro— y va al ritmo elegido.
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (!VOZ_NAVEGADOR || voz || !voice || !playing) {
      window.speechSynthesis.cancel();
      lastCaption.current = "";
      return;
    }
    if (caption && caption !== lastCaption.current) {
      lastCaption.current = caption;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(caption);
      u.lang = "es-ES";
      u.rate = Math.min(2, 1.05 * rate);
      window.speechSynthesis.speak(u);
    }
  }, [caption, voice, playing, rate, voz]);

  // Voz grabada (ElevenLabs): un clip por subtítulo, sincronizado con el
  // tramo. Al buscar o reanudar, entra por el punto que toca.
  const tramo = conVoz ? tramoEn(time) : undefined;
  const tramoKey = tramo?.key ?? "";
  useEffect(() => {
    if (!conVoz) {
      audio.current?.pause();
      return;
    }
    const a = (audio.current ??= audioListo());
    a.playbackRate = rate;
    if (!playing || !tramo) {
      a.pause();
      if (!tramo) audioKey.current = "";
      return;
    }
    const offset = (timeRef.current - tramo.start) / tramo.factor / 1000;
    if (audioKey.current !== tramo.key) {
      audioKey.current = tramo.key;
      if (offset * 1000 >= tramo.ms) return;
      a.src = `/challenges/${slug}/voz/${tramo.key}.mp3`;
      a.currentTime = offset > 0.25 ? offset : 0;
    } else if (a.ended || offset * 1000 >= tramo.ms) return;
    void a.play().catch(() => {});
    // El siguiente clip, ya pedido.
    const i = tramos.indexOf(tramo);
    if (tramos[i + 1]) {
      const pre = new Audio();
      pre.preload = "auto";
      pre.src = `/challenges/${slug}/voz/${tramos[i + 1].key}.mp3`;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- el tramo cambia con su clave
  }, [conVoz, playing, tramoKey, rate, sync, slug]);
  useEffect(() => () => audio.current?.pause(), []);

  // ── Lo que ve el panel del challenge ──
  // Una vez por segundo (y en cada pausa o final), sin re-renderizar nada aquí.
  const segundo = Math.floor(time / 1000);
  useEffect(() => {
    const detail: ProgresoVideo = { slug, time: timeRef.current, total, done: [...done.current], playing, ended, turno: checkpoint?.id ?? null };
    window.dispatchEvent(new CustomEvent("axr:ch-progreso", { detail }));
  }, [segundo, playing, ended, checkpoint, slug, total]);

  // Cuenta atrás opcional de «tu turno», en tiempo real.
  useEffect(() => {
    if (timer === null || timer <= 0) return;
    const id = setTimeout(() => setTimer((x) => (x === null ? null : x - 1)), 1000);
    return () => clearTimeout(id);
  }, [timer]);

  // ── Acciones ──
  const play = useCallback(() => {
    // Dentro del toque: deja el sonido listo para el iPhone.
    desbloquearAudio();
    if (checkpoint || atLimit || anuncio) return;
    // Primera vez desde el principio: antes, el anuncio de los programas.
    // Y siempre, al empezar desde el principio, la entradilla de marca.
    if (!started && timeRef.current === 0) {
      setAnuncio(preRollPendiente(slug) ? "pre" : "intro");
      return;
    }
    if (ended) {
      setTime(0);
      setEnded(false);
    }
    if (!started) {
      setStarted(true);
      if (mode === "preview" && !previewLogged.current) void trackPreview(slug, "preview_play").catch(() => {});
    }
    setPlaying(true);
  }, [checkpoint, atLimit, ended, started, mode, slug, anuncio]);

  /** Tras el anuncio, la entradilla; tras la entradilla, el vídeo. */
  const trasAnuncio = useCallback(() => setAnuncio("intro"), []);
  const trasIntro = useCallback(() => {
    setAnuncio(null);
    setStarted(true);
    if (mode === "preview" && !previewLogged.current) void trackPreview(slug, "preview_play").catch(() => {});
    setPlaying(true);
  }, [mode, slug]);

  // Al terminar el vídeo completo, una vez: el programa de afiliados.
  useEffect(() => {
    if (ended && mode === "full" && !finVisto.current) {
      finVisto.current = true;
      setAnuncio("fin");
    }
  }, [ended, mode]);

  const pause = useCallback(() => {
    setPlaying(false);
    flush();
  }, [flush]);

  const seek = useCallback(
    (ms: number) => {
      const to = Math.max(0, Math.min(ms, mode === "preview" ? limit - 1 : total));
      setTime(to);
      timeRef.current = to;
      audioKey.current = "";
      setSync((x) => x + 1);
      setEnded(false);
      setAtLimit(false);
      setCheckpoint(null);
      setStarted(true);
    },
    [limit, mode, total],
  );

  // El panel pide ir a un paso («Ir a este paso» en «Tu ruta»).
  useEffect(() => {
    const ir = (e: Event) => {
      const d = (e as CustomEvent<{ slug: string; ms: number }>).detail;
      if (!d || d.slug !== slug) return;
      seek(d.ms);
      setPlaying(true);
      wrap.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      wrap.current?.focus({ preventScroll: true });
    };
    window.addEventListener("axr:ch-ir", ir);
    return () => window.removeEventListener("axr:ch-ir", ir);
  }, [seek, slug]);

  const continueAfter = useCallback(() => {
    if (!checkpoint) return;
    done.current.add(checkpoint.id);
    flush({ checkpoint: checkpoint.id });
    const s = tl.find((x) => x.checkpoint === checkpoint.id);
    setCheckpoint(null);
    setTimer(null);
    if (s) setTime(s.end);
    setPlaying(true);
  }, [checkpoint, flush, tl]);

  const replayStep = useCallback(() => {
    if (!checkpoint) return;
    const s = tl.find((x) => x.checkpoint === checkpoint.id);
    setCheckpoint(null);
    if (s) setTime(s.start);
    setPlaying(true);
  }, [checkpoint, tl]);

  const toggleFull = useCallback(() => {
    const el = wrap.current as (HTMLDivElement & { webkitRequestFullscreen?: () => void }) | null;
    if (!el) return;
    if (pseudo) return setPseudo(false);
    const d = document as Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void };
    if (document.fullscreenElement) return void document.exitFullscreen();
    if (d.webkitFullscreenElement) return d.webkitExitFullscreen?.();
    if (el.requestFullscreen) {
      el.requestFullscreen()
        .then(() => {
          // En el móvil, que se vea apaisado (Android lo permite; el resto lo ignora).
          const o = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
          void o?.lock?.("landscape").catch(() => {});
        })
        .catch(() => setPseudo(true));
    } else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else setPseudo(true);
  }, [pseudo]);

  /** Sale de la pantalla completa, sea cual sea. */
  const salirGrande = useCallback(() => {
    setPseudo(false);
    if (document.fullscreenElement) void document.exitFullscreen();
  }, []);

  // ── Ventana flotante ──
  const togglePip = useCallback(async () => {
    if (pipWin) {
      pipWin.close();
      setPipWin(null);
      return;
    }
    const dpip = (window as Window & { documentPictureInPicture?: { requestWindow: (o: { width: number; height: number }) => Promise<Window> } }).documentPictureInPicture;
    if (!dpip) return;
    salirGrande();
    try {
      const w = await dpip.requestWindow({ width: 640, height: 360 });
      // Los estilos de la página, copiados a la ventana.
      for (const sheet of [...document.styleSheets]) {
        try {
          const css = [...sheet.cssRules].map((x) => x.cssText).join("\n");
          const st = w.document.createElement("style");
          st.textContent = css;
          w.document.head.appendChild(st);
        } catch {
          if (sheet.href) {
            const l = w.document.createElement("link");
            l.rel = "stylesheet";
            l.href = sheet.href;
            w.document.head.appendChild(l);
          }
        }
      }
      w.document.title = document.title;
      w.document.body.style.cssText = "margin:0;background:#161326;overflow:hidden";
      w.addEventListener("pagehide", () => setPipWin(null));
      setPipWin(w);
    } catch {
      /* el navegador no la abrió: se queda en la página */
    }
  }, [pipWin, salirGrande]);
  useEffect(() => () => pipWin?.close(), [pipWin]);

  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key.toLowerCase();
    if (k === " " || k === "k") {
      e.preventDefault();
      if (playing) pause();
      else play();
    } else if (k === "arrowright" || k === "l") seek(time + (k === "l" ? 10000 : 5000));
    else if (k === "arrowleft" || k === "j") seek(time - (k === "j" ? 10000 : 5000));
    else if (k === "f") toggleFull();
    else if (k === "c") setCc((x) => !x);
    else if (/^[1-5]$/.test(k) && chapters[Number(k) - 1]) seek(chapters[Number(k) - 1].start);
  };

  // ── Barra de tiempo ──
  const fromPointer = (clientX: number, clientY: number) => {
    const r = bar.current?.getBoundingClientRect();
    if (!r) return 0;
    // Girada 90° (pantalla completa en el iPhone en vertical): la barra va de arriba abajo.
    if (r.height > r.width) return Math.max(0, Math.min(1, (clientY - r.top) / r.height)) * total;
    return Math.max(0, Math.min(1, (clientX - r.left) / r.width)) * total;
  };
  const dragging = useRef(false);

  if (!script || !scenes) {
    return <div className="axr-vid axr-vid--missing">{P.missing}</div>;
  }

  const fmtTitle = (key: string) => FORMAT.find((f) => f.key === key);
  const tituloCap = (key: string) => (en ? fmtTitle(key)?.title_en : fmtTitle(key)?.title) ?? "";
  const fade = scene && local < 260 && sceneIdx > 0 ? 1 - local / 260 : 0;
  const hoverChapter = hover !== null ? chapters.find((c) => hover >= c.start && hover < c.end) : null;

  const origen = pipWin ? window.location.origin : "";

  const reproductor = (
      <div
        ref={wrap}
        className={`axr-vid${playing ? " is-playing" : ""}${full ? " is-full" : ""}${pseudo ? " is-pseudo" : ""}${pipWin ? " is-pip" : ""}`}
        style={full ? undefined : { height: H * scale }}
        tabIndex={0}
        onKeyDown={onKey}
        role="region"
        aria-label={P.region}
      >
        <div
          className="axr-vid__stage"
          style={{
            width: W,
            height: H,
            transform: full
              ? `translate(-50%, -50%) scale(${scale})`
              : `scale(${scale})`,
          }}
          onClick={() => (playing ? pause() : play())}
        >
          {mounted && Render ? <Render t={started ? local : 4200} d={scene.ms} /> : null}
          {fade > 0 && <div className="axr-vid__fade" style={{ opacity: fade * 0.7 }} />}
        </div>

        {/* Subtítulos: fuera del escenario escalado, para que se lean igual a cualquier tamaño. */}
        {cc && started && caption && !checkpoint && !atLimit && (
          <div className="axr-vid__cc" key={caption}>
            <span>{caption}</span>
          </div>
        )}

        {!started && (
          <button type="button" className="axr-vid__big-play" onClick={play} aria-label={P.play}>
            <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden>
              <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
            </svg>
            <span>{mode === "preview" ? r(P.previewBig, { t: fmt(limit) }) : P.startBig}</span>
          </button>
        )}

        {checkpoint && (
          <div className="axr-vid__over axr-vid__turn">
            <div className="axr-vid__turn-card">
              <span className="axr-vid__turn-kicker">
                {r(P.turn, { m: checkpoint.minutes })}
              </span>
              <h3>{checkpoint.title}</h3>
              <ol>
                {checkpoint.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              {recursos && (recursos.files.length > 0 || recursos.links.length > 0 || recursos.plantilla) ? (
                <div className="axr-vid__need">
                  <b className="axr-vid__need-h">{P.need}</b>
                  <ul>
                    {recursos.files.map((f) => (
                      <li key={f.file}>
                        <a className="axr-vid__res is-file" href={`${origen}/challenges/${slug}/descargas/${encodeURIComponent(f.file)}`} download title={f.description}>
                          <i>{extDe(f.file)}</i>
                          <span>
                            <strong>{f.label}</strong>
                            <small>{f.file}</small>
                          </span>
                          <em>{P.download}</em>
                        </a>
                      </li>
                    ))}
                    {recursos.plantilla && ayuda ? (
                      <li>
                        <a className="axr-vid__res is-file" href="#entregables" onClick={(e) => {
                            salirGrande();
                            if (pipWin) {
                              e.preventDefault();
                              window.focus();
                              document.getElementById("entregables")?.scrollIntoView({ behavior: "smooth" });
                            }
                          }}>
                          <i>{extDe(recursos.plantilla)}</i>
                          <span>
                            <strong>{P.template}</strong>
                            <small>{recursos.plantilla}</small>
                          </span>
                          <em>{P.templateGo}</em>
                        </a>
                      </li>
                    ) : null}
                    {recursos.links.map((l) => (
                      <li key={l.url}>
                        <a className="axr-vid__res is-link" href={l.url} target="_blank" rel="noopener noreferrer">
                          <i aria-hidden>↗</i>
                          <span>
                            <strong>{r(P.openTool, { l: l.label })}</strong>
                            <small>{l.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</small>
                          </span>
                          <em>{P.open}</em>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <small className="axr-vid__need-note">{P.linksNote}</small>
                </div>
              ) : null}
              <div className="axr-vid__turn-actions">
                {checkpoint.copy && (
                  <button
                    type="button"
                    className="axr-vid__btn"
                    onClick={() => {
                      void navigator.clipboard?.writeText(checkpoint.copy!.text);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1800);
                    }}
                  >
                    {copied ? P.copied : `⧉ ${checkpoint.copy.label}`}
                  </button>
                )}
                <button
                  type="button"
                  className="axr-vid__btn"
                  onClick={() => setTimer(timer === null ? checkpoint.minutes * 60 : null)}
                >
                  {timer === null ? r(P.countdown, { m: checkpoint.minutes }) : timer > 0 ? fmt(timer * 1000) : P.timeUp}
                </button>
              </div>
              {ayuda ? (
                <p className="axr-vid__help">
                  <span aria-hidden>?</span>
                  <span>
                    {P.help}{" "}
                    <button type="button" onClick={() => abrirAyuda({ borrador: r(P.helpDraft, { t: checkpoint.title }) })}>
                      {P.helpBtn}
                    </button>
                  </span>
                </p>
              ) : null}
              <div className="axr-vid__turn-go">
                <button type="button" className="axr-vid__btn is-ghost" onClick={replayStep}>
                  {P.replay}
                </button>
                <button type="button" className="axr-vid__btn is-solid" onClick={continueAfter} autoFocus>
                  {P.done}
                </button>
              </div>
            </div>
          </div>
        )}

        {atLimit && locked && <div className="axr-vid__over axr-vid__lock">{locked}</div>}
        {ended && finished && anuncio !== "fin" && <div className="axr-vid__over axr-vid__end">{finished}</div>}
        {anuncio === "pre" && <PreRoll slug={slug} en={en} onDone={trasAnuncio} />}
        {anuncio === "intro" && <Entradilla en={en} onDone={trasIntro} />}
        {anuncio === "fin" && <EndRoll en={en} onClose={() => setAnuncio(null)} />}

        {/* ── Controles ── */}
        <div className="axr-vid__ctrl" onClick={(e) => e.stopPropagation()}>
          <div
            ref={bar}
            className="axr-vid__bar"
            onPointerDown={(e) => {
              dragging.current = true;
              (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
              seek(fromPointer(e.clientX, e.clientY));
            }}
            onPointerMove={(e) => {
              setHover(fromPointer(e.clientX, e.clientY));
              if (dragging.current) seek(fromPointer(e.clientX, e.clientY));
            }}
            onPointerUp={() => (dragging.current = false)}
            onPointerLeave={() => setHover(null)}
            role="slider"
            aria-label={P.position}
            aria-valuemin={0}
            aria-valuemax={Math.round(total / 1000)}
            aria-valuenow={Math.round(time / 1000)}
            aria-valuetext={fmt(time)}
          >
            {chapters.map((c) => (
              <span
                key={c.key}
                className="axr-vid__seg"
                style={{ left: `${(c.start / total) * 100}%`, width: `calc(${((c.end - c.start) / total) * 100}% - 3px)` }}
              >
                <i style={{ width: `${Math.max(0, Math.min(1, (time - c.start) / (c.end - c.start))) * 100}%` }} />
              </span>
            ))}
            {mode === "preview" && <span className="axr-vid__locked" style={{ left: `${(limit / total) * 100}%` }} />}
            {tl
              .filter((s) => s.checkpoint)
              .map((s) => (
                <span
                  key={s.id}
                  className={`axr-vid__cp${done.current.has(s.checkpoint!) ? " is-done" : ""}`}
                  style={{ left: `${(s.end / total) * 100}%` }}
                  title={r(P.turnTip, { t: script.checkpoints.find((c) => c.id === s.checkpoint)?.title ?? "" })}
                />
              ))}
            <span className="axr-vid__knob" style={{ left: `${(time / total) * 100}%` }} />
            {hover !== null && (
              <span className="axr-vid__tip" style={{ left: `${(hover / total) * 100}%` }}>
                {hoverChapter ? tituloCap(hoverChapter.key) : ""} · {fmt(hover)}
              </span>
            )}
          </div>
          <div className="axr-vid__row">
            <button type="button" className="axr-vid__icon" onClick={() => (playing ? pause() : play())} aria-label={playing ? P.pause : P.play}>
              {playing ? (
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                  <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                  <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
                </svg>
              )}
            </button>
            <span className="axr-vid__time">
              {fmt(time)} / {fmt(total)}
            </span>
            <span className="axr-vid__chap">{chapterIdx >= 0 ? tituloCap(chapters[chapterIdx].key) : ""}</span>
            <span className="axr-vid__spacer" />
            <button
              type="button"
              className="axr-vid__icon is-text"
              onClick={() => setRate(RATES[(RATES.indexOf(rate) + 1) % RATES.length])}
              aria-label={P.speed}
            >
              {en ? String(rate) : String(rate).replace(".", ",")}×
            </button>
            <button type="button" className={`axr-vid__icon is-text${cc ? " is-on" : ""}`} onClick={() => setCc(!cc)} aria-pressed={cc} aria-label={P.cc}>
              CC
            </button>
            {/* La voz del navegador sonaba a robot (feedback del equipo, 1 dic.
                2026): el botón vuelve cuando haya narración grabada con una voz
                natural. Mientras, subtítulos. */}
            {(voz || VOZ_NAVEGADOR) && (
              <button
                type="button"
                className={`axr-vid__icon is-text is-voice${voice ? " is-on" : ""}`}
                onClick={() => setVoice(!voice)}
                aria-pressed={voice}
                aria-label={P.voice}
                title={P.voiceTip}
              >
                {P.voiceBtn}
              </button>
            )}
            {canPip && (
              <button type="button" className={`axr-vid__icon is-pipbtn${pipWin ? " is-on" : ""}`} onClick={() => void togglePip()} aria-label={pipWin ? P.pipBack : P.pip} title={pipWin ? P.pipBack : P.pip}>
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                  <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
                  <rect x="12" y="11" width="7" height="6" rx="1" fill="currentColor" />
                </svg>
              </button>
            )}
            {!pipWin && (
              <button type="button" className="axr-vid__icon" onClick={toggleFull} aria-label={full ? P.fullscreenExit : P.fullscreen}>
                {full ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                    <path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                    <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
  );

  return (
    <div className="axr-vid-wrap">
      {pipWin ? (
        <>
          <div className="axr-vid axr-vid--hold">
            <p>{P.pipHere}</p>
            <button type="button" className="axr-vid__btn is-solid" onClick={() => void togglePip()}>
              {P.pipBack}
            </button>
          </div>
          {createPortal(reproductor, pipWin.document.body)}
        </>
      ) : (
        reproductor
      )}

      {/* En el móvil, los subtítulos van debajo del vídeo: dentro tapaban media pantalla. */}
      {cc && started && !full && (
        <div className="axr-vid-cc-out">{caption && !checkpoint && !atLimit ? <span key={caption}>{caption}</span> : null}</div>
      )}

      {showChapters && (
        <ol className="axr-vid-chapters">
          {chapters.map((c, i) => {
            const f = fmtTitle(c.key);
            const lockedCh = mode === "preview" && c.start >= limit;
            const state = time >= c.end ? "done" : i === chapterIdx ? "now" : "next";
            return (
              <li key={c.key} className={`is-${state}${lockedCh ? " is-locked" : ""}`}>
                <button type="button" onClick={() => !lockedCh && seek(c.start)} disabled={lockedCh}>
                  <span className="axr-vid-chapters__min">
                    {String(f?.from ?? 0).padStart(2, "0")}–{f?.to}
                  </span>
                  <b>{en ? f?.title_en : f?.title}</b>
                  <small>{lockedCh ? P.lockedChapter : en ? f?.body_en : f?.body}</small>
                  <em>{fmt(c.start)}</em>
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
