"use client";

import Link from "next/link";
import { Reveal } from "./Reveal";
import { INDUSTRIES } from "@/lib/site";

export function IndustriesPreview() {
  const featuredIndustries = [
    INDUSTRIES.find(i => i.name === "Chemical"),
    INDUSTRIES.find(i => i.name === "Food Ingredients"),
    INDUSTRIES.find(i => i.name === "Warehouse & Logistics"),
    INDUSTRIES.find(i => i.name === "Water Bottle / Beverage"),
    INDUSTRIES.find(i => i.name === "Export Packaging")
  ].filter(Boolean);

  return (
    <section className="section industries-preview">
      <Reveal>
        <div className="section-header-center">
          <div className="eyebrow">Industries We Serve</div>
          <h2>Engineered for your industry.</h2>
          <p>
            Our packaging solutions are designed for specific material handling needs —
            from chemical powders to beverage bottles and export shipments.
          </p>
        </div>
      </Reveal>

      <div className="industries-grid">
        {featuredIndustries.map((industry, i) => (
          industry && (
            <Reveal key={industry.name} delay={i * 0.05}>
              <div className="industry-card">
                <div className="industry-icon">{getIndustryIcon(industry.name)}</div>
                <h3>{industry.name}</h3>
                <p>{industry.tagline}</p>
              </div>
            </Reveal>
          )
        ))}
      </div>

      <Reveal delay={0.2}>
        <div style={{ textAlign: "center", marginTop: 30 }}>
          <Link className="button" href="/industries">All Industries</Link>
        </div>
      </Reveal>
    </section>
  );
}

function getIndustryIcon(industryName: string) {
  const icons: Record<string, string> = {
    "Chemical": "🧪",
    "Food Ingredients": "🍲",
    "Warehouse & Logistics": "📦",
    "Water Bottle / Beverage": "💧",
    "Export Packaging": "✈️"
  };
  return icons[industryName] || "🏭";
}