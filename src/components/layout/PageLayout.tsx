import { site } from "@/lib/design";
import { Button } from "@/components/primitives/Button";
import { PageHero, type PageHeroTone } from "./PageHero";
import { FeatureBand } from "./FeatureBand";
import { ValueGrid, type ValueCard } from "./ValueGrid";
import { StepsBlock, type Step } from "./StepsBlock";
import { FaqBlock, type FaqItem } from "./FaqBlock";
import { PageCta } from "./PageCta";

export type PageLayoutProps = {
  breadcrumb: string[];
  eyebrow: string;
  title: React.ReactNode;
  description: React.ReactNode;
  tone?: PageHeroTone;
  actions?: {
    primary: string;
    primaryHref?: string;
    secondary?: string;
    secondaryHref?: string;
  };
  heroMedia?: React.ReactNode;
  band: {
    eyebrow?: string;
    title: React.ReactNode;
    description: React.ReactNode;
    bullets?: { title: string; description: string }[];
    media?: "left" | "right";
    mediaNode?: React.ReactNode;
    actionLabel?: string;
    actionHref?: string;
  };
  cards?: {
    eyebrow?: string;
    title: React.ReactNode;
    description?: React.ReactNode;
    items: ValueCard[];
    columns?: 2 | 3 | 4;
  };
  steps?: {
    eyebrow?: string;
    title: React.ReactNode;
    description?: string;
    steps: Step[];
    footnote?: React.ReactNode;
  };
  faq?: { title?: string; items: FaqItem[] };
  cta: { title: React.ReactNode; description?: string; bullets?: string[] };
};

/**
 * Gabarit de page produit : hero + bloc d'argument + avantages + étapes + FAQ + CTA.
 * Une page complète se décrit donc uniquement par son contenu.
 */
export function PageLayout({
  breadcrumb,
  eyebrow,
  title,
  description,
  tone = "blush",
  actions,
  heroMedia,
  band,
  cards,
  steps,
  faq,
  cta,
}: PageLayoutProps) {
  return (
    <>
      <PageHero
        breadcrumb={breadcrumb}
        eyebrow={eyebrow}
        title={title}
        description={description}
        tone={tone}
        actions={
          actions ? (
            <>
              <Button href={actions.primaryHref ?? site.demoHref} size="lg" withChip>
                {actions.primary}
              </Button>
              {actions.secondary ? (
                <Button
                  href={actions.secondaryHref ?? "/tarifs"}
                  size="lg"
                  variant="outline"
                  withChip
                >
                  {actions.secondary}
                </Button>
              ) : null}
            </>
          ) : undefined
        }
      >
        {heroMedia}
      </PageHero>

      <FeatureBand
        eyebrow={band.eyebrow}
        title={band.title}
        description={band.description}
        bullets={band.bullets}
        media={band.media}
        actions={
          band.actionLabel ? (
            <Button href={band.actionHref ?? site.demoHref} size="md" withChip>
              {band.actionLabel}
            </Button>
          ) : undefined
        }
      >
        {band.mediaNode}
      </FeatureBand>

      {cards ? (
        <ValueGrid
          eyebrow={cards.eyebrow}
          title={cards.title}
          description={cards.description}
          cards={cards.items}
          columns={cards.columns}
        />
      ) : null}

      {steps ? (
        <StepsBlock
          eyebrow={steps.eyebrow}
          title={steps.title}
          description={steps.description}
          steps={steps.steps}
          footnote={steps.footnote}
        />
      ) : null}

      {faq ? (
        <FaqBlock
          eyebrow="Questions fréquentes"
          title={faq.title ?? "Les questions qu'on nous pose le plus."}
          items={faq.items}
        />
      ) : null}

      <PageCta title={cta.title} description={cta.description} bullets={cta.bullets} />
    </>
  );
}
