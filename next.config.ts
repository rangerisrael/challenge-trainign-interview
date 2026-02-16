import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    cacheLife: {
      default: {
        stale: 300,
        revalidate: 60,
        expire: 3600,
      },
    },
  },
};

export default nextConfig;
