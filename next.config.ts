import type { NextConfig } from "next";

const DAY = 24 * 60 * 60;

const nextConfig: NextConfig = {
  agentRules: false,
  // The page shows copies in the size of the screen, made from the originals in public/. Vercel makes 5,000 of them a month for free,
  // so there are few widths, and each copy stays for a month. The viewer shows the original itself (see components/lightbox.tsx).
  images: {
    qualities: [90],
    imageSizes: [128, 256, 384],
    deviceSizes: [640, 828, 1080, 1200, 1600, 2080],
    minimumCacheTTL: 31 * DAY,
  },
  // The sidebar footer sits in the default corner.
  devIndicators: { position: "bottom-right" },
  // Addresses from before. The ones with a "#" are in app/layout.tsx, because a "#" never reaches the server.
  redirects: async () => [
    { source: "/blog", destination: "/posts", permanent: false },
    { source: "/links", destination: "/connect", permanent: false },
  ],
};

export default nextConfig;
