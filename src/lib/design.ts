/**
 * Point d'entrée unique du design system Caisséo.
 * Tout composant doit puiser ses couleurs/rayons/ombres ici plutôt qu'en dur.
 */

export const site = {
  name: "Caisséo",
  tagline: "La caisse enregistreuse qui encaisse aussi vite que vous servez.",
  phone: "01 84 60 12 40",
  phoneHref: "tel:+33184601240",
  email: "bonjour@caisseo.fr",
  demoHref: "/demo",
  loginHref: "/connexion",
} as const;

/** Dégradés de fond, repris du visuel de référence. */
export const gradients = {
  blush: "bg-[linear-gradient(150deg,#fdf2f7_0%,#f7cee3_52%,#e0cdf6_100%)]",
  lilac: "bg-[linear-gradient(150deg,#f7f2fd_0%,#e0cdf6_50%,#bcd8f6_100%)]",
  mint: "bg-[linear-gradient(150deg,#f2fbfa_0%,#b6e8e0_52%,#dbeafb_100%)]",
  sand: "bg-[linear-gradient(150deg,#fdf7ee_0%,#f6dfbb_54%,#f7cee3_100%)]",
  dusk: "bg-[linear-gradient(140deg,#efe4fa_0%,#c9a9ee_48%,#e58cbe_100%)]",
  lagoon: "bg-[linear-gradient(140deg,#d9f3ee_0%,#92bdee_55%,#c9a9ee_100%)]",
  cloud: "bg-[linear-gradient(180deg,#ffffff_0%,#fafafa_46%,#f2f4f8_100%)]",
  ink: "bg-[linear-gradient(140deg,#16161a_0%,#0b0b0d_60%,#1b1a22_100%)]",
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
    pill: "bg-blush-50 text-[#a63a72] ring-blush-200/70",
    icon: "bg-blush-100 text-[#c04b83]",
    border: "border-blush-200/60",
  },
  lilac: {
    pill: "bg-lilac-50 text-[#6d3fb0] ring-lilac-200/70",
    icon: "bg-lilac-100 text-[#7c4cc4]",
    border: "border-lilac-200/60",
  },
  mint: {
    pill: "bg-mint-50 text-[#17756a] ring-mint-200/70",
    icon: "bg-mint-100 text-[#1d8a7d]",
    border: "border-mint-200/60",
  },
  sky: {
    pill: "bg-sky-soft-50 text-[#2360a8] ring-sky-soft-200/70",
    icon: "bg-sky-soft-100 text-[#2b6fbe]",
    border: "border-sky-soft-200/60",
  },
  sand: {
    pill: "bg-sand-50 text-[#96601a] ring-sand-200/70",
    icon: "bg-sand-100 text-[#a86c1f]",
    border: "border-sand-200/60",
  },
  ink: {
    pill: "bg-ink-900/5 text-ink-700 ring-ink-900/10",
    icon: "bg-ink-900 text-white",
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
