import type { NextConfig } from "next";

// Set PAGES_BASE_PATH (for example "/star-water-deck") when hosting under a sub-path such as GitHub Pages.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SINGLE_FILE: process.env.SINGLE_FILE ?? "",
  },
  devIndicators: false,
  // Keep Next from writing its own AGENTS.md; the team rules live in CLAUDE.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: { unoptimized: true },
};

export default nextConfig;
