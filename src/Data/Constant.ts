import type { StaticImageData } from "next/image";
import AllThingsApiLogo from "../assets/AllThingsAPI.webp";
import AlphaDevProLogo from "../assets/AlphaDevPro.webp";
import LynorgLogo from "../assets/Lynorg.webp";
import SenseRespondLogo from "../assets/SenseRespond.webp";
import AgentSkillsIcon from "../assets/AgentSkills.svg";
import AntDesignIcon from "../assets/AntDesign.svg";
import AnthropicIcon from "../assets/Anthropic.svg";
import CursorIcon from "../assets/Cursor.svg";
import DockerIcon from "../assets/Docker.svg";
import FreelanceLogo from "../assets/Freelance.svg";
import GithubActionsIcon from "../assets/GithubActions.svg";
import GoIcon from "../assets/Go.svg";
import JavaScriptIcon from "../assets/JavaScript.svg";
import MCPToolsIcon from "../assets/MCPTools.svg";
import MaterialUiIcon from "../assets/MaterialUI.svg";
import NextJsIcon from "../assets/NextJs.svg";
import NodeJsIcon from "../assets/NodeJs.svg";
import PostgreSQLIcon from "../assets/PostgreSQL.svg";
import ReactIcon from "../assets/ReactIcon.svg";
import ReduxIcon from "../assets/ReduxIcon.svg";
import RestApiIcon from "../assets/RestAPI.svg";
import ShadhinAlbum from "../assets/ShadhinAlbum.webp";
import ShadhinAlbumPhone from "../assets/ShadhinAlbumPhone.webp";
import ShadhinArtist from "../assets/ShadhinArtist.webp";
import ShadhinArtistPhone from "../assets/ShadhinArtistPhone.webp";
import ShadhinAudiobook from "../assets/ShadhinAudiobook.webp";
import ShadhinAudiobookPhone from "../assets/ShadhinAudiobookPhone.webp";
import ShadhinMusicLogo from "../assets/ShadhinMusic.svg";
import ShadhinPlaylist from "../assets/ShadhinPlaylist.webp";
import ShadhinPlaylistPhone from "../assets/ShadhinPlaylistPhone.webp";
import SiteDayDesign from "../assets/SiteDayDesign.webp";
import SiteDayDesignPhone from "../assets/SiteDayDesignPhone.webp";
import SiteDayFirst from "../assets/SiteDayFirst.webp";
import SiteDayFirstPhone from "../assets/SiteDayFirstPhone.webp";
import SiteDayLogo from "../assets/SiteDayLogo.webp";
import SiteDayLogoPhone from "../assets/SiteDayLogoPhone.webp";
import SiteDaySignIn from "../assets/SiteDaySignIn.webp";
import SiteDaySignInPhone from "../assets/SiteDaySignInPhone.webp";
import SocketIoIcon from "../assets/SocketIO.svg";
import StartKnownLogo from "../assets/StartKnown.webp";
import StartKnownAgents from "../assets/StartKnownAgents.webp";
import StartKnownOverview from "../assets/StartKnownOverview.webp";
import StartKnownOverviewPhone from "../assets/StartKnownOverviewPhone.webp";
import StartKnownSkills from "../assets/StartKnownSkills.webp";
import TailwindIcon from "../assets/TailwindCSS.svg";
import TypescriptIcon from "../assets/Typescript.svg";
import ZustandIcon from "../assets/Zustand.svg";

export interface Metric {
  /** Starting value. Leave out when there is no before/after comparison. */
  from?: string;
  value: string;
  label: string;
  detail: string;
}

export interface SkillItem {
  name: string;
  image?: StaticImageData;
}

export interface SkillGroup {
  title: string;
  summary: string;
  skills: SkillItem[];
}

export interface Experience {
  id: string;
  image: StaticImageData;
  role: string;
  company: string;
  /** For places with little room. */
  shortName?: string;
  /** Months, such as "2025-08". The page writes them out and draws them on the time axis. */
  start: string;
  /** Leave out for the current job. */
  end?: string;
  location: string;
  impactBullets: string[];
  skills: string[];
  /** Skills the bullets name but the tags leave out. Only the skill map uses them. */
  alsoUsed?: string[];
  caseStudySlug?: string;
}

