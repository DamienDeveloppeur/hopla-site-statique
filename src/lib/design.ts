/**
 * Point d'entrée unique du design system Caisséo.
 * Tout composant doit puiser ses couleurs/rayons/ombres ici plutôt qu'en dur.
 */

export const site = {
  name: "Hopla-pad",
  product: "Hopla",
  tagline: "La caisse qui encaisse aussi vite que vous servez.",
  phone: "01 84 60 12 40",
  phoneHref: "tel:+33184601240",
  email: "bonjour@hoplapad.fr",
  demoHref: "/demo",
  loginHref: "/connexion",
} as const;

/** Dégradés de fond (CHARTE-GRAPHIQUE.md § 2.4). Clés historiques conservées. */
export const gradients = {
  blush: "bg-[linear-gradient(150deg,#faefe9_0%,#f3ddd1_52%,#ede7da_100%)]",
  lilac: "bg-[linear-gradient(150deg,#eef3ef_0%,#d9e5dc_50%,#ede7da_100%)]",
  mint: "bg-[linear-gradient(150deg,#f6f8f2_0%,#b3cbb9_52%,#e6dfcf_100%)]",
  sand: "bg-[linear-gradient(150deg,#f9f3e8_0%,#f2e4c4_54%,#f3ddd1_100%)]",
  dusk: "bg-[linear-gradient(140deg,#d9e5dc_0%,#7fa58c_48%,#c27050_100%)]",
  lagoon: "bg-[linear-gradient(140deg,#d9e5dc_0%,#2f5a40_55%,#1e3d2a_100%)]",
  cloud: "bg-[linear-gradient(180deg,#f9f3e8_0%,#f8f4ee_46%,#ede7da_100%)]",
  ink: "bg-[linear-gradient(140deg,#1e3d2a_0%,#14291c_60%,#2f5a40_100%)]",
} as const;

export type GradientKey = keyof typeof gradients;

/** Halos lumineux flous utilisés en arrière-plan. */
export const glows = {
  blush: "bg-blush-300/60",
  lilac: "bg-lilac-300/60",
  mint: "bg-mint-300/60",
  sky: "bg-sky-soft-300/60",
  sand: "bg-sand-300/55",
} as const;

export type GlowKey = keyof typeof glows;

/** Palette de teintes pour les pastilles (tags) du visuel. */
export const tones = {
  blush: {
    pill: "bg-blush-50 text-terracotta-fonce ring-blush-200/70",
    icon: "bg-blush-100 text-terracotta-fonce",
    border: "border-blush-200/60",
  },
  lilac: {
    pill: "bg-lilac-50 text-vert ring-lilac-200/70",
    icon: "bg-lilac-100 text-vert-clair",
    border: "border-lilac-200/60",
  },
  mint: {
    pill: "bg-mint-50 text-[#4d6b2f] ring-mint-200/70",
    icon: "bg-mint-100 text-[#587a36]",
    border: "border-mint-200/60",
  },
  sky: {
    pill: "bg-sky-soft-50 text-brun ring-sky-soft-200/70",
    icon: "bg-sky-soft-100 text-brun",
    border: "border-sky-soft-200/60",
  },
  sand: {
    pill: "bg-sand-50 text-[#7a5416] ring-sand-200/70",
    icon: "bg-sand-100 text-[#8a5f1c]",
    border: "border-sand-200/60",
  },
  ink: {
    pill: "bg-ink-900/5 text-ink-700 ring-ink-900/10",
    icon: "bg-vert text-ivoire",
    border: "border-ink-900/10",
  },
} as const;

export type Tone = keyof typeof tones;

/** Micro-animations utilitaires. */
export const motion = {
  hoverLift: "transition-transform duration-500 ease-out hover:-translate-y-1.5",
  hoverScale: "transition-transform duration-500 ease-out hover:scale-[1.03]",
  smooth: "transition-all duration-300 ease-out",
} as const;

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
