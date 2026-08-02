"use client";

import { HomeTransition } from "@/components/HomeTransition";
import { TrustBar } from "@/components/TrustBar";
import { CompanyOverview } from "@/components/CompanyOverview";
import { ProductSelector } from "@/components/ProductSelector";
import { MaterialGuide } from "@/components/MaterialGuide";
import { Certifications } from "@/components/Certifications";
import { IndustriesPreview } from "@/components/IndustriesPreview";
import { ManufacturingJourney } from "@/components/ManufacturingJourney";
import { ProtectionSystem } from "@/components/ProtectionSystem";
import { QualityDocumentation } from "@/components/QualityDocumentation";
import { QuickProductionNotes } from "@/components/QuickProductionNotes";
import { FaqSection } from "@/components/FaqSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FinalCTA } from "@/components/FinalCTA";

/** Full premium landing page — sections match the technical journey navigator. */
export function HomeClient() {
  return (
    <main>
      <HomeTransition />
      <TrustBar />
      <CompanyOverview />
      <section id="what-we-manufacture">
        <ProductSelector />
      </section>
      <section id="made-for-your-material">
        <MaterialGuide />
      </section>
      <Certifications />
      <IndustriesPreview />
      <ManufacturingJourney />
      <section id="protection-system">
        <ProtectionSystem />
      </section>
      <section id="quality-documentation">
        <QualityDocumentation />
      </section>
      <QuickProductionNotes />
      <FaqSection />
      <TestimonialsSection />
      <section id="final-cta">
        <FinalCTA />
      </section>
    </main>
  );
}