/** A real screen: a page of a live site, or a view of an app. */
export interface Screen {
  /** What sort of screen it is, such as "Artist". */
  kind: string;
  name: string;
  /** One line under the picture. For a live page, the title search engines read. */
  caption: string;
  /** The page itself. Leave out for private work. */
  url?: string;
  /** Taken without private details. The phone version shows on narrow screens. */
  image: StaticImageData;
  phoneImage: StaticImageData;
}

export interface CaseStudy {
  slug: string;
  title: string;
  company: string;
  role?: string;
  date?: string;
  image: StaticImageData;
  /** One sentence for cards, search results and share previews. */
  summary: string;
  metrics: Metric[];
  problem: string;
  work: string[];
  result: string;
  tags: string[];
  /** Skills the work shows but the tags leave out. Only the skill map uses them. */
  alsoUsed?: string[];
  /** Leave out for private work. The page then says so instead of linking. */
  website?: { label: string; url: string };
  /** Leave out when there is no real screen to show. The home page then lists the work. */
  screens?: { title: string; intro: string; captionLabel?: string; items: Screen[] };
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  /** Skills the project shows but the tags leave out. Only the skill map uses them. */
  alsoUsed?: string[];
  /** Shown first, in its own panel, with one thing worth knowing. */
  highlight?: { metric: Metric } | { fact: string };
  /** Leave empty when the code is private. The page then says so instead of linking. */
  links: { label: string; url: string }[];
}

/** A project the workflow was used on. */
export interface WorkflowProject {
  name: string;
  image: StaticImageData;
}

export interface WorkflowStep {
  /** One word, for the line the light travels on. */
  name: string;
  title: string;
  detail: string;
  /** What this step looked like in a real project. */
  proof: { project: WorkflowProject; fact: string };
}

/** A real mistake the AI made in one of the projects. */
export interface CaughtMistake {
  label: string;
  project: WorkflowProject;
  /** What the AI did. */
  mistake: string;
  /** Name of the workflow step that caught it. */
  step: string;
  /** What found it. */
  by: string;
  now: string;
}

export interface Publication {
  title: string;
  authors: string[];
  authorPosition: string;
  description: string;
  venue: string;
  datePublished: string;
  url: string;
  doi: string;
}

export const bio = {
  name: "Avishek Roy",
  role: "AI-Assisted Software Engineer",
  /** The role inside a sentence. */
  roleInText: "AI-assisted software engineer",
  stackLine: "Claude Code · Codex · Next.js · React · TypeScript",
  headline: "AI builds fast. My workflow makes sure it's right.",
  valueProposition:
    "I'm a frontend engineer who builds with AI agents. I set the plan, the rules and the checks. The agents work inside them, and nothing ships until it passes.",
  /** Written in the third person so it still makes sense when quoted on its own. */
  about:
    "Avishek Roy is an AI-assisted software engineer in Dhaka, Bangladesh, who works mainly in React, Next.js and TypeScript. Avishek builds workflows that keep AI agents on plan, and made Start-Known, a tool that gives them a lasting memory. At Shadhin Music, Avishek raised the web app's Lighthouse score from 42 to 85 and grew its discoverable pages from 2 to more than 500. Avishek is open to international remote roles.",
  email: "csekuet.avi.053@gmail.com",
  location: "Dhaka, Bangladesh",
  timeZone: "UTC+6",
  availability: "Open to remote roles",
  github: "https://github.com/alpha101001",
  linkedin: "https://www.linkedin.com/in/avishek-roy-/",
  leetcode: "https://leetcode.com/u/x64bit/",
  tryHackMe: "https://tryhackme.com/p/64bitX",
  resumePath: "/Avishek_Roy_Frontend_Engineer.pdf",
};

