import { ValueGrid } from "@/components/layout/ValueGrid";
import { Chart, Phone, Star, Tag } from "@/components/primitives/icons";

/** Accueil : les trois nouveautés Hopla, fidélité et marketing. */
export function LoyaltyTeaser() {
  return (
    <ValueGrid
      eyebrow="Au-delà de la caisse"
      title="Faites revenir vos clients, sans changer d'outil."
      description="Commande par QR, carte de fidélité, campagnes et études clients : tout est dans Hopla-pad, et inclus dans l'abonnement."
      columns={4}
      cards={[
        {
          icon: <Phone className="size-5" />,
          tone: "blush",
          title: "Hopla",
          description: "Vos clients commandent et paient depuis leur téléphone, avec un QR par table ou par comptoir.",
          href: "/hopla",
          meta: "Commande par QR",
        },
        {
          icon: <Star className="size-5" />,
          tone: "lilac",
          title: "Carte de fidélité",
          description: "Points ou tampons, récompenses, statuts et parrainage, sans application à installer.",
          href: "/fidelite",
          meta: "Incluse",
        },
        {
          icon: <Tag className="size-5" />,
          tone: "sand",
          title: "Marketing client",
          description: "Campagnes SMS et e-mail, relances automatiques et avis Google, avec les règles légales appliquées.",
          href: "/marketing",
          meta: "SMS · e-mail",
        },
        {
          icon: <Chart className="size-5" />,
          tone: "mint",
          title: "Études clients",
          description: "Segments, cohortes, carte de chaleur : des constats clairs plutôt que des tableurs.",
          href: "/marketing/statistiques",
          meta: "Pour le gérant",
        },
      ]}
    />
  );
}
