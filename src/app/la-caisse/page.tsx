import type { Metadata } from "next";
import { site } from "@/lib/design";
import { PageHero } from "@/components/layout/PageHero";
import { FeatureBand } from "@/components/layout/FeatureBand";
import { ValueGrid, type ValueCard } from "@/components/layout/ValueGrid";
import { StepsBlock } from "@/components/layout/StepsBlock";
import { PageCta } from "@/components/layout/PageCta";
import { FaqBlock } from "@/components/layout/FaqBlock";
import { DeviceShot } from "@/components/mockups/DeviceShot";
import { AppCashModal, AppProductGrid, AppCart, AppFavorites } from "@/components/mockups/app-ui";
import { Button } from "@/components/primitives/Button";
import { IconTile, Pill } from "@/components/primitives/Pill";
import { Card, Check, Clock, Grid, Receipt, Sparkle, Star, Users, Wifi } from "@/components/primitives/icons";

export const metadata: Metadata = {
  title: "L'écran de caisse",
  description:
    "La grille produits, les meilleures ventes, le panier, les remises et l'encaissement CB ou espèces : l'écran de caisse Hopla-pad, pensé pour le coup de feu.",
};

const capabilities: ValueCard[] = [
  {
    icon: <Star className="size-5" />,
    tone: "sand",
    title: "Meilleures ventes en accès direct",
    description:
      "Quatre favoris épinglés en haut de l'écran : l'espresso du matin et la bière du soir partent en un geste, sans chercher dans les catégories.",
    meta: "4 favoris configurables",
  },
  {
    icon: <Grid className="size-5" />,
    tone: "lilac",
    title: "Onglets de catégories",
    description:
      "Boissons, snacks, menus, vins, autres : les catégories se réordonnent par glisser-déposer pour coller à votre carte, pas l'inverse.",
    meta: "Ordre personnalisable",
  },
  {
    icon: <Receipt className="size-5" />,
    tone: "blush",
    title: "Offert et remise",
    description:
      "Passez une unité en offert, appliquez une remise en euros ou en pourcentage : le total se recalcule ligne par ligne, sans calculatrice.",
    meta: "Remise % ou €",
  },
  {
    icon: <Card className="size-5" />,
    tone: "sky",
    title: "CB et espèces côte à côte",
    description:
      "Deux boutons de paiement, deux parcours. Côté espèces, un pavé numérique affiche le rendu de monnaie avant validation.",
    meta: "Rendu de monnaie",
  },
  {
    icon: <Users className="size-5" />,
    tone: "mint",
    title: "Comptoir ou table",
    description:
      "Le badge d'addition bascule du comptoir vers une table du plan de salle. Chaque table garde son panier et sa remise.",
    meta: "Service à table",
  },
  {
    icon: <Wifi className="size-5" />,
    tone: "sand",
    title: "Toujours disponible",
    description:
      "La caisse fonctionne en local : pas de chargement, pas d'écran blanc, pas d'excuse le samedi soir quand le réseau vacille.",
    meta: "Hors ligne",
  },
];

const steps = [
  {
    title: "Ouvrez la caisse",
    description:
      "Choisissez le mode de vente (normal, événement) et, si le service à table est actif, le comptoir ou la table à servir.",
    meta: "1 geste",
  },
  {
    title: "Composez la commande",
    description:
      "Un appui sur un produit l'ajoute au panier. Les meilleures ventes restent épinglées, les quantités s'ajustent directement dans le panier.",
    meta: "0 calcul",
  },
  {
    title: "Ajustez si besoin",
    description:
      "Remise globale en euros ou en pourcentage, unité offerte, ligne supprimée : les totaux se recalculent instantanément et l'opération est tracée.",
    meta: "Tracé horodaté",
  },
  {
    title: "Encaissez",
    description:
      "CB sur le terminal ou espèces avec rendu de monnaie. La vente est scellée, le ticket part, et la caisse repart sur une commande vide.",
    meta: "Sceau SHA-256",
  },
];

