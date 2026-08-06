import type { Metadata } from "next";
import { ManufacturingQualityClient } from "./ManufacturingQualityClient";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { KEYWORDS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Manufacturing & Quality | ISO 9001:2015 Certified Packaging Manufacturer",
  description:
    "Inside Amtreol's quality-controlled manufacturing process — material selection, film formation, conversion, quality checks and dispatch documentation. ISO 9001:2015 certified with dispatch-wise Certificate of Analysis.",
  keywords: KEYWORDS,
  alternates: { canonical: "/manufacturing-quality" },
  openGraph: {
    title: "Manufacturing & Quality | Amtreol Enterprise",
    description:
      "Six controlled stages from raw material to final protection — ISO 9001:2015 certified quality management with documented traceability.",
    url: "/manufacturing-quality",
    type: "website"
  }
};

export default function ManufacturingQualityPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Manufacturing & Quality", path: "/manufacturing-quality" }])} />
      <ManufacturingQualityClient />
    </>
  );
}
