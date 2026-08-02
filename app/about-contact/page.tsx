import type { Metadata } from "next";
import { AboutContactClient } from "./AboutContactClient";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { KEYWORDS } from "@/lib/site";

export const metadata: Metadata = {
  title: "About & Contact | ISO 9001:2015 Certified Packaging Manufacturer",
  description:
    "About Amtreol Enterprise — ISO 9001:2015 certified manufacturer of industrial packaging films in Gujarat, India. Contact us for custom liner bags, stretch film and more. WhatsApp, call or email directly.",
  keywords: KEYWORDS,
  alternates: { canonical: "/about-contact" },
  openGraph: {
    title: "About & Contact | Amtreol Enterprise",
    description:
      "Why clients choose Amtreol, our certifications, and direct contact options for custom industrial packaging requirements.",
    url: "/about-contact",
    type: "website"
  }
};

export default function AboutContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About & Contact", path: "/about-contact" }])} />
      <AboutContactClient />
    </>
  );
}
