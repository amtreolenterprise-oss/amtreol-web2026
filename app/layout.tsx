import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Loader } from "@/components/Loader";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Amtreol Enterprise | Beyond Bags. Engineered Industrial Protection.",
  description:
    "Premium industrial packaging manufacturer — custom liner bags, gusset liner bags, stretch film, shrink film, liner tube and custom industrial films. Custom production from 50 kg each size.",
  keywords: [
    "liner bags",
    "gusset liner bags",
    "stretch film",
    "shrink film",
    "liner tube",
    "industrial packaging",
    "Amtreol Enterprise"
  ]
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        <Loader />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
