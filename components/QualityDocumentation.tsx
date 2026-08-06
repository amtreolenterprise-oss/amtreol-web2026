"use client";

import { SectionIntro } from "@/lib/motion/choreography";
import { MotionReveal, MotionRevealGroup } from "@/lib/motion/MotionReveal";
import { DURATIONS, STAGGERS } from "@/lib/motion/tokens";

/** Document-Control Interface - Premium quality documentation system */
export function QualityDocumentation() {
  return (
    <section className="section">
      <SectionIntro
        eyebrow="Document-Control Interface"
        title="Documentation you can trust."
        copy="Original Certificate of Analysis with every dispatch, plus Material Assurance and Industry Capability documentation for qualified inquiries — traceability and quality checks you can verify."
      />

      <div className="quality-dashboard-full">
        {/* Quality Dashboard - Central control panel */}
        <MotionRevealGroup className="dashboard-panel" stagger={STAGGERS.tight} variant="mask" duration={DURATIONS.slow}>
          <div className="dashboard-header">
            <h3>Quality Assurance Dashboard</h3>
            <div className="status-indicator">
              <div className="pulse-dot" />
              <span>Active Verification</span>
            </div>
          </div>

          <div className="dashboard-grid">
            {/* Micron Verification */}
            <div className="dashboard-check-card">
              <div className="check-card-top">
                <div className="check-card-label">Micron Precision</div>
                <div className="check-card-status">
                  <div className="check-icon">✓</div>
                  <span>Verified</span>
                </div>
              </div>
              <p className="check-card-detail">Thickness tested per batch with ±2% tolerance</p>
            </div>

            {/* Size Accuracy */}
            <div className="dashboard-check-card">
              <div className="check-card-top">
                <div className="check-card-label">Dimensional Accuracy</div>
                <div className="check-card-status">
                  <div className="check-icon">✓</div>
                  <span>Verified</span>
                </div>
              </div>
              <p className="check-card-detail">Cut-to-fit dimensions with ±1mm tolerance</p>
            </div>

            {/* Seal Strength */}
            <div className="dashboard-check-card">
              <div className="check-card-top">
                <div className="check-card-label">Seal Integrity</div>
                <div className="check-card-status">
                  <div className="check-icon">✓</div>
                  <span>Tested</span>
                </div>
              </div>
              <p className="check-card-detail">Load and drop tested for transit conditions</p>
            </div>

            {/* COA Support */}
            <div className="dashboard-check-card">
              <div className="check-card-top">
                <div className="check-card-label">Documentation</div>
                <div className="check-card-status">
                  <div className="check-icon">✓</div>
                  <span>Available</span>
                </div>
              </div>
              <p className="check-card-detail">Original COA provided dispatch-wise</p>
            </div>
          </div>
        </MotionRevealGroup>

        {/* Document Cards - Premium documentation system. Document-layer
            concept: each document card sits above a fanned stack of sheets
            (decorative, aria-hidden) and is revealed with a mask wipe — like
            pulling a document from a controlled stack. */}
        <div className="docs-stack-wrap">
          <div className="docs-stack-sheet docs-stack-sheet-a" aria-hidden />
          <div className="docs-stack-sheet docs-stack-sheet-b" aria-hidden />
          <MotionRevealGroup className="docs-grid" stagger={STAGGERS.standard} variant="mask" duration={DURATIONS.slow}>
          {/* Industry Capability Document */}
          <div className="document-panel">
            <div className="doc-stamp">ICD</div>
            <div className="doc-content">
              <div className="doc-header">
                <div className="doc-icon">📋</div>
                <div className="doc-title">Industry Capability Document</div>
              </div>
              <div className="doc-body">
                <p className="doc-desc">
                  Comprehensive overview of manufacturing capabilities, product systems, and quality standards — engineered for your industry requirements and regulatory compliance.
                </p>
                <div className="doc-meta">
                  <span>Premium Documentation</span>
                  <span>•</span>
                  <span>Available on Request</span>
                </div>
              </div>
            </div>
            <div className="doc-tab">INDUSTRY CAPABILITY</div>
          </div>

          {/* Material Assurance Document */}
          <div className="document-panel">
            <div className="doc-stamp">MAD</div>
            <div className="doc-content">
              <div className="doc-header">
                <div className="doc-icon">🔬</div>
                <div className="doc-title">Material Assurance Document</div>
              </div>
              <div className="doc-body">
                <p className="doc-desc">
                  Technical specifications of raw materials, processing standards, and quality controls — providing complete traceability for your material compatibility requirements.
                </p>
                <div className="doc-meta">
                  <span>Technical Documentation</span>
                  <span>•</span>
                  <span>Available on Request</span>
                </div>
              </div>
            </div>
            <div className="doc-tab">MATERIAL ASSURANCE</div>
          </div>

          {/* COA Sample */}
          <div className="document-panel coa-sample">
            <div className="doc-watermark">
              SAMPLE FORMAT<br />
              NOT ORIGINAL DOCUMENT
            </div>
            <div className="doc-stamp coa-tab">COA</div>
            <div className="doc-content">
              <div className="doc-header">
                <div className="doc-icon">✓</div>
                <div className="doc-title">Certificate of Analysis</div>
              </div>
              <div className="doc-body">
                <p className="doc-desc">
                  Original Certificate of Analysis provided dispatch-wise with every order — includes micron verification, quality test results, and batch traceability for your regulatory compliance.
                </p>
                <div className="doc-meta">
                  <span>Dispatch-wise Documentation</span>
                  <span>•</span>
                  <span>Original Document</span>
                </div>
              </div>
            </div>
            <div className="doc-tab coa-tab">CERTIFICATE OF ANALYSIS</div>
          </div>
          </MotionRevealGroup>
        </div>
      </div>

      <MotionReveal delay={0.1} variant="fade">
        <div className="docs-note">
          <p>
            <strong>Documentation Policy:</strong> Original Certificate of Analysis provided with every dispatch. Industry Capability and Material Assurance documents available for qualified inquiries after technical discussion — engineered to support your quality assurance and regulatory compliance requirements.
          </p>
        </div>
      </MotionReveal>
    </section>
  );
}