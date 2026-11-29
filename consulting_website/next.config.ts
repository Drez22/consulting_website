import type { NextConfig } from "next";

// Protected resource pages and the token exchange must never be cached by a CDN
// or browser, indexed by search engines, or leak a URL through the Referer header.
const privateHeaders = [
  { key: "Cache-Control", value: "private, no-store, max-age=0, must-revalidate" },
  { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
  { key: "Referrer-Policy", value: "no-referrer" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      { source: "/ai-outside-the-9-to-5/:resource/toolkit", headers: privateHeaders },
      { source: "/resources/access", headers: privateHeaders },
      { source: "/api/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
    ];
  },
  async redirects() {
    return [
      {
        source: "/consulting",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
