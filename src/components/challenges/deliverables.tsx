"use client";

import { useEffect, useState } from "react";

// Los entregables del challenge: la plantilla (copiar / descargar) y el
// checklist, que se marca y se recuerda en este navegador. No va a la base de
// datos a propósito: es una lista de trabajo personal, no un examen.

export function TemplateBox({
  title,
  text,
  filename,
  labels,
}: {
  title: string;
  text: string;
  filename: string;
  labels: { copy: string; copied: string; download: string };
}) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="axr-ch-deliv__box">
      <div className="axr-ch-deliv__head">
        <b>{title}</b>
        <span>
          <button
            type="button"
            onClick={() => {
              void navigator.clipboard?.writeText(text);
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            }}
          >
            {copied ? `✓ ${labels.copied}` : `⧉ ${labels.copy}`}
          </button>
          <button
            type="button"
            onClick={() => {
              const url = URL.createObjectURL(new Blob([text], { type: "text/markdown;charset=utf-8" }));
              const a = document.createElement("a");
              a.href = url;
              a.download = filename;
              a.click();
              URL.revokeObjectURL(url);
            }}
          >
            ⤓ {labels.download}
          </button>
        </span>
      </div>
      <pre>{text}</pre>
    </div>
  );
}

export function Checklist({
  storageKey,
  title,
  hint,
  items,
}: {
  storageKey: string;
  title: string;
  hint: string;
  items: readonly { key: string; label: string; detail: string }[];
}) {
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem(storageKey) ?? "[]"));
    } catch {
      setDone([]);
    }
  }, [storageKey]);
  const toggle = (k: string) => {
    const next = done.includes(k) ? done.filter((x) => x !== k) : [...done, k];
    setDone(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // modo privado: se marca igual, sólo que no se recuerda
    }
    // El panel del challenge lleva la cuenta del checklist.
    window.dispatchEvent(new CustomEvent("axr:ch-checklist", { detail: { key: storageKey, done: next.length, total: items.length } }));
  };
  const pct = Math.round((done.length / items.length) * 100);
  return (
    <div className="axr-ch-deliv__box">
      <div className="axr-ch-deliv__head">
        <b>{title}</b>
        <span className="axr-ch-deliv__pct">
          {done.length}/{items.length}
          <i>
            <em style={{ width: `${pct}%` }} />
          </i>
        </span>
      </div>
      <ul className="axr-ch-check">
        {items.map((it) => (
          <li key={it.key} className={done.includes(it.key) ? "is-done" : undefined}>
            <label>
              <input type="checkbox" checked={done.includes(it.key)} onChange={() => toggle(it.key)} />
              <span>
                <b>{it.label}</b>
                <small>{it.detail}</small>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <small className="axr-ch-deliv__hint">{hint}</small>
    </div>
  );
}
