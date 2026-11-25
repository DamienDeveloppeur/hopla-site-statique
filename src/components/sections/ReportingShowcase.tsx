import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { Button } from "@/components/primitives/Button";
import { Pill } from "@/components/primitives/Pill";
import { Reveal } from "@/components/primitives/Reveal";
import { GlowBlob } from "@/components/primitives/Decor";
import { RevenueChart, StatCard } from "@/components/mockups/ui";
import { Clock, Sparkle } from "@/components/primitives/icons";

const benefits = [
  {
    title: "Chiffre d'affaires en temps réel",
    description: "Suivez la recette du service en cours, par salle, par serveur et par mode de paiement.",
  },
  {
    title: "Meilleures ventes et TVA",
    description: "Identifiez les plats qui rapportent et exportez une TVA déjà ventilée pour votre comptable.",
  },
  {
    title: "Stocks et carte",
    description: "Un plat épuisé se retire de la carte en un clic — avant que la cuisine ne le renvoie.",
  },
  {
    title: "Historique complet",
    description: "Chaque donnée est conservée : comparez deux services, deux semaines, deux établissements.",
  },
];

export function ReportingShowcase() {
  return (
    <Section spacing="lg" className="relative overflow-hidden">
      <GlowBlob color="bg-lilac-200/50" size="lg" className="-right-32 top-16" />
      <GlowBlob color="bg-mint-200/40" size="md" className="-left-20 bottom-24" />

      <div className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        {/* Tableau de bord */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-shell bg-white p-4 shadow-lift ring-1 ring-line sm:p-6">
            <div className="flex items-center justify-between px-1 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-[0.625rem] bg-[linear-gradient(135deg,#c27050,#2f5a40)] text-white">
                  <Sparkle className="size-4" />
                </span>
                <div>
                  <p className="font-display text-[0.875rem] font-bold text-ink-900">
                    Hopla-pad Reporting
                  </p>
                  <p className="text-[0.6875rem] text-ink-400">Le Bistrot du Port · Service du soir</p>
                </div>
              </div>
              <Pill tone="mint" size="sm">
                En direct
              </Pill>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <StatCard label="CA du jour" value="4 218 €" delta="+12,4 % vs hier" progress={78} />
              <StatCard label="Ticket moyen" value="38,60 €" delta="+6,1 %" progress={54} />
              <StatCard label="Couverts" value="109" delta="+9 tables" progress={66} />
            </div>

            <div className="mt-3 rounded-tile border border-line bg-white/80 p-4">
              <div className="flex items-center justify-between">
                <p className="text-[0.8125rem] font-semibold text-ink-900">
                  Chiffre d'affaires · 12 derniers services
                </p>
                <span className="inline-flex items-center gap-1.5 text-[0.6875rem] font-medium text-ink-400">
                  <Clock className="size-3.5" />
                  Mis à jour à l'instant
                </span>
              </div>
              <RevenueChart
                values={[38, 52, 44, 61, 49, 72, 58, 81, 66, 74, 92, 70]}
                className="mt-4"
              />
              <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                <span className="text-[0.6875rem] font-medium text-ink-400">
                  Total période : 28 940 €
                </span>
                <span className="rounded-pill bg-lilac-50 px-2.5 py-1 text-[0.625rem] font-bold text-lilac-400">
                  Meilleur service : samedi
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Texte */}
        <div className="order-1 lg:order-2">
          <SectionHeading
            align="left"
            eyebrow="Hopla-pad Reporting"
            title="Pilotez votre établissement comme un chef."
            description="Analysez l'ensemble de votre activité, depuis un ordinateur ou un smartphone. Prenez des décisions stratégiques et pertinentes — le reporting est inclus dans la solution Hopla-pad."
            size="lg"
          />

          <Reveal delay={120} className="mt-9 grid gap-6 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div key={benefit.title}>
                <h3 className="font-display text-[1rem] font-bold text-ink-900">{benefit.title}</h3>
                <p className="mt-1.5 text-[0.875rem] leading-relaxed text-ink-500">
                  {benefit.description}
                </p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={200} className="mt-10">
            <Button href="/bilan" size="lg" variant="light" withChip>
              Je découvre le reporting
            </Button>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
