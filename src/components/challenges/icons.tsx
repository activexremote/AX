// Iconos de trazo de 45 MIN CHALLENGES. Sustituyen a los emojis: se ven igual
// en todos los sistemas y heredan el color del texto (currentColor).

type Props = { name: IconName; size?: number; className?: string };

export type IconName =
  | "result"
  | "template"
  | "checklist"
  | "play"
  | "lock"
  | "laptop"
  | "phone"
  | "clock"
  | "check"
  | "shield"
  | "spark"
  | "arrow";

const PATHS: Record<IconName, React.ReactNode> = {
  result: (
    <>
      <path d="M5 19c1.5-4 4-7 8-9l1 1c-2 4-5 6.5-9 8z" />
      <path d="M13 10c1.5-3 4-5 7-6-1 3-3 5.5-6 7" />
      <path d="M8 13l-3-1 2-3h3M11 16l1 3 3-2v-3" />
    </>
  ),
  template: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2.5" />
      <path d="M4 9h16M9 9v11" />
    </>
  ),
  checklist: (
    <>
      <path d="M4 6l1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17" />
      <path d="M11 6.5h9M11 12.5h9M11 18.5h9" />
    </>
  ),
  play: <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none" />,
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  laptop: (
    <>
      <rect x="5" y="5" width="14" height="10" rx="1.5" />
      <path d="M3 19h18" />
    </>
  ),
  phone: (
    <>
      <rect x="7.5" y="3" width="9" height="18" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l3 2" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  shield: (
    <>
      <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  spark: <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
};

export function ChIcon({ name, size = 20, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {PATHS[name]}
    </svg>
  );
}