export const facts: { label: string; value: string }[] = [
  { label: "AI tools", value: "Claude Code, Codex and Cursor, with human review" },
  { label: "Core stack", value: "React, Next.js, TypeScript" },
  { label: "Current job", value: "Software engineer, frontend, at Shadhin Music" },
  { label: "Experience", value: "Building for the web since June 2022" },
  { label: "Location", value: `${bio.location} (${bio.timeZone})` },
  { label: "Availability", value: bio.availability },
];

export const proofPoints: Metric[] = [
  {
    from: "42",
    value: "85",
    label: "Lighthouse score",
    detail: "Shadhin Music web app",
  },
  {
    from: "2",
    value: "500+",
    label: "Discoverable pages",
    detail: "Shadhin Music web app",
  },
  {
    value: "3",
    label: "Published papers",
    detail: "IEEE and ACM, one as first author",
  },
  {
    value: "150+",
    label: "LeetCode problems",
    detail: "Data structures and algorithms",
  },
];

const startKnown: WorkflowProject = { name: "Start-Known", image: StartKnownLogo };
const alphaDevPro: WorkflowProject = { name: "Alpha Dev Pro", image: AlphaDevProLogo };

/** How I work with AI. Every fact and mistake is in the files or Git history of the project it names. */
export const workflow: { steps: WorkflowStep[]; caught: CaughtMistake[] } = {
  steps: [
    {
      name: "Agree",
      title: "Agree on the result",
      detail: "I ask for a short written plan first, so the AI knows what I expect before it codes.",
      proof: { project: startKnown, fact: "10 problems and their fixes, listed before any code" },
    },
    {
      name: "Rules",
      title: "Set the rules",
      detail: "Rules files tell the AI how the code is built, which tools to use and what to leave alone.",
      proof: { project: alphaDevPro, fact: "7 rules files, each next to the code it covers" },
    },
    {
      name: "Build",
      title: "Build in small steps",
      detail: "One task at a time. For the logic, the test comes first and the code has to pass it.",
      proof: { project: startKnown, fact: "More than 900 tests in its Go core" },
    },
    {
      name: "Check",
      title: "Check every screen",
      detail: "Wide and narrow, text size, contrast and keyboard. What fails goes back to be fixed.",
      proof: { project: startKnown, fact: "30 pages measured, in light and dark mode" },
    },
    {
      name: "Review",
      title: "Review it myself",
      detail: "I use the result before anyone else does. What I send back becomes a new rule.",
      proof: { project: startKnown, fact: "Failures are logged with their cause and the lesson" },
    },
    {
      name: "Ship",
      title: "Ship when I say so",
      detail: "Nothing goes live on its own. I choose the moment, and a failed check stops it.",
      proof: { project: alphaDevPro, fact: "Only a version tag starts a release" },
    },
  ],
  caught: [
    {
      label: "Refused sign-in",
      project: startKnown,
      mistake: "Set up a sign-in page that refused real browsers, while every test passed.",
      step: "Review",
      by: "Me. I tried to sign in myself.",
      now: "The tests send what a real browser sends.",
    },
    {
      label: "Broken on Windows",
      project: startKnown,
      mistake: "Wrote a test that couldn't be built on Windows.",
      step: "Check",
      by: "The full check, which covers every system.",
      now: "The test works on every system.",
    },
    {
      label: "Old logo",
      project: startKnown,
      mistake: "Left the old star on one screen when the new logo went in.",
      step: "Build",
      by: "A test written before the change. It looked for the old star.",
      now: "The new logo is on every screen.",
    },
    {
      label: "Long folder name",
      project: alphaDevPro,
      mistake: "Let a long folder name run outside its button.",
      step: "Check",
      by: "Looking at a picture of each new screen.",
      now: "Long names are cut short to fit.",
    },
  ],
};

