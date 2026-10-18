import { site } from "@/lib/design";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/primitives/Button";
import { Pill } from "@/components/primitives/Pill";
import { AnnouncementPill } from "@/components/primitives/Logo";
import { GlowBlob, LightSeam } from "@/components/primitives/Decor";
import { Reveal } from "@/components/primitives/Reveal";
import { FloatingTag, NotificationCard } from "@/components/mockups/parts";
import { PaymentSuccess, ProductGrid, TrustStrip } from "@/components/mockups/ui";
import { Check, Card, Clock, Shield, Sparkle, Star } from "@/components/primitives/icons";

const heroProducts = [
  { name: "Burger maison", price: "14,50 €", tone: "bg-blush-100", emoji: "🍔" },
  { name: "Pizza Reine", price: "13,00 €", tone: "bg-sand-100", emoji: "🍕" },
  { name: "Salade César", price: "11,50 €", tone: "bg-mint-100", emoji: "🥗" },
  { name: "Pâtes truffe", price: "16,00 €", tone: "bg-lilac-100", emoji: "🍝" },
  { name: "Planche mixte", price: "18,00 €", tone: "bg-sky-soft-100", emoji: "🧆" },
  { name: "Tiramisu", price: "7,50 €", tone: "bg-blush-100", emoji: "🍰" },
];

