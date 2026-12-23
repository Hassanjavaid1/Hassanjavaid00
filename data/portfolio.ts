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
    tagline:
      "Solar installer concept site with a savings calculator and 4-step quote flow.",
    summary:
      "Concept build for a residential solar installer featuring a PKR/USD/EUR/GBP savings calculator, 4-step quote configurator, and pre-filled WhatsApp inquiry links.",
    image: "/projects/edgesolar.png",
    alt: "Edge Solar homepage showing top navigation, solar installer hero, and estimate CTAs",
    slides: [
      {
        src: "/projects/edgesolar.png",
        alt: "Edge Solar homepage showing top navigation, solar installer hero, and estimate CTAs",
        label: "Homepage",
      },
      {
        src: "/projects/edgesolar-calculator.jpg",
        alt: "Edge Solar interactive PKR savings calculator and residential solar package tiers",
        label: "Savings Calculator",
      },
      {
        src: "/projects/edgesolar-estimate.jpg",
        alt: "Edge Solar 4-step system configurator paired with a live system preview card and WhatsApp quote CTA",
        label: "4-Step Quote Flow",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zod"],
    liveUrl: "https://edgesolar.vercel.app/",
    repoUrl: "https://github.com/Hassanjavaid1/edgeSolar",
    caseStudy: {
      overview:
        "Concept build for a residential solar and battery installer. Lets homeowners estimate system size, payback period, and savings before sending their quote details over WhatsApp.",
      problem:
        "Most local solar websites are static brochures with generic contact forms, forcing visitors to call just to get a rough kW size or cost estimate.",
      architecture:
        "Six-route Next.js App Router site (/, /solutions, /installations, /estimate, /about, /contact) in TypeScript and Tailwind CSS. Form payloads are validated with Zod in /api/estimate and /api/contact routes, with centralized brand and WhatsApp helpers in lib/site-config.ts plus JSON-LD and sitemap/robots.",
      highlights: [
        "Savings calculator defaulting to PKR with USD/EUR/GBP switching, bill slider, battery toggle, kW sizing, payback years, and 25-year savings estimate.",
        "4-step quote configurator synced to a live system preview card, returning a validated reference ID and a pre-filled WhatsApp quote link.",
        "Interactive 24/7 power-flow simulator on /solutions showing daytime solar, evening peak, and grid outage backup modes.",
        "Filterable residential installations gallery with spec modals and an FAQ accordion.",
      ],
      deployment: "Next.js frontend & API routes deployed on Vercel",
    },
  },
  {
    id: "clear-smile",
    index: "02",
    name: "ClearSmile Dental",
    category: "custom",
    categoryLabel: "Custom Development",
    tagline:
      "Dental clinic concept site with a before/after slider, fee guide, and WhatsApp booking.",
    summary:
      "Concept build for a dental and aesthetic clinic featuring a before/after smile slider, PKR/USD treatment fee guide, and a 3-step appointment request flow with WhatsApp confirmation.",
    image: "/projects/clearsmile-hero.jpg",
    alt: "ClearSmile Dental homepage hero with top utility bar, dentist consultation photo, rating badge, and new-patient offer card",
    slides: [
      {
        src: "/projects/clearsmile-hero.jpg",
        alt: "ClearSmile Dental homepage hero with top utility bar, dentist consultation photo, rating badge, and new-patient offer card",
        label: "Homepage & Offer",
      },
      {
        src: "/projects/clearsmile-before-after.jpg",
        alt: "Interactive drag-to-compare before and after smile gallery showing porcelain veneers results and case details",
        label: "Before / After Slider",
      },
      {
        src: "/projects/clearsmile-pricing.jpg",
        alt: "PKR and USD treatment fee guide table paired with the New Patient Smile Assessment offer card",
        label: "Treatment Fee Guide",
      },
      {
        src: "/projects/clearsmile-booking.jpg",
        alt: "Three-step online dental appointment request flow with treatment selector and WhatsApp confirmation link",
        label: "3-Step Booking Flow",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zod"],
    liveUrl: "https://clearsmile-clinic.vercel.app/",
    repoUrl: "https://github.com/Hassanjavaid1/ClearSmile",
    caseStudy: {
      overview:
        "Concept build for a dental and aesthetic clinic. Shows upfront treatment pricing, before/after comparisons, and a short booking flow that hands off directly to WhatsApp.",
      problem:
        "Most clinic websites hide treatment fees behind 'Call Us', break on mobile, and use long contact forms that push visitors away before they inquire.",
      architecture:
        "Six-route Next.js App Router site (/, /treatments, /results, /doctors, /book, /contact) in TypeScript and Tailwind CSS. Uses React Context for PKR/USD pricing sync, centralized clinic config in lib/site-config.ts, Zod-validated /api/book and /api/contact routes, and Dentist JSON-LD metadata.",
      highlights: [
        "Pointer- and keyboard-accessible before/after smile slider covering veneers, whitening, and aligners with visit counts and treating specialist details.",
        "PKR/USD treatment fee guide synced across pages alongside a new-patient assessment offer and expandable treatment list.",
        "3-step booking flow (treatment, branch/doctor/slot, patient details) validated with Zod, returning a reference ID and a pre-filled WhatsApp confirmation link.",
        "Sticky mobile Call / WhatsApp / Book bar and top utility bar with clinic hours and click-to-call.",
      ],
      deployment: "Next.js frontend & API routes deployed on Vercel",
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
      "Took the Spark membership revamp from design through full-stack implementation.",
  },
  {
    company: "CBS Pakistan",
    role: "Frontend Developer Intern",
    dates: "Nov 2024 – Feb 2025",
    summary:
      "Built and maintained the frontend of the company website.",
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
