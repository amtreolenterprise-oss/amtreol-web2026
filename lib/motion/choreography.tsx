"use client";

import type { CSSProperties, ReactNode } from "react";
import { MotionRevealGroup } from "./MotionReveal";
import { DURATIONS, STAGGERS } from "./tokens";

/* ------------------------------------------------------------------
   Shared section choreography.

   A thin composition over the Stage 1 reveal primitives (tokens +
   MotionRevealGroup) — NOT a new animation system. It gives every
   major section the same opening rhythm:

     eyebrow  →  headline  →  supporting copy

   driven by one IntersectionObserver, using the editorial stagger
   token. Under reduced motion and on mobile the whole group collapses
   to a short opacity fade (handled by MotionRevealGroup), so no
   separate handling is needed here.
   ------------------------------------------------------------------ */

export type SectionIntroProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  copy?: ReactNode;
  /** Override the wrapper class (default `.section-header-center`). */
  className?: string;
  maxWidth?: number;
  style?: CSSProperties;
};

/** Standard section header choreography: eyebrow → headline → copy. */
export function SectionIntro({
  eyebrow,
  title,
  copy,
  className = "section-header-center",
  maxWidth = 720,
  style,
}: SectionIntroProps) {
  return (
    <MotionRevealGroup
      className={className}
      style={style}
      stagger={STAGGERS.editorial}
      variant="fade-up"
      duration={DURATIONS.slow}
    >
      {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
      <h2>{title}</h2>
      {copy ? <p style={{ maxWidth, margin: "16px auto 0" }}>{copy}</p> : null}
    </MotionRevealGroup>
  );
}
