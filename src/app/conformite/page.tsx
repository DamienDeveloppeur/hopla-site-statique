import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { AppScreen, AppClosureCard, AppAuditLog } from "@/components/mockups/app-ui";
import { Archive, Check, Download, Eye, Lock, Search, Seal, Shield } from "@/components/primitives/icons";

export const metadata: Metadata = {
  title: "Conformité art. 88 CGI",
  description:
    "Scellement SHA-256, chaîne d'intégrité, clôtures Z en cascade, avoirs par contre-passation, journal des événements et archives signées : la conformité art. 88 CGI, sans y penser.",
};

export default function ConformitePage() {
  return (
    <PageLayout
      breadcrumb={["Accueil", "Conformité"]}
      eyebrow="Art. 88 CGI"
      title="Vendez en règle, sans y penser."
      description="Chaque vente, chaque avoir et chaque clôture est scellé en SHA-256 et chaîné au précédent. Aucune action du caissier : la caisse le fait après chaque encaissement, même hors ligne. Et le jour d'un contrôle, tout se rejoue en un bouton."
      tone="lilac"
      actions={{ primary: "Obtenir une démo", secondary: "Voir les clôtures", secondaryHref: "/conformite/clotures" }}
      heroMedia={
        <div className="mx-auto grid max-w-[58rem] gap-3 sm:grid-cols-[1fr_0.9fr]">
          <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
            <AppClosureCard
              payments={[
                { label: "Espèces", value: "612,50 €" },
                { label: "Carte (CB)", value: "2 235,00 €" },
                { label: "Avoirs (2)", value: "− 38,00 €" },
              ]}
            />
          </div>
          <div className="rounded-shell bg-white p-3 shadow-lift ring-1 ring-line">
            <AppAuditLog
              events={[
                { time: "20:14", label: "Vente", detail: "n°1418 · 50,50 € · Table 4", kind: "sale" },
                { time: "20:16", label: "Correction", detail: "Quantité diminuée — Espresso : 3 → 2", kind: "cart" },
                { time: "21:47", label: "Avoir", detail: "n°3 sur la vente n°1392 · motif : erreur de saisie", kind: "credit" },
                { time: "23:58", label: "Z jour", detail: "n°142 · total perpétuel 41 208,50 €", kind: "closure" },
              ]}
            />
          </div>
        </div>
      }
      band={{
        eyebrow: "Scellement",
        title: "Une chaîne que personne ne peut réécrire.",
        description:
          "Chaque opération reçoit une empreinte SHA-256 qui reprend l'empreinte précédente. Modifier une vente, un avoir ou une clôture casserait tous les maillons suivants — et la vérification le dirait immédiatement. Le serveur recalcule la chaîne et la contre-signe.",
        bullets: [
          {
            title: "Une seule chaîne par caisse",
            description:
              "Ventes, avoirs et clôtures sont chaînés dans l'ordre chronologique. La première opération part de soixante-quatre zéros.",
          },
          {
            title: "Scellé une fois, jamais réécrit",
            description: "L'empreinte est posée une seule fois, en tâche de fond, et plus jamais modifiée.",
          },
          {
            title: "Contre-signature serveur",
            description:
              "Le serveur vérifie chaque maillon, recalcule l'empreinte et signe l'ensemble : la preuve ne dépend plus du seul appareil.",
          },
        ],
        media: "left",
      }}
      cards={{
        eyebrow: "Le dispositif",
        title: "Sept briques, une seule exigence : l'inaltérabilité.",
        items: [
          {
            icon: <Seal className="size-5" />,
            tone: "lilac",
            title: "Scellement SHA-256",
            description: "Empreinte chaînée par opération, calculée localement puis vérifiée par le serveur.",
            meta: "Par caisse",
          },
          {
            icon: <Lock className="size-5" />,
            tone: "blush",
            title: "Clôtures Z",
            description: "Z journalier, mensuel et annuel en cascade, avec total perpétuel non réinitialisable.",
            meta: "3 niveaux",
          },
          {
            icon: <Check className="size-5" />,
            tone: "mint",
            title: "Avoirs",
            description: "Une vente ne se modifie pas : elle se corrige par contre-passation, motif obligatoire.",
            meta: "1 avoir / vente",
          },
          {
            icon: <Eye className="size-5" />,
            tone: "sky",
            title: "Journal des événements",
            description: "Ventes, avoirs, clôtures et 30 types d'événements techniques, horodatés et chaînés.",
            meta: "Horodaté",
          },
          {
            icon: <Search className="size-5" />,
            tone: "sand",
            title: "Contrôle fiscal",
            description: "Un compte en lecture seule peut tout consulter : journal, intégrité, clôtures, archives.",
            meta: "Lecture seule",
          },
          {
            icon: <Archive className="size-5" />,
            tone: "lilac",
            title: "Archives scellées",
            description: "JSON scellé, période de 12 mois maximum, recette de vérification embarquée.",
            meta: "≤ 12 mois",
          },
          {
            icon: <Download className="size-5" />,
            tone: "mint",
            title: "Export exhaustif",
            description: "Aucun filtre d'écran ne retire une opération de l'export : c'est une règle du produit.",
            meta: "Par construction",
          },
          {
            icon: <Shield className="size-5" />,
            tone: "sky",
            title: "Clé publique",
            description: "La clé du serveur permet de vérifier une archive sans l'application.",
            meta: "Ed25519",
          },
        ],
      }}
      steps={{
        eyebrow: "Un contrôle",
        title: "Ce que voit un vérificateur, en quatre écrans.",
        description: "Le compte de contrôle fiscal n'a accès qu'à la consultation — et uniquement à cet écran.",
        steps: [
          {
            title: "Journal des opérations",
            description:
              "Chaque vente, avoir et clôture, horodatés, avec leur numéro de séquence et leur empreinte.",
            meta: "Lecture seule",
          },
          {
            title: "Intégrité des chaînes",
            description:
              "Un bouton « Vérifier » rejoue la chaîne : chaîne intacte, maillon manquant ou chaînage rompu.",
            meta: "1 bouton",
          },
          {
            title: "Clôtures consolidées",
            description:
              "Z jour, mensuel et annuel, avec la ventilation TVA par taux et le total perpétuel.",
            meta: "3 niveaux",
          },
          {
            title: "Archives et clé publique",
            description:
              "Génération d'une archive scellée, contre-signature serveur, et vérification hors application.",
            meta: "Vérifiable",
          },
        ],
        footnote:
          "Nous ne parlons pas de certification NF525 : CashPad est conçu pour répondre aux exigences de l'article 88 CGI, avec des preuves techniques vérifiables plutôt qu'un label. La mention affichée dans l'application est « Art. 88 CGI — BOI-TVA-DECLA-30-10-30 ».",
      }}
      faq={{
        items: [
          {
            q: "La caisse est-elle certifiée NF525 ?",
            a: "Non, et nous ne le revendiquons pas. CashPad est conçu pour répondre aux exigences de l'article 88 CGI : scellement, inaltérabilité, clôtures, journal et archives vérifiables. Le cadre technique complet est disponible sur demande.",
          },
          {
            q: "Que se passe-t-il si une opération ne peut pas être scellée ?",
            a: "Elle reste en attente. Le scellement est relancé en tâche de fond puis au démarrage de l'application. Une opération qui n'a pas pu partir au serveur n'est jamais abandonnée sur une erreur réseau.",
          },
          {
            q: "Peut-on supprimer une vente pour se corriger ?",
            a: "Non. Une vente validée ne se supprime ni ne se modifie : on émet un avoir de montant inverse avec un motif obligatoire, relié à la vente d'origine. Un avoir ne peut pas lui-même être annulé.",
          },
          {
            q: "Qui peut consulter le journal ?",
            a: "Les administrateurs, et un compte dédié de contrôle fiscal en lecture seule. Ce compte n'a accès qu'à l'écran de contrôle : il ne peut ni encaisser, ni créer d'avoir, ni modifier une clôture.",
          },
          {
            q: "Combien de temps conserver les archives ?",
            a: "L'archive scellée est générée au format JSON, avec une période de douze mois maximum par fichier. Nous recommandons une conservation de six ans sur un support externe, conformément aux usages en matière de contrôle.",
          },
        ],
      }}
      cta={{
        title: "Posez-nous vos questions de conformité.",
        description: "On vous montre comment la chaîne est scellée, vérifiée et archivée — pas seulement la page qui dit qu'on le fait.",
        bullets: ["Chaîne SHA-256", "Clôtures Z", "Archives vérifiables"],
      }}
    />
  );
}
