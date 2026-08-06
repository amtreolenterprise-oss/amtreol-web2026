/* ------------------------------------------------------------------
   Motion tokens — the single source of truth for the Amtreol motion
   system. Keep the numeric values in sync with the `--motion-*`
   variables declared in app/globals.css :root.

   Personality: controlled, industrial, precise, calm, confident,
   premium, physical, purposeful. No bounce, elastic, overshoot or
   playful wobble anywhere in the system.

   Only these values should be used. Do not scatter hand-picked
   durations / easings / distances across components.
   ------------------------------------------------------------------ */

/** Duration scale (seconds). */
export const DURATIONS = {
  /** 80–120ms — micro-interactions, toggle feedback */
  instant: 0.1,
  /** 160–220ms — hover, button press, small feedback */
  fast: 0.2,
  /** 260–360ms — standard UI reveals, accordions, toggles */
  normal: 0.32,
  /** 450–650ms — section entrances, group staggers */
  slow: 0.55,
  /** 700–1200ms — cinematic moments (hero, film transition) */
  cinematic: 0.9
} as const;

export type Duration = keyof typeof DURATIONS;

/** Easing curves (cubic-bezier). No bounce / elastic / large overshoot. */
export const EASINGS = {
  /** Quiet, confident deceleration — the default for everything. */
  standard: [0.22, 1, 0.36, 1],
  /** Entrances settle slightly earlier — good for large headlines. */
  enter: [0.11, 0.7, 0.25, 1],
  /** Accelerated leave — for exits only. */
  exit: [0.4, 0, 1, 1],
  /** Long, smooth premium settle — cinematic moments. */
  cinematic: [0.16, 1, 0.3, 1],
  /** Linear — reserved for scroll-linked / scrubbed motion. */
  linear: [0, 0, 1, 1]
} satisfies Record<string, [number, number, number, number]>;

export type Easing = keyof typeof EASINGS;

/** Travel distances (px). UI entrances never exceed 32px. */
export const DISTANCES = {
  /** 8px — micro offsets, small badges */
  small: 8,
  /** 16px — default reveal travel */
  medium: 16,
  /** 24px — generous entrances */
  large: 24,
  /** 32px — absolute cap for UI entrances */
  max: 32
} as const;

export type Distance = keyof typeof DISTANCES;

/** Stagger intervals (seconds) between grouped items. */
export const STAGGERS = {
  /** 40–70ms — dense grids and badge clusters */
  tight: 0.05,
  /** 70–110ms — default group stagger */
  standard: 0.09,
  /** 110–160ms — editorial, sparse content */
  editorial: 0.13
} as const;

export type Stagger = keyof typeof STAGGERS;

/**
 * Reveal variants:
 * - `fade` — opacity only, no travel
 * - `fade-up` — starts 16px below, settles up (default)
 * - `fade-down` — starts 16px above, settles down
 * - `fade-left` — starts 24px to the right, settles left
 * - `fade-right` — starts 24px to the left, settles right
 * - `mask` — clip-path wipe from the bottom edge (text / media)
 * - `scale-soft` — 3% scale-in with soft opacity (media panels)
 *
 * Under reduced motion every variant collapses to a short opacity fade.
 */
export type Variant =
  | "fade"
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "mask"
  | "scale-soft";
