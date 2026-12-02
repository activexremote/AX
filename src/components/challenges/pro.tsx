import type { DownloadFile, Pro, ToolOption } from "@/lib/challenges/videos/types";

// Herramientas (la elegida y dos alternativas, con su enlace de alta),
// descargables y trucos de un challenge. Las herramientas se enseñan también
// en la página pública; las descargas sólo se abren con acceso.

export type ProLabels = {
  toolsTitle: string;
  toolsLead: string;
  pick: string;
  alt: string;
  signup: string;
  plan: string;
  deal: string;
  verified: string;
  filesTitle: string;
  filesLead: string;
  download: string;
  locked: string;
  tricksTitle: string;
};

function Tool({ t, chosen, labels }: { t: ToolOption; chosen?: boolean; labels: ProLabels }) {
  return (
    <div className={`axr-ch-tool${chosen ? " is-pick" : ""}`}>
      <span className="axr-ch-tool__tag">{chosen ? labels.pick : labels.alt}</span>
      <b>{t.name}</b>
      <p>{t.why}</p>
      <small>
        {labels.plan}: {t.plan}
      </small>
      {t.deal && (
        <a className="axr-ch-tool__deal" href={t.deal.url} target="_blank" rel="noopener noreferrer">
          {labels.deal}: {t.deal.text}
        </a>
      )}
      <a className="axr-ch-tool__go" href={t.signup} target="_blank" rel="noopener noreferrer">
        {labels.signup} ↗
      </a>
    </div>
  );
}

export function ToolStack({ pro, labels }: { pro: Pro; labels: ProLabels }) {
  return (
    <div className="axr-ch-stack">
      <h2>{labels.toolsTitle}</h2>
      <p className="axr-ch-sec__lead">{labels.toolsLead}</p>
      {pro.tools.map((job) => (
        <div key={job.job} className="axr-ch-stack__job">
          <h3>{job.job}</h3>
          <p className="axr-ch-stack__why">{job.reason}</p>
          <div className="axr-ch-stack__row">
            <Tool t={job.pick} chosen labels={labels} />
            {job.alternatives.map((a) => (
              <Tool key={a.name} t={a} labels={labels} />
            ))}
          </div>
        </div>
      ))}
      <small className="axr-ch-stack__verified">{labels.verified.replace("{fecha}", pro.verifiedAt)}</small>
    </div>
  );
}

export function Downloads({ slug, files, labels, open }: { slug: string; files: readonly DownloadFile[]; labels: ProLabels; open: boolean }) {
  return (
    <div className="axr-ch-files">
      <h2>{labels.filesTitle}</h2>
      <p className="axr-ch-sec__lead">{labels.filesLead}</p>
      <ul>
        {files.map((f) => (
          <li key={f.file}>
            <span className="axr-ch-files__ext">{f.file.split(".").pop()?.toUpperCase()}</span>
            <div>
              <b>{f.label}</b>
              <p>{f.description}</p>
            </div>
            {open ? (
              <a className="axr-ch-files__go" href={`/challenges/${slug}/descargas/${encodeURIComponent(f.file)}`} download>
                {labels.download} ↓
              </a>
            ) : (
              <span className="axr-ch-files__lock">{labels.locked}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Tricks({ pro, labels }: { pro: Pro; labels: ProLabels }) {
  if (!pro.tricks.length) return null;
  return (
    <div className="axr-ch-tricks">
      <h2>{labels.tricksTitle}</h2>
      <ol>
        {pro.tricks.map((t) => (
          <li key={t.title}>
            <b>{t.title}</b>
            <p>{t.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
