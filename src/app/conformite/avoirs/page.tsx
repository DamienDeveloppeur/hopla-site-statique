import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { AppScreen } from "@/components/mockups/app-ui";
import { Clock, Check, Receipt, Search, Lock } from "@/components/primitives/icons";

export const metadata: Metadata = {
  title: "Avoirs & annulations",
  description:
    "Une vente encaissée ne se modifie ni ne se supprime : elle se corrige par un avoir, avec un motif obligatoire, rattaché à la vente d'origine et scellé dans la chaîne.",
};

export default function AvoirsPage() {
  return (
    <PageLayout
      breadcrumb={["Accueil", "Conformité", "Avoirs & annulations"]}
      eyebrow="Avoirs & annulations"
      title="On ne supprime pas une vente. On la corrige."
      description="Une erreur de saisie, un plat indisponible, un client remboursé : chaque correction passe par un avoir de montant inverse, avec un motif obligatoire et un lien vers la vente d'origine. La vente reste dans le journal — c'est ce qui rend la caisse défendable."
      tone="blush"
      actions={{ primary: "Obtenir une démo", secondary: "Voir les clôtures", secondaryHref: "/conformite/clotures" }}
      heroMedia={
        <div className="mx-auto max-w-[46rem]">
          <div className="rounded-shell bg-white p-4 shadow-lift ring-1 ring-line">
            <AppScreen title="Mon Bistro" subtitle="Avoirs / annulations">
              <p className="text-[0.5625rem] leading-relaxed text-[#6B5F52]">
                Une vente encaissée ne se supprime ni ne se modifie. Pour la corriger, sélectionnez-la :
                un avoir du montant inverse sera créé (contre-passation), avec un motif obligatoire.
              </p>

              <div className="mt-2 flex items-center gap-1.5 rounded-[0.625rem] border border-[#D5CEBD] bg-[#F9F3E8] px-2.5 py-1.5">
                <Search className="size-3 text-[#6B5F52]" />
                <span className="text-[0.5625rem] text-[#6B5F52]/70">
                  Rechercher (produit, montant, n° de vente)
                </span>
              </div>

              <div className="mt-2 space-y-1.5">
                {[
                  { title: "2× Espresso, 1× Hot-dog", detail: "14/03/2026 · Carte · Lucie", amount: "15,00 €", state: "" },
                  { title: "1× Coupe Champagne", detail: "14/03/2026 · Espèces · Marc", amount: "9,00 €", state: "AVOIR" },
                  { title: "3× Verre Rouge", detail: "13/03/2026 · Carte · Lucie", amount: "16,50 €", state: "" },
                ].map((row) => (
                  <div
                    key={row.title}
                    className="flex items-center gap-2 rounded-[0.625rem] border border-[#D5CEBD] bg-[#F9F3E8] px-2.5 py-2"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[0.5625rem] font-bold text-[#262218]">{row.title}</p>
                      <p className="text-[0.5rem] text-[#6B5F52]">{row.detail}</p>
                    </div>
                    {row.state ? (
                      <span className="rounded-pill bg-[#C27050] px-1.5 py-0.5 text-[0.4375rem] font-extrabold text-[#F8F4EE]">
                        {row.state}
                      </span>
                    ) : null}
                    <span className="text-[0.625rem] font-extrabold tabular-nums text-[#262218]">
                      {row.amount}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-2 rounded-[0.625rem] border border-[#C27050]/35 bg-[#C27050]/8 px-2.5 py-2">
                <p className="text-[0.5rem] font-bold tracking-wide text-[#C27050] uppercase">
                  Motif de l'avoir (obligatoire)
                </p>
                <p className="mt-0.5 text-[0.5625rem] text-[#6B5F52]">
                  Ex. erreur de saisie, produit indisponible, client remboursé…
                </p>
                <div className="mt-1.5 inline-flex h-7 items-center rounded-[0.5rem] bg-[#C27050] px-2.5 text-[0.5rem] font-bold text-[#F8F4EE]">
                  Confirmer l'avoir de − 15,00 €
                </div>
              </div>
            </AppScreen>
          </div>
        </div>
      }
      band={{
        eyebrow: "Contre-passation",
        title: "Un avoir, c'est une vente négative.",
        description:
          "L'avoir reprend les lignes de la vente d'origine en négatif, avec le même taux de TVA. Il apparaît dans le journal à son numéro de séquence, il est scellé comme une vente, et la vente d'origine est marquée comme corrigée.",
        bullets: [
          {
            title: "Motif obligatoire",
            description:
              "Trois caractères minimum, enregistrés avec l'avoir et visibles dans le journal. Un bon motif vaut mieux qu'une ligne vide au moment du contrôle.",
          },
          {
            title: "Un seul avoir par vente",
            description:
              "La caisse refuse un second avoir sur la même vente : pas de double remboursement, pas de correction partielle contradictoire.",
          },
          {
            title: "Un avoir ne s'annule pas",
            description:
              "Si l'avoir lui-même est erroné, il faut une nouvelle opération — jamais une suppression. La chaîne reste continue.",
          },
        ],
        media: "left",
        mediaNode: (
          <div className="rounded-shell bg-white p-4 shadow-lift ring-1 ring-line">
            <div className="grid gap-2">
              {[
                ["Vente n°1392", "15,00 € · Carte", "Corrected" ],
                ["Avoir n°3", "− 15,00 € · motif : erreur de saisie", "Sealed" ],
              ].map(([title, detail]) => (
                <div key={title} className="rounded-tile border border-line bg-surface-muted p-3">
                  <p className="font-display text-[0.875rem] font-bold text-ink-900">{title}</p>
                  <p className="mt-0.5 text-[0.75rem] text-ink-500">{detail}</p>
                </div>
              ))}
              <div className="rounded-tile border border-mint-200 bg-mint-50 p-3">
                <p className="inline-flex items-center gap-1.5 text-[0.75rem] font-bold text-mint-400">
                  <Lock className="size-3.5" />
                  Chaîne vérifiée après l'avoir
                </p>
                <p className="mt-0.5 text-[0.6875rem] text-ink-500">
                  Empreinte recalculée et contre-signée par le serveur.
                </p>
              </div>
            </div>
          </div>
        ),
      }}
      cards={{
        eyebrow: "Dans les avoirs",
        title: "Six règles, aucune exception.",
        items: [
          {
            icon: <Receipt className="size-5" />,
            tone: "blush",
            title: "Contre-passation intégrale",
            description: "Les lignes et le total de la vente passent en négatif, avec les mêmes taux de TVA.",
            meta: "Lignes négatives",
          },
          {
            icon: <Search className="size-5" />,
            tone: "sky",
            title: "Recherche d'origine",
            description: "On retrouve la vente par produit, par montant ou par numéro de vente.",
            meta: "3 critères",
          },
          {
            icon: <Check className="size-5" />,
            tone: "mint",
            title: "Motif obligatoire",
            description: "Trois caractères minimum. Le motif apparaît dans le journal et dans le bilan.",
            meta: "≥ 3 caractères",
          },
          {
            icon: <Clock className="size-5" />,
            tone: "sand",
            title: "Statut visible",
            description: "Une vente corrigée est marquée : impossible de la confondre avec une vente active.",
            meta: "AVOIR / ANNULÉE",
          },
          {
            icon: <Lock className="size-5" />,
            tone: "lilac",
            title: "Scellé dans la chaîne",
            description: "L'avoir entre dans la chaîne comme n'importe quelle opération, avec son numéro de séquence.",
            meta: "SHA-256",
          },
          {
            icon: <Receipt className="size-5" />,
            tone: "mint",
            title: "Déduit du bilan",
            description: "Le bilan et la TVA de la période déduisent les avoirs automatiquement.",
            meta: "Avoirs déduits",
          },
        ],
      }}
      faq={{
        items: [
          {
            q: "Peut-on faire un avoir partiel ?",
            a: "L'avoir reprend la vente dans son intégralité, en négatif. Pour un remboursement partiel, la ligne concernée est corrigée par une opération distincte selon le cas d'usage — nous en parlons lors de la démonstration.",
          },
          {
            q: "L'avoir réintègre-t-il le stock ?",
            a: "Non. Le stock physique a été consommé, même si le client est remboursé : les quantités ne remontent pas.",
          },
          {
            q: "Qui peut créer un avoir ?",
            a: "Les profils autorisés sur le compte (administrateur ou utilisateur habilité). Le compte de contrôle fiscal, lui, ne peut que consulter.",
          },
          {
            q: "Un avoir sur une vente Hopla est-il possible depuis la caisse ?",
            a: "Non : les remboursements des commandes Hopla passent par le paiement d'origine, et l'avoir arrive ensuite par synchronisation. La caisse ne crée jamais d'avoir directement sur une vente Hopla.",
          },
        ],
      }}
      cta={{
        title: "Corrigez sans effacer.",
        description: "On vous montre une vente, son avoir, et la vérification d'intégrité qui passe après la correction.",
        bullets: ["Motif tracé", "Chaîne intacte", "TVA déduite"],
      }}
    />
  );
}
