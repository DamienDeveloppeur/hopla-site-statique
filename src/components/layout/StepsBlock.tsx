import { cn } from "@/lib/design";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { Reveal } from "@/components/primitives/Reveal";

export type Step = {
  title: string;
  description: string;
  meta?: string;
};

/** Parcours numéroté vertical — installation, mise en route, clôture… */
export function StepsBlock({
  eyebrow,
  title,
  description,
  steps,
  footnote,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  steps: Step[];
  footnote?: React.ReactNode;
}) {
  return (
    <Section spacing="lg" className="relative">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow={eyebrow}
            title={title}
            description={description}
            size="lg"
          />
          {footnote ? (
            <Reveal delay={140}>
              <p className="mt-6 max-w-[46ch] text-[0.8125rem] leading-relaxed text-ink-400">
                {footnote}
              </p>
            </Reveal>
          ) : null}
        </div>

        <ol className="relative space-y-4">
          {/* trait vertical */}
          <span
            aria-hidden
            className="absolute top-6 bottom-6 left-[1.4rem] w-px bg-[linear-gradient(180deg,transparent,var(--color-lilac-200),transparent)]"
          />
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 70} as="li" className="relative">
              <div className="flex gap-5 rounded-card border border-line bg-white/85 p-5 shadow-soft backdrop-blur-sm">
                <span
                  className={cn(
                    "relative z-10 grid size-[2.8rem] shrink-0 place-items-center rounded-tile",
                    "font-display text-[0.9375rem] font-extrabold",
                    i === 0
                      ? "bg-ink-900 text-white"
                      : "bg-[linear-gradient(135deg,#fbe4f0,#e0cdf6)] text-ink-900",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-[1rem] font-bold text-ink-900">{step.title}</h3>
                    {step.meta ? (
                      <span className="rounded-pill bg-mint-50 px-2.5 py-0.5 text-[0.625rem] font-bold text-mint-400 ring-1 ring-mint-200/70 ring-inset">
                        {step.meta}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1.5 text-[0.875rem] leading-relaxed text-ink-500">
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
