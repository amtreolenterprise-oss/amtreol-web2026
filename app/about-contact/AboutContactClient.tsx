"use client";

import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { QuoteForm } from "@/components/QuoteForm";
import { Certifications } from "@/components/Certifications";
import { COMPANY_STRENGTHS, CONTACT, COMPANY, whatsappLink, telLink, mailLink } from "@/lib/site";

export function AboutContactClient() {
  return (
    <main>
      {/* About Section */}
      <section className="section" style={{ paddingTop: 150, paddingBottom: 60 }}>
        <Reveal>
          <div className="eyebrow">ABOUT AMTREOL ENTERPRISE</div>
          <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4.6rem)" }}>
            Protection Engineered
            <br />
            <span className="gradient-text">Around Real Industrial Needs.</span>
          </h1>
          <p style={{ maxWidth: 700, marginTop: 18, fontSize: "1.05rem", lineHeight: 1.7 }}>
            Amtreol Enterprise provides engineered industrial protection solutions. We manufacture application-based packaging — liner bags, gusset liners, stretch and shrink films, and custom films. Our material-first approach ensures your products remain safe during storage, handling, and dispatch. Built around your specific requirements, we deliver packaging that maintains quality and builds trust in every shipment.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 34 }}>
            <Link className="button primary" href="#quote">Request a Custom Quote</Link>
            <Link className="button" href="#quote">Share a Sample Photo</Link>
          </div>
        </Reveal>
      </section>

      {/* Key Strengths */}
      <section className="section" style={{ background: "var(--bg-2)", paddingTop: 80, paddingBottom: 80 }}>
        <Reveal>
          <div className="section-header-center">
            <div className="eyebrow">Why Clients Choose Amtreol</div>
            <h2>Built for flexibility, engineered for protection.</h2>
          </div>
        </Reveal>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 28,
          marginTop: 48,
          maxWidth: 1200,
          margin: "48px auto 0"
        }}>
          {COMPANY_STRENGTHS.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <div className="premium-panel" style={{ textAlign: "center", height: "100%" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: 16 }}>{item.icon}</div>
                <h3 style={{ fontSize: "1.2rem", marginBottom: 12 }}>{item.title}</h3>
                <p style={{ fontSize: "0.95rem", lineHeight: 1.7, margin: 0 }}>
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Trust Notes */}
      <section className="section tight">
        <Reveal>
          <div style={{
            maxWidth: 900,
            margin: "0 auto",
            padding: "40px",
            borderRadius: "28px",
            border: "1px solid var(--line)",
            background: "var(--panel)",
            textAlign: "center"
          }}>
            <h3 style={{ marginBottom: 16 }}>Production Confidence</h3>
            <div className="chips" style={{ justifyContent: "center" }}>
              {[
                "Minimum: 50 kg each size",
                "Custom micron",
                "Custom size",
                "Color options",
                "Sample photo accepted",
                "COA dispatch-wise",
                "Technical discussion"
              ].map((note) => (
                <span className="chip" key={note}>{note}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ISO & Compliance */}
      <section className="section" style={{ paddingTop: 0 }}>
        <Certifications />
      </section>

      {/* Contact Section */}
      <section className="section" id="quote" style={{ scrollMarginTop: 90, background: "var(--bg-2)" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: 60,
          maxWidth: 1200,
          margin: "0 auto"
        }}>
          {/* Left: Premium Inquiry Introduction + Direct contact */}
          <div>
            <Reveal>
              <div className="eyebrow">Start Your Inquiry</div>
              <h2>Tell us your material.<br />We&apos;ll suggest the right protection.</h2>
              <p style={{ marginTop: 16, marginBottom: 32, lineHeight: 1.7 }}>
                Share your basic details and we&apos;ll guide you through the right packaging
                solution. Our team will discuss your specific requirements for size, micron, and
                protection needs.
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="direct-contact">
                <h3>Prefer to contact us directly?</h3>
                <div className="direct-contact-list">
                  <a href={whatsappLink("Hello Amtreol Enterprise, I want to discuss an industrial packaging requirement.")} target="_blank" rel="noopener noreferrer" className="direct-contact-item">
                    <span className="direct-contact-icon">💬</span>
                    <span>
                      <strong>WhatsApp</strong>
                      <small>{CONTACT.whatsappDisplay}</small>
                    </span>
                  </a>
                  <a href={telLink()} className="direct-contact-item">
                    <span className="direct-contact-icon">📞</span>
                    <span>
                      <strong>Call Us</strong>
                      <small>{CONTACT.phoneDisplay}</small>
                    </span>
                  </a>
                  <a href={mailLink("Packaging Inquiry", "Hello Amtreol Enterprise,\n\nI want to discuss a packaging requirement.\n\nName:\nMobile:\nProduct Required:\n")} className="direct-contact-item">
                    <span className="direct-contact-icon">✉️</span>
                    <span>
                      <strong>Email</strong>
                      <small>{CONTACT.email}</small>
                    </span>
                  </a>
                  <div className="direct-contact-item">
                    <span className="direct-contact-icon">📍</span>
                    <span>
                      <strong>Location</strong>
                      <small>{CONTACT.address}</small>
                    </span>
                  </div>
                  <div className="direct-contact-item">
                    <span className="direct-contact-icon">🕘</span>
                    <span>
                      <strong>Working Hours</strong>
                      <small>{CONTACT.hours}</small>
                    </span>
                  </div>
                </div>
                <div className="iso-badge-inline">
                  <span className="iso-badge-mark">ISO</span>
                  <span>
                    <strong>ISO 9001:2015 Certified</strong>
                    <small>Quality Management System — {COMPANY.iso.scope}</small>
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Premium Inquiry Form */}
          <div>
            <Reveal delay={0.1}>
              <div className="premium-panel" style={{ padding: 40 }}>
                <h3 style={{ marginBottom: 8 }}>Premium Inquiry</h3>
                <p style={{ fontSize: "0.95rem", color: "var(--muted)", marginBottom: 28 }}>
                  Share your details and we&apos;ll respond with the right packaging solution.
                </p>
                <QuoteForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Final Note */}
      <section className="section tight">
        <Reveal>
          <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
            <p style={{ fontSize: "0.95rem", color: "var(--muted)", lineHeight: 1.8 }}>
              <strong style={{ color: "var(--text)" }}>Our Process:</strong> You share your material
              and requirement. We discuss micron, size and protection needs. You receive a clear quote
              with honest lead time. Production starts after confirmation. Original COA travels with
              your dispatch.
            </p>
            <div style={{ marginTop: 28 }}>
              <Link className="button" href="/products">
                View All Products
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
