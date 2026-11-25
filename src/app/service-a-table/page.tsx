import type { Metadata } from "next";
import { site } from "@/lib/design";
import { PageHero } from "@/components/layout/PageHero";
import { FeatureBand } from "@/components/layout/FeatureBand";
import { ValueGrid, type ValueCard } from "@/components/layout/ValueGrid";
import { StepsBlock } from "@/components/layout/StepsBlock";
import { PageCta } from "@/components/layout/PageCta";
import { FaqBlock } from "@/components/layout/FaqBlock";
import { AppTableMap, AppCart, AppScreen } from "@/components/mockups/app-ui";
import { Button } from "@/components/primitives/Button";
import { Pill } from "@/components/primitives/Pill";
import { Users, Grid as GridIcon, Receipt, Clock, Check, Sparkle } from "@/components/primitives/icons";

export const metadata: Metadata = {
  title: "Service à table",
  description:
    "Plan de salle, additions par table, transferts et encaissement à table : Hopla-pad suit chaque couvert du premier verre à la note.",
};

const features: ValueCard[] = [
  {
    icon: <GridIcon className="size-5" />,
    tone: "lilac",
    title: "Plan de salle sur mesure",
    description:
      "Créez vos tables, nommez-les et fixez le nombre de places (1 à 30). Le plan de salle s'affiche ensuite directement dans la caisse.",
    meta: "Jusqu'à 30 couverts",
  },
  {
    icon: <Receipt className="size-5" />,
    tone: "blush",
    title: "Une addition par table",
    description:
      "Chaque table tient son propre panier, sa propre remise et son propre journal d'événements. Le comptoir reste la vente directe.",
    meta: "Panier isolé",
  },
  {
    icon: <Users className="size-5" />,
    tone: "mint",
    title: "Badge Comptoir / Table",
    description:
      "Un appui sur le badge ouvre le sélecteur d'addition. Le serveur change de table en deux gestes, sans quitter l'écran de caisse.",
    meta: "1 geste",
  },
  {
    icon: <Check className="size-5" />,
    tone: "sky",
    title: "Tables verrouillées",
    description:
      "Une table dont l'addition est ouverte ne peut pas être supprimée : impossible d'effacer une note en cours par erreur.",
    meta: "Garde-fou",
  },
  {
    icon: <Clock className="size-5" />,
    tone: "sand",
    title: "Encaissement à table",
    description:
      "Le paiement peut être déclenché depuis la table, sans repasser par le comptoir, et la table repasse en libre instantanément.",
    meta: "Sans aller-retour",
  },
  {
    icon: <Sparkle className="size-5" />,
    tone: "lilac",
    title: "Audit par addition",
    description:
      "Les retraits et remises sont journalisés sur l'addition concernée : une table ne pollue pas l'audit d'une autre.",
    meta: "Scellé SHA-256",
  },
];

