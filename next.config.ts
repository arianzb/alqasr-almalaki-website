import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dynamic locale hrefs are built as template strings; typed routes would
  // reject them. Keep route typing off for the i18n routing scheme.
  typedRoutes: false,
};

export default nextConfig;
