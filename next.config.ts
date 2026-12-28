import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone, public pages. Avoid inheriting the trading app's layout or scripts.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/accounting-hub", destination: "/hub-assets/index.html" },
        { source: "/accounting-hub/download", destination: "/hub-assets/download.html" },
        { source: "/portfolio/accounting-hub", destination: "/hub-assets/case.html" },
      ],
    };
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
