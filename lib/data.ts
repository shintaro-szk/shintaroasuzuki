// All text and links on the site live here.
// A value in [square brackets] is a blank that Shintaro still has to fill in.

export const NAME = "Shintaro A. Suzuki";
export const HANDLE = "shintaro-szk";
export const TAGLINE = "AI | Cloud | Tech Community Leader";
export const LOCATION = "Cavite, Philippines";
export const TIMEZONE = "GMT+8";

export const GITHUB_URL = `https://github.com/${HANDLE}`;

// The two lines of the LinkedIn banner. The second line is vermilion.
export const HEADLINE = {
  first: "Learning AI and cloud by building,",
  second: "and helping others do the same.",
};

export const INTRO =
  "I am an IT student who learns by making things: a 3D library game, an operating systems simulator, a voice career coach. I also plan training at AWS Student User Group Philippines, co-run Listo, and lead technology at AWS Student Builder Group - Celestia.";

export const DESCRIPTION =
  "Portfolio of Shintaro A. Suzuki: projects, writing and links on AI, cloud and tech community work.";

export type Tag = { label: string; tone: "petrol" | "charcoal" };

export const TAGS: Tag[] = [
  { label: "AI", tone: "petrol" },
  { label: "Cloud", tone: "petrol" },
  { label: "Tech Community Leader", tone: "charcoal" },
];

export const FACTS = [
  { value: "Regional Curriculum & Training Lead", label: "AWS Student User Group Philippines" },
  { value: "Co-Founder & COO", label: "Listo" },
  { value: "CTO", label: "AWS Student Builder Group - Celestia" },
];

export type IconName =
  | "about" | "services" | "blog" | "experience" | "education" | "licenses"
  | "projects" | "skills" | "recommendations" | "publications" | "honors"
  | "links" | "linktree" | "linkedin" | "github" | "facebook" | "instagram";

export type Section = { id: string; label: string; icon: IconName; intro: string };

// The menu, in order. The page shows its sections in the same order.
export const SECTIONS: Section[] = [
  { id: "about", label: "About", icon: "about", intro: "Who I am, and what I am working on." },
  { id: "services", label: "Services", icon: "services", intro: "What I can help you with." },
  { id: "blog", label: "Blog", icon: "blog", intro: "Notes on what I am building and learning." },
  { id: "experience", label: "Experience & Organizations", icon: "experience", intro: "The teams I work with, and the groups I belong to." },
  { id: "education", label: "Education", icon: "education", intro: "Where I study, and what came out of it." },
  { id: "licenses", label: "Licenses & Certifications", icon: "licenses", intro: "Certificates and test results." },
  { id: "projects", label: "Projects", icon: "projects", intro: "What I have built so far, and the course work I keep in public." },
  { id: "skills", label: "Skills", icon: "skills", intro: "What I work with, and where I used it." },
  { id: "recommendations", label: "Recommendations", icon: "recommendations", intro: "What people I worked with say." },
  { id: "publications", label: "Publications", icon: "publications", intro: "Research I took part in." },
  { id: "honors", label: "Honors & Awards", icon: "honors", intro: "Competitions and recognition." },
];

// The last section. The contact button leads here, so it is not in the menu list.
export const LINKS_SECTION: Section = { id: "links", label: "Let's connect", icon: "links", intro: "Pick the place you like best. Each one opens in a new tab." };

export function getSection(id: string) {
  const section = [...SECTIONS, LINKS_SECTION].find((s) => s.id === id);
  if (!section) throw new Error(`No section called ${id}`);
  return section;
}

export type ProjectStatus = "archived" | "in-progress";

export type Shot = { src: string; alt: string; width: number; height: number };

export type Project = {
  slug: string;
  group: "built" | "learning";
  title: string;
  summary: string;
  kind: string;
  credit: string;
  repo?: string;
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
    slug: "student-election-system",
    group: "built",
    title: "Student Election System",
    summary: "A prototype for running student elections in basic education",
    kind: "Research",
    credit: "St. Dominic College of Asia, Jan 2024 to May 2025",
    shots: [],
    overview: [
      "A prototype election system for basic education students at St. Dominic College of Asia. The study covers how it was developed and how it was evaluated.",
    ],
    features: [],
    builtWith: [{ category: "Languages", items: ["JavaScript", "HTML"] }],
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
  "I am Regional Curriculum & Training Lead at AWS Student User Group Philippines, Co-Founder and COO of Listo, and CTO of AWS Student Builder Group - Celestia. I am also an AWS Certified AI Practitioner.",
  "The other half is helping others do the same. Tech Library teaches IT topics through a game, and Deadlock Simulator shows a hard operating systems idea one step at a time.",
];

// Landscape files in public/about/. The page shows the profile photo until this has entries.
export const ABOUT_PHOTOS: Shot[] = [];

export type Role = {
  role: string;
  place: string;
  period: string;
  current: boolean;
  note: string;
  // Something that happened in the role, with a page that shows it.
  highlight?: { text: string; link: { label: string; href: string } };
  // An earlier role at the same place.
  before?: { role: string; period: string };
};

