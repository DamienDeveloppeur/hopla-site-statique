"use client";

import { useState } from "react";
import { cn } from "@/lib/design";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { Button } from "@/components/primitives/Button";
import { Plus } from "@/components/primitives/icons";
import { site } from "@/lib/design";

const faqs = [
  {
    q: "Combien de temps faut-il pour démarrer ?",
    a: "Votre carte et vos prix peuvent être saisis avant la mise en service : le premier service se fait sur une caisse déjà prête. L'équipe est autonome en une trentaine de minutes, le temps de comprendre la grille produits, le panier et les deux boutons de paiement.",
  },
  {
    q: "La caisse fonctionne-t-elle vraiment sans internet ?",
    a: "Oui, et c'est le mode de fonctionnement normal. Les ventes sont enregistrées en local sur l'appareil et partent vers le serveur dès que le réseau revient — toutes les deux minutes, au retour de la connexion ou au retour au premier plan. Aucune opération n'est perdue.",
  },
  {
    q: "Le logiciel est-il conforme à la réglementation ?",
    a: "CashPad est conçu pour répondre aux exigences de l'article 88 CGI applicables aux logiciels de caisse : ventes, avoirs et clôtures scellés en SHA-256 dans une chaîne continue, journal des événements, archives signées et export exhaustif. Nous ne revendiquons pas de certification NF525 : nous vous fournissons les preuves techniques vérifiables et l'accompagnement pour vos contrôles.",
  },
  {
    q: "Peut-on corriger une vente déjà encaissée ?",
    a: "Une vente validée ne se modifie ni ne se supprime. On émet un avoir de montant inverse — la contre-passation — avec un motif obligatoire, relié à la vente d'origine. Un avoir ne peut pas lui-même être annulé, et un seul avoir est autorisé par vente.",
  },
  {
    q: "Quels modes de paiement sont acceptés ?",
    a: "Deux modes, volontairement : la carte bancaire, envoyée au terminal SumUp Solo Lite relié au compte, et les espèces, avec pavé numérique, montants rapides et calcul du rendu de monnaie. Les montants encaissés par mode sont consolidés dans les clôtures et le bilan.",
  },
  {
    q: "Y a-t-il un engagement de durée ?",
    a: "Non. L'abonnement est sans engagement au-delà de la période souscrite, et la résiliation comme les moyens de paiement se gèrent depuis l'espace d'abonnement sécurisé par Stripe.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section spacing="lg" className="relative">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="Questions fréquentes"
            title="Tout ce qu'on nous demande avant de se lancer."
            description="Une autre question ? Notre équipe répond en direct, sans robot ni file d'attente."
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
            {faqs.map((faq, i) => {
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
                        isOpen
                          ? "rotate-45 bg-ink-900 text-white"
                          : "bg-ink-900/5 text-ink-500",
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
