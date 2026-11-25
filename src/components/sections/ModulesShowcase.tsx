"use client";

import { useState } from "react";
import { cn, gradients } from "@/lib/design";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { Pill } from "@/components/primitives/Pill";
import { Reveal } from "@/components/primitives/Reveal";
import { ChevronsRight, Sparkle } from "@/components/primitives/icons";
import { HomeIndicator, NotificationCard, Notch, ProgressBar } from "@/components/mockups/parts";
import { ProductGrid } from "@/components/mockups/ui";

/* ----------------------------------------------------------------------------
   Trois écrans produit, présentés comme les cartes du visuel de référence :
   tête en dégradé pastel + pastilles flottantes, corps blanc, pilule + titre.
   -------------------------------------------------------------------------- */

const screens = [
  {
    id: "commande",
    title: "Vos commandes, simplifiées",
    tag: "Prise de commande",
    gradient: gradients.blush,
    tone: "blush" as const,
    body: "Hopla-pad structure chaque service pour que la prise de commande aille droit au but — sans erreur, sans aller-retour en cuisine.",
  },
  {
    id: "cuisine",
    title: "Ne manquez plus un bon",
    tag: "Envoi cuisine",
    gradient: gradients.lilac,
    tone: "lilac" as const,
    body: "Les bons partent en cuisine à la seconde où la commande est validée, et les tickets de table restent synchronisés entre tous les appareils.",
  },
  {
    id: "pilotage",
    title: "Encaissez à votre façon",
    tag: "Encaissement",
    gradient: gradients.mint,
    tone: "mint" as const,
    body: "Carte ou espèces, remise globale en euros ou en pourcentage, unités offertes : Hopla-pad s'adapte à chaque situation et garde une trace de chaque ajustement.",
  },
];

const products = [
  { name: "Burger", price: "14,50 €", tone: "bg-blush-100", emoji: "🍔" },
  { name: "Pizza", price: "13,00 €", tone: "bg-sand-100", emoji: "🍕" },
  { name: "Salade", price: "11,50 €", tone: "bg-mint-100", emoji: "🥗" },
  { name: "Dessert", price: "7,50 €", tone: "bg-lilac-100", emoji: "🍰" },
];

function TabletGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <rect x="3.5" y="3" width="17" height="18" rx="3.4" stroke="currentColor" strokeWidth="1.7" />
      <path d="M9 18.2h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function BellGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M7 10a5 5 0 0 1 10 0c0 3 .9 4.4 1.6 5.2H5.4C6.1 14.4 7 13 7 10Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M10.4 18a1.8 1.8 0 0 0 3.2 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function VoiceGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <rect x="9" y="2.6" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ScreenBody({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[0.6875rem] font-semibold text-ink-900">Salle · Table 4</span>
          <span className="text-[0.6875rem] text-ink-400">3 articles</span>
        </div>
        <ProductGrid products={products} className="grid-cols-2" />
        <div className="rounded-tile border border-line bg-white/70 p-3">
          <div className="flex items-center justify-between text-[0.6875rem] font-semibold text-ink-700">
            <span>Total</span>
            <span className="tabular-nums">42,50 €</span>
          </div>
          <ProgressBar value={68} className="mt-2.5" />
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="space-y-2.5">
        <NotificationCard
          initials="JO"
          name="James Okafor"
          message="Bon envoyé en cuisine"
          meta={
            <span className="inline-flex items-center gap-1 text-[0.625rem] font-semibold text-lilac-400">
              <Sparkle className="size-3" />
              Hopla-pad imprime le ticket…
            </span>
          }
          avatarClass="from-lilac-300 to-blush-300"
        />
        <NotificationCard
          initials="SC"
          name="Sarah Chen"
          message="Plat prêt à servir"
          avatarClass="from-mint-300 to-sky-soft-300"
        />
        <div className="rounded-tile border border-line bg-white/70 p-3 text-[0.6875rem] font-medium text-ink-500">
          Cuisine · 4 bons en attente
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2.5">
      {[
        { label: "Carte", value: "38,50 €", tone: "bg-sky-soft-100" },
        { label: "Espèces", value: "12,00 €", tone: "bg-sand-100" },
        { label: "Titres resto", value: "19,40 €", tone: "bg-mint-100" },
        { label: "À table", value: "26,00 €", tone: "bg-blush-100" },
      ].map((m) => (
        <div key={m.label} className={cn("rounded-tile p-3 ring-1 ring-white/70 ring-inset", m.tone)}>
          <p className="text-[0.625rem] font-semibold text-ink-500">{m.label}</p>
          <p className="font-display mt-1 text-[0.9375rem] font-extrabold tabular-nums text-ink-900">
            {m.value}
          </p>
        </div>
      ))}
    </div>
  );
}

