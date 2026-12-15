import Link from "next/link";
import { redirect } from "next/navigation";

import { getCurrentProfile } from "@/lib/data/profile";
import { getLocale } from "@/lib/i18n/server";
import { madrid } from "@/lib/newsletter/motor";
import { APERTURAS_DESDE, masDias, metricasNewsletter, primerDia, type Dia, type Embudo, type Envio, type Rango } from "@/lib/newsletter/metricas";
import "./newsletter.scss";

// ══════════════════════════════════════════════════════════
//  Panel · Newsletter
//
//  Arriba, el periodo (atajos o dos fechas) y todo lo demás obedece a él:
//  las cifras con su comparación con el periodo anterior, el calendario y la
//  lista de ediciones, el visor de la newsletter de cada día, el embudo, el
//  día a día, los challenges, las bajas y cada envío.
//
//  El visor pinta otra vez la newsletter que recibió cada persona
//  (/admin/newsletter/ver), sin rastreo: verla no cuenta como apertura.
// ══════════════════════════════════════════════════════════

export const dynamic = "force-dynamic";

const COPY = {
  es: {
    title: "Newsletter",
    lead: "La newsletter diaria de los 45 MIN CHALLENGES: si ha salido, cómo era, quién la abre, en qué challenge hace clic, quién lo empieza, quién compra y quién se da de baja.",
    presets: { hoy: "Hoy", "7": "7 días", "30": "30 días", "90": "90 días", mes: "Este mes", mesant: "Mes pasado", todo: "Todo" },
    from: "Desde",
    until: "Hasta",
    apply: "Aplicar",
    custom: "Personalizado",
    vsPrev: "vs. periodo anterior",
    today: "Hoy",
    st: { on: "Enviando", done: "Enviada a todos", off: "Apagada", night: "Fuera de horario (9:00–21:00)", nomail: "Correo sin configurar", nobody: "Sin destinatarios" },
    sentToday: "enviadas hoy",
    pending: "pendientes",
    skipped: "saltadas",
    skippedTip: "Ya les llegó otro correo de ventas en las últimas 20 horas",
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
    editions: "Ediciones",
    editionsNote: "{n} newsletters en el periodo. Elige un día para verla.",
    viewer: "Así llegó",
    viewerNote: "Pintada otra vez tal como la recibió esta persona (su challenge, su idioma, su nombre) con los precios de hoy. Verla aquí no cuenta como apertura ni clic.",
    variants: "Versiones de este día",
    recips: "personas",
    openTab: "Abrir en pestaña",
    noDay: "No hay ninguna newsletter en este periodo.",
    funnel: "El embudo",
    fSent: "Enviadas",
    fOpened: "Abiertas",
    fClicked: "Con clic",
    fStarted: "Empezaron un challenge",
    fBought: "Compraron",
    ofSent: "de las enviadas",
    ofMeasurable: "de las medibles",
    notMeasured: "sin medir hasta el {d}",
    daily: "Día a día",
    lNot: "No abierta",
    lOpen: "Abierta sin clic",
    lClick: "Con clic",
    lUnk: "Apertura sin medir",
    noOpenData: "aperturas sin medir",
    perChallenge: "Qué challenges atraen",
    chName: "Challenge",
    chMain: "De principal",
    chCtr: "Clic de principal",
    chClicks: "Clics hacia él",
    chStarted: "Empezados",
    chBought: "Compras",
    sendsDay: "Quién la recibió el {d}",
    sendsAll: "Cada envío del periodo",
    when: "Cuándo",
    to: "Para",
    main: "Challenge",
    result: "Qué hizo",
    see: "Ver",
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
    how: "Cómo se mide",
    howItems: [
      "Apertura: una imagen invisible de 1×1 en el correo, o un clic. Se mide desde el {d}. Apple Mail descarga las imágenes aunque no se abra el correo (sube la cifra) y quien bloquea imágenes no cuenta hasta que hace clic (la baja): tómala como orientativa. El clic es la señal fiable.",
      "Clic: cada clic en un enlace del correo, con el challenge al que llevaba. «Con clic» cuenta personas; «clics en total», todos.",
      "Empezó un challenge: tras su clic, abrió un challenge en el campus en los 3 días siguientes. Todos los destinatarios ya tienen cuenta: esto es lo que equivale a «registrarse».",
      "Compra: la última newsletter o correo de ventas que recibió en los 14 días antes de pagar.",
      "Baja: el enlace de baja lleva el id del correo. Las de antes, se atribuyen a la última newsletter recibida en los 14 días anteriores.",
      "Comparación: con el periodo de la misma duración justo antes. En porcentajes, la diferencia va en puntos.",
    ],
    table: "Ver en tabla",
    day: "Día",
    week: ["L", "M", "X", "J", "V", "S", "D"],
  },
  en: {
    title: "Newsletter",
    lead: "The daily 45 MIN CHALLENGES newsletter: whether it went out, what it looked like, who opens it, which challenge they click, who starts it, who buys and who unsubscribes.",
    presets: { hoy: "Today", "7": "7 days", "30": "30 days", "90": "90 days", mes: "This month", mesant: "Last month", todo: "All" },
    from: "From",
    until: "To",
    apply: "Apply",
    custom: "Custom",
    vsPrev: "vs. previous period",
    today: "Today",
    st: { on: "Sending", done: "Sent to everyone", off: "Off", night: "Outside sending hours (9:00–21:00)", nomail: "Email not configured", nobody: "No recipients" },
    sentToday: "sent today",
    pending: "pending",
    skipped: "skipped",
    skippedTip: "They got another sales email in the last 20 hours",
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
    editions: "Editions",
    editionsNote: "{n} newsletters in the period. Pick a day to see it.",
    viewer: "As it arrived",
    viewerNote: "Rendered again exactly as this person got it (their challenge, language and name) with today's prices. Viewing it here doesn't count as an open or a click.",
    variants: "Versions that day",
    recips: "people",
    openTab: "Open in a tab",
    noDay: "No newsletter in this period.",
    funnel: "The funnel",
    fSent: "Sent",
    fOpened: "Opened",
    fClicked: "Clicked",
    fStarted: "Started a challenge",
    fBought: "Bought",
    ofSent: "of sent",
    ofMeasurable: "of measurable",
    notMeasured: "not measured until {d}",
    daily: "Day by day",
    lNot: "Not opened",
    lOpen: "Opened, no click",
    lClick: "Clicked",
    lUnk: "Open not measured",
    noOpenData: "opens not measured",
    perChallenge: "Which challenges pull",
    chName: "Challenge",
    chMain: "As main",
    chCtr: "Click as main",
    chClicks: "Clicks to it",
    chStarted: "Started",
    chBought: "Purchases",
    sendsDay: "Who got it on {d}",
    sendsAll: "Every send in the period",
    when: "When",
    to: "To",
    main: "Challenge",
    result: "What they did",
    see: "View",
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
    how: "How it's measured",
    howItems: [
      "Open: an invisible 1×1 image in the email, or a click. Measured since {d}. Apple Mail downloads images even if the email isn't opened (inflates it) and people who block images don't count until they click (deflates it): treat it as a guide. Clicks are the reliable signal.",
      "Click: every click on a link in the email, with the challenge it led to. «Clicked» counts people; «clicks in total» counts all.",
      "Started a challenge: after their click, they opened a challenge in the campus within 3 days. Every recipient already has an account: this is the equivalent of «signing up».",
      "Purchase: the last newsletter or sales email they got in the 14 days before paying.",
      "Unsubscribe: the unsubscribe link carries the email's id. Earlier ones go to the last newsletter received in the previous 14 days.",
      "Comparison: against the period of the same length right before. For percentages, the difference is in points.",
    ],
    table: "Show as table",
    day: "Day",
    week: ["M", "T", "W", "T", "F", "S", "S"],
  },
} as const;

