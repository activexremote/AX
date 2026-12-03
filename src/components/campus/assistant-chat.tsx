"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { BrandMark } from "@/components/brand-mark";
import type { AssistantReply } from "@/lib/asistente/chat";
import { useI18n } from "@/lib/i18n/provider";
import "@/components/campus/assistant-chat.scss";

type Message =
  | { role: "user"; content: string }
  | { role: "assistant"; reply: AssistantReply };

/**
 * La conversación con el asistente del campus.
 *
 * Con cada pregunta van los últimos turnos, para que la IA entienda «¿y a
 * qué hora?». Vive sólo en el navegador —al recargar se empieza de cero—; lo
 * que se pregunta sí queda en el servidor para el equipo.
 */
export type TextosChat = ReturnType<typeof useI18n>["t"]["assistant"];

export type OpcionesChat = {
  /** Adónde se preguntan las cosas. Por defecto, el asistente del campus. */
  endpoint?: string;
  /** Textos propios (el chat de ayuda del panel); si no, los del campus. */
  textos?: TextosChat;
  /** Lo que se manda además de la pregunta y el historial (p. ej. la página en la que se está). */
  extra?: () => Record<string, unknown>;
};

/** Una petición de fuera: un borrador para completar o una pregunta que se manda sola. */
export type Entrada = { texto: string; enviar: boolean; n: number };

export function AssistantChat({
  onClose,
  enfocar = true,
  endpoint = "/api/asistente",
  textos,
  extra,
  entrada,
}: {
  onClose?: () => void;
  /** Lo que llega de fuera (el vídeo, el panel del challenge): se escribe o se manda. `n` cambia en cada petición. */
  entrada?: Entrada | null;
  /** Al abrirse, el cursor al campo. No en el panel, donde el chat está dentro de la página: allí la hacía saltar hasta él. */
  enfocar?: boolean;
} & OpcionesChat) {
  const i18n = useI18n();
  const t = { ...i18n.t, assistant: textos ?? i18n.t.assistant };
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [messages, busy]);

  useEffect(() => {
    if (enfocar) inputRef.current?.focus();
  }, [enfocar]);

  // Una pregunta o un borrador que llega de fuera (ver Entrada).
  const ultima = useRef(0);
  useEffect(() => {
    if (!entrada || entrada.n === ultima.current) return;
    ultima.current = entrada.n;
    if (entrada.enviar) void send(entrada.texto);
    else {
      setInput(entrada.texto);
      requestAnimationFrame(() => {
        const el = inputRef.current;
        if (!el) return;
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- send cambia en cada render; manda la entrada
  }, [entrada]);

  async function send(text: string) {
    const question = text.trim();
    if (!question || busy) return;

    const history: Message[] = [...messages, { role: "user", content: question }];
    setMessages(history);
    setInput("");
    setError(null);
    setBusy(true);

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...extra?.(),
          question,
          history: messages.slice(-6).map((m) =>
            m.role === "user" ? m : { role: "assistant", content: m.reply.answer?.content ?? "" },
          ),
        }),
      });
      const data = (await res.json().catch(() => null)) as (AssistantReply & { error?: string }) | null;
      if (!res.ok || !data) {
        throw new Error(res.status === 429 && data?.error ? data.error : t.assistant.error);
      }
      setMessages([...history, { role: "assistant", reply: data }]);
    } catch (e) {
      // La pregunta se queda en el hilo; el error se enseña debajo.
      setError(e instanceof Error ? e.message : t.assistant.error);
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  return (
    <section className="axr-assistant" aria-label={t.assistant.title}>
      <header className="axr-assistant__head">
        <span className="axr-assistant__avatar" aria-hidden>
          <BrandMark size={16} />
        </span>
        <div>
          <strong>{t.assistant.title}</strong>
          <span>{t.assistant.subtitle}</span>
        </div>
        <div className="axr-assistant__head-actions">
          {messages.length > 0 ? (
            <button type="button" onClick={() => { setMessages([]); setError(null); }} disabled={busy}>
              {t.assistant.reset}
            </button>
          ) : null}
          {onClose ? (
            <button type="button" className="axr-assistant__close" onClick={onClose} aria-label={t.assistant.close}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          ) : null}
        </div>
      </header>

      <div className="axr-assistant__log" ref={scroller} aria-live="polite">
        <div className="axr-assistant__msg axr-assistant__msg--assistant">{t.assistant.welcome}</div>

        {messages.length === 0 ? (
          <div className="axr-assistant__suggestions">
            {t.assistant.suggestions.map((s) => (
              <button key={s} type="button" onClick={() => send(s)}>{s}</button>
            ))}
          </div>
        ) : null}

        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="axr-assistant__msg axr-assistant__msg--user">{m.content}</div>
          ) : (
            <div key={i} className="axr-assistant__reply">
              <div className="axr-assistant__msg axr-assistant__msg--assistant">
                {m.reply.answer ? (
                  <>
                    {m.reply.answer.kind === "documento" ? (
                      <span className="axr-assistant__source">{m.reply.answer.heading}</span>
                    ) : null}
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        // Las rutas propias se abren aquí mismo; las de fuera, en otra pestaña.
                        a: ({ href, ...props }) =>
                          href?.startsWith("/") ? <a href={href} {...props} /> : <a href={href} {...props} target="_blank" rel="noreferrer" />,
                      }}
                    >
                      {m.reply.answer.content}
                    </ReactMarkdown>
                  </>
                ) : (
                  <p>{m.reply.related.length > 0 ? t.assistant.noAnswerMaybe : t.assistant.noAnswer}</p>
                )}
              </div>
              {m.reply.related.length > 0 ? (
                <div className="axr-assistant__suggestions">
                  {m.reply.answer ? <span className="axr-assistant__related">{t.assistant.related}</span> : null}
                  {m.reply.related.map((q) => (
                    <button key={q} type="button" onClick={() => send(q)} disabled={busy}>{q}</button>
                  ))}
                </div>
              ) : null}
            </div>
          ),
        )}

        {busy ? (
          <div className="axr-assistant__msg axr-assistant__msg--assistant is-thinking" aria-label={t.assistant.thinking}>
            <span className="axr-assistant__dots" aria-hidden>
              <i />
              <i />
              <i />
            </span>
            <span>{t.assistant.thinking}</span>
          </div>
        ) : null}
        {error ? <div className="axr-assistant__error">{error}</div> : null}
      </div>

      <form
        className="axr-assistant__form"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <textarea
          ref={inputRef}
          value={input}
          rows={1}
          maxLength={2000}
          placeholder={t.assistant.placeholder}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              send(input);
            }
          }}
        />
        <button type="submit" disabled={busy || !input.trim()} aria-label={t.assistant.send}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12h13M12 5l7 7-7 7" />
          </svg>
          <span>{t.assistant.send}</span>
        </button>
      </form>
      <p className="axr-assistant__disclaimer">{t.assistant.disclaimer}</p>
    </section>
  );
}

