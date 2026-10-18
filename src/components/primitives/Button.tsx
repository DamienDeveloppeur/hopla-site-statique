import { cn } from "@/lib/design";
import { ArrowRight, ChevronsRight } from "./icons";

type Variant = "primary" | "dark" | "outline" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  /** Affiche la pastille dégradée avec les chevrons, signature du visuel. */
  withChip?: boolean;
  icon?: React.ReactNode;
  className?: string;
} & Omit<React.ComponentPropsWithoutRef<"button">, "className" | "children"> &
  Omit<React.ComponentPropsWithoutRef<"a">, "className" | "children">;

const base =
  "group relative inline-flex select-none items-center justify-center font-semibold whitespace-nowrap " +
  "transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const sizes: Record<Size, string> = {
  sm: "h-10 gap-2 rounded-[1.25rem] px-4 text-[0.8125rem]",
  md: "h-12 gap-2.5 rounded-pill px-6 text-sm",
  lg: "h-14 gap-3 rounded-pill px-7 text-[0.9375rem]",
};

const variants: Record<Variant, string> = {
  primary: "bg-ink-900 text-white shadow-pill hover:bg-ink-700 hover:shadow-lift",
  dark: "bg-ink-900 text-white shadow-soft hover:bg-ink-700",
  outline:
    "border border-line-strong bg-white/70 text-ink-900 backdrop-blur-md hover:border-ink-900/25 hover:bg-white",
  ghost: "text-ink-700 hover:bg-ink-900/5 hover:text-ink-900",
  light: "bg-white text-ink-900 shadow-card hover:shadow-lift",
};

/**
 * Bouton d'action. Reprend la signature du visuel : pilule sombre,
 * pastille arrondie à droite et dégradé pastel en arrière-plan.
 */
export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  withChip = false,
  icon,
  className,
  ...rest
}: ButtonProps) {
  const chipSize = size === "sm" ? "size-7" : size === "lg" ? "size-9" : "size-8";
  const chipIcon = size === "sm" ? "size-3.5" : "size-4";

  /* Variante signature : dégradé pastel visible derrière la pilule sombre. */
  if (variant === "primary" && withChip) {
    return (
      <span
        className={cn(
          "group/grad inline-flex items-center gap-3 rounded-pill p-1.5 pl-1.5",
          "bg-[linear-gradient(100deg,#f7cee3_0%,#e0cdf6_46%,#bcd8f6_100%)]",
          "shadow-[0_18px_44px_-18px_rgba(171,127,228,0.55)]",
          "transition-transform duration-500 ease-out hover:-translate-y-0.5",
          className,
        )}
      >
        <CTA href={href} variant="primary" size={size} className="flex-1" {...rest}>
          {icon}
          {children}
        </CTA>
        <span
          aria-hidden
          className={cn(
            "mr-0.5 grid shrink-0 place-items-center rounded-pill border border-white/25 bg-ink-900 text-white",
            "transition-transform duration-500 ease-out group-hover/grad:translate-x-0.5",
            chipSize,
          )}
        >
          <ChevronsRight className={chipIcon} />
        </span>
      </span>
    );
  }

  return (
    <CTA href={href} variant={variant} size={size} className={className} {...rest}>
      {icon}
      {children}
      {withChip ? (
        <span
          aria-hidden
          className={cn(
            "-mr-3 ml-1 grid shrink-0 place-items-center rounded-pill bg-white/12",
            "transition-transform duration-500 ease-out group-hover:translate-x-0.5",
            chipSize,
          )}
        >
          <ArrowRight className={chipIcon} />
        </span>
      ) : null}
    </CTA>
  );
}

type CTAProps = {
  children: React.ReactNode;
  href?: string;
  variant: Variant;
  size: Size;
  className?: string;
} & Record<string, unknown>;

function CTA({ children, href, variant, size, className, ...rest }: CTAProps) {
  const classes = cn(base, sizes[size], variants[variant], className);

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
