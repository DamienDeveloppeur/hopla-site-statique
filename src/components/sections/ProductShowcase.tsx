import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { Pill } from "@/components/primitives/Pill";
import { Reveal } from "@/components/primitives/Reveal";
import { GlowBlob } from "@/components/primitives/Decor";
import { FloatingTag, NotificationCard, ProgressBar } from "@/components/mockups/parts";
import { Check, Clock, Sparkle, Users } from "@/components/primitives/icons";

const capabilities = [
  {
    title: "Prise de commande en salle",
    description:
      "Vos serveurs commandent depuis une tablette ou un téléphone, la cuisine reçoit le bon instantanément.",
  },
  {
    title: "Encaissement simplifié",
    description:
      "Partage de notes, départ anticipé, division d'un produit : tous les cas de figure sont prévus.",
  },
  {
    title: "Prise en main en 30 minutes",
    description:
      "Une interface volontairement épurée : votre équipe est opérationnelle dès le premier service.",
  },
];

const tables = [
  { id: "T1", covers: 2, status: "En cours", tone: "bg-lilac-100 text-lilac-400" },
  { id: "T2", covers: 4, status: "À encaisser", tone: "bg-blush-100 text-blush-400" },
  { id: "T3", covers: 2, status: "Libre", tone: "bg-ink-900/5 text-ink-400" },
  { id: "T4", covers: 6, status: "En cours", tone: "bg-mint-100 text-mint-400" },
];

export function ProductShowcase() {
  return (
    <Section id="produit" spacing="lg" className="relative overflow-hidden">
      <GlowBlob color="bg-blush-200/50" size="lg" className="-left-40 top-24" />
      <GlowBlob color="bg-sky-soft-200/45" size="md" className="-right-24 bottom-10" />

      <div className="relative grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        {/* Texte */}
        <div>
          <SectionHeading
            align="left"
            eyebrow="La caisse enregistreuse"
            title="De la prise de commande à l'encaissement."
            description="Depuis sa création, Hopla-pad perfectionne son produit phare : la caisse enregistreuse. Notre mission est simple — faire gagner du temps à vos équipes et faire grandir votre chiffre d'affaires."
          />

          <Reveal delay={120} className="mt-10 space-y-6">
            {capabilities.map((item) => (
              <div key={item.title} className="flex gap-4">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-pill bg-lilac-100 text-lilac-400">
                  <Check className="size-4" />
                </span>
                <div>
                  <h3 className="font-display text-[1.0625rem] font-bold text-ink-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 max-w-[46ch] text-[0.9375rem] leading-relaxed text-ink-500">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>

        {/* Visuel : plan de salle */}
        <Reveal delay={140} className="relative">
          <div className="relative overflow-hidden rounded-shell bg-white p-4 shadow-lift ring-1 ring-line sm:p-6">
            <div className="relative overflow-hidden rounded-card bg-[linear-gradient(150deg,#eef3ef_0%,#d9e5dc_50%,#e6dfcf_100%)] p-5 sm:p-7">
              <div aria-hidden className="pointer-events-none absolute -top-20 right-0 size-64 rounded-full bg-white/40 blur-3xl" />

              <div className="relative flex items-center justify-between">
                <Pill tone="lilac" icon={<Sparkle className="size-3" />}>
                  Plan de salle
                </Pill>
                <span className="inline-flex items-center gap-1.5 text-[0.75rem] font-semibold text-ink-500">
                  <Clock className="size-3.5" />
                  Service du soir
                </span>
              </div>

              <div className="relative mt-6 grid grid-cols-2 gap-3">
                {tables.map((table) => (
                  <div
                    key={table.id}
                    className="glass-strong rounded-tile p-3.5 transition-transform duration-500 ease-out hover:-translate-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-[0.9375rem] font-extrabold text-ink-900">
                        Table {table.id.replace("T", "")}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[0.6875rem] text-ink-400">
                        <Users className="size-3" />
                        {table.covers}
                      </span>
                    </div>
                    <span
                      className={`mt-2.5 inline-flex rounded-pill px-2.5 py-1 text-[0.6875rem] font-bold ${table.tone}`}
                    >
                      {table.status}
                    </span>
                    <ProgressBar
                      value={table.status === "Libre" ? 0 : table.status === "À encaisser" ? 100 : 62}
                      className="mt-3 bg-white/60"
                    />
                  </div>
                ))}
              </div>

              {/* nuage bas de carte */}
              <svg
                aria-hidden
                viewBox="0 0 400 120"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full opacity-80"
              >
                <path
                  d="M0 120V66c0-18 15-33 33-33 7 0 13 2 18 5 6-23 26-40 50-40 23 0 43 15 50 35 5-3 10-4 16-4 18 0 33 15 33 33v58Z"
                  fill="rgba(255,255,255,0.85)"
                />
              </svg>
            </div>
          </div>

          <FloatingTag
            label="Bon envoyé en cuisine"
            rotate={-6}
            className="absolute -top-3 left-4 hidden sm:inline-flex"
            icon={<Check className="size-3" />}
          />
          <div className="absolute -bottom-6 -right-3 hidden w-56 sm:block">
            <NotificationCard
              initials="SR"
              name="Sarah · Table 7"
              message="2 couverts installés"
              avatarClass="from-lilac-300 to-sky-soft-300"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
