"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { MotionRevealGroup } from "@/lib/motion/MotionReveal";
import { DURATIONS, EASINGS, STAGGERS } from "@/lib/motion/tokens";
import { useHydrated } from "@/lib/motion/hooks";
import { PRODUCTS } from "@/lib/site";

const SelectorScene = dynamic(
  () => import("./3d/ProductSelectorScene").then((m) => m.ProductSelectorScene),
  { ssr: false, loading: () => <div className="selector-scene-placeholder" /> }
);

/** Premium Interactive Product Stage - structural transformation */
export function ProductSelector() {
  const [index, setIndex] = useState(0);
  const active = PRODUCTS[index];
  const hydrated = useHydrated();

  return (
    <div className="interactive-product-stage">
      {/* Premium 3D Stage - dominant product display */}
      <div className="product-display-area">
        <div className="product-scene">
          <SelectorScene active={active.id} />
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            className="product-info-panel"
            initial={hydrated ? { opacity: 0, y: 16 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: DURATIONS.normal, ease: EASINGS.standard }}
          >
            <div className="product-header">
              <span className="product-num">0{index + 1}</span>
              <h3>{active.name}</h3>
              <p className="product-tagline">{active.tagline}</p>
            </div>
            <div className="product-application">
              <h4>Key Application</h4>
              <p>{active.usedFor[0]}</p>
            </div>
            <div className="product-customization">
              <h4>Customization</h4>
              <div className="customization-tags">
                {active.customization.slice(0, 3).map((item) => (
                  <span key={item} className="custom-tag">{item}</span>
                ))}
              </div>
            </div>
            <div className="product-cta">
              <Link href={`/products#${active.id}`} className="button primary">
                Explore {active.name} →
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Compact Navigation System - premium industrial design */}
      <MotionRevealGroup
        className="product-navigation-system"
        stagger={STAGGERS.tight}
        duration={DURATIONS.slow}
        variant="fade-up"
      >
        {PRODUCTS.map((product, i) => (
          <button
            key={product.id}
            className={`nav-item ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`Select ${product.name}`}
          >
            <span className="nav-num">0{i + 1}</span>
            <div className="nav-content">
              <span className="nav-name">{product.name}</span>
              <span className="nav-tag">{product.tagline}</span>
            </div>
            <span className="nav-indicator" />
          </button>
        ))}
      </MotionRevealGroup>
    </div>
  );
}
