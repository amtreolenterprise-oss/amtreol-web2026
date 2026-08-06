"use client";

import Link from "next/link";
import { MotionReveal, MotionRevealGroup } from "@/lib/motion/MotionReveal";
import { STAGGERS } from "@/lib/motion/tokens";
import { QuoteForm } from "./QuoteForm";

/** Final CTA Section — premium conversion interface with live quote form. */
export function FinalCTA() {
  return (
    <section className="section final-cta">
      <div className="cta-container">
        <MotionReveal>
          <div className="eyebrow" style={{ justifyContent: "center" }}>
            Start a Technical Discussion
          </div>
          <h2>Get a Custom Quote for Your Material</h2>
          <p>
            Share your product type, size, micron, application or a sample photo to begin a
            technical discussion. We&apos;ll recommend the right protection — with an
            original COA on every dispatch.
          </p>
        </MotionReveal>

        <MotionRevealGroup className="cta-buttons" stagger={STAGGERS.tight}>
          <Link className="button primary" href="/products">
            Explore Product Systems →
          </Link>
          <Link className="button" href="/about-contact">
            About &amp; Contact →
          </Link>
        </MotionRevealGroup>
      </div>

      <MotionReveal delay={0.15}>
        <div className="quote-form">
          <div style={{ textAlign: "center", marginBottom: "var(--s-4)" }}>
            <h4
              style={{
                fontSize: 14,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: 8
              }}
            >
              Request a Sample or Discuss a Requirement
            </h4>
            <p style={{ fontSize: 14, color: "var(--muted)", margin: 0 }}>
              Share basic details — we&apos;ll respond with the right solution, usually within
              24 hours.
            </p>
          </div>

          <QuoteForm source="home" />
        </div>
      </MotionReveal>
    </section>
  );
}
