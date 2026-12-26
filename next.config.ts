import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ak-wealth-global.vercel.app",
      },
    ],
  },
};

export default nextConfig;
