import { cn } from "@/lib/design";
import { Section } from "@/components/layout/Section";
import { Pill } from "@/components/primitives/Pill";
import { Reveal } from "@/components/primitives/Reveal";
import { Check, Sparkle } from "@/components/primitives/icons";

type Bullet = { title: string; description: string };

type FeatureBandProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description: React.ReactNode;
  bullets?: Bullet[];
  actions?: React.ReactNode;
  /** Côté où placer le visuel. */
  media?: "left" | "right" | "below";
  children?: React.ReactNode;
  tone?: "default" | "muted";
  id?: string;
};

/**
 * Bloc « argument + maquette » utilisé sur toutes les pages produit.
 * La maquette est passée en `children` et conserve son propre cadre.
 */
export function FeatureBand({
  eyebrow,
  title,
  description,
  bullets,
  actions,
  media = "right",
  children,
  tone = "default",
  id,
}: FeatureBandProps) {
  const hasMedia = Boolean(children);

  return (
    <Section id={id} spacing="lg" className="relative">
      <div
        className={cn(
          "grid items-center gap-12 lg:gap-20",
          hasMedia && media !== "below" && "lg:grid-cols-2",
        )}
      >
        <div className={cn(hasMedia && media === "left" && "lg:order-2")}>
          {eyebrow ? (
            <Reveal>
              <Pill tone="lilac" icon={<Sparkle className="size-3" />}>
                {eyebrow}
              </Pill>
            </Reveal>
          ) : null}

          <Reveal delay={60}>
            <h2 className="mt-4 max-w-[22ch] text-[1.875rem] leading-[1.08] sm:text-[2.25rem] lg:text-[2.625rem]">
              {title}
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-4 max-w-[52ch] text-[0.9375rem] leading-relaxed text-ink-500 sm:text-base">
              {description}
            </p>
          </Reveal>

          {bullets?.length ? (
            <Reveal delay={180}>
              <ul className="mt-8 space-y-5">
                {bullets.map((bullet) => (
                  <li key={bullet.title} className="flex gap-3.5">
                    <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-pill bg-mint-100 text-mint-400">
                      <Check className="size-3.5" />
                    </span>
                    <div>
                      <h3 className="font-display text-[0.9375rem] font-bold text-ink-900">
                        {bullet.title}
                      </h3>
                      <p className="mt-1 text-[0.875rem] leading-relaxed text-ink-500">
                        {bullet.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}

          {actions ? (
            <Reveal delay={240} className="mt-9 flex flex-wrap items-center gap-3">
              {actions}
            </Reveal>
          ) : null}
        </div>

        {children ? (
          <Reveal
            delay={160}
            className={cn(
              media === "left" && "lg:order-1",
              media === "below" && "mt-2",
            )}
          >
            {children}
          </Reveal>
        ) : null}
      </div>
    </Section>
  );
}
