import type { Metadata } from "next";
import { site } from "@/lib/design";
import { PageHero } from "@/components/layout/PageHero";
import { FeatureBand } from "@/components/layout/FeatureBand";
import { ValueGrid, type ValueCard } from "@/components/layout/ValueGrid";
import { StepsBlock } from "@/components/layout/StepsBlock";
import { PageCta } from "@/components/layout/PageCta";
import { FaqBlock } from "@/components/layout/FaqBlock";
import {
  AppLoyaltyCard,
  AppLoyaltyLookup,
  AppStampCard,
  AppTiers,
} from "@/components/mockups/app-loyalty-ui";
import { Button } from "@/components/primitives/Button";
import { Pill } from "@/components/primitives/Pill";
import {
  Check,
  Users,
  Star,
  Tag,
  Percent,
  Layers,
  Sparkle,
  Phone,
  Receipt,
  Shield,
} from "@/components/primitives/icons";

export const metadata: Metadata = {
  title: "Carte de fidélité",
  description:
    "Programme de fidélité intégré à la caisse Hopla-pad : carte digitale sans application, points ou tampons, récompenses, statuts, boosters, parrainage et espace client.",
};

const features: ValueCard[] = [
  {
    icon: <Phone className="size-5" />,
    tone: "blush",
    title: "Carte digitale, sans application",
    description:
      "Le client scanne un QR au comptoir et sa carte s'ouvre dans son téléphone. Pas d'appli à télécharger, pas de compte à créer.",
    meta: "Active en 10 secondes",
  },
  {
    icon: <Star className="size-5" />,
    tone: "lilac",
    title: "Points ou tampons",
    description:
      "Vous choisissez : des points par euro dépensé, ou un tampon par passage. Un seul mode actif à la fois, pour un programme lisible.",
    meta: "Au choix du gérant",
  },
  {
    icon: <Tag className="size-5" />,
    tone: "sand",
    title: "Récompenses sur mesure",
    description:
      "Remise en euros, remise en pourcentage ou produit offert. Vous fixez le coût en points et la durée de validité.",
    meta: "3 types de récompense",
  },
  {
    icon: <Layers className="size-5" />,
    tone: "mint",
    title: "Statuts et paliers",
    description:
      "Jusqu'à cinq niveaux calculés sur 12 mois glissants, chacun avec son multiplicateur de points et ses avantages.",
    meta: "Jusqu'à 5 statuts",
  },
  {
    icon: <Sparkle className="size-5" />,
    tone: "blush",
    title: "Boosters et compteurs",
    description:
      "Points multipliés sur une catégorie un jour précis. « 10 cafés achetés, le 11ᵉ offert » : le coupon part tout seul.",
    meta: "×1,5 à ×5",
  },
  {
    icon: <Users className="size-5" />,
    tone: "lilac",
    title: "Programmes ciblés",
    description:
      "Étudiants, voisins, salariés d'une entreprise du quartier : une remise ou un multiplicateur réservé, avec justificatif demandé en caisse.",
    meta: "Adhésion manuelle ou automatique",
  },
];

