import { TOOL_LOGOS } from "@/components/challenges/tool-logos";

// El icono de una herramienta: su logo (Simple Icons) en una pastilla, o un
// monograma con sus iniciales si no hay logo fiable.
export function ToolBadge({ name, size = 30 }: { name: string; size?: number }) {
  const logo = TOOL_LOGOS[name];
  const initials = name
    .replace(/\(.*?\)/g, "")
    .split(/[\s·.-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
  return (
    <span className="axr-tb" title={name} style={{ width: size, height: size, ["--tb" as string]: logo?.hex ?? "#e3c27a" }}>
      {logo ? (
        <svg viewBox="0 0 24 24" width={size * 0.56} height={size * 0.56} role="img" aria-label={name}>
          <path d={logo.path} fill="currentColor" />
        </svg>
      ) : (
        <b aria-label={name}>{initials}</b>
      )}
    </span>
  );
}
