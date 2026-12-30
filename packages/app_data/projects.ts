import type { BrandedItemKey } from "./branded_items";

export type Project = {
  name: string;
  imageUrl: string;
  projectUrl?: string;
  githubUrl?: string;
  readMore?: string;
  year: string;
  description: string;
  tech: BrandedItemKey[];
  kind: "client" | "personal" | "startup";
  featured: boolean;
};

type ProjectVersion = Pick<
  Project,
  "year" | "description" | "tech" | "imageUrl"
> & {
  version: string;
};

// Each detail page has one primary project for metadata and live links.
type ProjectEntry = Project & {
  version?: string;
  otherVersions?: ProjectVersion[];
};

export const projects: ProjectEntry[] = [
  {
    name: "LINJA",
    kind: "startup",
    imageUrl: "/projects/linja-2026.webp",
    projectUrl: "https://linja.ai",
    year: "2026",
    description:
      "AI-powered tool for managing live music events. Includes artist, event and venue management as well as ticket sales.",
    tech: [
      "REACT",
      "CONVEX",
      "CLERK",
      "TANSTACK_ROUTER_2",
      "RESEND",
      "RAILWAY",
      "STRIPE",
      "SUPABASE",
    ],
    featured: true,
  },
  {
    name: "HSL Live",
    kind: "personal",
    imageUrl: "/projects/hsl-real-time-2026.webp",
    projectUrl: "https://hsl-live.pionblanc.fi",
    readMore: "/hsl-real-time",
    year: "2026",
    description: "Real-time vehicle locations for Helsinki public transport.",
    tech: ["REACT", "VERCEL"],
    featured: false,
  },
  {
    name: "Speed reader",
    kind: "personal",
    imageUrl: "/projects/speed-reader-2026.webp",
    projectUrl: "https://speedread.pionblanc.fi",
    readMore: "/speed-reader",
    year: "2026",
    description:
      "A lightweight .epub ebook reader with RSVP (Rapid Serial Visual Presentation) capability.",
    tech: ["REACT", "VERCEL"],
    featured: false,
  },
  {
    name: "Wedding site",
    kind: "personal",
    imageUrl: "/projects/wedding-site-2026.webp",
    readMore: "/wedding-site",
    year: "2026",
    description:
      "Wedding site to inform guests about the wedding details. Includes schedule, sign-up, and other information as well as a photo album",
    tech: ["REACT", "TANSTACK_ROUTER_1", "BUN", "CONVEX", "VERCEL", "R2"],
    featured: false,
  },
  {
    name: "matkalla.kotimaassa.fi",
    kind: "client",
    imageUrl: "/projects/kotimaassa-fi-2025-2026.webp",
    projectUrl: "https://matkalla.kotimaassa.fi",
    year: "2025–2026",
    description:
      "AI-powered search engine for Finnish travel destinations with customizable filters and sorting options using RAG-pipeline",
    tech: [
      "TANSTACK_START_2",
      "REACT",
      "PNPM",
      "PYTHON",
      "POSTGRESQL",
      "WORKOS",
      "RAILWAY",
      "OPEN_ROUTER",
      "GPT_6_1_LUNA",
      "JEV",
    ],
    featured: true,
  },
  {
    name: "TUI portfolio",
    kind: "personal",
    imageUrl: "/projects/tui-portfolio-2026.webp",
    readMore: "/tui-portfolio",
    year: "2026",
    description:
      "Terminal twin of this portfolio site (ssh terminal.janharkonen.fi).",
    tech: ["GOLANG", "BUBBLETEA", "CLOUDFLARE_TUNNELS", "RASPBERRY_PI"],
    featured: true,
  },
  {
    name: "Secure receipt share",
    kind: "personal",
    imageUrl: "/projects/secure-receipt-share-2026.webp",
    projectUrl: "https://securereceiptshare.janharkonen.fi",
    readMore: "/secure-receipt-share",
    year: "2026",
    description: "Secure way to share receipts with colleagues.",
    tech: [
      "TANSTACK_START_1",
      "REACT",
      "BUN",
      "CONVEX",
      "BETTERAUTH",
      "RAILWAY",
    ],
    featured: false,
  },
  {
    name: "Trip planner",
    kind: "personal",
    imageUrl: "/projects/trip-planner-2025.webp",
    readMore: "/trip-planner",
    year: "2025",
    description:
      "Website for travel details of a 3-day trip for 60 people. Time-table, relevant links and FAQ.",
    tech: ["NEXTJS", "BUN", "CONVEX", "VERCEL"],
    featured: false,
  },
  {
    name: "SyncSpace",
    kind: "personal",
    version: "V2",
    imageUrl: "/projects/syncspace-2026.webp",
    projectUrl: "https://syncspace.janharkonen.fi",
    readMore: "/syncspace",
    year: "2026",
    description:
      "Organize shared checklists into pages and workspaces, with changes synced in real time.",
    tech: ["REACT", "CONVEX", "TANSTACK_ROUTER_2", "CLERK", "RAILWAY"],
    featured: true,
    otherVersions: [
      {
        version: "V1",
        imageUrl: "/projects/syncspace-2025.webp",
        year: "2025",
        description:
          "A shared checklist that updates for everyone as tasks are added or checked off.",
        tech: ["NEXTJS", "CONVEX", "CLERK", "VERCEL"],
      },
    ],
  },
  {
    name: "Piggybank",
    kind: "personal",
    imageUrl: "/projects/piggybank-2025.webp",
    githubUrl: "https://github.com/janharkonen/piggybank",
    year: "2025",
    description: "Personal finance tracker",
    tech: ["NEXTJS", "CONVEX", "GOLANG", "NEON_OLD", "POSTGRESQL"],
    featured: false,
  },
  {
    name: "ÉclairDB",
    kind: "personal",
    imageUrl: "/projects/eclairdb-2025.webp",
    readMore: "/eclairdb",
    year: "2025",
    description:
      "Lightning-fast PostgreSQL database exploration with intuitive search and filtering capabilities",
    tech: ["VUE", "GOLANG", "GITHUBACTIONS", "AWS"],
    featured: false,
  },
  {
    name: "One source of truth",
    kind: "personal",
    version: "Go",
    imageUrl: "/projects/one-source-of-truth-2025.webp",
    readMore: "/one-source-of-truth",
    year: "2025",
    description:
      "Search over 100,000 products with an in-memory Go map indexed by supplier.",
    tech: ["NEXTJS", "GOLANG", "GIN", "DOCKER_1", "HETZNER"],
    featured: false,
    otherVersions: [
      {
        version: "Redis",
        imageUrl: "/projects/one-source-of-truth-2025.webp",
        year: "2025",
        description:
          "Search over 100,000 products with RediSearch indexes on every product field.",
        tech: [
          "NEXTJS",
          "REDIS",
          "REDISEARCH",
          "REDISJSON",
          "DOCKER_1",
          "HETZNER",
        ],
      },
    ],
  },
  {
    name: "cdx",
    kind: "personal",
    imageUrl: "/projects/cdx-2025.webp",
    githubUrl: "https://github.com/janharkonen/cdx",
    readMore: "/cdx",
    year: "2025",
    description: "Bash CLI tool to cd into directories 10x faster",
    tech: ["BASH"],
    featured: false,
  },
  {
    name: "PicAPI",
    kind: "personal",
    imageUrl: "/projects/picapi-2025.webp",
    githubUrl: "https://github.com/janharkonen/picapi",
    readMore: "/picapi",
    year: "2025",
    description:
      "API for manipulating images directly from URL parameters + platform to save own pictures in the cloud",
    tech: ["VANILLAJS", "PYTHON", "SQLITE", "HETZNER"],
    featured: true,
  },
  {
    name: "Progress tracker",
    kind: "personal",
    version: "Web V2",
    imageUrl: "/projects/progress-tracker-2025.webp",
    readMore: "/progress-tracker",
    year: "2025",
    description:
      "Track how well each ensemble member knows each song, with live updates over WebSockets.",
    tech: ["SVELTE", "BUN", "REDIS", "DOCKER_1", "GITHUBACTIONS", "AZURE"],
    featured: false,
    otherVersions: [
      {
        version: "Web V1",
        imageUrl: "/projects/progress-tracker-web-v1.webp",
        year: "2025",
        description:
          "The first shared song tracker, with a Node.js WebSocket server and Redis on AWS.",
        tech: ["SVELTE", "NODEJS_OLD", "REDIS", "DOCKER_1", "AWS"],
      },
      {
        version: "Android",
        imageUrl: "/projects/progress-tracker-2021.webp",
        year: "2021",
        description:
          "A personal Android app I used to color-code my progress while memorizing 40 songs.",
        tech: ["JAVA", "ANDROIDSTUDIO"],
      },
    ],
  },
  {
    name: "Offer generator",
    kind: "client",
    version: "V3",
    imageUrl: "/projects/offer-generator-2024-2025.webp",
    projectUrl: "https://uusi.tarjousgeneraattori.pionblanc.fi",
    readMore: "/offer-generator",
    year: "2024–2025",
    description:
      "Generate PDF offers from a searchable catalogue of over 100,000 products.",
    tech: ["REACT", "PYTHON", "POSTGRESQL", "DOCKER_1", "HETZNER"],
    featured: true,
    otherVersions: [
      {
        version: "V2",
        imageUrl: "/projects/offer-generator-v2.webp",
        year: "2024",
        description:
          "The first web version moved offer creation into the browser with React and a Flask API.",
        tech: [
          "REACT",
          "REDUX",
          "PYTHON",
          "FLASK_OLD",
          "MSSQLSERVER",
          "VERCEL",
        ],
      },
      {
        version: "V1",
        imageUrl: "/projects/offer-generator-v1.webp",
        year: "2024",
        description:
          "A Python desktop prototype for creating offers from product data in CSV files and later SQL Server.",
        tech: ["PYTHON", "PANDAS", "TKINTER", "MSSQLSERVER"],
      },
    ],
  },
  {
    name: "Portfolio site",
    kind: "personal",
    version: "V3",
    year: "2026",
    imageUrl: "/projects/portfolio-site-2024-2026.webp",
    readMore: "/portfolio-site",
    description:
      "This site, built with Astro to showcase my work, education and projects.",
    tech: ["ASTRO", "TAILWIND", "RAILWAY"],
    featured: false,
    otherVersions: [
      {
        version: "V2",
        imageUrl: "/images/portfolio-site-v1.png",
        year: "2025",
        description:
          "A Next.js rebuild of my portfolio with a light and dark theme.",
        tech: ["NEXTJS", "REACT", "TAILWIND", "SHADCN", "VERCEL"],
      },
      {
        version: "V1",
        imageUrl: "/projects/portfolio-site-v1.webp",
        year: "2024",
        description:
          "My first developer portfolio, built with React and Vite and deployed on Vercel.",
        tech: ["REACT", "VITE_OLD", "TAILWIND", "SHADCN", "VERCEL"],
      },
    ],
  },
  {
    name: "Lens and mirror simulator",
    kind: "personal",
    imageUrl: "/projects/lens-and-mirror-simulator-2015.webp",
    readMore: "/lens-mirror-simulator",
    year: "2015",
    description:
      "Desktop GUI for simulating the trajectory of a laser beam through curved lenses and mirrors",
    tech: ["PYTHON"],
    featured: false,
  },
];

const cards: Project[] = projects.flatMap(
  ({ name, version, otherVersions = [], ...project }) => [
    { ...project, name: version ? `${name} (${version})` : name },
    ...otherVersions.map(({ version, ...details }) => ({
      ...details,
      name: `${name} (${version})`,
      readMore: project.readMore,
      kind: project.kind,
      featured: false,
    })),
  ],
);

export const projectCards = [
  ...cards.filter((card) => card.featured),
  ...cards
    .filter((card) => !card.featured)
    .sort((a, b) => b.year.localeCompare(a.year)),
];

export default projects;
