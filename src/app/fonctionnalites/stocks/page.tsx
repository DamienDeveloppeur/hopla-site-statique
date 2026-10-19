import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { AppScreen, AppStockTable } from "@/components/mockups/app-ui";
import { Box, Check, Clock, Layers, Refresh, Search } from "@/components/primitives/icons";

export const metadata: Metadata = {
  title: "Gestion des stocks",
  description:
    "Ingrédients, recettes par produit, seuils d'alerte, statuts Stock bas et Ruptures : les stocks descendent à chaque vente, sans inventaire à ressaisir.",
};

export default function StocksPage() {
  return (
    <PageLayout
      breadcrumb={["Accueil", "Fonctionnalités", "Stocks"]}
      eyebrow="Gestion des stocks"
      title="Vos stocks descendent quand vous vendez."
      description="Un ingrédient, sa quantité, son unité, son seuil d'alerte. À chaque vente, la caisse décrémente les bons ingrédients — produits simples, compositions et menus décomposés compris. Plus d'inventaire à ressaisir le dimanche."
      tone="mint"
      actions={{ primary: "Obtenir une démo", secondary: "Voir la caisse", secondaryHref: "/la-caisse" }}
      heroMedia={
        <div className="mx-auto max-w-[44rem]">
          <div className="rounded-shell bg-white p-4 shadow-lift ring-1 ring-line">
            <AppScreen title="Mon Bistro" subtitle="Gestion des stocks" tab="Stocks">
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { label: "Suivis", value: "26", tone: "border-[#1E3D2A]/40 bg-[#1E3D2A]/8 text-[#1E3D2A]" },
                  { label: "Non suivis", value: "8", tone: "border-[#D5CEBD] bg-[#E6DFCF]/60 text-[#6B5F52]" },
                  { label: "Stock bas", value: "4", tone: "border-[#C27050]/40 bg-[#C27050]/10 text-[#C27050]" },
                  { label: "Ruptures", value: "1", tone: "border-[#C23030]/40 bg-[#C23030]/8 text-[#C23030]" },
                ].map((kpi) => (
                  <div key={kpi.label} className={`rounded-[0.625rem] border-[1.5px] px-2 py-1.5 text-center ${kpi.tone}`}>
                    <p className="text-[0.875rem] font-extrabold tabular-nums">{kpi.value}</p>
                    <p className="text-[0.4375rem] font-bold uppercase">{kpi.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-2">
                <AppStockTable
                  rows={[
                    { name: "Bière 50cl", stock: 48, unit: "u", threshold: 12 },
                    { name: "Verre Rouge", stock: 6, unit: "u", threshold: 10 },
                    { name: "Cookie Noisette", stock: 0, unit: "u", threshold: 8 },
                    { name: "Pain à hot-dog", stock: 22, unit: "u", threshold: 20 },
                  ]}
                />
              </div>
            </AppScreen>
          </div>
        </div>
      }
      band={{
        eyebrow: "Recettes",
        title: "Un produit vendu, les bons ingrédients déduits.",
        description:
          "Vous déclarez la composition de chaque produit une fois : 1 pain, 1 saucisse, 1 sauce. Ensuite, chaque vente décrémente le registre — y compris quand le produit est vendu dans un menu, dont les composants sont décomposés un par un.",
        bullets: [
          {
            title: "Composition libre",
            description: "Sélectionnez les ingrédients consommés à chaque vente, même s'il n'y en a qu'un seul, avec leur quantité.",
          },
          {
            title: "Vendu tel quel",
            description: "Un produit simple (bière, café) se lie à son propre ingrédient en un geste, sans créer de recette à la main.",
          },
          {
            title: "Jamais sous zéro",
            description: "Les quantités descendent jusqu'à zéro et s'y arrêtent : un stock ne devient jamais négatif.",
          },
        ],
        mediaNode: (
          <div className="rounded-shell bg-white p-4 shadow-lift ring-1 ring-line">
            <p className="text-[0.6875rem] font-bold tracking-wide text-ink-400 uppercase">Hot-dog Classic</p>
            <div className="mt-3 space-y-2">
              {[
                { name: "Pain à hot-dog", qty: "1", reste: "reste 22 u", checked: true },
                { name: "Saucisse", qty: "1", reste: "reste 18 u", checked: true },
                { name: "Sauce moutarde", qty: "1", reste: "reste 6 u", checked: true },
              ].map((ing) => (
                <div key={ing.name} className="flex items-center gap-2.5 rounded-tile border border-line bg-surface-muted px-3 py-2.5">
                  <span className="grid size-4 place-items-center rounded bg-ink-900 text-white">
                    <Check className="size-2.5" />
                  </span>
                  <span className="flex-1 text-[0.8125rem] font-semibold text-ink-900">{ing.name}</span>
                  <span className="text-[0.6875rem] text-ink-400">{ing.reste}</span>
                  <span className="rounded-pill bg-white px-2 py-0.5 text-[0.625rem] font-bold text-ink-700 ring-1 ring-line ring-inset">
                    × {ing.qty}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[0.6875rem] text-ink-400">
              À chaque vente : pain −1, saucisse −1, moutarde −1.
            </p>
          </div>
        ),
      }}
      cards={{
        eyebrow: "Dans les stocks",
        title: "Six garde-fous, zéro inventaire surprise.",
        items: [
          {
            icon: <Box className="size-5" />,
            tone: "mint",
            title: "Registre d'ingrédients",
            description: "Nom, icône, unité (unité, g, kg, ml, L, cl), quantité en stock et seuil d'alerte.",
            meta: "6 unités",
          },
          {
            icon: <Layers className="size-5" />,
            tone: "lilac",
            title: "Compositions",
            description: "Une recette par produit, avec la quantité consommée par vente pour chaque ingrédient.",
            meta: "N ingrédients",
          },
          {
            icon: <Refresh className="size-5" />,
            tone: "sky",
            title: "Décrément automatique",
            description: "Chaque vente met à jour le registre, menus décomposés compris. Aucune action supplémentaire.",
            meta: "Temps réel",
          },
          {
            icon: <Search className="size-5" />,
            tone: "sand",
            title: "Filtres immédiats",
            description: "Quatre cartes cliquables : Suivis, Non suivis, Stock bas, Ruptures. Vous voyez ce qu'il faut racheter.",
            meta: "4 filtres",
          },
          {
            icon: <Clock className="size-5" />,
            tone: "blush",
            title: "Seuils personnalisables",
            description: "Chaque ingrédient a son propre seuil : une sauce ne se réapprovisionne pas comme une bière.",
            meta: "Par ingrédient",
          },
          {
            icon: <Check className="size-5" />,
            tone: "mint",
            title: "Garde-fous de suppression",
            description: "Un ingrédient utilisé par un produit vous prévient avant suppression et propose de le retirer des recettes.",
            meta: "Sécurisé",
          },
        ],
      }}
      faq={{
        items: [
          {
            q: "Faut-il tout saisir avant de commencer ?",
            a: "Non. Vous pouvez démarrer en vendant, puis ajouter les ingrédients et les compositions progressivement. La caisse fonctionne avec ou sans suivi de stock sur un produit.",
          },
          {
            q: "Les stocks sont-ils réintégrés lors d'un avoir ?",
            a: "Non : un avoir corrige l'encaissement mais ne réintègre pas les ingrédients. C'est un choix assumé du produit — le stock physique est celui que vous avez réellement consommé, même si le client est remboursé.",
          },
          {
            q: "Le coût des matières est-il calculé ?",
            a: "Pas aujourd'hui. La gestion de stock suit des quantités, pas de la valorisation : ni prix d'achat, ni marge par plat, ni fournisseurs.",
          },
          {
            q: "Les stocks se synchronisent-ils entre appareils ?",
            a: "Oui, par le compte administrateur : les ingrédients et les recettes sont enregistrés côté serveur et redescendus sur les appareils de caisse.",
          },
        ],
      }}
      cta={{
        title: "Arrêtez de compter à la main.",
        description: "En démonstration, on déclare deux ou trois recettes avec vous et on encaisse une vente pour voir les stocks bouger.",
        bullets: ["Recettes", "Seuils d'alerte", "Ruptures"],
      }}
    />
  );
}
