import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Target modern browsers only to reduce polyfills
  experimental: {
    optimizeCss: true,
  },
  // Compiler options for smaller bundles
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // Optimize images
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
