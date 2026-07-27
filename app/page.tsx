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
            <div className="eyebrow">INDUSTRIAL PACKAGING SOLUTIONS</div>
            <h1>
              Beyond Bags.
              <br />
              <span className="gradient-text">Engineered Industrial Protection.</span>
            </h1>
            <p className="lead">
              Application-based packaging solutions — custom liner bags, films, and tubes
              built around your specific requirements for size, micron, and protection.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 34 }}>
              <Link className="button primary" href="/products">Explore Products</Link>
              <Link className="button" href="/about-contact#quote">Tell Us Your Material</Link>
            </div>
            <div className="micro-trust">
              Custom size • Custom micron • Color options • 50 kg minimum
            </div>
          </Reveal>
        </div>
        <div className="scroll-hint">
          <span>Scroll</span>
          <div className="line" />
        </div>
      </section>

      {/* 2 — WHAT WE MANUFACTURE */}
      <section className="section">
        <SectionHeader
          eyebrow="What We Manufacture"
          title="Six engineered product lines."
          lead="Select any product to see its 3D application — each designed for specific protection needs."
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