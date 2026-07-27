import Link from "next/link";
import { Hero3D } from "@/components/3d/Scenes";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { ProductSelector } from "@/components/ProductSelector";
import { MaterialGuide } from "@/components/MaterialGuide";
import { ManufacturingJourney } from "@/components/ManufacturingJourney";
import { ProtectionSystem } from "@/components/ProtectionSystem";
import { IndustriesPreview } from "@/components/IndustriesPreview";
import { QualityDocumentation } from "@/components/QualityDocumentation";
import { FinalCTA } from "@/components/FinalCTA";
import { INDUSTRIES } from "@/lib/site";

export default function Home() {
  return (
    <main>
      {/* 1 — CINEMATIC 3D HERO UNIVERSE */}
      <section className="hero">
        <Hero3D />
        <div className="hero-content">
          <Reveal>
            <div className="eyebrow">INDUSTRIAL PROTECTION SYSTEMS</div>
            <h1>
              Engineered Protection
              <br />
              <span className="gradient-text">For Critical Materials</span>
            </h1>
            <p className="lead">
              Premium industrial packaging solutions designed for your specific material requirements — custom sizes, micron precision, and application-specific protection for sensitive, hazardous, and high-value products.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 34 }}>
              <Link className="button primary" href="/products">Explore Solutions</Link>
              <Link className="button" href="/about-contact#quote">Get Custom Packaging</Link>
            </div>
          </Reveal>
        </div>
        <div className="scroll-hint">
          <span>Explore</span>
          <div className="line" />
        </div>
      </section>

      {/* 2 — INTERACTIVE PRODUCT STAGE */}
      <section className="section">
        <SectionHeader
          eyebrow="Our Product Systems"
          title="Engineered for Your Application"
          lead="Select any product to explore its 3D application — each system is designed for specific protection requirements and material compatibility."
        />
        <Reveal delay={0.1}>
          <ProductSelector />
        </Reveal>
      </section>

      {/* 3 — MADE FOR YOUR MATERIAL */}
      <MaterialGuide />

      {/* 4 — RAW MATERIAL TO PROTECTION */}
      <ManufacturingJourney />

      {/* 5 — AMTREOL PROTECTION SYSTEM */}
      <ProtectionSystem />

      {/* 6 — INDUSTRIES PREVIEW */}
      <IndustriesPreview />

      {/* 7 — QUALITY & DOCUMENTATION */}
      <QualityDocumentation />

      {/* 8 — FINAL CTA */}
      <FinalCTA />
    </main>
  );
}