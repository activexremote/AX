import type { Metadata } from "next";
import Link from "next/link";

import { getLocale } from "@/lib/i18n/server";
import { darDeBaja, deshacerBaja } from "@/lib/ventas/bajas";
import { leerTokenBaja } from "@/lib/ventas/plantilla";
import "@/app/baja/baja.scss";

export const metadata: Metadata = { title: "ActiveXRemote", robots: { index: false, follow: false } };

const COPY = {
  es: {
    title: "Darte de baja de los correos comerciales",
    lead: "Dejarás de recibir los correos de recomendaciones y recordatorios de compra en {e}. Los de tu cuenta, tus compras y tus clases te seguirán llegando.",
    go: "Darme de baja",
    done: "Listo: ya no recibirás más correos comerciales en {e}.",
    undo: "Me he equivocado, quiero seguir recibiéndolos",
    back: "Volver a ActiveXRemote",
    bad: "Este enlace no es válido. Si quieres darte de baja, escríbenos a admin@activexremote.com.",
    undone: "Hecho: seguirás recibiendo nuestros correos.",
  },
  en: {
    title: "Unsubscribe from marketing emails",
    lead: "You'll stop getting recommendation and purchase reminder emails at {e}. Emails about your account, your purchases and your classes will still arrive.",
    go: "Unsubscribe me",
    done: "Done: you won't get any more marketing emails at {e}.",
    undo: "I made a mistake, keep sending them",
    back: "Back to ActiveXRemote",
    bad: "This link isn't valid. To unsubscribe, email admin@activexremote.com.",
    undone: "Done: you'll keep getting our emails.",
  },
} as const;

export default async function BajaPage({ searchParams }: { searchParams: Promise<{ t?: string; e?: string; hecho?: string }> }) {
  const { t = "", e = "", hecho } = await searchParams;
  const L = COPY[(await getLocale()) === "en" ? "en" : "es"];
  const email = leerTokenBaja(t);

  async function baja() {
    "use server";
    await darDeBaja(t, "pagina", e);
    const { redirect } = await import("next/navigation");
    redirect(`/baja?t=${encodeURIComponent(t)}&hecho=1`);
  }
  async function alta() {
    "use server";
    await deshacerBaja(t);
    const { redirect } = await import("next/navigation");
    redirect(`/baja?t=${encodeURIComponent(t)}&hecho=0`);
  }

  return (
    <main className="axr-baja">
      <section>
        <h1>{L.title}</h1>
        {!email ? (
          <p>{L.bad}</p>
        ) : hecho === "1" ? (
          <>
            <p>{L.done.replace("{e}", email)}</p>
            <form action={alta}>
              <button type="submit" className="is-ghost">
                {L.undo}
              </button>
            </form>
          </>
        ) : hecho === "0" ? (
          <p>{L.undone}</p>
        ) : (
          <>
            <p>{L.lead.replace("{e}", email)}</p>
            <form action={baja}>
              <button type="submit">{L.go}</button>
            </form>
          </>
        )}
        <Link href="/bienvenida">{L.back}</Link>
      </section>
    </main>
  );
}
