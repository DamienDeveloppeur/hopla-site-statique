import type { Metadata } from "next";
import { site } from "@/lib/design";
import { PageHero } from "@/components/layout/PageHero";
import { FeatureBand } from "@/components/layout/FeatureBand";
import { ValueGrid, type ValueCard } from "@/components/layout/ValueGrid";
import { StepsBlock } from "@/components/layout/StepsBlock";
import { PageCta } from "@/components/layout/PageCta";
import { FaqBlock } from "@/components/layout/FaqBlock";
import { AppScreen, AppStockTable, AppCategoryTabs, AppProductGrid } from "@/components/mockups/app-ui";
import { Button } from "@/components/primitives/Button";
import { Pill } from "@/components/primitives/Pill";
import { Box, Check, Grid, Layers, Percent, Refresh, Tag, Sparkle } from "@/components/primitives/icons";

export const metadata: Metadata = {
  title: "Catalogue & menus",
  description:
    "Produits, catégories réordonnables, menus composés, favoris et modes de vente : votre carte se configure en quelques minutes et reste toujours juste.",
};

const cards: ValueCard[] = [
  {
    icon: <Tag className="size-5" />,
    tone: "blush",
    title: "Produits & prix",
    description:
      "Nom, prix TTC, catégorie, emoji : chaque produit tient en quelques champs. Le prix s'affiche en terracotta, immédiatement repérable en caisse.",
    meta: "Prix TTC",
  },
  {
    icon: <Grid className="size-5" />,
    tone: "lilac",
    title: "Catégories ordonnées",
    description:
      "Créez vos catégories et faites-les glisser pour choisir leur ordre d'affichage. Celui qui ouvre la caisse tombe directement sur les boissons.",
    meta: "Glisser-déposer",
  },
  {
    icon: <Layers className="size-5" />,
    tone: "mint",
    title: "Menus composés",
    description:
      "Un menu vendu comme un produit unique, mais relié à ses composants : les stocks et les statistiques restent cohérents.",
    meta: "Menu lié",
  },
  {
    icon: <Sparkle className="size-5" />,
    tone: "sand",
    title: "Meilleures ventes",
    description:
      "Quatre produits épinglés en tête de grille. Curseur libre : c'est vous qui décidez de ce qui doit rester sous le pouce.",
    meta: "4 favoris",
  },
  {
    icon: <Percent className="size-5" />,
    tone: "lilac",
    title: "Modes & événements",
    description:
      "Service normal, soirée théâtre, événement privé : chaque mode porte ses prix et son nom, sans dupliquer le catalogue.",
    meta: "Multi-prix",
  },
  {
    icon: <Box className="size-5" />,
    tone: "sky",
    title: "Administration par onglets",
    description:
      "Événements, catégories et produits se gèrent depuis le même écran d'administration, avec les droits administrateur.",
    meta: "Rôles",
  },
];

