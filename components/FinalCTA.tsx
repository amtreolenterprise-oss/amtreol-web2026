"use client";

import Link from "next/link";
import { Reveal } from "./Reveal";

export function FinalCTA() {
  return (
    <section className="section final-cta">
      <Reveal>
        <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
          <div className="eyebrow" style={{ justifyContent: "center" }}>Start Your Packaging Solution</div>
          <h2>Tell us your material.<br />We&apos;ll suggest the right protection.</h2>
          <p style={{ marginTop: 16, marginBottom: 32, maxWidth: 560, margin: "16px auto 32px", lineHeight: 1.7 }}>
            Share your basic requirements — product type, industry, or sample photo.
            Our team will guide you through the right packaging solution for your specific needs.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link className="button primary" href="/about-contact#quote">
              Request Packaging Solution
            </Link>
            <Link className="button" href="/products">
              View All Products
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
