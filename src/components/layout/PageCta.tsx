import { cn } from "@/lib/design";
import { site } from "@/lib/design";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/primitives/Button";
import { Reveal } from "@/components/primitives/Reveal";
import { GlowBlob } from "@/components/primitives/Decor";
import { Phone, Check } from "@/components/primitives/icons";
import { Pill } from "@/components/primitives/Pill";

type PageCtaProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  bullets?: string[];
  tone?: "pastel" | "ink";
};

/**
 * Bandeau de conversion affiché en bas des pages intérieures.
 * Reprend la bande pastel de la home (ou la version sombre).
 */
export function PageCta({
  title,
  description,
  primaryLabel = "Obtenir une démo",
  primaryHref = site.demoHref,
  secondaryLabel = site.phone,
  secondaryHref = site.phoneHref,
  bullets,
  tone = "pastel",
}: PageCtaProps) {
  const isInk = tone === "ink";

  return (
    <section className="relative">
      <Container size="wide">
        <div
          className={cn(
            "relative overflow-hidden rounded-shell px-6 py-12 sm:px-10 sm:py-14 lg:px-14",
            isInk
              ? "bg-[linear-gradient(145deg,#16161a_0%,#0b0b0d_58%,#221f2e_100%)] text-white"
              : "bg-[linear-gradient(140deg,#fbe4f0_0%,#e0cdf6_45%,#b6e8e0_100%)]",
          )}
        >
          <GlowBlob
            color={isInk ? "bg-lilac-400/25" : "bg-white/55"}
            size="lg"
            className="-top-28 left-1/4"
          />
          <GlowBlob
            color={isInk ? "bg-blush-400/20" : "bg-white/40"}
            size="lg"
            className="-bottom-32 right-0"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              {bullets?.length ? (
                <Reveal>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {bullets.map((b) => (
                      <Pill
                        key={b}
                        tone="ink"
                        variant={isInk ? "outline" : "glass"}
                        size="sm"
                        icon={<Check className="size-3" />}
                        className={isInk ? "border-white/15 bg-white/5 text-white/85" : undefined}
                      >
                        {b}
                      </Pill>
                    ))}
                  </div>
                </Reveal>
              ) : null}

              <Reveal delay={60}>
                <h2
                  className={cn(
                    "max-w-[26ch] font-display text-[1.75rem] leading-[1.08] font-extrabold sm:text-[2.25rem]",
                    isInk && "text-white",
                  )}
                >
                  {title}
                </h2>
              </Reveal>

              {description ? (
                <Reveal delay={120}>
                  <p
                    className={cn(
                      "mt-3 max-w-[52ch] text-[0.9375rem] leading-relaxed",
                      isInk ? "text-white/65" : "text-ink-700/80",
                    )}
                  >
                    {description}
                  </p>
                </Reveal>
              ) : null}
            </div>

            <Reveal delay={160} className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button href={primaryHref} size="lg" withChip>
                {primaryLabel}
              </Button>
              <Button
                href={secondaryHref}
                size="lg"
                variant={isInk ? "ghost" : "light"}
                icon={<Phone className="size-4" />}
                className={cn(isInk && "text-white hover:bg-white/10 hover:text-white", !isInk && "bg-white/80 backdrop-blur-md")}
              >
                {secondaryLabel}
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