export default function CataloguePage() {
  return (
    <>
      <PageHero
        breadcrumb={["Accueil", "La caisse", "Catalogue & menus"]}
        eyebrow="Catalogue & menus"
        title="Votre carte se configure une fois, se vend tous les soirs."
        description="Produits, catégories, menus composés, favoris et modes de vente : tout ce qui constitue votre carte se règle depuis l'administration, puis apparaît en caisse exactement dans l'ordre que vous avez choisi."
        tone="blush"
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
        <div className="mx-auto grid max-w-[58rem] gap-3 sm:grid-cols-2">
          <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
            <AppScreen title="Administration" subtitle="Produits · 26 références" compact>
              <AppCategoryTabs items={["Événements", "Catégories", "Produits"]} active={2} />
              <div className="mt-2.5">
                <AppProductGrid
                  products={[
                    { name: "Espresso", price: "3,50 €", emoji: "☕" },
                    { name: "Cappuccino", price: "4,50 €", emoji: "☕" },
                    { name: "Citronnade", price: "4,50 €", emoji: "🍋" },
                    { name: "Bière 50cl", price: "7,00 €", emoji: "🍺" },
                    { name: "Verre Rouge", price: "5,50 €", emoji: "🍷" },
                    { name: "Cookie Noisette", price: "2,80 €", emoji: "🍪" },
                  ]}
                />
              </div>
            </AppScreen>
          </div>

          <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
            <div className="rounded-card bg-[#EDE7DA] p-3">
              <p className="text-[0.625rem] font-bold tracking-wide text-[#6B5F52] uppercase">
                Menus composés
              </p>
              <div className="mt-2 space-y-1.5">
                {[
                  { name: "Menu Théâtre", price: "14,50 €", detail: "1 boisson + 1 snack", emoji: "🎭" },
                  { name: "Menu Duo Spectacle", price: "18,00 €", detail: "2 boissons + 1 snack", emoji: "🎭" },
                  { name: "Menu Express", price: "11,00 €", detail: "1 boisson + 1 snack", emoji: "⏱️" },
                  { name: "Menu Enfant", price: "8,50 €", detail: "1 boisson + 1 dessert", emoji: "🧒" },
                ].map((menu) => (
                  <div
                    key={menu.name}
                    className="flex items-center gap-2 rounded-[0.75rem] border border-[#D5CEBD] bg-[#F9F3E8] px-2.5 py-2"
                  >
                    <span className="text-sm">{menu.emoji}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[0.6875rem] font-bold text-[#262218]">{menu.name}</p>
                      <p className="text-[0.5625rem] text-[#6B5F52]">{menu.detail}</p>
                    </div>
                    <span className="text-[0.6875rem] font-extrabold text-[#C27050]">{menu.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PageHero>

      <FeatureBand
        eyebrow="Organisation"
        title="Une carte qui se réorganise par glisser-déposer."
        description="L'ordre des catégories n'est pas décoratif : il décide du temps que passe un serveur à chercher un produit. Faites-les glisser une fois, dans l'ordre de votre service réel."
        bullets={[
          {
            title: "Un ordre qui suit votre carte",
            description:
              "Boissons en premier le midi, vins le soir : vous réorganisez l'ordre quand votre carte change, pas quand vous avez une heure de libre.",
          },
          {
            title: "Menus sans doublon",
            description:
              "Un menu composé n'oblige pas à recréer chaque boisson. Il pointe sur les produits existants et se vend comme un seul article.",
          },
          {
            title: "Événements et multi-prix",
            description:
              "Un événement porte ses propres prix et se sélectionne en caisse. Votre carte de tous les jours reste intacte.",
          },
        ]}
        media="left"
      >
        <div className="relative overflow-hidden rounded-shell bg-white p-4 shadow-lift ring-1 ring-line">
          <div className="rounded-card bg-[#EDE7DA] p-3">
            <div className="flex items-center justify-between">
              <p className="text-[0.625rem] font-bold tracking-wide text-[#6B5F52] uppercase">
                Catégories
              </p>
              <Pill tone="lilac" size="sm">
                Glisser pour réordonner
              </Pill>
            </div>
            <div className="mt-2.5 space-y-1.5">
              {[
                { label: "Boissons", count: 8, rank: "1" },
                { label: "Snacks", count: 7, rank: "2" },
                { label: "Menus", count: 4, rank: "3" },
                { label: "Vins", count: 4, rank: "4" },
                { label: "Autres", count: 2, rank: "5" },
              ].map((cat) => (
                <div
                  key={cat.label}
                  className="flex items-center gap-2.5 rounded-[0.75rem] border border-[#D5CEBD] bg-[#F9F3E8] px-3 py-2"
                >
                  <span className="grid size-6 place-items-center rounded-[0.375rem] bg-[#E6DFCF] text-[0.5625rem] font-extrabold text-[#6B5F52]">
                    {cat.rank}
                  </span>
                  <span className="flex-1 text-[0.6875rem] font-bold text-[#262218]">{cat.label}</span>
                  <span className="text-[0.5625rem] font-medium text-[#6B5F52]">{cat.count} produits</span>
                  <span aria-hidden className="text-[#6B5F52]/50">⋮⋮</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </FeatureBand>

      <FeatureBand
        eyebrow="Stock relié au catalogue"
        title="Un produit épuisé se retire de la carte."
        description="Le catalogue et les stocks parlent le même langage : quand une référence tombe à zéro, elle sort de la vente et ne part plus en cuisine par erreur."
        bullets={[
          {
            title: "Quantités suivies",
            description: "Chaque produit suit son stock d'unités, avec un seuil d'alerte propre.",
          },
          {
            title: "Alerte de seuil",
            description: "La caisse signale les références sous le seuil avant que la commande ne parte.",
          },
          {
            title: "Synchronisation immédiate",
            description: "Les modifications de catalogue sont disponibles sur les appareils du compte.",
          },
        ]}
        actions={
          <Button href="/fonctionnalites/stocks" size="md" variant="outline" withChip>
            Voir la gestion des stocks
          </Button>
        }
      >
        <div className="rounded-shell bg-white p-3 shadow-card ring-1 ring-line">
          <AppStockTable
            rows={[
              { name: "Bière 50cl", stock: 48, unit: "u", threshold: 12 },
              { name: "Verre Rouge", stock: 6, unit: "u", threshold: 10 },
              { name: "Cookie Noisette", stock: 0, unit: "u", threshold: 8 },
              { name: "Espresso", stock: 240, unit: "u", threshold: 40 },
            ]}
          />
        </div>
      </FeatureBand>

      <ValueGrid
        eyebrow="Dans le catalogue"
        title="Six briques pour construire votre carte."
        description="Rien de plus que ce qu'un service demande, rien de moins que ce qu'une carte change d'une saison à l'autre."
        cards={cards}
      />

      <StepsBlock
        eyebrow="Mise en place"
        title="Votre carte en ligne en quatre étapes."
        description="Le temps que vous passez ici, vous ne le passez plus à corriger des prix en plein service."
        steps={[
          {
            title: "Créez les catégories",
            description:
              "Boissons, snacks, menus, vins, autres : ajoutez vos familles et rangez-les dans l'ordre d'utilisation.",
            meta: "5 min",
          },
          {
            title: "Ajoutez les produits",
            description:
              "Nom, prix TTC, catégorie et emoji. Une référence se crée plus vite qu'elle ne se cherche en caisse.",
            meta: "2 min / produit",
          },
          {
            title: "Composez les menus",
            description:
              "Reliez boissons et snacks dans un menu unique, avec son prix dédié.",
            meta: "5 min",
          },
          {
            title: "Épinglez les favoris",
            description:
              "Choisissez les quatre produits qui méritent la première ligne de l'écran de caisse.",
            meta: "1 min",
          },
        ]}
        footnote="La pré-paramétrisation de la carte est incluse dans l'accompagnement : notre équipe peut saisir vos produits avant la livraison si vous nous transmettez votre carte."
      />

      <FaqBlock
        eyebrow="Catalogue"
        title="Les questions sur la carte et les prix."
        items={[
          {
            q: "Combien de produits puis-je créer ?",
            a: "Autant que votre carte en compte. Hopla-pad est livré avec 26 produits de démonstration répartis en cinq catégories, que vous remplacez par votre carte réelle.",
          },
          {
            q: "Les prix incluent-ils la TVA ?",
            a: "Les prix affichés en caisse sont des prix TTC, comme sur une carte. La ventilation HT / TVA est calculée côté bilan et statistiques, pas dans le panier.",
          },
          {
            q: "Puis-je avoir des prix différents selon les services ?",
            a: "Oui, via les modes de vente et les événements : un événement porte ses propres prix et se sélectionne en caisse. C'est la base du multi-prix et des happy hours.",
          },
          {
            q: "Que devient un produit supprimé du catalogue ?",
            a: "Les ventes déjà encaissées restent intactes et continuent d'apparaître dans le bilan : supprimer une référence ne réécrit jamais l'historique.",
          },
        ]}
      />

      <PageCta
        title="On saisit votre carte avant même la livraison."
        description="Transmettez votre carte et vos prix, on vous rend une caisse déjà prête à encaisser le premier service."
        bullets={["Pré-paramétrage inclus", "Menus composés", "Favoris"]}
      />
    </>
  );
}
