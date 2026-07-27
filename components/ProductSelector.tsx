"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUCTS } from "@/lib/site";

const SelectorScene = dynamic(
  () => import("./3d/ProductSelectorScene").then((m) => m.ProductSelectorScene),
  { ssr: false, loading: () => null }
);

/** Premium Interactive Product Stage - structural transformation */
export function ProductSelector() {
  const [index, setIndex] = useState(0);
  const active = PRODUCTS[index];

  return (
    <div className="selector">
      {/* Premium 3D Stage - dominant product display */}
      <div className="selector-stage">
        <SelectorScene active={active.id} />
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            className="selector-info"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3>{active.name}</h3>
            <p>{active.tagline}</p>
            <Link href={`/products#${active.id}`}>
              See Application →
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Compact Navigation System - premium industrial design */}
      <div className="selector-list">
        {PRODUCTS.map((product, i) => (
          <button
            key={product.id}
            className={i === index ? "active" : ""}
            onClick={() => setIndex(i)}
            aria-label={`Select ${product.name}`}
          >
            <span className="num">0{i + 1}</span>
            <div className="product-info">
              <span className="name">{product.name}</span>
              <span className="tag">{product.shortTag || product.tagline}</span>
            </div>
            <span className="beam" />
          </button>
        ))}
      </div>
    </div>
  );
}
