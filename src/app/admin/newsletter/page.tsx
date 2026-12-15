import Link from "next/link";
import { redirect } from "next/navigation";

import { getCurrentProfile } from "@/lib/data/profile";
import { getLocale } from "@/lib/i18n/server";
import { APERTURAS_DESDE, metricasNewsletter, type Dia, type Embudo } from "@/lib/newsletter/metricas";
import "./newsletter.scss";

// ══════════════════════════════════════════════════════════
//  Panel · Newsletter
//
//  Todo lo de la newsletter diaria de un vistazo: si hoy ha salido, el
//  embudo (enviada → abierta → clic → empezó un challenge → compra), las
//  bajas, cómo va cada día, qué challenges atraen y cada envío con lo que
//  hizo esa persona. Las cifras salen de lib/newsletter/metricas.ts.
// ══════════════════════════════════════════════════════════

export const dynamic = "force-dynamic";

const COPY = {
  es: {
    title: "Newsletter",
    lead: "La newsletter diaria de los 45 MIN CHALLENGES: si ha salido, quién la abre, en qué challenge hace clic, quién lo empieza, quién compra y quién se da de baja.",
    periods: { "7": "7 días", "30": "30 días", "90": "90 días", todo: "Todo" },
    today: "Hoy",
    st: { on: "Enviando", done: "Enviada a todos", off: "Apagada", night: "Fuera de horario (9:00–21:00)", nomail: "Correo sin configurar", nobody: "Sin destinatarios" },
    sentToday: "enviadas hoy",
    pending: "pendientes",
    skipped: "saltadas (ya recibieron otro correo)",
    errors: "con error",
    last: "Última",
    sent: "Enviadas",
    delivered: "entregadas",
    failed: "con error",
    opened: "Aperturas",
    openNote: "de las medibles",
    clicked: "Clics",
    ctor: "de quien la abre",
    clicksTotal: "clics en total",
    started: "Empezaron un challenge",
    startedNote: "en los 3 días tras el clic",
    bought: "Compras",
    unsub: "Bajas",
    funnel: "El embudo",
    fSent: "Enviadas",
    fOpened: "Abiertas",
    fClicked: "Con clic",
    fStarted: "Empezaron un challenge",
    fBought: "Compraron",
    ofSent: "de las enviadas",
    daily: "Día a día",
    lNot: "No abierta",
    lOpen: "Abierta sin clic",
    lClick: "Con clic",
    noOpenData: "aperturas sin medir",
    perChallenge: "Qué challenges atraen",
    chName: "Challenge",
    chMain: "Veces de principal",
    chCtr: "Clic cuando es el principal",
    chClicks: "Clics hacia él",
    chStarted: "Empezados",
    chBought: "Compras",
    sends: "Cada envío",
    sendsNote: "Los últimos {n}.",
    when: "Cuándo",
    to: "Para",
    main: "Challenge del día",
    result: "Qué hizo",
    pSent: "Enviada",
    pErr: "Error",
    pOpen: "Abierta",
    pClick: "Clic",
    pStarted: "Empezó",
    pBought: "Compra",
    pUnsub: "Baja",
    unsubs: "Bajas",
    unsubNone: "Nadie se ha dado de baja en este periodo.",
    fromNl: "tras una newsletter",
    other: "otro correo",
    srcs: { pagina: "desde la página", "un-clic": "botón del gestor de correo", enlace: "enlace" } as Record<string, string>,
    none: "Todavía no ha salido ninguna newsletter en este periodo.",
    how: "Cómo se mide",
    howItems: [
      "Apertura: una imagen invisible de 1×1 en el correo, o un clic. Se mide desde el {d}. Apple Mail descarga las imágenes aunque no se abra el correo (sube la cifra) y quien bloquea imágenes no cuenta hasta que hace clic (la baja): tómala como orientativa. El clic es la señal fiable.",
      "Clic: cada clic en un enlace del correo, con el challenge al que llevaba. «Con clic» cuenta personas; «clics en total», todos.",
      "Empezó un challenge: tras su clic, abrió un challenge en el campus en los 3 días siguientes. Todos los destinatarios ya tienen cuenta: esto es lo que equivale a «registrarse».",
      "Compra: la última newsletter o correo de ventas que recibió en los 14 días antes de pagar.",
      "Baja: el enlace de baja lleva el id del correo. Las de antes, se atribuyen a la última newsletter recibida en los 14 días anteriores.",
    ],
    table: "Ver en tabla",
    day: "Día",
  },
  en: {
    title: "Newsletter",
    lead: "The daily 45 MIN CHALLENGES newsletter: whether it went out, who opens it, which challenge they click, who starts it, who buys and who unsubscribes.",
    periods: { "7": "7 days", "30": "30 days", "90": "90 days", todo: "All" },
    today: "Today",
    st: { on: "Sending", done: "Sent to everyone", off: "Off", night: "Outside sending hours (9:00–21:00)", nomail: "Email not configured", nobody: "No recipients" },
    sentToday: "sent today",
    pending: "pending",
    skipped: "skipped (got another email)",
    errors: "failed",
    last: "Last",
    sent: "Sent",
    delivered: "delivered",
    failed: "failed",
    opened: "Opens",
    openNote: "of measurable",
    clicked: "Clicks",
    ctor: "of openers",
    clicksTotal: "clicks in total",
    started: "Started a challenge",
    startedNote: "within 3 days of the click",
    bought: "Purchases",
    unsub: "Unsubscribes",
    funnel: "The funnel",
    fSent: "Sent",
    fOpened: "Opened",
    fClicked: "Clicked",
    fStarted: "Started a challenge",
    fBought: "Bought",
    ofSent: "of sent",
    daily: "Day by day",
    lNot: "Not opened",
    lOpen: "Opened, no click",
    lClick: "Clicked",
    noOpenData: "opens not measured",
    perChallenge: "Which challenges pull",
    chName: "Challenge",
    chMain: "Times as main",
    chCtr: "Click rate as main",
    chClicks: "Clicks to it",
    chStarted: "Started",
    chBought: "Purchases",
    sends: "Every send",
    sendsNote: "The latest {n}.",
    when: "When",
    to: "To",
    main: "Challenge of the day",
    result: "What they did",
    pSent: "Sent",
    pErr: "Error",
    pOpen: "Opened",
    pClick: "Click",
    pStarted: "Started",
    pBought: "Purchase",
    pUnsub: "Unsubscribed",
    unsubs: "Unsubscribes",
    unsubNone: "Nobody unsubscribed in this period.",
    fromNl: "after a newsletter",
    other: "another email",
    srcs: { pagina: "from the page", "un-clic": "mail app button", enlace: "link" } as Record<string, string>,
    none: "No newsletter has gone out in this period yet.",
    how: "How it's measured",
    howItems: [
      "Open: an invisible 1×1 image in the email, or a click. Measured since {d}. Apple Mail downloads images even if the email isn't opened (inflates it) and people who block images don't count until they click (deflates it): treat it as a guide. Clicks are the reliable signal.",
      "Click: every click on a link in the email, with the challenge it led to. «Clicked» counts people; «clicks in total» counts all.",
      "Started a challenge: after their click, they opened a challenge in the campus within 3 days. Every recipient already has an account: this is the equivalent of «signing up».",
      "Purchase: the last newsletter or sales email they got in the 14 days before paying.",
      "Unsubscribe: the unsubscribe link carries the email's id. Earlier ones go to the last newsletter received in the previous 14 days.",
    ],
    table: "Show as table",
    day: "Day",
  },
} as const;

