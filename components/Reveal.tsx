"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useHydrated, useMotionProfile } from "@/lib/motion/hooks";

/* once: false → animations replay in reverse when scrolling back up,
   so the whole site feels rhythmic in both directions.

   SSR-safe: before hydration (and under reduced motion) the children are
   rendered in a plain, fully-visible wrapper so no-JS clients never receive
   `opacity:0` content. The hidden starting state is applied only after
   hydration via useLayoutEffect, so there is no flash for JS users. */

export function Reveal({
  children,
  delay = 0,
  y = 40
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
}) {
  const hydrated = useHydrated();
  const { reduced } = useMotionProfile();

  if (!hydrated || reduced) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-60px", amount: 0.15 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  className,
  style
}: {
  children: ReactNode[];
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, margin: "-40px", amount: 0.1 }}
      variants={{
        hidden: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
        show: { transition: { staggerChildren: 0.09 } }
      }}
    >
      {children.map((child, i) => (
        <motion.div
          key={i}
          variants={{
            hidden: {
              opacity: 0,
              y: 34,
              scale: 0.97,
              transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
            },
            show: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
            }
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
