import { cn } from "@/lib/design";
import { Sparkle } from "./icons";

/**
 * Logotype Hopla-pad : icône de l'application (caisse sur fond vert bistro),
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
  /** `hopla` : affiche le nom du module commande par QR. */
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
      <span className={cn("relative block shrink-0 overflow-hidden bg-vert shadow-soft", mark)}>
        {/* Icône principale de l'application (identique au favicon). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo-icon.png"
          alt=""
          width={44}
          height={44}
          className="size-full scale-[1.3] object-cover"
        />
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
