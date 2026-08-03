"use client";

import { SectionIntro } from "@/lib/motion/choreography";
import { MotionReveal, MotionRevealGroup } from "@/lib/motion/MotionReveal";
import { DURATIONS, STAGGERS } from "@/lib/motion/tokens";
import { CERTIFICATIONS, STATS } from "@/lib/site";

/** Compliance / trust section — certifications + verified facts. No over-claiming. */
export function Certifications() {
  return (
    <section className="section certifications-section">
      <SectionIntro
        eyebrow="Compliance &amp; Assurance"
        title="Quality you can verify. Documentation you can trust."
        copy="Every process is controlled, every measurement is documented, and every dispatch carries proof of quality — built for clients who value compliance and traceability."
      />

      <MotionRevealGroup
        className="certifications-grid"
        stagger={STAGGERS.standard}
        variant="mask"
        duration={DURATIONS.slow}
      >
        {CERTIFICATIONS.map((cert) => (
          <div key={cert.id} className="certification-card">
            <div className="certification-icon" aria-hidden="true">
              <svg viewBox="0 0 40 40" width="44" height="44" fill="none">
                <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.6" />
                <path
                  d="M13 20.5l4.5 4.5L27 15"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M20 3v3M20 34v3M3 20h3M34 20h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
            <div className="certification-title">{cert.title}</div>
            <div className="certification-type">{cert.type}</div>
            <p className="certification-desc">{cert.description}</p>
          </div>
        ))}
      </MotionRevealGroup>

      {/* Verified stats — only factual, verifiable claims */}
      <MotionReveal delay={0.1} variant="fade">
        <div className="stats-strip">
          {STATS.map((stat) => (
            <div className="stat-block" key={stat.label}>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </MotionReveal>
    </section>
  );
}
