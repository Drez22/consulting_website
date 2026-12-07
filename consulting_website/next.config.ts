import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { qualities: [75, 90] },
  async redirects() {
    return [
      { source: "/consulting", destination: "/", permanent: true },
      // Earlier routes, kept working after the 2027 restructure.
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/events", destination: "/insights#speaking", permanent: true },
    ];
  },
};

export default nextConfig;
