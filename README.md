# Hopla-pad — site promotionnel

Site promotionnel pour un logiciel de caisse enregistreuse, construit avec **Next.js 15
(App Router)**, **TypeScript** et **Tailwind CSS 4**.

Le contenu et l'arborescence éditoriale s'inspirent de [laddition.com/fr](https://www.laddition.com/fr)
(hero, preuve sociale, produit phare, modules, fonctionnalités, paiement, reporting,
témoignages, devis, FAQ, appel final), mais **l'identité visuelle est entièrement nouvelle** :
elle suit désormais `CHARTE-GRAPHIQUE.md` : palette de l'application de caisse (vert bistro, terracotta, sable, crème), verre dépoli, halos lumineux, formes très arrondies, boutons pilule
noirs avec pastille à chevrons, maquettes produit flottantes.

## Démarrage

```bash
npm install     # installe les dépendances (lockfile : package-lock.json)
npm run dev     # http://localhost:3000
npm run build   # build de production
npm start       # serveur de production
npm run typecheck
```

> ### Gestionnaire de paquets : npm
>
> Le projet est installé avec **npm** (tree « plate », `package-lock.json` commité,
> champ `packageManager` = `npm@11.6.1`).
>
> Il a d'abord été installé avec pnpm, et `npm install` plantait alors sur une erreur
> arborist obscure — `Cannot read properties of null (reading 'matches')` — parce que npm
> suivait les liens symboliques de `node_modules/.pnpm/` et traitait les paquets comme des
> dossiers locaux. Le tree a été converti (suppression de `node_modules` + `pnpm-lock.yaml`,
> puis `npm install`), et la commande passe désormais sans erreur.
>
> **Si vous préférez pnpm**, ce n'est pas un problème : supprimez `node_modules` et
> `package-lock.json`, puis `pnpm import` (pour convertir le lockfile) ou directement
> `pnpm install`, et remettez `packageManager` sur la version de pnpm utilisée.
> Le point important est de **ne pas mélanger les deux** dans un même `node_modules`.

> **Note sur Tailwind** — le registre npm ne publie pas encore toutes les dépendances de
> `tailwindcss@4.3.x` (`postcss@^8.5.16` et `jiti@^2.7.0` sont absents au moment de
> l'écriture). Le projet est donc épinglé sur **Tailwind 4.2.2**.
> Aucun binaire natif n'est déclaré à la main : npm installe lui-même le bon paquet
> optionnel `@tailwindcss/oxide-<plateforme>` (Windows, macOS, Linux), donc le projet
> reste portable.
>
> **Ne jamais lancer `next build` pendant que `next dev` tourne** : les deux écrivent dans
> `.next` et le serveur de dev part en erreur
> `__webpack_modules__[moduleId] is not a function`. Arrêter le dev, builder, puis relancer.


## Structure

```
src/
├─ app/
│  ├─ layout.tsx        # fonts, métadonnées SEO, SiteHeader + SiteFooter, ambiance de fond
│  ├─ globals.css       # design system : tokens @theme (site + palette POS), utilitaires
│  ├─ page.tsx          # page d'accueil
│  ├─ la-caisse/        # écran de caisse
│  ├─ service-a-table/  # plan de salle et additions
│  ├─ catalogue/        # produits, catégories, menus, événements
│  ├─ bilan/            # chiffre d'affaires, TVA, exports
│  ├─ paiement/         # carte & espèces, remise, offerts
│  ├─ terminal-sumup/   # SumUp Solo Lite
│  ├─ conformite/       # art. 88 CGI, + /clotures et /avoirs
│  ├─ fonctionnalites/  # vue d'ensemble, + /stocks et /hors-ligne
│  ├─ tarifs/ avis/ demo/
├─ lib/
│  ├─ design.ts         # tokens JS : couleurs, dégradés, halos, tons, helpers cn()
│  └─ navigation.ts     # arborescence du menu principal + liens de pied de page
└─ components/
   ├─ layout/           # Container, Section, PageHero, FeatureBand, ValueGrid,
   │                    # StepsBlock, PricingTable, FaqBlock, PageCta, PageLayout
   ├─ primitives/       # Button, Pill/IconTile, GlassCard, SectionHeading, Logo, Reveal, Decor, icons
   ├─ mockups/
   │  ├─ app-ui.tsx       # UI réelle du POS (palette sable/crème/vert/terracotta)
   │  ├─ AppPosShowcase.tsx  # écran de caisse complet
   │  ├─ parts.tsx        # cartes flottantes, notifications, jauges
   │  └─ ui.tsx           # maquettes marketing (panier, paiements, tableau de bord)
   └─ sections/         # les 12 sections de la home + DemoForm
```

## Les pages

| Route | Contenu |
| --- | --- |
| `/` | Home (12 sections) |
| `/la-caisse` | Écran de caisse, paiement espèces, catalogue de vente |
| `/service-a-table` | Plan de salle, une addition par table |
| `/catalogue` | Produits, catégories, menus composés, événements |
| `/bilan` | C.A., panier moyen, TVA, export CSV |
| `/paiement` | Carte & espèces, rendus de monnaie, remises, offerts |
| `/terminal-sumup` | SumUp Solo Lite, reconnexion, vente préservée |
| `/conformite` · `/conformite/clotures` · `/conformite/avoirs` | Art. 88 CGI, scellement SHA-256, clôtures Z, contre-passation |
| `/fonctionnalites` · `/fonctionnalites/stocks` · `/fonctionnalites/hors-ligne` | Vue complète, stocks et recettes, synchronisation |
| `/tarifs` · `/avis` · `/demo` | Offres, témoignages, formulaire de démonstration |

Toutes les pages sont **statiques** (SSG) et partagent le même gabarit `PageLayout`
(hero + bloc d'argument + avantages + étapes + FAQ + CTA).

## Visuels de l'application

Les captures d'écran du site ne sont pas des maquettes approximatives : elles sont
**rendues depuis le kit publicitaire de l'application** (`front-cash-register/pub/`),
donc identiques au pixel aux écrans réels (`components/pos/*`, palette et libellés exacts).

```bash
# depuis front-cash-register/
node pub/build-screens.mjs        # écrit pub/out-screens/*.html + manifest.json
node pub/render.mjs out-screens   # rend les PNG 1216×876 (tablette) et 438×941 (téléphones)
```

Les PNG produits sont copiés dans `public/app/` :

| Fichier | Contenu |
| --- | --- |
| `caisse-tablette.png` | Écran de caisse complet : favoris, 25 produits réels, onglets à pictos, panier 8 lignes, TVA, CARTE/ESPÈCES |
| `caisse-phone.png` | Le même écran en portrait |
| `especes-phone.png` | Modale « Paiement en espèces » : à encaisser, reçu, rendu, montants rapides, pavé |
| `hopla-phone.png` | Écran « Caisse Hopla » : commandes QR du jour, statuts, « J'ai traité » |

Ils sont consommés via le composant `components/mockups/DeviceShot.tsx`.
Pour les régénérer après une évolution de l'app, relancer les deux commandes ci-dessus
puis recopier les PNG dans `public/app/`.

## Polices

Inter et Plus Jakarta Sans sont **auto-hébergées** (`src/fonts/*.woff2`, fichiers variables,
sous-ensemble latin, ≈74 Ko). Plus aucune requête vers Google Fonts au build : c'est ce qui
cassait `npm run build` (`TypeError: Cannot read properties of null (reading '1')` dans le
loader `next/font`).
## Design system

Tout est centralisé dans `src/app/globals.css` (bloc `@theme`) et exposé en JavaScript
via `src/lib/design.ts` : un composant ne code jamais une couleur en dur.

| Famille | Tokens |
| --- | --- |
| Neutres | `canvas`, `surface`, `ink-900…300`, `line` |
| Accents | `blush`, `lilac`, `mint`, `sky-soft`, `sand` (50 → 400) |
| Rayons | `tile` 24 px · `card` 32 px · `shell` 44 px · `frame` 52 px · `pill` |
| Ombres | `soft`, `card`, `lift`, `pill` |
| Typo | display = Plus Jakarta Sans (800) · texte = Inter |
| Utilitaires | `glass`, `glass-strong`, `grain-layer`, `text-gradient-brand`, `mask-fade-x`, `reveal` |
| Animations | `marquee`, `float`, `drift`, `pulse-ring` |

Conventions :

- **Aucune image bitmap** : toutes les maquettes produit sont reconstruites en JSX
  (`components/mockups/`), ce qui les rend nettes à tous les écrans et sans dépendance externe.
- **Icônes** : SVG maison dans `components/primitives/icons.tsx` (aucune librairie).
- **Accessibilité** : contrastes texte ≥ AA, `aria-*` sur les éléments interactifs,
  focus visible, et `prefers-reduced-motion` respecté (les animations sont neutralisées).
- **Animations d'apparition** : le composant `Reveal` masque puis révèle au scroll ;
  il bascule immédiatement en état visible si `IntersectionObserver` est absent ou si
  l'utilisateur a réduit les animations.

### Composants de section

| Composant | Rôle |
| --- | --- |
| `HeroSection` | Accroche, CTA, maquette de caisse, chiffres clés, bandeau de confiance |
| `LogoMarquee` | Bandeau d'enseignes défilant |
| `ProductShowcase` | Produit phare : prise de commande → encaissement, plan de salle |
| `ModulesShowcase` | Les trois écrans produit, avec sélection interactive |
| `FeatureGrid` | Six fonctionnalités indispensables |
| `PaymentShowcase` | Hopla-pad Pay+ sur fond sombre, terminal reconstitué |
| `ReportingShowcase` | Tableau de bord, graphique de CA, bénéfices |
| `UseCases` | Huit types d'établissements |
| `Testimonials` | Avis clients + chiffres clés |
| `QuoteBuilder` | Configurateur de devis interactif et formulaire |
| `FaqSection` | FAQ en accordéon |
| `FinalCta` | Appel final, compteur de créneaux, carte d'activité |

## Vérification visuelle

`scripts/screenshot.mjs` pilote Chrome/Edge via le protocole DevTools pour produire des
captures de contrôle (aucune dépendance) :

```bash
npm run dev
node scripts/screenshot.mjs http://localhost:3000 .preview/home.png 1440 2600
node scripts/screenshot.mjs http://localhost:3000 .preview/home-bas.png 1440 2600 9400
node scripts/screenshot.mjs http://localhost:3000 .preview/mobile.png 390 2200
```

Le script force l'état « révélé » des animations et neutralise les transitions, car
`IntersectionObserver` ne se déclenche pas de manière fiable en mode headless.
`scripts/probe.mjs` affiche les mesures de viewport et de media queries pour diagnostiquer
la mise en page responsive.

## Personnalisation rapide

- **Nom, téléphone, e-mail, URLs** : `src/lib/design.ts` → `site`.
- **Menu principal** : `src/lib/navigation.ts`.
- **Couleurs et rayons** : bloc `@theme` de `src/app/globals.css` (+ miroir dans `design.ts`).
- **Sections affichées** : `src/app/page.tsx` — l'ordre des imports correspond à l'ordre de la page.

## Suite prévue

Toutes les pages de la navigation sont réalisées. Restent à brancher :

- le formulaire de démonstration (`components/sections/DemoForm.tsx` → `onSubmit`) sur un CRM ou une API ;
- le formulaire de devis de la home (`QuoteBuilder`) qui pointe encore vers `/demo` en `GET` ;
- la newsletter du pied de page (`action="/newsletter"`, route à créer) ;
- les liens de mentions légales et confidentialité, qui pointent provisoirement vers `/conformite`.

## Nom du produit

Le site parle de **Hopla-pad** (la marque), l'application s'appelle **CashPad** dans son
pied de page et sur ses écrans. Les maquettes reprennent ce dualisme pour rester fidèles
au produit réel. Pour aligner les deux, changer `site.name` dans `src/lib/design.ts`
et le libellé du composant `Logo`.

