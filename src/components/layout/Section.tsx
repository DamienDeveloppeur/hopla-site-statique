import { cn } from "@/lib/design";
import { Container } from "./Container";

type SectionProps = React.ComponentPropsWithoutRef<"section"> & {
  /** Rythme vertical de la section. */
  spacing?: "sm" | "md" | "lg";
  containerSize?: "default" | "wide" | "narrow";
  /** Supprime le <Container> interne (pour les sections pleine largeur). */
  bleed?: boolean;
};

const spacings = {
  sm: "py-14 sm:py-16",
  md: "py-20 sm:py-24",
  lg: "py-24 sm:py-32 lg:py-36",
} as const;

export function Section({
  className,
  children,
  spacing = "md",
  containerSize = "default",
  bleed = false,
  ...props
}: SectionProps) {
  return (
    <section className={cn("relative", spacings[spacing], className)} {...props}>
      {bleed ? children : <Container size={containerSize}>{children}</Container>}
    </section>
  );
}
