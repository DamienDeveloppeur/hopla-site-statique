import { cn } from "@/lib/design";
import {
  AppCart,
  AppCategoryTabs,
  AppFavorites,
  AppProductGrid,
  type AppCartLine,
  type AppProduct,
} from "./app-ui";

/* ----------------------------------------------------------------------------
   L'écran de caisse, reconstitué en entier.
   Reprend le layout réel du produit : barre d'en-tête, favoris, onglets de
   catégories, grille produits à gauche et panier à droite (format tablette).
   -------------------------------------------------------------------------- */

const CATALOG: Record<string, AppProduct[]> = {
  boissons: [
    { name: "Espresso", price: "3,50 €", emoji: "☕", badge: "Top" },
    { name: "Cappuccino", price: "4,50 €", emoji: "☕" },
    { name: "Citronnade", price: "4,50 €", emoji: "🍋" },
    { name: "Thé Glacé", price: "4,00 €", emoji: "🧊" },
    { name: "Bière 50cl", price: "7,00 €", emoji: "🍺", badge: "Top" },
    { name: "Soda canette", price: "3,50 €", emoji: "🥤" },
  ],
  snacks: [
    { name: "Hot-dog Classic", price: "8,00 €", emoji: "🌭", badge: "Top" },
    { name: "Sandwich Jambon", price: "5,50 €", emoji: "🥪" },
    { name: "Sandwich Fermier", price: "9,50 €", emoji: "🥖" },
    { name: "Cookie Noisette", price: "2,80 €", emoji: "🍪" },
    { name: "Muffin Myrtille", price: "3,50 €", emoji: "🧁" },
    { name: "Wrap Végé", price: "6,00 €", emoji: "🌯" },
  ],
  vins: [
    { name: "Verre Rouge", price: "5,50 €", emoji: "🍷" },
    { name: "Verre Blanc", price: "5,50 €", emoji: "🥂" },
    { name: "Coupe Champagne", price: "9,00 €", emoji: "🍾", badge: "Top" },
    { name: "Cocktail Maison", price: "9,50 €", emoji: "🍹" },
    { name: "Kir Royal", price: "8,00 €", emoji: "🥂" },
    { name: "Spritz", price: "8,50 €", emoji: "🍊" },
  ],
};

const FAVORITES: AppProduct[] = [
  { name: "Espresso", price: "3,50 €", emoji: "☕" },
  { name: "Hot-dog", price: "8,00 €", emoji: "🌭" },
  { name: "Menu Théâtre", price: "14,50 €", emoji: "🎭" },
  { name: "Bière", price: "7,00 €", emoji: "🍺" },
];

export function AppPosShowcase({
  className,
  category = "boissons",
  tableLabel = "Comptoir",
  cart,
  total = "42,50 €",
  subtotal = "42,50 €",
  discount,
  compact = false,
}: {
  className?: string;
  category?: "boissons" | "snacks" | "vins";
  tableLabel?: string;
  cart?: AppCartLine[];
  total?: string;
  subtotal?: string;
  discount?: { type: "€" | "%"; value: string };
  compact?: boolean;
}) {
  const lines: AppCartLine[] =
    cart ??
    [
      { qty: 2, name: "Espresso", price: "7,00 €" },
      { qty: 1, name: "Hot-dog Classic", price: "16,00 €", struck: "8,00 €" },
      { qty: 2, name: "Bière 50cl", offered: 1, price: "14,00 €", struck: "14,00 €" },
      { qty: 1, name: "Coupe Champagne", price: "9,00 €" },
    ];

  const tabs = ["Tout", "Boissons", "Snacks", "Vins", "Menus"];
  const activeTab = category === "snacks" ? 2 : category === "vins" ? 3 : 1;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-shell border border-[#D5CEBD] bg-[#EDE7DA] p-2.5 shadow-lift sm:p-3",
        className,
      )}
    >
      {/* Barre d'en-tête de l'app */}
      <div className="flex items-center gap-2 rounded-[0.75rem] border border-[#D5CEBD] bg-[#F9F3E8] px-2.5 py-2">
        <span className="inline-flex items-center gap-1.5 rounded-[0.5rem] bg-[#1E3D2A] px-2 py-1 text-[0.5625rem] font-bold text-[#F8F4EE]">
          {tableLabel}
        </span>
        <span className="hidden items-center gap-1 rounded-[0.5rem] bg-[#E6DFCF] px-2 py-1 text-[0.5625rem] font-semibold text-[#6B5F52] sm:inline-flex">
          Mode Normal
        </span>
        <span className="ml-auto inline-flex items-center gap-1 rounded-pill bg-[#E6DFCF] px-2 py-1 text-[0.5rem] font-bold text-[#6B5F52]">
          <span className="size-1.5 rounded-full bg-[#27ae60]" />
          En ligne
        </span>
        <span className="grid size-6 place-items-center rounded-full bg-[#1E3D2A] text-[0.5rem] font-bold text-[#F8F4EE]">
          MB
        </span>
      </div>

      <div className={cn("mt-2.5 grid gap-2.5", compact ? "" : "lg:grid-cols-[1.55fr_1fr]")}>
        {/* Catalogue */}
        <div className="rounded-[0.875rem] border border-[#D5CEBD] bg-[#F9F3E8]/60 p-2.5">
          <div className="flex items-center justify-between">
            <p className="text-[0.5625rem] font-bold tracking-wide text-[#6B5F52] uppercase">
              Meilleures ventes
            </p>
            <span className="text-[0.5rem] font-semibold text-[#6B5F52]/70">4 favoris</span>
          </div>
          <AppFavorites products={FAVORITES} />

          <div className="mt-2.5">
            <AppCategoryTabs items={tabs} active={activeTab} />
          </div>

          <div className="mt-2.5">
            <AppProductGrid products={CATALOG[category]} columns={3} />
          </div>
        </div>

        {/* Panier */}
        <div className="flex flex-col gap-2">
          <AppCart
            lines={lines}
            subtotal={subtotal}
            total={total}
            discount={discount}
            className="flex-1"
          />
          <div className="flex items-center justify-between rounded-[0.625rem] border border-[#D5CEBD]/70 bg-[#E6DFCF]/60 px-2.5 py-1.5">
            <span className="inline-flex items-center gap-1 text-[0.5rem] font-bold text-[#1E3D2A]">
              <span className="size-1.5 rounded-full bg-[#27ae60]" />
              CashPad · Caisse C-042
            </span>
            <span className="text-[0.5rem] font-medium text-[#6B5F52]">art. 88 CGI</span>
          </div>
        </div>
      </div>
    </div>
  );
}
