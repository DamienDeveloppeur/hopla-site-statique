import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { AppScreen } from "@/components/mockups/app-ui";
import { Card, Check, Refresh, Wifi, Clock, Shield } from "@/components/primitives/icons";

export const metadata: Metadata = {
  title: "Terminal SumUp",
  description:
    "SumUp Solo Lite en Bluetooth, connecté à la caisse : le montant part du panier au terminal, la reconnexion est automatique, et la vente est enregistrée même si le terminal ne répond pas.",
};

export default function TerminalSumupPage() {
  return (
    <PageLayout
      breadcrumb={["Accueil", "Paiement", "Terminal SumUp"]}
      eyebrow="Terminal SumUp"
      title="Le terminal encaisse. La caisse garde la trace."
      description="SumUp Solo Lite se connecte en Bluetooth et reçoit le montant directement depuis le panier : le caissier n'a rien à ressaisir, et la vente reste dans la caisse quoi qu'il arrive."
      tone="lilac"
      actions={{ primary: "Obtenir une démo", secondary: "Voir l'encaissement", secondaryHref: "/paiement" }}
      heroMedia={
        <div className="mx-auto max-w-[36rem]">
          <div className="rounded-shell bg-white p-4 shadow-lift ring-1 ring-line">
            <div className="rounded-card bg-[#EDE7DA] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[0.625rem] font-bold tracking-wide text-[#6B5F52] uppercase">
                    Paiement Solo Lite
                  </p>
                  <p className="mt-0.5 text-[0.875rem] font-extrabold text-[#262218]">
                    Terminal Solo Lite
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-pill bg-[#27ae60]/15 px-2.5 py-1 text-[0.5625rem] font-bold text-[#1E3D2A]">
                  <span className="size-1.5 rounded-full bg-[#27ae60]" />
                  Connecté
                </span>
              </div>

              <div className="mt-3 space-y-1.5 rounded-[0.75rem] border border-[#D5CEBD] bg-[#F9F3E8] px-3 py-2.5">
                <div className="flex items-center justify-between text-[0.625rem]">
                  <span className="text-[#6B5F52]">Lecteur · n° de série</span>
                  <span className="font-semibold text-[#262218]">Solo Lite · S4-8821</span>
                </div>
                <div className="flex items-center justify-between text-[0.625rem]">
                  <span className="text-[#6B5F52]">Batterie</span>
                  <span className="font-semibold text-[#262218]">82 %</span>
                </div>
                <div className="flex items-center justify-between text-[0.625rem]">
                  <span className="text-[#6B5F52]">Montant</span>
                  <span className="text-[0.875rem] font-extrabold tabular-nums text-[#262218]">
                    38,60 €
                  </span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <span className="inline-flex h-9 items-center justify-center rounded-[0.625rem] bg-[#1E3D2A] text-[0.6875rem] font-bold text-[#F8F4EE]">
                  Payer 38,60 €
                </span>
                <span className="inline-flex h-9 items-center justify-center rounded-[0.625rem] border border-[#D5CEBD] bg-[#F9F3E8] text-[0.6875rem] font-bold text-[#6B5F52]">
                  Forcer la reconnexion
                </span>
              </div>
            </div>
          </div>
        </div>
      }
      band={{
        eyebrow: "Connexion",
        title: "Appairé une fois, reconnecté pour toujours.",
        description:
          "Le terminal se connecte au compte marchand, puis la caisse le retrouve seule. La session est reprise automatiquement au démarrage, re-testée toutes les trente secondes et rouverte si elle tombe — sans intervention du caissier en plein service.",
        bullets: [
          {
            title: "Montant envoyé depuis le panier",
            description: "Aucune ressaisie : le montant qui part au terminal est exactement celui du panier, remise déduite.",
          },
          {
            title: "Reconnexion automatique",
            description: "Reprise de session au démarrage, re-sondage régulier, réouverture si nécessaire. Le statut reste visible.",
          },
          {
            title: "La vente survit au terminal",
            description:
              "Si le paiement ne part pas, la vente est malgré tout enregistrée en carte avec une alerte — encaissez le client autrement.",
          },
        ],
        media: "left",
        mediaNode: (
          <AppScreen title="Mon Bistro" subtitle="Terminal SumUp" compact>
            <div className="space-y-1.5">
              {[
                { label: "Paiement accepté", detail: "38,60 € · carte", ok: true },
                { label: "Paiement refusé", detail: "motif : fonds insuffisants", ok: false },
                { label: "Reconnexion réussie", detail: "session rouverte", ok: true },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center gap-2 rounded-[0.625rem] border border-[#D5CEBD] bg-[#F9F3E8] px-2.5 py-2"
                >
                  <span
                    className={
                      row.ok
                        ? "size-1.5 shrink-0 rounded-full bg-[#27ae60]"
                        : "size-1.5 shrink-0 rounded-full bg-[#C23030]"
                    }
                  />
                  <span className="flex-1 text-[0.625rem] font-bold text-[#262218]">{row.label}</span>
                  <span className="text-[0.5rem] text-[#6B5F52]">{row.detail}</span>
                </div>
              ))}
            </div>
          </AppScreen>
        ),
      }}
      cards={{
        eyebrow: "Ce qui est prévu",
        title: "Les détails qui évitent un appel au support.",
        items: [
          {
            icon: <Card className="size-5" />,
            tone: "mint",
            title: "Carte seule",
            description: "Le terminal gère la carte bancaire ; l'espèce reste saisie dans la caisse, avec son rendu de monnaie.",
            meta: "EUR uniquement",
          },
          {
            icon: <Refresh className="size-5" />,
            tone: "lilac",
            title: "Reconnexion",
            description: "Session reprise, re-test toutes les 30 secondes, réouverture automatique si elle tombe.",
            meta: "Sans intervention",
          },
          {
            icon: <Wifi className="size-5" />,
            tone: "sky",
            title: "Bluetooth",
            description: "Appairage local entre le terminal et l'appareil de caisse. Aucun câble, aucune borne supplémentaire.",
            meta: "Android",
          },
          {
            icon: <Shield className="size-5" />,
            tone: "sand",
            title: "Aucune double saisie",
            description: "Le montant encaissé en carte est celui du panier : le ticket et le paiement ne peuvent pas diverger.",
            meta: "Cohérence",
          },
          {
            icon: <Clock className="size-5" />,
            tone: "blush",
            title: "Montant minimum",
            description: "Le terminal refuse les montants inférieurs au seuil imposé par SumUp ; la caisse vous prévient avant l'envoi.",
            meta: "1 € minimum",
          },
          {
            icon: <Check className="size-5" />,
            tone: "mint",
            title: "Vente préservée",
            description: "Un terminal débranché n'annule pas une vente : la caisse l'a déjà enregistrée et scellée.",
            meta: "Jamais perdu",
          },
        ],
      }}
      faq={{
        items: [
          {
            q: "Faut-il un terminal SumUp pour utiliser la caisse ?",
            a: "Non. Sans terminal activé, l'encaissement carte reste disponible et l'écran Terminal SumUp n'apparaît pas dans le menu. Les deux modes de paiement continuent de fonctionner côté caisse.",
          },
          {
            q: "Sur quels appareils le terminal fonctionne-t-il ?",
            a: "L'intégration est native sur Android. Sur iOS et sur le web, la caisse reste pleinement opérationnelle : la carte y est simplement enregistrée sans envoi automatique au terminal.",
          },
          {
            q: "Que se passe-t-il si le terminal refuse le paiement ?",
            a: "Le motif est affiché dans le dernier message d'erreur, la vente reste enregistrée en carte et une alerte vous invite à encaisser autrement. Rien n'est perdu, rien n'est dupliqué.",
          },
          {
            q: "Peut-on changer de terminal ?",
            a: "Oui. L'écran prévoit de déconnecter le terminal et de forcer une nouvelle reconnaissance. La clé marchande peut aussi être remplacée sans reconstruire l'application.",
          },
        ],
      }}
      cta={{
        title: "Branchez le terminal, encaissez sans ressaisir.",
        description: "En démonstration, on fait un encaissement carte réel depuis le panier vers le terminal SumUp.",
        bullets: ["SumUp Solo Lite", "Reconnexion auto", "Vente préservée"],
      }}
    />
  );
}
