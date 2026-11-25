import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { Star } from "@/components/primitives/icons";
import { cn } from "@/lib/design";

const testimonials = [
  {
    quote:
      "4 affaires et probablement le meilleur outil que j'ai utilisé. Le rapport qualité-prix est imbattable, et l'équipe répond toujours.",
    name: "Brice",
    venue: "Côté Rhum",
    initials: "BR",
    tone: "from-blush-300 to-lilac-300",
    featured: true,
  },
  {
    quote:
      "Une solution adaptée, des supports ergonomiques et une application bien pensée. La prise en main est immédiate pour toute l'équipe, même en plein service.",
    name: "Benoît",
    venue: "Ripiano",
    initials: "BE",
    tone: "from-lilac-300 to-sky-soft-300",
  },
  {
    quote:
      "Nous installons petit à petit les modules Hopla-pad : le click & collect compatible avec les plateformes de livraison a été un vrai déclencheur.",
    name: "Jérôme & Jean-Baptiste",
    venue: "Bistro Régent",
    initials: "JR",
    tone: "from-mint-300 to-sky-soft-300",
  },
  {
    quote:
      "Le passage au paiement à table a réduit nos allers-retours en caisse. Nos serveurs passent plus de temps avec les clients, et ça se sent sur le ticket moyen.",
    name: "Nadia",
    venue: "Comptoir des Halles",
    initials: "NA",
    tone: "from-sand-300 to-blush-300",
  },
];

const numbers = [
  { value: "12 000+", label: "établissements équipés" },
  { value: "4,8/5", label: "note moyenne clients" },
  { value: "30 min", label: "de formation suffisent" },
  { value: "48 h", label: "pour la trésorerie Pay+" },
];

export function Testimonials() {
  return (
    <Section spacing="lg" className="relative">
      <SectionHeading
        eyebrow="Ils nous rendent fiers"
        title="Plus de 12 000 restaurateurs font confiance à Hopla-pad."
        description="Des brasseries indépendantes aux groupes multi-sites, la même caisse accompagne des services très différents."
        size="lg"
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-6">
        {testimonials.map((t, i) => (
          <Reveal
            key={t.name + t.venue}
            delay={i * 80}
            className={cn(t.featured ? "lg:col-span-3" : "lg:col-span-2")}
          >
            <figure
              className={cn(
                "group flex h-full flex-col justify-between rounded-card border border-line p-6 shadow-card",
                "transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-lift",
                t.featured
                  ? "bg-[linear-gradient(150deg,#faefe9_0%,#eef3ef_55%,#eef3ef_100%)] lg:p-8"
                  : "bg-white",
              )}
            >
              <div>
                <div className="flex items-center gap-0.5 text-sand-300">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-3.5" />
                  ))}
                </div>
                <blockquote
                  className={cn(
                    "mt-5 font-display font-semibold text-ink-900",
                    t.featured
                      ? "text-[1.25rem] leading-[1.4] lg:text-[1.5rem]"
                      : "text-[1.0625rem] leading-[1.5]",
                  )}
                >
                  «&nbsp;{t.quote}&nbsp;»
                </blockquote>
              </div>

              <figcaption className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                <span
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-[0.875rem] bg-linear-to-br text-[0.75rem] font-bold text-white shadow-soft",
                    t.tone,
                  )}
                >
                  {t.initials}
                </span>
                <div>
                  <p className="text-[0.875rem] font-bold text-ink-900">{t.name}</p>
                  <p className="text-[0.75rem] text-ink-500">{t.venue}</p>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <Reveal delay={140} className="mt-14">
        <div className="glass grid grid-cols-2 gap-8 rounded-shell px-6 py-8 sm:px-10 lg:grid-cols-4">
          {numbers.map((n) => (
            <div key={n.label} className="text-center">
              <p className="font-display text-[1.75rem] font-extrabold tracking-tight text-ink-900 sm:text-[2.125rem]">
                {n.value}
              </p>
              <p className="mt-1 text-[0.8125rem] text-ink-500">{n.label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
