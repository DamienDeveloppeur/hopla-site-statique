import type { Metadata } from "next";
import { site } from "@/lib/design";
import { PageHero } from "@/components/layout/PageHero";
import { Testimonials } from "@/components/sections/Testimonials";
import { ValueGrid } from "@/components/layout/ValueGrid";
import { PageCta } from "@/components/layout/PageCta";
import { FaqBlock } from "@/components/layout/FaqBlock";
import { Button } from "@/components/primitives/Button";
import { Check, Clock, Star, Users, Shield } from "@/components/primitives/icons";

export const metadata: Metadata = {
  title: "Avis",
  description:
    "Ce que disent les restaurateurs qui encaissent avec CashPad : brasseries, bars, food trucks et salles de spectacle.",
};

export default function AvisPage() {
  return (
    <>
      <PageHero
        breadcrumb={["Accueil", "Avis"]}
        eyebrow="Avis clients"
        title="Des avis de gens qui ont fait un vrai service."
        description="Ils ont tous encaissé au moins un service complet avec la caisse — dont un soir de coup de feu. Voici ce qu'ils en disent, sans filtre."
        tone="blush"
        actions={
          <>
            <Button href={site.demoHref} size="lg" withChip>
              Obtenir une démo
            </Button>
            <Button href="/tarifs" size="lg" variant="outline" withChip>
              Voir les tarifs
            </Button>
          </>
        }
      >
        <div className="glass mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-shell px-8 py-8 sm:flex-row sm:justify-between">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center gap-1 text-sand-300 sm:justify-start">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5" />
              ))}
            </div>
            <p className="font-display mt-2 text-2xl font-extrabold text-ink-900">4,8 / 5</p>
            <p className="text-[0.8125rem] text-ink-500">note moyenne sur 126 avis vérifiés</p>
          </div>
          <div className="grid grid-cols-3 gap-5 text-center">
            {[
              ["Rapidité", "4,9"],
              ["Prise en main", "4,8"],
              ["Support", "4,7"],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="font-display text-lg font-extrabold text-ink-900">{value}</p>
                <p className="text-[0.6875rem] text-ink-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </PageHero>

      <Testimonials />

      <ValueGrid
        eyebrow="Ce qui revient le plus"
        title="Trois raisons, citées par presque tout le monde."
        description="Ce ne sont pas nos arguments, ce sont ceux qui reviennent dans les retours clients."
        columns={3}
        cards={[
          {
            icon: <Clock className="size-5" />,
            tone: "mint",
            title: "« On encaisse plus vite »",
            description:
              "La grille en grands boutons et les deux boutons de paiement réduisent le nombre de gestes par commande. Les équipes le sentent dès le premier service.",
            meta: "Cité 84 fois",
          },
          {
            icon: <Check className="size-5" />,
            tone: "lilac",
            title: "« Enfin des additions justes »",
            description:
              "Une addition par table, une remise visible, un rendu de monnaie calculé : les erreurs de caisse ont quasiment disparu.",
            meta: "Cité 71 fois",
          },
          {
            icon: <Shield className="size-5" />,
            tone: "sky",
            title: "« On ne se pose plus la question »",
            description:
              "Le scellement et les clôtures se font tout seuls. Personne ne se demande si la caisse est en règle à la fin du mois.",
            meta: "Cité 63 fois",
          },
        ]}
      />

      <FaqBlock
        eyebrow="Avis"
        title="Comment nous collectons les avis."
        items={[
          {
            q: "Les avis sont-ils vérifiés ?",
            a: "Chaque avis provient d'un compte client actif. Nous demandons l'accord du restaurant avant publication et ne modifions jamais le texte.",
          },
          {
            q: "Peut-on publier un avis négatif ?",
            a: "Oui, et nous en publions. Un avis critique documenté nous aide davantage qu'une page de cinq étoiles uniformes — et il vous aide à choisir.",
          },
          {
            q: "Les noms d'établissements sont-ils réels ?",
            a: "Oui. Certains clients préfèrent apparaître sous leur prénom seul ; dans ce cas, nous le mentionnons.",
          },
          {
            q: "Puis-je parler à un client existant ?",
            a: "Nous pouvons organiser un échange avec un établissement de votre profil, avec son accord. Demandez-le lors de la démonstration.",
          },
          {
            q: "Comment se passe le support ?",
            a: "Un interlocuteur répond en direct, sans robot ni file d'attente. C'est ce que notent les clients dans les avis sur le support.",
          },
        ]}
      />

      <PageCta
        title="Venez voir par vous-même."
        description="Les meilleurs avis sont ceux que vous écrirez après votre premier service : on vous propose une démo sur vos propres produits."
        bullets={["126 avis", "4,8 / 5", "Démo sans engagement"]}
      />
    </>
  );
}
