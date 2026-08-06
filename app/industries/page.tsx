import type { Metadata } from "next";
import { IndustriesClient } from "./IndustriesClient";
import { JsonLd, industryListJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { INDUSTRIES, KEYWORDS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industries We Serve | Packaging for Chemical, Pharma, Food, Beverage & More",
  description:
    "Amtreol Enterprise serves chemical, pharma, food ingredients, agriculture, textile, warehouse & logistics, beverage, FMCG, export packaging and engineering industries with application-based industrial packaging films and liners.",
  keywords: KEYWORDS,
  alternates: { canonical: "/industries" },
  openGraph: {
    title: "Industries We Serve | Amtreol Enterprise",
    description:
      "Application-based packaging solutions for chemical, pharma, food, agriculture, textile, logistics, beverage, FMCG, export and engineering industries.",
    url: "/industries",
    type: "website"
  }
};

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={industryListJsonLd(INDUSTRIES)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }])} />
      <IndustriesClient />
    </>
  );
}
