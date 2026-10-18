import { cn } from "@/lib/design";
import { Pill } from "./Pill";
import { Sparkle } from "./icons";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  size?: "md" | "lg";
  className?: string;
  /** Inverse les couleurs pour les sections sur fond sombre. */
  onDark?: boolean;
};

/**
 * Titre de section : pastille d'accroche, titre en gros corps,
 * paragraphe secondaire en gris.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  size = "md",
  className,
  onDark = false,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <Pill
          tone={onDark ? "ink" : "blush"}
          variant={onDark ? "outline" : "soft"}
          size="md"
          icon={<Sparkle className="size-3" />}
          className={onDark ? "border-white/15 bg-white/5 text-white/85" : undefined}
        >
          {eyebrow}
        </Pill>
      ) : null}

      <h2
        className={cn(
          "max-w-[23ch]",
          size === "lg"
            ? "text-[2.125rem] leading-[1.06] sm:text-[2.75rem] lg:text-[3.25rem]"
            : "text-[1.875rem] leading-[1.08] sm:text-[2.375rem] lg:text-[2.75rem]",
          align === "center" && "mx-auto",
          onDark && "text-white",
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "max-w-[54ch] text-[0.9375rem] leading-relaxed sm:text-base",
            align === "center" && "mx-auto",
            onDark ? "text-white/65" : "text-ink-500",
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
