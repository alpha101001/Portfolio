import type { StaticImageData } from "next/image";
import AllThingsApiLogo from "../assets/AllThingsAPI.webp";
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
import ShadhinMusicLogo from "../assets/ShadhinMusic.svg";
import SocketIoIcon from "../assets/SocketIO.svg";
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
  date: string;
  location: string;
  impactBullets: string[];
  skills: string[];
  caseStudySlug?: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  company: string;
  role: string;
  date?: string;
  image: StaticImageData;
  /** One sentence for cards, search results and share previews. */
  summary: string;
  metrics: Metric[];
  problem: string;
  work: string[];
  result: string;
  tags: string[];
  website: { label: string; url: string };
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  links: { label: string; url: string }[];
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
  role: "Frontend Engineer",
  stackLine: "React · Next.js · TypeScript",
  headline: "I make React and Next.js products fast and findable.",
  valueProposition:
    "Building production interfaces since 2022: music streaming, real-time ERP and API tooling. I use Claude Code and Codex to move faster, and I review every change before it ships.",
  /** Written in the third person so it still makes sense when quoted on its own. */
  about:
    "Avishek Roy is a frontend engineer in Dhaka, Bangladesh, specializing in React, Next.js and TypeScript. At Shadhin Music, Avishek raised the web app's Lighthouse score from 42 to 85 and grew its discoverable pages from 2 to more than 500. Avishek has worked remotely for clients and teams in the USA and is open to remote roles worldwide.",
  email: "csekuet.avi.053@gmail.com",
  location: "Dhaka, Bangladesh",
  timeZone: "UTC+6",
  availability: "Open to remote frontend roles",
  github: "https://github.com/alpha101001",
  linkedin: "https://www.linkedin.com/in/avishek-roy-/",
  leetcode: "https://leetcode.com/u/x64bit/",
  tryHackMe: "https://tryhackme.com/p/64bitX",
  resumePath: "/Avishek_Roy_Frontend_Engineer.pdf",
};

export const facts: { label: string; value: string }[] = [
  { label: "Role", value: "Frontend engineer at Shadhin Music" },
  { label: "Core stack", value: "React, Next.js, TypeScript" },
  { label: "Experience", value: "Building for the web since June 2022" },
  { label: "AI workflow", value: "Claude Code and Codex, with human review" },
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

export const caseStudies: CaseStudy[] = [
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
      "The web app scored 42 in Lighthouse, so visitors waited too long for the page to become useful. Search engines could discover only two pages, which left almost no room for organic growth.",
    work: [
      "Reworked code structure and rendering in the Next.js app to cut the time before a page is useful.",
      "Built dynamic rendering and page generation, so content gets its own page that search engines can find.",
      "Built responsive interfaces with Zustand for state, connected to backend APIs with access control and data validation.",
      "Used AI-assisted workflows to move faster, with code review on every change.",
    ],
    result:
      "The Lighthouse score doubled from 42 to 85, and discoverable pages went from 2 to more than 500.",
    tags: ["Next.js", "JavaScript", "Tailwind CSS", "Zustand", "SEO"],
    website: { label: "Visit shadhinmusic.com", url: "https://shadhinmusic.com/" },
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
      "People running ERP workflows needed dashboards that show the same live data to everyone, and that stay responsive when the tables get large.",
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
    role: "Software Engineer",
    image: AllThingsApiLogo,
    summary:
      "Gave a legacy React codebase shared standards, a reusable component library, translations and role-based access.",
    metrics: [],
    problem:
      "The codebase had grown without shared standards. Similar screens were built in different ways, and access rules for different user roles were hard to extend safely.",
    work: [
      "Introduced code standards with TypeScript and ESLint to catch bugs before release.",
      "Built a reusable component library to replace one-off screens.",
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
    title: "Buddy Script",
    description:
      "Social app with a feed, comments and likes, plus multi-factor sign-in and row-level security in the database.",
    tags: ["Next.js 16", "TypeScript", "Supabase"],
    links: [
      { label: "Live", url: "https://buddy-script-beryl.vercel.app/" },
      { label: "Code", url: "https://github.com/alpha101001/Buddy-Script" },
    ],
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
    title: "This portfolio",
    description:
      "Next.js static export on GitHub Pages. Every page is ready-made HTML, so it works before JavaScript loads.",
    tags: ["Next.js 16", "TypeScript", "Tailwind CSS 4"],
    links: [{ label: "Code", url: "https://github.com/alpha101001/Portfolio" }],
  },
];

export const coursework: { title: string; url: string }[] = [
  { title: "SQL and PL/SQL database project", url: "https://github.com/alpha101001/DBMS_Project" },
  {
    title: "ASP.NET blogging site",
    url: "https://github.com/alpha101001/Blogging-Site-Web-Project---ASP.NET-",
  },
];

export const experiences: Experience[] = [
  {
    id: "shadhin-music",
    image: ShadhinMusicLogo,
    role: "Software Engineer",
    company: "Shadhin Music",
    date: "August 2025 to present",
    location: "Dhaka, on-site",
    impactBullets: [
      "Raised the Google Lighthouse score from 42 to 85 through rendering and code-structure work.",
      "Grew discoverable pages from 2 to more than 500 with dynamic rendering.",
      "Built secure, responsive features with Zustand and backend API integration.",
      "Used AI-assisted workflows to ship faster, with code review on every change.",
    ],
    skills: ["Next.js", "JavaScript", "Tailwind CSS", "Zustand", "SEO"],
    caseStudySlug: "shadhin-music",
  },
  {
    id: "lynorg",
    image: LynorgLogo,
    role: "Software Engineer",
    company: "Lynorg Technologies Limited",
    date: "January 2025 to July 2025",
    location: "Dhaka, on-site",
    impactBullets: [
      "Built ERP dashboards and data-heavy interfaces with React and Ant Design.",
      "Added WebSocket updates that keep operational screens in sync.",
      "Optimized rendering for large datasets and complex component trees.",
      "Integrated and tested REST APIs with the backend engineers.",
    ],
    skills: ["React", "JavaScript", "Ant Design", "Redux Toolkit", "WebSockets"],
    caseStudySlug: "lynorg-erp",
  },
  {
    id: "sense-respond",
    image: SenseRespondLogo,
    role: "Software Engineer",
    company: "Sense & Respond Software LLC",
    date: "June 2024 to December 2024",
    location: "Remote, USA",
    impactBullets: [
      "Built and maintained scalable React applications with TypeScript and Material UI.",
      "Set code standards and security practices with ESLint, which reduced production bugs.",
      "Improved load time and responsiveness with code splitting and a cleaner architecture.",
    ],
    skills: ["React", "TypeScript", "Material UI", "Redux Toolkit", "ESLint"],
  },
  {
    id: "freelance",
    image: FreelanceLogo,
    role: "Frontend Developer",
    company: "Freelance",
    date: "June 2022 to May 2024",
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
    title: "AI-assisted engineering",
    summary: "Agents draft and explore. I decide, review and test.",
    skills: [
      { name: "Claude Code", image: AnthropicIcon },
      { name: "Codex" },
      { name: "Cursor", image: CursorIcon },
      { name: "MCP tools", image: MCPToolsIcon },
      { name: "Agent Skills", image: AgentSkillsIcon },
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