type T = (typeof COPY)["es"] | (typeof COPY)["en"];
const PRESETS = ["hoy", "7", "30", "90", "mes", "mesant", "todo"] as const;
type Preset = (typeof PRESETS)[number];
const DIA_RE = /^\d{4}-\d{2}-\d{2}$/;

type Params = { p?: string; desde?: string; hasta?: string; dia?: string; v?: string };

function rangoDe(sp: Params, hoy: string, primero: string | null): { rango: Rango; preset: Preset | "custom" } {
  if (sp.desde && sp.hasta && DIA_RE.test(sp.desde) && DIA_RE.test(sp.hasta)) {
    const [a, b] = sp.desde <= sp.hasta ? [sp.desde, sp.hasta] : [sp.hasta, sp.desde];
    return { rango: { desde: a, hasta: b > hoy ? hoy : b }, preset: "custom" };
  }
  const p = (PRESETS as readonly string[]).includes(sp.p ?? "") ? (sp.p as Preset) : "30";
  const mes = hoy.slice(0, 8) + "01";
  const r: Record<Preset, Rango> = {
    hoy: { desde: hoy, hasta: hoy },
    "7": { desde: masDias(hoy, -6), hasta: hoy },
    "30": { desde: masDias(hoy, -29), hasta: hoy },
    "90": { desde: masDias(hoy, -89), hasta: hoy },
    mes: { desde: mes, hasta: hoy },
    mesant: { desde: masDias(mes, -1).slice(0, 8) + "01", hasta: masDias(mes, -1) },
    todo: { desde: primero && primero < hoy ? primero : hoy, hasta: hoy },
  };
  return { rango: r[p], preset: p };
}

