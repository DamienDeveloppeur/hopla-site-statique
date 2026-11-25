import type { Metadata } from "next";
import { site } from "@/lib/design";
import { PageHero } from "@/components/layout/PageHero";
import { FeatureBand } from "@/components/layout/FeatureBand";
import { ValueGrid, type ValueCard } from "@/components/layout/ValueGrid";
import { PageCta } from "@/components/layout/PageCta";
import { FaqBlock } from "@/components/layout/FaqBlock";
import { AppBarChart, AppKpiRow } from "@/components/mockups/app-ui";
import {
  AppHeatmap,
  AppInsights,
  AppRetention,
  AppSegments,
} from "@/components/mockups/app-loyalty-ui";
import { Button } from "@/components/primitives/Button";
import { Calendar, Chart, Clock, Euro, Layers, Receipt, Store, Users } from "@/components/primitives/icons";

export const metadata: Metadata = {
  title: "Statistiques de fidélité",
  description:
    "Chiffre d'affaires des membres, segments, carte de chaleur, cohortes de rétention et associations de produits : comprenez vos clients avec les statistiques Hopla-pad.",
};

const features: ValueCard[] = [
  {
    icon: <Euro className="size-5" />,
    tone: "blush",
    title: "Ce que valent vos membres",
    description:
      "Part du chiffre d'affaires réalisée avec une carte, panier moyen des membres et des clients sans carte, tickets identifiés.",
    meta: "30 j · 90 j · 12 mois",
  },
  {
    icon: <Users className="size-5" />,
    tone: "lilac",
    title: "Qui est actif, qui s'éloigne",
    description:
      "Membres actifs, nouveaux inscrits et membres en retard sur leur propre rythme de visite : vous savez qui relancer.",
    meta: "Rythme individuel",
  },
  {
    icon: <Layers className="size-5" />,
    tone: "mint",
    title: "Segments RFM",
    description:
      "Récence, fréquence et ancienneté classent vos clients en champions, fidèles, prometteurs, à réveiller ou perdus.",
    meta: "CA par segment",
  },
  {
    icon: <Clock className="size-5" />,
    tone: "sand",
    title: "Carte de chaleur",
    description:
      "Visites des membres par jour de la semaine et par créneau : matin, midi, après-midi, soir. Idéal pour caler vos offres.",
    meta: "7 jours × 4 créneaux",
  },
  {
    icon: <Store className="size-5" />,
    tone: "blush",
    title: "Comptoir, table ou Hopla",
    description:
      "Voyez par quel canal vos membres commandent : au comptoir, à table ou depuis leur téléphone avec Hopla.",
    meta: "3 canaux",
  },
  {
    icon: <Receipt className="size-5" />,
    tone: "lilac",
    title: "Produits qui font revenir",
    description:
      "Les articles des tickets membres, ceux de la première visite et les produits souvent achetés ensemble.",
    meta: "Paires fréquentes",
  },
];

