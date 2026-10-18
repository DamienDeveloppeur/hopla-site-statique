import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/sections/HeroSection";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { ModulesShowcase } from "@/components/sections/ModulesShowcase";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { PaymentShowcase } from "@/components/sections/PaymentShowcase";
import { ReportingShowcase } from "@/components/sections/ReportingShowcase";
import { UseCases } from "@/components/sections/UseCases";
import { Testimonials } from "@/components/sections/Testimonials";
import { QuoteBuilder } from "@/components/sections/QuoteBuilder";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main id="contenu">
        <HeroSection />
        <LogoMarquee />
        <ProductShowcase />
        <ModulesShowcase />
        <FeatureGrid />
        <PaymentShowcase />
        <ReportingShowcase />
        <UseCases />
        <Testimonials />
        <QuoteBuilder />
        <FaqSection />
        <FinalCta />
      </main>

      <SiteFooter />
    </>
  );
}
