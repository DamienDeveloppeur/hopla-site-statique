import { cn, tones, type Tone } from "@/lib/design";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { IconTile } from "@/components/primitives/Pill";
import { ArrowUpRight } from "@/components/primitives/icons";

export type ValueCard = {
  title: string;
  description: string;
  tone?: Tone;
  icon?: React.ReactNode;
  href?: string;
  /** Petite mention affichée en bas de carte. */
  meta?: string;
};

/** Grille de cartes « bénéfice / fonctionnalité » réutilisée sur les pages produit. */
export function ValueGrid({
  eyebrow,
  title,
  description,
  cards,
  columns = 3,
  className,
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  cards: ValueCard[];
  columns?: 2 | 3 | 4;
  className?: string;
}) {
  const cols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  }[columns];

  return (
    <Section spacing="lg" className={cn("relative", className)}>
      {title ? (
        <SectionHeading eyebrow={eyebrow} title={title} description={description} size="lg" />
      ) : null}

      <div className={cn("grid gap-5", cols, title ? "mt-14" : undefined)}>
        {cards.map((card, i) => {
          const tone = card.tone ?? "lilac";
          return (
            <Reveal key={card.title} delay={i * 60}>
              <article
                className={cn(
                  "group flex h-full flex-col rounded-card border border-line bg-white p-6 shadow-soft",
                  "transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-lift",
                )}
              >
                {card.icon ? (
                  <IconTile tone={tone} size="md">
                    {card.icon}
                  </IconTile>
                ) : null}

                <h3 className="mt-4 font-display text-[1.0625rem] font-bold text-ink-900">
                  {card.title}
                </h3>
                <p className="mt-2 flex-1 text-[0.875rem] leading-relaxed text-ink-500">
                  {card.description}
                </p>

                {card.meta ? (
                  <p
                    className={cn(
                      "mt-4 inline-flex w-fit rounded-pill px-3 py-1 text-[0.6875rem] font-bold ring-1 ring-inset",
                      tones[tone].pill,
                    )}
                  >
                    {card.meta}
                  </p>
                ) : null}

                {card.href ? (
                  <a
                    href={card.href}
                    className="mt-4 inline-flex items-center gap-1.5 text-[0.8125rem] font-bold text-ink-900"
                  >
                    En savoir plus
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ) : null}
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