export function ModulesShowcase() {
  const [active, setActive] = useState(1);

  return (
    <Section spacing="lg" className="relative">
      <SectionHeading
        eyebrow="Trois modules, une seule caisse"
        title="Chaque écran a une seule mission."
        description="Prise de commande, communication cuisine, encaissement : Hopla-pad découpe le service en écrans clairs pour que personne ne se perde."
        size="lg"
      />

      <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-24">
        {/* Écran 1 */}
        <ScreenCard index={0} active={active} onActivate={() => setActive(0)} />

        {/* Écran central, mis en avant */}
        <div className="lg:px-2">
          <ScreenCard index={1} active={active} onActivate={() => setActive(1)} featured />
        </div>

        {/* Écran 3 */}
        <ScreenCard index={2} active={active} onActivate={() => setActive(2)} />
      </div>

      {/* Arguments courts, en écho aux pastilles flottantes du visuel */}
      <Reveal delay={120} className="mt-12 flex flex-wrap justify-center gap-2.5">
        {[
          "Plan de salle sur mesure",
          "Envoi automatique en cuisine",
          "Multi-paiement",
          "Sans internet",
          "Synchronisé entre appareils",
          "Sans contact",
        ].map((label) => (
          <Pill key={label} variant="glass" tone="ink" size="lg">
            {label}
          </Pill>
        ))}
      </Reveal>
    </Section>
  );
}

function ScreenCard({
  index,
  active,
  onActivate,
  featured = false,
}: {
  index: number;
  active: number;
  onActivate: () => void;
  featured?: boolean;
}) {
  const screen = screens[index];
  const isActive = active === index;

  const glyphs = [TabletGlyph, BellGlyph, VoiceGlyph];
  const Glyph = glyphs[index];

  return (
    <button
      type="button"
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      aria-pressed={isActive}
      className={cn(
        "group relative block w-full max-w-[22rem] rounded-frame bg-white text-left shadow-card ring-1 ring-line lg:mx-auto",
        "transition-all duration-700 ease-out",
        isActive ? "z-10 -translate-y-2 shadow-lift ring-white" : "z-0 opacity-95 lg:translate-y-4 lg:scale-[0.965]",
        featured && "lg:max-w-[23rem]",
      )}
    >
      {/* Tête dégradée : la maquette produit, ancrée en bas */}
      <div className={cn("relative h-56 overflow-hidden rounded-t-frame sm:h-60", screen.gradient)}>
        <div aria-hidden className="pointer-events-none absolute -top-16 left-1/2 size-56 -translate-x-1/2 rounded-full bg-white/40 blur-3xl" />

        <div className="absolute inset-x-6 top-7">
          <div className="glass-strong overflow-hidden rounded-tile p-3.5">
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-[0.625rem] bg-white text-ink-900 shadow-soft">
                <Glyph className="size-4" />
              </span>
              <span className="text-[0.6875rem] font-bold text-ink-700">{screen.tag}</span>
              <span className="ml-auto flex gap-0.5">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="size-1 rounded-full bg-ink-300" />
                ))}
              </span>
            </div>
            <div className="mt-3">
              <ScreenBody index={index} />
            </div>
          </div>
        </div>

        {/* nuage bas de tête */}
        <svg
          aria-hidden
          viewBox="0 0 420 136"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-16 w-full"
        >
          <path
            d="M0 136V98c0-19 15-34 34-34 7 0 13 2 19 5 6-24 27-41 52-41 24 0 44 15 51 36 5-3 11-4 17-4 19 0 34 15 34 34v42Z"
            fill="rgba(255,255,255,0.92)"
          />
          <path
            d="M420 136V106c0-21-17-38-38-38-6 0-12 1-17 4C359 48 339 39 315 39c-25 0-46 18-50 42-4-2-9-3-14-3-19 0-35 16-35 35v23Z"
            fill="rgba(255,255,255,0.75)"
          />
        </svg>
      </div>

      {/* Corps */}
      <div className="flex flex-col items-center rounded-b-frame px-6 pt-7 pb-7 text-center">
        <Pill tone={screen.tone} icon={<Sparkle className="size-3" />}>
          {screen.tag}
        </Pill>

        <h3 className="mt-4 font-display text-[1.5rem] leading-tight font-extrabold text-ink-900">
          {screen.title}
        </h3>

        <p className="mt-3 max-w-[34ch] text-[0.875rem] leading-relaxed text-ink-500">
          {screen.body}
        </p>

        {/* Bouton signature : pilule sombre + pastille dégradée */}
        <span className="mt-7 inline-flex w-full items-center gap-3 rounded-pill bg-[linear-gradient(100deg,#e8bfa9_0%,#d9e5dc_46%,#e6dfcf_100%)] p-1.5">
          <span className="inline-flex h-11 flex-1 items-center justify-center rounded-pill bg-vert text-[0.8125rem] font-semibold text-white">
            {index === 2 ? "Commencer" : "Continuer"}
          </span>
          <span
            aria-hidden
            className="mr-0.5 grid size-8 place-items-center rounded-pill border border-white/25 bg-vert text-white"
          >
            <ChevronsRight className="size-4" />
          </span>
        </span>

        <HomeIndicator className="mt-6 w-24 opacity-80" />
      </div>

      <Notch className="top-3 h-1.5 w-14" />
    </button>
  );
}
