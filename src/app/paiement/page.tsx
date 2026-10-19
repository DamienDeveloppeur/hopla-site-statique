import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { AppCart } from "@/components/mockups/app-ui";
import { DeviceShot } from "@/components/mockups/DeviceShot";
import { Card, Euro, Percent, Receipt, Check, Clock } from "@/components/primitives/icons";
import { Pill } from "@/components/primitives/Pill";

export const metadata: Metadata = {
  title: "Encaissement",
  description:
    "Carte sur terminal SumUp ou espèces avec rendu de monnaie calculé : deux modes de paiement, une remise globale en euros ou en pourcentage, des unités offertes tracées.",
};

export default function PaiementPage() {
  return (
    <PageLayout
      breadcrumb={["Accueil", "Paiement", "Encaissement"]}
      eyebrow="Encaissement"
      title="Deux boutons. Aucune hésitation."
      description="Carte ou espèces, c'est tout — et c'est volontaire. Pas de sous-menu de paiement, pas de troisième écran à valider : le caissier choisit un mode, la caisse fait le reste."
      tone="sand"
      actions={{ primary: "Voir l'encaissement en démo", secondary: "Terminal SumUp", secondaryHref: "/terminal-sumup" }}
      heroMedia={
        <div className="mx-auto grid max-w-[54rem] items-start gap-3 sm:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
            <AppCart
              title="Commande"
              lines={[
                { qty: 2, name: "Espresso", price: "7,00 €" },
                { qty: 1, name: "Hot-dog Classic", price: "8,00 €" },
                { qty: 2, name: "Bière 50cl", offered: 1, price: "7,00 €", struck: "14,00 €" },
                { qty: 1, name: "Coupe Champagne", price: "9,00 €" },
              ]}
              subtotal="38,00 €"
              total="31,00 €"
              discount={{ type: "€", value: "3,00" }}
            />
          </div>
          <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
            <DeviceShot name="especes" />
          </div>
        </div>
      }
      band={{
        eyebrow: "Espèces",
        title: "Le rendu de monnaie, calculé pour vous.",
        description:
          "Le pavé numérique accepte les montants rapides (5, 10, 20, 50, 100 et 200 €), le cumul de plusieurs billets et la virgule. Le bouton Valider reste bloqué tant que la somme reçue n'atteint pas le total : une caisse ne peut pas se tromper à votre place.",
        bullets: [
          {
            title: "« Rendu » ou « Manque »",
            description: "La différence s'affiche en vert ou en rouge, avant validation — jamais après.",
          },
          {
            title: "Montants cumulables",
            description: "La touche « + » additionne les billets : 20 € puis 10 € puis 5 € pour un client qui sort sa monnaie.",
          },
          {
            title: "Montant exact enregistré",
            description: "La somme remise par le client est conservée avec la vente, pour la caisse comme pour le bilan.",
          },
        ],
        media: "left",
        mediaNode: (
          <div className="rounded-shell bg-white p-4 shadow-lift ring-1 ring-line">
            <DeviceShot name="especes" />
          </div>
        ),
      }}
      cards={{
        eyebrow: "Dans l'encaissement",
        title: "Ce que la caisse gère, sans vous demander de calcul.",
        items: [
          {
            icon: <Card className="size-5" />,
            tone: "mint",
            title: "Carte connectée",
            description:
              "Le montant part directement au terminal SumUp relié au compte : aucune ressaisie, donc aucun écart possible entre le ticket et le paiement.",
            meta: "SumUp Solo Lite",
          },
          {
            icon: <Euro className="size-5" />,
            tone: "sand",
            title: "Espèces",
            description:
              "Pavé numérique tactile, montants rapides, cumul des billets, rendu affiché avant validation.",
            meta: "Rendu instantané",
          },
          {
            icon: <Percent className="size-5" />,
            tone: "lilac",
            title: "Remise globale",
            description:
              "En euros ou en pourcentage, plafonnée au sous-total pour ne jamais passer en négatif. Le taux appliqué reste visible sur la vente.",
            meta: "€ ou %",
          },
          {
            icon: <Receipt className="size-5" />,
            tone: "blush",
            title: "Unités offertes",
            description:
              "Marquez une ou plusieurs unités d'une ligne comme offertes : le prix barré et la mention « offert » restent lisibles dans le panier.",
            meta: "Tracé en audit",
          },
          {
            icon: <Check className="size-5" />,
            tone: "sky",
            title: "Vente enregistrée quoi qu'il arrive",
            description:
              "Si le terminal ne répond pas, la vente est tout de même enregistrée en carte, avec une alerte claire pour encaisser autrement.",
            meta: "Zéro perte",
          },
          {
            icon: <Clock className="size-5" />,
            tone: "mint",
            title: "Ouvert, fermé, encaissé",
            description:
              "Une addition ouverte reste ouverte, une addition encaissée se ferme et libère la table : l'état est toujours celui du dernier geste.",
            meta: "Temps réel",
          },
        ],
      }}
      steps={{
        eyebrow: "Un encaissement",
        title: "Quatre secondes, montre en main.",
        steps: [
          {
            title: "Les articles sont au panier",
            description: "Ajoutés au fil du service, avec leur quantité et leur prix.",
            meta: "En continu",
          },
          {
            title: "Le client règle",
            description:
              "Carte : le montant part au terminal. Espèces : la touche « Espèces » ouvre le pavé numérique.",
            meta: "1 appui",
          },
          {
            title: "La caisse calcule",
            description:
              "Rendu de monnaie pour les espèces, remise et unités offertes déduites du total dans tous les cas.",
            meta: "0 calcul",
          },
          {
            title: "La vente est scellée",
            description:
              "Enregistrée localement, horodatée, puis chaînée et envoyée au serveur dès que le réseau le permet.",
            meta: "SHA-256",
          },
        ],
      }}
      faq={{
        items: [
          {
            q: "Le rendu de monnaie est-il obligatoire ?",
            a: "Non, mais il est calculé dès que vous saisissez le montant reçu. Si le client fait l'appoint, laissez le montant exact : le rendu sera simplement de zéro.",
          },
          {
            q: "Peut-on encaisser un pourboire ?",
            a: "Ce n'est pas prévu dans la caisse : les montants encaissés sont ceux de la commande. Si votre usage demande une ligne dédiée, elle se crée comme un produit du catalogue.",
          },
          {
            q: "Que se passe-t-il si le terminal est hors service ?",
            a: "La vente est tout de même enregistrée en carte, avec une alerte « Paiement non envoyé au terminal ». Vous pouvez alors encaisser le client par un autre moyen sans perdre l'opération.",
          },
          {
            q: "Les remises sont-elles tracées ?",
            a: "Oui. Chaque remise est enregistrée avec son type (€ ou %), son montant et son auteur, et ressort en ligne dédiée dans le bilan.",
          },
        ],
      }}
      cta={{
        title: "Encaissez votre prochain service sur CashPad.",
        description:
          "La démonstration se fait avec votre carte et vos prix : vous encaissez au moins une vente en carte et une en espèces avant de décider.",
        bullets: ["Carte & espèces", "Rendu calculé", "Sans engagement"],
      }}
    />
  );
}
