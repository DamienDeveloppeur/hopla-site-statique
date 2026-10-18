import { cn, tones, type Tone } from "@/lib/design";

type PillProps = {
  children: React.ReactNode;
  tone?: Tone;
  icon?: React.ReactNode;
  /** `soft` = pastille colorée (visuel), `glass` = verre dépoli, `solid` = fond sombre. */
  variant?: "soft" | "glass" | "solid" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeMap = {
  sm: "h-7 gap-1.5 px-3 text-[0.6875rem]",
  md: "h-9 gap-2 px-3.5 text-xs",
  lg: "h-11 gap-2 px-4 text-[0.8125rem]",
} as const;

/**
 * Pastille de contenu — l'élément récurrent du visuel : « AI Rewrites »,
 * « Auto-Reply », « Your Voice », « Casual », « Professional »…
 */
export function Pill({
  children,
  tone = "ink",
  icon,
  variant = "soft",
  size = "md",
  className,
}: PillProps) {
  const t = tones[tone];

  const look = {
    soft: cn("ring-1 ring-inset", t.pill),
    glass: "glass text-ink-700",
    solid: "bg-ink-900 text-white",
    outline: "border border-line-strong bg-white/60 text-ink-700 backdrop-blur-sm",
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill font-semibold tracking-[0.01em] whitespace-nowrap uppercase",
        sizeMap[size],
        look,
        className,
      )}
    >
      {icon ? <span className="grid size-3.5 place-items-center">{icon}</span> : null}
      {children}
    </span>
  );
}

type IconTileProps = {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
  size?: "sm" | "md" | "lg";
};

/** Tuile d'icône arrondie — même langage que les pastilles du visuel. */
export function IconTile({ children, tone = "lilac", className, size = "md" }: IconTileProps) {
  const sizeMap = {
    sm: "size-9 rounded-[0.875rem]",
    md: "size-11 rounded-tile",
    lg: "size-14 rounded-tile",
  } as const;

  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center shadow-soft ring-1 ring-white/60 ring-inset",
        sizeMap[size],
        tones[tone].icon,
        className,
      )}
    >
      {children}
    </span>
  );
}
