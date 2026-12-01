export type AvailabilityStatus =
  | "open-to-opportunities"
  | "available-for-freelance"
  | "open-to-collaborations"
  | "currently-unavailable"
  | "unconfigured"

export type AvailabilityConfig = {
  status: AvailabilityStatus
  note?: string
}

export type NoteEntry = {
  id: string
  date: string
  tag: string
  title: string
  excerpt: string
  href?: string
}

export type TimelineMilestone = {
  id: string
  period: string
  tag: string
  title: string
  detail: string
  repoUrl?: string
  hasStagePhoto?: boolean
}

export const AVAILABILITY_LABELS: Record<
  AvailabilityStatus,
  { label: string; dotColor: string }
> = {
  "open-to-opportunities": {
    label: "Open to opportunities",
    dotColor: "#2E7D5B",
  },
  "available-for-freelance": {
    label: "Available for freelance work",
    dotColor: "#2E7D5B",
  },
  "open-to-collaborations": {
    label: "Open to collaborations",
    dotColor: "#3B5F8A",
  },
  "currently-unavailable": {
    label: "Currently unavailable",
    dotColor: "#8C5551",
  },
  unconfigured: {
    label: "Availability status not set",
    dotColor: "#C9BBA9",
  },
}

/**
 * Central portfolio configuration.
 * Update availability, resume PDF availability, or journal notes here
 * without editing any UI components.
 */
export const SITE_CONFIG = {
  availability: {
    // Change to "open-to-opportunities", "available-for-freelance",
    // "open-to-collaborations", or "currently-unavailable" when ready.
    status: "unconfigured",
    note: "Editable in lib/site-config.ts",
  } satisfies AvailabilityConfig,

  resume: {
    // Place your actual PDF at public/resume/Aashika-Pandey-Resume.pdf
    // and flip `available` to `true` to enable direct file download.
    available: false,
    href: "/resume/Aashika-Pandey-Resume.pdf",
    filename: "Aashika-Pandey-Resume.pdf",
  },

  // Real journal / experiment notes. Add entries here as you publish them.
  notes: [] as NoteEntry[],

  // Active explorations grounded in github.com/Aashikapandey22 README & ML repos.
  currentExplorations: [
    "Data Structures & Algorithms",
    "Machine Learning",
    "Software Development & TypeScript",
    "UI Design & 3D Web Experiences",
    "AI + Human Creativity",
  ],
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: "foundations",
    period: "Late 2025",
    tag: "Foundations",
    title: "First commits & Python / Git fundamentals",
    detail:
      "Joined GitHub in October 2025 and started documenting Python fundamentals, CLI exercises, and first web experiments.",
    repoUrl: "https://github.com/Aashikapandey22/COVID-19-DASHBOARD",
  },
  {
    id: "ui-motion",
    period: "Early 2026",
    tag: "Frontend & Craft",
    title: "Interactive interfaces & e-commerce prototypes",
    detail:
      "Explored TypeScript and visual identity systems through projects like Velra, festival-prep-app, and responsive web layouts.",
    repoUrl: "https://github.com/Aashikapandey22/Velra",
  },
  {
    id: "career-dsa",
    period: "Mid 2026",
    tag: "Systems & Live Shipping",
    title: "Career Hub live launch, BadgeSync & BrainGarden",
    detail:
      "Shipped Career Hub to Vercel, modeled 8 core data structures in C++ for BadgeSync, and built BrainGarden's force-directed knowledge graph.",
    repoUrl: "https://github.com/Aashikapandey22/Career-hub",
  },
  {
    id: "stage-hackathon",
    period: "2026",
    tag: "Stage & Hackathons",
    title: "Speaking on stage & Idea 2.0 Hackathon (Top 2%)",
    detail:
      "Stepped onto the stage at college tech events, achieved a top-2% result in the Idea 2.0 Hackathon, and stayed active in ITM Skills University's sports club.",
    hasStagePhoto: true,
  },
  {
    id: "electrolarynx-3d",
    period: "Jul 2026",
    tag: "3D Web Engineering",
    title: "GrapheneLabs Smart Electrolarynx in React Three Fiber",
    detail:
      "Built an explodable 3D assistive device showcase with React Three Fiber, custom RoomEnvironment studio lighting, keyframed camera rigs, and GSAP.",
    repoUrl: "https://github.com/Aashikapandey22/Electrolarynxx",
  },
  {
    id: "full-stack-ai",
    period: "Oct – Nov 2026",
    tag: "Security, ML & AI Agents",
    title: "ZADDP, QUANTEX, NetSentry & SmartCanteen",
    detail:
      "Built full-stack Next.js + FastAPI security tooling with 3D Earth visualization, a chronological ML + Gemini tool-agent terminal, Random Forest NIDS, and Spring Boot systems.",
    repoUrl: "https://github.com/Aashikapandey22/QUANTEX",
  },
]