const diasEntre = (r: Rango) => Math.round((new Date(`${r.hasta}T12:00:00Z`).getTime() - new Date(`${r.desde}T12:00:00Z`).getTime()) / 86_400_000) + 1;

export default async function NewsletterPage({ searchParams }: { searchParams: Promise<Params> }) {
  const me = await getCurrentProfile();
  if (!me) redirect("/login");
  if (me.role !== "administrador") redirect("/admin");
  const locale = (await getLocale()) === "en" ? "en" : "es";
  const L = COPY[locale];
  const tag = locale === "en" ? "en-IE" : "es-ES";
  const sp = await searchParams;
  const hoy = madrid().dia;
  const { rango, preset } = rangoDe(sp, hoy, preset0(sp) === "todo" ? await primerDia() : null);
  const n = diasEntre(rango);
  const anterior: Rango = { desde: masDias(rango.desde, -n), hasta: masDias(rango.desde, -1) };
  const [m, prev] = await Promise.all([metricasNewsletter(rango, locale, { hoy: true }), preset === "todo" ? Promise.resolve(null) : metricasNewsletter(anterior, locale)]);
  const e = m.embudo;
  const pe = prev?.embudo ?? null;

  // ── Formatos ──
  const dec = (x: number) => (Math.round(x * 10) / 10).toLocaleString(tag);
  const pct = (a: number, b: number) => (b ? `${dec((a / b) * 100)} %` : "—");
  const eur = (c: number) => new Intl.NumberFormat(tag, { style: "currency", currency: "EUR", maximumFractionDigits: c % 100 ? 2 : 0 }).format(c / 100);
  const hora = (iso: string) => new Intl.DateTimeFormat(tag, { timeZone: "Europe/Madrid", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
  const soloHora = (iso: string) => new Intl.DateTimeFormat(tag, { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
  const diaCorto = (dia: string) => new Intl.DateTimeFormat(tag, { timeZone: "UTC", day: "numeric", month: "short" }).format(new Date(`${dia}T12:00:00Z`));
  const diaLargo = (dia: string) => new Intl.DateTimeFormat(tag, { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }).format(new Date(`${dia}T12:00:00Z`));
  const mesNombre = (dia: string) => new Intl.DateTimeFormat(tag, { timeZone: "UTC", month: "long", year: "numeric" }).format(new Date(`${dia}T12:00:00Z`));
  const desdeAperturas = new Intl.DateTimeFormat(tag, { timeZone: "Europe/Madrid", day: "numeric", month: "long" }).format(new Date(APERTURAS_DESDE));

  // ── Enlaces que conservan el periodo ──
  const filtro: Record<string, string> = preset === "custom" ? { desde: rango.desde, hasta: rango.hasta } : preset === "30" ? {} : { p: preset };
  const href = (extra: Record<string, string | undefined> = {}) => {
    const q = new URLSearchParams({ ...filtro });
    for (const [k, v] of Object.entries(extra)) if (v) q.set(k, v);
    const s = q.toString();
    return `/admin/newsletter${s ? `?${s}` : ""}`;
  };

  // ── Comparaciones (Δ) ──
  const rate = (a: number, b: number) => (b ? (a / b) * 100 : null);
  const delta = (ahora: number | null, antes: number | null, puntos: boolean, alReves = false) => {
    if (!pe || ahora == null || antes == null) return null;
    const d = ahora - antes;
    if (Math.abs(d) < 0.05) return <em className="axr-nl-delta is-flat" title={L.vsPrev}>=</em>;
    const bueno = alReves ? d < 0 : d > 0;
    return (
      <em className={`axr-nl-delta ${bueno ? "is-up" : "is-down"}`} title={L.vsPrev}>
        {d > 0 ? "▲" : "▼"} {puntos ? `${dec(Math.abs(d))} pp` : Math.abs(Math.round(d)).toLocaleString(tag)}
      </em>
    );
  };

  // ── Hoy ──
  const h = m.hoy!;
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

  // ── Ediciones y día elegido ──
  const ediciones = [...m.porDia].filter((d) => d.enviados + d.errores > 0).reverse();
  const diaSel = sp.dia && DIA_RE.test(sp.dia) && ediciones.some((d) => d.dia === sp.dia) ? sp.dia : ediciones[0]?.dia ?? null;
  const delDia = diaSel ? m.envios.filter((x) => x.dia === diaSel) : [];
  const versiones = agrupar(delDia);
  const vSel = versiones.find((v) => v.clave === sp.v) ?? versiones[0] ?? null;
  const muestra = vSel?.envios.find((x) => x.ok) ?? vSel?.envios[0] ?? null;
  const tituloDe = (slug: string | null) => (slug ? (m.porChallenge.find((c) => c.slug === slug)?.titulo ?? slug) : "—");
  const principalDelDia = (dia: string) => {
    const v = agrupar(m.envios.filter((x) => x.dia === dia));
    return { titulo: tituloDe(v[0]?.principal ?? null), mas: v.length - 1 };
  };
  const diaStats = ediciones.find((d) => d.dia === diaSel) ?? null;

  const spark = (f: (d: Dia) => number | null) => m.porDia.map(f);
  const maxCh = Math.max(1, ...m.porChallenge.map((c) => c.clicsHacia));
  const tabla = (diaSel ? delDia : m.envios).slice(0, 200);

  return (
    <div className="axr-nl">
      {/* ── Cabecera y filtros ── */}
      <header className="axr-nl__head">
        <div>
          <h1>{L.title}</h1>
          <p>{L.lead}</p>
        </div>
      </header>

      <div className="axr-nl-filtros">
        <nav className="axr-nl-periodos" aria-label="Periodo">
          {PRESETS.map((p) => (
            <Link key={p} href={p === "30" ? "/admin/newsletter" : `/admin/newsletter?p=${p}`} className={p === preset ? "is-on" : ""} aria-current={p === preset ? "page" : undefined}>
              {L.presets[p]}
            </Link>
          ))}
        </nav>
        <form method="get" action="/admin/newsletter" className={`axr-nl-rango${preset === "custom" ? " is-on" : ""}`}>
          <span>{L.custom}</span>
          <label>
            {L.from}
            <input type="date" name="desde" defaultValue={rango.desde} max={hoy} required />
          </label>
          <label>
            {L.until}
            <input type="date" name="hasta" defaultValue={rango.hasta} max={hoy} required />
          </label>
          <button type="submit" className="axr-btn axr-btn--small">
            {L.apply}
          </button>
        </form>
        <p className="axr-nl-rango__txt">
          <b>
            {diaCorto(rango.desde)}
            {rango.desde !== rango.hasta ? ` – ${diaCorto(rango.hasta)}` : ""}
          </b>
          {pe ? (
            <span>
              {" "}
              · {L.vsPrev}: {diaCorto(anterior.desde)} – {diaCorto(anterior.hasta)}
            </span>
          ) : null}
        </p>
      </div>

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
        <Mini n={h.enviados} t={L.sentToday} />
        <Mini n={h.pendientes} t={L.pending} />
        <Mini n={h.saltados} t={L.skipped} title={L.skippedTip} />
        <Mini n={h.errores} t={L.errors} bad={h.errores > 0} />
        {h.ultima ? <Mini n={soloHora(h.ultima)} t={L.last} /> : null}
        <Link href={href({ dia: h.dia })} className="axr-nl-hoy__ver">
          {L.see} →
        </Link>
      </section>

      {/* ── KPIs ── */}
      <section className="axr-nl-kpis">
        <Kpi label={L.sent} valor={e.enviados.toLocaleString(tag)} sub={`${pct(e.enviados, e.enviados + e.errores)} ${L.delivered}${e.errores ? ` · ${e.errores} ${L.failed}` : ""}`} d={delta(e.enviados, pe?.enviados ?? null, false)} serie={spark((d) => d.enviados)} />
        <Kpi
          label={L.opened}
          valor={pct(e.abiertos, e.medibles)}
          sub={e.medibles ? `${e.abiertos} / ${e.medibles} ${L.openNote}` : L.notMeasured.replace("{d}", desdeAperturas)}
          d={delta(rate(e.abiertos, e.medibles), pe ? rate(pe.abiertos, pe.medibles) : null, true)}
          serie={spark((d) => rate(d.abiertos, d.medibles))}
        />
        <Kpi
          key="clics"
          clave
          label={L.clicked}
          valor={pct(e.clics, e.enviados)}
          sub={`${e.clics} · ${pct(e.clics, e.abiertos)} ${L.ctor} · ${e.clicsTotales} ${L.clicksTotal}`}
          d={delta(rate(e.clics, e.enviados), pe ? rate(pe.clics, pe.enviados) : null, true)}
          serie={spark((d) => rate(d.clics, d.enviados))}
        />
        <Kpi label={L.started} valor={e.empezaron.toLocaleString(tag)} sub={`${pct(e.empezaron, e.enviados)} · ${L.startedNote}`} d={delta(e.empezaron, pe?.empezaron ?? null, false)} serie={spark((d) => d.empezaron)} />
        <Kpi label={L.bought} valor={e.compras.toLocaleString(tag)} sub={`${eur(e.ingresos)} · ${pct(e.compras, e.enviados)}`} d={delta(e.compras, pe?.compras ?? null, false)} serie={spark((d) => d.compras)} />
        <Kpi label={L.unsub} valor={e.bajas.toLocaleString(tag)} sub={pct(e.bajas, e.enviados)} d={delta(e.bajas, pe?.bajas ?? null, false, true)} serie={spark((d) => d.bajas)} warn={e.bajas > 0} />
      </section>

      {/* ── Ediciones + visor ── */}
      <section className="axr-nl-ed">
        <aside className="axr-nl-card axr-nl-ed__side">
          <h2>
            {L.editions} <span className="axr-nl-count">{ediciones.length}</span>
          </h2>
          <p className="axr-nl-muted">{L.editionsNote.replace("{n}", String(ediciones.length))}</p>
          <Calendario rango={rango} porDia={m.porDia} sel={diaSel} href={(d) => href({ dia: d })} mesNombre={mesNombre} L={L} pct={pct} />
          <ol className="axr-nl-lista">
            {ediciones.map((d) => {
              const p = principalDelDia(d.dia);
              return (
                <li key={d.dia}>
                  <Link href={href({ dia: d.dia })} className={d.dia === diaSel ? "is-on" : ""} scroll={false}>
                    <span className="axr-nl-lista__f">
                      <b>{diaCorto(d.dia)}</b>
                      <small>{diaLargo(d.dia).split(/[ ,]/)[0]}</small>
                    </span>
                    <span className="axr-nl-lista__t">
                      {p.titulo}
                      {p.mas > 0 ? <small> +{p.mas}</small> : null}
                    </span>
                    <span className="axr-nl-lista__n">
                      <b>{d.enviados}</b>
                      <small>{pct(d.clics, d.enviados)}</small>
                    </span>
                    {d.errores ? <i className="axr-nl-lista__err" title={`${d.errores} ${L.errors}`} /> : null}
                  </Link>
                </li>
              );
            })}
          </ol>
          {!ediciones.length ? <p className="axr-nl-muted">{L.noDay}</p> : null}
        </aside>

        <div className="axr-nl-card axr-nl-visor">
          {diaSel && muestra && diaStats ? (
            <>
              <div className="axr-nl-visor__head">
                <div>
                  <small>{L.viewer}</small>
                  <h2>{diaLargo(diaSel)}</h2>
                  <p className="axr-nl-visor__asunto">{muestra.asunto}</p>
                </div>
                <a className="axr-btn axr-btn--ghost axr-btn--small" href={`/admin/newsletter/ver?id=${muestra.id}`} target="_blank" rel="noreferrer">
                  {L.openTab} ↗
                </a>
              </div>
              <dl className="axr-nl-visor__nums">
                <div>
                  <dt>{diaStats.enviados}</dt>
                  <dd>{L.fSent}</dd>
                </div>
                <div>
                  <dt>{diaStats.medibles ? pct(diaStats.abiertos, diaStats.medibles) : "—"}</dt>
                  <dd>{L.fOpened}</dd>
                </div>
                <div>
                  <dt>{pct(diaStats.clics, diaStats.enviados)}</dt>
                  <dd>
                    {L.fClicked} · {diaStats.clics}
                  </dd>
                </div>
                <div>
                  <dt>{diaStats.empezaron}</dt>
                  <dd>{L.fStarted}</dd>
                </div>
                <div>
                  <dt>{diaStats.compras}</dt>
                  <dd>{L.fBought}</dd>
                </div>
                <div className={diaStats.bajas ? "is-warn" : ""}>
                  <dt>{diaStats.bajas}</dt>
                  <dd>{L.unsub}</dd>
                </div>
              </dl>
              {versiones.length > 1 ? (
                <div className="axr-nl-versiones" role="tablist" aria-label={L.variants}>
                  <span>{L.variants}</span>
                  {versiones.map((v) => (
                    <Link key={v.clave} role="tab" aria-selected={v.clave === vSel?.clave} href={href({ dia: diaSel, v: v.clave })} scroll={false} className={v.clave === vSel?.clave ? "is-on" : ""}>
                      {tituloDe(v.principal)} <small>{v.envios.length} {L.recips} · {pct(v.envios.filter((x) => x.clic).length, v.envios.filter((x) => x.ok).length)}</small>
                    </Link>
                  ))}
                </div>
              ) : null}
              <div className="axr-nl-visor__marco">
                <iframe key={muestra.id} title={L.viewer} src={`/admin/newsletter/ver?id=${muestra.id}`} loading="lazy" />
              </div>
              <p className="axr-nl-muted axr-nl-visor__nota">{L.viewerNote}</p>
            </>
          ) : (
            <p className="axr-nl-vacio">{L.noDay}</p>
          )}
        </div>
      </section>

      {/* ── Análisis ── */}
      <section className="axr-nl-grid">
        <div className="axr-nl-card">
          <h2>{L.funnel}</h2>
          <Embudo e={e} L={L} pct={pct} nota={L.notMeasured.replace("{d}", desdeAperturas)} />
        </div>

        <div className="axr-nl-card axr-nl-grid__ancho">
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
              <li>
                <i className="is-u" /> {L.lUnk}
              </li>
            </ul>
          </div>
          <Diario dias={m.porDia} sel={diaSel} etiqueta={diaCorto} href={(d) => href({ dia: d })} L={L} pct={pct} />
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
                  {ediciones.map((x) => (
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
        </div>

        <div className="axr-nl-card axr-nl-grid__ancho">
          <h2>{L.perChallenge}</h2>
          {m.porChallenge.length ? (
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
                      <td>
                        <span className="axr-nl-barcell">
                          <span className="axr-nl-mini" style={{ ["--w" as string]: `${(c.clicsHacia / maxCh) * 100}%` }}>
                            <i />
                          </span>
                          <b>{c.clicsHacia}</b>
                        </span>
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
          ) : (
            <p className="axr-nl-muted">{L.noDay}</p>
          )}
        </div>

        <div className="axr-nl-card">
          <h2>
            {L.unsubs} <span className="axr-nl-count">{m.bajas.length}</span>
          </h2>
          {m.bajas.length ? (
            <ul className="axr-nl-bajas">
              {m.bajas.slice(0, 60).map((b) => (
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
        </div>
      </section>

      {/* ── Cada envío ── */}
      <section className="axr-nl-card">
        <h2>
          {diaSel ? L.sendsDay.replace("{d}", diaCorto(diaSel)) : L.sendsAll} <span className="axr-nl-count">{tabla.length}</span>
        </h2>
        <div className="axr-nl-table">
          <table>
            <thead>
              <tr>
                <th>{L.when}</th>
                <th>{L.to}</th>
                <th>{L.main}</th>
                <th>{L.result}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {tabla.map((x) => (
                <tr key={x.id} className={x.ok ? "" : "is-err"}>
                  <td>{hora(x.sentAt)}</td>
                  <td>{x.email}</td>
                  <td>{tituloDe(x.principal)}</td>
                  <td>
                    <span className="axr-nl-pills">
                      {x.ok ? (
                        <span className="axr-adm-pill">{L.pSent}</span>
                      ) : (
                        <span className="axr-adm-pill axr-adm-pill--bad" title={x.error ?? ""}>
                          {L.pErr}
                          {x.error ? `: ${x.error.slice(0, 60)}` : ""}
                        </span>
                      )}
                      {x.abierto ? (
                        <span className="axr-adm-pill axr-adm-pill--info">
                          {L.pOpen}
                          {x.aperturas > 1 ? ` ×${x.aperturas}` : ""}
                        </span>
                      ) : null}
                      {x.clic ? (
                        <span className="axr-adm-pill axr-adm-pill--accent" title={x.rutas.join(", ")}>
                          {L.pClick}
                          {x.clics > 1 ? ` ×${x.clics}` : ""}
                          {x.rutas.length ? ` → ${x.rutas.slice(0, 2).join(", ")}` : ""}
                        </span>
                      ) : null}
                      {x.empezo ? (
                        <span className="axr-adm-pill axr-adm-pill--ok">
                          {L.pStarted}: {x.empezo}
                        </span>
                      ) : null}
                      {x.compra != null ? (
                        <span className="axr-adm-pill axr-adm-pill--ok">
                          {L.pBought} · {eur(x.compra)}
                        </span>
                      ) : null}
                      {x.baja ? <span className="axr-adm-pill axr-adm-pill--bad">{L.pUnsub}</span> : null}
                    </span>
                  </td>
                  <td>
                    {x.principal ? (
                      <a href={`/admin/newsletter/ver?id=${x.id}`} target="_blank" rel="noreferrer" className="axr-nl-ver">
                        {L.see} ↗
                      </a>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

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

const preset0 = (sp: Params) => (sp.desde && sp.hasta ? "custom" : sp.p);

/** Las versiones de un día: mismo challenge principal y mismos relacionados. */
function agrupar(envios: Envio[]) {
  const g = new Map<string, { clave: string; principal: string | null; envios: Envio[] }>();
  for (const x of envios) {
    const clave = [x.principal ?? "-", ...x.rel].join(".");
    const v = g.get(clave) ?? { clave, principal: x.principal, envios: [] };
    v.envios.push(x);
    g.set(clave, v);
  }
  return [...g.values()].sort((a, b) => b.envios.length - a.envios.length);
}

function Mini({ n, t, bad, title }: { n: number | string; t: string; bad?: boolean; title?: string }) {
  return (
    <div className={`axr-nl-hoy__n${bad ? " is-bad" : ""}`} title={title}>
      <b>{n}</b>
      <span>{t}</span>
    </div>
  );
}

/** Línea mínima de la evolución diaria dentro de cada cifra (sin ejes: sólo la forma). */
function Spark({ serie }: { serie: (number | null)[] }) {
  const pts = serie.map((v, i) => [i, v] as const).filter((p): p is readonly [number, number] => p[1] != null);
  if (pts.length < 2) return null;
  const max = Math.max(...pts.map((p) => p[1]), 1);
  const W = 120;
  const H = 32;
  const x = (i: number) => (serie.length > 1 ? (i / (serie.length - 1)) * W : 0);
  const y = (v: number) => H - 2 - (v / max) * (H - 4);
  const d = pts.map(([i, v], k) => `${k ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const [li, lv] = pts[pts.length - 1];
  return (
    <svg className="axr-nl-spark" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden>
      <path d={`${d} L${x(li).toFixed(1)},${H} L${x(pts[0][0]).toFixed(1)},${H} Z`} className="axr-nl-spark__a" />
      <path d={d} className="axr-nl-spark__l" />
      <circle cx={x(li)} cy={y(lv)} r="2.5" className="axr-nl-spark__p" />
    </svg>
  );
}

function Kpi({ label, valor, sub, d, serie, clave, warn }: { label: string; valor: string; sub: string; d: React.ReactNode; serie: (number | null)[]; clave?: boolean; warn?: boolean }) {
  return (
    <article className={`${clave ? "is-key" : ""}${warn ? " is-warn" : ""}`}>
      <span>{label}</span>
      <div className="axr-nl-kpis__v">
        <b>{valor}</b>
        {d}
      </div>
      <small>{sub}</small>
      <Spark serie={serie} />
    </article>
  );
}

function Embudo({ e, L, pct, nota }: { e: Embudo; L: T; pct: (a: number, b: number) => string; nota: string }) {
  const filas: { k: string; n: number; base: number; sinMedir?: boolean }[] = [
    { k: L.fSent, n: e.enviados, base: e.enviados },
    { k: L.fOpened, n: e.abiertos, base: e.medibles, sinMedir: !e.medibles },
    { k: L.fClicked, n: e.clics, base: e.enviados },
    { k: L.fStarted, n: e.empezaron, base: e.enviados },
    { k: L.fBought, n: e.compras, base: e.enviados },
  ];
  return (
    <ol className="axr-nl-embudo">
      {filas.map((f, i) => {
        const w = f.base ? Math.max(f.n ? 2 : 0, (f.n / f.base) * 100) : 0;
        return (
          <li key={f.k} style={{ ["--w" as string]: `${w}%`, ["--i" as string]: i }} className={f.sinMedir ? "is-unk" : ""}>
            <div className="axr-nl-embudo__t">
              <span>{f.k}</span>
              <b>{f.sinMedir ? "—" : f.n}</b>
            </div>
            <div className="axr-nl-embudo__bar" title={`${f.k}: ${f.n} · ${pct(f.n, f.base)}`}>
              <i />
            </div>
            <small>{i === 0 ? "100 %" : f.sinMedir ? nota : `${pct(f.n, f.base)} ${i === 1 ? L.ofMeasurable : L.ofSent}`}</small>
          </li>
        );
      })}
    </ol>
  );
}

/** El calendario del periodo: cada día con newsletter, su envío y su % de clic (más hondo, más clic). */
function Calendario({ rango, porDia, sel, href, mesNombre, L, pct }: { rango: Rango; porDia: Dia[]; sel: string | null; href: (d: string) => string; mesNombre: (d: string) => string; L: T; pct: (a: number, b: number) => string }) {
  const datos = new Map(porDia.map((d) => [d.dia, d]));
  const meses: string[] = [];
  // Sólo los meses con alguna newsletter (o el último, si no hay ninguna): sin cuadrículas vacías.
  const conDatos = new Set(porDia.filter((d) => d.enviados + d.errores > 0).map((d) => d.dia.slice(0, 7)));
  for (let m = rango.hasta.slice(0, 7); m >= rango.desde.slice(0, 7) && meses.length < 6; m = masDias(`${m}-01`, -1).slice(0, 7)) if (conDatos.has(m) || (!conDatos.size && !meses.length)) meses.push(m);
  const maxCtr = Math.max(0.0001, ...porDia.map((d) => (d.enviados ? d.clics / d.enviados : 0)));
  const hoy = madrid().dia;
  return (
    <div className="axr-nl-cal">
      {meses.map((mes) => {
        const primero = `${mes}-01`;
        const dow = (new Date(`${primero}T12:00:00Z`).getUTCDay() + 6) % 7;
        const dias: (string | null)[] = Array.from({ length: dow }, () => null);
        for (let d = primero; d.startsWith(mes); d = masDias(d, 1)) dias.push(d);
        return (
          <div key={mes} className="axr-nl-cal__mes">
            <h3>{mesNombre(primero)}</h3>
            <div className="axr-nl-cal__grid">
              {L.week.map((w, i) => (
                <span key={i} className="axr-nl-cal__dow">
                  {w}
                </span>
              ))}
              {dias.map((d, i) => {
                if (!d) return <span key={`x${i}`} />;
                const x = datos.get(d);
                const fuera = d < rango.desde || d > rango.hasta;
                const num = Number(d.slice(8));
                if (!x || x.enviados + x.errores === 0 || fuera)
                  return (
                    <span key={d} className={`axr-nl-cal__d${fuera ? " is-out" : ""}${d === hoy ? " is-hoy" : ""}`}>
                      {num}
                    </span>
                  );
                const nivel = x.enviados ? Math.min(4, Math.ceil(((x.clics / x.enviados) / maxCtr) * 4)) : 0;
                return (
                  <Link key={d} href={href(d)} scroll={false} className={`axr-nl-cal__d has l${nivel}${d === sel ? " is-sel" : ""}${d === hoy ? " is-hoy" : ""}${x.errores ? " has-err" : ""}`} title={`${d} · ${x.enviados} · ${pct(x.clics, x.enviados)}`}>
                    <b>{num}</b>
                    <small>{x.enviados}</small>
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Barras apiladas por día: con clic, abierta sin clic, no abierta (o sin medir). */
function Diario({ dias, sel, etiqueta, href, L, pct }: { dias: Dia[]; sel: string | null; etiqueta: (d: string) => string; href: (d: string) => string; L: T; pct: (a: number, b: number) => string }) {
  const lista = dias.slice(-60);
  const max = Math.max(1, ...lista.map((x) => x.enviados));
  const cada = Math.max(1, Math.ceil(lista.length / 12));
  return (
    <div className="axr-nl-diario" role="img" aria-label={L.daily}>
      <div className="axr-nl-diario__plot">
        {lista.map((x, i) => {
          const clic = x.clics;
          const abierta = x.medibles ? Math.max(0, x.abiertos - x.clics) : 0;
          const resto = Math.max(0, x.enviados - clic - abierta);
          return (
            <Link key={x.dia} href={href(x.dia)} scroll={false} className={`axr-nl-diario__col${x.dia === sel ? " is-sel" : ""}`}>
              <div className="axr-nl-diario__stack" style={{ height: `${(x.enviados / max) * 100}%` }}>
                {resto ? <i className={x.medibles ? "is-n" : "is-u"} style={{ flexGrow: resto }} /> : null}
                {abierta ? <i className="is-o" style={{ flexGrow: abierta }} /> : null}
                {clic ? <i className="is-c" style={{ flexGrow: clic }} /> : null}
              </div>
              {i % cada === 0 || x.dia === sel ? <span className="axr-nl-diario__x">{etiqueta(x.dia)}</span> : null}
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
            </Link>
          );
        })}
      </div>
    </div>
  );
}
