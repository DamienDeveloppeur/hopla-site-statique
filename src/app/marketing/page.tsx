import type { Metadata } from "next";
import { site } from "@/lib/design";
import { PageHero } from "@/components/layout/PageHero";
import { FeatureBand } from "@/components/layout/FeatureBand";
import { ValueGrid, type ValueCard } from "@/components/layout/ValueGrid";
import { StepsBlock } from "@/components/layout/StepsBlock";
import { PageCta } from "@/components/layout/PageCta";
import { FaqBlock } from "@/components/layout/FaqBlock";
import {
  AppAutomations,
  AppCampaignReport,
  AppCampaignWizard,
  AppProfileQuestions,
  QrMock,
} from "@/components/mockups/app-loyalty-ui";
import { Button } from "@/components/primitives/Button";
import {
  Clock,
  Euro,
  Eye,
  Phone,
  Refresh,
  Search,
  Shield,
  Star,
  Users,
} from "@/components/primitives/icons";

export const metadata: Metadata = {
  title: "Marketing client",
  description:
    "Campagnes SMS et e-mail, relances automatiques, coupons, avis Google et fiche client : le marketing de votre établissement, depuis la caisse Hopla-pad.",
};

const features: ValueCard[] = [
  {
    icon: <Phone className="size-5" />,
    tone: "blush",
    title: "Campagnes SMS et e-mail",
    description:
      "Un assistant en quatre étapes : canal, audience, message, envoi. Immédiat ou programmé, sur les créneaux autorisés.",
    meta: "Lundi–samedi, 8 h – 20 h",
  },
  {
    icon: <Users className="size-5" />,
    tone: "lilac",
    title: "Audience maîtrisée",
    description:
      "Seuls les clients ayant donné leur consentement sont visés. Ciblez par statut, inactivité, anniversaire ou réponses à la fiche client.",
    meta: "Consentement par canal",
  },
  {
    icon: <Euro className="size-5" />,
    tone: "sand",
    title: "Coupons mesurés",
    description:
      "Remise en euros, en pourcentage ou produit offert, à usage unique, avec une date de fin. Chaque coupon utilisé est rattaché à du chiffre d'affaires.",
    meta: "1 à 365 jours",
  },
  {
    icon: <Refresh className="size-5" />,
    tone: "mint",
    title: "Relances automatiques",
    description:
      "Bienvenue, anniversaire, clients inactifs : réglez-les une fois, elles tournent seules et leurs résultats s'affichent sur 30 jours.",
    meta: "3 scénarios clés en main",
  },
  {
    icon: <Star className="size-5" />,
    tone: "blush",
    title: "Avis Google",
    description:
      "Un QR « Votre avis compte » et une invitation après N passages. Tous vos clients sont envoyés vers Google, sans tri.",
    meta: "Conforme aux règles de Google",
  },
  {
    icon: <Search className="size-5" />,
    tone: "lilac",
    title: "Fiche client",
    description:
      "Jusqu'à huit questions facultatives, posées par vous : boisson préférée, terrasse ou salle, occasion de la visite.",
    meta: "8 questions max.",
  },
];

