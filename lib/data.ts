// All text and links on the site live here.
// A value in [square brackets] is a blank that Shintaro still has to fill in.

export const NAME = "Shintaro A. Suzuki";
export const HANDLE = "shintaro-szk";
export const TAGLINE = "AI | Cloud | Tech Community Leader";
export const LOCATION = "Cavite, Philippines";
export const TIMEZONE = "GMT+8";
export const EMAIL = "shintaroasuzuki@gmail.com";

export const GITHUB_URL = `https://github.com/${HANDLE}`;

// The two lines of the LinkedIn banner. The second line is vermilion.
export const HEADLINE = {
  first: "Learning AI and cloud by building,",
  second: "and helping others do the same.",
};

export const INTRO =
  "I am an IT student who learns by making things: a 3D library game, an operating systems simulator, a voice career coach. I also co-run Listo and lead technology at AWS Celestia.";

export const DESCRIPTION =
  "Portfolio of Shintaro A. Suzuki: projects, writing and links on AI, cloud and tech community work.";

export type Tag = { label: string; tone: "petrol" | "charcoal" };

export const TAGS: Tag[] = [
  { label: "AI", tone: "petrol" },
  { label: "Cloud", tone: "petrol" },
  { label: "Tech Community Leader", tone: "charcoal" },
];

export const FACTS = [
  { value: "Co-Founder & COO", label: "Listo" },
  { value: "CTO", label: "AWS Celestia" },
  { value: "AI Practitioner", label: "AWS Certified" },
];

export type ProjectStatus = "archived" | "in-progress";

export type Shot = { src: string; alt: string; width: number; height: number };

export type Project = {
  slug: string;
  group: "built" | "learning";
  title: string;
  summary: string;
  kind: string;
  credit: string;
  repo: string;
  status?: ProjectStatus;
  shots: Shot[];
  overview: string[];
  features: string[];
  builtWith: { category: string; items: string[] }[];
};

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  archived: "Archived",
  "in-progress": "In progress",
};

const techLibShot = (file: string, alt: string): Shot => ({
  src: `/projects/tech-lib/${file}.png`,
  alt,
  width: 1280,
  height: 720,
});

const deadlockShot = (file: string, alt: string, width: number, height: number): Shot => ({
  src: `/projects/deadlock-simulator/${file}.png`,
  alt,
  width,
  height,
});

