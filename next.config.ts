import type { NextConfig } from "next";

import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // The stylesheet is about 4 KB, so it goes in each page's head instead of
  // holding up the first paint as a separate request
  experimental: {
    inlineCss: true,
  },
  output: "export",
  pageExtensions: ["ts", "tsx", "mdx"],
  poweredByHeader: false,
  reactStrictMode: true,
  typedRoutes: true,
};

const withMDX = createMDX();

export default withMDX(nextConfig);
