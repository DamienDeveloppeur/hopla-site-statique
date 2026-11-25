import type { Metadata } from "next";
import { site } from "@/lib/design";
import { PageHero } from "@/components/layout/PageHero";
import { FeatureBand } from "@/components/layout/FeatureBand";
import { ValueGrid, type ValueCard } from "@/components/layout/ValueGrid";
import { StepsBlock } from "@/components/layout/StepsBlock";
import { PageCta } from "@/components/layout/PageCta";
import { FaqBlock } from "@/components/layout/FaqBlock";
import { AppHoplaOrder, AppQrSheet, AppLoyaltyCard } from "@/components/mockups/app-loyalty-ui";
import { Button } from "@/components/primitives/Button";
import { Pill } from "@/components/primitives/Pill";
import {
  Card,
  Check,
  Clock,
  Grid as GridIcon,
  Phone,
  Receipt,
  Seal,
  Shield,
  Star,
  Users,
} from "@/components/primitives/icons";

export const metadata: Metadata = {
  title: "Hopla, commande et paiement par QR code",
  description:
    "Hopla permet à vos clients de commander et payer depuis leur téléphone en scannant un QR code. Intégré à Hopla-pad : mêmes produits, mêmes clôtures, conformité NF525.",
};

const features: ValueCard[] = [
  {
    icon: <Phone className="size-5" />,
    tone: "blush",
    title: "Un QR, aucune application",
    description:
      "Le client scanne, choisit, paie. Tout se passe dans le navigateur de son téléphone : rien à installer, rien à créer.",
    meta: "Dès la première visite",
  },
  {
    icon: <GridIcon className="size-5" />,
    tone: "lilac",
    title: "Un QR par comptoir ou par table",
    description:
      "QR unique pour un comptoir ou une terrasse, ou un QR par table pour que la commande arrive au bon endroit. Vous choisissez dans Hopla-pad.",
    meta: "Au choix du gérant",
  },
  {
    icon: <Card className="size-5" />,
    tone: "mint",
    title: "Paiement par carte sécurisé",
    description:
      "L'encaissement passe par un prestataire de paiement certifié. Aucune donnée bancaire ne transite par votre établissement.",
    meta: "Carte bancaire",
  },
  {
    icon: <Receipt className="size-5" />,
    tone: "sand",
    title: "Facture par e-mail",
    description:
      "Le client qui veut un justificatif le reçoit par e-mail. L'adresse est facultative : pas de saisie forcée.",
    meta: "À la demande",
  },
  {
    icon: <Seal className="size-5" />,
    tone: "blush",
    title: "Conforme comme une vente de caisse",
    description:
      "Chaque commande payée devient une vente scellée, avec ses avoirs et ses clôtures, sur une caisse dédiée. Le contrôle fiscal retrouve tout.",
    meta: "Art. 88 CGI · NF525",
  },
  {
    icon: <Star className="size-5" />,
    tone: "lilac",
    title: "Fidélité incluse",
    description:
      "Les ventes Hopla comptent pour la carte de fidélité du client, comme celles du comptoir.",
    meta: "Points et statuts",
  },
];

