import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { AppScreen, AppClosureCard, AppVatBreakdown } from "@/components/mockups/app-ui";
import { Calendar, Check, Chart, Clock, Lock, Seal } from "@/components/primitives/icons";

export const metadata: Metadata = {
  title: "Clôtures (Z)",
  description:
    "Clôture journalière, mensuelle et annuelle en cascade, total perpétuel non réinitialisable, ventilation TVA par taux et historique inaltérable : les Z de caisse, sans tableur.",
};

export default function CloturesPage() {
  return (
    <PageLayout
      breadcrumb={["Accueil", "Conformité", "Clôtures (Z)"]}
      eyebrow="Clôtures (Z)"
      title="La journée se ferme. Les totaux ne bougent plus."
      description="Un Z journalier fige la période en cours : ventes, espèces, carte, avoirs, total de la période et total perpétuel. Les ventes suivantes ouvrent une nouvelle période. Le mois et l'exercice s'agrègent en cascade, sans remise à zéro possible."
      tone="lilac"
      actions={{ primary: "Obtenir une démo", secondary: "Voir les avoirs", secondaryHref: "/conformite/avoirs" }}
      heroMedia={
        <div className="mx-auto grid max-w-[54rem] gap-3 sm:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
            <AppClosureCard
              reference="Z-2026-0142"
              total="2 847,50 €"
              payments={[
                { label: "Ventes", value: "118" },
                { label: "Espèces", value: "612,50 €" },
                { label: "Carte (CB)", value: "2 235,00 €" },
                { label: "Avoirs (2)", value: "− 38,00 €" },
                { label: "Total de la période", value: "2 809,50 €" },
                { label: "Total perpétuel", value: "41 208,50 €" },
              ]}
            />
          </div>
          <div className="space-y-3">
            <div className="rounded-shell bg-white p-3 shadow-card ring-1 ring-line">
              <p className="text-[0.625rem] font-bold tracking-wide text-[#6B5F52] uppercase">
                Période ouverte depuis
              </p>
              <p className="mt-1 text-[0.8125rem] font-extrabold text-[#262218]">
                Sam. 14 mars 2026 · 04:00
              </p>
              <div className="mt-2.5 space-y-1.5">
                <div className="inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-[0.625rem] bg-[#1E3D2A] text-[0.625rem] font-bold text-[#F8F4EE]">
                  <Lock className="size-3" />
                  Clôturer la journée
                </div>
                <div className="inline-flex h-8 w-full items-center justify-center rounded-[0.625rem] border border-[#C23030]/40 bg-[#C23030]/8 text-[0.5625rem] font-bold text-[#C23030]">
                  Confirmer la clôture (2 809,50 €)
                </div>
              </div>
            </div>
            <div className="rounded-shell bg-white p-3 shadow-card ring-1 ring-line">
              <AppVatBreakdown
                rows={[
                  { rate: "20 %", ht: "1 482,00", vat: "296,40", ttc: "1 778,40" },
                  { rate: "10 %", ht: "936,00", vat: "93,60", ttc: "1 029,60" },
                  { rate: "5,5 %", ht: "1,42", vat: "0,08", ttc: "1,50" },
                ]}
              />
            </div>
          </div>
        </div>
      }
      band={{
        eyebrow: "En cascade",
        title: "Trois niveaux, un total qui ne redescend jamais.",
        description:
          "Le Z du jour agrège la journée. Le Z mensuel agrège les jours du mois. Le Z annuel agrège les mois de l'exercice. Chaque niveau est bloqué tant que le niveau inférieur n'est pas entièrement clôturé — impossible de sauter une journée pour arrondir un mois.",
        bullets: [
          {
            title: "Total perpétuel",
            description:
              "Un cumul qui ne se réinitialise jamais, même après une clôture annuelle. C'est le point d'ancrage de tout le contrôle.",
          },
          {
            title: "Ventilation TVA",
            description:
              "Chaque clôture porte la TVA par taux (HT, TVA, TTC), avoirs déduits et remises réparties au prorata des lignes.",
          },
          {
            title: "État d'envoi",
            description:
              "Chaque Z indique s'il est en attente de scellement, en attente d'envoi, reçu sans écart, reçu avec écart ou refusé.",
          },
        ],
        media: "left",
        mediaNode: (
          <AppScreen title="Mon Bistro" subtitle="Historique des clôtures" compact>
            <div className="space-y-1.5">
              {[
                { badge: "Z jour n°142", label: "Journée du 14/03/2026", amount: "2 809,50 €" },
                { badge: "Z jour n°141", label: "Journée du 13/03/2026", amount: "1 964,20 €" },
                { badge: "Z mensuel n°4", label: "Février 2026", amount: "48 112,00 €" },
                { badge: "Z annuel n°1", label: "Exercice 2025", amount: "512 480,00 €" },
              ].map((row) => (
                <div
                  key={row.badge}
                  className="flex items-center gap-2 rounded-[0.625rem] border border-[#D5CEBD] bg-[#F9F3E8] px-2.5 py-2"
                >
                  <span className="rounded-pill bg-[#1E3D2A]/10 px-1.5 py-0.5 text-[0.4375rem] font-extrabold text-[#1E3D2A]">
                    {row.badge}
                  </span>
                  <span className="flex-1 text-[0.5625rem] font-semibold text-[#262218]">
                    {row.label}
                  </span>
                  <span className="text-[0.625rem] font-extrabold tabular-nums text-[#262218]">
                    {row.amount}
                  </span>
                </div>
              ))}
            </div>
          </AppScreen>
        ),
      }}
      cards={{
        eyebrow: "Dans les clôtures",
        title: "Ce qu'un Z doit contenir pour être opposable.",
        items: [
          {
            icon: <Calendar className="size-5" />,
            tone: "lilac",
            title: "Période bornée",
            description: "« Période ouverte depuis … » indique toujours la date de début de la période en cours.",
            meta: "Depuis la mise en service",
          },
          {
            icon: <Chart className="size-5" />,
            tone: "blush",
            title: "Six totaux",
            description: "Ventes, espèces, carte, avoirs, total de la période et total perpétuel.",
            meta: "6 KPI",
          },
          {
            icon: <Seal className="size-5" />,
            tone: "mint",
            title: "Scellée",
            description: "Chaque clôture reçoit son empreinte et son numéro de séquence dans la chaîne.",
            meta: "SHA-256",
          },
          {
            icon: <Clock className="size-5" />,
            tone: "sand",
            title: "Horodatée",
            description: "Date, heure et opérateur sont enregistrés et affichés dans l'historique.",
            meta: "À la seconde",
          },
          {
            icon: <Check className="size-5" />,
            tone: "mint",
            title: "Recalculée par le serveur",
            description: "Le serveur rejoue la période et signale tout écart de total, de perpétuel ou de TVA.",
            meta: "Contre-vérifiée",
          },
          {
            icon: <Lock className="size-5" />,
            tone: "lilac",
            title: "Non modifiable",
            description: "Une clôture ne se supprime ni ne se modifie, à aucun niveau de la cascade.",
            meta: "Inaltérable",
          },
        ],
      }}
      steps={{
        eyebrow: "En pratique",
        title: "La clôture du soir, en un écran.",
        steps: [
          {
            title: "Ouvrir « Clôtures (Z) »",
            description: "Le menu de l'application affiche la clôture en cours avec la période ouverte.",
          },
          {
            title: "Vérifier les totaux",
            description: "Ventes, espèces, carte, avoirs et total perpétuel : tout est calculé, rien à saisir.",
          },
          {
            title: "Confirmer en deux temps",
            description:
              "« Clôturer la journée » puis « Confirmer la clôture (X €) » : la double confirmation évite un Z lancé par erreur.",
          },
          {
            title: "Suivre l'envoi",
            description:
              "La clôture apparaît dans l'historique, avec son état : en attente, reçue sans écart ou avec écart signalé.",
          },
        ],
        footnote:
          "Un bandeau rouge s'affiche en caisse dès qu'une clôture est en retard — journée, mois ou exercice. Le bouton « Clôturer » y mène directement.",
      }}
      faq={{
        items: [
          {
            q: "Peut-on clôturer plusieurs fois par jour ?",
            a: "Une clôture journalière fige la période en cours. Si vous rouvrez une vente après la clôture, elle ouvre la période suivante, avec son propre Z à venir.",
          },
          {
            q: "Le total perpétuel peut-il être remis à zéro ?",
            a: "Non. C'est précisément son intérêt : il cumule toutes les opérations depuis la mise en service et sert de point de contrôle indépendant des clôtures.",
          },
          {
            q: "Peut-on clôturer le mois avant la fin du mois ?",
            a: "Non. Le Z mensuel est bloqué tant que le mois n'est pas terminé et que toutes ses journées ne sont pas clôturées. Le Z annuel suit la même règle.",
          },
          {
            q: "Que faire si le serveur signale un écart ?",
            a: "L'écart est affiché sur la clôture et dans le contrôle fiscal, avec les totaux recalculés. La clôture n'est jamais modifiée : c'est le signalement qui fait foi.",
          },
        ],
      }}
      cta={{
        title: "Arrivez au contrôle avec une chaîne intacte.",
        description: "On vous montre une clôture réelle, son empreinte, et la vérification qui la valide côté serveur.",
        bullets: ["Z jour / mois / exercice", "Total perpétuel", "Contre-signature"],
      }}
    />
  );
}
