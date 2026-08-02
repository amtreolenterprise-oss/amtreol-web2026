"use client";

import { motion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import { Children, isValidElement } from "react";
import { DISTANCES, DURATIONS, EASINGS, STAGGERS } from "./tokens";
import type { Variant } from "./tokens";
import { useHydrated, useInViewportOnce, useMotionProfile } from "./hooks";

/* ------------------------------------------------------------------
   SSR-safe reveal primitives.

   The current site's legacy Reveal (components/Reveal.tsx) writes
   inline `opacity:0` into server HTML, so no-JS clients receive
   invisible content. These components instead render children fully
   visible in SSR and only apply the hidden starting state after
   hydration (useLayoutEffect, before first paint) — content stays
   readable without JS, and there is no flash for JS users.
   ------------------------------------------------------------------ */

const MASK_SHOW = "polygon(0 0, 100% 0, 100% 100%, 0 100%)";
const MASK_HIDDEN = "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)";

const TRAVEL: Record<Exclude<Variant, "fade" | "mask" | "scale-soft">, number> = {
  "fade-up": DISTANCES.medium,
  "fade-down": DISTANCES.medium,
  "fade-left": DISTANCES.large,
  "fade-right": DISTANCES.large
};

function isTravelVariant(variant: Variant): variant is keyof typeof TRAVEL {
  return variant === "fade-up" || variant === "fade-down" || variant === "fade-left" || variant === "fade-right";
}

function travelDistance(variant: Variant, distance: number | undefined, mobile: boolean): number {
  if (mobile) return DISTANCES.small;
  if (distance !== undefined) return distance;
  return isTravelVariant(variant) ? TRAVEL[variant] : DISTANCES.medium;
}

function hiddenState(
  variant: Variant,
  distance: number | undefined,
  mobile: boolean
): Record<string, string | number> {
  if (mobile) return { opacity: 0 };
  switch (variant) {
    case "fade":
      return { opacity: 0 };
    case "fade-up":
      return { opacity: 0, y: travelDistance(variant, distance, mobile) };
    case "fade-down":
      return { opacity: 0, y: -travelDistance(variant, distance, mobile) };
    case "fade-left":
      return { opacity: 0, x: travelDistance(variant, distance, mobile) };
    case "fade-right":
      return { opacity: 0, x: -travelDistance(variant, distance, mobile) };
    case "mask":
      return { opacity: 1, clipPath: MASK_HIDDEN };
    case "scale-soft":
      return { opacity: 0, scale: 0.97 };
  }
}

function visibleState(variant: Variant): Record<string, string | number> {
  switch (variant) {
    case "mask":
      return { opacity: 1, clipPath: MASK_SHOW };
    case "fade-up":
    case "fade-down":
      return { opacity: 1, y: 0 };
    case "fade-left":
    case "fade-right":
      return { opacity: 1, x: 0 };
    case "scale-soft":
      return { opacity: 1, scale: 1 };
    default:
      return { opacity: 1 };
  }
}

export type MotionRevealProps = {
  children: ReactNode;
  /** Entrance style. Default `fade-up`. */
  variant?: Variant;
  /** Seconds before the reveal transition starts. Default 0. */
  delay?: number;
  /** Seconds for the transition. Default DURATIONS.normal (320ms). */
  duration?: number;
  /** Override travel distance in px (clamped to tokens by usage). */
  distance?: number;
  /** Fraction of the element that must be visible before revealing. */
  amount?: number;
  className?: string;
  style?: CSSProperties;
};

/** Single-element entrance reveal. */
export function MotionReveal({
  children,
  variant = "fade-up",
  delay = 0,
  duration = DURATIONS.normal,
  distance,
  amount,
  className,
  style
}: MotionRevealProps) {
  const hydrated = useHydrated();
  const { reduced, mobile } = useMotionProfile();
  const { ref, inView } = useInViewportOnce({ amount });

  const hidden = hydrated && !reduced && !inView;
  const useOpacityOnly = reduced || mobile;

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={false}
      animate={hidden ? hiddenState(variant, distance, mobile) : visibleState(variant)}
      transition={
        hidden
          ? { duration: 0, delay: 0 }
          : {
              duration: useOpacityOnly ? DURATIONS.fast : duration,
              delay: useOpacityOnly ? 0 : delay,
              ease: EASINGS.standard
            }
      }
    >
      {children}
    </motion.div>
  );
}

export type MotionRevealGroupProps = {
  children: ReactNode;
  /** Seconds between items. Default STAGGERS.standard (90ms). */
  stagger?: number;
  variant?: Variant;
  delay?: number;
  duration?: number;
  distance?: number;
  amount?: number;
  className?: string;
  style?: CSSProperties;
};

/**
 * Staggered group entrance. One shared IntersectionObserver drives the
 * whole group; children are wrapped in divs and revealed in sequence.
 * Stagger is dropped on mobile and under reduced motion.
 */
export function MotionRevealGroup({
  children,
  stagger = STAGGERS.standard,
  variant = "fade-up",
  delay = 0,
  duration = DURATIONS.normal,
  distance,
  amount,
  className,
  style
}: MotionRevealGroupProps) {
  const hydrated = useHydrated();
  const { reduced, mobile } = useMotionProfile();
  const { ref, inView } = useInViewportOnce({ amount });

  const hidden = hydrated && !reduced && !inView;
  const useOpacityOnly = reduced || mobile;
  const step = useOpacityOnly || hidden ? 0 : stagger;
  const items = Children.toArray(children);

  return (
    <div ref={ref} className={className} style={style}>
      {items.map((child, i) => {
        const key = isValidElement(child) && child.key != null ? child.key : i;
        return (
          <motion.div
            key={key}
            initial={false}
            animate={hidden ? hiddenState(variant, distance, mobile) : visibleState(variant)}
            transition={
              hidden
                ? { duration: 0, delay: 0 }
                : {
                    duration: useOpacityOnly ? DURATIONS.fast : duration,
                    delay: useOpacityOnly ? 0 : delay + i * step,
                    ease: EASINGS.standard
                  }
            }
          >
            {child}
          </motion.div>
        );
      })}
    </div>
  );
}
