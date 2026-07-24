import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async headers() {
    return [
      {
        source: "/agent/(.*)", // Adjust route as needed
        headers: [
          {
            key: "X-Frame-Options",
            value: "ALLOWALL" // or remove this header completely
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors *;" // allow all; adjust for security to specific domains if needed
          }
        ]
      }
    ]
  },
  eslint:{
    ignoreDuringBuilds:true
  }
};

export default nextConfig;
