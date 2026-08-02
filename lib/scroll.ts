/* ------------------------------------------------------------------
   Shared scroll helpers — the single coordination point between the
   Lenis smooth-scroll instance (components/SmoothScroll.tsx) and the
   route-transition system (lib/motion/RouteTransition.tsx).

   Callers never talk to Lenis directly. This keeps one owner of scroll
   behavior and makes every helper fall back to native browser scrolling
   when Lenis is absent (e.g. reduced motion).
   ------------------------------------------------------------------ */

import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export function registerLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

/** Fixed-header clearance used for anchor navigation. */
export function getHeaderOffset(): number {
  if (typeof document === "undefined") return 90;
  const header = document.querySelector<HTMLElement>(".site-header");
  return header ? header.offsetHeight : 90;
}

/** Scroll to an absolute position. `immediate` skips any smoothing. */
export function scrollToPosition(y: number, immediate = false) {
  if (typeof window === "undefined") return;
  const target = Math.max(0, y);
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { immediate });
  } else {
    window.scrollTo({ top: target, behavior: immediate ? "auto" : "smooth" });
  }
}

/** Scroll to the top of the destination page. */
export function scrollToTop(immediate = true) {
  scrollToPosition(0, immediate);
}

/**
 * Scroll to a real element id, honoring the fixed-header offset.
 * Falls back to the top when the element does not exist.
 */
export function scrollToHash(
  id: string,
  options: { immediate?: boolean; focus?: boolean } = {}
) {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  const el = document.getElementById(id);
  if (!el) {
    scrollToPosition(0, true);
    return;
  }
  const y = el.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
  scrollToPosition(y, options.immediate ?? true);
  if (options.focus) {
    el.focus({ preventScroll: true });
  }
}
