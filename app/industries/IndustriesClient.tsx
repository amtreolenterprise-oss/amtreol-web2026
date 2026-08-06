"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { useHydrated } from "@/lib/motion/hooks";
import { INDUSTRIES } from "@/lib/site";

export function IndustriesClient() {
  const [active, setActive] = useState(0);
  const industry = INDUSTRIES[active];
  const hydrated = useHydrated();

  return (
    <main>
      {/* Hero */}
      <section className="hero" style={{ minHeight: "88vh" }}>
        <div className="hero-content">
          <Reveal>
            <div className="eyebrow">APPLICATION-BASED PACKAGING</div>
            <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4.6rem)" }}>
              Packaging engineered for
              <br />
              <span className="gradient-text">your industry.</span>
            </h1>
            <p style={{ maxWidth: 560, marginTop: 18, fontSize: "1.05rem", lineHeight: 1.7 }}>
              Every industry has unique material handling needs. Our application-based packaging
              solutions are designed for specific protection requirements across diverse sectors.
            </p>
            <div style={{ marginTop: 28, display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Link className="button primary" href="#industry-selector">Find Your Industry</Link>
              <Link className="button" href="/about-contact#quote">Tell Us Your Application</Link>
            </div>
          </Reveal>
        </div>
        <div className="scroll-hint">
          <span>Scroll</span>
          <div className="line" />
        </div>
      </section>

      {/* Industry Selector */}
      <section className="section industry-selector-section" id="industry-selector">
        <Reveal>
          <div className="section-header-center">
            <div className="eyebrow">Select Your Industry</div>
            <h2>Find the right protection for your sector.</h2>
            <p>
              Choose your industry to see recommended packaging solutions and common applications.
            </p>
          </div>
        </Reveal>

        <div className="industry-layout">
          {/* Left: Industry List */}
          <div className="industry-list">
            {INDUSTRIES.map((ind, i) => (
              <button
                key={ind.name}
                className={`industry-list-item${i === active ? " active" : ""}`}
                onClick={() => setActive(i)}
              >
                <span className="industry-list-num">{String(i + 1).padStart(2, "0")}</span>
                <div className="industry-list-info">
                  <span className="industry-list-name">{ind.name}</span>
                </div>
                <i className="industry-list-beam" />
              </button>
            ))}
          </div>

          {/* Right: Industry Details */}
          <div className="industry-detail-panel">
            <AnimatePresence mode="wait">
              <motion.div
                key={industry.name}
                className="industry-detail"
                initial={hydrated ? { opacity: 0, y: 24 } : false}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Industry Header */}
                <div className="industry-detail-header">
                  <span className="industry-detail-num">
                    INDUSTRY {String(active + 1).padStart(2, "0")}
                  </span>
                  <h2>{industry.name}</h2>
                  <p className="industry-detail-tagline">{industry.tagline}</p>
                </div>

                {/* Industry Need */}
                <div className="industry-detail-section">
                  <h4>Protection Needs</h4>
                  <p>{industry.need}</p>
                </div>

                {/* Recommended Products */}
                <div className="industry-detail-section">
                  <h4>Recommended Products</h4>
                  <div className="chips">
                    {industry.recommendedProducts.map((p) => (
                      <span className="chip chip-accent" key={p}>{p}</span>
                    ))}
                  </div>
                </div>

                {/* Common Applications */}
                <div className="industry-detail-section">
                  <h4>Common Applications</h4>
                  <ul className="industry-detail-list">
                    {industry.applications.slice(0, 3).map((app) => (
                      <li key={app}>{app}</li>
                    ))}
                  </ul>
                </div>

                {/* CTAs */}
                <div className="industry-detail-ctas">
                  <Link className="button primary" href="/about-contact#quote">
                    Discuss {industry.name} Packaging
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section">
        <Reveal>
          <div style={
            {
              padding: "48px",
              borderRadius: "28px",
              border: "1px solid var(--line)",
              background: "var(--panel)",
              textAlign: "center",
              maxWidth: 800,
              margin: "0 auto"
            }
          }>
            <div className="eyebrow" style={{ justifyContent: "center" }}>Next Step</div>
            <h3 style={{ marginTop: 16, marginBottom: 12 }}>
              Ready to protect your material?
            </h3>
            <p style={{ marginBottom: 24, lineHeight: 1.7 }}>
              Share your industry, material type, and packaging requirements. Our team will
              recommend the perfect protection solution with exact specifications.
            </p>
            <Link className="button primary" href="/about-contact#quote">
              Start Your Custom Solution
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
