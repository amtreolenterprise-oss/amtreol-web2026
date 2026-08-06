"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { MotionReveal, MotionRevealGroup } from "@/lib/motion/MotionReveal";
import { DURATIONS, EASINGS, STAGGERS } from "@/lib/motion/tokens";
import { useHydrated } from "@/lib/motion/hooks";
import { WhatsAppQuick } from "@/components/QuoteForm";
import { PRODUCTS } from "@/lib/site";

const ProductScene = dynamic(
  () => import("@/components/3d/Scenes").then((m) => m.Product3D),
  { ssr: false, loading: () => null }
);

export function ProductsClient() {
  const [active, setActive] = useState(0);
  const product = PRODUCTS[active];
  const hydrated = useHydrated();

  // Deep-link support: `/products#liner-bags` selects that product so the
  // hash navigation from the homepage product stage lands on the right line.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const idx = PRODUCTS.findIndex((p) => p.id === hash);
    if (idx >= 0) setActive(idx);
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="section" style={{ paddingTop: 150, paddingBottom: 40 }}>
        <MotionReveal>
          <div className="eyebrow">OUR PRODUCT SYSTEM</div>
          <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4.6rem)" }}>
            Industrial Packaging Products
            <br />
            <span className="gradient-text">Made Around Your Requirement.</span>
          </h1>
          <p style={{ maxWidth: 620, marginTop: 18, fontSize: "1.05rem", lineHeight: 1.7 }}>
            Six product lines, each designed for specific protection needs. Select a product to
            explore how it protects your material during storage, handling and dispatch.
          </p>
          <div style={{ marginTop: 28, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link className="button primary" href="#product-selector">Explore Product Range</Link>
            <Link className="button" href="/about-contact#quote">Discuss a Custom Requirement</Link>
          </div>
        </MotionReveal>
      </section>

      {/* Product Selector Section */}
      <section className="section" id="product-selector" style={{ paddingTop: 0 }}>
        <div className="product-selector-layout">
          {/* Left: Product List */}
          <MotionRevealGroup className="product-list" stagger={STAGGERS.tight} variant="fade-up" duration={DURATIONS.slow}>
            {PRODUCTS.map((p, i) => (
              <button
                key={p.id}
                id={p.id}
                className={`product-list-item${i === active ? " active" : ""}`}
                onClick={() => setActive(i)}
              >
                <span className="product-list-num">0{i + 1}</span>
                <div className="product-list-info">
                  <span className="product-list-name">{p.name}</span>
                  <span className="product-list-tag">{p.tagline}</span>
                </div>
                <i className="product-list-beam" />
              </button>
            ))}
          </MotionRevealGroup>

          {/* Right: 3D Scene + Details */}
          <div className="product-detail-panel">
            <AnimatePresence mode="wait">
              <motion.div
                key={product.id}
                initial={hydrated ? { opacity: 0, y: 24 } : false}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: DURATIONS.normal, ease: EASINGS.standard }}
              >
                {/* 3D Canvas */}
                <div className="product-canvas-panel">
                  <ProductScene id={product.id} />
                </div>

                {/* Product Info */}
                <div className="product-detail-content">
                  <div className="product-detail-header">
                    <div className="eyebrow">Product {String(active + 1).padStart(2, "0")}</div>
                    <h2>{product.name}</h2>
                    <p className="product-detail-tagline">{product.tagline}</p>
                  </div>

                  {/* What It Is */}
                  <div className="product-detail-section">
                    <h4>What It Is</h4>
                    <p>{product.whatItIs}</p>
                  </div>

                  {/* Key Applications */}
                  <div className="product-detail-section">
                    <h4>Key Applications</h4>
                    <ul className="product-detail-list">
                      {product.usedFor.slice(0, 3).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Customization */}
                  <div className="product-detail-section">
                    <h4>Customization</h4>
                    <div className="chips">
                      {product.customization.map((c) => (
                        <span className="chip" key={c}>{c}</span>
                      ))}
                    </div>
                  </div>

                  {/* Quick Notes */}
                  <div className="product-detail-notes">
                    <span>Minimum: 50 kg each size</span>
                    <span>•</span>
                    <span>COA dispatch-wise</span>
                    <span>•</span>
                    <span>Sample photo accepted</span>
                  </div>

                  {/* CTAs */}
                  <div className="product-detail-ctas">
                    <Link className="button primary" href="/about-contact#quote">
                      Request Quote for {product.name}
                    </Link>
                    <WhatsAppQuick product={product.name} />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section" style={{ textAlign: "center", background: "var(--bg-2)" }}>
        <MotionReveal>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <div className="eyebrow" style={{ justifyContent: "center" }}>Next Step</div>
            <h2>Tell us your material. We&apos;ll suggest the perfect solution.</h2>
            <p style={{ marginTop: 16, marginBottom: 32, lineHeight: 1.7 }}>
              Share your packaging requirements — product type, industry, or sample photo.
              Our team will recommend the best product with exact specifications for your needs.
            </p>
            <Link className="button primary" href="/about-contact#quote">
              Start Your Custom Solution
            </Link>
          </div>
        </MotionReveal>
      </section>
    </main>
  );
}