export default function HoplaPage() {
  return (
    <>
      <PageHero
        breadcrumb={["Accueil", "Hopla"]}
        eyebrow="Hopla"
        title="Vos clients commandent et paient. Votre équipe sert."
        description="Hopla est le module de commande par QR code de Hopla-pad. Moins d'attente au comptoir, moins d'aller-retour en salle, et chaque vente arrive dans la même caisse que les autres."
        tone="sand"
        actions={
          <>
            <Button href={site.demoHref} size="lg" withChip>
              Obtenir une démo
            </Button>
            <Button href="/service-a-table" size="lg" variant="outline" withChip>
              Voir le service à table
            </Button>
          </>
        }
      >
        <div className="mx-auto grid max-w-[58rem] items-start gap-3 sm:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
            <AppQrSheet />
          </div>
          <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
            <AppHoplaOrder />
          </div>
        </div>
      </PageHero>

      <ValueGrid
        eyebrow="Le module"
        title="Une commande par QR, sans casser votre organisation."
        description="Hopla n'est pas une seconde caisse : c'est une porte d'entrée de plus vers Hopla-pad."
        cards={features}
      />

      <FeatureBand
        eyebrow="Pour le client"
        title="Scanner, choisir, payer. Trois gestes."
        description="Le client ouvre l'appareil photo, scanne le QR de la table ou du comptoir, et retrouve votre carte avec vos prix, vos menus et vos produits du moment."
        bullets={[
          {
            title: "Votre catalogue, tel quel",
            description:
              "Les produits et leurs prix viennent de Hopla-pad. Une modification en caisse est visible immédiatement côté client.",
          },
          {
            title: "Un paiement, une vente",
            description:
              "Chaque commande payée devient une vente. Le client voit sa confirmation, vous voyez la commande arriver.",
          },
          {
            title: "Même parcours partout",
            description: "Sur iPhone comme sur Android, sans compte à créer ni application à télécharger.",
          },
        ]}
      >
        <div className="mx-auto max-w-[19rem] rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
          <AppHoplaOrder />
        </div>
      </FeatureBand>

      <FeatureBand
        media="left"
        eyebrow="Pour l'établissement"
        title="Choisissez le QR qui convient à votre salle."
        description="Depuis l'écran « QR codes Hopla », le gérant règle le mode et imprime les QR. Le lien encodé ne change jamais : vous pouvez modifier vos réglages sans réimprimer."
        bullets={[
          {
            title: "QR unique",
            description: "Un seul QR pour le comptoir, la terrasse ou le stand : idéal pour un point de vente sans plan de salle.",
          },
          {
            title: "Un QR par table",
            description: "Chaque table a son QR : la commande est rattachée à la bonne table, sans que le client la saisisse.",
          },
          {
            title: "Impression directe",
            description: "Les QR s'impriment depuis la caisse, sur navigateur comme sur mobile.",
          },
        ]}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-shell bg-white p-3 shadow-card ring-1 ring-line">
            <AppQrSheet title="Commandez ici" subtitle="Comptoir" />
          </div>
          <div className="rounded-shell bg-white p-3 shadow-card ring-1 ring-line">
            <AppQrSheet title="Scannez, payez" subtitle="Table 7" />
          </div>
        </div>
      </FeatureBand>

      <StepsBlock
        eyebrow="Une commande"
        title="Du QR à la vente scellée."
        description="Ce qui se passe, étape par étape, quand un client commande avec Hopla."
        steps={[
          {
            title: "Le client scanne",
            description: "Le QR ouvre votre carte dans son navigateur. Il choisit ses produits et les ajoute au panier.",
            meta: "Téléphone",
          },
          {
            title: "Il paie",
            description: "Le paiement par carte est validé en ligne. S'il le souhaite, il saisit son e-mail pour recevoir sa facture.",
            meta: "Paiement en ligne",
          },
          {
            title: "Votre équipe est prévenue",
            description: "La commande apparaît dans Hopla-pad. Vous la préparez et la servez.",
            meta: "En salle ou au comptoir",
          },
          {
            title: "La vente est scellée",
            description: "Elle entre dans les clôtures et le bilan, avec les mêmes garanties qu'une vente de caisse.",
            meta: "Conforme",
          },
        ]}
      />

      <FeatureBand
        eyebrow="Conformité"
        title="Une caisse logique dédiée, pour un journal propre."
        description="Les ventes Hopla sont scellées sur leur propre caisse. Elles ont leurs clôtures, leurs avoirs et leur numérotation : un contrôleur comprend d'un coup d'œil d'où vient chaque vente."
        bullets={[
          {
            title: "Journée fiscale",
            description: "Les clôtures Hopla suivent la journée du service, de 4 h à 4 h : un service qui se termine après minuit reste sur la même journée.",
          },
          {
            title: "Remboursements",
            description: "Total ou partiel, via des avoirs ventilés par taux de TVA. La vente d'origine n'est jamais modifiée.",
          },
          {
            title: "Paiement au comptoir",
            description: "Quand un client paie en caisse, la vente suit le circuit habituel de Hopla-pad : Hopla ne s'en mêle pas.",
          },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          <Pill tone="mint" icon={<Shield className="size-3" />}>
            Art. 88 CGI
          </Pill>
          <Pill tone="lilac" icon={<Check className="size-3" />}>
            NF525
          </Pill>
          <Pill tone="sand" icon={<Clock className="size-3" />}>
            Journée 4 h – 4 h
          </Pill>
        </div>
      </FeatureBand>

      <FeatureBand
        media="left"
        eyebrow="Avec la fidélité"
        title="Chaque commande en ligne nourrit la carte du client."
        description="Un client Hopla qui a sa carte de fidélité cumule ses points, comme au comptoir. Vous retrouvez ces ventes dans vos statistiques, par canal."
        bullets={[
          {
            title: "Même carte, même solde",
            description: "Le client ne gère qu'une seule carte pour le comptoir, la salle et Hopla.",
          },
          {
            title: "Canal visible",
            description: "Les statistiques distinguent comptoir, table et Hopla pour voir ce que le QR apporte vraiment.",
          },
        ]}
        actions={
          <Button href="/fidelite" size="md" variant="outline" withChip>
            Voir la fidélité
          </Button>
        }
      >
        <div className="mx-auto max-w-[19rem] rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
          <AppLoyaltyCard />
        </div>
      </FeatureBand>

      <ValueGrid
        eyebrow="À venir"
        title="Ce que Hopla prépare."
        columns={2}
        cards={[
          {
            icon: <Users className="size-5" />,
            tone: "mint",
            title: "Une table, plusieurs payeurs",
            description:
              "Un QR par table où chaque convive règle les articles qu'il a choisis. Prévu, pas encore disponible.",
            meta: "Prochainement",
          },
          {
            icon: <Receipt className="size-5" />,
            tone: "sand",
            title: "Addition partagée",
            description: "Le total de la table se répartit entre les convives, sans calculette ni virement entre amis.",
            meta: "Prochainement",
          },
        ]}
      />

      <FaqBlock
        eyebrow="Hopla"
        title="Les questions sur la commande par QR."
        items={[
          {
            q: "Hopla remplace-t-il ma caisse ?",
            a: "Non. Hopla est un module de Hopla-pad : le comptoir continue à encaisser dans la caisse, et Hopla ajoute la commande et le paiement depuis le téléphone du client.",
          },
          {
            q: "Le client doit-il créer un compte ?",
            a: "Non. Il scanne, commande et paie. Il peut simplement laisser son e-mail s'il veut recevoir sa facture.",
          },
          {
            q: "Comment sont traités les remboursements ?",
            a: "Par avoir, total ou partiel. La vente d'origine reste inchangée et les montants sont ventilés par taux de TVA.",
          },
          {
            q: "Le stock est-il remis à jour après un remboursement ?",
            a: "Pas automatiquement, comme pour les avoirs de caisse : vous restez maître de la réintégration en stock.",
          },
          {
            q: "Quel prestataire encaisse les paiements ?",
            a: "Hopla encaisse par carte via Stripe, prestataire de paiement certifié. Les paiements au comptoir restent gérés par Hopla-pad.",
          },
        ]}
      />

      <PageCta
        title="Laissez vos clients commander. Servez mieux."
        description="On installe vos QR et on vous montre le parcours complet lors d'une démonstration de 20 minutes."
        bullets={["QR unique ou par table", "Sans application", "Vente scellée"]}
      />
    </>
  );
}
