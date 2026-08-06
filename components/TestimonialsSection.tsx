"use client";

import { Reveal } from "./Reveal";
import { TESTIMONIALS } from "@/lib/site";

/**
 * Client testimonials. Renders nothing while TESTIMONIALS is empty in
 * lib/site.ts — real reviews add karo aur section apne aap dikhega.
 */
export function TestimonialsSection() {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section className="section testimonials-section">
      <Reveal>
        <div className="section-header-center">
          <div className="eyebrow">Client Feedback</div>
          <h2>Trusted by companies that protect their material.</h2>
        </div>
      </Reveal>
      <div className="testimonials-grid">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08}>
            <div className="testimonial-card">
              <div className="testimonial-quote">“{t.quote}”</div>
              <div className="testimonial-name">{t.name}</div>
              <div className="testimonial-company">{t.company}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
