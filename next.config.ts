import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // English has no prefix: `/` and `/features` are served by `/en` and `/en/features` (one copy of every page, no duplicate under `/en`).
  // Files, `_next`, the sitemap and robots match before these rewrites; `ur` and `en` paths are left alone.
  redirects: async () => [{ source: "/en/:path*", destination: "/:path*", permanent: true }],
  rewrites: async () => [
    { source: "/", destination: "/en" },
    { source: "/:path((?!(?:ur|en)(?:/|$)).+)", destination: "/en/:path" },
  ],
};

export default nextConfig;
