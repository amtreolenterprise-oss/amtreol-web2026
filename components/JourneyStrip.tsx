"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STEPS = [
  [
    "01",
    "Raw Material",
    "Virgin polymer granules selected for your application — chemistry, strength and clarity.",
  ],
  [
    "02",
    "Film Formation",
    "Granules become engineered film with controlled micron across the full width.",
  ],
  [
    "03",
    "Conversion",
    "Film is converted into liners, gusset bags, tubes and rolls with tested seals.",
  ],
  [
    "04",
    "Quality Gate",
    "Micron, size and seal checks at every layer. Nothing ships unverified.",
  ],
  [
    "05",
    "Protected Dispatch",
    "Packed, documented and dispatched with COA — protection you can prove.",
  ],
] as const;

/** Horizontally-pinned manufacturing journey, driven by vertical scroll. */
export function JourneyStrip() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const el = track.current!;
      const distance = () => el.scrollWidth - window.innerWidth;
      gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrap} style={{ overflow: "hidden" }} className="dark-band">
      <div style={{ padding: "70px 6vw 10px" }}>
        <div className="eyebrow">Manufacturing Journey</div>
        <h2>From raw material to protection.</h2>
      </div>
      <div
        ref={track}
        style={{
          display: "flex",
          gap: 26,
          padding: "50px 6vw 90px",
          width: "max-content",
        }}
      >
        {STEPS.map(([num, title, text]) => (
          <div
            key={num}
            className="card"
            style={{ width: "min(420px, 78vw)", flexShrink: 0, padding: 38 }}
          >
            <span className="num">{num}</span>
            <h3 style={{ fontSize: "1.6rem" }}>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
