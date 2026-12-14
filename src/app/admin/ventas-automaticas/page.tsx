import { redirect } from "next/navigation";

import { Ejemplo, Simular } from "@/components/admin/ventas/formularios";
import { NewsletterPrueba } from "@/components/admin/ventas/newsletter";
import { DIAS_NOVEDAD } from "@/lib/newsletter/seleccion";
import { FLUJO as NEWSLETTER, ordenActual } from "@/lib/newsletter/motor";
import { correoListo, getMailSettings } from "@/lib/correo/envio";
import { getCurrentProfile } from "@/lib/data/profile";
import { getLocale } from "@/lib/i18n/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { FLUJOS_LISTA } from "@/lib/ventas/flujos";
import { cambiarFlujo } from "./acciones";
import "./ventas.scss";

// ══════════════════════════════════════════════════════════
//  Panel · Ventas automáticas
//
//  Los flujos de correo que escriben solos para que se compre más (ver
//  lib/ventas): el interruptor general y el de cada flujo, qué ha mandado
//  cada uno en 30 días, cuántos hicieron clic y cuántas compras trajo, un
//  ejemplo de cada correo (verlo o mandármelo) y los últimos envíos.
// ══════════════════════════════════════════════════════════

const COPY = {
  es: {
    title: "Ventas automáticas",
    lead: "Correos que salen solos según lo que hace cada persona: compras a medias, challenges a medias o terminados, del suelto al pase, del challenge al programa y al revés. Un correo por persona cada 20 horas como mucho, con baja en cada uno, nunca al equipo ni a quien se ha dado de baja. Se revisa cada hora.",
    global: "Envío automático",
    on: "Encendido",
    off: "Apagado",
    turnOn: "Encender",
    turnOff: "Apagar",
    offNote: "Apagado: no sale ningún correo. Revisa los ejemplos y enciéndelo cuando quieras.",
    noMail: "El correo no está configurado: no saldrá nada hasta que lo esté (Publicaciones → Ajustes → Correo).",
    k30: "Últimos 30 días",
    sent: "enviados",
    clicks: "clics",
    buys: "compras",
    revenue: "ingresos atribuidos",
    optouts: "bajas",
    steps: "Pasos",
    hours: "{h} h",
    days: "{d} días",
    step: "Paso",
    see: "Ver",
    send: "Mandármelo",
    sending: "Enviando…",
    es: "Español",
    en: "English",
    simulate: "¿Qué saldría ahora?",
    simulating: "Calculando…",
    recent: "Últimos envíos",
    when: "Cuándo",
    to: "Para",
    flow: "Flujo",
    subject: "Asunto",
    result: "Resultado",
    clicked: "Clic",
    bought: "Compra",
    error: "Error",
    none: "Todavía no ha salido ningún correo.",
    attribution: "Una compra cuenta para el último correo que recibió esa persona en los 14 días anteriores.",
    nlTitle: "Newsletter diaria de challenges",
    nlLead: "Cada día, a cada alumno, un challenge en profundidad (gancho verificado, lo que se lleva, los pasos con sus minutos y el precio del momento) y tres relacionados más abajo. Todo lleva a la landing del challenge. Primero las novedades, luego los 8 del lanzamiento y después el resto alternando las cuatro líneas, por ventas. Nadie recibe dos veces el mismo hasta haberlos visto todos ni uno que ya tiene. De 9:00 a 21:00, una al día por persona, y se salta el día si ya le llegó otro correo de ventas en las últimas 20 horas.",
    nlOffNote: "Apagada: no sale ninguna. Revisa ejemplos de varios challenges y enciéndela cuando quieras.",
    pase: "Con el pase",
    nlSimulate: "¿Quién la recibiría hoy?",
    queue: "La cola (orden actual)",
    queueNote: "Novedad: entró en el catálogo hace menos de {d} días y pasa delante. «×n»: veces que ha sido el principal en los últimos 200 días.",
    isNew: "Nuevo",
  },
  en: {
    title: "Automated sales",
    lead: "Emails that go out on their own based on what each person does: unfinished purchases, challenges in progress or finished, from singles to the pass, from challenges to the programme and back. At most one email per person every 20 hours, with an unsubscribe link in each, never to the team or to people who unsubscribed. Checked every hour.",
    global: "Automatic sending",
    on: "On",
    off: "Off",
    turnOn: "Turn on",
    turnOff: "Turn off",
    offNote: "Off: no email goes out. Review the examples and turn it on whenever you want.",
    noMail: "Email isn't configured: nothing goes out until it is (Publicaciones → Ajustes → Correo).",
    k30: "Last 30 days",
    sent: "sent",
    clicks: "clicks",
    buys: "purchases",
    revenue: "attributed revenue",
    optouts: "unsubscribes",
    steps: "Steps",
    hours: "{h} h",
    days: "{d} days",
    step: "Step",
    see: "View",
    send: "Send it to me",
    sending: "Sending…",
    es: "Spanish",
    en: "English",
    simulate: "What would go out now?",
    simulating: "Calculating…",
    recent: "Latest sends",
    when: "When",
    to: "To",
    flow: "Flow",
    subject: "Subject",
    result: "Result",
    clicked: "Click",
    bought: "Purchase",
    error: "Error",
    none: "No email has gone out yet.",
    attribution: "A purchase counts for the last email that person got in the previous 14 days.",
    nlTitle: "Daily challenges newsletter",
    nlLead: "Every day, to every student, one challenge in depth (verified hook, what they get, the steps with their minutes and the current price) and three related ones below. Everything links to the challenge's landing page. New ones first, then the 8 launch challenges, then the rest alternating the four lines, by sales. Nobody gets the same one twice until they've seen them all, nor one they already own. 9:00 to 21:00, one a day per person, skipping the day if another sales email reached them in the last 20 hours.",
    nlOffNote: "Off: none goes out. Review examples of several challenges and turn it on whenever you want.",
    pase: "With the pass",
    nlSimulate: "Who would get it today?",
    queue: "The queue (current order)",
    queueNote: "New: added to the catalogue less than {d} days ago, so it jumps ahead. «×n»: times it was the main challenge in the last 200 days.",
    isNew: "New",
  },
} as const;

