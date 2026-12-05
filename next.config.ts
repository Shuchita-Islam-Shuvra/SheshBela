import type { NextConfig } from "next";

// Round 1 (Aethermind 2026, rulebook 3.2 & 5.3): static frontend mockup only.
// `output: "export"` builds plain HTML/CSS/JS into /out — there is no server,
// no API route and no database. Cache Components and Partial Prefetching are
// turned off because static export does not support them.
const nextConfig: NextConfig = {
  output: "export",
  // Dev-only badge: keep it off the sidebar's "Reset demo" link.
  devIndicators: { position: "bottom-right" },
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
