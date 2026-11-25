import { cn } from "@/lib/design";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { Button } from "@/components/primitives/Button";
import { Check, Minus, Sparkle } from "@/components/primitives/icons";
import { Pill } from "@/components/primitives/Pill";

export type Plan = {
  name: string;
  audience: string;
  price: string;
  period?: string;
  setup?: string;
  description: string;
  features: string[];
  excluded?: string[];
  featured?: boolean;
  badge?: string;
};

/** Grille tarifaire — trois offres, une mise en avant. */
export function PricingTable({
  eyebrow,
  title,
  description,
  plans,
  footnote,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  plans: Plan[];
  footnote?: React.ReactNode;
}) {
  return (
    <Section spacing="lg" className="relative">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} size="lg" />

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {plans.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 80}>
            <article
              className={cn(
                "relative flex h-full flex-col rounded-card border p-6 transition-all duration-500 ease-out hover:-translate-y-1.5",
                plan.featured
                  ? "border-ink-900 bg-[linear-gradient(160deg,#f9f3e8_0%,#eef3ef_60%,#eef3ef_100%)] shadow-lift"
                  : "border-line bg-white shadow-card hover:shadow-lift",
              )}
            >
              {plan.badge ? (
                <span className="absolute -top-3 left-6">
                  <Pill tone="ink" variant="solid" size="sm" icon={<Sparkle className="size-3" />}>
                    {plan.badge}
                  </Pill>
                </span>
              ) : null}

              <p className="font-display text-[1.0625rem] font-bold text-ink-900">{plan.name}</p>
              <p className="mt-1 text-[0.8125rem] font-medium text-ink-400">{plan.audience}</p>

              <div className="mt-5 flex items-end gap-1.5">
                <span className="font-display text-[2.25rem] leading-none font-extrabold text-ink-900">
                  {plan.price}
                </span>
                {plan.period ? (
                  <span className="pb-1 text-[0.8125rem] font-semibold text-ink-400">
                    {plan.period}
                  </span>
                ) : null}
              </div>
              {plan.setup ? (
                <p className="mt-1.5 text-[0.75rem] text-ink-400">{plan.setup}</p>
              ) : null}

              <p className="mt-4 text-[0.875rem] leading-relaxed text-ink-500">{plan.description}</p>

              <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-pill bg-mint-100 text-mint-400">
                      <Check className="size-3" />
                    </span>
                    <span className="text-[0.875rem] leading-snug text-ink-700">{feature}</span>
                  </li>
                ))}
                {plan.excluded?.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 opacity-55">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-pill bg-ink-900/5 text-ink-400">
                      <Minus className="size-3" />
                    </span>
                    <span className="text-[0.875rem] leading-snug text-ink-500">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <Button
                  href="/demo"
                  size="md"
                  variant={plan.featured ? "primary" : "outline"}
                  withChip
                  className="w-full"
                >
                  {plan.featured ? "Obtenir une démo" : "Demander un devis"}
                </Button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {footnote ? (
        <Reveal delay={160}>
          <p className="mx-auto mt-10 max-w-3xl text-center text-[0.8125rem] leading-relaxed text-ink-400">
            {footnote}
          </p>
        </Reveal>
      ) : null}
    </Section>
  );
}