export default function ServiceATablePage() {
  return (
    <>
      <PageHero
        breadcrumb={["Accueil", "La caisse", "Service à table"]}
        eyebrow="Service à table"
        title="Chaque table a son addition. Personne ne cherche plus la note."
        description="Le plan de salle s'affiche dans la caisse : un appui sur une table ouvre son panier, le badge bascule du comptoir à la table, et l'encaisse relâche la table immédiatement."
        tone="lilac"
        actions={
          <>
            <Button href={site.demoHref} size="lg" withChip>
              Obtenir une démo
            </Button>
            <Button href="/la-caisse" size="lg" variant="outline" withChip>
              Voir l'écran de caisse
            </Button>
          </>
        }
      >
        <div className="mx-auto grid max-w-[58rem] gap-3 sm:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
            <div className="rounded-card bg-[#EDE7DA] p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[0.625rem] font-bold tracking-wide text-[#6B5F52] uppercase">
                  Plan de salle · Salle
                </p>
                <Pill tone="mint" size="sm">
                  4 tables ouvertes
                </Pill>
              </div>
              <AppTableMap
                tables={[
                  { id: 1, name: "Table", seats: 2, status: "ouverte" },
                  { id: 2, name: "Table", seats: 4, status: "encaisse" },
                  { id: 3, name: "Table", seats: 2, status: "libre" },
                  { id: 4, name: "Table", seats: 6, status: "ouverte" },
                  { id: 5, name: "Table", seats: 4, status: "libre" },
                  { id: 6, name: "Table", seats: 2, status: "libre" },
                ]}
              />
            </div>
          </div>

          <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
            <AppCart
              title="Table 4"
              lines={[
                { qty: 2, name: "Espresso", price: "7,00 €" },
                { qty: 1, name: "Planche mixte", price: "18,00 €" },
                { qty: 2, name: "Verre Rouge", price: "11,00 €" },
                { qty: 1, name: "Menu Théâtre", offered: 1, price: "14,50 €" },
              ]}
              subtotal="50,50 €"
              total="50,50 €"
            />
          </div>
        </div>
      </PageHero>

      <FeatureBand
        eyebrow="Le plan de salle"
        title="Votre salle, telle qu'elle est."
        description="Pas de grille abstraite : vous nommez vos tables, vous indiquez le nombre de places, et la caisse affiche l'état de chacune — libre, addition ouverte ou à encaisser."
        bullets={[
          {
            title: "Ajout en un bouton",
            description:
              "Le bouton « + » crée une table, puis demande son nom et son nombre de places. Trente secondes suffisent pour une salle complète.",
          },
          {
            title: "Ajout par le manager",
            description:
              "Le plan de salle se gère depuis « Gérer les tables », accessible aux profils autorisés. Un serveur ne peut pas réorganiser la salle en plein service.",
          },
          {
            title: "Paramétrage activé sur le compte",
            description: "Le service à table s'active sur votre compte : s'il n'est pas utilisé, l'écran de caisse reste strictement inchangé.",
          },
        ]}
        actions={
          <Button href="/la-caisse" size="md" variant="outline" withChip>
            Voir l'écran de caisse
          </Button>
        }
      >
        <div className="grid gap-3">
          <div className="rounded-shell bg-white p-3 shadow-card ring-1 ring-line">
            <AppScreen title="Le Comptoir" subtitle="Plan de salle · service du soir" compact>
              <AppTableMap
                tables={[
                  { id: 1, name: "Table", seats: 2, status: "ouverte" },
                  { id: 2, name: "Table", seats: 4, status: "encaisse" },
                  { id: 3, name: "Table", seats: 2, status: "libre" },
                  { id: 4, name: "Table", seats: 6, status: "ouverte" },
                  { id: 5, name: "Table", seats: 4, status: "libre" },
                  { id: 6, name: "Table", seats: 2, status: "libre" },
                  { id: 7, name: "Table", seats: 4, status: "libre" },
                  { id: 8, name: "Table", seats: 2, status: "libre" },
                  { id: 9, name: "Table", seats: 6, status: "libre" },
                ]}
              />
            </AppScreen>
          </div>
          <div className="flex flex-wrap gap-2">
            <Pill tone="mint" icon={<Check className="size-3" />}>
              Table libre
            </Pill>
            <Pill tone="lilac" icon={<Check className="size-3" />}>
              Addition ouverte
            </Pill>
            <Pill tone="sand" icon={<Check className="size-3" />}>
              À encaisser
            </Pill>
          </div>
        </div>
      </FeatureBand>

      <ValueGrid
        eyebrow="Au quotidien"
        title="Ce que le service à table change vraiment."
        description="Moins d'allers-retours, moins de notes perdues, et un audit qui sait exactement quelle table a été remisée."
        cards={features}
      />

      <StepsBlock
        eyebrow="Un service"
        title="De l'installation à la note encaissée."
        description="Le parcours réel d'un service avec le plan de salle activé."
        steps={[
          {
            title: "Créez vos tables",
            description:
              "Dans « Gérer les tables », ajoutez chaque table avec son nom et son nombre de couverts. Une table occupée ne peut plus être supprimée.",
            meta: "Une fois",
          },
          {
            title: "Ouvrez l'addition",
            description:
              "En caisse, le badge Comptoir / Table ouvre le sélecteur. Choisissez la table servie : le panier se vide et repart sur cette table.",
            meta: "1 appui",
          },
          {
            title: "Servez, ajustez",
            description:
              "Ajoutez les produits au fil du service. Offerts et remises s'appliquent à cette table, et le journal enregistre chaque mouvement.",
            meta: "Tracé",
          },
          {
            title: "Encaissez et libérez",
            description:
              "Le paiement soldé, la table repasse en libre. L'addition reste archivée avec son détail, disponible dans le bilan de la journée.",
            meta: "Instantané",
          },
        ]}
      />

      <FaqBlock
        eyebrow="Service à table"
        title="Les questions du service en salle."
        items={[
          {
            q: "Le service à table est-il inclus ?",
            a: "Le plan de salle et les additions par table s'activent sur votre compte. Si vous ne fonctionnez qu'au comptoir, l'écran de caisse reste identique, sans table ni badge superflus.",
          },
          {
            q: "Peut-on transférer une addition d'une table à une autre ?",
            a: "Le sélecteur de table permet de changer la table active. L'addition reste attachée à la table d'origine dans le journal d'audit : on ne perd jamais la trace d'un service.",
          },
          {
            q: "Combien de tables peut-on créer ?",
            a: "Autant que votre salle en compte. Chaque table accepte de 1 à 30 couverts ; le plan de salle s'adapte ensuite à la taille de l'écran, sur tablette comme sur téléphone.",
          },
          {
            q: "Les tables sont-elles partagées entre appareils ?",
            a: "Le plan de salle et les additions sont aujourd'hui portés par l'appareil de caisse : une caisse, une salle. Le partage multi-appareils est prévu dans la feuille de route du produit.",
          },
        ]}
      />

      <PageCta
        title="Mettez votre salle dans la caisse."
        description="On vous montre le plan de salle avec vos tables, votre comptoir et vos prix lors d'une démonstration de 20 minutes."
        bullets={["Plan de salle inclus", "Sans engagement", "Formation 30 min"]}
      />
    </>
  );
}
