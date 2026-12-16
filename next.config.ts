import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/drinks",
        destination: "/menu?tab=bar",
        permanent: true,
      },
      {
        source: "/tasting",
        destination: "/",
        permanent: false,
      },
    ];
  },
  images: {
        unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "img.evbuc.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
