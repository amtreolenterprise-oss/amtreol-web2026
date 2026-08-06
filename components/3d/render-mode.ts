"use client";

import { useEffect, useRef, useState } from "react";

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

/**
 * Shared WebGL frameloop decision. Returns `"never"` while the canvas is
 * off-screen, the tab is hidden, the optional `paused` flag is set, or the
 * user prefers reduced motion — otherwise `"always"`. Attach `wrapRef` to a
 * wrapper div around the Canvas so off-screen scenes stop rendering entirely
 * (one shared rule for every canvas, no duplicated observer logic).
 */
export function useSceneFrameloop(paused = false): "always" | "never" {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inactive, setInactive] = useState(false);
  const { reduced } = useRenderMode();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => setInactive(!entries[0].isIntersecting),
      { threshold: 0 }
    );
    io.observe(el);
    const onVisibility = () => setInactive(document.visibilityState !== "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return paused || inactive || reduced ? "never" : "always";
}
