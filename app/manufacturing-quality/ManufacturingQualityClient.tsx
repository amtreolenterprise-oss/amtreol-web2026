"use client";

import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { MANUFACTURING_STEPS, PROTECTION_SYSTEM } from "@/lib/site";

export function ManufacturingQualityClient() {
  return (
    <main>
      {/* Hero */}
      <section className="section" style={{ paddingTop: 150, paddingBottom: 60 }}>
        <Reveal>
          <div className="eyebrow">PROCESS • QUALITY • DOCUMENTATION</div>
          <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4.6rem)" }}>
            From Raw Material
            <br />
            <span className="gradient-text">to Final Protection.</span>
          </h1>
          <p style={{ maxWidth: 620, marginTop: 18, fontSize: "1.05rem", lineHeight: 1.7 }}>
            Every stage is controlled, verified and documented. This is how we ensure
            consistent protection you can trust for your material.
          </p>
          <div style={{ marginTop: 28, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link className="button primary" href="#process-flow">Explore Our Process</Link>
            <Link className="button" href="#documentation">View Documentation System</Link>
          </div>
        </Reveal>
      </section>

      {/* Process Flow */}
      <section className="section" id="process-flow" style={{ background: "var(--bg-2)" }}>
        <Reveal>
          <div className="section-header-center">
            <div className="eyebrow">Process Flow</div>
            <h2>From raw material to final protection.</h2>
            <p>Six controlled stages that ensure consistent quality and performance.</p>
          </div>
        </Reveal>

        <div className="process-flow">
          {MANUFACTURING_STEPS.map((step, i) => (
            <Reveal key={step.num} delay={i * 0.06}>
              <div className="process-step">
                <div className="process-step-num">{step.num}</div>
                <div className="process-step-line" />
                <div className="process-step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Protection System */}
      <section className="section">
        <Reveal>
          <div className="section-header-center">
            <div className="eyebrow">Amtreol Protection System</div>
            <h2>Built around your requirement.</h2>
            <p>
              Six engineered controls that ensure your packaging performs consistently —
              from material selection to final dispatch documentation.
            </p>
          </div>
        </Reveal>

        <div className="protection-system-grid">
          {PROTECTION_SYSTEM.map(([title, text], i) => (
            <Reveal key={title} delay={i * 0.05}>
              <div className="protection-card">
                <div className="protection-card-num">0{i + 1}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Quality Documentation */}
      <section className="section" id="documentation" style={{ background: "var(--bg-2)" }}>
        <Reveal>
          <div className="section-header-center">
            <div className="eyebrow">Quality Documentation</div>
            <h2>Documentation you can trust.</h2>
            <p>
              Original Certificate of Analysis provided with every dispatch.
              Premium documentation available for serious inquiries.
            </p>
          </div>
        </Reveal>

        <div className="docs-grid">
          {/* Industry Capability Document */}
          <Reveal delay={0.1}>
            <div className="doc-card premium">
              <div className="doc-content">
                <div className="doc-header">
                  <div className="doc-icon">📋</div>
                  <div className="doc-title">Industry Capability Document</div>
                </div>
                <div className="doc-body">
                  <p className="doc-desc">
                    Complete overview of Amtreol’s manufacturing capability,
                    product lines, and quality standards.
                  </p>
                  <div className="doc-meta">
                    <span>Premium Document</span>
                    <span>•</span>
                    <span>Available on Request</span>
                  </div>
                </div>
              </div>
              <div className="doc-tab">ICD</div>
            </div>
          </Reveal>

          {/* Material Assurance Document */}
          <Reveal delay={0.15}>
            <div className="doc-card premium">
              <div className="doc-content">
                <div className="doc-header">
                  <div className="doc-icon">🔬</div>
                  <div className="doc-title">Material Assurance Document</div>
                </div>
                <div className="doc-body">
                  <p className="doc-desc">
                    Technical specifications of raw materials and processing
                    standards for industrial packaging.
                  </p>
                  <div className="doc-meta">
                    <span>Premium Document</span>
                    <span>•</span>
                    <span>Available on Request</span>
                  </div>
                </div>
              </div>
              <div className="doc-tab">MAD</div>
            </div>
          </Reveal>

          {/* COA Sample */}
          <Reveal delay={0.2}>
            <div className="doc-card premium coa-sample">
              <div className="doc-watermark">
                SAMPLE FORMAT<br />
                NOT ORIGINAL
              </div>
              <div className="doc-content">
                <div className="doc-header">
                  <div className="doc-icon">✓</div>
                  <div className="doc-title">Certificate of Analysis (COA)</div>
                </div>
                <div className="doc-body">
                  <p className="doc-desc">
                    Original COA provided dispatch-wise with every order.
                    Includes micron verification and quality test results.
                  </p>
                  <div className="doc-meta">
                    <span>Dispatch-wise</span>
                    <span>•</span>
                    <span>Original Document</span>
                  </div>
                </div>
              </div>
              <div className="doc-tab coa-tab">COA</div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.25}>
          <div className="docs-note">
            <p>
              <strong>Document Policy:</strong> Original Certificate of Analysis provided
              with every dispatch. Industry Capability and Material Assurance documents
              available for serious inquiries after discussion.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Final CTA */}
      <section className="section" style={{ textAlign: "center" }}>
        <Reveal>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <div className="eyebrow" style={{ justifyContent: "center" }}>Next Step</div>
            <h2>Ready to protect your material?</h2>
            <p style={{ marginTop: 16, marginBottom: 32, lineHeight: 1.7 }}>
              Share your packaging requirements and we’ll provide the right solution
              with complete documentation and quality assurance.
            </p>
            <Link className="button primary" href="/about-contact#quote">
              Request Custom Solution
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