export const PROJECTS: Project[] = [
  {
    slug: "tech-lib",
    group: "built",
    title: "Tech Library",
    summary: "A first-person game where you run an IT library and learn IT topics",
    kind: "Game",
    credit: "Group project by a team of six",
    repo: "https://github.com/shintaro-szk/tech-lib",
    shots: [
      techLibShot("library", "The librarian's desk, with a patron asking how computers measure data"),
      techLibShot("question", "A patron's follow-up question with a choice of answers"),
      techLibShot("shop", "The Library Shop with upgrades for the room"),
      techLibShot("journal", "The journal that collects every learned topic"),
    ],
    overview: [
      "You are the librarian of an IT library. Patrons walk to your desk and ask about an IT topic. You search the catalog, find the right book and hand it over. Then the patron asks a follow-up question, and a short explanation follows.",
      "We made it for a second-year programming course. It runs on Windows and on the web.",
    ],
    features: [
      "60 IT topics in 6 categories, each with a book, a question and an explanation",
      "14 regular patrons who keep the same name, role and look",
      "A catalog computer with word search, and a journal of learned topics",
      "Points, coins, 6 librarian ranks and 16 badges",
      "Keyboard, mouse and touch controls",
    ],
    builtWith: [
      { category: "Engine", items: ["Unity 6000.3", "URP 17.3"] },
      { category: "Language", items: ["C#"] },
      { category: "Web hosting", items: ["Vercel"] },
    ],
  },
  {
    slug: "deadlock-simulator",
    group: "built",
    title: "Deadlock Simulator",
    summary: "See how operating systems get stuck, and how they get out",
    kind: "Web app",
    credit: "Personal project",
    repo: "https://github.com/shintaro-szk/deadlock-simulator",
    shots: [
      deadlockShot("overview", "Chapter 1: three processes in a circular wait on the allocation graph", 1440, 900),
      deadlockShot("avoidance", "Chapter 5: the Banker's Algorithm denies an unsafe request", 1130, 1520),
      deadlockShot("detection", "Chapter 6: detection finds the cycle in both graphs", 1130, 2130),
      deadlockShot("recovery", "Chapter 7: choosing which deadlocked process to stop", 1130, 1760),
    ],
    overview: [
      "A teaching tool for deadlocks in operating systems. Nine chapters follow the theory, and seven of them have a live simulation that you can step through.",
      "I built it for a second-year operating systems course and used it in our group presentation.",
    ],
    features: [
      "A simulation engine that runs process scripts step by step",
      "Prevention, avoidance with the Banker's Algorithm, detection and recovery",
      "A Resource Allocation Graph and a Wait-for Graph that update as you step",
      "Step back, play, pause and four speeds, with keyboard shortcuts",
      "Works without an internet connection",
    ],
    builtWith: [
      { category: "Frontend", items: ["React 18", "TypeScript", "Tailwind CSS"] },
      { category: "Tooling", items: ["Vite", "Vitest", "ESLint"] },
    ],
  },
  {
    slug: "career-coach-ai",
    group: "built",
    title: "Career Coach AI",
    summary: "Talk through your career plans and get a roadmap back",
    kind: "AI agent",
    credit: "Proof of concept for the AIC Internal Competition 2026-2027",
    repo: "https://github.com/shintaro-szk/career-coach-ai",
    status: "archived",
    shots: [],
    overview: [
      "A voice-first career coach. You speak with it, it looks at your profile, and it writes a career roadmap with specific steps.",
      "I built it as a proof of concept for an agentic AI competition. It is now archived as an independent build.",
    ],
    features: [
      "Voice in and voice out",
      "English, Mandarin, Hindi and Spanish",
      "Roadmaps with action steps, a timeline and resources",
    ],
    builtWith: [
      { category: "Frontend", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"] },
      { category: "AI and voice", items: ["OpenAI API", "ElevenLabs", "React Speech Recognition"] },
      { category: "Data", items: ["MongoDB", "Mongoose"] },
    ],
  },
  {
    slug: "foundational-csharp",
    group: "learning",
    title: "Foundational C#",
    summary: "Exercises and notes from the freeCodeCamp and Microsoft course",
    kind: "Course",
    credit: "Personal study",
    repo: "https://github.com/shintaro-szk/foundational-csharp",
    status: "in-progress",
    shots: [],
    overview: [
      "My progress through the Foundational C# with Microsoft Certification course, kept in public: exercises, notes, challenges and small projects.",
    ],
    features: [],
    builtWith: [{ category: "Language", items: ["C#"] }],
  },
  {
    slug: "bsit-first-year",
    group: "learning",
    title: "BSIT First Year",
    summary: "Course notes and activities from my first year of IT",
    kind: "Notes",
    credit: "Personal study",
    repo: "https://github.com/shintaro-szk/bsit-first-year",
    shots: [],
    overview: [
      "Notes, activities and references from the first year of my Bachelor of Science in Information Technology, sorted by course.",
      "It covers Introduction to Computing, Computer Programming 1 and 2, and Discrete Structures 1.",
    ],
    features: [],
    builtWith: [],
  },
];

export const BUILT = PROJECTS.filter((p) => p.group === "built");
export const LEARNING = PROJECTS.filter((p) => p.group === "learning");

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export const ABOUT = [
  "I am Shintaro, an IT student from Cavite, Philippines. I am learning AI and cloud by building things with them.",
  "I am Co-Founder and COO of Listo, and CTO of AWS Celestia. I am also an AWS Certified AI Practitioner.",
  "The other half is helping others do the same. Tech Library teaches IT topics through a game, and Deadlock Simulator shows a hard operating systems idea one step at a time.",
];

// Portrait or landscape files in public/about/. The page shows a blank frame until this has entries.
export const ABOUT_PHOTOS: Shot[] = [];

export type Role = { role: string; place: string; period: string; note: string };

export const EXPERIENCE: Role[] = [
  { role: "Co-Founder & COO", place: "Listo", period: "[dates]", note: "[What Listo does, and what you run]" },
  { role: "CTO", place: "AWS Celestia", period: "[dates]", note: "[What you lead, and who it is for]" },
];

export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string; // YYYY-MM-DD
  sections: { heading?: string; paragraphs: string[]; bullets?: string[] }[];
};

export const POSTS: Post[] = [];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}

export type IconName = "linkedin" | "github" | "facebook" | "instagram" | "mail";

export type LinkItem = { label: string; detail: string; href: string; icon: IconName };

export const WORK_LINKS: LinkItem[] = [
  { label: "LinkedIn", detail: "in/shintaro-szk", href: "https://www.linkedin.com/in/shintaro-szk", icon: "linkedin" },
  { label: "GitHub", detail: "shintaro-szk", href: GITHUB_URL, icon: "github" },
];

export const SOCIAL_LINKS: LinkItem[] = [
  { label: "Facebook", detail: "shintaro.szk", href: "https://www.facebook.com/shintaro.szk", icon: "facebook" },
  { label: "Instagram", detail: "shintaro.szk", href: "https://instagram.com/shintaro.szk", icon: "instagram" },
];
