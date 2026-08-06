"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { Hero3D } from "@/components/3d/Scenes";

const TRUST_INDICATORS = [
  "Custom Size & Micron",
  "Custom Production from 50 kg per size",
  "Dispatch-wise COA Support",
  "Application-based Material Selection"
];

type Delay = CSSProperties & { "--d": string };

const el = (d: string): Delay => ({ "--d": d }) as Delay;

/** Stage 2 hero — approved brand messaging, 46/54 content-to-visual layout,
    conversion CTAs and factual trust indicators. Content is fully
    server-rendered; the WebGL scene mounts lazily inside `.hero-visual`.
    Stage 4 additions: `.hero-exit` layers (scrub targets for the cinematic
    exit) and the decorative `.film-membrane` continuation. */
export function HomeHero({ paused = false }: { paused?: boolean }) {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <div className="hero-exit hero-exit-eyebrow">
          <p className="eyebrow hero-el" style={el("80ms")}>
            Application-Engineered Industrial Packaging
          </p>
        </div>

        <div className="hero-exit hero-exit-headline">
          <h1 id="hero-title" className="hero-title hero-el" style={el("160ms")}>
            Beyond Bags. <span className="gradient-text">Engineered Industrial Protection.</span>
          </h1>
        </div>

        <div className="hero-exit hero-exit-copy">
          <p className="lead hero-el" style={el("460ms")}>
            Custom industrial films and liner solutions engineered around your material,
            process, dimensions and dispatch conditions.
          </p>
        </div>

        <div className="hero-exit hero-exit-cta">
          <div className="cta-group hero-el" style={el("620ms")}>
            <Link href="/#made-for-your-material" data-event="hero_find_solution" className="button primary">
              Find Your Packaging Solution
            </Link>
            <Link href="/about-contact#quote" data-event="hero_request_sample" className="button">
              Request a Sample
            </Link>
            <Link href="/products" data-event="hero_explore_products" className="button ghost">
              Explore Products
            </Link>
          </div>
        </div>

        <div className="hero-exit hero-exit-trust">
          <ul className="micro-proof hero-el" style={el("780ms")}>
            {TRUST_INDICATORS.map((item, i) => (
              <li key={item} className="micro-proof-chip">
                {item}
                {i < TRUST_INDICATORS.length - 1 ? <span className="micro-proof-sep" aria-hidden>•</span> : null}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="hero-exit hero-exit-visual">
        <div className="hero-visual hero-el" style={el("300ms")}>
          <div className="hero-visual-fallback" aria-hidden />
          <Hero3D paused={paused} />
        </div>
      </div>

      {/* Decorative film membrane — the protective film that carries the
          hero into the next section. Pure decoration, aria-hidden. */}
      <div className="film-membrane" aria-hidden>
        <div className="film-membrane-surface" />
        <div className="film-membrane-edge" />
        <div className="film-membrane-sheen" />
      </div>

      <div className="scroll-hint" aria-hidden>
        <span>Scroll</span>
        <div className="line" />
      </div>
    </section>
  );
}