export default function FidelitePage() {
  return (
    <>
      <PageHero
        breadcrumb={["Accueil", "Fidélité", "Carte de fidélité"]}
        eyebrow="Fidélité"
        title="Vos clients reviennent. Votre caisse s'en souvient."
        description="Le programme de fidélité vit dans Hopla-pad : le caissier identifie le client, la remise part dans la vente, et le client suit son solde depuis son téléphone. Rien à brancher, rien à ressaisir."
        tone="blush"
        actions={
          <>
            <Button href={site.demoHref} size="lg" withChip>
              Obtenir une démo
            </Button>
            <Button href="/marketing" size="lg" variant="outline" withChip>
              Voir le marketing
            </Button>
          </>
        }
      >
        <div className="mx-auto grid max-w-[58rem] items-start gap-3 sm:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
            <AppLoyaltyCard />
          </div>
          <div className="grid gap-3">
            <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
              <AppLoyaltyLookup />
            </div>
            <div className="rounded-shell bg-white p-3 shadow-card ring-1 ring-line">
              <AppStampCard />
            </div>
          </div>
        </div>
      </PageHero>

      <ValueGrid
        eyebrow="Le programme"
        title="Tout ce qu'il faut pour fidéliser, déjà dans la caisse."
        description="Pas d'outil à acheter en plus : la fidélité est incluse dans votre abonnement Hopla-pad."
        cards={features}
      />

      <FeatureBand
        eyebrow="Au comptoir"
        title="Identifier un client prend deux secondes."
        description="Le caissier saisit les quatre derniers chiffres du téléphone, ou scanne la carte du client. La récompense disponible s'affiche, un appui l'applique à la vente."
        bullets={[
          {
            title: "Inscription express",
            description:
              "Un nouveau client est inscrit au comptoir avec son seul numéro de mobile. Prénom, e-mail et date de naissance restent facultatifs.",
          },
          {
            title: "Remise scellée dans la vente",
            description:
              "La récompense est appliquée comme une remise ordinaire : elle figure sur le ticket et dans la clôture, conformément à l'article 88 du CGI.",
          },
          {
            title: "Jamais de vente bloquée",
            description:
              "Si un coupon est expiré ou introuvable, l'encaissement continue. L'écart est tracé pour que vous puissiez le vérifier ensuite.",
          },
        ]}
        actions={
          <Button href="/conformite" size="md" variant="outline" withChip>
            Voir la conformité
          </Button>
        }
      >
        <div className="rounded-shell bg-white p-4 shadow-lift ring-1 ring-line">
          <AppLoyaltyLookup />
        </div>
      </FeatureBand>

      <FeatureBand
        media="left"
        eyebrow="Statuts"
        title="Récompensez vos meilleurs clients plus vite."
        description="Les statuts se calculent sur douze mois glissants. Plus un client revient, plus ses points valent : un cercle vertueux que vous réglez en quelques lignes."
        bullets={[
          {
            title: "Multiplicateur par statut",
            description: "De ×1 à ×3, jamais inférieur à celui du statut précédent. Les seuils sont strictement croissants.",
          },
          {
            title: "Boosters ponctuels",
            description:
              "Doublez les points sur les boissons chaudes le mardi, ou excluez un produit du programme. Les règles se planifient par jour et par période.",
          },
          {
            title: "Compteurs d'achats",
            description:
              "Un objectif de 2 à 50 achats sur un produit ou une catégorie. Au dernier tampon, le coupon est émis automatiquement.",
          },
        ]}
      >
        <div className="grid gap-3">
          <div className="rounded-shell bg-white p-3 shadow-card ring-1 ring-line">
            <AppTiers />
          </div>
          <div className="rounded-shell bg-white p-3 shadow-card ring-1 ring-line">
            <AppStampCard title="5 croissants, le 6ᵉ offert" total={5} filled={3} />
          </div>
        </div>
      </FeatureBand>

      <ValueGrid
        eyebrow="Faire grandir"
        title="Vos clients recrutent vos prochains clients."
        description="Parrainage, espace client et affiche en caisse : chaque canal ramène du monde."
        columns={3}
        cards={[
          {
            icon: <Users className="size-5" />,
            tone: "blush",
            title: "Parrainage",
            description:
              "Chaque client reçoit son code personnel. Parrain et filleul gagnent un coupon, dès la première vente du filleul. Plafond réglable de 1 à 50 filleuls.",
            meta: "Lien de parrainage dédié",
          },
          {
            icon: <Phone className="size-5" />,
            tone: "mint",
            title: "Espace client web",
            description:
              "Carte, solde, prochaine récompense, historique et profil, aux couleurs de votre établissement. Le client gère aussi ses consentements.",
            meta: "Valable 90 jours",
          },
          {
            icon: <Receipt className="size-5" />,
            tone: "sand",
            title: "Affiche « Carte fidélité »",
            description:
              "Imprimez depuis la caisse l'affiche avec son QR : un nouveau client découvre votre programme et récupère sa carte au comptoir.",
            meta: "Impression en un geste",
          },
        ]}
      />

      <StepsBlock
        eyebrow="Mise en route"
        title="Votre programme, prêt avant le service du soir."
        description="Quatre réglages, aucun développement."
        steps={[
          {
            title: "Choisissez la mécanique",
            description: "Points par euro dépensé ou tampons par passage, puis le taux de gain.",
            meta: "5 min",
          },
          {
            title: "Créez vos récompenses",
            description: "Remise, pourcentage ou produit offert, avec leur coût et leur validité.",
            meta: "10 min",
          },
          {
            title: "Imprimez l'affiche",
            description: "Le QR présente le programme aux clients et leur donne leur carte.",
            meta: "1 clic",
          },
          {
            title: "Inscrivez au comptoir",
            description: "Le caissier identifie ou inscrit chaque client, la caisse fait le reste.",
            meta: "Dès aujourd'hui",
          },
        ]}
      />

      <FeatureBand
        eyebrow="Vos données, leurs droits"
        title="Une fidélité respectueuse du RGPD."
        description="Le consentement marketing est recueilli par canal, les données sensibles sont refusées, et le client garde la main sur son compte."
        bullets={[
          {
            title: "Consentements séparés",
            description: "SMS et e-mail se consentent indépendamment, et se retirent à tout moment depuis l'espace client.",
          },
          {
            title: "Export et suppression",
            description: "Le client télécharge ses données ou supprime son compte en autonomie, sans passer par vous.",
          },
          {
            title: "Pas de données sensibles",
            description: "Santé, religion, opinions : la fiche client refuse ces sujets, même posés par erreur.",
          },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          <Pill tone="mint" icon={<Shield className="size-3" />}>
            RGPD
          </Pill>
          <Pill tone="lilac" icon={<Check className="size-3" />}>
            Consentement par canal
          </Pill>
          <Pill tone="blush" icon={<Percent className="size-3" />}>
            Art. 88 CGI
          </Pill>
        </div>
      </FeatureBand>

      <FaqBlock
        eyebrow="Fidélité"
        title="Les questions sur le programme."
        items={[
          {
            q: "La fidélité est-elle payante en plus de l'abonnement ?",
            a: "Non. Toutes les fonctions de fidélité et de marketing sont incluses dans l'abonnement Hopla-pad, sans module à ajouter.",
          },
          {
            q: "Mes clients doivent-ils télécharger une application ?",
            a: "Non. La carte est une page web : le client scanne le QR affiché par la caisse, et elle reste ouverte dans son navigateur pendant 90 jours.",
          },
          {
            q: "Que se passe-t-il si le client perd son téléphone ?",
            a: "Le caissier le retrouve avec les quatre derniers chiffres de son numéro. Le solde est dans la caisse, pas dans le téléphone.",
          },
          {
            q: "Les ventes Hopla comptent-elles pour la fidélité ?",
            a: "Oui. Les ventes réalisées par QR code avec Hopla sont rattachées à la carte du client comme celles du comptoir.",
          },
          {
            q: "Le programme change-t-il mes tickets et mes clôtures ?",
            a: "La remise fidélité est enregistrée dans la vente scellée, comme n'importe quelle remise. Les clôtures et le contrôle fiscal restent cohérents.",
          },
        ]}
      />

      <PageCta
        title="Donnez une raison de revenir."
        description="On configure avec vous un programme à votre image lors d'une démonstration de 20 minutes."
        bullets={["Inclus dans l'abonnement", "Sans application", "Conforme RGPD"]}
      />
    </>
  );
}
