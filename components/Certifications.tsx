"use client";

import { Reveal } from "./Reveal";
import { CERTIFICATIONS, STATS } from "@/lib/site";

/** Compliance / trust section — certifications + verified facts. No over-claiming. */
export function Certifications() {
  return (
    <section className="section certifications-section">
      <Reveal>
        <div className="section-header-center">
          <div className="eyebrow">Compliance &amp; Assurance</div>
          <h2>Quality you can verify. Documentation you can trust.</h2>
          <p style={{ maxWidth: 720, margin: "16px auto 0" }}>
            Every process is controlled, every measurement is documented, and every dispatch
            carries proof of quality — built for clients who value compliance and traceability.
          </p>
        </div>
      </Reveal>

      <div className="certifications-grid">
        {CERTIFICATIONS.map((cert, i) => (
          <Reveal key={cert.id} delay={i * 0.08}>
            <div className="certification-card">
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
          </Reveal>
        ))}
      </div>

      {/* Verified stats — only factual, verifiable claims */}
      <Reveal delay={0.1}>
        <div className="stats-strip">
          {STATS.map((stat) => (
            <div className="stat-block" key={stat.label}>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
