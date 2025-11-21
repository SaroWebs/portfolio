/* eslint-disable @typescript-eslint/no-require-imports */
// Temporarily removed PWA to fix Turbopack conflict
// const withPWA = require("next-pwa")({
//   dest: "public",
//   register: true,
//   skipWaiting: true,
//   disable: process.env.NODE_ENV === "development",
//   sw: "service-worker.js",
// });

const nextConfig = {
  reactStrictMode: true,
  experimental: {
    turbopack: {},
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "github.com",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

// module.exports = withPWA(nextConfig);
module.exports = nextConfig;

