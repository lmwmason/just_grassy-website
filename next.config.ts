import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{source: "/engineering/extreme-fc", destination: "/engineering/extreme-environment-drone-firmware", permanent: true}];
  },
};

export default nextConfig;
