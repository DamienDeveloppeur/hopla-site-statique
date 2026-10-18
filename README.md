# Caisséo — site promotionnel

Site promotionnel pour un logiciel de caisse enregistreuse, construit avec **Next.js 15
(App Router)**, **TypeScript** et **Tailwind CSS 4**.

Le contenu et l'arborescence éditoriale s'inspirent de [laddition.com/fr](https://www.laddition.com/fr)
(hero, preuve sociale, produit phare, modules, fonctionnalités, paiement, reporting,
témoignages, devis, FAQ, appel final), mais **l'identité visuelle est entièrement nouvelle** :
elle reprend le langage graphique du visuel de référence fourni — dégradés pastel
rose → lilas → menthe, verre dépoli, halos lumineux, formes très arrondies, boutons pilule
noirs avec pastille à chevrons, maquettes produit flottantes.

## Démarrage

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # build de production
pnpm start      # serveur de production
```

> **Note d'installation** — le registre npm utilisé ici ne publie pas encore toutes les
> dépendances de `tailwindcss@4.3.x` (`postcss@^8.5.16`, `jiti@^2.7.0` sont absents).
> Le projet est donc épinglé sur **Tailwind 4.2.2**, avec le binaire natif
> `@tailwindcss/oxide-win32-x64-msvc` déclaré explicitement pour Windows x64.
> Sur une autre plateforme, remplacer ce dernier par le binaire correspondant
> (`oxide-darwin-arm64`, `oxide-linux-x64-gnu`, …).

## Structure

```
src/
├─ app/
│  ├─ layout.tsx        # fonts (Plus Jakarta Sans + Inter), métadonnées SEO, ambiance de fond
│  ├─ globals.css       # design system : tokens @theme, utilitaires (glass, grain, reveal…)
│  └─ page.tsx          # page d'accueil : assemblage des sections
├─ lib/
│  ├─ design.ts         # tokens JS : couleurs, dégradés, halos, tons, helpers cn()
│  └─ navigation.ts     # arborescence du menu principal
└─ components/
   ├─ layout/           # Container, Section, SiteHeader, SiteFooter
   ├─ primitives/       # Button, Pill/IconTile, GlassCard, SectionHeading, Logo, Reveal, Decor, icons
   ├─ mockups/          # maquettes produit (caisse, terminal, notifications, graphiques)
   └─ sections/         # les 12 sections de la home
```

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
| `PaymentShowcase` | Caisséo Pay+ sur fond sombre, terminal reconstitué |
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
pnpm dev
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

Seule la page d'accueil est réalisée à ce stade. Les routes du menu (`/tarifs`,
`/fonctionnalites`, `/paiement`, `/demo`, …) sont référencées mais pas encore créées,
et le formulaire de devis pointe vers `/demo` en `GET` — à brancher sur le back-office.
