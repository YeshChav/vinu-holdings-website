import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  outputFileTracingRoot: __dirname,
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  // Headers removed - not compatible with static export
  // Security headers can be configured via hosting provider (GitHub Pages, Vercel, etc.)
};

export default nextConfig;