/** Botón flotante del campus que abre el chat. */
export function AssistantWidget({ className, ...opciones }: { className?: string } & OpcionesChat = {}) {
  const i18n = useI18n();
  const t = { ...i18n.t, assistant: opciones.textos ?? i18n.t.assistant };
  const [open, setOpen] = useState(false);
  // Una vez abierto se queda montado: cerrar el panel no puede borrar la
  // conversación, ni cortar una respuesta que todavía está llegando.
  const [started, setStarted] = useState(false);
  const [entrada, setEntrada] = useState<Entrada | null>(null);

  // Otras partes del campus (la preparación del dry run, el vídeo de un
  // challenge) lo abren con un evento; pueden traer un borrador o una pregunta.
  useEffect(() => {
    const abrir = (e: Event) => {
      const d = (e as CustomEvent<{ borrador?: string; pregunta?: string } | undefined>).detail;
      setStarted(true);
      setOpen(true);
      if (d?.pregunta) setEntrada((x) => ({ texto: d.pregunta!, enviar: true, n: (x?.n ?? 0) + 1 }));
      else if (d?.borrador) setEntrada((x) => ({ texto: d.borrador!, enviar: false, n: (x?.n ?? 0) + 1 }));
    };
    window.addEventListener("axr:abrir-asistente", abrir);
    return () => window.removeEventListener("axr:abrir-asistente", abrir);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className={`axr-assistant-widget${className ? ` ${className}` : ""}`}>
      {started ? (
        <div className="axr-assistant-widget__panel" hidden={!open}>
          <AssistantChat onClose={() => setOpen(false)} entrada={entrada} {...opciones} />
        </div>
      ) : null}
      {!open ? (
        <button
          type="button"
          className="axr-assistant-widget__launcher"
          aria-label={t.assistant.open}
          onClick={() => {
            setStarted(true);
            setOpen(true);
          }}
        >
          <span className="axr-assistant-widget__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 5h16v11H9l-5 4zM8 9.5h8M8 12.5h5" />
            </svg>
          </span>
          <span className="axr-assistant-widget__label">{t.assistant.open}</span>
        </button>
      ) : null}
    </div>
  );
}
