export type IconName =
  | "arrow"
  | "expand"
  | "close"
  | "chevron"
  | "check"
  | "mail"
  | "phone"
  | "github"
  | "download"
  | "globe"
  | "database"
  | "home"
  | "grid"
  | "briefcase"
  | "layers"
  | "code"
  | "steps"
  | "message"
  | "user";

const paths: Record<IconName, React.ReactNode> = {
  arrow: <path d="M6 18 18 6M6 6h12v12" />,
  expand: <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  chevron: <path d="m9 5 7 7-7 7" />,
  check: <path d="m5 12 4 4L19 6" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  phone: (
    <path d="m8 3 3 5-3 3a13 13 0 0 0 5 5l3-3 5 3c0 3-2 5-5 5C9 21 3 15 3 8c0-3 2-5 5-5Z" />
  ),
  github: (
    <path d="M9 19c-4 1-4-2-6-2m12 5v-4c0-1-.3-2-1-2 4-.5 7-2 7-7a5 5 0 0 0-2-4 5 5 0 0 0 0-4s-2 0-4 2a14 14 0 0 0-6 0C7 1 5 1 5 1a5 5 0 0 0 0 4 5 5 0 0 0-2 4c0 5 3 6.5 7 7-.7.5-1 1.5-1 2v4" />
  ),
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <path d="M3 12h18" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" />
    </>
  ),
  home: (
    <>
      <path d="m3 10 9-7 9 7v10H3Z" />
      <path d="M9 20v-8h6v8" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="14" rx="2" />
      <path d="M8 7V3h8v4M3 12c5 4 13 4 18 0M12 12v4" />
    </>
  ),
  layers: <path d="m3 7 9-5 9 5-9 5ZM3 12l9 5 9-5M3 17l9 5 9-5" />,
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18" />,
  steps: <path d="M3 4h18v5H3ZM3 15h18v5H3Z" />,
  message: <path d="M4 3h16v14H9l-5 4ZM8 7h8M8 12h5" />,
  user: (
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M4 22v-3a8 8 0 0 1 16 0v3" />
    </>
  ),
};

export function Icon({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      className={`icon ${className}`}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
