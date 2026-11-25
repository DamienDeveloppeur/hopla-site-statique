import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { DeviceShot } from "@/components/mockups/DeviceShot";
import { Box, Card, Star, Tag, Phone, Chart, Clock, Download, Grid, Layers, Lock, Receipt, Refresh, Search, Store, Users, Wifi } from "@/components/primitives/icons";

export const metadata: Metadata = {
  title: "Toutes les fonctionnalités",
  description:
    "Le tour complet de CashPad : encaissement, service à table, catalogue, stocks, bilan, statistiques, conformité art. 88 CGI, terminal SumUp, hors ligne et gestion des utilisateurs.",
};

export default function FonctionnalitesPage() {
  return (
    <PageLayout
      breadcrumb={["Accueil", "Fonctionnalités"]}
      eyebrow="Toutes les fonctionnalités"
      title="Tout ce que la caisse fait vraiment, listé sans marketing."
      description="Nous préférons une liste honnête à une page de promesses : voici les fonctions réellement disponibles dans CashPad aujourd'hui, écran par écran, avec leurs limites quand il y en a."
      tone="cloud"
      actions={{ primary: "Obtenir une démo", secondary: "Voir les tarifs", secondaryHref: "/tarifs" }}
      heroMedia={
        <div className="mx-auto max-w-[64rem] rounded-shell bg-white/70 p-2.5 shadow-lift ring-1 ring-line backdrop-blur-md sm:p-3.5">
          <DeviceShot name="tablette" sized="full" priority />
        </div>
      }
      band={{
        eyebrow: "Caisse",
        title: "L'écran de caisse, sans sous-navigation.",
        description:
          "Grille produits en grands boutons, bandeau de favoris, onglets de catégories réordonnables d'un appui long, panier avec remise globale en € ou en % et unités offertes. Deux boutons de paiement : carte et espèces.",
        bullets: [
          { title: "Panier", description: "Quantités, prix à la ligne, sous-total et total. Vider en un geste." },
          { title: "Remise globale", description: "En euros ou en pourcentage, plafonnée au sous-total, jamais négative." },
          { title: "Unités offertes", description: "De 0 à la quantité, avec prix barré et mention « offert » dans le panier." },
        ],
        mediaNode: (
          <div className="rounded-shell bg-white p-4 shadow-lift ring-1 ring-line">
            <div className="grid gap-2">
              {[
                ["Grille produits", "Tuiles larges, nom + prix, 2 ou 4 colonnes selon l'écran"],
                ["Favoris", "Bandeau horizontal des meilleures ventes"],
                ["Catégories", "Onglets ordonnés, « Tout » et « Menus » inclus"],
                ["Commande", "Total en grand, remise et offerts visibles"],
              ].map(([title, detail]) => (
                <div key={title} className="flex gap-2.5 rounded-tile border border-line bg-surface-muted p-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-md bg-lilac-100 text-lilac-400">
                    <Grid className="size-3.5" />
                  </span>
                  <div>
                    <p className="text-[0.8125rem] font-bold text-ink-900">{title}</p>
                    <p className="text-[0.75rem] text-ink-500">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ),
      }}
      cards={{
        eyebrow: "Le tour complet",
        title: "Seize domaines, un seul logiciel.",
        description: "Chaque carte correspond à un écran ou un module réel de l'application.",
        columns: 4,
        items: [
          {
            icon: <Store className="size-5" />,
            tone: "mint",
            title: "Encaissement",
            description: "Carte et espèces, rendu de monnaie, remise globale, unités offertes.",
            meta: "2 modes",
          },
          {
            icon: <Grid className="size-5" />,
            tone: "lilac",
            title: "Service à table",
            description: "Une addition par table, de 1 à 30 places, indépendante du comptoir.",
            meta: "1–30 places",
          },
          {
            icon: <Layers className="size-5" />,
            tone: "blush",
            title: "Catalogue",
            description: "Produits, catégories, menus composés, favoris, icônes emoji.",
            meta: "4 onglets",
          },
          {
            icon: <Clock className="size-5" />,
            tone: "sand",
            title: "Événements",
            description: "Événements datés, récurrents, plages horaires, tarif d'emplacement.",
            meta: "Multi-créneaux",
          },
          {
            icon: <Box className="size-5" />,
            tone: "sky",
            title: "Stocks",
            description: "Ingrédients, recettes par produit, seuils d'alerte et ruptures.",
            meta: "Auto-décrément",
          },
          {
            icon: <Chart className="size-5" />,
            tone: "blush",
            title: "Bilan & stats",
            description: "C.A., panier moyen, top produits, CA par heure, comparaison.",
            meta: "6 KPI",
          },
          {
            icon: <Download className="size-5" />,
            tone: "mint",
            title: "Exports",
            description: "CSV détaillé et archives JSON scellées, ZIP de toutes les archives.",
            meta: "Exhaustif",
          },
          {
            icon: <Lock className="size-5" />,
            tone: "lilac",
            title: "Conformité",
            description: "Scellement SHA-256, clôtures Z en cascade, avoirs, journal.",
            meta: "Art. 88 CGI",
          },
          {
            icon: <Card className="size-5" />,
            tone: "sand",
            title: "Terminal SumUp",
            description: "SumUp Solo Lite en Bluetooth, montant envoyé depuis le panier.",
            meta: "Android",
          },
          {
            icon: <Refresh className="size-5" />,
            tone: "sky",
            title: "Hors ligne",
            description: "Caisse locale, file de synchronisation ordonnée, rien de perdu.",
            meta: "Offline-first",
          },
          {
            icon: <Users className="size-5" />,
            tone: "lilac",
            title: "Utilisateurs",
            description: "Utilisateur, administrateur et compte de contrôle fiscal en lecture seule.",
            meta: "3 rôles",
          },
          {
            icon: <Receipt className="size-5" />,
            tone: "mint",
            title: "Avoirs",
            description: "Contre-passation avec motif obligatoire, un seul avoir par vente.",
            meta: "Traçable",
          },
          {
            icon: <Phone className="size-5" />,
            tone: "blush",
            title: "Hopla",
            description: "Commande et paiement par QR code, un QR par comptoir ou par table.",
            meta: "Sans application",
          },
          {
            icon: <Star className="size-5" />,
            tone: "lilac",
            title: "Carte de fidélité",
            description: "Points ou tampons, récompenses, statuts, boosters, parrainage.",
            meta: "Incluse",
          },
          {
            icon: <Tag className="size-5" />,
            tone: "sand",
            title: "Marketing client",
            description: "Campagnes SMS et e-mail, relances automatiques, avis Google, fiche client.",
            meta: "Consentement géré",
          },
          {
            icon: <Chart className="size-5" />,
            tone: "mint",
            title: "Études clients",
            description: "Segments, carte de chaleur, cohortes de rétention, produits associés.",
            meta: "8 familles",
          },
        ],
      }}
      steps={{
        eyebrow: "Les limites, aussi",
        title: "Ce que la caisse ne fait pas (encore).",
        description: "Mieux vaut le dire maintenant que le découvrir au premier service.",
        steps: [
          {
            title: "Pas d'impression de ticket",
            description:
              "La caisse n'imprime pas de ticket de caisse aujourd'hui : les justificatifs passent par le bilan et les exports.",
          },
          {
            title: "Pas de titres-restaurant ni de chèque",
            description:
              "Deux modes de paiement seulement : carte et espèces. Les titres-restaurant ne sont pas gérés par l'application.",
          },
          {
            title: "Pas de multi-prix ni d'heure automatique",
            description:
              "Un produit a un prix. Les événements qualifient la vente (statistiques, tarif d'emplacement) mais ne changent pas les prix.",
          },
          {
            title: "TVA réglée côté back-office",
            description:
              "Les taux de TVA (20, 10, 5,5, 2,1 et 0 %) proviennent du back-office : ils ne se saisissent pas depuis l'écran d'administration.",
          },
        ],
        footnote:
          "Cette liste évolue avec le produit : nous préférons publier une fonction quand elle est utilisable en production plutôt que de l'annoncer en avance.",
      }}
      faq={{
        items: [
          {
            q: "Sur quels appareils la caisse fonctionne-t-elle ?",
            a: "Android, iOS et navigateur web, à partir de la même application. L'écran s'adapte : produits en haut et panier en bas sur téléphone, produits à gauche et panier à droite sur tablette en paysage.",
          },
          {
            q: "Faut-il être plusieurs pour utiliser le service à table ?",
            a: "Non, mais le plan de salle prend tout son sens à plusieurs : chaque table garde son addition, et le comptoir reste indépendant. Toutes les tables ont leur propre journal d'audit.",
          },
          {
            q: "La caisse gère-t-elle plusieurs établissements ?",
            a: "Une caisse est rattachée à une entreprise. Plusieurs caisses peuvent être suivies depuis le compte, chacune avec son identifiant et sa chaîne de scellement propre. Le suivi de plusieurs établissements sous un même compte n'est pas proposé aujourd'hui.",
          },
          {
            q: "Les données sont-elles sauvegardées ?",
            a: "Oui, à deux niveaux : localement sur l'appareil (la caisse doit fonctionner sans réseau) et sur le serveur, dès que la synchronisation peut s'exécuter — toutes les deux minutes, au retour du réseau ou au retour au premier plan.",
          },
        ],
      }}
      cta={{
        title: "La liste complète, démontrée écran par écran.",
        description: "Trente minutes de démonstration valent mieux que deux pages de fonctionnalités : on vous montre tout, y compris ce qui n'existe pas.",
        bullets: ["Démo honnête", "Sans engagement", "Vos cas d'usage"],
      }}
    />
  );
}
