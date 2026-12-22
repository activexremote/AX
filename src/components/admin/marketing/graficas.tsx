// ══════════════════════════════════════════════════════════
//  Gráficas del panel de marketing que no necesitan estado: el embudo y las
//  barras horizontales apiladas. En HTML y CSS, con las mismas reglas que
//  las del panel de KPIs (components/admin/kpis/graficas.tsx): marcas finas,
//  el color sólo en las marcas y cada cifra también en texto.
// ══════════════════════════════════════════════════════════

export type PasoEmbudo = { label: string; value: number | null; text: string; hint?: string; ok?: boolean };

/** Un embudo: una barra por paso, larga en proporción al mayor; sin dato, una pista gris. */
export function Embudo({ pasos, label, color, colorFinal }: { pasos: PasoEmbudo[]; label: string; color: string; colorFinal: string }) {
  const max = Math.max(...pasos.map((p) => p.value ?? 0), 0) || 1;
  return (
    <ol className="axr-mk-funnel" aria-label={label}>
      {pasos.map((p, i) => (
        <li key={p.label} className={p.value == null ? "is-off" : undefined}>
          <span className="axr-mk-funnel__label">{p.label}</span>
          <span className="axr-mk-funnel__track">
            {p.value != null ? (
              <span
                className="axr-mk-funnel__bar"
                style={{ width: `${Math.max((p.value / max) * 100, p.value ? 1.5 : 0)}%`, background: i === pasos.length - 1 || p.ok ? colorFinal : color }}
              />
            ) : null}
          </span>
          <span className="axr-mk-funnel__value">
            <strong>{p.text}</strong>
            {p.hint ? <small>{p.hint}</small> : null}
          </span>
        </li>
      ))}
    </ol>
  );
}

export type Segmento = { key: string; label: string; color: string };

/** Barras horizontales apiladas: una fila por categoría, un segmento por clave; el total en la punta. */
export function Apiladas({
  rows,
  segmentos,
  label,
  fmt,
}: {
  rows: { label: string; values: Record<string, number> }[];
  segmentos: Segmento[];
  label: string;
  fmt: (v: number) => string;
}) {
  const total = (r: { values: Record<string, number> }) => segmentos.reduce((s, k) => s + (r.values[k.key] ?? 0), 0);
  const max = Math.max(...rows.map(total), 0) || 1;
  return (
    <figure className="axr-mk-stack" aria-label={label}>
      <div className="axr-kg__legend">
        {segmentos.map((s) => (
          <span key={s.key}>
            <i style={{ background: s.color }} aria-hidden />
            {s.label}
          </span>
        ))}
      </div>
      <ul>
        {rows.map((r) => {
          const t = total(r);
          return (
            <li key={r.label}>
              <span className="axr-mk-stack__label">{r.label}</span>
              <span className="axr-mk-stack__track" role="img" aria-label={`${r.label}: ${segmentos.map((s) => `${s.label} ${fmt(r.values[s.key] ?? 0)}`).join(", ")}`}>
                <span className="axr-mk-stack__bar" style={{ width: `${(t / max) * 82}%` }}>
                  {segmentos.map((s) =>
                    r.values[s.key] ? <span key={s.key} title={`${s.label}: ${fmt(r.values[s.key])}`} style={{ flexGrow: r.values[s.key], background: s.color }} /> : null,
                  )}
                </span>
                <span className="axr-mk-stack__value">{fmt(t)}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}
