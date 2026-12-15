import {
  MapPin,
  PackageSearch,
  ShieldCheck,
  UserRoundSearch,
} from "lucide-react";

export const ArrowUpRight = ({ className = "h-3.5 w-3.5" }) => (
  <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" className={className}>
    <path
      d="M3.5 10.5L10.5 3.5M10.5 3.5H4.6M10.5 3.5V9.4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
    />
  </svg>
);

export const ArrowDownRight = ({ className = "h-5 w-5" }) => (
  <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={className}>
    <path
      d="M4.5 4.5L13.5 13.5M13.5 13.5H6.2M13.5 13.5V6.2"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
    />
  </svg>
);

const ArrowRight = ({ className = "h-3.5 w-3.5" }) => (
  <svg viewBox="0 0 14 14" fill="none" aria-hidden="true" className={className}>
    <path
      d="M2.5 7h9M8 3.2 11.7 7 8 10.8"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const base =
  "group/btn inline-flex items-center gap-3 rounded-xl text-sm font-medium tracking-[-0.01em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40";

const justifyMap = {
  center: "justify-center",
  between: "justify-between",
};

const variants = {
  primary:
    "h-11 bg-ink pl-5 pr-1.5 text-canvas hover:bg-[#262521] focus-visible:outline-ink",
  outline:
    "h-11 border border-line bg-white pl-5 pr-1.5 text-ink hover:border-ink/60 hover:bg-panel focus-visible:outline-ink",
  accent:
    "h-11 bg-accent pl-5 pr-1.5 text-ink hover:bg-[#E84500] focus-visible:outline-accent",
  white:
    "h-11 bg-canvas pl-5 pr-1.5 text-ink hover:bg-white focus-visible:outline-canvas",
  "outline-light":
    "h-11 border border-night-line pl-5 pr-1.5 text-night-text hover:border-night-muted hover:bg-night-raised focus-visible:outline-accent",
  ghost:
    "h-9 gap-2 px-0 text-ink hover:text-accent-ink focus-visible:outline-accent",
};

const badge = {
  primary: "bg-canvas text-ink",
  outline: "bg-ink text-canvas",
  accent: "bg-canvas text-ink",
  white: "bg-ink text-canvas",
  "outline-light": "bg-canvas text-ink",
  ghost: "text-current",
};

const Button = ({
  as = "button",
  variant = "primary",
  justify = "center",
  className = "",
  children,
  arrow = true,
  type,
  ...props
}) => {
  const Cmp = as;
  return (
    <Cmp
      className={`${base} ${justifyMap[justify]} ${variants[variant]} ${className}`}
      {...(as === "button" ? { type: type || "button" } : {})}
      {...props}
    >
      {children}
      {arrow && (
        <span
          aria-hidden="true"
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${badge[variant]}`}
        >
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
        </span>
      )}
    </Cmp>
  );
};

const iconComponents = {
  brand: ShieldCheck,
  executive: UserRoundSearch,
  location: MapPin,
  product: PackageSearch,
};

export const SurfaceIcon = ({ name, className = "h-6 w-6" }) => {
  const Icon = iconComponents[name] || iconComponents.brand;
  return (
    <Icon
      aria-hidden="true"
      strokeWidth={1.5}
      className={className}
    />
  );
};

const tagTones = {
  muted: "border-line text-muted",
  accent: "border-accent/45 bg-accent-soft text-accent-ink",
  ok: "border-ok/40 text-ok",
  warn: "border-warn/40 text-warn",
  danger: "border-danger/40 text-danger",
};

const tagTonesDark = {
  muted: "border-night-line text-night-muted",
  accent: "border-accent/50 bg-accent/10 text-accent",
  ok: "border-ok/60 bg-ok/10 text-[#8FCB75]",
  warn: "border-warn/70 bg-warn/10 text-[#E2B45C]",
  danger: "border-danger/70 bg-danger/10 text-[#F08A78]",
};

const dotTones = {
  muted: "bg-muted",
  accent: "bg-accent",
  ok: "bg-ok",
  warn: "bg-warn",
  danger: "bg-danger",
};

const dotTonesDark = {
  muted: "bg-night-muted",
  accent: "bg-accent",
  ok: "bg-[#8FCB75]",
  warn: "bg-[#E2B45C]",
  danger: "bg-[#F08A78]",
};

export const Tag = ({
  children,
  tone = "muted",
  dot = false,
  onDark = false,
  className = "",
}) => (
  <span
    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xs border border-line px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] ${
      (onDark ? tagTonesDark : tagTones)[tone]
    } ${className}`}
  >
    {dot && (
      <span
        aria-hidden="true"
        className={`h-1 w-1 rounded-full ${
          (onDark ? dotTonesDark : dotTones)[tone]
        }`}
      />
    )}
    {children}
  </span>
);

export const SectionHead = ({ label, index, aside, onDark = false }) => (
  <div
    className={`flex items-center justify-between gap-4 border-b pb-4 font-mono text-[10px] uppercase tracking-[0.16em] ${
      onDark ? "border-night-line text-night-muted" : "border-line text-muted"
    }`}
  >
    <span className="flex min-w-0 items-center gap-2.5">
      <ArrowDownRight
        className={`h-3.5 w-3.5 shrink-0 ${onDark ? "text-accent" : "text-accent-ink"}`}
      />
      <span className="truncate">{label}</span>
    </span>
    <span className="flex shrink-0 items-center gap-4">
      {aside && (
        <span className={`hidden sm:inline ${onDark ? "text-night-muted" : "text-faint"}`}>
          {aside}
        </span>
      )}
      <span className={onDark ? "text-night-muted" : "text-faint"}>/{index}</span>
    </span>
  </div>
);

export const CropMarks = ({ className = "" }) => (
  <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
    <span className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 bg-current" />
    <span className="absolute -right-[3px] -top-[3px] h-1.5 w-1.5 bg-current" />
    <span className="absolute -bottom-[3px] -left-[3px] h-1.5 w-1.5 bg-current" />
    <span className="absolute -bottom-[3px] -right-[3px] h-1.5 w-1.5 bg-current" />
  </div>
);

export const Rings = ({ className = "" }) => (
  <svg
    viewBox="0 0 800 800"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none absolute ${className}`}
  >
    <g stroke="currentColor" strokeWidth="1">
      <circle cx="400" cy="400" r="180" />
      <circle cx="400" cy="400" r="260" />
      <circle cx="400" cy="400" r="340" />
      <circle cx="400" cy="400" r="420" />
      <path d="M400 0v800M0 400h800" />
    </g>
  </svg>
);

export default Button;
