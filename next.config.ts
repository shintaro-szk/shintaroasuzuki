import type { NextConfig } from "next";
import { LINKS_SECTION, SECTIONS } from "./lib/data";

const nextConfig: NextConfig = {
  agentRules: false,
  // The sidebar footer sits in the default corner.
  devIndicators: { position: "bottom-right" },
  // Every section used to be a page of its own. The old addresses lead to the section. Posts was called Blog.
  redirects: async () => [
    ...[...SECTIONS, LINKS_SECTION].map(({ id }) => ({ source: `/${id}`, destination: `/#${id}`, permanent: false })),
    { source: "/blog", destination: "/#posts", permanent: false },
  ],
};

export default nextConfig;
