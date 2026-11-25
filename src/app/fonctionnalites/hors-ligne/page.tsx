import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { AppScreen } from "@/components/mockups/app-ui";
import { Check, Clock, Lock, Refresh, Wifi } from "@/components/primitives/icons";

export const metadata: Metadata = {
  title: "Fonctionne hors ligne",
  description:
    "La caisse enregistre tout en local et se synchronise toutes les deux minutes, au retour du réseau ou au retour au premier plan. Aucune opération perdue, aucun service interrompu.",
};

export default function HorsLignePage() {
  return (
    <PageLayout
      breadcrumb={["Accueil", "Fonctionnalités", "Hors ligne"]}
      eyebrow="Hors ligne & synchronisation"
      title="Le réseau tombe. La caisse ne tombe pas."
      description="CashPad n'est pas une application qui a besoin d'internet : c'est une caisse qui fonctionne d'abord, et qui se synchronise ensuite. Le samedi soir, votre service ne dépend pas de la box du comptoir."
      tone="cloud"
      actions={{ primary: "Obtenir une démo", secondary: "Voir la conformité", secondaryHref: "/conformite" }}
      heroMedia={
        <div className="mx-auto max-w-[46rem]">
          <div className="rounded-shell bg-white p-4 shadow-lift ring-1 ring-line">
            <AppScreen title="Mon Bistro" subtitle="Caisse · état de la connexion" status="local" tab="Caisse">
              <div className="flex items-center gap-2 rounded-[0.75rem] border border-[#C27050]/40 bg-[#C27050]/10 px-3 py-2.5">
                <span className="size-2 rounded-full bg-[#c23030]" />
                <p className="flex-1 text-[0.6875rem] font-bold text-[#262218]">
                  Mode local · 7 ventes en file
                </p>
                <span className="rounded-pill bg-[#F9F3E8] px-2 py-0.5 text-[0.5rem] font-bold text-[#6B5F52]">
                  En attente
                </span>
              </div>

              <div className="mt-2 space-y-1.5">
                {[
                  { time: "20:14", label: "Vente n°418", detail: "scellée · en file d'envoi", ok: true },
                  { time: "20:31", label: "Vente n°419", detail: "scellée · en file d'envoi", ok: true },
                  { time: "20:47", label: "Vente n°420", detail: "scellée · en file d'envoi", ok: true },
                  { time: "21:02", label: "Vente n°421", detail: "scellée · en file d'envoi", ok: true },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center gap-2 rounded-[0.625rem] border border-[#D5CEBD] bg-[#F9F3E8] px-2.5 py-2"
                  >
                    <span className="font-mono text-[0.5625rem] text-[#6B5F52]">{row.time}</span>
                    <span className="flex-1 text-[0.625rem] font-bold text-[#262218]">{row.label}</span>
                    <span className="text-[0.5rem] text-[#6B5F52]">{row.detail}</span>
                    <span className="size-1.5 rounded-full bg-[#27ae60]" />
                  </div>
                ))}
              </div>

              <p className="mt-2 text-[0.5rem] text-[#6B5F52]">
                Connexion perdue · les ventes restent disponibles et partiront au retour du réseau.
              </p>
            </AppScreen>
          </div>
        </div>
      }
      band={{
        eyebrow: "Synchronisation",
        title: "Quatre moments pour rattraper le réseau.",
        description:
          "Les opérations partent une par une, dans l'ordre, sans jamais sauter une vente : c'est la seule façon de ne pas casser la chaîne de scellement. Une panne réseau n'abandonne jamais une opération, une erreur métier la signale et continue.",
        bullets: [
          {
            title: "Toutes les deux minutes",
            description: "Une passe régulière suffit à vider la file pendant le service, sans saturer le réseau de l'établissement.",
          },
          {
            title: "Dès le retour du réseau",
            description: "Le retour de la connexion déclenche immédiatement une synchronisation, sans attendre le cycle suivant.",
          },
          {
            title: "Au retour au premier plan",
            description: "Lorsque l'application revient à l'écran, les opérations en attente sont poussées avant toute chose.",
          },
          {
            title: "À l'ouverture des écrans",
            description: "La caisse et l'administration rafraîchissent aussi leur état serveur à l'affichage.",
          },
        ],
      }}
      cards={{
        eyebrow: "Ce que le hors-ligne change",
        title: "Six garanties, au-delà du simple mode avion.",
        items: [
          {
            icon: <Wifi className="size-5" />,
            tone: "sky",
            title: "Aucun écran blanc",
            description: "La grille produits, le panier et l'encaissement sont servis depuis l'appareil : le service ne s'arrête pas.",
            meta: "100 % local",
          },
          {
            icon: <Refresh className="size-5" />,
            tone: "mint",
            title: "File ordonnée",
            description: "Ventes envoyées une par une, dans l'ordre de scellement. Pas de trou, pas de doublon.",
            meta: "Séquentiel",
          },
          {
            icon: <Lock className="size-5" />,
            tone: "lilac",
            title: "Scellement local",
            description: "Chaque vente est scellée sur l'appareil, même sans réseau : la chaîne ne dépend pas du serveur.",
            meta: "SHA-256",
          },
          {
            icon: <Check className="size-5" />,
            tone: "sand",
            title: "Rien d'abandonné",
            description: "Une coupure réseau ou un serveur indisponible laisse l'opération en attente : elle repartira.",
            meta: "Zéro perte",
          },
          {
            icon: <Clock className="size-5" />,
            tone: "blush",
            title: "État visible",
            description: "Le badge « En ligne / Local » et l'indicateur de synchronisation disent toujours où en est la caisse.",
            meta: "Transparent",
          },
          {
            icon: <Refresh className="size-5" />,
            tone: "mint",
            title: "Reprise après coupure",
            description: "Au redémarrage, la caisse reprend la file là où elle s'était arrêtée et vérifie son intégrité.",
            meta: "Au démarrage",
          },
        ],
      }}
      faq={{
        items: [
          {
            q: "Que se passe-t-il si l'appareil s'éteint en plein service ?",
            a: "Les ventes déjà encaissées sont enregistrées sur l'appareil et scellées. Au redémarrage, la caisse reprend la file de synchronisation et le scellement en attente là où ils s'étaient arrêtés.",
          },
          {
            q: "Peut-on travailler plusieurs jours sans réseau ?",
            a: "Oui. Les opérations s'accumulent localement et partent une fois le réseau revenu. L'indicateur reste en mode local et le nombre d'opérations en attente est consultable.",
          },
          {
            q: "Les données sont-elles visibles sur un autre appareil pendant la coupure ?",
            a: "Non. Chaque appareil est autonome pendant la coupure ; la consolidation se fait côté serveur une fois les opérations reçues. C'est ce qui garantit qu'aucune vente n'est dupliquée.",
          },
          {
            q: "Faut-il une configuration réseau particulière ?",
            a: "Aucune. La synchronisation utilise la connexion disponible. Si le débit est faible, les opérations partent une à une sans bloquer la caisse.",
          },
        ],
      }}
      cta={{
        title: "Testez la caisse en mode avion.",
        description: "On peut faire la démonstration réseau coupé : vous verrez les ventes s'encaisser, se sceller, puis partir au retour de la connexion.",
        bullets: ["Mode avion", "File ordonnée", "Aucune perte"],
      }}
    />
  );
}
