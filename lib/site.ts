// The name, the menu and the addresses. Everything else is in lib/data.ts.
// Every page loads this file. The other one can grow with each post and photo, so parts that run in the browser must not import from it.

export const SITE_URL = "https://shintaroasuzuki.vercel.app";
export const NAME = "Shintaro A. Suzuki";
export const HANDLE = "shintaro-szk";
export const TAGLINE = "AI | Cloud | Tech Community Leader";
export const LOCATION = "Cavite, Philippines";
export const TIMEZONE = "GMT+8";

export const GITHUB_URL = `https://github.com/${HANDLE}`;

export type IconName =
  | "about" | "posts" | "events" | "hackathons" | "highlights"
  | "projects" | "licenses" | "experience" | "education"
  | "links" | "linktree" | "linkedin" | "github" | "facebook" | "instagram";

export const HOME = "home"; // The top of the page

// `short` is the name in the bar of phones, where the label is too long.
export type Section = { id: string; label: string; short?: string; icon: IconName; intro: string };

// The menu, in order. The page shows its sections in the same order. The id is also the address: "about" is /about.
export const SECTIONS: Section[] = [
  { id: "about", label: "About", icon: "about", intro: "Who I am, and what I am working on." },
  { id: "posts", label: "Posts", icon: "posts", intro: "Notes on what I am building and learning." },
  { id: "events", label: "Events & Community", short: "Events", icon: "events", intro: "Conferences, workshops and meetups I took part in." },
  { id: "hackathons", label: "Hackathons", icon: "hackathons", intro: "What I built against the clock, and how it went." },
  { id: "highlights", label: "Highlights", icon: "highlights", intro: "A compilation of my past stories." },
  { id: "projects", label: "Projects", icon: "projects", intro: "What I have built so far, and the course work I keep in public." },
  { id: "licenses", label: "Licenses & Certifications", short: "Licenses", icon: "licenses", intro: "Certificates and test results." },
  { id: "experience", label: "Experience & Organizations", short: "Experience", icon: "experience", intro: "The teams I work with, and the groups I belong to." },
  { id: "education", label: "Education", icon: "education", intro: "Where I study, and what came out of it." },
];

// The last section. The contact button leads here, so it is not in the menu list.
export const LINKS_SECTION: Section = { id: "connect", label: "Let's connect", short: "Connect", icon: "links", intro: "Pick the place you like best. Each one opens in a new tab." };

// Every part of the page that has an address, from top to bottom.
export const PLACES = ["home", ...SECTIONS.map((s) => s.id), LINKS_SECTION.id];

export function getSection(id: string) {
  const section = [...SECTIONS, LINKS_SECTION].find((s) => s.id === id);
  if (!section) throw new Error(`No section called ${id}`);
  return section;
}
