import type { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal, StaggerGrid } from "@/components/Reveal";
import { QuoteForm } from "@/components/QuoteForm";
import { CONTACT, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "About & Contact | Amtreol Enterprise",
  description:
    "About Amtreol Enterprise, why clients choose us, and a short quote form — WhatsApp, call, email."
};

export default function AboutContactPage() {
  return (
    <main>
      <section className="section" style={{ paddingTop: 150 }}>
        <Reveal>
          <div className="eyebrow">About Amtreol</div>
          <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4.6rem)" }}>
            We believe protection
            <br />
            <span className="gradient-text">should be engineered.</span>
          </h1>
          <p style={{ maxWidth: 640, marginTop: 18, fontSize: "1.05rem" }}>
            Amtreol Enterprise manufactures industrial packaging — liner bags, gusset
            liners, stretch and shrink films, liner tubes and custom films. We start
            with your material and work backwards: chemistry, weight, container,
            climate, transit. The result is packaging that fits like it was designed
            for your product. Because it was.
          </p>
        </Reveal>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <SectionHeader eyebrow="Why Amtreol" title="Four reasons clients stay." />
        <StaggerGrid
          className="grid"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", marginTop: 40 }}
        >
          {[
            ["Flexible custom production", "From just 50 kg each size — no giant minimums to get exactly your specification."],
            ["True customization", "Size, micron and color made to order. Sample photo accepted to start."],
            ["Open material discussion", "Material company and grade details shared during discussion — no black boxes."],
            ["Documented dispatch", "Original COA provided dispatch-wise. Watermarked samples available for review."]
          ].map(([title, text], i) => (
            <div className="card" key={title} style={{ height: "100%" }}>
              <span className="num">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </StaggerGrid>
      </section>

      {/* Quote form + direct channels */}
      <section className="section dark-band" id="quote" style={{ scrollMarginTop: 90 }}>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 44 }}>
          <div>
            <Reveal>
              <div className="eyebrow">Quick Quote</div>
              <h2>Tell us your material.</h2>
              <p style={{ marginTop: 14 }}>
                Keep it short — product, size, micron, color, quantity. We reply with a
                clear quote and honest lead time.
              </p>
              <div style={{ marginTop: 28, display: "grid", gap: 14 }}>
                <a className="card" style={{ padding: 20 }} href={whatsappLink("Hello Amtreol, I want to discuss a packaging requirement.")} target="_blank" rel="noopener noreferrer">
                  <h3 style={{ fontSize: "1rem" }}>WhatsApp</h3>
                  <p style={{ margin: 0, fontSize: "0.9rem" }}>{CONTACT.phoneDisplay} — fastest reply</p>
                </a>
                <a className="card" style={{ padding: 20 }} href={`tel:+${CONTACT.whatsapp}`}>
                  <h3 style={{ fontSize: "1rem" }}>Call</h3>
                  <p style={{ margin: 0, fontSize: "0.9rem" }}>{CONTACT.phoneDisplay}</p>
                </a>
                <a className="card" style={{ padding: 20 }} href={`mailto:${CONTACT.email}`}>
                  <h3 style={{ fontSize: "1rem" }}>Email</h3>
                  <p style={{ margin: 0, fontSize: "0.9rem" }}>{CONTACT.email}</p>
                </a>
                <div className="card" style={{ padding: 20 }}>
                  <h3 style={{ fontSize: "1rem" }}>Location</h3>
                  <p style={{ margin: 0, fontSize: "0.9rem" }}>{CONTACT.location}</p>
                </div>
              </div>
            </Reveal>
          </div>
          <div>
            <Reveal delay={0.1}>
              <div className="card" style={{ padding: 34 }}>
                <QuoteForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Production notes */}
      <section className="section tight">
        <Reveal>
          <div className="chips" style={{ justifyContent: "center" }}>
            {[
              "Minimum custom production: 50 kg each size",
              "Custom size, micron & color",
              "Sample photo accepted",
              "Original COA dispatch-wise"
            ].map((note) => (
              <span className="chip" key={note}>{note}</span>
            ))}
          </div>
        </Reveal>
      </section>
    </main>
  );
}
