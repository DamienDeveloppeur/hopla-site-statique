import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.caisseo.fr"),
  title: {
    default: "Caisséo — La caisse enregistreuse qui encaisse aussi vite que vous servez",
    template: "%s | Caisséo",
  },
  description:
    "Caisséo est la suite logicielle complète pour restaurants, bars et commerces : prise de commande, encaissement, paiement à table, stocks, comptabilité et pilotage en temps réel. 100 % CHR, 100 % digitale.",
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
    siteName: "Caisséo",
    title: "Caisséo — La caisse enregistreuse qui encaisse aussi vite que vous servez",
    description:
      "Une suite logicielle complète, personnalisable et intuitive pour piloter votre établissement de la prise de commande à l'encaissement.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f4f4f2",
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
          className="pointer-events-none fixed inset-0 -z-50 bg-[radial-gradient(120%_80%_at_50%_-10%,#fdf2f7_0%,transparent_55%),radial-gradient(90%_60%_at_100%_10%,#f7f2fd_0%,transparent_50%),radial-gradient(90%_70%_at_0%_20%,#eefaf7_0%,transparent_50%)]"
        />
        <div aria-hidden className="grain-layer pointer-events-none fixed inset-0 -z-40" />
        {children}
      </body>
    </html>
  );
}
