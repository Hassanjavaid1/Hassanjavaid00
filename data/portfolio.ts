export type ProjectCategory = "custom" | "wordpress";

export type ProjectCaseStudy = {
  overview: string;
  problem: string;
  architecture: string;
  highlights: string[];
  deployment: string;
};

export type Project = {
  id: string;
  index: string;
  name: string;
  category: ProjectCategory;
  categoryLabel: string;
  tagline: string;
  summary: string;
  image: string;
  alt: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  caseStudy: ProjectCaseStudy;
};

export type ServiceCategory = {
  number: string;
  slug: ProjectCategory;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  idealFor: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  dates: string;
  type?: string;
};

export type ToolkitGroup = {
  label: string;
  items: string[];
};

export const profile = {
  name: "Hassan Javaid",
  role: "Full-stack Developer",
  location: "Karachi · Remote",
  availability: "Open to work",
  email: "hassanjavaid159@gmail.com",
  github: "https://github.com/Hassanjavaid1",
  linkedin: "https://www.linkedin.com/in/hassan-javaid159/",
  linkedinLabel: "LinkedIn @hassan-javaid159",
  headlineLead: "Building",
  headlineEmphasis: "simple, intuitive",
  headlineTail: "web systems.",
  intro:
    "I turn complex ideas into simple, intuitive experiences backed by reliable APIs and thoughtfully designed systems.",
  coreStack: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express",
    "MySQL",
    "Tailwind CSS",
    "WordPress",
  ],
};

export const projectCategories: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "custom", label: "Custom Development" },
  { id: "wordpress", label: "WordPress" },
];

export const projects: Project[] = [
  {
    id: "imaginghub",
    index: "01",
    name: "ImagingHub",
    category: "custom",
    categoryLabel: "Custom Development",
    tagline: "Image hosting and on-demand transformations.",
    summary:
      "A full-stack image hosting and processing platform built for instant uploads, durable object storage, and URL-parameter image transformations without requiring user signup.",
    image: "/projects/imaginghub.png",
    alt: "ImagingHub dark web application showing drag-and-drop image upload interface and Sharp transformation banner",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MySQL",
      "Cloudflare R2",
      "Sharp",
    ],
    liveUrl: "https://imaginghub.vercel.app/",
    repoUrl: "https://github.com/Hassanjavaid1/imagingHub101",
    caseStudy: {
      overview:
        "ImagingHub lets visitors upload images once and serve resized, compressed, or format-converted assets directly from clean URL parameters.",
      problem:
        "Standard upload flows often require account onboarding or manual re-exporting whenever an application needs different image dimensions or modern formats.",
      architecture:
        "A React + TypeScript frontend communicates with a Node.js and Express API backed by MySQL for media records and Cloudflare R2 (via the AWS S3 SDK) for object storage. Sharp processes transform requests on the fly.",
      highlights: [
        "On-the-fly width, height, quality, and format transforms (WebP, JPEG, PNG, AVIF, TIFF, GIF) via ?w, ?h, ?q, and ?f query parameters.",
        "Anonymous user-scoped upload history and deletion powered by X-User-Id header tracking—no signup barrier.",
        "Interactive transformation playground so users can test dimensions, compression, and output formats before copying the asset URL.",
        "Full upload, history retrieval, and object deletion pipeline across MySQL and Cloudflare R2.",
      ],
      deployment: "Frontend on Vercel · API on Render · Object storage on Cloudflare R2",
    },
  },
  {
    id: "linkify",
    index: "02",
    name: "Linkify",
    category: "custom",
    categoryLabel: "Custom Development",
    tagline: "Short links with a history of every link you create.",
    summary:
      "A full-stack URL shortening service focused on fast link generation, duplicate detection, and persistent click tracking backed by MySQL.",
    image: "/projects/linkify.png",
    alt: "Linkify web application displaying the URL input bar and short-link click history table",
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MySQL"],
    liveUrl: "https://linkify-shortener.vercel.app/",
    repoUrl: "https://github.com/Hassanjavaid1/url_shortener",
    caseStudy: {
      overview:
        "Linkify converts long URLs into shareable short links while keeping a persistent, per-session history table with click analytics and creation timestamps.",
      problem:
        "Many lightweight link shorteners behave as stateless demos or lose track of previously shortened URLs once a visitor leaves the page.",
      architecture:
        "A React frontend paired with an Express REST API and MySQL database handles URL validation, duplicate checks, unique short-code generation, and atomic redirect click counting.",
      highlights: [
        "Collision-safe short-link generation with duplicate URL detection scoped per user identifier.",
        "Persistent MySQL storage tracking original URLs, short codes, click counts, and creation dates.",
        "Dedicated redirect endpoint that updates click counters before forwarding visitors to the target URL.",
        "Responsive link history view with one-click clipboard copy and toast feedback.",
      ],
      deployment: "Frontend on Vercel · Backend API on Render · Database on MySQL",
    },
  },
];

export const services: ServiceCategory[] = [
  {
    number: "01",
    slug: "custom",
    title: "Custom Development",
    subtitle: "Full-stack applications & APIs",
    description:
      "End-to-end web applications engineered with React, Next.js, TypeScript, Node.js, and SQL databases—focused on clean architecture, responsive interfaces, and dependable REST backends.",
    deliverables: [
      "Responsive React & Next.js interfaces in TypeScript",
      "RESTful APIs with Node.js & Express",
      "Relational database schemas & queries in MySQL / SQL",
      "Interactive utilities, dashboards & media workflows",
    ],
    idealFor: "Startups, founders, and teams needing custom web software or frontend/backend subcontracting.",
  },
  {
    number: "02",
    slug: "wordpress",
    title: "WordPress Development",
    subtitle: "Tailored sites & dependable delivery",
    description:
      "Clean, responsive WordPress builds designed for solo businesses, agencies, and subcontractors who need structured content, accessible layouts, and reliable site maintenance.",
    deliverables: [
      "Custom page layouts & responsive theme styling",
      "Clean navigation, content architecture & landing pages",
      "Technical SEO structure & performance-minded setup",
      "Subcontracting support for ongoing client updates",
    ],
    idealFor: "Businesses and agency partners looking for fast, maintainable WordPress websites.",
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "Techelix",
    role: "Full Stack Developer",
    dates: "Oct 2025 – Aug 2026",
  },
  {
    company: "CBS Pakistan",
    role: "Frontend Developer Intern",
    dates: "Nov 2024 – Feb 2025",
  },
];

export const about = {
  heading: "Thoughtful engineering across frontend, APIs, and the web.",
  paragraphs: [
    "I'm Hassan Javaid, a full-stack developer based in Karachi working remotely with clients and product teams. I focus on turning complex technical requirements into calm, intuitive interfaces backed by solid API and database architecture.",
    "Available for freelance engagements and subcontracting across both custom React/Next.js/Node.js web applications and WordPress builds.",
  ],
  toolkit: [
    {
      label: "Frontend",
      items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5 & CSS3", "Tailwind CSS"],
    },
    {
      label: "Backend & Data",
      items: ["Node.js", "Express", "MySQL / SQL", "REST APIs"],
    },
    {
      label: "Platforms & Tooling",
      items: ["WordPress", "Cloudflare R2", "Git & GitHub", "Vercel & Render"],
    },
  ] satisfies ToolkitGroup[],
};
