"use client";

import { Reveal } from "./Reveal";
import { MotionReveal } from "@/lib/motion/MotionReveal";

export function CompanyOverview() {
  return (
    <section className="section company-overview">
      <div className="overview-content">
        <Reveal>
          <div className="overview-text">
            <div className="eyebrow">Company Overview</div>
            <h2>Amtreol doesn’t just make packaging.<br />Amtreol engineers protection.</h2>
            <p>
              Every liner, film and tube we manufacture is designed around your material,
              your process and your industry. Protection isn’t an accident — it’s engineered
              into every micron, every seal, every dispatch.
            </p>
            <p style={{ marginTop: 24 }}>
              We’re not traders or generic suppliers. We’re application-focused manufacturers
              who understand industrial materials need industrial thinking.
            </p>
          </div>
        </Reveal>

        {/* Stats: kept minimal, integrated into layout */}
        <div className="overview-stats">
          <Reveal delay={0.1}>
            <div className="stat-block">
              <div className="stat-value">50 kg</div>
              <div className="stat-label">Custom minimum per size</div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="stat-block">
              <div className="stat-value">6</div>
              <div className="stat-label">Product lines</div>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="stat-block">
              <div className="stat-value">10+</div>
              <div className="stat-label">Industries served</div>
            </div>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="stat-block">
              <div className="stat-value">COA</div>
              <div className="stat-label">Dispatch-wise available</div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* 3D industrial arrangement would go here — for now, a visual placeholder */}
      <div className="overview-visual">
        <MotionReveal variant="scale-soft" delay={0.1}>
          <div className="visual-placeholder">
            {/* This will be a 3D canvas with:
                - raw material sack
                - film rolls
                - liner stack
                - dispatch pack
                - floating product labels
            */}
            <div className="placeholder-text">3D Industrial Arrangement</div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
