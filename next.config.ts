import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  outputFileTracingRoot: __dirname,
  // Static export removed for Vercel compatibility
  // Vercel handles Next.js natively with full features
  // For GitHub Pages, use: npm run build && copy out/ to docs/
  images: { unoptimized: true },
  trailingSlash: true,
  // Security headers can be configured via Vercel dashboard or middleware
};

export default nextConfig;
