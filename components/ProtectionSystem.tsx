"use client";

import { Reveal } from "./Reveal";
import { PROTECTION_SYSTEM } from "@/lib/site";

export function ProtectionSystem() {
  return (
    <section className="section protection-system">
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

      <div className="protection-orbit">
        <div className="orbit-container">
          <div className="orbit-center">
            <div className="orbit-icon">⚙️</div>
            <div className="orbit-label">Your Material</div>
          </div>
          {PROTECTION_SYSTEM.map(([title, text], i) => (
            <div key={title} className={`orbit-panel orbit-${i + 1}`}>
              <div className="orbit-panel-content">
                <div className="orbit-panel-title">{title}</div>
                <div className="orbit-panel-text">{text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Reveal delay={0.2}>
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <p style={{ maxWidth: 600, margin: "0 auto", lineHeight: 1.7 }}>
            Every stage is verified and documented. Original Certificate of Analysis
            provided with every dispatch for complete traceability.
          </p>
        </div>
      </Reveal>
    </section>
  );
}