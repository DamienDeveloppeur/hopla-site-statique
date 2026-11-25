# Charte graphique — Hopla-pad & Hopla

> Source de vérité du site promotionnel. Toute valeur (couleur, rayon, ombre, police, ton) vient d'ici ;
> `src/app/globals.css` et `src/lib/design.ts` doivent la reprendre à l'identique.
> Rédigée le 25 nov. 2026. **Appliquée au code le 25 nov. 2026** (tokens, `design.ts`, logo, pages Hopla / Fidélité / Marketing / Statistiques).
>
> **Principe directeur** : on garde le **design** du site actuel (formes très arrondies, verre dépoli, halos,
> boutons pilule, maquettes flottantes, mêmes polices) mais on remplace sa palette pastel rose / lilas / menthe par la
> **palette de l'application de caisse** (« bistro » : vert forêt, terracotta, sable, crème).
> Le site et l'app parlent ainsi la même langue visuelle.

---

## 1. Marque

| Élément | Valeur |
|---|---|
| **Hopla-pad** | L'application de caisse (ex-« CashPad » / « Caisséo » dans le code). Caisse, service à table, stocks, bilan, conformité, fidélité, marketing. |
| **Hopla** | Le produit de commande et de paiement par QR code pour les clients de l'établissement (Stripe). Un QR par comptoir ou par table. |
| Relation | **Hopla est un module de Hopla-pad**, pas un produit concurrent : Hopla-pad encaisse au comptoir, Hopla encaisse depuis le téléphone du client. Même compte, même catalogue, mêmes clôtures. |
| Signature | « La caisse qui encaisse aussi vite que vous servez. » (reprise de la baseline actuelle, à valider) |
| Typographie du nom | `Hopla-pad` : H majuscule, reste en minuscules, un seul mot. `Hopla` : idem. Jamais « HOPLA-PAD », jamais « Hopla Pad ». |
| Domaine / e-mail | À fixer (le code utilise encore `caisseo.fr`, `bonjour@caisseo.fr`). |

**À renommer dans le code** : `site.name`, `Logo.tsx`, `layout.tsx` (titres, OpenGraph, `metadataBase`), `README.md`,
tous les « Caisséo » (≈ 20 fichiers sous `src/`).

### 1.1 Logotype

- **Monogramme** : tuile arrondie (`radius 0.75rem`, 36 px en taille md) en **vert bistro** avec un reflet ivoire
  d'1 px en haut ; pictogramme tiroir-caisse **ivoire** (remplace le dégradé rose → lilas → menthe actuel).
- **Mot** : Plus Jakarta Sans 800, interlettrage −0,03 em, `ink` sur fond clair, `ivoire` sur fond vert.
- **Variante Hopla** : même tuile en **terracotta**, pictogramme ivoire (QR stylisé) ; le mot « Hopla » suit les mêmes règles.
- Zone de protection : 1 × la hauteur de la tuile. Taille minimale : 24 px de haut.

---

## 2. Couleurs

### 2.1 Palette de marque (valeurs exactes de l'app : `constants/colors.ts`)

| Token | Hex | Usage |
|---|---|---|
| `vert` (Vert bistro) | `#1E3D2A` | **Couleur principale** : boutons pilule, bandeaux, titres de section sombres, logo |
| `vert-clair` | `#2F5A40` | Survol / actif du vert, dégradés sombres |
| `terracotta` | `#C27050` | **Accent** : prix, chiffres clés, pastilles, liens secondaires, logo Hopla |
| `sable` | `#EDE7DA` | **Fond général** de page (remplace `canvas #f4f4f2`) |
| `creme` | `#F9F3E8` | Fond des cartes et panneaux (remplace `surface #fff`) |
| `ivoire` | `#F8F4EE` | Texte et icônes sur fond vert ou terracotta |
| `encre` | `#262218` | Texte principal et titres (remplace `ink-900`) |
| `brun` | `#6B5F52` | Texte secondaire, icônes inactives |
| `sable-clair` | `#E6DFCF` | Zones neutres, barres d'onglets, séparations fortes |
| `bordure` | `#D5CEBD` | Contours et séparateurs |
| `rouge` | `#C23030` | Erreurs, actions destructives |
| `succes` | `#27AE60` | Validations (puces, coches, « encaissé »). Texte : utiliser `succes-fonce` |

