import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal, StaggerGrid } from "@/components/Reveal";
import { Industries3D } from "@/components/3d/Scenes";
import { INDUSTRIES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industries We Serve | Amtreol Enterprise",
  description:
    "Chemical, pharma, food ingredients, agriculture, textile, logistics, beverage, FMCG, export and engineering — packaging that understands industry."
};

export default function IndustriesPage() {
  return (
    <main>
      <section className="hero" style={{ minHeight: "92vh" }}>
        <div className="hero-canvas">
          <Industries3D />
        </div>
        <div className="hero-content">
          <Reveal>
            <div className="eyebrow">Industries We Serve</div>
            <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4.6rem)" }}>
              Ten industries.
              <br />
              <span className="gradient-text">One promise: protection.</span>
            </h1>
            <p style={{ maxWidth: 560, marginTop: 18, fontSize: "1.05rem" }}>
              Chemical drums, pharma capsules, water bottles, grain sacks, fabric
              rolls, export cartons — everything orbiting one core: engineered
              protection. Different materials fail in different ways, so we start
              with your industry and build the liner, film or tube around it.
            </p>
          </Reveal>
        </div>
        <div className="scroll-hint">
          <span>Scroll</span>
          <div className="line" />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <StaggerGrid
          className="grid"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}
        >
          {INDUSTRIES.map(([name, text], i) => (
            <div className="card" key={name} style={{ height: "100%" }}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          ))}
        </StaggerGrid>
      </section>

      <section className="section dark-band">
        <SectionHeader
          eyebrow="Industry Capability Document"
          title="Proof, on paper."
          lead="Our Industry Capability Document maps products, micron ranges and use-cases per industry. Request it with your inquiry — we share it during discussion."
        />
        <Reveal delay={0.1}>
          <div style={{ marginTop: 26, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link className="button primary" href="/about-contact#quote">Request Document</Link>
            <Link className="button" href="/products">See Products</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
