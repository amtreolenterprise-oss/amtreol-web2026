import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal, StaggerGrid } from "@/components/Reveal";
import { JourneyStrip } from "@/components/JourneyStrip";
import { PROTECTION_SYSTEM } from "@/lib/site";

export const metadata: Metadata = {
  title: "Manufacturing & Quality | Amtreol Enterprise",
  description:
    "Raw material to protection journey, the Amtreol Protection System, quality at every layer and dispatch-wise COA."
};

export default function ManufacturingQualityPage() {
  return (
    <main>
      <section className="section" style={{ paddingTop: 150 }}>
        <Reveal>
          <div className="eyebrow">Manufacturing & Quality</div>
          <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4.6rem)" }}>
            Quality is not a step.
            <br />
            <span className="gradient-text">It&rsquo;s every layer.</span>
          </h1>
        </Reveal>
      </section>

      {/* Raw material → protection journey */}
      <JourneyStrip />

      {/* Protection system */}
      <section className="section">
        <SectionHeader
          eyebrow="The Amtreol Protection System"
          title="Six controls. Zero guesswork."
        />
        <StaggerGrid
          className="grid"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", marginTop: 40 }}
        >
          {PROTECTION_SYSTEM.map(([title, text], i) => (
            <div className="card" key={title}>
              <span className="num">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </StaggerGrid>
      </section>

      {/* Factory capability — safe wording, no machinery disclosure */}
      <section className="section dark-band">
        <SectionHeader
          eyebrow="Factory Capability"
          title="Capacity that flexes with your specification."
          lead="Our production output depends on micron, width, size and product type — so instead of quoting one number, we quote your number. Share your specification and we confirm realistic lead time and quantity."
        />
        <Reveal delay={0.1}>
          <div className="chips" style={{ marginTop: 26 }}>
            {[
              "Custom micron control",
              "Custom width & size",
              "Color on request",
              "Flexible batch from 50 kg each size",
              "Lead time confirmed per specification"
            ].map((c) => (
              <span className="chip" key={c}>{c}</span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Documents */}
      <section className="section" id="documents" style={{ scrollMarginTop: 90 }}>
        <SectionHeader eyebrow="Documentation" title="Trust, in writing." />
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", marginTop: 40 }}>
          <Reveal>
            <div className="card" style={{ height: "100%" }}>
              <h3>Material Assurance Document</h3>
              <p>
                Confirms the material family, food-contact consciousness and handling
                suitability of your supplied product. Shared during discussion.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="card" style={{ height: "100%" }}>
              <h3>Industry Capability Document</h3>
              <p>
                Maps Amtreol products, micron ranges and applications to your industry
                so your team can specify with confidence.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="card" style={{ height: "100%" }}>
              <h3>Certificate of Analysis (COA)</h3>
              <p>
                Original COA is provided dispatch-wise with your goods. Public samples
                are watermarked — originals travel only with your material.
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.2}>
          <p style={{ marginTop: 26, fontSize: "0.85rem" }}>
            Note: machine brands and models are not disclosed. Original COA documents are
            never published publicly — watermarked samples available on request.
          </p>
          <div style={{ marginTop: 16 }}>
            <Link className="button primary" href="/about-contact#quote">Request Documents</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
