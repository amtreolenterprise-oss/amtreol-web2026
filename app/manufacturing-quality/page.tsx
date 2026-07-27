import type { Metadata } from "next";
import { ManufacturingQualityClient } from "./ManufacturingQualityClient";

export const metadata: Metadata = {
  title: "Manufacturing & Quality | Amtreol Enterprise",
  description:
    "From raw material to final protection — process flow, quality dashboard, documentation and COA you can trust."
};

export default function ManufacturingQualityPage() {
  return <ManufacturingQualityClient />;
}