/** 23 December 2026 in Dhaka, on the Start-Known website. The pictures are the versions saved in Git. */
export const buildDay: {
  date: string;
  asked: string;
  designed: string;
  myPart: { time: string; text: string }[];
  versions: (Omit<Screen, "kind"> & { time: string })[];
} = {
  date: "23 December 2026",
  asked: "11:20",
  designed: "11:36",
  myPart: [
    { time: "11:20", text: "I ask for a clearer design, with a plan first" },
    { time: "14:45", text: "I hand over the new logo and its guide" },
    { time: "17:07", text: "I approve the plan for Google sign-in" },
    { time: "17:37", text: "I sign in with a real Google account" },
  ],
  versions: [
    {
      time: "11:17",
      name: "the Start-Known website before the work, with small text and a green logo",
      caption: "Before. Much of the text was smaller than 12px, and there was no dark mode.",
      image: SiteDayFirst,
      phoneImage: SiteDayFirstPhone,
    },
    {
      time: "11:36",
      name: "the new design of the Start-Known website in dark mode",
      caption: "A new design with larger text, plain words and dark mode. 42 tests pass.",
      image: SiteDayDesign,
      phoneImage: SiteDayDesignPhone,
    },
    {
      time: "14:47",
      name: "the Start-Known website with its new logo and colors",
      caption: "The new logo, and colors from its guide, measured again for contrast.",
      image: SiteDayLogo,
      phoneImage: SiteDayLogoPhone,
    },
    {
      time: "17:12",
      name: "the sign-in page of the Start-Known website, with a Google button",
      caption: "Google sign-in, built from the plan I approved.",
      image: SiteDaySignIn,
      phoneImage: SiteDaySignInPhone,
    },
  ],
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "start-known",
    title: "Giving AI agents a memory that lasts",
    company: "Start-Known",
    role: "Creator and developer",
    date: "September 2026 to present",
    image: StartKnownLogo,
    summary:
      "I built a desktop app and an MCP server that remember a project for AI coding agents, so a new session doesn't start from zero.",
    metrics: [],
    problem:
      "Every new session with an AI coding agent starts from zero. The agent reads the project again, and has forgotten what was decided last time.",
    work: [
      "Built one Go core that holds what is known about each project. The desktop app, the command line and the agents all use it.",
      "Built the desktop app with React, TypeScript and Wails.",
      "Gave agents six MCP tools: start a task, search, read more, save a decision, finish and check status.",
      "Combined three open-source tools, for code search, a map of the code and shorter command output, and kept each one separate from the core.",
    ],
    result:
      "In private preview on macOS. I use it on my own projects, and their source files stay on the device.",
    tags: ["Go", "React", "TypeScript", "Wails", "MCP"],
    // It sets up these agents, writes skills for them and has a release pipeline.
    alsoUsed: ["Claude Code", "Codex", "Cursor", "Agent Skills", "CI/CD"],
    screens: {
      title: "Real screens from the app",
      intro: "It runs on the desktop and shares what it knows with agents such as Claude Code and Codex.",
      items: [
        {
          kind: "Overview",
          name: "the Start-Known overview",
          caption: "Every project it remembers in one place, and six tools that agents can use.",
          image: StartKnownOverview,
          phoneImage: StartKnownOverviewPhone,
        },
        {
          kind: "Agents",
          name: "the Agents tab in Start-Known",
          caption: "One press connects an agent. If anything fails, the change is taken out again.",
          image: StartKnownAgents,
          phoneImage: StartKnownAgents,
        },
        {
          kind: "Skills",
          name: "the Skills tab in Start-Known",
          caption: "Skills for agents are reviewed before they leave the app, and never install themselves.",
          image: StartKnownSkills,
          phoneImage: StartKnownSkills,
        },
      ],
    },
  },
  {
    slug: "shadhin-music",
    title: "Making a music platform fast and searchable",
    company: "Shadhin Music",
    role: "Software Engineer",
    date: "August 2025 to present",
    image: ShadhinMusicLogo,
    summary:
      "Raised the Next.js web app's Lighthouse score from 42 to 85 and grew its discoverable pages from 2 to more than 500.",
    metrics: [
      { from: "42", value: "85", label: "Lighthouse score", detail: "Google Lighthouse" },
      { from: "2", value: "500+", label: "Discoverable pages", detail: "Through dynamic rendering" },
    ],
    problem:
      "The web app was slow, with a Lighthouse score of 42, and search engines could discover only two pages. Both limited organic growth.",
    work: [
      "Optimized rendering and state management, and reworked code structure, in the Next.js app.",
      "Built dynamic rendering and page generation, so content gets its own page that search engines can find.",
      "Built responsive interfaces with Zustand for state, connected to backend APIs with access control and data validation.",
      "Used AI-assisted workflows to move faster while keeping code review discipline.",
    ],
    result:
      "The Lighthouse score doubled from 42 to 85, and discoverable pages went from 2 to more than 500.",
    tags: ["Next.js", "JavaScript", "Tailwind CSS", "Zustand", "SEO"],
    website: { label: "Visit shadhinmusic.com", url: "https://shadhinmusic.com/" },
    screens: {
      title: "Real pages from the live site",
      intro:
        "Search engines used to find only two pages. Now artists, albums, playlists and audiobooks have their own pages.",
      captionLabel: "What search engines read",
      items: [
        {
          kind: "Artist",
          name: "Warfaze",
          caption: "Warfaze - Enjoy all songs, albums & playlists",
          url: "https://shadhinmusic.com/details/A/732?type=ARTIST",
          image: ShadhinArtist,
          phoneImage: ShadhinArtistPhone,
        },
        {
          kind: "Album",
          name: "Icche Ghuri",
          caption: "Album : Icche Ghuri | Artist : Shironamhin",
          url: "https://shadhinmusic.com/details/R/802?type=RELEASE",
          image: ShadhinAlbum,
          phoneImage: ShadhinAlbumPhone,
        },
        {
          kind: "Playlist",
          name: "Best of Tahsan",
          caption: "Best of Tahsan | Playlist by Shadhin Music",
          url: "https://shadhinmusic.com/details/P/20051?type=PLAYLIST",
          image: ShadhinPlaylist,
          phoneImage: ShadhinPlaylistPhone,
        },
        {
          kind: "Audiobook",
          name: "Ekratri",
          caption: "Book : Ekratri | Author : Rabindranath Tagore",
          url: "https://shadhinmusic.com/details/BK/71?type=AUDIOBOOK&contentSubType=EPISODE",
          image: ShadhinAudiobook,
          phoneImage: ShadhinAudiobookPhone,
        },
      ],
    },
  },
  {
    slug: "lynorg-erp",
    title: "A real-time interface for ERP operations",
    company: "Lynorg Technologies Limited",
    role: "Software Engineer",
    date: "January 2025 to July 2025",
    image: LynorgLogo,
    summary:
      "Built data-heavy ERP dashboards in React that update live over WebSockets and stay responsive with large datasets.",
    metrics: [],
    problem:
      "ERP users needed responsive dashboards and synchronized data views, with large datasets behind them.",
    work: [
      "Built dashboards and data-heavy screens with React and Ant Design.",
      "Added WebSocket updates, so operational screens stay in sync without a refresh.",
      "Kept large datasets responsive with debouncing, code splitting and leaner component trees.",
      "Designed, integrated and tested REST APIs together with the backend engineers.",
    ],
    result:
      "Operations teams got live visibility of their workflows, on screens that keep up with large datasets.",
    tags: ["React", "JavaScript", "Ant Design", "Material UI", "Redux Toolkit", "WebSockets"],
    website: { label: "Visit lynorg.com", url: "https://www.lynorg.com/" },
  },
  {
    slug: "all-things-api",
    title: "Modernizing a legacy React codebase",
    company: "All Things API",
    image: AllThingsApiLogo,
    summary:
      "Gave a legacy React codebase shared standards, a reusable component library, translations and role-based access.",
    metrics: [],
    problem:
      "Legacy modules needed consistency, reusable interface parts and safer role-based access.",
    work: [
      "Introduced code standards with TypeScript and ESLint to catch bugs before release.",
      "Built a reusable component library for a consistent interface.",
      "Added internationalization, so the interface can be offered in more languages.",
      "Implemented role-based authentication for the management workflows.",
    ],
    result:
      "The application became more consistent and easier to extend, with fewer places for bugs to hide.",
    tags: ["React", "TypeScript", "Material UI", "Redux Toolkit", "ESLint", "REST API"],
    website: { label: "Visit ata.dev", url: "https://ata.dev/" },
  },
];

