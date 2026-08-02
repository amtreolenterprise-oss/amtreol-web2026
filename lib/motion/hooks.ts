"use client";

import { useLayoutEffect, useRef, useState } from "react";

/**
 * True only after the component has hydrated on the client.
 *
 * SSR and the very first client render report `false`, so server HTML
 * never ships content that is hidden from no-JS clients. Hidden motion
 * states are applied only after hydration, before first paint
 * (useLayoutEffect), so there is no visible flash either.
 */
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useLayoutEffect(() => setHydrated(true), []);
  return hydrated;
}

/**
 * Centralized `prefers-reduced-motion` signal with a live change
 * listener. SSR-safe: returns `false` on the server.
 */
export function useReducedMotionPreference(): boolean {
  const [reduced, setReduced] = useState(false);

  useLayoutEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export type MotionProfile = {
  /** `prefers-reduced-motion: reduce` — collapse to opacity only. */
  reduced: boolean;
  /** Narrow viewport (≤767px) — simplify travel and stagger. */
  mobile: boolean;
  /** Low-end device — prefer shorter, cheaper motion. */
  weak: boolean;
};

/**
 * Conservative motion profile used to simplify motion on small screens
 * and low-end devices. Only the reduced-motion signal can change at
 * runtime; the rest are decided once on mount (mirrors
 * components/3d/render-mode.ts).
 */
export function useMotionProfile(): MotionProfile {
  const reduced = useReducedMotionPreference();
  const [staticProfile, setStaticProfile] = useState<Pick<MotionProfile, "mobile" | "weak">>({
    mobile: false,
    weak: false
  });

  useLayoutEffect(() => {
    const mq = (q: string) => window.matchMedia(q).matches;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const memory = typeof nav.deviceMemory === "number" ? nav.deviceMemory : 8;
    const cores = navigator.hardwareConcurrency || 8;
    setStaticProfile({
      mobile: mq("(max-width: 767px)"),
      weak:
        (cores > 0 && cores <= 4) ||
        (memory > 0 && memory <= 4) ||
        mq("(prefers-reduced-data: reduce)")
    });
  }, []);

  return { reduced, ...staticProfile };
}

export type InViewportOptions = {
  /** Fraction of the element that must be visible (0–1). Default 0.15. */
  amount?: number;
  /** IntersectionObserver rootMargin. Defaults to a -64px bottom inset. */
  rootMargin?: string;
};

/**
 * Observes an element and flips `inView` to true the first time it
 * enters the viewport, then disconnects (animate-once semantics).
 * SSR-safe: reports `false` until an observer actually fires.
 */
export function useInViewportOnce<T extends HTMLElement = HTMLDivElement>(
  options: InViewportOptions = {}
): { ref: React.RefObject<T | null>; inView: boolean } {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  const amount = options.amount ?? 0.15;
  const rootMargin = options.rootMargin ?? "0px 0px -64px 0px";

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || inView) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: amount, rootMargin }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [amount, rootMargin, inView]);

  return { ref, inView };
}