export default async function VentasAutomaticasPage() {
  const me = await getCurrentProfile();
  if (!me) redirect("/login");
  if (me.role !== "administrador") redirect("/admin");
  const locale = await getLocale();
  const L = COPY[locale === "en" ? "en" : "es"];
  const tag = locale === "en" ? "en-IE" : "es-ES";

  const admin = createAdminClient();
  const desde = new Date(Date.now() - 30 * 86_400_000).toISOString();
  const [{ data: ajustes }, { data: envios }, { count: bajas }, correo] = await Promise.all([
    admin.from("sales_flow_settings").select("flow, enabled"),
    admin.from("sales_emails").select("id, email, flow, step, subject, status, error, sent_at, clicked_at, converted_order_id, converted_cents").gte("sent_at", desde).order("sent_at", { ascending: false }).limit(2000),
    admin.from("marketing_optouts").select("email", { count: "exact", head: true }),
    getMailSettings(),
  ]);
  // Lo de la newsletter va aparte y tolera que la migración 0052 aún no esté aplicada.
  const [{ data: nlMeta }, { data: nlAltas }] = await Promise.all([
    admin.from("sales_emails").select("meta").eq("flow", NEWSLETTER).eq("status", "enviado").gte("sent_at", new Date(Date.now() - 200 * 86_400_000).toISOString()).limit(5000),
    admin.from("newsletter_challenges").select("slug, first_seen_at"),
  ]);
  const vecesPrincipal = new Map<string, number>();
  for (const r of (nlMeta ?? []) as { meta: { slug?: string } | null }[]) if (r.meta?.slug) vecesPrincipal.set(r.meta.slug, (vecesPrincipal.get(r.meta.slug) ?? 0) + 1);
  const alta = new Map(((nlAltas ?? []) as { slug: string; first_seen_at: string }[]).map((a) => [a.slug, new Date(a.first_seen_at).getTime()]));
  const esNuevo = (slug: string) => Date.now() - (alta.get(slug) ?? 0) < DIAS_NOVEDAD * 86_400_000;
  const cola = ordenActual();
  const lc = locale === "en" ? "en" : "es";
  const tituloDe = (c: (typeof cola)[number]) => (lc === "en" ? c.title_en : c.title);
  const on = new Map((ajustes ?? []).map((a) => [a.flow as string, a.enabled as boolean]));
  const general = on.get("todo") === true;
  const lista = envios ?? [];
  const ok = lista.filter((e) => e.status === "enviado");
  const eur = (c: number) => new Intl.NumberFormat(tag, { style: "currency", currency: "EUR", maximumFractionDigits: c % 100 ? 2 : 0 }).format(c / 100);
  const fecha = (iso: string) => new Intl.DateTimeFormat(tag, { timeZone: "Europe/Madrid", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
  const cifras = (flow?: string) => {
    const x = flow ? ok.filter((e) => e.flow === flow) : ok;
    return { sent: x.length, clicks: x.filter((e) => e.clicked_at).length, buys: x.filter((e) => e.converted_order_id).length, rev: x.reduce((s, e) => s + (e.converted_cents ?? 0), 0) };
  };
  const total = cifras();
  const plazo = (h: number) => (h < 48 ? L.hours.replace("{h}", String(h)) : L.days.replace("{d}", String(Math.round(h / 24))));
  const titulo = (f: string) => (f === NEWSLETTER ? L.nlTitle : FLUJOS_LISTA.find((x) => x.id === f)?.titulo[locale === "en" ? "en" : "es"] ?? f);
  const nlOn = on.get(NEWSLETTER) === true;
  const nl = cifras(NEWSLETTER);

  return (
    <div className="axr-va">
      <header className="axr-va__head">
        <div>
          <h1>{L.title}</h1>
          <p>{L.lead}</p>
        </div>
        <form action={cambiarFlujo} className={`axr-va-global${general ? " is-on" : ""}`}>
          <input type="hidden" name="flow" value="todo" />
          <input type="hidden" name="enabled" value={general ? "0" : "1"} />
          <span>
            {L.global}: <b>{general ? L.on : L.off}</b>
          </span>
          <button type="submit" className={`axr-btn${general ? " axr-btn--ghost" : ""}`}>
            {general ? L.turnOff : L.turnOn}
          </button>
        </form>
      </header>

      {!general ? <p className="axr-va-msg is-info">{L.offNote}</p> : null}
      {!correoListo(correo) ? <p className="axr-va-msg is-bad">{L.noMail}</p> : null}

      <section className="axr-va-kpis" aria-label={L.k30}>
        <div><b>{total.sent}</b><span>{L.sent}</span></div>
        <div><b>{total.clicks}</b><span>{L.clicks}{total.sent ? ` · ${Math.round((total.clicks / total.sent) * 100)} %` : ""}</span></div>
        <div><b>{total.buys}</b><span>{L.buys}{total.sent ? ` · ${Math.round((total.buys / total.sent) * 100)} %` : ""}</span></div>
        <div><b>{eur(total.rev)}</b><span>{L.revenue}</span></div>
        <div><b>{bajas ?? 0}</b><span>{L.optouts}</span></div>
      </section>
      <p className="axr-va-note">{L.k30}. {L.attribution}</p>
      <Simular label={L.simulate} sending={L.simulating} />

      <section className={`axr-va-flow axr-va-nl${nlOn ? "" : " is-off"}`}>
        <div className="axr-va-flow__top">
          <div>
            <h2>{L.nlTitle}</h2>
            <p>{L.nlLead}</p>
          </div>
          <form action={cambiarFlujo}>
            <input type="hidden" name="flow" value={NEWSLETTER} />
            <input type="hidden" name="enabled" value={nlOn ? "0" : "1"} />
            <button type="submit" className={`axr-va-switch${nlOn ? " is-on" : ""}`} aria-pressed={nlOn}>
              {nlOn ? L.on : L.off}
            </button>
          </form>
        </div>
        {!nlOn ? <p className="axr-va-msg is-info">{L.nlOffNote}</p> : null}
        <dl className="axr-va-flow__nums">
          <div><dt>{nl.sent}</dt><dd>{L.sent}</dd></div>
          <div><dt>{nl.clicks}{nl.sent ? ` · ${Math.round((nl.clicks / nl.sent) * 100)} %` : ""}</dt><dd>{L.clicks}</dd></div>
          <div><dt>{nl.buys}</dt><dd>{L.buys}</dd></div>
          <div><dt>{eur(nl.rev)}</dt><dd>{L.revenue}</dd></div>
        </dl>
        <NewsletterPrueba
          opciones={cola.map((c, i) => ({ slug: c.slug, label: `${i + 1}. ${tituloDe(c)}` }))}
          labels={{ see: L.see, send: L.send, sending: L.sending, es: L.es, en: L.en, pase: L.pase, simulate: L.nlSimulate, simulating: L.simulating }}
        />
        <details className="axr-va-cola">
          <summary>{L.queue}</summary>
          <p className="axr-va-note">{L.queueNote.replace("{d}", String(DIAS_NOVEDAD))}</p>
          <ol>
            {cola.map((c) => (
              <li key={c.slug}>
                {tituloDe(c)}
                {esNuevo(c.slug) && alta.has(c.slug) ? <span className="axr-adm-pill is-ok">{L.isNew}</span> : null}
                {vecesPrincipal.get(c.slug) ? <small> ×{vecesPrincipal.get(c.slug)}</small> : null}
              </li>
            ))}
          </ol>
        </details>
      </section>

      <ul className="axr-va-flows">
        {FLUJOS_LISTA.map((f) => {
          const activo = on.get(f.id) !== false;
          const c = cifras(f.id);
          return (
            <li key={f.id} className={`axr-va-flow${activo ? "" : " is-off"}`}>
              <div className="axr-va-flow__top">
                <div>
                  <h2>{f.titulo[locale === "en" ? "en" : "es"]}</h2>
                  <p>{f.descripcion[locale === "en" ? "en" : "es"]}</p>
                  <small>
                    {L.steps}: {f.pasos.map(plazo).join(" · ")}
                  </small>
                </div>
                <form action={cambiarFlujo}>
                  <input type="hidden" name="flow" value={f.id} />
                  <input type="hidden" name="enabled" value={activo ? "0" : "1"} />
                  <button type="submit" className={`axr-va-switch${activo ? " is-on" : ""}`} aria-pressed={activo}>
                    {activo ? L.on : L.off}
                  </button>
                </form>
              </div>
              <dl className="axr-va-flow__nums">
                <div><dt>{c.sent}</dt><dd>{L.sent}</dd></div>
                <div><dt>{c.clicks}</dt><dd>{L.clicks}</dd></div>
                <div><dt>{c.buys}</dt><dd>{L.buys}</dd></div>
                <div><dt>{eur(c.rev)}</dt><dd>{L.revenue}</dd></div>
              </dl>
              <Ejemplo flow={f.id} pasos={f.pasos.length} labels={{ step: L.step, see: L.see, send: L.send, sending: L.sending, es: L.es, en: L.en }} />
            </li>
          );
        })}
      </ul>

      <section className="axr-va-recent">
        <h2>{L.recent}</h2>
        {lista.length ? (
          <div className="axr-va-table">
            <table>
              <thead>
                <tr>
                  <th>{L.when}</th>
                  <th>{L.to}</th>
                  <th>{L.flow}</th>
                  <th>{L.subject}</th>
                  <th>{L.result}</th>
                </tr>
              </thead>
              <tbody>
                {lista.slice(0, 60).map((e) => (
                  <tr key={e.id}>
                    <td>{fecha(e.sent_at)}</td>
                    <td>{e.email}</td>
                    <td>
                      {titulo(e.flow)} · {e.step + 1}
                    </td>
                    <td>{e.subject}</td>
                    <td>
                      {e.status === "error" ? <span className="axr-adm-pill is-bad" title={e.error ?? ""}>{L.error}</span> : null}
                      {e.clicked_at ? <span className="axr-adm-pill">{L.clicked}</span> : null}
                      {e.converted_order_id ? <span className="axr-adm-pill is-ok">{L.bought} · {eur(e.converted_cents ?? 0)}</span> : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="axr-va-note">{L.none}</p>
        )}
      </section>
    </div>
  );
}
