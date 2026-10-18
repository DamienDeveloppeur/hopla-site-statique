import { site } from "@/lib/design";

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = NavLink & {
  children?: NavLink[];
};

/** Arborescence de navigation principale (reprise de la structure de référence). */
export const mainNav: NavItem[] = [
  {
    label: "La caisse",
    href: "/la-caisse",
    children: [
      {
        label: "La caisse enregistreuse",
        href: "/la-caisse",
        description: "Prise de commande et encaissement sur iPad",
      },
      {
        label: "Paiement à table",
        href: "/paiement-a-table",
        description: "Encaissez directement auprés du client",
      },
      {
        label: "Click & Collect",
        href: "/click-and-collect",
        description: "Vos plats à emporter, sans attente",
      },
      {
        label: "Réservation en ligne",
        href: "/reservation",
        description: "Remplissez votre salle depuis votre site",
      },
      {
        label: "Menu digital",
        href: "/menu-digital",
        description: "Une carte toujours à jour, en QR code",
      },
      {
        label: "Le Reporting",
        href: "/reporting",
        description: "Pilotez votre activité en temps réel",
      },
    ],
  },
  {
    label: "Paiement",
    href: "/paiement",
    children: [
      {
        label: "Caisséo Pay+",
        href: "/paiement",
        description: "Le terminal connecté à votre caisse",
      },
      {
        label: "Nos TPE",
        href: "/nos-tpe",
        description: "Filaire ou sans fil, sans engagement",
      },
      {
        label: "Tap to Pay sur iPhone",
        href: "/tap-to-pay",
        description: "Encaissez avec un simple iPhone",
      },
      {
        label: "Avance de trésorerie",
        href: "/avance-de-tresorerie",
        description: "La trésorerie disponible sous 48 h",
      },
    ],
  },
  {
    label: "Fonctionnalités",
    href: "/fonctionnalites",
    children: [
      {
        label: "Toutes les fonctionnalités",
        href: "/fonctionnalites",
        description: "Le tour complet du logiciel",
      },
      {
        label: "Stocks & inventaire",
        href: "/fonctionnalites/stocks",
        description: "Ne plus jamais vendre un plat épuisé",
      },
      {
        label: "Comptabilité & TVA",
        href: "/fonctionnalites/comptabilite",
        description: "Export comptable et conformité",
      },
      {
        label: "Sans internet",
        href: "/fonctionnalites/hors-ligne",
        description: "Un réseau interne, toujours disponible",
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
