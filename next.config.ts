import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The PRD (§7.3) uses a plain static/dynamic rendering model, not Partial
  // Prerendering, so the experimental Cache Components flags from the scaffold
  // are disabled. Security headers and image config are added in T15.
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
