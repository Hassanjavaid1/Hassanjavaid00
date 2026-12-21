export type ProjectCategory = "custom" | "wordpress";

export type ProjectCaseStudy = {
  overview: string;
  problem: string;
  architecture: string;
  highlights: string[];
  deployment: string;
};

export type ProjectSlide = {
  src: string;
  alt: string;
  label: string;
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
  slides?: ProjectSlide[];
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

export type WorkflowHighlight = {
  index: string;
  title: string;
  description: string;
};

export const profile = {
  name: "Hassan Javaid",
  role: "Full Stack Developer",
  availability: "Open to work",
  email: "hassanjavaid159@gmail.com",
  github: "https://github.com/Hassanjavaid1",
  linkedin: "https://www.linkedin.com/in/hassan-javaid159/",
  linkedinLabel: "LinkedIn @hassan-javaid159",
  headlineLead: "Full Stack web apps &",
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
    id: "edge-solar",
    index: "01",
    name: "Edge Solar",
    category: "custom",
    categoryLabel: "Custom Development",
    tagline: "Residential solar & LFP battery platform with live savings calculator.",
    summary:
      "Concept build for a residential solar and home battery brand featuring a multi-currency savings calculator, 4-step quote configurator, and 24/7 power-flow simulator.",
    image: "/projects/edgesolar.png",
    alt: "Edge Solar homepage showing floating frosted-glass navigation, golden-hour solar installer hero, and electric lime estimate CTAs",
    slides: [
      {
        src: "/projects/edgesolar.png",
        alt: "Edge Solar homepage showing floating frosted-glass navigation, golden-hour solar installer hero, and electric lime estimate CTAs",
        label: "Hero & Trust Architecture",
      },
      {
        src: "/projects/edgesolar-calculator.jpg",
        alt: "Edge Solar interactive PKR savings calculator and residential solar package tiers",
        label: "Interactive Savings Calculator",
      },
      {
        src: "/projects/edgesolar-estimate.jpg",
        alt: "Edge Solar 4-step system configurator paired with a live system preview card and WhatsApp quote CTA",
        label: "4-Step Quote Configurator",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zod",
      "Next.js API Routes",
      "JSON-LD SEO",
    ],
    liveUrl: "https://edgesolar.vercel.app/",
    repoUrl: "https://github.com/Hassanjavaid1/edgeSolar",
    caseStudy: {
      overview:
        "Concept Build · Clean Energy & Home Services. Edge Solar is a conversion-focused multi-page marketing and lead-generation site designed to turn residential visitors into qualified solar and battery consultation bookings.",
      problem:
        "Most local energy and home-service sites rely on slow static brochures and generic contact forms, forcing homeowners to call just to understand rough system sizing or battery backup value.",
      architecture:
        "Built with Next.js App Router, TypeScript, and Tailwind CSS across six dedicated routes (/, /solutions, /installations, /estimate, /about, /contact), backed by Zod-validated Next.js API Route Handlers (/api/estimate, /api/contact), next/image optimization, sitemap/robots generation, and HomeAndConstructionBusiness JSON-LD.",
      highlights: [
        "Interactive Solar + Battery Savings Calculator with live USD/EUR/GBP currency switching, monthly bill slider, battery toggle, and instant kW sizing, bill-offset, and 25-year savings projections.",
        "4-step glassmorphic Estimate Configurator synced live to a System Preview card with animated SVG energy-flow routing and instant server-side proposal confirmation.",
        "Interactive 24/7 Power Flow Simulator on /solutions demonstrating Sunny Day, Evening Peak, and 0ms Grid Outage switchover scenarios.",
        "Filterable residential installations showcase with engineering spec modals and an interactive FAQ accordion.",
      ],
      deployment: "Full-stack Next.js App Router & API Routes deployed on Vercel",
    },
  },
  {
    id: "clear-smile",
    index: "02",
    name: "ClearSmile Dental",
    category: "custom",
    categoryLabel: "Custom Development",
    tagline:
      "Conversion-focused dental & aesthetic clinic platform with drag-to-compare smile gallery and 3-step WhatsApp booking.",
    summary:
      "Multi-page clinical website built for dental and aesthetic practices featuring an interactive before/after smile slider, live PKR/USD fee guide, 3-step Zod-backed appointment scheduler, and Dentist JSON-LD SEO.",
    image: "/projects/clearsmile-hero.jpg",
    alt: "ClearSmile Dental homepage hero featuring deep navy utility bar, calm clinical photography, Google rating badge, and new-patient smile assessment offer card",
    slides: [
      {
        src: "/projects/clearsmile-hero.jpg",
        alt: "ClearSmile Dental homepage hero with deep navy utility bar, dentist consultation photography, Google rating badge, and new-patient offer card",
        label: "Hero & New-Patient Offer",
      },
      {
        src: "/projects/clearsmile-before-after.jpg",
        alt: "Interactive drag-to-compare before and after smile gallery showing porcelain veneers transformation and clinical case details",
        label: "Before / After Smile Slider",
      },
      {
        src: "/projects/clearsmile-pricing.jpg",
        alt: "Transparent PKR and USD treatment fee guide table paired with the dark navy New Patient Smile Assessment offer card",
        label: "Transparent Fee Guide",
      },
      {
        src: "/projects/clearsmile-booking.jpg",
        alt: "Three-step online dental appointment scheduler with treatment selector and instant WhatsApp confirmation flow",
        label: "3-Step Online Booking",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zod",
      "Next.js API Routes",
      "JSON-LD SEO",
    ],
    liveUrl: "https://clearsmile-clinic.vercel.app/",
    repoUrl: "https://github.com/Hassanjavaid1/ClearSmile",
    caseStudy: {
      overview:
        "Concept Build · Healthcare & Local Lead Generation. ClearSmile Dental is a light-mode, clinical-trust website engineered to convert anxious first-time visitors into booked appointments while serving as a rapidly rebrandable architecture for dental practices and performance agencies.",
      problem:
        "Most dental and aesthetic clinic websites hide pricing behind 'Call Us', rely on outdated stock templates with broken mobile navigation, and bury booking behind 10-field forms—causing mobile visitors to bounce before inquiring.",
      architecture:
        "Built with Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4 across six routes (/, /treatments, /results, /doctors, /book, /contact). Centralized brand, branch, offer, and WhatsApp helpers in lib/site-config.ts enable 60-second white-label rebranding, paired with Zod-validated POST /api/book and /api/contact routes, Dentist JSON-LD schema, and automatic sitemap/robots generation.",
      highlights: [
        "Interactive pointer- and keyboard-accessible Before & After Smile Gallery with pixel-aligned photography across Porcelain Veneers, Laser Whitening, and Aligners, complete with visit counts and treating specialist context.",
        "Transparent PKR/USD Fee Guide synced globally via React Context alongside a designed New Patient Smile Assessment offer card and numbered hairline-rule treatment accordion.",
        "3-step appointment scheduler (Treatment → Branch/Specialist/Time Slot → Patient Details) backed by Zod server validation, returning a CS-2026-XXXX booking reference and a 1-tap pre-filled WhatsApp confirmation link.",
        "Mobile-first conversion architecture with a slim Navy utility bar (rating, live hours, click-to-call) and a fixed mobile Call / WhatsApp / Book bar engineered for sub-2.5s LCP.",
      ],
      deployment: "Full-stack Next.js 16 App Router & API Routes deployed on Vercel",
    },
  },
  {
    id: "imaginghub",
    index: "03",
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
];

export const services: ServiceCategory[] = [
  {
    number: "01",
    slug: "custom",
    title: "Custom Development",
    subtitle: "Web apps & REST APIs",
    description:
      "Full Stack applications built with React, Next.js, TypeScript, Node.js, and MySQL—from UI components to database queries.",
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

export const workflowHighlights: WorkflowHighlight[] = [
  {
    index: "01",
    title: "Freelance & White-Label (NDA)",
    description:
      "Hire me directly as your freelance developer, or plug me into your agency silently under NDA and non-solicitation.",
  },
  {
    index: "02",
    title: "Figma-to-Code Fidelity",
    description:
      "Responsive builds that follow your design system, spacing, and typography cleanly across desktop and mobile.",
  },
  {
    index: "03",
    title: "Staging Preview First",
    description:
      "Every build or fix ships to a live staging URL for review and QA before anything goes live on production.",
  },
  {
    index: "04",
    title: "Fast Turnaround",
    description:
      "48–72h turnaround on landing pages, speed fixes, and small tickets, with clear milestones on full builds.",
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
