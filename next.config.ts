import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: false,
  partialPrefetching: false,
  reactCompiler: true,
  // Destination photos are user-supplied URLs (Unsplash, etc.), so the image
  // optimizer has to be allowed to fetch any http(s) host. Omitting pathname
  // and search leaves both unrestricted, which the `?w=1200` query strings
  // on the stored URLs require.
  images: {
    remotePatterns: [
      { protocol: "http", hostname: "**" },
      { protocol: "https", hostname: "**" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
