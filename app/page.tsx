import Link from "next/link";
import { Hero3D } from "@/components/3d/Scenes";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal, StaggerGrid } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { JourneyStrip } from "@/components/JourneyStrip";
import { PRODUCTS, INDUSTRIES, PROTECTION_SYSTEM } from "@/lib/site";

export default function Home() {
  return (
    <main>
      {/* 2 — HERO */}
      <section className="hero">
        <Hero3D />
        <div className="hero-content">
          <Reveal>
            <div className="eyebrow">Industrial Packaging Solutions</div>
            <h1>
              Beyond Bags.
              <br />
              <span className="gradient-text">Engineered Industrial Protection.</span>
            </h1>
            <p className="lead">
              Custom liner bags, gusset liners, stretch films, shrink films, liner
              tubes and industrial films — engineered around your material, your
              process and your industry.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 34 }}>
              <Link className="button primary" href="/products">Explore Products</Link>
              <Link className="button" href="/about-contact#quote">Ask Amtreol Expert</Link>
            </div>
          </Reveal>
        </div>
        <div className="scroll-hint">
          <span>Scroll</span>
          <div className="line" />
        </div>
      </section>

      <Marquee
        items={[
          "Liner Bags", "Gusset Liner Bags", "Stretch Film", "Shrink Film",
          "Liner Tube", "Custom Industrial Films", "From 50 kg Each Size",
          "Custom Micron", "Custom Color", "Dispatch-wise COA"
        ]}
      />

      {/* 3 — COMPANY OVERVIEW */}
      <section className="section">
        <SectionHeader
          eyebrow="Company Overview"
          title="Amtreol doesn't just make packaging. Amtreol engineers protection."
          lead="Every liner, film and tube we manufacture is designed around the client's material, process and industry — so protection isn't an accident, it's engineered."
        />
        <StaggerGrid
          className="grid"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", marginTop: 44 }}
        >
          {[
            <div className="stat" key="s1"><div className="value">50<em> kg</em></div><div className="label">Custom production from, each size</div></div>,
            <div className="stat" key="s2"><div className="value">6<em>+</em></div><div className="label">Engineered product lines</div></div>,
            <div className="stat" key="s3"><div className="value">10<em>+</em></div><div className="label">Industries served</div></div>,
            <div className="stat" key="s4"><div className="value">100<em>%</em></div><div className="label">Dispatch-wise original COA</div></div>
          ]}
        </StaggerGrid>
      </section>

      {/* 4 — WHAT WE MANUFACTURE */}
      <section className="section">
        <SectionHeader
          eyebrow="What We Manufacture"
          title="A product range built for real industrial use."
        />
        <StaggerGrid
          className="grid"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", marginTop: 40 }}
        >
          {PRODUCTS.map((p, i) => (
            <Link key={p.id} href={`/products#${p.id}`}>
              <div className="card" style={{ height: "100%" }}>
                <span className="num">0{i + 1}</span>
                <h3>{p.name}</h3>
                <p>{p.tagline}</p>
                <p style={{ fontSize: "0.88rem", marginTop: 12 }}>{p.description}</p>
              </div>
            </Link>
          ))}
        </StaggerGrid>
      </section>

      {/* 5 — MANUFACTURING JOURNEY (pinned horizontal scroll) */}
      <JourneyStrip />

      {/* 6 — AMTREOL PROTECTION SYSTEM */}
      <section className="section">
        <SectionHeader
          eyebrow="The Amtreol Protection System"
          title="Every layer has a purpose."
          lead="Six controlled stages stand between raw polymer and your dispatched product."
        />
        <StaggerGrid
          className="grid"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", marginTop: 40 }}
        >
          {PROTECTION_SYSTEM.map(([title, text], i) => (
            <div className="card" key={title}>
              <span className="num">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </StaggerGrid>
      </section>

      {/* 7 — INDUSTRIES PREVIEW */}
      <section className="section dark-band">
        <SectionHeader
          eyebrow="Industries We Serve"
          title="Packaging that understands industry."
        />
        <StaggerGrid
          className="grid"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", marginTop: 40 }}
        >
          {INDUSTRIES.slice(0, 8).map(([name]) => (
            <div className="card" key={name} style={{ padding: 22 }}>
              <h3 style={{ fontSize: "1.05rem" }}>{name}</h3>
            </div>
          ))}
        </StaggerGrid>
        <Reveal delay={0.15}>
          <div style={{ marginTop: 30 }}>
            <Link className="button" href="/industries">All Industries →</Link>
          </div>
        </Reveal>
      </section>

      {/* 8 — TELL US YOUR MATERIAL */}
      <section className="section">
        <Reveal>
          <div className="card" style={{ textAlign: "center", padding: "70px 26px" }}>
            <div className="eyebrow" style={{ justifyContent: "center" }}>Tell Us Your Material</div>
            <h2>We&rsquo;ll engineer the right packaging around it.</h2>
            <p style={{ maxWidth: 560, margin: "18px auto 0" }}>
              Share your material, container and process — we suggest liner type, micron
              and size. Sample photo accepted. Material grade details shared during discussion.
            </p>
            <div style={{ marginTop: 28 }}>
              <Link className="button primary" href="/about-contact#quote">Request Custom Quote</Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 9 + 10 — QUALITY GLIMPSE & TRUST */}
      <section className="section tight">
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
          <Reveal>
            <div className="card" style={{ height: "100%" }}>
              <div className="eyebrow">Quality Glimpse</div>
              <h3>Checked at every layer.</h3>
              <p>
                Micron verification, size accuracy and seal-strength checks run through
                the whole line. Factory output depends on micron, width, size and product
                type — and every batch is verified before dispatch.
              </p>
              <Link href="/manufacturing-quality" className="button" style={{ marginTop: 18 }}>
                Manufacturing & Quality →
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card" style={{ height: "100%" }}>
              <div className="eyebrow">Certificates & Trust</div>
              <h3>Documentation you can rely on.</h3>
              <p>
                Original COA provided dispatch-wise. Watermarked COA samples, the Industry
                Capability Document and the Material Assurance Document are available on request.
              </p>
              <Link href="/manufacturing-quality#documents" className="button" style={{ marginTop: 18 }}>
                View Documents →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11 — QUICK PRODUCTION NOTES */}
      <section className="section tight">
        <Reveal>
          <div className="chips" style={{ justifyContent: "center" }}>
            {[
              "Minimum custom production: 50 kg each size",
              "Custom size, micron & color",
              "Sample photo accepted",
              "Material grade shared during discussion",
              "Original COA dispatch-wise"
            ].map((note) => (
              <span className="chip" key={note}>{note}</span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 12 — FINAL CTA */}
      <section className="section dark-band" style={{ textAlign: "center" }}>
        <Reveal>
          <div className="eyebrow" style={{ justifyContent: "center" }}>Start a Conversation</div>
          <h2 style={{ margin: "0 auto", maxWidth: 760 }}>
            Your material deserves <span className="gradient-text">engineered protection.</span>
          </h2>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 32, flexWrap: "wrap" }}>
            <Link className="button primary" href="/about-contact#quote">Get a Quote</Link>
            <Link className="button" href="/products">Browse Products</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
