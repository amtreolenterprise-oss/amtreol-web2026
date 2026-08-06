import type { Metadata } from "next";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Loader } from "@/components/Loader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TechnicalJourneyNavigator } from "@/components/TechnicalJourneyNavigator";
import { PremiumStickyCTA } from "@/components/PremiumStickyCTA";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { RouteTransitionProvider } from "@/lib/motion/RouteTransition";
import { defaultMetadata, organizationJsonLd, websiteJsonLd } from "@/lib/seo";

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {/* Font CDN warm-up — reduces render-blocking font latency (React 19
            hoists these into <head>). Fonts themselves still load via the
            @import in globals.css. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <SmoothScroll />
        <TechnicalJourneyNavigator />
        <Loader />
        <Nav />
        <RouteTransitionProvider>
          <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </RouteTransitionProvider>
        <Footer />
        <PremiumStickyCTA />
        <WhatsAppFloat />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
      </body>
    </html>
  );
}
