import { cn } from "@/lib/design";
import { Container } from "@/components/layout/Container";
import { Pill } from "@/components/primitives/Pill";
import { Reveal } from "@/components/primitives/Reveal";
import { GlowBlob } from "@/components/primitives/Decor";
import { Sparkle } from "@/components/primitives/icons";

const gradients = {
  blush: "bg-[radial-gradient(120%_120%_at_10%_0%,#faefe9_0%,#e8bfa9_38%,#d9e5dc_100%)]",
  lilac: "bg-[radial-gradient(120%_120%_at_15%_0%,#eef3ef_0%,#d9e5dc_42%,#e6dfcf_100%)]",
  mint: "bg-[radial-gradient(120%_120%_at_10%_0%,#f2fbfa_0%,#b3cbb9_40%,#dbeafb_100%)]",
  sand: "bg-[radial-gradient(120%_120%_at_10%_0%,#f9f3e8_0%,#f2e4c4_42%,#e8bfa9_100%)]",
  cloud: "bg-[radial-gradient(120%_120%_at_20%_0%,#f9f3e8_0%,#eef3ef_45%,#f8f4ee_100%)]",
} as const;

export type PageHeroTone = keyof typeof gradients;

type PageHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  description: React.ReactNode;
  /** Fil d'Ariane simplifié : `[accueil, section, page]`. */
  breadcrumb?: string[];
  tone?: PageHeroTone;
  actions?: React.ReactNode;
  /** Visuel affiché sous le texte (maquette produit). */
  children?: React.ReactNode;
  /** Variante compacte, pour les sous-pages. */
  compact?: boolean;
};

/**
 * En-tête de page intérieure : même langage que le hero de la home
 * (pastille, dégradé pastel, halos) mais sans maquette imposée.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  tone = "blush",
  actions,
  children,
  compact = false,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-36 lg:pt-40 lg:pb-20">
      <div aria-hidden className={cn("absolute inset-x-0 top-0 z-0 h-[30rem] opacity-90", gradients[tone])} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[30rem] bg-[linear-gradient(180deg,transparent_40%,var(--color-canvas)_100%)]"
      />
      <GlowBlob color="bg-white/60" size="xl" className="-top-40 left-1/4 opacity-70" />
      <GlowBlob color="bg-white/45" size="lg" className="top-10 right-0" />

      <Container size="wide" className="relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          {breadcrumb?.length ? (
            <Reveal>
              <nav aria-label="Fil d'Ariane" className="mb-5">
                <ol className="flex flex-wrap items-center justify-center gap-1.5 text-[0.75rem] font-medium text-ink-500">
                  {breadcrumb.map((crumb, i) => (
                    <li key={crumb} className="flex items-center gap-1.5">
                      {i > 0 ? <span aria-hidden className="text-ink-300">/</span> : null}
                      <span className={i === breadcrumb.length - 1 ? "text-ink-900" : undefined}>
                        {crumb}
                      </span>
                    </li>
                  ))}
                </ol>
              </nav>
            </Reveal>
          ) : null}

          <Reveal>
            <Pill tone="blush" size="md" icon={<Sparkle className="size-3" />}>
              {eyebrow}
            </Pill>
          </Reveal>

          <Reveal delay={70}>
            <h1
              className={cn(
                "mt-5",
                compact
                  ? "text-[2rem] leading-[1.06] sm:text-[2.5rem] lg:text-[2.875rem]"
                  : "text-[2.25rem] leading-[1.04] sm:text-[3rem] lg:text-[3.5rem]",
              )}
            >
              {title}
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mx-auto mt-5 max-w-[56ch] text-[0.9375rem] leading-relaxed text-ink-500 sm:text-[1.0625rem]">
              {description}
            </p>
          </Reveal>

          {actions ? (
            <Reveal delay={210} className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              {actions}
            </Reveal>
          ) : null}
        </div>

        {children ? (
          <Reveal delay={260} className="relative mt-14">
            {children}
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