export const projects: Project[] = [
  {
    title: "Lyric Sync",
    description:
      "Turns songs and their lyrics into time-synced files in Bengali and English. The speech models run on the user's own device, inside the browser.",
    tags: ["React", "TypeScript", "WebGPU", "Rust", "WebAssembly"],
    alsoUsed: ["Tailwind CSS"],
    highlight: {
      metric: {
        from: "406 s",
        value: "230 s",
        label: "To sync a 6:44 song, after I optimized the model",
        detail: "Measured in Chrome on an Apple M3 Pro",
      },
    },
    links: [],
  },
  {
    title: "Alpha Dev Pro",
    description:
      "Desktop workspace for frontend work. It starts projects, explains their errors with AI, tests APIs and catches webhooks.",
    tags: ["Go", "Wails", "Next.js 16", "TypeScript", "Zustand"],
    // It talks to Chrome over a WebSocket, and GitHub Actions builds each release.
    // Its rules files for Claude Code sit next to the code they cover.
    // Its assistant answers through Codex.
    alsoUsed: ["Tailwind CSS", "WebSockets", "CI/CD", "Claude Code", "Codex"],
    highlight: {
      metric: {
        value: "3 h 40 min",
        label: "From my first review to version 1.2, tested and installed",
        detail: "25 December 2026, with AI agents",
      },
    },
    links: [],
  },
  {
    title: "API Monitor",
    description:
      "Desktop app that checks APIs on a schedule, compares their responses and sends Telegram alerts.",
    tags: ["Electron", "Node.js", "Next.js 16", "TypeScript"],
    alsoUsed: ["Tailwind CSS"],
    highlight: { fact: "Reads requests from cURL or Excel, with roles and an audit log" },
    links: [],
  },
  {
    title: "Helmet Marketplace",
    description:
      "Online helmet shop with a cart, checkout and order history, plus an admin area for products and for approving bKash payments.",
    tags: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "Zustand"],
    alsoUsed: ["Tailwind CSS"],
    links: [],
  },
  {
    title: "Buddy Script",
    description:
      "Social app with a feed, comments and likes, plus optional multi-factor sign-in and row-level security in the database.",
    tags: ["Next.js 16", "TypeScript", "Supabase"],
    // The live demo is left out until it works: its security policy blocks Next.js scripts.
    links: [{ label: "Code", url: "https://github.com/alpha101001/Buddy-Script" }],
  },
  {
    title: "Remote Recruit",
    description:
      "Responsive features page built from a supplied Figma design, with unit and end-to-end tests.",
    tags: ["React 19", "Tailwind CSS 4", "Vitest", "Playwright"],
    links: [
      { label: "Live", url: "https://soft-tanuki-3c82af.netlify.app/" },
      { label: "Code", url: "https://github.com/alpha101001/Remote-Recruit" },
    ],
  },
  {
    title: "Smart Notes",
    description: "Note-taking app with a React frontend and a separate Express API.",
    tags: ["React", "Redux Toolkit", "Material UI", "Express"],
    links: [
      { label: "Live", url: "https://smart-notes-five.vercel.app/" },
      { label: "Frontend", url: "https://github.com/alpha101001/SmartNotes-frontend" },
      { label: "Backend", url: "https://github.com/alpha101001/SmartNotes-backend" },
    ],
  },
  {
    title: "Jamuna River Prediction",
    description:
      "Estimates how far the Jamuna river's banks will shift, using a model trained on past bank lines.",
    tags: ["Python", "scikit-learn", "FastAPI", "Next.js 16"],
    alsoUsed: ["TypeScript", "Tailwind CSS"],
    links: [{ label: "Code", url: "https://github.com/alpha101001/jamuna-shifting-prediction" }],
  },
  {
    title: "Verdant Dark",
    description: "Dark VS Code theme with its own set of file and folder icons.",
    tags: ["VS Code"],
    links: [{ label: "Code", url: "https://github.com/alpha101001/verdant-dark" }],
  },
  {
    title: "This portfolio",
    description:
      "Built with the same workflow: a hand-written 3D scene, ready-made HTML pages, and tests that run before every release.",
    tags: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "WebGL"],
    // GitHub Actions tests, builds and deploys every push to main.
    alsoUsed: ["CI/CD", "Claude Code", "Agent Skills"],
    links: [{ label: "Code", url: "https://github.com/alpha101001/Portfolio" }],
  },
];