### 2.2 Teintes dérivées (propres au site)

Calculées à partir de la palette pour les halos, pastilles et dégradés. **Ne pas en inventer d'autres.**

| Token | Hex | Usage |
|---|---|---|
| `vert-50` | `#EEF3EF` | Fond de pastille « vert » |
| `vert-100` | `#D9E5DC` | Icône sur tuile verte claire |
| `vert-200` | `#B3CBB9` | Halo vert, bordure de pastille |
| `vert-300` | `#7FA58C` | Halo fort |
| `vert-profond` | `#14291C` | Fond le plus sombre (pied de page, bandeau CTA) |
| `terracotta-50` | `#FAEFE9` | Fond de pastille « terracotta » |
| `terracotta-100` | `#F3DDD1` | Icône sur tuile terracotta claire |
| `terracotta-200` | `#E8BFA9` | Halo terracotta, bordure |
| `terracotta-300` | `#D79A7C` | Halo fort |
| `terracotta-fonce` | `#9A4F31` | **Texte terracotta sur fond crème** (le `#C27050` n'y fait que 3,3 : 1) |
| `succes-fonce` | `#1B7A43` | Texte « succès » sur fond crème |
| `ocre-100` | `#F2E4C4` | Pastille « sable doré » (statuts, avertissements doux) |
| `ocre-300` | `#D9B877` | Halo doré |

### 2.3 Thèmes de la caisse (à montrer, pas à utiliser pour le site)

L'app propose 6 thèmes (`lib/pos/themes.ts`). Le site peut les présenter dans la page « Personnalisation » ; son
propre habillage reste **Forêt**.

| Thème | Primaire | Accent |
|---|---|---|
| **Forêt** (défaut) | `#1E3D2A` | `#C27050` |
| Marine | `#1B3D6B` | `#E09840` |
| Bordeaux | `#6B1A2A` | `#D4956A` |
| Ardoise | `#2D3748` | `#68B2A0` |
| Café | `#4A2C1A` | `#C49460` |
| Nuit | `#2D1A4A` | `#A078D0` |

### 2.4 Dégradés et halos

Les dégradés remplacent `blush / lilac / mint / sky / sand / dusk / lagoon` (mêmes noms de clés dans `design.ts`
pour éviter de toucher tous les composants ; seules les valeurs changent).

| Clé | Dégradé (150°) | Usage |
|---|---|---|
| `blush` → **terracotta** | `#FAEFE9 0%` → `#F3DDD1 52%` → `#EDE7DA 100%` | Tuile chaude |
| `lilac` → **vert** | `#EEF3EF 0%` → `#D9E5DC 50%` → `#EDE7DA 100%` | Tuile verte douce |
| `mint` → **sauge** | `#F6F8F2 0%` → `#B3CBB9 52%` → `#E6DFCF 100%` | Tuile fraîche |
| `sand` | `#F9F3E8 0%` → `#F2E4C4 54%` → `#F3DDD1 100%` | Tuile dorée |
| `dusk` | 140° `#D9E5DC 0%` → `#7FA58C 48%` → `#C27050 100%` | Visuel héros |
| `lagoon` | 140° `#D9E5DC 0%` → `#2F5A40 55%` → `#1E3D2A 100%` | Bandeaux sombres |
| `cloud` | 180° `#F9F3E8 0%` → `#F8F4EE 46%` → `#EDE7DA 100%` | Fond de carte |
| `ink` → **forêt** | 140° `#1E3D2A 0%` → `#14291C 60%` → `#2F5A40 100%` | CTA final, pied de page |

- **Texte dégradé** (`text-gradient-brand`) : `terracotta #C27050` → `vert-clair #2F5A40` (100°). Réservé à **un mot par titre**.
- **Halos** : cercles flous (`blur 80–120 px`) à 55–60 % d'opacité en `terracotta-200`, `vert-200`, `ocre-300`. Jamais plus de deux par section.
- **Sélection de texte** : fond `terracotta-200`, texte `encre`. **Focus** : contour 2 px `terracotta`, décalage 3 px.

### 2.5 Contrastes (WCAG, mesurés)

| Combinaison | Ratio | Verdict |
|---|---|---|
| ivoire sur vert | 10,9 | AAA, texte courant |
| encre sur sable / crème | 12,9 / 14,4 | AAA |
| brun sur crème / sable | 5,6 / 5,0 | AA, texte courant |
| vert sur crème | 10,8 | AAA |
| rouge sur crème | 5,1 | AA |
| terracotta-fonce sur crème | 5,4 | AA, texte courant |
| **terracotta sur crème** | **3,3** | **Gros texte (≥ 24 px ou 19 px gras), prix, pictos uniquement** |
| **ivoire sur terracotta** | **3,4** | **Boutons ≥ 18 px gras ou pastilles décoratives** |
| **succès sur crème** | **2,6** | **Interdit en texte** ; utiliser `succes-fonce` (4,9) |

---

## 3. Typographie (inchangée)

| Rôle | Police | Graisse | Réglages |
|---|---|---|---|
| Titres `h1`–`h4`, chiffres clés, nom de marque | **Plus Jakarta Sans** (variable 200–800, `src/fonts/plus-jakarta-sans-latin.woff2`) | 800 | interlettrage −0,032 em, `text-wrap: balance` |
| Texte, interface, boutons | **Inter** (variable 100–900, `src/fonts/inter-latin.woff2`) | 400 / 500 / 600 | `font-feature-settings: "cv11", "ss01"`, `text-wrap: pretty` |

Polices auto-hébergées (pas de Google Fonts : le build doit rester reproductible hors ligne).

Échelle indicative :

| Niveau | Taille | Graisse |
|---|---|---|
| Titre héros | `clamp(2.5rem, 6vw, 4.75rem)` | 800 |
| Titre de section | `clamp(2rem, 4vw, 3rem)` | 800 |
| Sous-titre | 1,25 rem | 600 |
| Texte | 1 rem / 1,0625 rem | 400 |
| Légende, pastille | 0,75 rem | 600 |

---

## 4. Forme, matière, mouvement (inchangés)

### 4.1 Rayons

| Token | Valeur | Usage |
|---|---|---|
| `radius-pill` | 999 px | Boutons, pastilles, champs courts |
| `radius-tile` | 1,5 rem (24 px) | Petites tuiles, icônes |
| `radius-card` | 2 rem (32 px) | Cartes |
| `radius-shell` | 2,75 rem (44 px) | Coque de téléphone / tablette |
| `radius-frame` | 3,25 rem (52 px) | Cadre extérieur d'une maquette |

### 4.2 Ombres (teintées vert-encre au lieu du noir pur)

| Token | Valeur |
|---|---|
| `shadow-soft` | `0 1px 2px rgba(38,34,24,.05), 0 8px 24px -12px rgba(38,34,24,.14)` |
| `shadow-card` | `0 2px 4px rgba(38,34,24,.04), 0 24px 48px -24px rgba(38,34,24,.18)` |
| `shadow-lift` | `0 4px 8px rgba(38,34,24,.05), 0 40px 80px -32px rgba(38,34,24,.24)` |
| `shadow-pill` | `0 12px 32px -12px rgba(30,61,42,.55)` (ombre verte sous les boutons) |

### 4.3 Verre dépoli

| Classe | Fond | Flou | Bordure |
|---|---|---|---|
| `glass` | `creme` à 72 % | `blur(20px) saturate(150%)` | `ivoire` à 60 %, reflet intérieur 1 px `ivoire` à 75 % |
| `glass-strong` | `creme` à 88 % | `blur(28px) saturate(160%)` | `ivoire` à 70 %, reflet à 90 % |

Le verre était blanc (`white`) : il passe en `creme` pour ne pas « blanchir » le fond sable.

### 4.4 Grain, lignes, animations

- **Grain** : calque SVG de bruit, opacité 3,5 %, `mix-blend-mode: multiply` (inchangé).
- **Lignes** : `rgba(38,34,24,.08)` ; fortes `rgba(38,34,24,.14)`.
- **Animations** : `marquee 38 s`, `float 7 s`, `float-slow 11 s`, `drift 16 s`, `pulse-ring 3,4 s`, apparition au scroll
  (`translateY(22px)` + fondu, 0,7 s, `cubic-bezier(.22,1,.36,1)`). `prefers-reduced-motion` coupe tout.

---

## 5. Composants

| Composant | Règle |
|---|---|
| **Bouton principal** | Pilule `vert`, texte `ivoire`, ombre `shadow-pill`, pastille à chevrons `ivoire` à 15 % à droite. Survol : `vert-clair`. |
| **Bouton secondaire** | Pilule `glass`, texte `encre`, bordure `bordure`. |
| **Bouton accent** (Hopla, CTA « Essayer ») | Pilule `terracotta`, texte `ivoire`, **18 px gras minimum** (contraste 3,4). |
| **Bouton sur fond vert** | Pilule `ivoire`, texte `vert`. |
| **Pastille / tag** | Fond `*-50`, texte `*-fonce`, anneau `*-200` à 70 %, `radius-pill`, 12 px 600. Familles : `vert`, `terracotta`, `ocre`, `neutre`. |
| **Carte** | `glass` + `radius-card` + `shadow-card`. Survol : `shadow-lift` et `translateY(-2px)`. |
| **Maquettes** | Coque `radius-shell` couleur `encre`, écran aux couleurs réelles de l'app (§ 2.1) ; flottement `float`. Captures : `public/app/*.png`. |
| **En-tête** | Fond `sable` à 80 % + flou, menu déroulant en `glass-strong`. |
| **Pied de page** | Dégradé `ink` (forêt), texte `ivoire`, liens `ivoire` à 70 %. |
| **Tableau de tarifs** | Colonne recommandée : fond `vert`, texte `ivoire`, étiquette `terracotta`. |

Les tons `blush / lilac / mint / sky / sand` de `tones` dans `design.ts` sont remappés ainsi :
`blush → terracotta`, `lilac → vert`, `mint → vert olive` (`#E4ECD9` / `#6F9450`), `sky → neutre brun`, `sand → ocre`.

---

## 6. Iconographie et images

- Icônes : trait 1,75 px, bouts arrondis, `currentColor` (jeu existant `icons.tsx`).
- Pastille d'icône : carré `radius-tile` en `*-100`, icône en `*-fonce`.
- Photos : chaleureuses, lumière naturelle, vrais établissements (bistrots, cafés, boulangeries) ; jamais de stock « bureau ».
  Voile `vert-profond` à 10 % pour les unifier.
- Captures d'écran : toujours de **vraies captures** de Hopla-pad, sur coque `radius-shell`. Pas de données réelles de clients.

---

## 7. Ton éditorial

- Tutoiement banni, **vouvoiement** chaleureux et direct. Phrases courtes, verbes d'action.
- Concret avant abstrait : un chiffre, un geste, un écran (« Le client scanne, vous voyez la commande arriver »).
- On parle **établissement, équipe, clients**, pas « utilisateurs » ni « solution ».
- Pas de superlatifs creux. Pas de promesse juridique (« 100 % conforme ») sans la référence : art. 88 CGI / NF525.
- Ne **jamais nommer un concurrent** sur le site. Les comparatifs vivent dans les documents internes.
- Prix en euros HT, format `49 € HT / mois`. Dates `25 novembre 2026`. Heures `8 h – 20 h`.

---

## 8. Architecture de contenu : ce que le site doit raconter

Le site actuel couvre la caisse, la conformité et le paiement. Il manque tout ce qui a été ajouté ensuite : **la
fidélité et le marketing**. Ces fonctions sont **incluses dans l'abonnement** (pas d'option payante à part).

