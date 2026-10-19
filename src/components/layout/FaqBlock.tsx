"use client";

import { useState } from "react";
import { cn, site } from "@/lib/design";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { Button } from "@/components/primitives/Button";
import { Plus } from "@/components/primitives/icons";

export type FaqItem = { q: string; a: string };

/**
 * FAQ en accordéon, réutilisée sur toutes les pages.
 * `defaultOpen` permet d'ouvrir une question précise au chargement.
 */
export function FaqBlock({
  eyebrow = "Questions fréquentes",
  title = "Tout ce qu'on nous demande avant de se lancer.",
  description = "Une autre question ? Notre équipe répond en direct, sans robot ni file d'attente.",
  items,
  defaultOpen = 0,
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  items: FaqItem[];
  defaultOpen?: number | null;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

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

          <Reveal delay={140} className="mt-8 flex flex-wrap gap-3">
            <Button href={site.demoHref} withChip>
              Obtenir une démo
            </Button>
            <Button href={site.phoneHref} variant="outline">
              {site.phone}
            </Button>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <ul className="space-y-3">
            {items.map((faq, i) => {
              const isOpen = open === i;
              return (
                <li
                  key={faq.q}
                  className={cn(
                    "overflow-hidden rounded-card border bg-white transition-all duration-300",
                    isOpen ? "border-lilac-200 shadow-card" : "border-line shadow-soft",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="flex-1 font-display text-[1rem] font-bold text-ink-900 sm:text-[1.0625rem]">
                      {faq.q}
                    </span>
                    <span
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-pill transition-all duration-300",
                        isOpen ? "rotate-45 bg-ink-900 text-white" : "bg-ink-900/5 text-ink-500",
                      )}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>

                  <div
                    className={cn(
                      "grid transition-all duration-400 ease-out",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-[0.9375rem] leading-relaxed text-ink-500 sm:px-6">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
