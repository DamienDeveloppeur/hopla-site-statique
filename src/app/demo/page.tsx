import type { Metadata } from "next";
import { site } from "@/lib/design";
import { PageHero } from "@/components/layout/PageHero";
import { DemoForm } from "@/components/sections/DemoForm";
import { StepsBlock } from "@/components/layout/StepsBlock";
import { FaqBlock } from "@/components/layout/FaqBlock";
import { Check, Clock, Phone, Search, Users } from "@/components/primitives/icons";
import { Button } from "@/components/primitives/Button";

export const metadata: Metadata = {
  title: "Obtenir une démo",
  description:
    "Vingt minutes de démonstration avec votre carte et vos prix : encaissement, service à table, clôture, avoir. Sans engagement.",
};

export default function DemoPage() {
  return (
    <>
      <PageHero
        breadcrumb={["Accueil", "Démo"]}
        eyebrow="Démonstration"
        title="Vingt minutes pour décider."
        description="Pas de présentation commerciale de quarante slides : on vous montre la caisse, on encaisse une vente, on clôture une journée, et on répond à vos questions. Si ça ne correspond pas, on vous le dit."
        tone="mint"
        actions={
          <>
            <Button href={site.phoneHref} size="lg" withChip icon={<Phone className="size-4" />}>
              {site.phone}
            </Button>
            <Button href="/la-caisse" size="lg" variant="outline" withChip>
              Voir l'écran de caisse
            </Button>
          </>
        }
      >
        <div className="mx-auto grid max-w-[68rem] items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <div className="glass rounded-card p-6">
              <p className="text-[0.75rem] font-bold tracking-wide text-ink-400 uppercase">
                Au programme
              </p>
              <ul className="mt-4 space-y-3.5">
                {[
                  {
                    icon: <Search className="size-4" />,
                    title: "Votre configuration",
                    detail: "Votre type d'établissement, vos tables, vos modes de paiement.",
                  },
                  {
                    icon: <Check className="size-4" />,
                    title: "Une vente complète",
                    detail: "Prise de commande, remise, encaissement carte puis espèces.",
                  },
                  {
                    icon: <Clock className="size-4" />,
                    title: "La clôture du soir",
                    detail: "Z journalier, total perpétuel, visualisation de la chaîne scellée.",
                  },
                  {
                    icon: <Users className="size-4" />,
                    title: "Vos questions",
                    detail: "Service à table, stocks, terminal SumUp, conformité, tarifs.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-pill bg-white text-lilac-400 shadow-soft">
                      {item.icon}
                    </span>
                    <div>
                      <p className="text-[0.875rem] font-bold text-ink-900">{item.title}</p>
                      <p className="text-[0.8125rem] leading-snug text-ink-500">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-card border border-line bg-white/70 p-5 backdrop-blur-sm">
              <p className="text-[0.8125rem] font-semibold text-ink-900">Vous préférez appeler ?</p>
              <a
                href={site.phoneHref}
                className="mt-1 inline-flex items-center gap-2 font-display text-lg font-extrabold text-ink-900"
              >
                <Phone className="size-4 text-lilac-400" />
                {site.phone}
              </a>
              <p className="mt-1 text-[0.75rem] text-ink-400">
                Du lundi au vendredi, 9 h – 18 h.
              </p>
            </div>
          </div>

          <DemoForm />
        </div>
      </PageHero>

      <StepsBlock
        eyebrow="Comment ça se passe"
        title="De la demande au premier service."
        description="Un parcours court, sans étape commerciale inutile."
        steps={[
          {
            title: "Vous envoyez la demande",
            description:
              "Deux minutes de formulaire : type d'établissement, taille de salle, besoin principal.",
            meta: "2 min",
          },
          {
            title: "On vous rappelle",
            description:
              "Un conseiller vous rappelle sous 24 h ouvrées pour fixer un créneau et comprendre votre configuration.",
            meta: "< 24 h",
          },
          {
            title: "La démonstration",
            description:
              "Vingt minutes en visio ou sur place, avec votre carte si vous nous l'avez transmise.",
            meta: "20 min",
          },
          {
            title: "La mise en service",
            description:
              "Votre catalogue est saisi, la caisse préparée, et votre équipe formée en une trentaine de minutes.",
            meta: "30 min de formation",
          },
        ]}
      />

      <FaqBlock
        eyebrow="Démo"
        title="Avant de demander un créneau."
        items={[
          {
            q: "La démonstration est-elle payante ?",
            a: "Non, elle est gratuite et sans engagement. Aucune carte bancaire n'est demandée.",
          },
          {
            q: "Faut-il préparer quelque chose ?",
            a: "Si vous pouvez nous envoyer votre carte et vos prix avant le rendez-vous, la démonstration se fait sur vos produits. Sinon, on utilise un jeu de données de restauration.",
          },
          {
            q: "Puis-je venir avec mon comptable ?",
            a: "Oui, et c'est même recommandé si la conformité est votre sujet principal. On peut aussi lui adresser un document technique décrivant le dispositif de scellement.",
          },
          {
            q: "Combien de temps avant de pouvoir encaisser ?",
            a: "Dès que votre abonnement est actif et votre catalogue saisi. En pratique, un établissement qui a sa carte prête est opérationnel le jour de la mise en service.",
          },
        ]}
      />

      <section className="pb-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="rounded-shell bg-[linear-gradient(140deg,#f3ddd1_0%,#d9e5dc_45%,#b3cbb9_100%)] px-8 py-12 text-center sm:px-12">
            <h2 className="font-display mx-auto max-w-[26ch] text-[1.75rem] leading-tight font-extrabold text-ink-900 sm:text-[2.25rem]">
              Vous avez déjà une caisse ? On vous montre la migration.
            </h2>
            <p className="mx-auto mt-3 max-w-[52ch] text-[0.9375rem] leading-relaxed text-ink-700/80">
              On part de votre catalogue existant, on le reprend ensemble, et on vérifie que rien
              ne manque avant le premier service.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button href={site.phoneHref} size="lg" withChip>
                Parler à un conseiller
              </Button>
              <Button href="/tarifs" size="lg" variant="light" className="bg-white/75 backdrop-blur-md">
                Voir les tarifs
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