export const coursework: { title: string; url: string }[] = [
  { title: "SQL and PL/SQL database project", url: "https://github.com/alpha101001/DBMS_Project" },
  {
    title: "ASP.NET blogging site",
    url: "https://github.com/alpha101001/Blogging-Site-Web-Project---ASP.NET-",
  },
  {
    title: "Compiler with Flex and Bison",
    url: "https://github.com/alpha101001/Compiler-Project",
  },
  {
    title: "Android blood pressure log, with a classmate",
    url: "https://github.com/alpha101001/Cardiac-Recorder-",
  },
];

export const experiences: Experience[] = [
  {
    id: "shadhin-music",
    image: ShadhinMusicLogo,
    role: "Software Engineer",
    company: "Shadhin Music",
    start: "2025-08",
    location: "Dhaka, on-site",
    impactBullets: [
      "Used AI-assisted workflows to ship faster while keeping code review discipline.",
      "Raised the Google Lighthouse score from 42 to 85 through rendering and code-structure work.",
      "Grew discoverable pages from 2 to more than 500 with dynamic rendering.",
      "Built secure, responsive features with Zustand and backend API integration.",
    ],
    skills: ["Next.js", "JavaScript", "Tailwind CSS", "Zustand", "SEO"],
    caseStudySlug: "shadhin-music",
  },
  {
    id: "lynorg",
    image: LynorgLogo,
    role: "Software Engineer",
    company: "Lynorg Technologies Limited",
    shortName: "Lynorg",
    start: "2025-01",
    end: "2025-07",
    location: "Dhaka, on-site",
    impactBullets: [
      "Built ERP dashboards and data-heavy interfaces with React and Ant Design.",
      "Added WebSocket updates that keep operational screens in sync.",
      "Optimized rendering for large datasets and complex component trees.",
      "Integrated and tested REST APIs with the backend engineers.",
    ],
    skills: ["React", "JavaScript", "Ant Design", "Redux Toolkit", "WebSockets"],
    alsoUsed: ["REST APIs"],
    caseStudySlug: "lynorg-erp",
  },
  {
    id: "sense-respond",
    image: SenseRespondLogo,
    role: "Software Engineer",
    company: "Sense & Respond Software LLC",
    shortName: "Sense & Respond",
    start: "2024-06",
    end: "2024-12",
    location: "Remote, USA",
    impactBullets: [
      "Built and maintained scalable React applications with TypeScript and Material UI.",
      "Set code standards and security practices with ESLint, which reduced production bugs.",
      "Improved load time and responsiveness with code splitting, a cleaner architecture and AI-assisted debugging.",
    ],
    skills: ["React", "TypeScript", "Material UI", "Redux Toolkit", "ESLint"],
  },
  {
    id: "freelance",
    image: FreelanceLogo,
    role: "Frontend Developer",
    company: "Freelance",
    start: "2022-06",
    end: "2024-05",
    location: "Remote, USA",
    impactBullets: [
      "Ran complete projects for individual clients, from requirements to deployment.",
      "Turned business requirements into secure, maintainable web applications.",
      "Designed custom component architectures and secure client-side features.",
    ],
    skills: ["React", "JavaScript", "HTML", "CSS"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "AI-assisted engineering",
    summary: "Agents do the building. I set the plan, the rules and the checks.",
    skills: [
      { name: "Claude Code", image: AnthropicIcon },
      { name: "Codex" },
      { name: "Cursor", image: CursorIcon },
      { name: "MCP tools", image: MCPToolsIcon },
      { name: "Agent Skills", image: AgentSkillsIcon },
    ],
  },
  {
    title: "Core frontend",
    summary: "My main tools for production interfaces.",
    skills: [
      { name: "React", image: ReactIcon },
      { name: "Next.js", image: NextJsIcon },
      { name: "TypeScript", image: TypescriptIcon },
      { name: "JavaScript", image: JavaScriptIcon },
      { name: "Tailwind CSS", image: TailwindIcon },
      { name: "Redux Toolkit", image: ReduxIcon },
      { name: "Zustand", image: ZustandIcon },
      { name: "Material UI", image: MaterialUiIcon },
      { name: "Ant Design", image: AntDesignIcon },
    ],
  },
  {
    title: "Working knowledge",
    summary: "Enough to work well with backend and platform teams.",
    skills: [
      { name: "REST APIs", image: RestApiIcon },
      { name: "WebSockets", image: SocketIoIcon },
      { name: "Node.js", image: NodeJsIcon },
      { name: "PostgreSQL", image: PostgreSQLIcon },
      { name: "Docker", image: DockerIcon },
      { name: "CI/CD", image: GithubActionsIcon },
      { name: "Go", image: GoIcon },
    ],
  },
];

/** Other names the tags use for a skill above. */
export const skillAliases: Record<string, string> = {
  "REST API": "REST APIs",
  MCP: "MCP tools",
  // Express runs on Node.js, and Supabase is hosted PostgreSQL.
  Express: "Node.js",
  Supabase: "PostgreSQL",
};

export const publications: Publication[] = [
  {
    title:
      "A Scalable Cross-Border Payment System based on Consortium Blockchain Ensuring Auditability",
    authors: ["Avishek Roy", "Md. Ahsan Habib", "Shahid Hasan", "Abu Taher Md Shifat"],
    authorPosition: "First author",
    description:
      "A cross-border payment system on a consortium blockchain, designed for scale, transparency and auditability.",
    venue: "IEEE EICT 2023",
    datePublished: "2023-12-07",
    url: "https://ieeexplore.ieee.org/document/10427617",
    doi: "10.1109/eict61409.2023.10427617",
  },
  {
    title:
      "Sociala: An Incentivized Decentralized Social Media for Writers based on Blockchain using modified Delegated Proof of Stake",
    authors: ["Shahid Hasan", "Md. Ahsan Habib", "Avishek Roy", "Abu Taher Md Shifat"],
    authorPosition: "Third author",
    description:
      "A blockchain framework that rewards writers, using a modified consensus method for better stability.",
    venue: "ACM NSysS 2023",
    datePublished: "2023-12-21",
    url: "https://dl.acm.org/doi/10.1145/3629188.3629198",
    doi: "10.1145/3629188.3629198",
  },
  {
    title: "QEdu: A Quantum-Safe Blockchain Framework to Secure and Verify Educational Credentials",
    authors: ["Abu Taher Md Shifat", "Md. Ahsan Habib", "Shahid Hasan", "Avishek Roy"],
    authorPosition: "Fourth author",
    description:
      "A consortium blockchain that protects educational credentials with quantum-safe cryptography.",
    venue: "IEEE ICCIT 2023",
    datePublished: "2023-12-13",
    url: "https://ieeexplore.ieee.org/document/10441286",
    doi: "10.1109/iccit60459.2023.10441286",
  },
];

export const education = {
  school: "Khulna University of Engineering & Technology (KUET)",
  degree: "BSc in Computer Science and Engineering",
  date: "2019 to 2024",
  highlights: [
    "Three published papers on blockchain systems",
    "9th in the KUET Math Olympiad, 2019",
    "48th in the intra-university Capture the Flag security contest",
    "28+ security rooms completed on TryHackMe",
  ],
  earlier: [
    "Higher Secondary Certificate, Science: Notre Dame College, Dhaka (2016 to 2018)",
    "Secondary School Certificate, Science: Seroil Govt. High School, Rajshahi (2016)",
  ],
};
