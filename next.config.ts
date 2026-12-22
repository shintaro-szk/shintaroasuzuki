import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  // The sidebar footer sits in the default corner.
  devIndicators: { position: "bottom-right" },
};

export default nextConfig;