// Roles and dates are from LinkedIn.
export const EXPERIENCE: Role[] = [
  {
    role: "Regional Curriculum & Training Lead",
    place: "AWS Student User Group Philippines",
    period: "Jun 2026 to present",
    current: true,
    note: "[What you plan and teach, and who it is for]",
  },
  {
    role: "Co-Founder & Chief Operating Officer",
    place: "Listo",
    period: "Mar 2026 to present",
    current: true,
    note: "[What Listo does, and what you run]",
  },
  {
    role: "Chief Technology Officer",
    place: "AWS Student Builder Group - Celestia",
    period: "Feb 2026 to present",
    current: true,
    note: "[What you lead, and who it is for]",
    highlight: {
      text: "Ran the hands-on session on CloudFront and S3 at Celestial Supernova, the group's cloud event on 26 April 2026.",
      link: { label: "Event page", href: "https://luma.com/l99ijx2o" },
    },
    before: { role: "Club Member", period: "Nov 2025 to Feb 2026" },
  },
  {
    role: "DataCamp Scholar",
    place: "DataCamp",
    period: "Dec 2025 to present",
    current: true,
    note: "[What you are studying]",
  },
  {
    role: "Data & Machine Learning Cadet",
    place: "Google Developer Groups on Campus PUP",
    period: "Nov 2025 to Sep 2026",
    current: false,
    note: "[What you worked on]",
  },
];

export type Entry = { title: string; place: string; period: string; note?: string };

export const ORGANIZATIONS: Entry[] = [
  { title: "AWS Student User Group Philippines", place: "Regional Curriculum & Training Lead", period: "Jun 2026 to present" },
  { title: "Student Council - Commission on Election, PUPPQ", place: "Secretary", period: "Jun 2026 to present" },
];

export const EDUCATION: (Entry & { related: { label: string; href: string }[] })[] = [
  {
    title: "Polytechnic University of the Philippines",
    place: "Bachelor of Science in Information Technology",
    period: "[years]",
    related: [
      { label: "Tech Library", href: "/projects/tech-lib" },
      { label: "Deadlock Simulator", href: "/projects/deadlock-simulator" },
      { label: "BSIT First Year", href: "/projects/bsit-first-year" },
    ],
  },
  {
    title: "St. Dominic College of Asia",
    place: "[Level or strand]",
    period: "[years]",
    related: [
      { label: "Student Election System", href: "/projects/student-election-system" },
      { label: "The published study", href: "#publications" },
    ],
  },
];

export const LICENSES: Entry[] = [
  { title: "AWS Certified AI Practitioner", place: "Amazon Web Services", period: "[date]" },
  { title: "Microsoft Office Specialist: Associate (Office 365 and Office 2019)", place: "Certiport, a Pearson VUE business", period: "Nov 2024" },
  { title: "Programming for Beginners Using Python", place: "Department of Information and Communications Technology, Philippines", period: "Mar 2024" },
];

export const TEST_SCORES: Entry[] = [
  { title: "Test of English for International Communication (TOEIC)", place: "[score]", period: "May 2025" },
  { title: "Microsoft Office Specialist: Excel (Microsoft 365 Apps)", place: "[score]", period: "Nov 2024" },
];

export type Skill = {
  name: string;
  // The start of the name in a project's builtWith list, when it differs from the name.
  as?: string;
};

// From the GitHub profile and the projects above.
export const SKILLS: { group: string; items: Skill[] }[] = [
  { group: "Languages", items: [{ name: "TypeScript" }, { name: "JavaScript" }, { name: "Python" }, { name: "Java" }, { name: "C#" }, { name: "HTML" }, { name: "CSS" }] },
  { group: "Web", items: [{ name: "React" }, { name: "Next.js" }, { name: "Node.js" }, { name: "Tailwind CSS" }] },
  { group: "Cloud and platforms", items: [{ name: "AWS" }, { name: ".NET" }, { name: "Unity" }] },
  { group: "Tools", items: [{ name: "Git" }, { name: "GitHub" }, { name: "npm" }, { name: "VS Code" }, { name: "PyCharm" }, { name: "Eclipse" }, { name: "Photoshop" }, { name: "Notion" }] },
  { group: "Learning now", items: [{ name: "C++" }, { name: "Linux" }] },
];

// "React" matches "React" and "React 19", not "React Speech Recognition".
export function projectsUsing({ name, as = name }: Skill) {
  const used = (item: string) => item === as || (item.startsWith(`${as} `) && /^[\d.]+$/.test(item.slice(as.length + 1)));
  return PROJECTS.filter((p) => p.builtWith.some((g) => g.items.some(used)));
}

export const SERVICES = Array.from({ length: 3 }, () => ({
  title: "[Service name]",
  note: "[What you do, who it is for, and what they get]",
}));

export const RECOMMENDATIONS = Array.from({ length: 2 }, () => ({
  quote: "[What they said about working with you]",
  name: "[Name]",
  role: "[Their role, and how you worked together]",
}));

export const PUBLICATIONS = [
  {
    title: "Developing a Student Election System for Basic Education Students at St. Dominic College of Asia",
    place: "St. Dominic College of Asia",
    period: "Apr 2025",
    summary: "The study developed a student election system prototype and evaluated it.",
    link: "[Link to the paper]",
    project: "student-election-system",
  },
];

export const HONORS: Entry[] = [
  { title: "DevCamp Champion", place: "[Organizer]", period: "[date]", note: "[What you built, and with whom]" },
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

export type SocialLink = { label: string; handle: string; href: string; icon: IconName };

// The first one gets the large tile.
export const LINKS: SocialLink[] = [
  { label: "Linktree", handle: "shintaro.szk", href: "https://linktr.ee/shintaro.szk", icon: "linktree" },
  { label: "LinkedIn", handle: "shintaro-szk", href: "https://www.linkedin.com/in/shintaro-szk", icon: "linkedin" },
  { label: "GitHub", handle: HANDLE, href: GITHUB_URL, icon: "github" },
  { label: "Facebook", handle: "shintaro.szk", href: "https://www.facebook.com/shintaro.szk", icon: "facebook" },
  { label: "Instagram", handle: "shintaro.szk", href: "https://instagram.com/shintaro.szk", icon: "instagram" },
];
