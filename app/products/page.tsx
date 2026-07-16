import type { Metadata } from "next";
import { Product3D } from "@/components/3d/Scenes";
import { Reveal } from "@/components/Reveal";
import { WhatsAppQuick } from "@/components/QuoteForm";
import { PRODUCTS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products | Amtreol Enterprise",
  description:
    "Liner bags, gusset liner bags, stretch film, shrink film, liner tube and custom industrial films — custom production from 50 kg each size."
};

export default function ProductsPage() {
  return (
    <main>
      <section className="section" style={{ paddingTop: 150, paddingBottom: 30 }}>
        <Reveal>
          <div className="eyebrow">Products</div>
          <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4.6rem)" }}>
            Six product lines.
            <br />
            <span className="gradient-text">Each one engineered.</span>
          </h1>
          <p style={{ maxWidth: 620, marginTop: 18, fontSize: "1.05rem" }}>
            Every product below carries its own animation because every product
            protects differently. Scroll through the range — then tell us your
            material.
          </p>
        </Reveal>
      </section>

      {PRODUCTS.map((p, i) => (
        <section
          key={p.id}
          id={p.id}
          className={`section${i % 2 === 1 ? " dark-band" : ""}`}
          style={{ scrollMarginTop: 90 }}
        >
          <div
            className="grid"
            style={{
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 40,
              alignItems: "center",
              direction: i % 2 === 1 ? "rtl" : "ltr"
            }}
          >
            <Reveal>
              <div className="canvas-panel" style={{ direction: "ltr" }}>
                <Product3D id={p.id} />
              </div>
            </Reveal>
            <div style={{ direction: "ltr" }}>
              <Reveal delay={0.1}>
                <span className="num" style={{ fontFamily: "var(--font-display)", color: "var(--accent)", letterSpacing: "0.2em", fontSize: "0.8rem" }}>
                  PRODUCT 0{i + 1}
                </span>
                <h2 style={{ marginTop: 10 }}>{p.name}</h2>
                <p style={{ fontSize: "1.08rem", color: "var(--text)", marginTop: 10 }}>{p.tagline}</p>
                <p style={{ marginTop: 12 }}>{p.description}</p>

                <div style={{ marginTop: 24 }}>
                  <h4 style={{ fontSize: "0.8rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 10 }}>
                    Varieties
                  </h4>
                  <div className="chips">
                    {p.varieties.map((v) => <span className="chip" key={v}>{v}</span>)}
                  </div>
                </div>

                <div style={{ marginTop: 18 }}>
                  <h4 style={{ fontSize: "0.8rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 10 }}>
                    Applications
                  </h4>
                  <div className="chips">
                    {p.applications.map((a) => <span className="chip" key={a}>{a}</span>)}
                  </div>
                </div>

                <div style={{ marginTop: 18 }}>
                  <h4 style={{ fontSize: "0.8rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 10 }}>
                    Customization
                  </h4>
                  <div className="chips">
                    {p.customization.map((c) => <span className="chip" key={c}>{c}</span>)}
                  </div>
                </div>

                <p style={{ fontSize: "0.85rem", marginTop: 22 }}>
                  Industries: {p.industries.join(" · ")} &nbsp;•&nbsp; Minimum custom
                  production: <strong style={{ color: "var(--text)" }}>50 kg each size</strong>
                </p>

                <div style={{ marginTop: 20 }}>
                  <WhatsAppQuick product={p.name} />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
