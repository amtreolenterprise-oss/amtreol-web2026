"use client";

import { Reveal } from "./Reveal";

export function FactoryCapability() {
  return (
    <section className="section factory-capability">
      <div className="capability-grid">
        <Reveal>
          <div className="capability-text">
            <div className="eyebrow">Factory Capability</div>
            <h2>Manufacturing capacity built for custom requirements.</h2>
            <p>
              Amtreol handles both regular industrial production and custom packaging
              requirements. Our facility is designed to manage varying micron ranges,
              custom sizes, and batch-specific orders from 50 kg onwards.
            </p>
            <p>
              Production output depends on product type, micron specification, width
              requirement and final size. Each order is planned individually to maintain
              quality standards and dispatch timelines.
            </p>
            <div className="capability-note">
              <p>
                <strong>Confidentiality Policy:</strong> Machine brand, model numbers,
                supplier details and internal machinery configurations are not disclosed
                publicly. Capability discussions happen during technical inquiry.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="capability-visual">
            <div className="factory-scene">
              {/* Abstract roll stacks */}
              <div className="roll-stack" />
              <div className="roll-stack" />
              <div className="roll-stack" />

              {/* Center capability indicator */}
              <div style={{
                position: 'relative',
                zIndex: 10,
                textAlign: 'center',
                padding: '32px',
                borderRadius: '20px',
                background: 'var(--panel-strong)',
                border: '1px solid var(--titanium)',
              }}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '18px',
                  fontWeight: 700,
                  color: 'var(--text)',
                  marginBottom: '12px',
                }}>
                  Production Capability
                </div>
                <div style={{
                  fontSize: '14px',
                  color: 'var(--muted)',
                  lineHeight: 1.6,
                }}>
                  Custom orders from 50 kg<br />
                  Variable micron & size<br />
                  Batch-specific planning
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
