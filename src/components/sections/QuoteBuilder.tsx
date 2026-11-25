"use client";

import { useMemo, useState } from "react";
import { cn, site } from "@/lib/design";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { Button } from "@/components/primitives/Button";
import { Reveal } from "@/components/primitives/Reveal";
import { Minus, Plus, Check } from "@/components/primitives/icons";

type Item = {
  id: string;
  label: string;
  description: string;
  emoji: string;
  price: number;
  min: number;
  max: number;
};

const items: Item[] = [
  {
    id: "caisse",
    label: "Caisse",
    description: "Gérez commandes et encaissements, sur une ou plusieurs caisses.",
    emoji: "🖥️",
    price: 39,
    min: 1,
    max: 6,
  },
  {
    id: "imprimante",
    label: "Imprimante thermique",
    description: "Discrète et compacte, filaire ou sans fil.",
    emoji: "🖨️",
    price: 12,
    min: 0,
    max: 4,
  },
  {
    id: "tpe",
    label: "Hopla-pad Pay+",
    description: "Terminal de paiement connecté à votre caisse.",
    emoji: "💳",
    price: 18,
    min: 0,
    max: 6,
  },
  {
    id: "mobile",
    label: "Prise de commande mobile",
    description: "Équipez vos serveurs d'une tablette ou d'un iPhone.",
    emoji: "📱",
    price: 15,
    min: 0,
    max: 10,
  },
];

const included = [
  "Tableau de bord de gestion",
  "Logiciel comptable et export",
  "Pré-paramétrage de votre carte",
  "Garantie matériel et SAV",
  "Mises à jour incluses",
  "Formation sur site",
];

export function QuoteBuilder() {
  const [qty, setQty] = useState<Record<string, number>>({
    caisse: 1,
    imprimante: 1,
    tpe: 1,
    mobile: 0,
  });

  const monthly = useMemo(
    () =>
      items.reduce((sum, item) => sum + item.price * (qty[item.id] ?? item.min), 0),
    [qty],
  );

  const update = (id: string, delta: number, min: number, max: number) =>
    setQty((prev) => {
      const current = prev[id] ?? 0;
      const next = Math.min(max, Math.max(min, current + delta));
      return { ...prev, [id]: next };
    });

  return (
    <Section spacing="lg" bleed className="relative">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-shell border border-line bg-white p-6 shadow-lift sm:p-10 lg:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[linear-gradient(160deg,#faefe9_0%,#eef3ef_50%,#eef3ef_100%)] opacity-80"
          />
          <div aria-hidden className="pointer-events-none absolute -top-24 right-10 size-72 rounded-full bg-white/60 blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            {/* Configurateur */}
            <div>
              <SectionHeading
                align="left"
                eyebrow="Je fais mon devis en ligne"
                title="Composez votre configuration en 30 secondes."
                description="Ajustez le matériel, choisissez vos modules : nous vous transmettons un devis précis et un accompagnement pour l'installation."
              />

              <ul className="mt-10 space-y-3">
                {items.map((item) => {
                  const value = qty[item.id] ?? item.min;
                  return (
                    <li
                      key={item.id}
                      className="flex items-center gap-4 rounded-card border border-line bg-white/85 p-4 backdrop-blur-sm"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-tile bg-lilac-50 text-lg">
                        {item.emoji}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-[0.9375rem] font-bold text-ink-900">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-[0.8125rem] leading-snug text-ink-500">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => update(item.id, -1, item.min, item.max)}
                          disabled={value <= item.min}
                          aria-label={`Retirer un ${item.label}`}
                          className="grid size-8 place-items-center rounded-pill border border-line-strong bg-white text-ink-700 transition-colors hover:border-ink-900/25 disabled:opacity-35"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-7 text-center font-display text-[0.9375rem] font-bold tabular-nums text-ink-900">
                          {value}
                        </span>
                        <button
                          type="button"
                          onClick={() => update(item.id, 1, item.min, item.max)}
                          disabled={value >= item.max}
                          aria-label={`Ajouter un ${item.label}`}
                          className="grid size-8 place-items-center rounded-pill border border-line-strong bg-white text-ink-700 transition-colors hover:border-ink-900/25 disabled:opacity-35"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Récapitulatif + formulaire */}
            <Reveal delay={120}>
              <div className="sticky top-32 space-y-5">
                <div className="rounded-shell border border-line bg-white/90 p-6 backdrop-blur-md">
                  <div className="flex items-end justify-between">
                    <span className="text-[0.8125rem] font-semibold text-ink-500">
                      Estimation mensuelle
                    </span>
                    <span className="font-display text-[2rem] leading-none font-extrabold tabular-nums text-ink-900">
                      {monthly} €
                      <span className="text-[0.875rem] font-semibold text-ink-400"> /mois</span>
                    </span>
                  </div>
                  <p className="mt-2 text-[0.75rem] text-ink-400">
                    Hors taxes, hors frais d'installation. Prix indicatifs affinés lors de l'échange
                    avec un conseiller.
                  </p>

                  <ul className="mt-5 grid gap-2.5 border-t border-line pt-5">
                    {included.map((line) => (
                      <li key={line} className="flex items-center gap-2.5">
                        <span className="grid size-5 shrink-0 place-items-center rounded-pill bg-mint-100 text-mint-400">
                          <Check className="size-3" />
                        </span>
                        <span className="text-[0.8125rem] text-ink-700">{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <form
                  action={site.demoHref}
                  method="get"
                  className="rounded-shell border border-line bg-white/90 p-6 backdrop-blur-md"
                >
                  <p className="font-display text-[0.9375rem] font-bold text-ink-900">
                    Recevoir mon devis
                  </p>
                  <div className="mt-4 space-y-3">
                    <input
                      type="text"
                      name="nom"
                      required
                      placeholder="Nom et prénom"
                      className="h-11 w-full rounded-pill border border-line-strong bg-white px-4 text-[0.875rem] text-ink-900 placeholder:text-ink-300 focus:border-lilac-300 focus:outline-none"
                    />
                    <input
                      type="tel"
                      name="telephone"
                      required
                      placeholder="Téléphone"
                      className="h-11 w-full rounded-pill border border-line-strong bg-white px-4 text-[0.875rem] text-ink-900 placeholder:text-ink-300 focus:border-lilac-300 focus:outline-none"
                    />
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="E-mail professionnel"
                      className="h-11 w-full rounded-pill border border-line-strong bg-white px-4 text-[0.875rem] text-ink-900 placeholder:text-ink-300 focus:border-lilac-300 focus:outline-none"
                    />
                  </div>

                  <Button size="lg" withChip className="mt-4 w-full">
                    Je veux mon devis
                  </Button>

                  <p className="mt-3 text-center text-[0.6875rem] text-ink-400">
                    Réponse d'un conseiller sous 24 h ouvrées. Aucun engagement.
                  </p>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
