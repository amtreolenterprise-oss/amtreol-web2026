"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";
import { FAQS } from "@/lib/site";

/** FAQ accordion — also feeds FAQPage structured data for rich search results. */
export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section faq-section" id="faq">
      <Reveal>
        <div className="section-header-center">
          <div className="eyebrow">Frequently Asked Questions</div>
          <h2>Everything clients usually ask us.</h2>
          <p style={{ maxWidth: 640, margin: "16px auto 0" }}>
            Clear answers about minimum order quantity, customization, documentation and how to
            get a quote.
          </p>
        </div>
      </Reveal>

      <div className="faq-list">
        {FAQS.map((faq, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={faq.question} delay={i * 0.04}>
              <div className={`faq-item${isOpen ? " open" : ""}`}>
                <button
                  className="faq-question"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <span className="faq-toggle" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <div className="faq-answer" style={{ maxHeight: isOpen ? 400 : 0 }}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
