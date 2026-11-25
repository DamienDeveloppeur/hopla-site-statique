import { cn } from "@/lib/design";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { IconTile } from "@/components/primitives/Pill";
import { Reveal } from "@/components/primitives/Reveal";
import { ArrowUpRight, Box, Card, Chart, Clock, Receipt, Shield, Users, Wifi } from "@/components/primitives/icons";

const features = [
  {
    icon: Card,
    tone: "sky" as const,
    title: "Hopla-pad Pay+",
    description:
      "Un terminal moderne, rapide et connecté à votre caisse. Encaissement à table, sans télécollecte ni perte de temps.",
    gradient: "from-sky-soft-50 to-sky-soft-100",
  },
  {
    icon: Wifi,
    tone: "mint" as const,
    title: "Fonctionne sans internet",
    description:
      "Un routeur indépendant diffuse un réseau interne : travaillez l'esprit léger, même quand la connexion tombe.",
    gradient: "from-mint-50 to-mint-100",
  },
  {
    icon: Users,
    tone: "lilac" as const,
    title: "Paramétrage multi-établissement",
    description:
      "Ajoutez des appareils et des points de vente selon vos besoins, gérez plusieurs adresses depuis une seule interface.",
    gradient: "from-lilac-50 to-lilac-100",
  },
  {
    icon: Clock,
    tone: "blush" as const,
    title: "Hotline technique humaine",
    description:
      "Des techniciens basés en France répondent en moins de deux minutes et prennent la main à distance si besoin.",
    gradient: "from-blush-50 to-blush-100",
  },
  {
    icon: Receipt,
    tone: "sand" as const,
    title: "Tickets et reçus par e-mail",
    description:
      "Impression sans détail et envoi dématérialisé : plus aucun reçu perdu, une comptabilité toujours propre.",
    gradient: "from-sand-50 to-sand-100",
  },
  {
    icon: Chart,
    tone: "blush" as const,
    title: "Gestion et comptabilité",
    description:
      "Export comptable, TVA ventilée, chiffre d'affaires par serveur : le back-office fait le travail pour vous.",
    gradient: "from-blush-50 to-lilac-100",
  },
];

export function FeatureGrid() {
  return (
    <Section spacing="lg" className="relative">
      <SectionHeading
        eyebrow="Les indispensables"
        title="Tout ce qu'une caisse doit vraiment faire."
        description="Six fonctions qui changent le quotidien d'un établissement — testées et approuvées sur plus de 12 000 points de vente."
        size="lg"
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, i) => (
          <Reveal key={feature.title} delay={i * 70}>
            <article
              className={cn(
                "group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-white p-6",
                "shadow-card transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-lift",
              )}
            >
              {/* voile pastel en tête de carte */}
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b opacity-70",
                  feature.gradient,
                )}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-white/90"
              />

              <div className="relative">
                <IconTile tone={feature.tone}>
                  <feature.icon className="size-5" />
                </IconTile>
              </div>

              <h3 className="relative mt-5 font-display text-[1.125rem] font-bold text-ink-900">
                {feature.title}
              </h3>
              <p className="relative mt-2.5 flex-1 text-[0.9375rem] leading-relaxed text-ink-500">
                {feature.description}
              </p>

              <a
                href="/fonctionnalites"
                className="relative mt-5 inline-flex items-center gap-1.5 text-[0.8125rem] font-bold text-ink-900"
              >
                En savoir plus
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120} className="mt-10 flex justify-center">
        <div className="glass inline-flex items-center gap-3 rounded-pill px-5 py-3">
          <Shield className="size-4 text-mint-400" />
          <p className="text-[0.8125rem] font-medium text-ink-700">
            Caisse certifiée conforme à la loi anti-fraude à la TVA — attestation d'éditeur fournie.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
