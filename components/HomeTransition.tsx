"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HomeHero } from "@/components/HomeHero";
import { ApplicationPreview } from "@/components/ApplicationPreview";

gsap.registerPlugin(ScrollTrigger);

/** Stage 4 — seamless hero-to-next-section film transition.
    One centralized scroll-linked timeline (GSAP ScrollTrigger, synced with
    the existing Lenis instance). The hero is pinned on desktop while the
    next section rises over it; a decorative film membrane connects the two.
    React state only holds meaningful UI state (canvas pause + event hooks). */
export function HomeTransition() {
  const zoneRef = useRef<HTMLDivElement>(null);
  const [transitionComplete, setTransitionComplete] = useState(false);

  useEffect(() => {
    const zone = zoneRef.current;
    if (!zone) return;
    const heroEl = zone.querySelector<HTMLElement>(".hero");
    const appEl = zone.querySelector<HTMLElement>(".application-preview");
    if (!heroEl || !appEl) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let startedFired = false;
    let completeFired = false;
    const fire = (name: string) => {
      window.dispatchEvent(new CustomEvent("amtreol:event", { detail: { event: name } }));
    };

    const makeOnUpdate = (self: ScrollTrigger) => {
      const p = self.progress;
      if (!startedFired && p >= 0.02) {
        startedFired = true;
        fire("hero_transition_start");
      } else if (startedFired && p < 0.02) {
        startedFired = false;
      }
      if (!completeFired && p >= 0.98) {
        completeFired = true;
        fire("hero_transition_complete");
        setTransitionComplete(true);
      } else if (completeFired && p < 0.9) {
        completeFired = false;
        setTransitionComplete(false);
      }
    };

    /* Reduced motion: short non-scrub fades only — no film expansion,
       no camera, no pin. A static film divider connects the sections. */
    if (reduced) {
      gsap.set(".app-reveal", { autoAlpha: 0 });
      gsap.set(".film-membrane", { autoAlpha: 0 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: appEl,
          start: "top 92%",
          end: "top 55%",
          toggleActions: "play reverse play reverse"
        }
      });
      tl.to(".hero-exit", { autoAlpha: 0, duration: 0.3, stagger: 0.05, ease: "power1.out" }, 0)
        .fromTo(
          ".app-reveal",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.3, stagger: 0.05, ease: "power1.out" },
          0.05
        );
      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    }

    /* Non-reduced: app content starts hidden and reveals through the film. */
    gsap.set(".app-reveal", { autoAlpha: 0 });
    gsap.set(".application-list li", { autoAlpha: 0 });

    const mm = gsap.matchMedia();

    mm.add("(min-width: 961px)", () => {
      /* Desktop: pin the hero while the next section rises over it. */
      const pin = ScrollTrigger.create({
        trigger: heroEl,
        start: "top top",
        end: "bottom top",
        pin: true,
        pinSpacing: false,
        invalidateOnRefresh: true
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: appEl,
          start: "top bottom",
          end: "top top",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: makeOnUpdate
        }
      });

      tl.to(".scroll-hint", { autoAlpha: 0, y: 6, duration: 0.08, ease: "none" }, 0.02)
        .to(".hero-exit-eyebrow", { autoAlpha: 0, y: -12, duration: 0.2, ease: "power1.out" }, 0.12)
        .to(".hero-exit-headline", { autoAlpha: 0, y: -24, duration: 0.24, ease: "power1.out" }, 0.18)
        .to(".hero-exit-copy", { autoAlpha: 0, y: -18, duration: 0.22, ease: "power1.out" }, 0.26)
        .to(".hero-exit-cta", { autoAlpha: 0, y: -14, duration: 0.2, ease: "power1.out" }, 0.34)
        .to(".hero-exit-trust", { autoAlpha: 0, y: -8, duration: 0.18, ease: "power1.out" }, 0.42)
        .to(".hero-exit-visual", { autoAlpha: 0.25, y: -6, duration: 0.3, ease: "power1.out" }, 0.32)
        .fromTo(
          ".film-membrane",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.4, ease: "power1.inOut" },
          0.15
        )
        .fromTo(
          ".film-membrane",
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0 0)", duration: 0.55, ease: "power1.inOut" },
          0.18
        )
        .to(".film-membrane-surface", { backgroundColor: "#e3eaee", duration: 0.4, ease: "none" }, 0.4)
        /* Controlled editorial sequence — film settles first, then eyebrow,
           headline in two deliberate lines, copy, options, then the list. */
        .fromTo(
          ".app-eyebrow",
          { autoAlpha: 0, y: 26 },
          { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" },
          0.42
        )
        .fromTo(
          ".app-title-line",
          { autoAlpha: 0, y: 26 },
          { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.34, ease: "power2.out" },
          0.5
        )
        .fromTo(
          ".app-copy",
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" },
          0.66
        )
        .fromTo(
          ".app-optional",
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.28, ease: "power2.out" },
          0.74
        )
        .fromTo(
          ".app-prompt",
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.26, ease: "power2.out" },
          0.82
        )
        .fromTo(
          ".application-list li",
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.28, ease: "power2.out" },
          0.9
        );

      return () => {
        pin.kill();
        tl.kill();
      };
    });

    mm.add("(max-width: 960px)", () => {
      /* Tablet + mobile: no pin, no full membrane — hero content recedes,
         simplified, while the app section reveals below. */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: appEl,
          start: "top bottom",
          end: "top top",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: makeOnUpdate
        }
      });

      tl.to(".scroll-hint", { autoAlpha: 0, duration: 0.1 }, 0.02)
        .to(".hero-exit-eyebrow", { autoAlpha: 0, y: -10, duration: 0.18, ease: "power1.out" }, 0.1)
        .to(".hero-exit-headline", { autoAlpha: 0, y: -18, duration: 0.2, ease: "power1.out" }, 0.16)
        .to(".hero-exit-copy", { autoAlpha: 0, y: -14, duration: 0.18, ease: "power1.out" }, 0.24)
        .to(".hero-exit-cta", { autoAlpha: 0, y: -10, duration: 0.16, ease: "power1.out" }, 0.32)
        .to(".hero-exit-trust", { autoAlpha: 0, y: -6, duration: 0.14, ease: "power1.out" }, 0.4)
        .to(".hero-exit-visual", { autoAlpha: 0, duration: 0.2, ease: "power1.out" }, 0.5)
        .fromTo(
          ".app-reveal",
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.25, ease: "power2.out" },
          0.5
        )
        .fromTo(
          ".application-list li",
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, stagger: 0.04, duration: 0.24, ease: "power2.out" },
          0.78
        );

      return () => {
        tl.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div className="hero-pin-zone" ref={zoneRef}>
      <HomeHero paused={transitionComplete} />
      <ApplicationPreview />
    </div>
  );
}
