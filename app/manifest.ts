import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Amtreol",
    description: "Amtreol Enterprise — engineered industrial packaging films and liner bags.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f7f8",
    theme_color: "#5a3d8e",
    icons: []
  };
}
