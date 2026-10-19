import type { Metadata } from "next";
import { site } from "@/lib/design";
import { PageHero } from "@/components/layout/PageHero";
import { FeatureBand } from "@/components/layout/FeatureBand";
import { ValueGrid, type ValueCard } from "@/components/layout/ValueGrid";
import { PageCta } from "@/components/layout/PageCta";
import { FaqBlock } from "@/components/layout/FaqBlock";
import { AppScreen, AppKpiRow, AppBarChart, AppVatBreakdown, AppCart } from "@/components/mockups/app-ui";
import { Button } from "@/components/primitives/Button";
import { Pill } from "@/components/primitives/Pill";
import { ArrowUpRight, Calendar, Check, Chart, Download, Euro, Receipt, Search } from "@/components/primitives/icons";

export const metadata: Metadata = {
  title: "Bilan & export",
  description:
    "Chiffre d'affaires, panier moyen, top produits, TVA collectée et export CSV : le bilan de caisse qui répond aux questions du comptable comme à celles du patron.",
};

const cards: ValueCard[] = [
  {
    icon: <Euro className="size-5" />,
    tone: "mint",
    title: "Chiffre d'affaires",
    description:
      "Le C.A. total de la période, avec le brut et le net côte à côte dès qu'une remise a été appliquée.",
    meta: "Brut → net",
  },
  {
    icon: <Receipt className="size-5" />,
    tone: "lilac",
    title: "Panier moyen",
    description:
      "Nombre de ventes, nombre d'articles et panier moyen : trois chiffres qui disent tout d'un service.",
    meta: "Par période",
  },
  {
    icon: <Chart className="size-5" />,
    tone: "blush",
    title: "Top produits & catégories",
    description:
      "Les meilleures ventes par quantité et par chiffre d'affaires, classées automatiquement.",
    meta: "Classement auto",
  },
  {
    icon: <Calendar className="size-5" />,
    tone: "sky",
    title: "Évolution par heure",
    description:
      "Le chiffre d'affaires heure par heure : vous voyez enfin où se situe le vrai coup de feu.",
    meta: "Courbe horaire",
  },
  {
    icon: <Search className="size-5" />,
    tone: "sand",
    title: "Comparaison de périodes",
    description:
      "Deux événements, deux périodes, côte à côte : C.A., ventes, panier moyen, CB, espèces et remises.",
    meta: "Mode comparaison",
  },
  {
    icon: <Download className="size-5" />,
    tone: "mint",
    title: "Export CSV",
    description:
      "Un fichier propre, avec les remises, les unités offertes et le détail des lignes, prêt pour le comptable.",
    meta: "CSV horodaté",
  },
];

