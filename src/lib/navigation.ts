import { site } from "@/lib/design";

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = NavLink & {
  children?: NavLink[];
};

/**
 * Navigation principale, calquée sur le menu réel de l'application
 * (Caisse, Hopla, Fidélité, Marketing, Service à table, Administration, Stocks, Bilan & Export,
 * Statistiques, Conformité art. 88 CGI, Paiement, Terminal SumUp).
 */
export const mainNav: NavItem[] = [
  {
    label: "La caisse",
    href: "/la-caisse",
    children: [
      {
        label: "L'écran de caisse",
        href: "/la-caisse",
        description: "Grille produits, favoris, panier, encaissement",
      },
      {
        label: "Service à table",
        href: "/service-a-table",
        description: "Une addition par table, le comptoir à côté",
      },
      {
        label: "Catalogue & menus",
        href: "/catalogue",
        description: "Produits, catégories, menus composés, événements",
      },
      {
        label: "Stocks",
        href: "/fonctionnalites/stocks",
        description: "Ingrédients, recettes et seuils d'alerte",
      },
      {
        label: "Fonctionne hors ligne",
        href: "/fonctionnalites/hors-ligne",
        description: "La caisse continue, la synchro reprend après",
      },
      {
        label: "Le bilan",
        href: "/bilan",
        description: "Bilan, exports CSV, statistiques",
      },
    ],
  },
  {
    label: "Hopla",
    href: "/hopla",
    children: [
      {
        label: "Commande et paiement par QR",
        href: "/hopla",
        description: "Vos clients commandent et paient depuis leur téléphone",
      },
      {
        label: "Service à table",
        href: "/service-a-table",
        description: "Le plan de salle côté équipe",
      },
    ],
  },
  {
    label: "Fidélité",
    href: "/fidelite",
    children: [
      {
        label: "Carte de fidélité",
        href: "/fidelite",
        description: "Points ou tampons, récompenses, statuts, parrainage",
      },
      {
        label: "Marketing client",
        href: "/marketing",
        description: "Campagnes SMS et e-mail, relances, avis Google",
      },
      {
        label: "Statistiques et études",
        href: "/marketing/statistiques",
        description: "Segments, cohortes, carte de chaleur",
      },
    ],
  },
  {
    label: "Paiement",
    href: "/paiement",
    children: [
      {
        label: "Encaissement",
        href: "/paiement",
        description: "Carte, espèces, remises, unités offertes",
      },
      {
        label: "Terminal SumUp",
        href: "/terminal-sumup",
        description: "SumUp Solo Lite en Bluetooth",
      },
    ],
  },
  {
    label: "Conformité",
    href: "/conformite",
    children: [
      {
        label: "Art. 88 CGI",
        href: "/conformite",
        description: "Scellement SHA-256, inaltérabilité, archives",
      },
      {
        label: "Clôtures (Z)",
        href: "/conformite/clotures",
        description: "Z jour, mois et exercice, total perpétuel",
      },
      {
        label: "Avoirs & annulations",
        href: "/conformite/avoirs",
        description: "Corriger une vente sans la modifier",
      },
      {
        label: "Contrôle fiscal",
        href: "/conformite#controle-fiscal",
        description: "Le journal que l'administration consulte",
      },
    ],
  },
  { label: "Tarifs", href: "/tarifs" },
  { label: "Avis", href: "/avis" },
];

export const mobileActions = {
  demo: { label: "Obtenir une démo", href: site.demoHref },
  login: { label: "Me connecter", href: site.loginHref },
};

export const footerProductLinks: NavLink[] = [
  { label: "L'écran de caisse", href: "/la-caisse" },
  { label: "Service à table", href: "/service-a-table" },
  { label: "Catalogue & menus", href: "/catalogue" },
  { label: "Stocks", href: "/fonctionnalites/stocks" },
  { label: "Le bilan", href: "/bilan" },
  { label: "Hopla : commande par QR", href: "/hopla" },
  { label: "Carte de fidélité", href: "/fidelite" },
  { label: "Marketing client", href: "/marketing" },
  { label: "Statistiques de fidélité", href: "/marketing/statistiques" },
  { label: "Toutes les fonctionnalités", href: "/fonctionnalites" },
];

export const footerComplianceLinks: NavLink[] = [
  { label: "Art. 88 CGI", href: "/conformite" },
  { label: "Clôtures (Z)", href: "/conformite/clotures" },
  { label: "Avoirs & annulations", href: "/conformite/avoirs" },
  { label: "Terminal SumUp", href: "/terminal-sumup" },
  { label: "Hors ligne & synchro", href: "/fonctionnalites/hors-ligne" },
  { label: "Tarifs", href: "/tarifs" },
];
