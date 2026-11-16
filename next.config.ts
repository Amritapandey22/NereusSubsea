import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The floating dev-tools badge would sit on top of the site's own UI while developing.
  devIndicators: false,
};

export default nextConfig;
