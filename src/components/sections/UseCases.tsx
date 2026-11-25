import { cn } from "@/lib/design";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { ArrowUpRight } from "@/components/primitives/icons";

const cases = [
  {
    emoji: "🍽️",
    title: "Restaurant & Brasserie",
    description: "Facilitez la communication entre la salle et la cuisine, même en plein coup de feu.",
    tone: "bg-blush-50",
    badge: "bg-blush-100 text-blush-400",
  },
  {
    emoji: "🍸",
    title: "Bar",
    description: "Encaissez vite au comptoir et gardez une addition par tabl�e, m�me debout.",
    tone: "bg-lilac-50",
    badge: "bg-lilac-100 text-lilac-400",
  },
  {
    emoji: "🍔",
    title: "Fast-food",
    description: "Sur place ou à emporter, encaissez vite et gardez vos stocks à jour.",
    tone: "bg-sand-50",
    badge: "bg-sand-100 text-sand-400",
  },
  {
    emoji: "☕",
    title: "Coffee shop",
    description: "Fidélisez votre clientèle habituelle et gérez les files d'attente du matin.",
    tone: "bg-mint-50",
    badge: "bg-mint-100 text-mint-400",
  },
  {
    emoji: "🍕",
    title: "Pizzeria",
    description: "Commandes à emporter et livraisons pilotées depuis la même caisse.",
    tone: "bg-sky-soft-50",
    badge: "bg-sky-soft-100 text-sky-soft-400",
  },
  {
    emoji: "🥐",
    title: "Boulangerie",
    description: "Encaissement flash et programme de fidélité sans carte à tamponner.",
    tone: "bg-sand-50",
    badge: "bg-sand-100 text-sand-400",
  },
  {
    emoji: "🥞",
    title: "Crêperie",
    description: "Un plan de salle sur mesure, synchronisé avec la caisse et les commandes.",
    tone: "bg-blush-50",
    badge: "bg-blush-100 text-blush-400",
  },
  {
    emoji: "🚚",
    title: "Food truck",
    description: "Mobilité totale : la caisse fonctionne sans internet, où que vous soyez.",
    tone: "bg-mint-50",
    badge: "bg-mint-100 text-mint-400",
  },
];

export function UseCases() {
  return (
    <Section spacing="lg" className="relative">
      <SectionHeading
        eyebrow="Mon établissement"
        title="Pensée pour chaque type de commerce."
        description="Hopla-pad a développé des fonctions spécifiques pour s'adapter à tous les métiers de la restauration et du commerce de proximité."
        size="lg"
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cases.map((item, i) => (
          <Reveal key={item.title} delay={i * 55}>
            <a
              href="/fonctionnalites"
              className={cn(
                "group flex h-full flex-col rounded-card border border-line p-5",
                "shadow-soft transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-lift",
                item.tone,
              )}
            >
              <span className="grid size-11 place-items-center rounded-tile bg-white/85 text-xl shadow-soft">
                {item.emoji}
              </span>

              <h3 className="mt-4 font-display text-[1.0625rem] font-bold text-ink-900">
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-[0.875rem] leading-relaxed text-ink-500">
                {item.description}
              </p>

              <span
                className={cn(
                  "mt-4 inline-flex w-fit items-center gap-1.5 rounded-pill px-3 py-1.5 text-[0.75rem] font-bold",
                  item.badge,
                )}
              >
                En savoir plus
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