const faq = [
  {
    q: "Faut-il une connexion internet pour encaisser ?",
    a: "Non. L'écran de caisse et le panier fonctionnent en local sur l'appareil : la vente peut être enregistrée sans réseau. La synchronisation serveur et le scellement reprennent dès que la connexion revient, sans perte d'opération.",
  },
  {
    q: "Que se passe-t-il si je me trompe dans une commande déjà validée ?",
    a: "Sur une caisse certifiée, une vente validée ne se modifie ni ne se supprime : on émet un avoir depuis l'écran « Avoirs / annulations ». La vente d'origine reste dans le journal, et l'avoir référence son numéro.",
  },
  {
    q: "Peut-on travailler avec plusieurs serveurs sur la même caisse ?",
    a: "Oui. Chaque utilisateur dispose de son compte et de ses droits (vendeur, administrateur, auditeur en lecture seule). Le plan de salle attribue chaque table à une addition, et les actions restent nominatives dans le journal.",
  },
  {
    q: "Les prix et catégories se modifient-ils depuis la caisse ?",
    a: "L'écran de caisse sert à vendre. La carte se gère depuis l'administration : produits, prix, catégories, menus composés et favoris. Les modifications sont disponibles immédiatement sur tous les appareils du compte.",
  },
];

export default function LaCaissePage() {
  return (
    <>
      <PageHero
        breadcrumb={["Accueil", "La caisse", "L'écran de caisse"]}
        eyebrow="L'écran de caisse"
        title="Vos produits à portée de main, le total toujours juste."
        description="Un écran de caisse qui va droit au but : les meilleures ventes épinglées, les catégories là où il faut, un panier lisible et deux boutons de paiement. Aucun menu caché, aucune calculatrice."
        actions={
          <>
            <Button href={site.demoHref} size="lg" withChip>
              Voir la caisse en démo
            </Button>
            <Button href="/tarifs" size="lg" variant="outline" withChip>
              Découvrir les tarifs
            </Button>
          </>
        }
      >
        <div className="relative mx-auto max-w-[64rem]">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-x-8 -bottom-8 top-8 -z-10 rounded-[3.5rem] bg-white/45 blur-3xl"
          />
          <div className="rounded-shell bg-white/70 p-2.5 shadow-lift ring-1 ring-line backdrop-blur-md sm:p-3.5">
            <DeviceShot name="tablette" sized="full" priority />
          </div>
        </div>
      </PageHero>

      <FeatureBand
        eyebrow="Catalogue de vente"
        title="Une grille lisible, même à 50 centimètres de l'écran."
        description="Les produits s'affichent en cartes larges : un nom, un emoji, un prix en terracotta. Pas d'icône ambiguë, pas de code couleur à apprendre — un nouveau serveur encaisse dès le premier service."
        bullets={[
          {
            title: "Favoris et meilleures ventes",
            description:
              "Épinglez les quatre produits qui font 60 % de votre chiffre d'affaires en haut de l'écran.",
          },
          {
            title: "Menus composés",
            description:
              "Un menu se vend comme un produit, mais alimente ses composants : vos stocks et vos statistiques restent justes.",
          },
          {
            title: "Modes de vente",
            description:
              "Service normal, soirée, événement : chaque mode porte ses propres prix, sans dupliquer votre catalogue.",
          },
        ]}
        actions={
          <Button href="/catalogue" size="md" withChip>
            Gérer le catalogue
          </Button>
        }
      >
        <div className="relative overflow-hidden rounded-shell bg-white p-4 shadow-lift ring-1 ring-line sm:p-5">
          <div className="rounded-card bg-[#EDE7DA] p-3">
            <div className="flex items-center justify-between">
              <p className="text-[0.625rem] font-bold tracking-wide text-[#6B5F52] uppercase">
                Meilleures ventes
              </p>
              <Pill tone="sand" size="sm">
                Épinglé
              </Pill>
            </div>
            <AppFavorites
              products={[
                { name: "Espresso", price: "3,50 €", emoji: "☕" },
                { name: "Hot-dog", price: "8,00 €", emoji: "🌭" },
                { name: "Menu Théâtre", price: "14,50 €", emoji: "🎭" },
                { name: "Bière", price: "7,00 €", emoji: "🍺" },
              ]}
            />
            <div className="mt-3">
              <AppProductGrid
                products={[
                  { name: "Espresso", price: "3,50 €", emoji: "☕", badge: "Top" },
                  { name: "Cappuccino", price: "4,50 €", emoji: "☕" },
                  { name: "Citronnade", price: "4,50 €", emoji: "🍋" },
                  { name: "Thé Glacé", price: "4,00 €", emoji: "🧊" },
                  { name: "Bière 50cl", price: "7,00 €", emoji: "🍺", badge: "Top" },
                  { name: "Soda canette", price: "3,50 €", emoji: "🥤" },
                ]}
                columns={3}
              />
            </div>
          </div>
        </div>
      </FeatureBand>

      <FeatureBand
        media="left"
        eyebrow="Encaissement"
        title="Le rendu de monnaie, sans réfléchir."
        description="Le pavé numérique du paiement en espèces affiche le montant reçu et la monnaie à rendre en gros caractères. Le bouton de validation reste verrouillé tant que la somme n'est pas atteinte : aucune erreur de caisse en fin de service."
        bullets={[
          {
            title: "Montants rapides",
            description: "Des raccourcis 5, 10, 20 et 50 € pour les billets que l'on vous tend vraiment.",
          },
          {
            title: "Blocage intelligent",
            description: "Impossible de valider si le montant reçu est inférieur au total : la caisse ne s'auto-trompe pas.",
          },
          {
            title: "CB sur terminal",
            description:
              "Le paiement carte part directement sur le terminal relié au compte, sans ressaisie du montant.",
          },
        ]}
      >
        <div className="relative mx-auto max-w-md">
          <div className="absolute -left-4 top-10 hidden animate-float sm:block">
            <Pill tone="mint" icon={<Check className="size-3" />}>
              Espèces
            </Pill>
          </div>
          <div className="absolute -right-2 bottom-12 hidden animate-float-slow sm:block">
            <Pill tone="lilac" icon={<Card className="size-3" />}>
              CB connectée
            </Pill>
          </div>
          <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
            <AppCashModal />
          </div>
        </div>
      </FeatureBand>

      <ValueGrid
        eyebrow="Dans l'écran de caisse"
        title="Six détails qui font gagner des secondes."
        description="Rien de spectaculaire, tout ce qui compte : les petits gestes répétés cinquante fois par service."
        cards={capabilities}
      />

      <StepsBlock
        eyebrow="Un service, quatre gestes"
        title="De la commande à l'encaissement, sans détour."
        description="La caisse suit l'ordre réel d'un service. Aucune étape optionnelle obligatoire, aucun écran intermédiaire à valider."
        steps={steps}
        footnote="Chaque étape est journalisée : ajout, retrait, remise et encaissement laissent une trace horodatée, y compris hors ligne."
      />

      <FaqBlock
        eyebrow="Écran de caisse"
        title="Les questions qu'on nous pose au comptoir."
        description="Ce que les restaurateurs demandent avant de lancer leur premier service sur Hopla-pad."
        items={faq}
      />

      <PageCta
        title="Essayez l'écran de caisse sur vos propres produits."
        description="Un conseiller vous fait une démonstration de 20 minutes avec votre carte, vos prix et votre plan de salle — pas avec un jeu de données de démonstration."
        bullets={["Sans engagement", "Réponse sous 24 h", "Démo sur vos produits"]}
      />
    </>
  );
}
