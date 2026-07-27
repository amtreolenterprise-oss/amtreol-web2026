"use client";

import { Reveal } from "./Reveal";

export function QuickProductionNotes() {
  return (
    <section className="section production-notes">
      <Reveal>
        <div className="section-header-center">
          <div className="eyebrow">Quick Production Notes</div>
          <h2>Fast facts for faster decisions.</h2>
        </div>
      </Reveal>

      <div className="badges-container">
        <Reveal delay={0.05}>
          <div className="trust-badge highlight">
            <span className="badge-dot active" />
            50 kg each size
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="trust-badge">
            <span className="badge-dot" />
            Custom micron
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="trust-badge">
            <span className="badge-dot" />
            Custom size
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="trust-badge">
            <span className="badge-dot" />
            Color options
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="trust-badge">
            <span className="badge-dot" />
            Sample photo accepted
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="trust-badge">
            <span className="badge-dot" />
            COA support
          </div>
        </Reveal>

        <Reveal delay={0.35}>
          <div className="trust-badge">
            <span className="badge-dot" />
            Technical discussion
          </div>
        </Reveal>
      </div>
    </section>
  );
}
