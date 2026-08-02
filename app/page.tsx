import type { Metadata } from "next";
import { HomeClient } from "./HomeClient";
import { defaultMetadata, JsonLd, faqJsonLd } from "@/lib/seo";
import { FAQS } from "@/lib/site";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: {
    default: "Amtreol Enterprise | Liner Bag, Stretch Film & Industrial Packaging Manufacturer in Gujarat, India",
    template: `%s | Amtreol Enterprise`
  },
  alternates: { canonical: "/" }
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd(FAQS)} />
      <HomeClient />
    </>
  );
}
