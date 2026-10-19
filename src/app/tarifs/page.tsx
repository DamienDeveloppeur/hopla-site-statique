import type { Metadata } from "next";
import { site } from "@/lib/design";
import { PageHero } from "@/components/layout/PageHero";
import { PricingTable, type Plan } from "@/components/layout/PricingTable";
import { FaqBlock } from "@/components/layout/FaqBlock";
import { PageCta } from "@/components/layout/PageCta";
import { ValueGrid } from "@/components/layout/ValueGrid";
import { Button } from "@/components/primitives/Button";
import { Check, Clock, Download, Lock, Refresh, Users } from "@/components/primitives/icons";

export const metadata: Metadata = {
  title: "Tarifs",
  description:
    "Une caisse, un abonnement mensuel sans engagement, le service à table et la conformité art. 88 CGI inclus. Terminal SumUp et matériel en option.",
};

const plans: Plan[] = [
  {
    name: "Comptoir",
    audience: "Food truck, buvette, coffee shop, comptoir rapide",
    price: "39 €",
    period: "/ mois",
    setup: "Sans frais de mise en service",
    description:
      "Tout ce qu'il faut pour encaisser vite : une caisse, un catalogue, deux modes de paiement et la conformité.",
    features: [
      "1 caisse, utilisateurs illimités",
      "Catalogue et catégories illimités",
      "Encaissement carte et espèces",
      "Remise globale et unités offertes",
      "Bilan, statistiques et export CSV",
      "Conformité art. 88 CGI incluse",
      "Fonctionnement hors ligne",
    ],
    excluded: ["Service à table", "Gestion des stocks", "Menu composé"],
  },
  {
    name: "Restaurant",
    audience: "Bistro, brasserie, restaurant avec salle",
    price: "59 €",
    period: "/ mois",
    setup: "Sans frais de mise en service",
    description:
      "La caisse complète : service à table, additions par table, stocks par ingrédients et menus composés.",
    features: [
      "Tout le plan Comptoir",
      "Service à table, de 1 à 30 places",
      "Une addition par table + comptoir",
      "Menus composés et favoris",
      "Gestion des stocks et des recettes",
      "Alertes Stock bas et Ruptures",
      "Statistiques et comparaison de périodes",
      "Export CSV et archives scellées",
    ],
    featured: true,
    badge: "Le plus choisi",
  },
  {
    name: "Sur mesure",
    audience: "Groupe, salle de spectacle, établissement multi-caisses",
    price: "Sur devis",
    description:
      "Plusieurs caisses, plusieurs sites, plusieurs rôles : on construit l'accompagnement et le tarif avec vous.",
    features: [
      "Tout le plan Restaurant",
      "Caisses multiples avec scellement par caisse",
      "Compte de contrôle fiscal en lecture seule",
      "Accompagnement à la mise en service",
      "Formation des équipes",
      "Support prioritaire",
    ],
    excluded: [],
  },
];

export default function TarifsPage() {
  return (
    <>
      <PageHero
        breadcrumb={["Accueil", "Tarifs"]}
        eyebrow="Tarifs"
        title="Un abonnement, pas une surprise."
        description="Pas de pourcentage sur les ventes, pas de commission cachée, pas d'engagement au-delà de la période. Le service à table, les stocks et la conformité art. 88 CGI sont dans l'abonnement, pas en option."
        tone="sand"
        actions={
          <>
            <Button href={site.demoHref} size="lg" withChip>
              Obtenir un devis
            </Button>
            <Button href="/fonctionnalites" size="lg" variant="outline" withChip>
              Voir toutes les fonctionnalités
            </Button>
          </>
        }
      />

      <PricingTable
        eyebrow="Les offres"
        title="Trois formules, une seule caisse."
        description="Les prix affichés correspondent à l'abonnement de l'application. Le terminal SumUp et le matériel éventuel sont facturés séparément par leurs fournisseurs."
        plans={plans}
        footnote="Prix indicatifs pour une caisse, hors taxes. Le terminal SumUp Solo Lite est fourni par SumUp, avec ses propres conditions. La période maximale d'une archive fiscale est de 12 mois ; la conservation recommandée des archives est de 6 ans."
      />

      <ValueGrid
        eyebrow="Inclus dans toutes les offres"
        title="Ce qui ne devrait jamais être une option."
        description="Six garanties présentes dès le premier niveau, quelle que soit la formule choisie."
        columns={3}
        cards={[
          {
            icon: <Lock className="size-5" />,
            tone: "lilac",
            title: "Conformité incluse",
            description: "Scellement SHA-256, clôtures Z en cascade, avoirs et journal des événements — sans supplément.",
            meta: "Art. 88 CGI",
          },
          {
            icon: <Refresh className="size-5" />,
            tone: "mint",
            title: "Hors ligne par défaut",
            description: "La caisse fonctionne sans réseau, quel que soit le plan. Ce n'est pas une option premium.",
            meta: "Tous les plans",
          },
          {
            icon: <Users className="size-5" />,
            tone: "sky",
            title: "Utilisateurs illimités",
            description: "Autant de vendeurs et de comptes que nécessaire, avec les rôles administrateur et contrôle fiscal.",
            meta: "Sans supplément",
          },
          {
            icon: <Download className="size-5" />,
            tone: "sand",
            title: "Export complet",
            description: "CSV détaillé et archives JSON scellées, sans restriction de volume ni facturation à l'export.",
            meta: "Illimité",
          },
          {
            icon: <Clock className="size-5" />,
            tone: "blush",
            title: "Mises à jour",
            description: "Toutes les évolutions de l'application sont incluses : vous n'avez rien à racheter.",
            meta: "Incluses",
          },
          {
            icon: <Check className="size-5" />,
            tone: "mint",
            title: "Sans engagement",
            description: "Abonnement mensuel, résiliation depuis l'espace sécurisé, sans frais de sortie.",
            meta: "Mensuel",
          },
        ]}
      />

      <FaqBlock
        eyebrow="Tarifs"
        title="Les questions d'argent."
        items={[
          {
            q: "Y a-t-il un pourcentage sur le chiffre d'affaires ?",
            a: "Non. L'abonnement est fixe, quel que soit votre volume de ventes. Aucune commission n'est prélevée sur les encaissements.",
          },
          {
            q: "Le terminal de paiement est-il inclus ?",
            a: "Non. Le terminal SumUp Solo Lite est fourni par SumUp, avec ses propres conditions d'abonnement. La caisse, elle, s'y connecte sans surcoût.",
          },
          {
            q: "Que se passe-t-il à la fin de l'abonnement ?",
            a: "L'accès à l'application est bloqué tant que l'abonnement n'est pas renouvelé. Vos données et vos archives restent conservées et exportables.",
          },
          {
            q: "Peut-on changer de formule en cours de route ?",
            a: "Oui, à la hausse comme à la baisse, depuis l'espace d'abonnement sécurisé par Stripe. Les fonctionnalités s'activent immédiatement.",
          },
          {
            q: "Faut-il un matériel particulier ?",
            a: "Une tablette ou un téléphone suffit, Android, iOS ou navigateur. Le terminal SumUp est optionnel. Aucune borne ni serveur local n'est nécessaire.",
          },
        ]}
      />

      <PageCta
        title="Un devis précis, pas une grille approximative."
        description="Dites-nous votre type d'établissement, votre nombre de couverts et vos caisses : on vous renvoie une configuration et un prix ferme sous 24 h."
        bullets={["Devis sous 24 h", "Sans engagement", "Configuration sur mesure"]}
      />
    </>
  );
}
