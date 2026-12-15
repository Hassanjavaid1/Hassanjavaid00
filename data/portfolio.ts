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
  summary: string;
};

export type ToolkitGroup = {
  label: string;
  items: string[];
};

export const profile = {
  name: "Hassan Javaid",
  role: "Full-Stack Developer",
  availability: "Open to work",
  email: "hassanjavaid159@gmail.com",
  github: "https://github.com/Hassanjavaid1",
  linkedin: "https://www.linkedin.com/in/hassan-javaid159/",
  linkedinLabel: "LinkedIn @hassan-javaid159",
  headlineLead: "Full-stack web apps &",
  headlineEmphasis: "WordPress",
  headlineTail: "builds, shipped end to end.",
  intro:
    "I build React and Next.js interfaces, Node.js and MySQL backends, and responsive WordPress sites for founders, teams, and agencies.",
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
    tagline: "Image hosting with URL-driven resizing and format conversion.",
    summary:
      "Upload an image once and serve resized, compressed, or format-converted versions directly from URL query parameters—no signup required.",
    image: "/projects/imaginghub.png",
    alt: "ImagingHub web app showing drag-and-drop image upload and URL transformation controls",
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
        "ImagingHub gives developers and users instant image hosting with live URL transformations—upload once, then adjust dimensions, compression, or format on demand.",
      problem:
        "Quickly hosting and resizing assets usually forces account creation or manually exporting multiple sizes before uploading.",
      architecture:
        "A React and TypeScript client talks to a Node.js/Express API backed by MySQL for upload records and Cloudflare R2 (via the AWS S3 SDK) for object storage, with Sharp processing image transforms on request.",
      highlights: [
        "Real-time width, height, quality, and format transforms (WebP, JPEG, PNG, AVIF, TIFF, GIF) via ?w, ?h, ?q, and ?f query parameters.",
        "Session-scoped upload history and deletion using an X-User-Id header—zero onboarding friction.",
        "Built-in URL playground to preview size, quality, and format settings before copying the asset link.",
        "End-to-end upload, history retrieval, and R2 + MySQL cleanup on delete.",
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
    tagline: "URL shortener with persistent link history and click tracking.",
    summary:
      "Turn long URLs into short links backed by MySQL, with duplicate detection, one-click copy, and persistent click tracking.",
    image: "/projects/linkify.png",
    alt: "Linkify web app displaying URL shortening input and click history table",
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MySQL"],
    liveUrl: "https://linkify-shortener.vercel.app/",
    repoUrl: "https://github.com/Hassanjavaid1/url_shortener",
    caseStudy: {
      overview:
        "Linkify shortens long links and preserves a searchable history table showing every original link, short code, click count, and creation date.",
      problem:
        "Simple URL shorteners often drop history after a refresh or skip tracking how many times a link is visited.",
      architecture:
        "A React frontend paired with an Express REST API and MySQL database manages URL validation, duplicate checks, unique short-code generation, and redirect click updates.",
      highlights: [
        "Collision-safe short-code generation with per-user duplicate URL detection.",
        "Persistent MySQL table storing original URLs, short links, click counts, and timestamps.",
        "Redirect endpoint that increments click counts atomically before forwarding visitors.",
        "Responsive history table with one-click clipboard copy and validation feedback.",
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
    subtitle: "Web apps & REST APIs",
    description:
      "Full-stack applications built with React, Next.js, TypeScript, Node.js, and MySQL—from UI components to database queries.",
    deliverables: [
      "React & Next.js interfaces in TypeScript",
      "Node.js & Express REST APIs",
      "MySQL schemas, queries & data workflows",
      "Feature builds & frontend/backend subcontracting",
    ],
    idealFor: "Product teams, founders, and agencies needing custom full-stack engineering.",
  },
  {
    number: "02",
    slug: "wordpress",
    title: "WordPress Development",
    subtitle: "Custom layouts & maintenance",
    description:
      "Responsive WordPress websites built for businesses and agencies—structured for fast loading, search readiness, and easy updates.",
    deliverables: [
      "Custom page layouts & responsive theme styling",
      "Site navigation, content structure & landing pages",
      "On-page SEO & speed optimization",
      "Subcontracting support & ongoing updates",
    ],
    idealFor: "Businesses and agency partners looking for fast, maintainable WordPress sites.",
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "Techelix",
    role: "Full Stack Developer",
    dates: "Oct 2025 – Aug 2026",
    summary:
      "Worked as a full-stack developer on the Spark membership revamp, taking it from design through development.",
  },
  {
    company: "CBS Pakistan",
    role: "Frontend Developer Intern",
    dates: "Nov 2024 – Feb 2025",
    summary:
      "Worked as a frontend developer intern on the company website.",
  },
];

export const about = {
  heading: "Building across the full stack, without the extra layers.",
  paragraphs: [
    "I'm Hassan Javaid, a full-stack developer focused on React, Next.js, Node.js, and MySQL, alongside WordPress builds. At Techelix, I took the Spark membership revamp from design to development, after starting out on the company website during my internship at CBS Pakistan.",
    "I prefer straightforward code, fast interfaces, and clear communication—working independently on freelance builds or alongside teams as a subcontractor.",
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
