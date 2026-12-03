"use client";

import { AssistantWidget, type TextosChat } from "@/components/campus/assistant-chat";
import { abrirAyuda } from "@/components/challenges/panel/abrir-ayuda";

// ══════════════════════════════════════════════════════════
//  Ayuda dentro de un challenge
//
//  El mismo chat del campus, pero sabiendo en qué challenge está la persona
//  (lo manda con cada pregunta): así contesta con los pasos, los archivos y
//  los enlaces de ese challenge. Lo abren el botón flotante, la tarjeta de
//  Ayuda del panel y el «Preguntar en Ayuda» de cada «Tu turno».
// ══════════════════════════════════════════════════════════

export function ChallengeAyuda({ slug, textos }: { slug: string | null; textos: TextosChat }) {
  return <AssistantWidget textos={textos} extra={() => (slug ? { challenge: slug } : {})} className="axr-chp-ayuda" />;
}

/** Botones con preguntas que se mandan solas al chat. */
export function PreguntasAyuda({ preguntas, abrir }: { preguntas: string[]; abrir: string }) {
  return (
    <div className="axr-chp-help__qs">
      {preguntas.map((q) => (
        <button key={q} type="button" onClick={() => abrirAyuda({ pregunta: q })}>
          {q}
        </button>
      ))}
      <button type="button" className="is-main" onClick={() => abrirAyuda()}>
        {abrir} →
      </button>
    </div>
  );
}
