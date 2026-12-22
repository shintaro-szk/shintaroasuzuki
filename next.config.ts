import type { NextConfig } from "next";
import { LINKTREE_URL } from "./lib/data";

const nextConfig: NextConfig = {
  agentRules: false,
  // The sidebar footer sits in the default corner.
  devIndicators: { position: "bottom-right" },
  // The old Links page. Linktree took its place.
  redirects: async () => [{ source: "/links", destination: LINKTREE_URL, permanent: false }],
};

export default nextConfig;
