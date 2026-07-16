"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let value = 0;
    const timer = setInterval(() => {
      value = Math.min(100, value + Math.random() * 22);
      setProgress(Math.floor(value));
      if (value >= 100) {
        clearInterval(timer);
        setTimeout(() => setDone(true), 450);
      }
    }, 140);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loader"
          exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="cube" />
          <div className="brand">
            AMTREOL<span style={{ color: "var(--accent)" }}>.</span>
          </div>
          <div className="bar">
            <i style={{ width: `${progress}%` }} />
          </div>
          <div className="pct">{progress}% — ENGINEERING PROTECTION</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
