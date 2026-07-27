"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUCTS } from "@/lib/site";

const SelectorScene = dynamic(
  () => import("./3d/ProductSelectorScene").then((m) => m.ProductSelectorScene),
  { ssr: false, loading: () => null }
);

/** Premium 3D product stage: one product at a time with clean navigation */
export function ProductSelector() {
  const [index, setIndex] = useState(0);
  const paused = useRef(false);
  const active = PRODUCTS[index];

  // Auto-cycle disabled for premium feel - user controls exploration
  useEffect(() => {
    const timer = setInterval(() => {
      if (!paused.current) setIndex((v) => (v + 1) % PRODUCTS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="product-selector">
      {/* 3D stage - center focus */}
      <div className="product-stage">
        <SelectorScene active={active.id} />
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            className="product-info"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="product-header">
              <span className="product-num">0{index + 1}</span>
              <h3>{active.name}</h3>
              <p className="product-tagline">{active.tagline}</p>
            </div>
            <div className="product-applications">
              <h4>Key Applications</h4>
              <ul>
                {active.usedFor.slice(0, 3).map((app) => (
                  <li key={app}>{app}</li>
                ))}
              </ul>
            </div>
            <div className="product-cta">
              <Link href={`/products#${active.id}`} className="button">
                Explore {active.name} →
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Product navigation - clean and compact */}
      <div className="product-navigation">
        {PRODUCTS.map((p, i) => (
          <button
            key={p.id}
            className={`product-nav-item ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
            onMouseEnter={() => {
              paused.current = true;
              setIndex(i);
            }}
            onMouseLeave={() => (paused.current = false)}
            onFocus={() => setIndex(i)}
          >
            <span className="nav-num">0{i + 1}</span>
            <span className="nav-name">{p.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
