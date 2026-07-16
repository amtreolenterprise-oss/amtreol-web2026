"use client";

import dynamic from "next/dynamic";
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

export function Hero3D() {
  return <HeroSceneLazy />;
}

export function Product3D({ id }: { id: ProductSceneKey }) {
  return <ProductSceneLazy id={id} />;
}

export function Industries3D() {
  return <IndustriesSceneLazy />;
}