export default function MarketingPage() {
  return (
    <>
      <PageHero
        breadcrumb={["Accueil", "Marketing", "Marketing client"]}
        eyebrow="Marketing"
        title="Parlez à vos clients, au bon moment, sans agence."
        description="Hopla-pad connaît chaque visite, chaque panier et chaque absence. Il vous aide à écrire le bon message, à le programmer et à mesurer ce qu'il rapporte."
        tone="lilac"
        actions={
          <>
            <Button href={site.demoHref} size="lg" withChip>
              Obtenir une démo
            </Button>
            <Button href="/marketing/statistiques" size="lg" variant="outline" withChip>
              Voir les statistiques
            </Button>
          </>
        }
      >
        <div className="mx-auto grid max-w-[58rem] items-start gap-3 sm:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
            <AppCampaignWizard />
          </div>
          <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
            <AppCampaignReport />
          </div>
        </div>
      </PageHero>

      <ValueGrid
        eyebrow="Vos outils"
        title="Un petit service marketing, dans votre caisse."
        description="Tout est réglé pour le commerce de proximité : peu de clics, des règles légales appliquées pour vous."
        cards={features}
      />

      <FeatureBand
        eyebrow="Campagnes"
        title="Écrivez une fois, personnalisez pour chacun."
        description="Vos messages utilisent les données de la caisse : le prénom, l'offre, la date de fin, le solde de points. Le serveur les remplit client par client."
        bullets={[
          {
            title: "Variables dynamiques",
            description:
              "Prénom, établissement, offre, date de fin, solde, lien : un seul modèle, autant de messages que de clients.",
          },
          {
            title: "SMS sous contrôle",
            description:
              "Compteur de caractères en direct, détection des caractères qui coûtent un SMS de plus, bouton « Corriger » pour les remplacer.",
          },
          {
            title: "Test avant envoi",
            description: "Recevez le message sur votre téléphone ou votre e-mail avant de l'envoyer à toute votre audience.",
          },
        ]}
      >
        <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
          <AppCampaignWizard step={3} />
        </div>
      </FeatureBand>

      <FeatureBand
        media="left"
        eyebrow="Automatisations"
        title="Trois relances qui travaillent pour vous toute l'année."
        description="Souhaiter un anniversaire, ramener un client qui s'éloigne, accueillir un nouveau venu : ces messages-là se programment une fois."
        bullets={[
          {
            title: "Bienvenue",
            description: "Un message et un coupon au moment de l'inscription, pour transformer une première visite en habitude.",
          },
          {
            title: "Anniversaire",
            description: "Envoyé N jours avant, avec une attention offerte : le client revient fêter ça chez vous.",
          },
          {
            title: "Clients inactifs",
            description:
              "Après N jours sans visite, une relance personnalisée. Les résultats des 30 derniers jours sont affichés pour chaque scénario.",
          },
        ]}
      >
        <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
          <AppAutomations />
        </div>
      </FeatureBand>

      <StepsBlock
        eyebrow="Une campagne"
        title="De l'idée au chiffre d'affaires, en quatre étapes."
        description="Le parcours complet d'une campagne, du premier clic au rapport."
        steps={[
          {
            title: "Choisissez le canal et le modèle",
            description:
              "SMS ou e-mail, avec des modèles prêts à l'emploi : retour des inactifs, anniversaire, offre de la semaine.",
            meta: "Étape 1",
          },
          {
            title: "Définissez l'audience",
            description: "La caisse compte pour vous les clients joignables et exclut ceux qui n'ont pas consenti.",
            meta: "Étape 2",
          },
          {
            title: "Rédigez et ajoutez un coupon",
            description: "Message personnalisé, aperçu SMS et e-mail, coupon à durée limitée.",
            meta: "Étape 3",
          },
          {
            title: "Envoyez ou programmez",
            description:
              "Une date hors créneau est reportée automatiquement au prochain créneau autorisé, jours fériés exclus.",
            meta: "Étape 4",
          },
        ]}
      />

      <FeatureBand
        eyebrow="Mieux connaître vos clients"
        title="Posez les bonnes questions, une seule fois."
        description="La fiche client complète les champs standards avec vos propres questions. Les réponses enrichissent la fiche et peuvent servir à cibler vos campagnes."
        bullets={[
          {
            title: "Cinq types de questions",
            description: "Choix unique, choix multiples, oui / non, texte court ou date. Toujours facultatives pour le client.",
          },
          {
            title: "Garde-fous intégrés",
            description: "Les sujets sensibles (santé, allergies, religion, opinions) sont refusés pour vous protéger.",
          },
          {
            title: "Dans l'espace client",
            description: "Le client complète sa fiche depuis son téléphone et l'exporte ou l'efface quand il le souhaite.",
          },
        ]}
      >
        <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
          <AppProfileQuestions />
        </div>
      </FeatureBand>

      <FeatureBand
        media="left"
        eyebrow="Avis"
        title="Plus d'avis Google, sans les acheter ni les trier."
        description="Un QR imprimé sur vos tables ou vos tickets. Il pointe vers votre page Hopla-pad, qui redirige vers Google : vous pouvez changer de lien sans réimprimer."
        bullets={[
          {
            title: "Invitation après N passages",
            description: "Les clients fidèles reçoivent un message avec le lien. Un client ne reçoit qu'une invitation.",
          },
          {
            title: "Scans comptés",
            description: "Vous suivez le nombre de scans et d'invitations envoyées sur 30 jours.",
          },
          {
            title: "Dans les règles",
            description: "Aucune récompense liée à l'avis et aucun tri préalable : c'est ce que Google exige.",
          },
        ]}
      >
        <div className="flex justify-center rounded-shell bg-white p-6 shadow-lift ring-1 ring-line">
          <div className="text-center">
            <p className="font-display text-[1.125rem] font-extrabold text-ink-900">Votre avis compte</p>
            <QrMock className="mx-auto mt-3 size-36 rounded-lg" color="#1E3D2A" />
            <p className="mt-3 text-[0.8125rem] font-semibold text-ink-500">Scannez pour laisser un avis</p>
          </div>
        </div>
      </FeatureBand>

      <ValueGrid
        eyebrow="Dans les règles"
        title="Le cadre légal est appliqué par la caisse."
        columns={3}
        cards={[
          {
            icon: <Shield className="size-5" />,
            tone: "mint",
            title: "Consentement et désinscription",
            description:
              "Mention STOP ajoutée aux SMS, lien de désinscription dans les e-mails, retrait en un clic depuis l'espace client.",
          },
          {
            icon: <Clock className="size-5" />,
            tone: "sand",
            title: "Créneaux d'envoi",
            description:
              "Du lundi au samedi, de 8 h à 20 h, hors jours fériés. Un envoi hors créneau est décalé au créneau suivant.",
          },
          {
            icon: <Eye className="size-5" />,
            tone: "lilac",
            title: "Transparence",
            description:
              "Export des données du client, suppression du compte et journal des opérations : rien n'est caché.",
          },
        ]}
      />

      <FaqBlock
        eyebrow="Marketing"
        title="Les questions sur les campagnes."
        items={[
          {
            q: "Combien coûtent les envois de SMS ?",
            a: "Les fonctions marketing sont incluses dans l'abonnement. L'envoi de SMS passe par un fournisseur dédié : le tarif des messages vous est précisé lors de la démonstration.",
          },
          {
            q: "Puis-je envoyer à tous mes clients ?",
            a: "Uniquement à ceux qui ont accepté le canal choisi. La caisse exclut automatiquement les autres et affiche le nombre de personnes réellement joignables.",
          },
          {
            q: "Comment savoir si une campagne a marché ?",
            a: "Chaque campagne a son rapport : clients visés, messages envoyés, coupons utilisés, chiffre d'affaires généré et désinscriptions.",
          },
          {
            q: "Puis-je annuler une campagne programmée ?",
            a: "Oui, tant qu'elle n'est pas partie. Vous pouvez aussi la dupliquer pour la relancer plus tard avec un autre message.",
          },
        ]}
      />

      <PageCta
        title="Faites revenir ceux qui vous aiment bien."
        description="On prépare avec vous votre première campagne et vos relances automatiques."
        bullets={["Inclus dans l'abonnement", "Règles légales appliquées", "Rapports de CA"]}
      />
    </>
  );
}
