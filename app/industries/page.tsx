import type { Metadata } from "next";
import { IndustriesClient } from "./IndustriesClient";

export const metadata: Metadata = {
  title: "Industries We Serve | Amtreol Enterprise",
  description:
    "Chemical, pharma, food, agriculture, textile, logistics, beverage, FMCG, export and engineering — packaging that understands industry."
};

export default function IndustriesPage() {
  return <IndustriesClient />;
}
