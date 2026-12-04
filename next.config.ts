import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Avatar and QR images are hosted on the user's CDN (plain http).
    // next/image is not currently used for them (plain <img> with
    // onError fallback is used instead), but the pattern is declared
    // so a future switch to next/image works without a config change.
    remotePatterns: [
      {
        protocol: "http",
        hostname: "cdn.thazh.site",
        pathname: "/pr5/**",
      },
    ],
  },
};

export default nextConfig;
