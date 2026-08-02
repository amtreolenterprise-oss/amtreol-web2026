import type { Metadata } from "next";
import { COMPANY, CONTACT, KEYWORDS } from "./site";

export const SITE_URL = "https://amtreol-web2026.vercel.app"; // ← production URL yahan set karo
export const SITE_NAME = "Amtreol Enterprise";
export const DEFAULT_TITLE =
  "Amtreol Enterprise | Liner Bag, Stretch Film & Industrial Packaging Manufacturer in Gujarat, India";
export const DEFAULT_DESCRIPTION =
  "ISO 9001:2015 certified manufacturer of custom liner bags, gusset liner bags, stretch film, shrink film, liner tube and custom industrial films in Gujarat, India. Custom production from 50 kg per size with dispatch-wise COA.";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`
  },
  description: DEFAULT_DESCRIPTION,
  keywords: KEYWORDS,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" }
  }
};

/* ===================== JSON-LD structured data ===================== */

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    url: SITE_URL,
    description: COMPANY.description,
    foundingDate: COMPANY.founded,
    email: CONTACT.email,
    telephone: CONTACT.phone,
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
      addressRegion: "Gujarat",
      addressLocality: CONTACT.location
    },
    areaServed: "Worldwide",
    knowsAbout: KEYWORDS,
    slogan: COMPANY.tagline,
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: COMPANY.iso.standard
    },
    makesOffer: ["Liner Bags", "Gusset Liner Bags", "Stretch Film", "Shrink Film", "Liner Tube", "Custom Industrial Films"]
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    inLanguage: "en"
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer }
    }))
  };
}

export function productListJsonLd(products: { id: string; name: string; description: string; tagline: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Industrial Packaging Products",
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.name,
        description: p.description,
        slogan: p.tagline,
        brand: { "@type": "Brand", name: COMPANY.name },
        manufacturer: { "@type": "Organization", name: COMPANY.name, url: SITE_URL },
        url: `${SITE_URL}/products#${p.id}`
      }
    }))
  };
}

export function industryListJsonLd(industries: { name: string; description: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Industries We Serve",
    numberOfItems: industries.length,
    itemListElement: industries.map((ind, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Thing", name: ind.name, description: ind.description }
    }))
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`
    }))
  };
}

/** Render helper for embedding JSON-LD in a page (server component). */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