export default function StatistiquesFidelitePage() {
  return (
    <>
      <PageHero
        breadcrumb={["Accueil", "Marketing", "Statistiques"]}
        eyebrow="Études clients"
        title="Des chiffres qui disent quoi faire demain."
        description="Hopla-pad analyse chaque vente rattachée à une carte et traduit les chiffres en constats clairs. Pas d'export à retraiter, pas de tableur : l'étude est déjà faite."
        tone="mint"
        actions={
          <>
            <Button href={site.demoHref} size="lg" withChip>
              Obtenir une démo
            </Button>
            <Button href="/fidelite" size="lg" variant="outline" withChip>
              Voir la fidélité
            </Button>
          </>
        }
      >
        <div className="mx-auto grid max-w-[58rem] gap-3 sm:grid-cols-2">
          <div className="grid gap-3 rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
            <AppKpiRow
              items={[
                { label: "CA membres", value: "41 %", delta: "6 pts" },
                { label: "Panier moyen", value: "18,40 €", delta: "31 %" },
                { label: "Actifs", value: "228", delta: "14" },
              ]}
            />
            <AppBarChart values={[42, 55, 48, 63, 71, 66, 84]} labels={["L", "M", "M", "J", "V", "S", "D"]} />
          </div>
          <div className="grid gap-3 rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
            <AppSegments />
            <AppInsights />
          </div>
        </div>
      </PageHero>

      <ValueGrid
        eyebrow="Les indicateurs"
        title="Huit familles de chiffres, calculées pour vous."
        description="Les statistiques couvrent toutes les ventes rattachées à une carte : comptoir, tables et Hopla, avoirs déduits."
        cards={features}
      />

      <FeatureBand
        eyebrow="Segments"
        title="Sachez qui chouchouter, qui réveiller, qui laisser partir."
        description="Chaque client est placé dans un segment selon sa dernière visite, sa fréquence sur douze mois et son ancienneté. Vous voyez ce que chaque groupe rapporte."
        bullets={[
          {
            title: "Du segment à l'action",
            description:
              "Les clients « à réveiller » deviennent en un clic l'audience d'une campagne de relance.",
          },
          {
            title: "Chiffre d'affaires par segment",
            description: "Vos champions pèsent-ils 10 % ou 40 % de vos ventes ? La réponse est sur l'écran.",
          },
          {
            title: "Membres en retard",
            description:
              "Un client qui venait chaque semaine et disparaît depuis deux fois son rythme habituel est signalé.",
          },
        ]}
        actions={
          <Button href="/marketing" size="md" variant="outline" withChip>
            Lancer une campagne
          </Button>
        }
      >
        <div className="grid gap-3">
          <div className="rounded-shell bg-white p-3 shadow-card ring-1 ring-line">
            <AppSegments />
          </div>
          <div className="rounded-shell bg-white p-3 shadow-card ring-1 ring-line">
            <AppInsights />
          </div>
        </div>
      </FeatureBand>

      <FeatureBand
        media="left"
        eyebrow="Fréquentation"
        title="Quand vos meilleurs clients viennent vraiment."
        description="La carte de chaleur croise jour et créneau. Vous repérez les creux à animer et les pics à protéger."
        bullets={[
          {
            title: "Quatre créneaux",
            description: "Matin avant 11 h, midi de 11 h à 14 h, après-midi de 14 h à 18 h, soir à partir de 18 h.",
          },
          {
            title: "Heure de Paris",
            description: "Les horaires suivent le fuseau de votre établissement, y compris au changement d'heure.",
          },
          {
            title: "Des offres au bon moment",
            description: "Un happy hour le mardi après-midi ? La carte de chaleur dit si le besoin existe.",
          },
        ]}
      >
        <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
          <AppHeatmap />
        </div>
      </FeatureBand>

      <FeatureBand
        eyebrow="Rétention"
        title="Vos nouveaux clients restent-ils ?"
        description="Les cohortes suivent chaque mois d'inscription : quelle part des nouveaux membres revient un, deux, trois mois plus tard."
        bullets={[
          {
            title: "Lecture immédiate",
            description: "Plus la case est foncée, plus la rétention est forte. Les mois en cours restent vides tant qu'ils ne sont pas terminés.",
          },
          {
            title: "Mesurez l'effet d'une action",
            description: "Une nouvelle offre de bienvenue ? Comparez la cohorte avant et après son lancement.",
          },
          {
            title: "Six derniers mois",
            description: "Une fenêtre suffisante pour voir une tendance, assez courte pour rester lisible.",
          },
        ]}
      >
        <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
          <AppRetention />
        </div>
      </FeatureBand>

      <ValueGrid
        eyebrow="Au quotidien"
        title="Des constats rédigés, pas seulement des graphiques."
        columns={3}
        cards={[
          {
            icon: <Chart className="size-5" />,
            tone: "blush",
            title: "« À retenir »",
            description:
              "Hopla-pad rédige à partir de vos chiffres les trois ou quatre choses à savoir cette semaine, avec l'action associée.",
          },
          {
            icon: <Calendar className="size-5" />,
            tone: "mint",
            title: "Trois périodes",
            description: "30 jours pour réagir, 90 jours pour comprendre, 12 mois pour décider. Un sélecteur suffit.",
          },
          {
            icon: <Euro className="size-5" />,
            tone: "sand",
            title: "Coût des récompenses",
            description:
              "Points gagnés et utilisés, remises accordées, chiffre d'affaires des ventes avec récompense : le programme rembourse-t-il ses frais ?",
          },
        ]}
      />

      <FaqBlock
        eyebrow="Statistiques"
        title="Les questions sur les chiffres."
        items={[
          {
            q: "D'où viennent les chiffres ?",
            a: "De toutes les ventes rattachées à une carte de fidélité : caisses, tables et Hopla. Les avoirs sont déduits, et les ventes Hopla non payées sont exclues.",
          },
          {
            q: "Les statistiques sont-elles en temps réel ?",
            a: "Elles sont recalculées à la demande et conservées quelques minutes. Pour une décision de gestion, c'est largement suffisant.",
          },
          {
            q: "Que faut-il pour avoir des segments utiles ?",
            a: "Quelques semaines d'inscriptions en caisse. Certains indicateurs, comme le rythme de visite, demandent au moins trois visites par client.",
          },
          {
            q: "Qui a accès aux statistiques ?",
            a: "Le gérant seulement. Les équipes de caisse voient la carte du client en cours, pas les analyses.",
          },
        ]}
      />

      <PageCta
        title="Arrêtez de deviner, commencez à décider."
        description="On vous montre vos propres chiffres lors d'une démonstration de 20 minutes."
        bullets={["Études incluses", "Aucun export à retraiter", "Réservé au gérant"]}
      />
    </>
  );
}
