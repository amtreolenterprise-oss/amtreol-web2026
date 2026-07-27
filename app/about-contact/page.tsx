import type { Metadata } from "next";
import { AboutContactClient } from "./AboutContactClient";

export const metadata: Metadata = {
  title: "About & Contact | Amtreol Enterprise",
  description:
    "About Amtreol Enterprise, why clients choose us, and how to start your custom quote."
};

export default function AboutContactPage() {
  return <AboutContactClient />;
}
