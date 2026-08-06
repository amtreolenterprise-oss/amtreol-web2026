"use client";

import { MotionReveal, MotionRevealGroup } from "@/lib/motion/MotionReveal";

export function QuickProductionNotes() {
  return (
    <section className="section production-notes">
      <MotionReveal>
        <div className="section-header-center">
          <div className="eyebrow">Customization &amp; Support</div>
          <h2>Fast facts for faster decisions.</h2>
        </div>
      </MotionReveal>

      <MotionRevealGroup className="badges-container">
        <div className="trust-badge highlight">
          <span className="badge-dot active" />
          50 kg each size
        </div>

        <div className="trust-badge">
          <span className="badge-dot" />
          Custom micron
        </div>

        <div className="trust-badge">
          <span className="badge-dot" />
          Custom size
        </div>

        <div className="trust-badge">
          <span className="badge-dot" />
          Color options
        </div>

        <div className="trust-badge">
          <span className="badge-dot" />
          Sample photo accepted
        </div>

        <div className="trust-badge">
          <span className="badge-dot" />
          COA support
        </div>

        <div className="trust-badge">
          <span className="badge-dot" />
          Technical discussion
        </div>
      </MotionRevealGroup>
    </section>
  );
}
