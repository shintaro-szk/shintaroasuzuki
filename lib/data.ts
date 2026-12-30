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

export const INTRO = "[Short introduction: who you are, and what you are working on]";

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
  | "about" | "posts" | "events" | "hackathons" | "highlights"
  | "projects" | "licenses" | "experience" | "education"
  | "links" | "linktree" | "linkedin" | "github" | "facebook" | "instagram";

export type Section = { id: string; label: string; icon: IconName; intro: string };

// The menu, in order. The page shows its sections in the same order.
export const SECTIONS: Section[] = [
  { id: "about", label: "About", icon: "about", intro: "Who I am, and what I am working on." },
  { id: "posts", label: "Posts", icon: "posts", intro: "Notes on what I am building and learning." },
  { id: "events", label: "Events & Community", icon: "events", intro: "Conferences, workshops and meetups I took part in." },
  { id: "hackathons", label: "Hackathons", icon: "hackathons", intro: "What I built against the clock, and how it went." },
  { id: "highlights", label: "Highlights (Stories)", icon: "highlights", intro: "A compilation of my past stories." },
  { id: "projects", label: "Projects", icon: "projects", intro: "What I have built so far, and the course work I keep in public." },
  { id: "licenses", label: "Licenses & Certifications", icon: "licenses", intro: "Certificates and test results." },
  { id: "experience", label: "Experience & Organizations", icon: "experience", intro: "The teams I work with, and the groups I belong to." },
  { id: "education", label: "Education", icon: "education", intro: "Where I study, and what came out of it." },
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
  "[Who you are, and where you are from]",
  "[What you do now: your roles and certificates]",
  "[What you care about, and what comes next]",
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

export type CommunityEvent = { title: string; photos: Shot[] };

// Newest first. The files of an event lie in public/events/, and its first photo is the cover.
// An event without photos shows a piece of the banner.
export const EVENTS: CommunityEvent[] = [
  { title: "Café Notion Philippines", photos: [] },
  { title: "AI & Blockchain Talks", photos: [] },
  { title: "Successors' Bootcamp 2026", photos: [] },
  { title: "bossROD Community Meetup 2026", photos: [] },
  { title: "AWS Student Community Day Mega Manila 2026", photos: [] },
  { title: "AWS Community Day Philippines 2026", photos: [] },
  { title: "DLSU Hackercup 2026", photos: [] },
  { title: "eGovHackathon 2026: Collaborative Solutions for a Better Philippines", photos: [] },
  { title: "Good To Live Podcast Appearance", photos: [] },
  { title: "Skill Builder Execution Workshop", photos: [] },
  { title: "Celestial Effervescence: Serverless APIs with Lambda + API Gateway", photos: [] },
  { title: "ACM TechSprint 2026: Asteria", photos: [] },
  { title: "Café Cursor Manila", photos: [] },
  { title: "Cursor Manila: Hack Sprint", photos: [] },
  { title: "CodeKada: The Online Hackathon", photos: [] },
  { title: "Celestial Supernova: Website Delivery with CloudFront", photos: [] },
  { title: "OpenClaw Meetup Manila", photos: [] },
  { title: "HERmazing Race: Run the World", photos: [] },
  { title: "Breaking In, Building Forward", photos: [] },
  { title: "Beyond the Clouds: The Future of Cloud Careers", photos: [] },
  { title: "Alibaba Cloud Office Visitation", photos: [] },
  { title: "Developer Camp Manila 2026", photos: [] },
  { title: "Qwen Meetup Manila #1", photos: [] },
  { title: "EmpowHER: Sketching Visions, Building Futures", photos: [] },
  { title: "Kiro Night Workshop", photos: [] },
  { title: "TaskCraft — Building Your First To-Do App", photos: [] },
  { title: "Panpan's Treasure Map: Finding The Best Amazon Web Services", photos: [] },
  { title: "AWS Student Community Day - Southfest", photos: [] },
  { title: "Celestial AWS Workshop", photos: [] },
  { title: "Voices of Balance", photos: [] },
  { title: "AWS Innovation Cup 2025", photos: [] },
  { title: "Meet Magento PH 2025: Adobe Commerce and Magento Open Source Conference", photos: [] },
];

// Newest first
export const HACKATHONS: Entry[] = [
  "DLSU Hackercup 2026",
  "eGovHackathon 2026: Collaborative Solutions for a Better Philippines",
  "ACM TechSprint 2026: Asteria",
  "Cursor Manila: Hack Sprint",
  "CodeKada: The Online Hackathon",
  "Developer Camp Manila 2026",
  "AWS Innovation Cup 2025",
].map((title) => ({ title, place: "[Your result]", period: "[date]", note: "[What you built, and with whom]" }));

const story = (file: string, alt: string, width = 1080, height = 1920): Shot => ({ src: `/highlights/${file}`, alt, width, height });

// Newest first, in the order of the numbers. The files lie in public/highlights/, all of them in 9:16.
// 29, 32, 33 and 36 were videos of one still picture.
export const HIGHLIGHTS: Shot[] = [
  story("39.jpg", "My post about Café Notion Philippines: five casual hours of coffee and open tables, with photos of the group.", 1152, 2048),
  story("38.jpg", "Photo strip from Student Community Day Mega Manila 2026: a group with props in three poses."),
  story("37.jpg", "My Pro Pass on an AWS Student lanyard, held up during a talk."),
  story("36.png", "Nice meeting you, Shin: two people with thumbs up in front of a white wall.", 720, 1280),
  story("35.jpg", "With bossrod.tv, and the talk with the slide: Every tool needs a risk tier."),
  story("34.jpg", "With bryl.lim, and the talk: App Development with AWS."),
  story("33.png", "Banat ulit: my calendar for August and September, with AWS Community Day Philippines and Echelon Philippines.", 720, 1280),
  story("32.png", "Three episodes of the Good to Live Podcast. Number 44 is mine.", 720, 1280),
  story("31.jpg", "July 28-29, DLSU Hackercup 2026 wrap-up: the hall, the team, and the project Tudlo."),
  story("30.jpg", "Andaming mamaw: the kit, the stage and the food at the eGovPH Hackathon 2026."),
  story("29.png", "Podcast done, solid podcast opportunity: a leather jacket, cushions and a microphone case.", 720, 1280),
  story("28.jpg", "June 29, SkillBuilder Execution Workshop: a talk on leading a team, the AWS office, and a street at night."),
  story("27.jpg", "June 28, third workshop done: Celestial Effervescence, on serverless APIs with AWS Lambda and API Gateway."),
  story("26.jpg", "June 27, ACM hackathon wrap-up: finalist with team Fine Tuned."),
  story("25.jpg", "Day 2 done, finals secured: the top 10 of TechSprint: Asteria, with Fine Tuned on the list."),
  story("24.jpg", "SkillBuilder Department onboarding at AWS Student User Group Philippines: the team in a video call."),
  story("23.jpg", "June 17, 2026: the group around a café table with laptops."),
  story("22.jpg", "Yesterday was a blast: Café Cursor Manila and a few other spots, with coffee, snacks and quick meetings."),
  story("21.jpg", "Café Cursor Manila at Alto Grounds: the group, the entrance, and the chalkboard sign."),
  story("20.jpg", "Onboarding of the SkillBuilder Department at AWS Student Builder Group - Celestia, in a video call."),
  story("19.jpg", "Cursor Manila: Hack Sprint. The room, the app on a screen, and two people at the lectern."),
  story("18.jpg", "Cramming the demo before 5 AM: a video project on the screen."),
  story("17.jpg", "Deploying soon: three people with laptops at the Filipinas Heritage Library."),
  story("16.jpg", "Preparatory meeting for a hackathon, done: three people and a plate of waffles at The Coffee Bee."),
  story("15.jpg", "OpenClaw Meetup Manila: the talks, the food, and photos of the group."),
  story("14.jpg", "Onto the next chapter: from hackathon project to startup, as Co-Founder and Chief Operating Officer of SkillSeed."),
  story("13.jpg", "At the AWS office: a group selfie, the street from above, and the AWS sign."),
  story("12.jpg", "At Seven NEO, Bonifacio Global City: a talk, the view over the city, and my lanyard with badges."),
  story("11.jpg", "Evening grind: an iced coffee in front of a laptop."),
  story("10.jpg", "Beyond the Clouds at De La Salle University: three talks in a classroom."),
  story("09.jpg", "Two group photos at the Alibaba Cloud office."),
  story("08.jpg", "Final pitching before winning: SkillSeed on stage, in front of the judges."),
  story("07.jpg", "Took the opportunity to pitch to Apl.de.Ap: two selfies and a photo of the conversation."),
  story("06.jpg", "Pitching Day: the SkillSeed page, a screen in the room, and a pastry."),
  story("05.jpg", "Yesterday with Sir Jon Bonso: two selfies, one of them with plates of food."),
  story("04.jpg", "Developer Camp Manila 2026: my participant badge, the stage, a coffee, and a speaker on the screen."),
  story("03.jpg", "My name tag with Qwen and Alibaba Cloud stickers, the Nickel Asia Corp. sign, and the banners of the event."),
  story("02.jpg", "A slide on being the youngest in the room, and the traffic near Arthaland Century Pacific Tower.", 360, 640),
  story("01.jpg", "EmpowHER at the AWS office: a talk, a poster for Women's Month, and a slide on leadership.", 360, 640),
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
