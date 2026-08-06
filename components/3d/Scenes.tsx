"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import type { ProductSceneKey } from "./ProductScenes";
import { useSceneFrameloop } from "./render-mode";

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
    hidden, the Stage 4 transition has completed, or motion is reduced —
    without unmounting it. Freezing an off-screen scene keeps GPU work near
    zero. */
export function Hero3D({ paused = false }: { paused?: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const frameloop = useSceneFrameloop(paused);

  return (
    <div ref={wrapRef} style={{ position: "absolute", inset: 0 }}>
      <HeroSceneLazy frameloop={frameloop} />
    </div>
  );
}

export function Product3D({ id }: { id: ProductSceneKey }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const frameloop = useSceneFrameloop();

  return (
    <div ref={wrapRef} style={{ position: "absolute", inset: 0 }}>
      <ProductSceneLazy id={id} frameloop={frameloop} />
    </div>
  );
}

export function Industries3D() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const frameloop = useSceneFrameloop();

  return (
    <div ref={wrapRef} style={{ position: "absolute", inset: 0 }}>
      <IndustriesSceneLazy frameloop={frameloop} />
    </div>
  );
}
