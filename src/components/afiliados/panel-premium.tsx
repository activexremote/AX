"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import QRCode from "qrcode";

import { enlaceAfiliado } from "@/lib/afiliados/config";
import type { KitCopy } from "@/lib/afiliados/recursos";

// ══════════════════════════════════════════════════════════
//  Panel del afiliado (cliente)
//
//  Cabecera con lo que importa (disponible, camino al mínimo, próximo pago),
//  las cifras con su gráfico de 30 días y siete pestañas: resumen, enlaces
//  (con QR y botones para compartir), banners con su QR dentro, textos
//  listos, cómo vender, comisiones y datos de cobro. Todo lo que se pinta
//  llega ya calculado del servidor: aquí sólo se elige y se copia.
// ══════════════════════════════════════════════════════════

type Txt = Record<string, string>;

export type DestinoPanel = { path: string; label: string; banner: string; title: string };
export type FilaComision = { id: string; fecha: string; que: string; tipo: string; base: string; fee: string; estado: { k: "void" | "paid" | "ok" | "wait"; label: string; title?: string } };

export type DatosPanel = {
  base: string;
  codigo: string;
  locale: "es" | "en";
  t: Txt;
  kit: KitCopy;
  stats: {
    disponible: string;
    disponibleCents: number;
    minCents: number;
    min: string;
    enEspera: string;
    pagado: string;
    generado: string;
    clics30: number;
    clicsTotal: number;
    ventas: number;
    conversion: string;
    pct: number;
    progreso: string;
    proximoPago: string;
  };
  serie: { dia: string; etiqueta: string; clics: number; ventas: number; ganado: string }[];
  porCanal: { canal: string; clics: number }[];
  destinos: DestinoPanel[];
  comisiones: FilaComision[];
  pagos: { id: string; fecha: string; periodo: string; importe: string }[];
  formatos: { id: string; label: string; uso: string; w: number; h: number }[];
};

const TABS = ["resumen", "enlaces", "recursos", "textos", "vender", "comisiones", "cobro"] as const;
type Tab = (typeof TABS)[number];

export function PanelPremium({ datos, cobro }: { datos: DatosPanel; cobro: ReactNode }) {
  const { t, kit, stats } = datos;
  const [tab, setTab] = useState<Tab>("resumen");
  const [destino, setDestino] = useState(0);
  const [canal, setCanal] = useState("");

  // La pestaña en la URL (#enlaces…): se puede enlazar y sobrevive a recargar.
  useEffect(() => {
    const leer = () => {
      const h = window.location.hash.slice(1) as Tab;
      if ((TABS as readonly string[]).includes(h)) setTab(h);
    };
    leer();
    window.addEventListener("hashchange", leer);
    return () => window.removeEventListener("hashchange", leer);
  }, []);
  const ir = (x: Tab) => {
    setTab(x);
    history.replaceState(null, "", `#${x}`);
  };

  const d = datos.destinos[destino] ?? datos.destinos[0];
  const enlace = useMemo(() => enlaceAfiliado(datos.base, d.path, datos.codigo, canal), [datos.base, d.path, datos.codigo, canal]);

  return (
    <div className="axr-afp">
      <Cabecera datos={datos} enlace={enlace} />

      <div className="axr-afp__kpis">
        <Kpi icon="click" label={t.statClicks} value={String(stats.clics30)} />
        <Kpi icon="cart" label={t.statSales} value={String(stats.ventas)} />
        <Kpi icon="rate" label={t.statConversion} value={stats.conversion} />
        <Kpi icon="clock" label={t.statWaiting} value={stats.enEspera} />
        <Kpi icon="wallet" label={t.statPaid} value={stats.pagado} />
      </div>

      <nav className="axr-afp__tabs" role="tablist">
        {TABS.map((x) => (
          <button key={x} type="button" role="tab" aria-selected={tab === x} className={tab === x ? "is-on" : ""} onClick={() => ir(x)}>
            {kit.tabs[x]}
          </button>
        ))}
      </nav>

      <div className="axr-afp__panel" role="tabpanel">
        {tab === "resumen" && <Resumen datos={datos} ir={ir} />}
        {tab === "enlaces" && (
          <Enlaces datos={datos} destino={destino} setDestino={setDestino} canal={canal} setCanal={setCanal} enlace={enlace} />
        )}
        {tab === "recursos" && <Banners datos={datos} destino={destino} setDestino={setDestino} />}
        {tab === "textos" && <Textos datos={datos} destino={destino} setDestino={setDestino} />}
        {tab === "vender" && <Vender kit={kit} />}
        {tab === "comisiones" && <Comisiones datos={datos} />}
        {tab === "cobro" && cobro}
      </div>
    </div>
  );
}

