import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TazaAI",
    short_name: "TazaAI",
    description: "Plan the bake. Price the leftovers. Rescue the rest.",
    start_url: "/demo/",
    display: "standalone",
    background_color: "#fbf7f0",
    theme_color: "#0f6f4c",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