### 8.1 Menu principal cible

| Entrée | Contenu |
|---|---|
| **La caisse** | Écran de caisse · Service à table · Catalogue & menus · Stocks · Hors ligne · Bilan |
| **Hopla** *(nouveau)* | Commande et paiement par QR · QR unique ou par table · Facture par e-mail · Paiement Stripe |
| **Fidélité** *(nouveau)* | Carte fidélité · Récompenses · Statuts · Parrainage · Espace client |
| **Marketing** *(nouveau)* | Campagnes SMS / e-mail · Relances automatiques · Avis Google · Fiche client · Statistiques |
| **Paiement** | Encaissement · Terminal SumUp |
| **Conformité** | Art. 88 CGI · Clôtures · Avoirs · Contrôle fiscal |
| **Tarifs** · **Avis** | — |

### 8.2 Fonctionnalités à présenter — Fidélité

| Fonction | Message pour le client final |
|---|---|
| **Carte fidélité digitale** | Le client la reçoit au comptoir en scannant un QR : pas d'appli à télécharger, pas de compte à créer. Valable 90 jours sur son téléphone, QR de carte à présenter en caisse. |
| **Deux mécaniques au choix** | **Points** (par euro dépensé) ou **tampons** (par passage). Un seul mode actif à la fois. |
| **Récompenses** | Remise en €, remise en %, ou produit offert ; coût en points, validité, usage unique ou répété. Appliquées en caisse comme une remise, **scellées dans la vente** (conformité préservée). |
| **Identification en caisse** | Les 4 derniers chiffres du téléphone, ou scan de la carte du client. Inscription express au comptoir. |
| **Statuts (paliers)** | Jusqu'à 5 niveaux sur 12 mois glissants, avec multiplicateur de points (×1 à ×3) et avantages. |
| **Boosters** | Points multipliés (×1,5 à ×5) sur une catégorie ou un produit, certains jours, sur une période. Exclusions possibles. |
| **Compteurs d'achats** | « 10 cafés achetés, le 11ᵉ offert » : objectif de 2 à 50, coupon émis automatiquement. |
| **Programmes ciblés (clubs)** | Étudiants, voisins, salariés d'une entreprise : remise ou multiplicateur réservé, adhésion manuelle ou selon une réponse de la fiche, justificatif demandé en caisse. |
| **Parrainage** | Code propre à chaque client, coupons parrain et filleul, plafond de 1 à 50 filleuls ; validé à la première vente du filleul. |
| **Espace client web** | Carte, solde, prochaine récompense, historique, profil, consentements, export RGPD, suppression du compte. Aux couleurs de l'établissement. |
| **Affiche « Carte fidélité »** | QR imprimable depuis la caisse, qui présente le programme à tout nouveau client. |

