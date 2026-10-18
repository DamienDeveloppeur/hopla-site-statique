import { site } from "@/lib/design";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/primitives/Logo";
import { ArrowUpRight, Phone } from "@/components/primitives/icons";
import { Button } from "@/components/primitives/Button";
import { GlowBlob } from "@/components/primitives/Decor";

const columns = [
  {
    title: "À propos",
    links: [
      { label: "Qui sommes-nous", href: "/qui-sommes-nous" },
      { label: "Mentions légales", href: "/mentions-legales" },
      { label: "Confidentialité", href: "/confidentialite" },
      { label: "CGU", href: "/cgu" },
      { label: "Déclaration d'accessibilité", href: "/accessibilite" },
      { label: "Nous contacter", href: "/contact" },
    ],
  },
  {
    title: "Notre réseau",
    links: [
      { label: "Devenir partenaire", href: "/partenaires" },
      { label: "Recrutement", href: "/recrutement" },
      { label: "Formation et assistance", href: "/formation" },
      { label: "Presse", href: "/presse" },
      { label: "Blog des restaurateurs", href: "/blog" },
    ],
  },
  {
    title: "Nos équipes",
    links: [
      { label: "Paris", href: "/agences/paris" },
      { label: "Bordeaux", href: "/agences/bordeaux" },
      { label: "Lyon", href: "/agences/lyon" },
      { label: "Toulouse", href: "/agences/toulouse" },
      { label: "Lille", href: "/agences/lille" },
      { label: "Nantes", href: "/agences/nantes" },
      { label: "Marseille", href: "/agences/marseille" },
      { label: "Nice", href: "/agences/nice" },
    ],
  },
];

const socials = ["LinkedIn", "Instagram", "Facebook", "X"];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink-900 text-white">
      <GlowBlob color="bg-lilac-400/25" size="lg" className="-top-40 -left-32" />
      <GlowBlob color="bg-blush-400/20" size="lg" className="-bottom-48 right-0" />

      {/* Bandeau d'appel final */}
      <Container size="wide" className="relative border-b border-white/10 py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-[1.75rem] leading-tight font-extrabold text-white sm:text-[2.125rem]">
              Prêt à encaisser plus vite&nbsp;?
            </h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/60">
              Un conseiller Caisséo vous rappelle sous 24 h pour construire votre configuration
              et vous transmettre un devis précis.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button href={site.demoHref} size="lg" variant="light" withChip>
              Obtenir une démo
            </Button>
            <Button
              href={site.phoneHref}
              size="lg"
              variant="ghost"
              className="text-white hover:bg-white/10 hover:text-white"
              icon={<Phone className="size-4" />}
            >
              {site.phone}
            </Button>
          </div>
        </div>
      </Container>

      {/* Colonnes */}
      <Container size="wide" className="relative py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo onDark size="lg" />
            <p className="mt-4 max-w-xs text-[0.875rem] leading-relaxed text-white/55">
              {site.tagline} La suite logicielle pensée pour les restaurants, bars et commerces
              exigeants.
            </p>

            <form className="mt-6 max-w-sm" action="/newsletter" method="post">
              <label htmlFor="newsletter-email" className="text-[0.75rem] font-semibold text-white/50 uppercase">
                Newsletter
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  required
                  placeholder="vous@restaurant.fr"
                  className="h-11 min-w-0 flex-1 rounded-pill border border-white/15 bg-white/5 px-4 text-[0.875rem] text-white placeholder:text-white/35 focus:border-white/35 focus:outline-none"
                />
                <button
                  type="submit"
                  className="grid size-11 shrink-0 place-items-center rounded-pill bg-white text-ink-900 transition-transform duration-300 hover:scale-105"
                  aria-label="S'inscrire à la newsletter"
                >
                  <ArrowUpRight className="size-4" />
                </button>
              </div>
            </form>

            <ul className="mt-7 flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s}>
                  <a
                    href={`/reseaux/${s.toLowerCase()}`}
                    className="inline-flex h-9 items-center rounded-pill border border-white/12 px-3.5 text-[0.75rem] font-semibold text-white/70 transition-colors hover:border-white/30 hover:text-white"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Liens de pied de page" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-[0.8125rem] font-bold tracking-wide text-white uppercase">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[0.875rem] text-white/55 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-[0.75rem] text-white/40 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.name}. Logiciel de caisse certifié conforme —
            attestation d'éditeur disponible sur demande.
          </p>
          <p>Conçu en France · Données hébergées en Europe</p>
        </div>
      </Container>
    </footer>
  );
}
