"use client";

import Link from "next/link";
import { Reveal } from "./Reveal";

/** Final CTA Section - Premium conversion interface */
export function FinalCTA() {
  return (
    <section className="section final-cta">
      <Reveal>
        <div className="cta-container">
          <div className="eyebrow" style={{ justifyContent: "center" }}>Engineered Packaging Solutions</div>
          <h2>Precision Protection for Your Material</h2>
          <p>
            Share your application requirements and discover how our engineered packaging solutions can provide the optimal protection for your specific material, industry, and regulatory needs.
          </p>
          <div className="cta-buttons">
            <Link className="button primary" href="/about-contact#quote">
              Get Custom Solution →
            </Link>
            <Link className="button" href="/products">
              Explore Product Systems →
            </Link>
          </div>
        </div>

        {/* Premium quote form - simplified for conversion */}
        <div className="quote-form">
          <div style={{ textAlign: "center", marginBottom: "var(--s-4)" }}>
            <h4 style={{ fontSize: 14, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 8 }}>
              Quick Packaging Assessment
            </h4>
            <p style={{ fontSize: 14, color: "var(--muted)", margin: 0 }}>
              Share basic details and our team will recommend the optimal solution
            </p>
          </div>

          <div className="form-grid">
            <div className="field">
              <label>Material Type</label>
              <select>
                <option value="">Select your material type</option>
                <option value="powder">Powders & Granules</option>
                <option value="bottles">Bottles & Consumer Products</option>
                <option value="pallets">Pallets & Bulk Shipments</option>
                <option value="drums">Drums & Industrial Containers</option>
                <option value="custom">Specialized Application</option>
              </select>
            </div>

            <div className="field">
              <label>Industry</label>
              <select>
                <option value="">Select your industry</option>
                <option value="chemical">Chemical</option>
                <option value="pharma">Pharma Raw Material</option>
                <option value="food">Food Ingredients</option>
                <option value="agriculture">Agriculture / Agro</option>
                <option value="textile">Textile / Dye</option>
                <option value="logistics">Warehouse & Logistics</option>
                <option value="beverage">Water Bottle / Beverage</option>
                <option value="fmcg">FMCG</option>
                <option value="export">Export Packaging</option>
                <option value="engineering">Engineering / Industrial Goods</option>
              </select>
            </div>

            <div className="field full-width">
              <label>Your Requirements</label>
              <textarea placeholder="Briefly describe your packaging requirements, material characteristics, or specific challenges..." />
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center", marginTop: "var(--s-4)" }}>
            <Link className="button primary" href="/about-contact#quote" style={{ width: "100%", maxWidth: 320 }}>
              Request Custom Solution →
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}