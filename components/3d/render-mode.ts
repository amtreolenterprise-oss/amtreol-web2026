"use client";

import { useEffect, useState } from "react";

export type RenderMode = {
  /** Conservative weak-device signal: few cores, low memory, reduced data,
      or reduced motion. Never surfaced to the user. */
  weak: boolean;
  mobile: boolean;
  reduced: boolean;
};

function detect(): RenderMode {
  if (typeof window === "undefined") {
    return { weak: false, mobile: false, reduced: false };
  }
  const mq = (q: string) => window.matchMedia(q).matches;
  const mobile = mq("(max-width: 767px)");
  const reduced = mq("(prefers-reduced-motion: reduce)");
  const nav = navigator as Navigator & { deviceMemory?: number };
  const memory = typeof nav.deviceMemory === "number" ? nav.deviceMemory : 8;
  const cores = navigator.hardwareConcurrency || 8;
  const weak =
    reduced ||
    (cores > 0 && cores <= 4) ||
    (memory > 0 && memory <= 4) ||
    mq("(prefers-reduced-data: reduce)");
  return { weak, mobile, reduced };
}

/** Conservative device-render-mode detection. Only the reduced-motion signal
    can change at runtime; the rest are decided once on mount. */
export function useRenderMode(): RenderMode {
  const [mode, setMode] = useState<RenderMode>(detect);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      const reduced = mq.matches;
      setMode((prev) => ({ ...prev, reduced, weak: prev.weak || reduced }));
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return mode;
}
