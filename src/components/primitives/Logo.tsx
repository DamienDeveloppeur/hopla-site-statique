import { cn } from "@/lib/design";
import { Sparkle } from "./icons";

/**
 * Logotype Hopla-pad : monogramme vert bistro en forme de tiroir-caisse stylisé,
 * accompagné du nom en graisse display.
 */
export function Logo({
  className,
  showWord = true,
  onDark = false,
  size = "md",
  product = "hoplapad",
}: {
  className?: string;
  showWord?: boolean;
  onDark?: boolean;
  size?: "sm" | "md" | "lg";
  /** `hopla` : variante terracotta du module commande par QR. */
  product?: "hoplapad" | "hopla";
}) {
  const mark = {
    sm: "size-8 rounded-[0.625rem]",
    md: "size-9 rounded-[0.75rem]",
    lg: "size-11 rounded-tile",
  }[size];

  const word = {
    sm: "text-base",
    md: "text-[1.0625rem]",
    lg: "text-xl",
  }[size];

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative grid shrink-0 place-items-center overflow-hidden shadow-soft",
          product === "hopla" ? "bg-terracotta" : "bg-vert",
          mark,
        )}
      >
        <span
          aria-hidden
          className="absolute inset-x-1 top-0 h-px bg-white/70"
        />
        <svg viewBox="0 0 24 24" className="size-[60%] text-ivoire" role="presentation">
          <path
            d="M4.2 6.6h15.6c.9 0 1.6.7 1.6 1.6v2.4c0 .5-.3.9-.7 1.1v5c0 .9-.7 1.6-1.6 1.6H4.9c-.9 0-1.6-.7-1.6-1.6v-5c-.4-.2-.7-.6-.7-1.1V8.2c0-.9.7-1.6 1.6-1.6Z"
            fill="currentColor"
            opacity="0.95"
          />
          <path
            d="M5.6 12.3h12.8v1.5H5.6zM8.4 15.2h7.2v1.5H8.4z"
            fill="#14291c"
            opacity="0.28"
          />
        </svg>
      </span>

      {showWord ? (
        <span
          className={cn(
            "font-display font-extrabold tracking-[-0.03em]",
            word,
            onDark ? "text-ivoire" : "text-ink-900",
          )}
        >
          {product === "hopla" ? "Hopla" : "Hopla-pad"}
        </span>
      ) : null}
    </span>
  );
}

/** Pastille de mise en avant avec icône scintillement. */
export function AnnouncementPill({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "glass inline-flex items-center gap-2 rounded-pill py-1.5 pr-3.5 pl-1.5",
        "text-[0.75rem] font-semibold text-ink-700",
        className,
      )}
    >
      <span className="grid size-6 place-items-center rounded-pill bg-[linear-gradient(135deg,#e8bfa9,#d9e5dc)] text-lilac-400">
        <Sparkle className="size-3.5" />
      </span>
      {children}
    </span>
  );
}
