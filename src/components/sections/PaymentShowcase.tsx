import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { Pill } from "@/components/primitives/Pill";
import { Button } from "@/components/primitives/Button";
import { Reveal } from "@/components/primitives/Reveal";
import { FloatingTag } from "@/components/mockups/parts";
import { Card, Check, Sparkle, Wifi } from "@/components/primitives/icons";

const proofs = [
  "Encaissez à table pendant que la salle tourne",
  "Toutes les cartes acceptées, sans engagement de durée",
  "Connexion directe à la caisse : zéro double saisie",
  "Trésorerie versée sous 48 h ouvrées",
];

/** Reconstitution stylisée d'un terminal de paiement. */
function PaymentTerminal() {
  return (
    <div className="relative mx-auto w-[16rem] sm:w-[18rem]">
      <div className="relative overflow-hidden rounded-[2.25rem] border border-white/12 bg-[linear-gradient(160deg,#26262e_0%,#0f0f13_60%,#1c1b24_100%)] p-4 shadow-lift">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-white/25"
        />
        {/* écran */}
        <div className="relative overflow-hidden rounded-[1.5rem] bg-[linear-gradient(150deg,#f7f2fd_0%,#e0cdf6_55%,#b6e8e0_100%)] p-4">
          <div aria-hidden className="pointer-events-none absolute -top-10 right-0 size-40 rounded-full bg-white/45 blur-2xl" />
          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-pill bg-white/70 px-2.5 py-1 text-[0.625rem] font-bold text-ink-700">
              <Wifi className="size-3" />
              Connecté
            </span>
            <span className="text-[0.625rem] font-semibold text-ink-500">Table 12</span>
          </div>

          <p className="relative mt-6 text-center text-[0.6875rem] font-medium text-ink-500">
            Montant à encaisser
          </p>
          <p className="font-display relative mt-1 text-center text-[2rem] font-extrabold tabular-nums text-ink-900">
            63,00 €
          </p>

          <div className="relative mt-5 grid place-items-center">
            <span className="grid size-14 place-items-center rounded-pill bg-ink-900/90 text-white">
              <Card className="size-6" />
            </span>
            <span
              aria-hidden
              className="absolute size-14 animate-pulse-ring rounded-pill border border-ink-900/25"
            />
          </div>
          <p className="relative mt-4 text-center text-[0.6875rem] font-semibold text-ink-700">
            Présentez la carte
          </p>
        </div>

        {/* clavier */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "·", "0", "OK"].map((key) => (
            <span
              key={key}
              className={
                key === "OK"
                  ? "grid h-8 place-items-center rounded-[0.625rem] bg-mint-300 text-[0.6875rem] font-bold text-ink-900"
                  : "grid h-8 place-items-center rounded-[0.625rem] bg-white/8 text-[0.75rem] font-semibold text-white/70"
              }
            >
              {key}
            </span>
          ))}
        </div>
      </div>

      <FloatingTag
        label="Paiement validé"
        rotate={-8}
        className="absolute -left-10 top-16 hidden sm:inline-flex"
        icon={<Check className="size-3" />}
      />
      <FloatingTag
        label="+2,00 € de pourboire"
        rotate={7}
        delay={800}
        className="absolute -right-8 bottom-24 hidden sm:inline-flex"
        icon={<Sparkle className="size-3" />}
      />
    </div>
  );
}

export function PaymentShowcase() {
  return (
    <Section spacing="lg" bleed className="relative">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-shell bg-[linear-gradient(150deg,#16161a_0%,#0b0b0d_58%,#221f2e_100%)] px-6 py-14 sm:px-12 sm:py-16 lg:px-16">
          {/* halos */}
          <div aria-hidden className="pointer-events-none absolute -top-40 -left-24 size-[26rem] rounded-full bg-lilac-400/25 blur-[110px]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-48 right-0 size-[30rem] rounded-full bg-blush-400/20 blur-[120px]" />
          <div aria-hidden className="pointer-events-none absolute inset-x-16 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.5),transparent)]" />

          <div className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                onDark
                eyebrow="Caisséo Pay+"
                title="Vivez le paiement autrement."
                description="Le paiement moderne, simple et sécurisé. Acceptez tous types de cartes et encaissez directement à table grâce à la connexion avec la caisse Caisséo. Fini la télécollecte et la perte de temps."
              />

              <Reveal delay={120} className="mt-8">
                <ul className="space-y-3.5">
                  {proofs.map((proof) => (
                    <li key={proof} className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-pill bg-white/10 text-mint-300">
                        <Check className="size-3.5" />
                      </span>
                      <span className="text-[0.9375rem] leading-relaxed text-white/70">{proof}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={200} className="mt-10">
                <Button href="/paiement" size="lg" variant="light" withChip>
                  Entrez dans le futur
                </Button>
              </Reveal>
            </div>

            <Reveal delay={160}>
              <PaymentTerminal />
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
