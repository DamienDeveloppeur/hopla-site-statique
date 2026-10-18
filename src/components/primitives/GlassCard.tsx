import { cn } from "@/lib/design";

type GlassCardProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Intensité du verre dépoli. */
  intensity?: "soft" | "strong";
  /** Rayon des coins. */
  radius?: "tile" | "card" | "shell";
  /** Liseré lumineux supérieur, comme sur le visuel. */
  sheen?: boolean;
};

const radii = {
  tile: "rounded-tile",
  card: "rounded-card",
  shell: "rounded-shell",
} as const;

/**
 * Carte en verre dépoli — brique de base des blocs du visuel.
 */
export function GlassCard({
  className,
  children,
  intensity = "soft",
  radius = "card",
  sheen = true,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden",
        radius === "shell" ? radii.shell : radii[radius],
        intensity === "strong" ? "glass-strong" : "glass",
        className,
      )}
      {...props}
    >
      {sheen ? (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.95),transparent)]"
        />
      ) : null}
      {children}
    </div>
  );
}

/** Carte opaque classique (fond blanc, ombre douce). */
export function SurfaceCard({
  className,
  children,
  radius = "card",
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative border border-line bg-white shadow-card",
        radii[radius],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * « Cadre écran » du visuel : grande carte arrondie avec dégradé pastel en
 * tête, nuage en bas et contenu en dessous.
 */
export function ScreenFrame({
  className,
  children,
  gradient,
}: {
  className?: string;
  children: React.ReactNode;
  gradient: string;
}) {
  return (
    <div
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-frame bg-white shadow-card ring-1 ring-line",
        "transition-shadow duration-500 ease-out hover:shadow-lift",
        className,
      )}
    >
      <div className={cn("relative shrink-0 overflow-hidden", gradient)}>{children}</div>
    </div>
  );
}
