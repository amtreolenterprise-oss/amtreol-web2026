"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { ProductSceneKey } from "./ProductScenes";

/* 3D is loaded lazily on the client only — keeps first paint fast
   and avoids SSR issues with WebGL. */

const HeroSceneLazy = dynamic(
  () => import("./HeroScene").then((m) => m.HeroScene),
  { ssr: false, loading: () => <div className="hero-canvas" /> }
);

const ProductSceneLazy = dynamic(
  () => import("./ProductScenes").then((m) => m.ProductScene),
  { ssr: false, loading: () => null }
);

const IndustriesSceneLazy = dynamic(
  () => import("./IndustriesScene").then((m) => m.IndustriesScene),
  { ssr: false, loading: () => null }
);

/** Pauses the hero WebGL render loop when the scene is off-screen, the tab is
    hidden, or the Stage 4 transition has completed — without unmounting it.
    Freezing an off-screen scene keeps GPU work near zero. */
export function Hero3D({ paused = false }: { paused?: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inactive, setInactive] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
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

  const frameloop = paused || inactive ? "never" : "always";

  return (
    <div ref={wrapRef} style={{ position: "absolute", inset: 0 }}>
      <HeroSceneLazy frameloop={frameloop} />
    </div>
  );
}

export function Product3D({ id }: { id: ProductSceneKey }) {
  return <ProductSceneLazy id={id} />;
}

export function Industries3D() {
  return <IndustriesSceneLazy />;
}
