"use client";

import { Marquee } from "./Marquee";

const TRUST_ITEMS = [
  "ISO 9001:2015 Certified Quality Management",
  "Custom Liner Bags & Gusset Liners",
  "Stretch Film & Shrink Film Manufacturer",
  "Custom Industrial Films",
  "50 kg Custom Minimum per Size",
  "Original COA with Every Dispatch",
  "Pan India & Worldwide Dispatch",
  "Gujarat, India Manufacturer"
];

/** Trust strip: scrolling keyword marquee that builds instant credibility. */
export function TrustBar() {
  return (
    <div className="trust-bar">
      <Marquee items={TRUST_ITEMS} />
    </div>
  );
}