const stats = [
  { value: "30 min", label: "pour être autonome", icon: Clock },
  { value: "0 coupure", label: "même sans internet", icon: Shield },
  { value: "+18 %", label: "de ticket moyen", icon: Star },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 lg:pt-44 lg:pb-24">
      {/* Ambiance */}
      <GlowBlob color="bg-blush-300/45" size="xl" className="-top-56 left-[-14%]" />
      <GlowBlob color="bg-mint-300/40" size="lg" className="top-10 right-[-10%]" />
      <GlowBlob color="bg-lilac-300/40" size="lg" className="bottom-0 left-1/3" />
      <LightSeam className="left-1/2 hidden lg:block" />

      <Container size="wide" className="relative">
        {/* En-tête */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Reveal>
            <AnnouncementPill>Caisséo Pay+ : le paiement à table est disponible</AnnouncementPill>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-[2.5rem] leading-[1.02] sm:text-[3.5rem] lg:text-[4.25rem]">
              La caisse qui encaisse
              <br className="hidden sm:block" />{" "}
              <span className="text-gradient-brand">aussi vite que vous servez.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-[52ch] text-[1rem] leading-relaxed text-ink-500 sm:text-[1.0625rem]">
              Une suite logicielle complète, personnalisable et intuitive pour les restaurants,
              bars et commerces. Prise de commande, encaissement, stocks, comptabilité et
              pilotage — 100&nbsp;% CHR, 100&nbsp;% digitale.
            </p>
          </Reveal>

          <Reveal delay={240} className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
            <Button href={site.demoHref} size="lg" withChip>
              Obtenir une démo
            </Button>
            <Button href="#produit" size="lg" variant="outline" withChip>
              Découvrir la caisse
            </Button>
          </Reveal>

          <Reveal delay={320} className="mt-8 flex flex-col items-center gap-4">
            <div className="flex items-center gap-2.5">
              <span className="flex items-center gap-0.5 text-sand-300">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5" />
                ))}
              </span>
              <span className="text-[0.8125rem] font-medium text-ink-500">
                4,8/5 · plus de 12 000 établissements équipés
              </span>
            </div>
          </Reveal>
        </div>

        {/* Visuel produit */}
        <Reveal delay={200} className="relative mt-16 sm:mt-20">
          <div className="relative mx-auto max-w-[1040px]">
            {/* Cadre principal : l'écran de caisse */}
            <div className="relative overflow-hidden rounded-frame bg-white shadow-lift ring-1 ring-line">
              <div className="relative h-[15rem] overflow-hidden bg-[linear-gradient(135deg,#fbe4f0_0%,#e0cdf6_48%,#b6e8e0_100%)] sm:h-[19rem] lg:h-[21rem]">
                {/* halos internes */}
                <div aria-hidden className="pointer-events-none absolute -top-24 left-1/4 size-72 rounded-full bg-white/45 blur-3xl" />
                <div aria-hidden className="pointer-events-none absolute -bottom-32 right-8 size-72 rounded-full bg-white/35 blur-3xl" />
                {/* nuages */}
                <svg
                  aria-hidden
                  viewBox="0 0 1200 200"
                  preserveAspectRatio="none"
                  className="absolute inset-x-0 bottom-0 h-24 w-full"
                >
                  <path
                    d="M0 200V128c0-30 24-54 54-54 11 0 21 3 30 8 10-38 44-66 84-66 39 0 73 25 84 60 8-4 18-6 27-6 30 0 54 24 54 54v76Z"
                    fill="rgba(255,255,255,0.55)"
                  />
                  <path
                    d="M1200 200V104c0-35-28-63-63-63-10 0-19 2-28 6-13-38-49-65-91-65-45 0-83 32-90 74-7-4-15-6-24-6-31 0-57 26-57 57v93Z"
                    fill="rgba(255,255,255,0.75)"
                  />
                </svg>

                {/* pastilles flottantes */}
                <FloatingTag
                  label="Encaisse en 3 secondes"
                  rotate={-7}
                  delay={0}
                  className="absolute top-10 left-6 sm:left-12"
                  icon={<Sparkle className="size-3" />}
                />
                <FloatingTag
                  label="Conforme NF525"
                  rotate={5}
                  delay={900}
                  className="absolute top-32 right-8 sm:right-20"
                  icon={<Check className="size-3" />}
                />
                <FloatingTag
                  label="Sans contact"
                  rotate={-4}
                  delay={1500}
                  className="absolute bottom-12 right-24 hidden sm:block"
                  icon={<Card className="size-3" />}
                />
              </div>

              {/* Corps de l'écran */}
              <div className="grid gap-5 p-5 sm:p-7 lg:grid-cols-[1.55fr_1fr]">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <Pill tone="lilac" icon={<Sparkle className="size-3" />}>
                      Prise de commande
                    </Pill>
                    <span className="text-[0.75rem] font-medium text-ink-400">
                      Service du soir · Salle
                    </span>
                  </div>
                  <ProductGrid products={heroProducts} />
                  <div className="flex flex-wrap gap-2">
                    {["Entrées", "Plats", "Desserts", "Boissons", "Menus"].map((cat, i) => (
                      <span
                        key={cat}
                        className={
                          i === 1
                            ? "rounded-pill bg-ink-900 px-3.5 py-1.5 text-[0.75rem] font-semibold text-white"
                            : "rounded-pill bg-ink-900/5 px-3.5 py-1.5 text-[0.75rem] font-semibold text-ink-500"
                        }
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 lg:border-l lg:border-line lg:pl-5">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-[0.9375rem] font-bold text-ink-900">Table 12</p>
                    <span className="rounded-pill bg-mint-50 px-2.5 py-1 text-[0.6875rem] font-bold text-mint-400 ring-1 ring-mint-200/70 ring-inset">
                      En cours
                    </span>
                  </div>
                  <ul className="space-y-2 text-[0.8125rem]">
                    {[
                      { n: "2× Burger maison", p: "29,00 €" },
                      { n: "1× Pizza Reine", p: "13,00 €" },
                      { n: "3× Verre de vin", p: "21,00 €" },
                    ].map((line) => (
                      <li key={line.n} className="flex items-center justify-between gap-3">
                        <span className="truncate text-ink-500">{line.n}</span>
                        <span className="font-semibold tabular-nums text-ink-900">{line.p}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-end justify-between border-t border-line pt-3">
                    <span className="text-[0.8125rem] font-semibold text-ink-900">Total</span>
                    <span className="font-display text-2xl font-extrabold tabular-nums text-ink-900">
                      63,00 €
                    </span>
                  </div>
                  <Button size="md" className="w-full" variant="dark">
                    Encaisser
                  </Button>
                </div>
              </div>
            </div>

            {/* Halo doux derrière le cadre : détache le visuel du fond */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-x-10 -bottom-10 top-10 -z-10 rounded-[4rem] bg-white/45 blur-3xl"
            />

            {/* Cartes flottantes — placées à l'écart du cadre pour rester lisible */}
            <div className="pointer-events-none absolute -left-10 top-[24%] hidden w-52 animate-float-slow xl:block">
              <NotificationCard
                initials="SR"
                name="Salle · Table 7"
                message="Nouvelle commande envoyée en cuisine"
                avatarClass="from-mint-300 to-sky-soft-300"
              />
            </div>

            <div
              className="pointer-events-none absolute -right-10 top-[16%] hidden w-52 animate-float xl:block"
              style={{ animationDelay: "1200ms" }}
            >
              <PaymentSuccess amount="48,50 €" method="Sans contact" />
            </div>

            <div
              className="pointer-events-none absolute -bottom-8 -left-8 hidden w-52 animate-float sm:block"
              style={{ animationDelay: "600ms" }}
            >
              <NotificationCard
                initials="CB"
                name="Carte bancaire"
                message="Pourboire ajouté : 2,00 €"
                avatarClass="from-lilac-300 to-blush-300"
              />
            </div>
          </div>
        </Reveal>

        {/* Chiffres clés */}
        <Reveal delay={120} className="mt-16 sm:mt-20">
          <div className="glass mx-auto flex max-w-4xl flex-col items-center gap-8 rounded-shell px-6 py-8 sm:flex-row sm:justify-between sm:px-10">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3.5">
                <span className="grid size-11 shrink-0 place-items-center rounded-tile bg-white/80 text-lilac-400 shadow-soft">
                  <stat.icon className="size-5" />
                </span>
                <div>
                  <p className="font-display text-xl font-extrabold text-ink-900">{stat.value}</p>
                  <p className="text-[0.8125rem] text-ink-500">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={180} className="mt-10 flex justify-center">
          <TrustStrip
            items={[
              { label: "Certifié conforme loi anti-fraude TVA", icon: "shield" },
              { label: "Fonctionne sans internet", icon: "wifi" },
              { label: "TPE connecté inclus", icon: "card" },
              { label: "Tickets et reçus par e-mail", icon: "receipt" },
            ]}
          />
        </Reveal>
      </Container>
    </section>
  );
}
