import type { NextConfig } from "next";
import { wgslTurbopackRule } from "@vgpu/wgsl/next";

// Static export: `pnpm build` writes out/ (docs site + /r/*.json registry).
// GitHub Pages serves a project site under /<repo>: set NEXT_PUBLIC_BASE_PATH=/<repo>.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  // Don't let `next dev` write AGENTS.md into the repo.
  agentRules: false,
  experimental: { agentUpgrade: false },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      // EVA-UI post-processing (registry/evangelion/post) imports .wgsl shaders
      "*.wgsl": wgslTurbopackRule({ minify: true }),
    },
  },
};

export default nextConfig;
