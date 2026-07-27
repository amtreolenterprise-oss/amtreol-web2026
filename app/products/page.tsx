import type { Metadata } from "next";
import { ProductsClient } from "./ProductsClient";

export const metadata: Metadata = {
  title: "Products | Amtreol Enterprise",
  description:
    "Liner bags, gusset liner bags, stretch film, shrink film, liner tube and custom industrial films — custom production from 50 kg each size."
};

export default function ProductsPage() {
  return <ProductsClient />;
}