// ── Cabecera ──────────────────────────────────────────────

function Cabecera({ datos, enlace }: { datos: DatosPanel; enlace: string }) {
  const { t, stats } = datos;
  const r = 52;
  const C = 2 * Math.PI * r;
  return (
    <section className="axr-afp__hero">
      <div className="axr-afp__glow" aria-hidden />
      <div className="axr-afp__hero-main">
        <span className="axr-afp__kicker">{t.kicker}</span>
        <h1>{t.panelTitle}</h1>
        <p>{t.panelLead}</p>
        <div className="axr-afp__code">
          <span>{t.code}</span>
          <b>{datos.codigo}</b>
          <Copiar texto={enlace} label={t.copyMain} hecho={t.genCopied} className="axr-afp__btn axr-afp__btn--gold" />
        </div>
      </div>
      <div className="axr-afp__hero-money">
        <div className="axr-afp__ring">
          <svg viewBox="0 0 120 120" aria-hidden>
            <circle cx="60" cy="60" r={r} className="axr-afp__ring-bg" />
            <circle cx="60" cy="60" r={r} className="axr-afp__ring-fg" strokeDasharray={C} strokeDashoffset={C * (1 - stats.pct / 100)} />
          </svg>
          <div>
            <small>{t.statAvailable}</small>
            <b>{stats.disponible}</b>
            <span>{stats.pct} %</span>
          </div>
        </div>
        <div className="axr-afp__money-meta">
          <p>{stats.progreso}</p>
          <p>
            <Ico name="calendar" /> {t.nextPay.replace("{date}", stats.proximoPago)}
          </p>
          <p>
            <Ico name="spark" /> {t.statEarned}: <b>{stats.generado}</b>
          </p>
        </div>
      </div>
    </section>
  );
}

function Kpi({ icon, label, value }: { icon: IcoName; label: string; value: string }) {
  return (
    <div className="axr-afp__kpi">
      <span className="axr-afp__kpi-ico">
        <Ico name={icon} />
      </span>
      <b>{value}</b>
      <small>{label}</small>
    </div>
  );
}

// ── Resumen ───────────────────────────────────────────────

