import { cn } from "@/lib/design";

type GlowProps = {
  /** Classe de couleur, typiquement issue de `glows`. */
  color?: string;
  /** Taille relative du halo. */
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  animate?: boolean;
};

const sizes = {
  sm: "size-40 blur-3xl",
  md: "size-72 blur-[80px]",
  lg: "size-[28rem] blur-[110px]",
  xl: "size-[42rem] blur-[140px]",
} as const;

/** Halo lumineux flou — les « lueurs » pastel du visuel. */
export function GlowBlob({
  color = "bg-lilac-300/55",
  size = "lg",
  className,
  animate = true,
}: GlowProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full",
        sizes[size],
        color,
        animate && "animate-drift",
        className,
      )}
    />
  );
}

/**
 * Nuage stylisé — présent en bas des cartes du visuel.
 * `variant` change la silhouette pour éviter la répétition.
 */
export function Cloud({
  className,
  variant = "a",
}: {
  className?: string;
  variant?: "a" | "b";
}) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute", className)}>
      <svg viewBox="0 0 320 120" className="w-full" role="presentation">
        <defs>
          <linearGradient id={`cloud-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f9f3e8" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#f9f3e8" stopOpacity="0.82" />
          </linearGradient>
        </defs>
        <path
          d={
            variant === "a"
              ? "M0 120V74c0-19 15-34 34-34 7 0 13 2 19 5 6-24 27-41 52-41 24 0 44 15 51 36 5-3 11-4 17-4 19 0 34 15 34 34v50Z"
              : "M320 120V64c0-21-17-38-38-38-6 0-12 1-17 4C255 8 234-4 210-4c-27 0-49 19-53 45-4-2-9-3-14-3-19 0-35 16-35 35v47Z"
          }
          fill={`url(#cloud-${variant})`}
        />
      </svg>
    </div>
  );
}

/** Fine ligne verticale lumineuse, comme au centre de la 3e carte du visuel. */
export function LightSeam({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute top-0 bottom-0 w-px bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.95),transparent)]",
        className,
      )}
    />
  );
}
