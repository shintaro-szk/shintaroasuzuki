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

// A picture, or a video with the address of its file in `video`. Then `src` is its still picture.
export type Shot = { src: string; alt: string; width: number; height: number; video?: string };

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

// One part of a post, in the order of the text. An address in a text becomes a link, and a line break stays a line break.
export type PostPart = string | { heading: string } | { points: (string | { name: string; text: string })[] };

export type Post = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  // Stands on the card and opens the text.
  opening: string;
  text: PostPart[];
  // The first one is the cover.
  media: Shot[];
  // The part of the cover that the card keeps in view, as in object-position.
  focus?: string;
  // The slug of the project that the post is about.
  project?: string;
};

// The files of a post lie in public/posts/, in a folder with its number: 01, 02 and so on, in the order of this list.
// A video has two files with the same number: the video (.mp4) and its still picture (.webp).
const media = (folder: string, files: [alt: string, width: number, height: number, isVideo?: true][]): Shot[] =>
  files.map(([alt, width, height, isVideo], i) => {
    const file = `/posts/${folder}/${String(i + 1).padStart(2, "0")}`;
    return { src: `${file}.webp`, alt, width, height, video: isVideo && `${file}.mp4` };
  });

// Newest first. The texts are the LinkedIn posts, word for word, without hashtags, @ signs and emojis.
export const POSTS: Post[] = [
  {
    slug: "cafe-notion-philippines",
    title: "Café Notion Philippines",
    date: "[date]",
    focus: "50% 38%",
    opening: "You do not need a stage or a packed agenda to run a tech event. Sometimes, five casual hours at a coffee shop accomplish much more.",
    text: [
      "Café Notion Philippines took place a week ago, and between academics and side work, I am only getting around to sharing this now. I do not attend community events as often as I used to, yet afternoons like this always remind me what I am doing all of this for.",
      "Held at Starbucks Philippines - The Shops at Ayala Triangle Gardens with SEEKERS GUILD, the Sunday drop-in relaunched the Notion Philippines community. There were no talks and no formal program, just coffee, open tables, and room to connect.",
      "Spending nearly five hours there turned out to be well worth the afternoon.",
      {
        points: [
          "Guests dropped in anytime between 1 and 8 PM to build in Notion or simply hang out, and the first 100 attendees got a free drink.",
          "Catching up with familiar faces and meeting new ones meant a lot. I am grateful for the casual conversations both inside and outside of Notion.",
          "Hearing thoughts and insights from professionals, students, ambassadors, and tech community leaders reminded me why diversity in tech keeps me coming back to gatherings like this.",
        ],
      },
      "Tools help you organize your work, but the right community reminds you why the work matters.",
      "When you attend tech meetups, do you get more value from structured talks or casual conversations?",
    ],
    media: media("08", [
      ["A red Starbucks cup, a card from Notion Philippines and Notion stickers.", 1461, 2048],
      ["A selfie of two in front of the green wall of the café.", 2048, 1159],
      ["Five people around a table with red cups.", 2048, 1536],
      ["A selfie of two, with a peace sign.", 2048, 1159],
      ["A group selfie of seven, with the Notion stickers.", 2048, 1159],
      ["Three photos of the park outside, with a tall Christmas tree.", 1440, 1080],
    ]),
  },
  {
    slug: "tech-library",
    title: "Tech Library",
    date: "[date]",
    project: "tech-lib",
    opening: "Loops. Conditions. Classes. Interfaces.",
    text: [
      "They are easy to memorize from a slide, but hard to picture working together. So for Structured Programming, we turned the lessons into a game.",
      "Tech Library is a first-person educational game that we developed for INTE 201, Programming 3 (Structured Programming), in my 2nd year of BSIT. You are the librarian of an IT library. Patrons walk up to your desk with questions about IT topics. You search the catalog, find the right book, hand it over, and answer their follow-up question.",
      "The game was developed through the lessons of the course. Each one has a part in it:",
      {
        points: [
          "Flowchart, algorithm, and pseudocode: the loop for each patron, mapped step by step",
          "Data types and variables: the score, coins, and streak in the save data",
          "Conditional statements: checking if the patron got the right book",
          "Iteration statements: the loops behind the catalog search",
          "Classes and objects: each of the 60 topics is its own object",
          "Inheritance and polymorphism: theme upgrades, and the animated fire, fish, and cat",
          "Constructors: overloaded and copy constructors for topics and save data",
          "Structs and interfaces: one interface for everything you can use, from the desk to the books",
        ],
      },
      "Some details I cared about:",
      {
        points: [
          "60 IT topics in 6 categories, from level 1 to level 10",
          "14 patrons, each with their own look and lines",
          "Points, coins, ranks, badges, and upgrades for your library",
          "The room, the characters, the pixel art, and the sounds are all made in code",
          "Playable on Windows and in the browser, with touch controls for phones and tablets",
        ],
      },
      "The project is open source under the MIT License. Play it in your browser:\nhttps://tech-lib-webgl.vercel.app",
      "A lesson is easier to remember once you see it running.",
      "To students and teachers: which programming lesson only made sense to you once you used it in a real project?",
    ],
    media: media("07", [
      ["Tech Library in one minute: the title screen, the desk, the catalog and the shop.", 1920, 1080, true],
      ["The library desk in the game, with a patron who asks: Do you have a minute?", 1920, 1080],
      ["Search the catalog: a keyword leads to the shelf and the row of the book.", 1920, 1080],
      ["Every point is explained: base points, first-try bonuses, speed and the streak.", 1920, 1080],
      ["Spend coins on upgrades: plants, a golden lamp, posters, rugs and wall themes.", 1920, 1080],
    ]),
  },
  {
    slug: "deadlock-simulator",
    title: "Deadlock Simulator",
    date: "[date]",
    project: "deadlock-simulator",
    focus: "0% 50%",
    opening: "Three processes. One circular wait. Nothing moves.",
    text: [
      "That is a deadlock. It is easy to define, but hard to picture from a slide. So for our Operating Systems presentation, I built a way to watch one happen, step by step.",
      "Deadlock Simulator is an educational web app that I made as a personal initiative for COMP 007, Operating Systems, in my 2nd year of BSIT. Our group used it during our presentation, \"Deadlocks in Operating Systems: Concepts, Handling, and Recovery,\" and for classroom learning.",
      "The app follows the presentation in 9 chapters. 7 of them pair the theory with a live demo:",
      {
        points: [
          "Concept: three processes step into a circular wait",
          "Conditions: break one of the four conditions and run the same processes again",
          "Resource Allocation Graph: compare a cycle that causes a deadlock with one that does not",
          "Prevention: apply each strategy and see how it changes the process scripts",
          "Avoidance: ask the Banker's Algorithm, \"If I give this resource, will the system remain safe?\"",
          "Detection: find the cycle in the RAG and in the Wait-for Graph",
          "Recovery: kill a process, roll it back, or preempt its resources, and select the victim by priority, execution time, resource usage, or restart cost",
        ],
      },
      "Some details I cared about:",
      {
        points: [
          "Step forward, step back, play, pause, and four speeds",
          "Keyboard shortcuts for the chapter on screen",
          "A black-red, dark theme that is easy to read on a projector",
          "Fonts that load from the app itself, so it works without an internet connection",
          "Layouts for desktop, tablet, and mobile",
        ],
      },
      "The project is open source under the MIT License. Try it in your browser:\nhttps://deadlock-simulator-tau.vercel.app",
      "A deadlock is easier to understand once you see it happen.",
      "To students and developers: which OS concept was hardest for you to understand until you saw it in action?",
    ],
    media: media("06", [
      ["Deadlock Simulator in half a minute: three processes step into a circular wait.", 1920, 1080, true],
      ["The first chapter: What a deadlock is, with the graph next to the text.", 2048, 1152],
      ["The Banker's Algorithm: a request is unsafe and denied for now.", 2048, 1152],
      ["Each wait has a reason: the Wait-for Graph of three processes.", 2048, 1152],
      ["A cycle is not always a deadlock: a cycle in amber, where every process can still finish.", 2048, 1152],
    ]),
  },
  {
    slug: "bossrod-community-meetup-2026",
    title: "bossROD Community Meetup 2026",
    date: "[date]",
    focus: "50% 90%",
    opening: "The best four hours I spent this week weren't spent in a lecture session.",
    text: [
      "They were in a showroom, surrounded by people who showed up as strangers and left as real connections.",
      "Huge thanks to Sir Rodrick \"bossROD\" Alcantara for building something genuine. When he said in a past post, \"hindi typical na seminar, but rather collaborative,\" I wasn't sure what to expect. By 10 PM on October 24, I understood exactly what he meant.",
      "Grateful for the voices that gave us more than slides:",
      {
        points: [
          "Sir John Patrick Lita, Head of Security & Global Data Privacy Officer at Chargeblast, for showing that governance is a career worth chasing.",
          "Ms. Sharie Ingente, Founder of Cart AI, for proving a consumer product can scale to tens of thousands of users from right here in the Philippines.",
          "Sir Eliezer Rabadon, CEO of DvCode Technologies Inc., for the raw builder perspective.",
          "And bossROD himself, building Upskwela while still shipping code as a Principal Software Engineer.",
        ],
      },
      "Thank you to everyone who worked behind the scenes and did everything to make the night possible. Events like this don’t happen by accident.",
      "Shoutout to Tutorials Dojo for the raffle prizes. I was lucky enough to win a subscription covering AWS, Azure, GCP, and Claude labs, plus certification reviewers. Not just a freebie, but another genuine advantage for cloud and AI upskilling.",
      "Engineers, founders, students, designers, security pros, all in one room, hitting the open mic and talking to people outside their lane. That's the format that actually sticks.",
      "\"Different fields. Different experiences. One tech community.\"",
      "The best career moves don't start with a job application. They start with a conversation you almost skipped.",
      "What's the most unexpected connection you've made at a tech event that actually shifted your trajectory?",
      "Some of the images used in this post were taken from another post. Credits go to the original post: https://www.facebook.com/share/p/19m5r9rWrP/",
    ],
    media: media("05", [
      ["The group photo of the meetup, under the chandeliers of the showroom.", 2048, 1536],
      ["With bossROD, both of us with a name tag.", 1585, 2048],
      ["A panel of four in front of the meetup screen, with questions from the audience.", 2048, 1442],
      ["Two people with name tags at the meetup.", 1492, 2048],
      ["A slide: Shrinking your footprint, practical controls.", 2048, 1537],
      ["With one of the speakers, in front of the raffle wheel.", 1489, 2048],
      ["A friend greets the viewers during the raffle, with subtitles in Filipino.", 1080, 1920, true],
      ["My name tag, two key chains, a sticker and the flyers with the speakers.", 2048, 1625],
      ["A selfie with the whole group.", 2048, 1536],
      ["A slide: Fix at the strongest layer.", 2048, 1736],
      ["My card for the event: I'm going! Saturday, October 24, 6 PM, Huawei Technologies Inc.", 1080, 1920],
    ]),
  },
  {
    slug: "aws-community-day-philippines-2026",
    title: "AWS Community Day Philippines 2026",
    date: "[date]",
    opening: "Is failing fast a real way to become a better engineer, or is it just another industry buzzword?",
    text: [
      "Attending Day 1 of the AWS Community Day Philippines 2026 last week gave me a clear answer. The energy at the Brittany Hotel in BGC was incredible when doors opened at 8:00 AM. Everyone shared one practical goal matching the theme: Build. Break. Repeat.",
      "The event layout made sharing ideas easy, featuring a busy Main Room and a 13-session breakout track. A helpful companion app kept our schedules organized across workshops, panels, and lightning talks.",
      "Thank you to the organizers, speakers who shared their system crashes, and sponsors. Seeing a large tech community meet to test ideas is inspiring.",
      "I only had a Day 1 ticket, but I maximized my time. Aside from formal sessions, my best memories happened visiting booths with friends.",
      {
        points: [
          {
            name: "The Community Support:",
            text: "At the Tutorials Dojo booth, I won a practice exam voucher from a raffle. A generous friend traded prizes with me. Now I have the exact guide I need for my AWS Certified AI Practitioner exam late this October. This material helps because it matches the real difficulty of the tests. It clearly shows what I need to study and improves my artificial intelligence concepts before test day.",
          },
          {
            name: "The Reality Check:",
            text: "The Trainocate Philippines booth challenged us with a mock certification question to win a training discount. We answered individually on our own papers. Seeing a long paragraph for one multiple choice question humbled me. I carefully read the scenario and found the exact service requirements on my own. Amazingly, we all got our answers right. Winning that discount validated my knowledge and proved my study habits are working.",
          },
        ],
      },
      "Beyond the booths, the event proved that personal growth requires a community. Listening to leaders share mistakes shows that the event theme applies directly to how we keep learning in tech.",
      "You cannot build a resilient system, or a resilient career, without breaking a few things along the way.",
      "What is your most effective strategy when preparing for a major tech certification?",
      "Some of the images used in this post came from other posts. Credits go to the following posts:",
      { points: ["https://www.facebook.com/share/p/1D7ya5UHXk/", "https://www.facebook.com/share/p/19JPCnPyDK/"] },
    ],
    media: media("04", [
      ["The group photo of AWS Community Day Philippines 2026.", 2048, 1365],
      ["A panel of five on stage: IT Careers & Salary Benchmark in the Philippines.", 2048, 1536],
      ["With a speaker, and the talk: App Development with AWS.", 1080, 1920],
      ["The booth of Tutorials Dojo.", 1708, 2048],
      ["Two slides: Why AWS?, and self-hosting OpenClaw on Amazon Lightsail.", 1080, 1920],
      ["A speaker's selfie with the audience.", 2048, 1536],
      ["Two people with thumbs up in front of a white wall.", 1152, 2048],
      ["With bossROD, and the talk on risk tiers.", 1080, 1920],
      ["What I took home: the lanyard, stickers, a pin, a pen and my attendee badge.", 2048, 1651],
      ["A group selfie with the whole room.", 2048, 1536],
      ["A talk, and a slide on chip architecture: Trainium and Inferentia2.", 1080, 1920],
      ["A selfie of four.", 2048, 1536],
      ["The panel of five on stage.", 2048, 1536],
      ["The screen that says: Welcome to AWS Community Day Philippines.", 2048, 1865],
      ["The banner of Trainocate Philippines.", 1305, 2048],
      ["A talk on SRE core principles.", 2048, 1452],
      ["Another selfie of four.", 2048, 1536],
      ["A photo booth strip with yellow helmets: Build, Break, Repeat.", 1080, 1920],
      ["A talk on the stage: Supercharging AFT with Terragrunt.", 2048, 1597],
    ]),
  },
  {
    slug: "aws-student-builder-group-swag",
    title: "AWS Student Builder Group swag",
    date: "[date]",
    opening: "Can a simple merchandise actually help build a stronger tech community?",
    text: [
      "It absolutely can. As the Chief Technology Officer of the AWS Student Builder Group - Celestia, my regular work usually involves technical operations and systems. However, today is about recognizing a different kind of achievement.",
      "I am very grateful to receive this official AWS Student Builder Group swag. This package is much more than just great items to wear and use. It is a physical reminder of the strong support system behind our local initiatives, and it reminds us exactly why we do this work.",
      "Our main focus at Celestia is community engagement and inclusivity across all areas of technology. We want every student to feel welcome and supported in the tech industry, no matter their starting point or specific field of interest.",
      "Creating this kind of environment takes a dedicated team. I want to extend a huge thank you to the AWS Student User Group Philippines for their continuous backing. I also want to highlight Jade Delovino, our AWS Student Builder Group Lead. I am where I am today because she actively guided me and encouraged me to step up into leadership.",
      "Here is how proper guidance shapes our local tech groups:",
      {
        points: [
          "Great leaders see your potential and push you to take on new responsibilities.",
          "They offer clear advice to help solve the real challenges of building a local group.",
          "They make sure all student builders feel connected to a much larger, global network.",
        ],
      },
      "The best projects rely on solid infrastructure, but the most successful communities run on genuine human support.",
      "What specific methods do you use to keep your local tech communities active and welcoming?",
    ],
    media: media("03", [
      ["The swag on a table: a purple shirt, a bottle, a lanyard, a notebook, a tote bag and a card.", 2048, 1536],
      ["Two selfies with the swag: the tote bag, then the notebook, the card and the bottle.", 1080, 1440],
    ]),
  },
  {
    slug: "meet-magento-ph-2025",
    title: "Meet Magento PH 2025",
    date: "[date]",
    opening: "Tech conferences usually put you to sleep.",
    text: [
      "Meet Magento PH 2025 woke the industry up.",
      "The Dev Team and Magento Association built a festival.",
      "It happened on November 19 at The Blue Leaf Events Pavilion.",
      "Here is the full report on the code and the culture.",
      { heading: "The Festival Vibe" },
      "This was not a stiff corporate meeting.",
      "It felt like a reunion.",
      "Engkanto Brewery kept the energy high as the official partner.",
      "Builda kept the energy sweet.",
      "Attendees got hooked on their DIY cake pop station.",
      "The competition at the Dev Team booth was fierce.",
      "But the real MVP of the event?",
      "The catering.",
      "(We were relieved to hear that.)",
      { heading: "The Business Reality" },
      "The Philippines is done being a back-office.",
      "We are an innovation hub.",
      "Price your work based on the value you provide.",
      "Ben Marks proved that your network determines your success.",
      "Ollie Hunt pointed out the missing pieces in local logistics.",
      "We need to build better payment tools for our market.",
      "John Hughes delivered the biggest news of the day.",
      "Hyvä Themes is officially Open Source.",
      "Pradip from luroConnect handled the heavy technical lifting.",
      "He showed how Proxysql solves performance issues for high-traffic sites.",
      "Muliadi from iCube challenged our strategy.",
      "He asked if brands are becoming too dependent on marketplaces.",
      "Sandeep broke down Revenue Growth Management with a surprise cameo.",
      "Amber Teng from Globe focused on the human element.",
      "AI helps build communities, but it cannot replace human belonging.",
      "The FoundHer panel drove home a critical point.",
      "Women power the buying and selling side of this industry.",
      "They belong at the leadership table.",
      { heading: "My Experience" },
      "I almost missed this event.",
      "School schedules stood in the way.",
      "My friend John Michael Elaurza insisted I attend.",
      "Filipino Web Development Peers provided a voucher.",
      "I spent the day with the Google Developer Groups on Campus - Mapúa University operations team.",
      "We learned that you cannot survive in isolation.",
      "You need a community to grow.",
      "This event proved we are ready for global leadership.",
      "We have the talent.",
      "We have the momentum.",
      "Do you prefer remote work or in-person networking?",
      { heading: "Partners" },
      "Organizers: Dev Team, Magento Association\nHeadline Sponsor: Hyvä\nSponsors & Solution Partners: beBit TECH, Amasty, Exoasia Innovation Hub\nOfficial Beverage Partner: Engkanto Brewery\nCommunity Partner: AWS User Group Philippines\nPrinting Partner: JKJ Printing Solutions\nVenue Partner: The Blue Leaf Events Pavilion",
      "See all partners here: https://www.meetmagento.ph/sponsors/",
    ],
    media: media("02", [
      ["Everyone at Meet Magento PH 2025 in the hall, waving.", 2048, 1365],
      ["Seven name badges, held together in front of the yellow wall of the event.", 1536, 2048],
      ["A talk with the slide: The Digital shift isn't over.", 2048, 1510],
      ["The food: a rice bowl, and a plate with pasta and a sandwich.", 1080, 1920],
      ["The venue and its garden in the late afternoon.", 1536, 2048],
      ["The shirt of the event, Biyaheng MMPH 25, with cards and stickers.", 1440, 1440],
      ["Seven people in front of the yellow wall of the event.", 2048, 1518],
      ["Two panels on stage: Breaking Barriers, Building Markets, and the Merchant Talk.", 1080, 1920],
      ["A cake pop from Builda that says: Bite me.", 2048, 1676],
      ["The venue at dusk, under string lights.", 1609, 2048],
      ["People around a table at the booth of the Dev Team.", 1440, 960],
    ]),
  },
  {
    slug: "sharing-my-entire-backlog",
    title: "Sharing my entire backlog",
    date: "[date]",
    opening: "I made a mistake.\nI kept my best work hidden.",
    text: [
      "You gain nothing from silence.\nI finished workshops.\nI competed in events.\nI completed projects.",
      "Keeping these experiences private helps no one.\nExperience loses value when you hide it.",
      "I am fixing this process today.\nThis profile is now my public record.",
      "I am sharing my entire backlog.\nYou get the real lessons behind my growth.",
      "Expect these updates:",
      {
        points: [
          "Reviews of past events",
          "Notes from technical workshops",
          "Honest looks at failures",
          "Wins you apply to your career",
        ],
      },
      "No more secrets.\nEvery lesson goes public.",
      "Knowledge rots when you hide it.",
      "What skill are you working on right now?",
    ],
    media: [],
  },
];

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
