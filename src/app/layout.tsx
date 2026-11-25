import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

/**
 * Polices auto-hébergées (fichiers variables, sous-ensemble latin).
 * `next/font/google` téléchargeait les polices à chaque build : une coupure ou une
 * limitation du CDN Google faisait échouer `npm run build` avec un
 * `TypeError: Cannot read properties of null (reading '1')` dans le loader.
 * Les fichiers sont versionnés dans `src/fonts/` (≈74 Ko au total), donc le build
 * est reproductible hors ligne et sans requête tierce.
 */
const inter = localFont({
  src: "../fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Roboto", "sans-serif"],
});

const jakarta = localFont({
  src: "../fonts/plus-jakarta-sans-latin.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Roboto", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hoplapad.fr"),
  title: {
    default: "Hopla-pad — La caisse enregistreuse qui encaisse aussi vite que vous servez",
    template: "%s | Hopla-pad",
  },
  description:
    "Hopla-pad est la suite logicielle complète pour restaurants, bars et commerces : prise de commande, encaissement, paiement à table, stocks, comptabilité et pilotage en temps réel. 100 % CHR, 100 % digitale.",
  keywords: [
    "caisse enregistreuse",
    "logiciel de caisse",
    "caisse restaurant",
    "encaissement",
    "paiement à table",
    "gestion de stock restaurant",
    "TPE restaurant",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Hopla-pad",
    title: "Hopla-pad — La caisse enregistreuse qui encaisse aussi vite que vous servez",
    description:
      "Une suite logicielle complète, personnalisable et intuitive pour piloter votre établissement de la prise de commande à l'encaissement.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ede7da",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="relative min-h-screen overflow-x-hidden antialiased">
        {/* Teinte d'ambiance globale, très discrète, rappelant le visuel */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-50 bg-[radial-gradient(120%_80%_at_50%_-10%,#faefe9_0%,transparent_55%),radial-gradient(90%_60%_at_100%_10%,#eef3ef_0%,transparent_50%),radial-gradient(90%_70%_at_0%_20%,#eef3ef_0%,transparent_50%)]"
        />
        <div aria-hidden className="grain-layer pointer-events-none fixed inset-0 -z-40" />
        <a
          href="#contenu"
          className="sr-only rounded-pill bg-vert px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100]"
        >
          Aller au contenu
        </a>
        <SiteHeader />
        <main id="contenu">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