function Resumen({ datos, ir }: { datos: DatosPanel; ir: (x: Tab) => void }) {
  const { t, kit } = datos;
  const max = Math.max(1, ...datos.serie.map((s) => s.clics));
  const totalCanal = Math.max(1, ...datos.porCanal.map((c) => c.clics));
  const vacio = datos.stats.clicsTotal === 0;
  return (
    <div className="axr-afp__grid">
      <div className="axr-afp__card axr-afp__card--wide">
        <div className="axr-afp__card-head">
          <h2>{t.chartTitle}</h2>
          <span className="axr-afp__legend">
            <i className="is-clics" /> {t.legendClicks} <i className="is-ventas" /> {t.legendSales}
          </span>
        </div>
        <div className="axr-afp__chart" role="img" aria-label={t.chartTitle}>
          {datos.serie.map((s) => (
            <div key={s.dia} className="axr-afp__col" title={`${s.etiqueta} · ${s.clics} ${t.legendClicks} · ${s.ventas} ${t.legendSales} · ${s.ganado}`}>
              {s.ventas > 0 && <span className="axr-afp__dot">{s.ventas}</span>}
              <i style={{ height: `${Math.max(s.clics ? 6 : 2, (s.clics / max) * 100)}%` }} className={s.clics ? "" : "is-zero"} />
            </div>
          ))}
        </div>
        <div className="axr-afp__axis">
          <span>{datos.serie[0]?.etiqueta}</span>
          <span>{datos.serie[datos.serie.length - 1]?.etiqueta}</span>
        </div>
        {vacio && (
          <div className="axr-afp__empty">
            <p>{t.noClicks}</p>
            <div>
              <button type="button" className="axr-afp__btn" onClick={() => ir("enlaces")}>
                {t.ctaLinks}
              </button>
              <button type="button" className="axr-afp__btn axr-afp__btn--ghost" onClick={() => ir("recursos")}>
                {t.ctaBanners}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="axr-afp__card">
        <h2>{t.channelsTitle}</h2>
        {datos.porCanal.length ? (
          <ul className="axr-afp__bars">
            {datos.porCanal.slice(0, 8).map((c) => (
              <li key={c.canal}>
                <span>{c.canal || t.channelNone}</span>
                <i style={{ width: `${(c.clics / totalCanal) * 100}%` }} />
                <b>{c.clics}</b>
              </li>
            ))}
          </ul>
        ) : (
          <p className="axr-afp__muted">{t.channelEmpty}</p>
        )}
      </div>

      <div className="axr-afp__card">
        <h2>{t.stepsTitle}</h2>
        <ol className="axr-afp__steps">
          <li className={datos.stats.clicsTotal ? "is-done" : ""}>
            <b>{t.step1}</b>
            <span>{t.step1d}</span>
          </li>
          <li className={datos.stats.ventas ? "is-done" : ""}>
            <b>{t.step2}</b>
            <span>{t.step2d}</span>
          </li>
          <li className={datos.stats.disponibleCents >= datos.stats.minCents ? "is-done" : ""}>
            <b>{t.step3}</b>
            <span>{t.step3d}</span>
          </li>
        </ol>
      </div>

      <div className="axr-afp__card axr-afp__card--wide">
        <div className="axr-afp__card-head">
          <h2>{t.recentTitle}</h2>
          {datos.comisiones.length > 0 && (
            <button type="button" className="axr-afp__link" onClick={() => ir("comisiones")}>
              {t.seeAll} →
            </button>
          )}
        </div>
        {datos.comisiones.length ? <TablaComisiones filas={datos.comisiones.slice(0, 5)} t={t} /> : <p className="axr-afp__muted">{t.noSales}</p>}
      </div>

      <div className="axr-afp__card axr-afp__card--wide axr-afp__tipbox">
        <Ico name="spark" />
        <p>{kit.tips[0]}</p>
        <button type="button" className="axr-afp__link" onClick={() => ir("vender")}>
          {t.moreTips} →
        </button>
      </div>
    </div>
  );
}

// ── Enlaces ───────────────────────────────────────────────

function Selector({ datos, destino, setDestino, label }: { datos: DatosPanel; destino: number; setDestino: (n: number) => void; label: string }) {
  return (
    <label className="axr-afp__field">
      <span>{label}</span>
      <select value={destino} onChange={(e) => setDestino(Number(e.target.value))}>
        {datos.destinos.map((x, i) => (
          <option key={x.path} value={i}>
            {x.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function Enlaces({
  datos,
  destino,
  setDestino,
  canal,
  setCanal,
  enlace,
}: {
  datos: DatosPanel;
  destino: number;
  setDestino: (n: number) => void;
  canal: string;
  setCanal: (s: string) => void;
  enlace: string;
}) {
  const { t } = datos;
  const qr = useQr(enlace);
  const texto = t.shareText;
  const share = [
    { k: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${texto} ${enlace}`)}` },
    { k: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(enlace)}` },
    { k: "X", href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(texto)}&url=${encodeURIComponent(enlace)}` },
    { k: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(enlace)}` },
    { k: "Email", href: `mailto:?subject=${encodeURIComponent("45 MIN CHALLENGES")}&body=${encodeURIComponent(`${texto}\n\n${enlace}`)}` },
  ];
  const canales = ["instagram", "linkedin", "whatsapp", "newsletter", "youtube", "tiktok"];
  return (
    <div className="axr-afp__grid">
      <div className="axr-afp__card axr-afp__card--wide">
        <h2>{t.genTitle}</h2>
        <p className="axr-afp__muted">{t.genLead}</p>
        <div className="axr-afp__form2">
          <Selector datos={datos} destino={destino} setDestino={setDestino} label={t.genDest} />
          <label className="axr-afp__field">
            <span>{t.genChannel}</span>
            <input type="text" value={canal} maxLength={40} placeholder="instagram" onChange={(e) => setCanal(e.target.value)} />
          </label>
        </div>
        <div className="axr-afp__chips">
          {canales.map((c) => (
            <button key={c} type="button" className={canal === c ? "is-on" : ""} onClick={() => setCanal(canal === c ? "" : c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="axr-afp__url">
          <code>{enlace}</code>
          <Copiar texto={enlace} label={t.genCopy} hecho={t.genCopied} className="axr-afp__btn" />
        </div>
        <div className="axr-afp__share">
          <span>{t.genShare}</span>
          {share.map((s) => (
            <a key={s.k} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.k}
            </a>
          ))}
        </div>
      </div>
      <div className="axr-afp__card axr-afp__qr">
        <h2>{datos.kit.qrTitle}</h2>
        <p className="axr-afp__muted">{datos.kit.qrLead}</p>
        {qr ? <img src={qr} alt="" width={220} height={220} /> : <div className="axr-afp__qr-ph" />}
        {qr && (
          <a className="axr-afp__btn" href={qr} download={`qr-${datos.codigo}.png`}>
            {datos.kit.qrDownload}
          </a>
        )}
      </div>
    </div>
  );
}

function useQr(texto: string) {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    let vivo = true;
    QRCode.toDataURL(texto, { margin: 2, width: 720, errorCorrectionLevel: "M", color: { dark: "#07060D", light: "#FFFFFF" } })
      .then((u) => vivo && setSrc(u))
      .catch(() => undefined);
    return () => {
      vivo = false;
    };
  }, [texto]);
  return src;
}

// ── Banners ───────────────────────────────────────────────

function Banners({ datos, destino, setDestino }: { datos: DatosPanel; destino: number; setDestino: (n: number) => void }) {
  const { kit } = datos;
  const d = datos.destinos[destino] ?? datos.destinos[0];
  const src = (f: string, dl = false) => `/afiliados/banner/${f}?d=${encodeURIComponent(d.banner)}&lang=${datos.locale}${dl ? "&dl=1" : ""}`;
  return (
    <div className="axr-afp__stack">
      <div className="axr-afp__card">
        <h2>{kit.bannersTitle}</h2>
        <p className="axr-afp__muted">{kit.bannersLead}</p>
        <Selector datos={datos} destino={destino} setDestino={setDestino} label={kit.bannersWhat} />
      </div>
      <div className="axr-afp__banners">
        {datos.formatos.map((f) => (
          <figure key={`${f.id}-${d.banner}`} className={`axr-afp__banner is-${f.id}`}>
            <a href={src(f.id)} target="_blank" rel="noopener" className="axr-afp__banner-img" style={{ aspectRatio: `${f.w} / ${f.h}` }}>
              <img src={src(f.id)} alt={`${kit.bannersTitle} · ${f.label}`} loading="lazy" />
            </a>
            <figcaption>
              <div>
                <b>{f.label}</b>
                <small>
                  {f.w}×{f.h} · {f.uso}
                </small>
              </div>
              <a className="axr-afp__btn" href={src(f.id, true)} download>
                <Ico name="download" /> {kit.bannersDownload}
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="axr-afp__note">{kit.disclosure}</p>
    </div>
  );
}

// ── Textos ────────────────────────────────────────────────

function Textos({ datos, destino, setDestino }: { datos: DatosPanel; destino: number; setDestino: (n: number) => void }) {
  const { kit, t } = datos;
  const d = datos.destinos[destino] ?? datos.destinos[0];
  return (
    <div className="axr-afp__stack">
      <div className="axr-afp__card">
        <h2>{kit.textsTitle}</h2>
        <p className="axr-afp__muted">{kit.textsLead}</p>
        <Selector datos={datos} destino={destino} setDestino={setDestino} label={kit.textsFor} />
      </div>
      <div className="axr-afp__texts">
        {kit.templates.map((p) => {
          const link = enlaceAfiliado(datos.base, d.path, datos.codigo, p.utm);
          const texto = p.texto.replaceAll("{title}", d.title).replaceAll("{link}", link);
          return (
            <article key={p.canal} className="axr-afp__text">
              <header>
                <b>{p.canal}</b>
                <small>{p.etiqueta}</small>
              </header>
              <pre>{texto}</pre>
              <Copiar texto={texto} label={kit.copy} hecho={kit.copied} className="axr-afp__btn axr-afp__btn--ghost" />
            </article>
          );
        })}
      </div>
      <p className="axr-afp__note">
        {kit.disclosure} {t.textsHint}
      </p>
    </div>
  );
}

// ── Cómo vender ───────────────────────────────────────────

function Vender({ kit }: { kit: KitCopy }) {
  return (
    <div className="axr-afp__stack">
      <div className="axr-afp__card">
        <h2>{kit.sellTitle}</h2>
        <p className="axr-afp__muted">{kit.sellLead}</p>
        <div className="axr-afp__args">
          {kit.sell.map(([h, p], i) => (
            <div key={h} className="axr-afp__arg">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <b>{h}</b>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="axr-afp__grid">
        <div className="axr-afp__card">
          <h2>{kit.objTitle}</h2>
          <dl className="axr-afp__obj">
            {kit.objections.map(([q, a]) => (
              <div key={q}>
                <dt>{q}</dt>
                <dd>{a}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="axr-afp__card">
          <h2>{kit.whoTitle}</h2>
          <ul className="axr-afp__who">
            {kit.who.map(([h, p]) => (
              <li key={h}>
                <b>{h}</b>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="axr-afp__card">
          <h2>{kit.tipsTitle}</h2>
          <ul className="axr-afp__checks">
            {kit.tips.map((x) => (
              <li key={x}>
                <Ico name="check" /> {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="axr-afp__card axr-afp__card--rules">
          <h2>{kit.rulesTitle}</h2>
          <p className="axr-afp__muted">{kit.rulesLead}</p>
          <ul className="axr-afp__checks is-no">
            {kit.rules.map((x) => (
              <li key={x}>
                <Ico name="x" /> {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// ── Comisiones ────────────────────────────────────────────

function TablaComisiones({ filas, t }: { filas: FilaComision[]; t: Txt }) {
  return (
    <div className="axr-afp__scroll">
      <table className="axr-afp__table">
        <thead>
          <tr>
            <th>{t.colDate}</th>
            <th>{t.colWhat}</th>
            <th className="num">{t.colBase}</th>
            <th className="num">{t.colFee}</th>
            <th>{t.colState}</th>
          </tr>
        </thead>
        <tbody>
          {filas.map((x) => (
            <tr key={x.id}>
              <td>{x.fecha}</td>
              <td>
                {x.que}
                <small>{x.tipo}</small>
              </td>
              <td className="num">{x.base}</td>
              <td className="num">
                <b>{x.fee}</b>
              </td>
              <td>
                <span className={`axr-afp__pill is-${x.estado.k}`} title={x.estado.title}>
                  {x.estado.label}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Comisiones({ datos }: { datos: DatosPanel }) {
  const { t } = datos;
  return (
    <div className="axr-afp__stack">
      <div className="axr-afp__card">
        <h2>{t.salesTitle}</h2>
        {datos.comisiones.length ? <TablaComisiones filas={datos.comisiones} t={t} /> : <p className="axr-afp__muted">{t.noSales}</p>}
      </div>
      <div className="axr-afp__card">
        <h2>{t.paysTitle}</h2>
        {datos.pagos.length ? (
          <ul className="axr-afp__payouts">
            {datos.pagos.map((p) => (
              <li key={p.id}>
                <span>
                  {p.fecha} · {p.periodo}
                </span>
                <b>{p.importe}</b>
              </li>
            ))}
          </ul>
        ) : (
          <p className="axr-afp__muted">{t.noPayouts}</p>
        )}
      </div>
    </div>
  );
}

// ── Piezas ────────────────────────────────────────────────

export function Copiar({ texto, label, hecho, className }: { texto: string; label: string; hecho: string; className?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(texto);
          setOk(true);
          setTimeout(() => setOk(false), 1800);
        } catch {
          // Sin portapapeles: el texto está a la vista para copiarlo a mano.
        }
      }}
    >
      <Ico name={ok ? "check" : "copy"} /> {ok ? hecho : label}
    </button>
  );
}

type IcoName = "click" | "cart" | "rate" | "clock" | "wallet" | "calendar" | "spark" | "check" | "x" | "copy" | "download";

export function Ico({ name }: { name: IcoName }) {
  const p: Record<IcoName, ReactNode> = {
    click: <path d="M9 9l10 4-4 1.5L13.5 19 9 9zM4 4l2 2M10 2v3M2 10h3" />,
    cart: <path d="M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 7H6.2M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM17 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />,
    rate: <path d="M4 20 20 4M7 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />,
    clock: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2" />,
    wallet: <path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7zm0 0 2.5-3H17v3M16 13.5h2" />,
    calendar: <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />,
    spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />,
    check: <path d="m5 12.5 4.5 4.5L19 7" />,
    x: <path d="M6 6l12 12M18 6 6 18" />,
    copy: <path d="M9 9h10v11H9zM5 15V4h10" />,
    download: <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />,
  };
  return (
    <svg className="axr-afp__ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {p[name]}
    </svg>
  );
}
