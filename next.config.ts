import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  /* config options here */
  images: {
    domains: [
      "utfs.io",
      "localhost",
      "nr50oqfjtq.ufs.sh"
    ]
  }
};

export default nextConfig;