const PERIODOS = ["7", "30", "90", "todo"] as const;

export default async function NewsletterPage({ searchParams }: { searchParams: Promise<{ d?: string }> }) {
  const me = await getCurrentProfile();
  if (!me) redirect("/login");
  if (me.role !== "administrador") redirect("/admin");
  const locale = (await getLocale()) === "en" ? "en" : "es";
  const L = COPY[locale];
  const tag = locale === "en" ? "en-IE" : "es-ES";
  const { d } = await searchParams;
  const periodo = (PERIODOS as readonly string[]).includes(d ?? "") ? (d as (typeof PERIODOS)[number]) : "30";
  const m = await metricasNewsletter(periodo === "todo" ? null : Number(periodo), locale);
  const e = m.embudo;

  const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 1000) / 10} %`.replace(".", locale === "es" ? "," : ".") : "—");
  const eur = (c: number) => new Intl.NumberFormat(tag, { style: "currency", currency: "EUR", maximumFractionDigits: c % 100 ? 2 : 0 }).format(c / 100);
  const hora = (iso: string) => new Intl.DateTimeFormat(tag, { timeZone: "Europe/Madrid", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
  const diaCorto = (dia: string) => new Intl.DateTimeFormat(tag, { timeZone: "UTC", day: "numeric", month: "short" }).format(new Date(`${dia}T12:00:00Z`));
  const desdeAperturas = new Intl.DateTimeFormat(tag, { timeZone: "Europe/Madrid", day: "numeric", month: "long", year: "numeric" }).format(new Date(APERTURAS_DESDE));

  // Estado de hoy.
  const h = m.hoy;
  const estado = !h.encendida
    ? { t: L.st.off, c: "is-off" }
    : !h.correo
      ? { t: L.st.nomail, c: "is-bad" }
      : h.pendientes === 0 && h.enviados > 0
        ? { t: L.st.done, c: "is-ok" }
        : h.pendientes === 0
          ? { t: L.st.nobody, c: "is-off" }
          : !h.enHorario
            ? { t: L.st.night, c: "is-warn" }
            : { t: L.st.on, c: "is-live" };

  const embudo: { k: string; n: number; base: number; nota?: string }[] = [
    { k: L.fSent, n: e.enviados, base: e.enviados },
    { k: L.fOpened, n: e.abiertos, base: e.medibles, nota: e.medibles < e.enviados ? `${e.medibles} ${L.openNote}` : undefined },
    { k: L.fClicked, n: e.clics, base: e.enviados },
    { k: L.fStarted, n: e.empezaron, base: e.enviados },
    { k: L.fBought, n: e.compras, base: e.enviados },
  ];

  const maxCh = Math.max(1, ...m.porChallenge.map((c) => c.clicsHacia));
  const envios = m.envios.slice(0, 150);

  return (
    <div className="axr-nl">
      <header className="axr-nl__head">
        <div>
          <h1>{L.title}</h1>
          <p>{L.lead}</p>
        </div>
        <nav className="axr-nl-periodos" aria-label="Periodo">
          {PERIODOS.map((p) => (
            <Link key={p} href={p === "30" ? "/admin/newsletter" : `/admin/newsletter?d=${p}`} className={p === periodo ? "is-on" : ""} aria-current={p === periodo ? "page" : undefined}>
              {L.periods[p]}
            </Link>
          ))}
        </nav>
      </header>

      {/* ── Hoy ── */}
      <section className="axr-nl-hoy" aria-label={L.today}>
        <div className={`axr-nl-estado ${estado.c}`}>
          <span className="axr-nl-dot" aria-hidden />
          <div>
            <small>
              {L.today} · {diaCorto(h.dia)}
            </small>
            <b>{estado.t}</b>
          </div>
        </div>
        <div className="axr-nl-hoy__n">
          <b>{h.enviados}</b>
          <span>{L.sentToday}</span>
        </div>
        <div className="axr-nl-hoy__n">
          <b>{h.pendientes}</b>
          <span>{L.pending}</span>
        </div>
        <div className="axr-nl-hoy__n">
          <b>{h.saltados}</b>
          <span>{L.skipped}</span>
        </div>
        <div className={`axr-nl-hoy__n${h.errores ? " is-bad" : ""}`}>
          <b>{h.errores}</b>
          <span>{L.errors}</span>
        </div>
        {h.ultima ? (
          <div className="axr-nl-hoy__n">
            <b className="is-small">{hora(h.ultima)}</b>
            <span>{L.last}</span>
          </div>
        ) : null}
      </section>

      {!m.envios.length ? <p className="axr-nl-vacio">{L.none}</p> : null}

      {/* ── KPIs ── */}
      <section className="axr-nl-kpis">
        <article>
          <span>{L.sent}</span>
          <b>{e.enviados}</b>
          <small>
            {pct(e.enviados, e.enviados + e.errores)} {L.delivered}
            {e.errores ? ` · ${e.errores} ${L.failed}` : ""}
          </small>
        </article>
        <article>
          <span>{L.opened}</span>
          <b>{pct(e.abiertos, e.medibles)}</b>
          <small>{e.medibles ? `${e.abiertos} / ${e.medibles} ${L.openNote}` : L.noOpenData}</small>
        </article>
        <article className="is-key">
          <span>{L.clicked}</span>
          <b>{pct(e.clics, e.enviados)}</b>
          <small>
            {e.clics} · {pct(e.clics, e.abiertos)} {L.ctor} · {e.clicsTotales} {L.clicksTotal}
          </small>
        </article>
        <article>
          <span>{L.started}</span>
          <b>{e.empezaron}</b>
          <small>
            {pct(e.empezaron, e.enviados)} · {L.startedNote}
          </small>
        </article>
        <article>
          <span>{L.bought}</span>
          <b>{e.compras}</b>
          <small>
            {eur(e.ingresos)} · {pct(e.compras, e.enviados)}
          </small>
        </article>
        <article className={e.bajas ? "is-warn" : ""}>
          <span>{L.unsub}</span>
          <b>{e.bajas}</b>
          <small>{pct(e.bajas, e.enviados)}</small>
        </article>
      </section>

      <div className="axr-nl-dos">
        {/* ── Embudo ── */}
        <section className="axr-nl-card">
          <h2>{L.funnel}</h2>
          <ol className="axr-nl-embudo">
            {embudo.map((f, i) => {
              const w = e.enviados ? Math.max(f.n ? 2 : 0, (f.n / e.enviados) * 100) : 0;
              return (
                <li key={f.k} style={{ ["--w" as string]: `${w}%`, ["--i" as string]: i }}>
                  <div className="axr-nl-embudo__t">
                    <span>{f.k}</span>
                    <b>{f.n}</b>
                  </div>
                  <div className="axr-nl-embudo__bar" title={`${f.k}: ${f.n} · ${pct(f.n, f.base)}`}>
                    <i />
                  </div>
                  <small>
                    {i ? `${pct(f.n, f.base)} ${L.ofSent}` : "100 %"}
                    {f.nota ? ` · ${f.nota}` : ""}
                  </small>
                </li>
              );
            })}
          </ol>
        </section>

        {/* ── Bajas ── */}
        <section className="axr-nl-card">
          <h2>
            {L.unsubs} <span className="axr-nl-count">{m.bajas.length}</span>
          </h2>
          {m.bajas.length ? (
            <ul className="axr-nl-bajas">
              {m.bajas.slice(0, 40).map((b) => (
                <li key={b.email}>
                  <div>
                    <b>{b.email}</b>
                    <small>
                      {hora(b.at)} · {L.srcs[b.source] ?? b.source}
                    </small>
                  </div>
                  <span className={`axr-adm-pill${b.deNewsletter ? " axr-adm-pill--bad" : ""}`}>{b.deNewsletter ? L.fromNl : L.other}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="axr-nl-muted">{L.unsubNone}</p>
          )}
        </section>
      </div>

      {/* ── Día a día ── */}
      {m.porDia.length ? (
        <section className="axr-nl-card">
          <div className="axr-nl-card__top">
            <h2>{L.daily}</h2>
            <ul className="axr-nl-leyenda">
              <li>
                <i className="is-c" /> {L.lClick}
              </li>
              <li>
                <i className="is-o" /> {L.lOpen}
              </li>
              <li>
                <i className="is-n" /> {L.lNot}
              </li>
            </ul>
          </div>
          <Diario dias={m.porDia} etiqueta={diaCorto} L={L} pct={pct} />
          <details className="axr-nl-tabla-dias">
            <summary>{L.table}</summary>
            <div className="axr-nl-table">
              <table>
                <thead>
                  <tr>
                    <th>{L.day}</th>
                    <th>{L.fSent}</th>
                    <th>{L.fOpened}</th>
                    <th>{L.fClicked}</th>
                    <th>{L.fStarted}</th>
                    <th>{L.fBought}</th>
                    <th>{L.unsub}</th>
                    <th>{L.errors}</th>
                  </tr>
                </thead>
                <tbody>
                  {[...m.porDia].reverse().map((x) => (
                    <tr key={x.dia}>
                      <td>{diaCorto(x.dia)}</td>
                      <td>{x.enviados}</td>
                      <td>{x.medibles ? `${x.abiertos} · ${pct(x.abiertos, x.medibles)}` : "—"}</td>
                      <td>
                        {x.clics} · {pct(x.clics, x.enviados)}
                      </td>
                      <td>{x.empezaron}</td>
                      <td>{x.compras ? `${x.compras} · ${eur(x.ingresos)}` : 0}</td>
                      <td>{x.bajas}</td>
                      <td>{x.errores}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </section>
      ) : null}

      {/* ── Por challenge ── */}
      {m.porChallenge.length ? (
        <section className="axr-nl-card">
          <h2>{L.perChallenge}</h2>
          <div className="axr-nl-table">
            <table>
              <thead>
                <tr>
                  <th>{L.chName}</th>
                  <th>{L.chClicks}</th>
                  <th>{L.chMain}</th>
                  <th>{L.chCtr}</th>
                  <th>{L.chStarted}</th>
                  <th>{L.chBought}</th>
                </tr>
              </thead>
              <tbody>
                {m.porChallenge.map((c) => (
                  <tr key={c.slug}>
                    <td>
                      <Link href={`/challenges/${c.slug}`} target="_blank">
                        {c.titulo}
                      </Link>
                    </td>
                    <td className="axr-nl-barcell">
                      <span className="axr-nl-mini" style={{ ["--w" as string]: `${(c.clicsHacia / maxCh) * 100}%` }}>
                        <i />
                      </span>
                      <b>{c.clicsHacia}</b>
                    </td>
                    <td>{c.principal}</td>
                    <td>{c.principal ? `${c.clicPrincipal} · ${pct(c.clicPrincipal, c.principal)}` : "—"}</td>
                    <td>{c.empezaron}</td>
                    <td>{c.compras ? `${c.compras} · ${eur(c.ingresos)}` : 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {/* ── Cada envío ── */}
      {envios.length ? (
        <section className="axr-nl-card">
          <h2>{L.sends}</h2>
          <p className="axr-nl-muted">{L.sendsNote.replace("{n}", String(envios.length))}</p>
          <div className="axr-nl-table">
            <table>
              <thead>
                <tr>
                  <th>{L.when}</th>
                  <th>{L.to}</th>
                  <th>{L.main}</th>
                  <th>{L.result}</th>
                </tr>
              </thead>
              <tbody>
                {envios.map((x) => (
                  <tr key={x.id} className={x.ok ? "" : "is-err"}>
                    <td>{hora(x.sentAt)}</td>
                    <td>{x.email}</td>
                    <td>{x.principal ? (m.porChallenge.find((c) => c.slug === x.principal)?.titulo ?? x.principal) : "—"}</td>
                    <td className="axr-nl-pills">
                      {x.ok ? <span className="axr-adm-pill">{L.pSent}</span> : <span className="axr-adm-pill axr-adm-pill--bad" title={x.error ?? ""}>{L.pErr}{x.error ? `: ${x.error.slice(0, 60)}` : ""}</span>}
                      {x.abierto ? <span className="axr-adm-pill axr-adm-pill--info">{L.pOpen}{x.aperturas > 1 ? ` ×${x.aperturas}` : ""}</span> : null}
                      {x.clic ? (
                        <span className="axr-adm-pill axr-adm-pill--accent" title={x.rutas.join(", ")}>
                          {L.pClick}
                          {x.clics > 1 ? ` ×${x.clics}` : ""}
                          {x.rutas.length ? ` → ${x.rutas.slice(0, 2).join(", ")}` : ""}
                        </span>
                      ) : null}
                      {x.empezo ? <span className="axr-adm-pill axr-adm-pill--ok">{L.pStarted}: {x.empezo}</span> : null}
                      {x.compra != null ? <span className="axr-adm-pill axr-adm-pill--ok">{L.pBought} · {eur(x.compra)}</span> : null}
                      {x.baja ? <span className="axr-adm-pill axr-adm-pill--bad">{L.pUnsub}</span> : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <details className="axr-nl-card axr-nl-how">
        <summary>{L.how}</summary>
        <ul>
          {L.howItems.map((t) => (
            <li key={t}>{t.replace("{d}", desdeAperturas)}</li>
          ))}
        </ul>
      </details>
    </div>
  );
}

/** Barras apiladas por día: con clic, abierta sin clic, no abierta (o sin medir). */
function Diario({ dias, etiqueta, L, pct }: { dias: Dia[]; etiqueta: (d: string) => string; L: (typeof COPY)["es"] | (typeof COPY)["en"]; pct: (a: number, b: number) => string }) {
  const max = Math.max(1, ...dias.map((x) => x.enviados));
  const lista = dias.slice(-45);
  return (
    <div className="axr-nl-diario" role="img" aria-label={L.daily}>
      <div className="axr-nl-diario__plot">
        {lista.map((x: Embudo & { dia: string }) => {
          const clic = x.clics;
          const abierta = x.medibles ? Math.max(0, x.abiertos - x.clics) : 0;
          const resto = Math.max(0, x.enviados - clic - abierta);
          const alto = (n: number) => `${(n / max) * 100}%`;
          return (
            <div key={x.dia} className="axr-nl-diario__col" tabIndex={0}>
              <div className="axr-nl-diario__stack" style={{ height: alto(x.enviados) }}>
                {resto ? <i className={x.medibles ? "is-n" : "is-u"} style={{ flexGrow: resto }} /> : null}
                {abierta ? <i className="is-o" style={{ flexGrow: abierta }} /> : null}
                {clic ? <i className="is-c" style={{ flexGrow: clic }} /> : null}
              </div>
              <span className="axr-nl-diario__x">{etiqueta(x.dia)}</span>
              <div className="axr-nl-tip" role="tooltip">
                <b>{etiqueta(x.dia)}</b>
                <span>
                  {L.fSent}: {x.enviados}
                </span>
                <span>
                  {L.fOpened}: {x.medibles ? `${x.abiertos} (${pct(x.abiertos, x.medibles)})` : L.noOpenData}
                </span>
                <span>
                  {L.fClicked}: {x.clics} ({pct(x.clics, x.enviados)})
                </span>
                <span>
                  {L.fStarted}: {x.empezaron}
                </span>
                <span>
                  {L.fBought}: {x.compras}
                </span>
                <span>
                  {L.unsub}: {x.bajas}
                </span>
                {x.errores ? (
                  <span>
                    {L.errors}: {x.errores}
                  </span>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
