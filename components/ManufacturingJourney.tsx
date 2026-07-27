"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "./Reveal";

export function ManufacturingJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [0, 1, 0.6]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.1]);

  return (
    <section ref={containerRef} className="section manufacturing-journey">
      <Reveal>
        <div className="journey-header">
          <div className="eyebrow">Manufacturing Journey</div>
          <h2>From granules to protected material.</h2>
          <p>
            A cinematic transformation showing how raw polymer becomes engineered protection.
          </p>
        </div>
      </Reveal>

      <div className="journey-timeline">
        {/* Stage 1: Granules */}
        <motion.div
          className="journey-stage"
          style={{
            opacity: useTransform(scrollYProgress, [0, 0.15, 0.25], [0.3, 1, 0.6]),
            scale: useTransform(scrollYProgress, [0, 0.2], [0.8, 1]),
          }}
        >
          <div className="stage-visual granules-zone">
            <div className="granule granule-1" />
            <div className="granule granule-2" />
            <div className="granule granule-3" />
            <div className="granule granule-4" />
            <div className="granule granule-5" />
          </div>
          <div className="stage-label">
            <div className="stage-num">01</div>
            <div className="stage-name">Raw Granules</div>
            <div className="stage-desc">Polymer pellets enter processing</div>
          </div>
        </motion.div>

        {/* Arrow / Flow */}
        <motion.div
          className="journey-arrow"
          style={{
            opacity: useTransform(scrollYProgress, [0.1, 0.3], [0, 1]),
          }}
        >
          ↓
        </motion.div>

        {/* Stage 2: Film Layer */}
        <motion.div
          className="journey-stage"
          style={{
            opacity: useTransform(scrollYProgress, [0.2, 0.4, 0.5], [0.3, 1, 0.6]),
            scale: useTransform(scrollYProgress, [0.2, 0.45], [0.8, 1]),
          }}
        >
          <div className="stage-visual film-zone">
            <div className="film-layer film-layer-1" />
            <div className="film-layer film-layer-2" />
          </div>
          <div className="stage-label">
            <div className="stage-num">02</div>
            <div className="stage-name">Film Formation</div>
            <div className="stage-desc">Transparent protective layer created</div>
          </div>
        </motion.div>

        {/* Arrow */}
        <motion.div
          className="journey-arrow"
          style={{
            opacity: useTransform(scrollYProgress, [0.35, 0.55], [0, 1]),
          }}
        >
          ↓
        </motion.div>

        {/* Stage 3: Roll Winding */}
        <motion.div
          className="journey-stage"
          style={{
            opacity: useTransform(scrollYProgress, [0.45, 0.65, 0.75], [0.3, 1, 0.6]),
            scale: useTransform(scrollYProgress, [0.45, 0.7], [0.8, 1]),
          }}
        >
          <div className="stage-visual roll-zone">
            <div className="roll-ring ring-outer" />
            <div className="roll-ring ring-middle" />
            <div className="roll-ring ring-inner" />
          </div>
          <div className="stage-label">
            <div className="stage-num">03</div>
            <div className="stage-name">Roll Winding</div>
            <div className="stage-desc">Film winds into production roll</div>
          </div>
        </motion.div>

        {/* Arrow */}
        <motion.div
          className="journey-arrow"
          style={{
            opacity: useTransform(scrollYProgress, [0.6, 0.8], [0, 1]),
          }}
        >
          ↓
        </motion.div>

        {/* Stage 4: Final Product */}
        <motion.div
          className="journey-stage"
          style={{
            opacity: useTransform(scrollYProgress, [0.7, 0.9, 1], [0.3, 1, 1]),
            scale: useTransform(scrollYProgress, [0.7, 0.95], [0.8, 1]),
          }}
        >
          <div className="stage-visual product-zone">
            <div className="product-bag" />
            <div className="product-label">✓</div>
          </div>
          <div className="stage-label">
            <div className="stage-num">04</div>
            <div className="stage-name">Protection Ready</div>
            <div className="stage-desc">Engineered packaging dispatched</div>
          </div>
        </motion.div>
      </div>

      <Reveal delay={0.2}>
        <p className="journey-footer">
          Every stage is controlled. Every micron is verified. Every dispatch includes COA.
        </p>
      </Reveal>
    </section>
  );
}
