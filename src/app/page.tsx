import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { ModulesShowcase } from "@/components/sections/ModulesShowcase";
import { LoyaltyTeaser } from "@/components/sections/LoyaltyTeaser";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { PaymentShowcase } from "@/components/sections/PaymentShowcase";
import { ReportingShowcase } from "@/components/sections/ReportingShowcase";
import { UseCases } from "@/components/sections/UseCases";
import { Testimonials } from "@/components/sections/Testimonials";
import { QuoteBuilder } from "@/components/sections/QuoteBuilder";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LogoMarquee />
      <ProductShowcase />
      <ModulesShowcase />
      <LoyaltyTeaser />
      <FeatureGrid />
      <PaymentShowcase />
      <ReportingShowcase />
      <UseCases />
      <Testimonials />
      <QuoteBuilder />
      <FaqSection />
      <FinalCta />
    </>
  );
}