export default function BilanPage() {
  return (
    <>
      <PageHero
        breadcrumb={["Accueil", "La caisse", "Le bilan"]}
        eyebrow="Bilan & export"
        title="Le service est fini. Les chiffres sont déjà là."
        description="Chaque vente encaissée alimente un bilan lisible : chiffre d'affaires, panier moyen, meilleures ventes, répartition carte / espèces, TVA collectée. Sans tableur, sans ressaisie."
        tone="mint"
        actions={
          <>
            <Button href={site.demoHref} size="lg" withChip>
              Obtenir une démo
            </Button>
            <Button href="/conformite" size="lg" variant="outline" withChip>
              Voir la conformité
            </Button>
          </>
        }
      >
        <div className="mx-auto max-w-[52rem]">
          <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line sm:p-4">
            <AppScreen title="Mon Bistro" subtitle="Rapport · Bilan & Export" tab="Bilan">
              <div className="flex items-center justify-between">
                <p className="text-[0.625rem] font-bold tracking-wide text-[#6B5F52] uppercase">
                  Vue d'ensemble
                </p>
                <Pill tone="mint" size="sm">
                  Ce mois
                </Pill>
              </div>
              <AppKpiRow
                className="mt-2"
                items={[
                  { label: "C.A. total", value: "24 817 €", delta: "+18 %" },
                  { label: "Panier moy.", value: "38,60 €", delta: "+6 %" },
                  { label: "Ventes", value: "643", delta: "+92" },
                ]}
              />
              <div className="mt-2">
                <AppBarChart
                  values={[42, 56, 48, 63, 51, 74, 59, 82, 68, 76, 94, 71]}
                  labels={["J1", "J5", "J10", "J15", "J20", "J25", "J30"]}
                />
              </div>
              <div className="mt-2">
                <AppVatBreakdown
                  rows={[
                    { rate: "20 %", ht: "12 480", vat: "2 496", ttc: "14 976" },
                    { rate: "10 %", ht: "8 132", vat: "813", ttc: "8 945" },
                    { rate: "5,5 %", ht: "849", vat: "47", ttc: "896" },
                  ]}
                />
              </div>
            </AppScreen>
          </div>
        </div>
      </PageHero>

      <FeatureBand
        eyebrow="Ce que le bilan répond"
        title="Trois questions, trois chiffres."
        description="Combien j'ai encaissé, combien je vends par client, et qu'est-ce qui part le plus vite ? Le bilan répond sans qu'on ait à construire de tableau croisé."
        bullets={[
          {
            title: "Le brut et le net, pas l'un sans l'autre",
            description:
              "Dès qu'une remise est appliquée, les deux montants s'affichent : vous savez ce que la remise a réellement coûté.",
          },
          {
            title: "Carte et espèces séparés",
            description:
              "La répartition des paiements par mode est consolidée par période — et reprise à l'identique dans les clôtures.",
          },
          {
            title: "La TVA déjà ventilée",
            description:
              "La ventilation HT / TVA / TTC par taux est calculée sur les ventes de la période, avoirs déduits.",
          },
        ]}
        media="left"
      >
        <div className="grid gap-3">
          <AppKpiRow
            items={[
              { label: "C.A. total", value: "24 817 €" },
              { label: "Articles", value: "1 284" },
              { label: "CA/jour", value: "827 €" },
            ]}
          />
          <div className="rounded-shell bg-white p-3 shadow-card ring-1 ring-line">
            <AppScreen title="Mon Bistro" subtitle="Journal des ventes · 14 mars" compact>
              <div className="space-y-1.5">
                {[
                  { time: "20:14", label: "Table 4", mode: "Carte", amount: "50,50 €" },
                  { time: "20:31", label: "Comptoir", mode: "Espèces", amount: "12,00 €" },
                  { time: "21:02", label: "Table 7", mode: "Carte", amount: "86,00 €" },
                  { time: "21:47", label: "Avoir", mode: "Carte", amount: "−14,50 €" },
                ].map((row) => (
                  <div
                    key={row.time}
                    className="flex items-center gap-2 rounded-[0.625rem] border border-[#D5CEBD] bg-[#F9F3E8] px-2.5 py-2"
                  >
                    <span className="font-mono text-[0.5625rem] text-[#6B5F52]">{row.time}</span>
                    <span className="flex-1 text-[0.625rem] font-bold text-[#262218]">{row.label}</span>
                    <span className="rounded-pill bg-[#E6DFCF] px-1.5 py-0.5 text-[0.5rem] font-bold text-[#6B5F52]">
                      {row.mode}
                    </span>
                    <span
                      className={
                        row.amount.startsWith("−")
                          ? "text-[0.625rem] font-extrabold text-[#C23030]"
                          : "text-[0.625rem] font-extrabold text-[#262218]"
                      }
                    >
                      {row.amount}
                    </span>
                  </div>
                ))}
              </div>
            </AppScreen>
          </div>
        </div>
      </FeatureBand>

      <FeatureBand
        eyebrow="Export"
        title="Le CSV que votre comptable ne rappellera pas."
        description="Une ligne par article, avec la date, l'heure, l'événement, le mode de paiement, la remise, les unités offertes et le total de ligne. Le fichier se télécharge depuis le navigateur ou se partage depuis l'appareil."
        bullets={[
          {
            title: "Colonnes explicites",
            description:
              "Date, heure, événement, paiement, remise, avant réduction, total : rien à deviner, rien à recalculer.",
          },
          {
            title: "Historique des exports",
            description: "Chaque export généré est conservé, avec sa période et son horodatage, prêt à être retéléchargé.",
          },
          {
            title: "Période maîtrisée",
            description: "Filtres par période, par événement et par catégorie, avec un calendrier mensuel.",
          },
        ]}
        actions={
          <Button href="/conformite" size="md" variant="outline" withChip>
            Voir l'archive fiscale
          </Button>
        }
      >
        <div className="rounded-shell bg-white p-4 shadow-lift ring-1 ring-line">
          <div className="flex items-center justify-between">
            <p className="text-[0.625rem] font-bold tracking-wide text-[#6B5F52] uppercase">
              journal-2026-03.csv
            </p>
            <span className="inline-flex items-center gap-1 rounded-pill bg-[#27ae60]/15 px-2 py-1 text-[0.5rem] font-bold text-[#1E3D2A]">
              <Check className="size-2.5" />
              Généré
            </span>
          </div>
          <div className="mt-2 overflow-hidden rounded-[0.625rem] border border-[#D5CEBD]">
            <div className="grid grid-cols-4 gap-1 bg-[#E6DFCF] px-2 py-1.5 text-[0.4375rem] font-bold text-[#6B5F52] uppercase">
              <span>Date</span>
              <span>Produit</span>
              <span>Paie.</span>
              <span className="text-right">Total</span>
            </div>
            {[
              ["14/03 20:14", "2× Espresso", "Carte", "7,00 €"],
              ["14/03 20:14", "1× Hot-dog", "Carte", "8,00 €"],
              ["14/03 20:31", "1× Bière 50cl", "Espèces", "7,00 €"],
              ["14/03 21:47", "Avoir n°41", "Carte", "−14,50 €"],
            ].map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-4 gap-1 border-t border-[#D5CEBD]/50 px-2 py-1.5 text-[0.5rem]"
              >
                <span className="font-mono text-[#6B5F52]">{row[0]}</span>
                <span className="font-semibold text-[#262218]">{row[1]}</span>
                <span className="text-[#6B5F52]">{row[2]}</span>
                <span className="text-right font-bold tabular-nums text-[#262218]">{row[3]}</span>
              </div>
            ))}
          </div>
        </div>
      </FeatureBand>

      <ValueGrid
        eyebrow="Dans le bilan"
        title="Six indicateurs, aucune feuille de calcul."
        description="Tout est calculé au moment où vous ouvrez l'écran, à partir des ventes enregistrées sur l'appareil."
        cards={cards}
      />

      <FaqBlock
        eyebrow="Bilan & export"
        title="Les questions du comptable et du patron."
        items={[
          {
            q: "Le bilan inclut-il les ventes hors ligne ?",
            a: "Oui. Les ventes sont enregistrées localement en premier : le bilan lit l'historique complet de l'appareil, que la synchronisation serveur ait eu lieu ou non.",
          },
          {
            q: "Comment sont traitées les remises dans les totaux ?",
            a: "Le C.A. affiche le brut et le net. Les remises apparaissent en négatif, avec leur montant et leur nombre. La TVA est calculée après répartition des remises au prorata des lignes.",
          },
          {
            q: "Les avoirs sont-ils déduits ?",
            a: "Oui. Les avoirs de la période sont déduits du chiffre d'affaires et portés en ligne séparée dans le journal, avec la référence de la vente d'origine.",
          },
          {
            q: "Peut-on comparer deux périodes ?",
            a: "Le mode Comparaison confronte deux événements ou deux périodes : C.A., ventes, panier moyen, part carte, part espèces et remises, avec les graphiques côte à côte.",
          },
        ]}
      />

      <PageCta
        title="Vos chiffres, sans tableur."
        description="On vous montre le bilan d'un vrai service de 120 couverts, puis on le branche sur vos données lors de la démonstration."
        bullets={["Export CSV", "TVA ventilée", "Avoirs déduits"]}
      />
    </>
  );
}
