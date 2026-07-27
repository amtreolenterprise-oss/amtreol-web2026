"use client";

import { Reveal } from "./Reveal";

export function QualityDocumentation() {
  return (
    <section className="section quality-docs">
      <Reveal>
        <div className="section-header-center">
          <div className="eyebrow">Quality & Documentation</div>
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
                  Complete overview of Amtreol's manufacturing capability,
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

      <Reveal delay={0.3}>
        <div className="docs-note">
          <p>
            <strong>Document Policy:</strong> Original Certificate of Analysis provided
            with every dispatch. Industry Capability and Material Assurance documents
            available for serious inquiries after discussion.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
