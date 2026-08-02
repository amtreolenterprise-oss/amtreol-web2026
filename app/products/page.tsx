import type { Metadata } from "next";
import { ProductsClient } from "./ProductsClient";
import { JsonLd, productListJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { PRODUCTS, KEYWORDS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products | Liner Bags, Stretch Film, Shrink Film & Custom Industrial Films",
  description:
    "Explore Amtreol's industrial packaging products — custom liner bags, gusset liner bags, stretch film, shrink film, liner tube and custom industrial films. Custom production from 50 kg per size with dispatch-wise COA.",
  keywords: KEYWORDS,
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Industrial Packaging Products | Amtreol Enterprise",
    description:
      "Liner bags, gusset liner bags, stretch film, shrink film, liner tube and custom industrial films — custom production from 50 kg per size.",
    url: "/products",
    type: "website"
  }
};

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={productListJsonLd(PRODUCTS)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }])} />
      <ProductsClient />
    </>
  );
}
