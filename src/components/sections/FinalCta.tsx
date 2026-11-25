"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/design";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/primitives/Button";
import { Reveal } from "@/components/primitives/Reveal";
import { ArrowUpRight } from "@/components/primitives/icons";

const week = [
  { day: "Lun", value: 42 },
  { day: "Mar", value: 55 },
  { day: "Mer", value: 48 },
  { day: "Jeu", value: 67 },
  { day: "Ven", value: 88 },
  { day: "Sam", value: 100 },
  { day: "Dim", value: 36 },
];

/**
 * Appel à l'action final : la bande pastel du visuel, un compteur de
 * démonstration et les deux chemins de conversion.
 */
export function FinalCta() {
  const [slots, setSlots] = useState(7);

  useEffect(() => {
    const t = window.setInterval(() => {
      setSlots((prev) => (prev <= 3 ? 7 : prev - 1));
    }, 6000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <Section spacing="lg" bleed className="relative">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-shell bg-[linear-gradient(140deg,#f3ddd1_0%,#d9e5dc_45%,#b3cbb9_100%)] px-6 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          {/* halos */}
          <div aria-hidden className="pointer-events-none absolute -top-32 left-1/4 size-[24rem] rounded-full bg-white/55 blur-[100px]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-40 right-0 size-[26rem] rounded-full bg-white/40 blur-[110px]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 grain-layer" />

          <div className="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-pill bg-white/75 px-3.5 py-2 text-[0.75rem] font-bold text-ink-700 backdrop-blur-md">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint-400 opacity-70" />
                  <span className="relative inline-flex size-2 rounded-full bg-mint-400" />
                </span>
                {slots} créneaux de démo disponibles cette semaine
              </span>

              <h2 className="mt-6 max-w-[24ch] font-display text-[2rem] leading-[1.06] font-extrabold text-ink-900 sm:text-[2.75rem] lg:text-[3.25rem]">
                Dites bonjour au futur de la restauration.
              </h2>

              <p className="mt-5 max-w-[52ch] text-[0.9375rem] leading-relaxed text-ink-700/80 sm:text-[1.0625rem]">
                Avec Hopla-pad, profitez d'une suite logicielle complète, personnalisable et
                intuitive. 100&nbsp;% CHR, 100&nbsp;% digitale : optez pour une expérience 360°,
                de la prise de commande au pilotage de votre établissement.
              </p>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Button href="/demo" size="lg" withChip>
                  Obtenir une démo
                </Button>
                <Button
                  href="/tarifs"
                  size="lg"
                  variant="light"
                  className="bg-white/75 backdrop-blur-md"
                  icon={<ArrowUpRight className="size-4" />}
                >
                  Voir les tarifs
                </Button>
              </div>
            </div>

            {/* Carte d'activité */}
            <Reveal delay={120}>
              <div className="glass-strong rounded-shell p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[0.6875rem] font-semibold tracking-wide text-ink-400 uppercase">
                      Chiffre d'affaires
                    </p>
                    <p className="font-display mt-1 text-2xl font-extrabold tabular-nums text-ink-900">
                      28 940 €
                    </p>
                  </div>
                  <span className="rounded-pill bg-mint-50 px-3 py-1.5 text-[0.6875rem] font-bold text-mint-400 ring-1 ring-mint-200/70 ring-inset">
                    +24 % ce mois
                  </span>
                </div>

                <div className="mt-6 flex h-32 items-end gap-2">
                  {week.map((d, i) => (
                    <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                      <span
                        style={{ height: `${d.value}%` }}
                        className={cn(
                          "w-full rounded-t-[0.5rem] rounded-b-[0.125rem] transition-all duration-700 ease-out",
                          i === 5
                            ? "bg-[linear-gradient(180deg,#2f5a40,#c27050)]"
                            : "bg-ink-900/12",
                        )}
                      />
                      <span className="text-[0.625rem] font-medium text-ink-400">{d.day}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-5">
                  <div>
                    <p className="text-[0.6875rem] text-ink-400">Meilleur service</p>
                    <p className="mt-0.5 text-[0.8125rem] font-bold text-ink-900">Samedi soir</p>
                  </div>
                  <div>
                    <p className="text-[0.6875rem] text-ink-400">Plat le plus vendu</p>
                    <p className="mt-0.5 text-[0.8125rem] font-bold text-ink-900">Burger maison</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