### 8.3 Fonctionnalités à présenter — Marketing et études clients

| Fonction | Message pour le client final |
|---|---|
| **Campagnes SMS et e-mail** | Assistant en 4 étapes : canal et modèle → audience → message et coupon → envoi. Envoi immédiat ou programmé, créneau lundi–samedi 8 h – 20 h, jours fériés exclus. |
| **Audience** | Seuls les clients **ayant consenti** sont visés. Ciblage par statut, inactivité, anniversaire, réponses à la fiche client. |
| **Messages personnalisés** | Variables `{prenom}`, `{offre}`, `{fin_offre}`, `{solde}`… ; compteur de SMS, aperçu SMS / e-mail. Mention STOP et lien de désinscription ajoutés automatiquement. |
| **Coupons** | Gratuits, à usage unique, avec date de fin. Rapport par campagne : envoyés, coupons utilisés, **chiffre d'affaires généré**, désinscriptions. |
| **Relances automatiques** | **Bienvenue**, **anniversaire** (N jours avant), **clients inactifs** (après N jours) : on les règle une fois, elles tournent seules. |
| **Avis Google** | QR « Votre avis compte » et invitation après N passages. Tous les clients sont envoyés vers Google, **sans tri** et **sans récompense** (règles de Google). |
| **Fiche client** | Jusqu'à 8 questions facultatives posées par l'établissement (« Votre boisson préférée ? »). Données sensibles refusées (santé, religion, opinions…). |
| **Statistiques de fidélité** | Tableau de bord sur 30 j / 90 j / 12 mois : CA des membres, panier moyen, fréquence, membres actifs et nouveaux, **membres en retard sur leur rythme**, **segments RFM**, **carte de chaleur** jour × créneau, canaux (comptoir, table, Hopla), **cohortes de rétention**, produits d'entrée et **associations de produits**, coût et efficacité des récompenses. |
| **« À retenir »** | Constats rédigés automatiquement à partir des chiffres (« 12 membres n'ont pas été vus depuis 3 semaines »). |

### 8.4 Argumentaire transversal

1. **Tout est dans la caisse** : pas d'outil de fidélité à brancher, pas de double saisie ; la remise fidélité part dans la vente scellée.
2. **Conforme** : NF525 / art. 88 CGI, RGPD (consentements, export, suppression), règles Google sur les avis, mention STOP.
3. **Sans friction pour le client** : pas d'appli, pas de SMS obligatoire, carte activée au comptoir.
4. **Mesurable** : chaque campagne et chaque coupon est rattaché à du chiffre d'affaires réel.
5. **Inclus dans l'abonnement** : aucun module payant en plus.

### 8.5 Mentions à ne pas faire

- Ne pas annoncer les cartes **Apple / Google Wallet**, la **roue de la fortune**, le **RCS**, les **pages mobiles** ni le **programme de groupe** : prévus, **non livrés**.
- Ne pas annoncer le **suivi des clics** des campagnes (non mesuré) ni la connexion par **code SMS** pour le client (masquée tant que le fournisseur n'est pas activé en production).
- Ne pas promettre l'envoi de SMS / e-mails avant que les clés Brevo et SMTP soient posées en production.

---

## 9. Plan de migration du code

| # | Étape | Fichiers |
|---|---|---|
| 1 | Remplacer les tokens couleur par ceux du § 2 (en gardant les noms de variables `--color-pos-*` pour les maquettes) | `src/app/globals.css` |
| 2 | Remapper `gradients`, `glows`, `tones` (§ 2.4, § 5) | `src/lib/design.ts` |
| 3 | Renommer la marque, nouveau logo (§ 1) | `Logo.tsx`, `layout.tsx`, `SiteHeader`, `SiteFooter`, `README.md` |
| 4 | Supprimer les couleurs en dur rose / lilas / menthe (`#e58cbe`, `#ab7fe4`, `#5cc2b5`, `#a63a72`…) | `Logo.tsx`, `design.ts`, sections |
| 5 | Ajouter les pages **Hopla**, **Fidélité**, **Marketing** et le menu (§ 8) | `src/app/hopla`, `src/app/fidelite`, `src/app/marketing`, `navigation.ts` |
| 6 | Régénérer les captures d'écran avec les écrans fidélité de l'app | `public/app/`, `.preview/` |
| 7 | Vérifier les contrastes (§ 2.5) et `npm run typecheck` / `npm run build` | — |
