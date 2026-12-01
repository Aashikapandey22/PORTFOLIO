export type ProjectId =
  | "electrolarynxx"
  | "zombie-api"
  | "quantex"
  | "career-hub"
  | "smart-canteen"
  | "netsentry"
  | "brain-garden"
  | "taskflow"
  | "badgesync"

export type ProjectRecord = {
  id: ProjectId
  index: string
  title: string
  subtitle: string
  category: string
  repoName: string
  githubUrl: string
  liveUrl?: string
  previewImage: string
  previewKind: "live-screenshot" | "architecture-preview"
  previewNote: string
  shortSummary: string
  whatItIs: string
  idea: string
  contribution: string
  implementationDetails: string[]
  challenges?: { problem: string; resolution: string }[]
  techStack: string[]
  featured: boolean
  sceneType?: "electrolarynx" | "zombie-lattice" | "quantex-surface"
  accentColor: string
}

export const PROFILE = {
  name: "Aashika Pandey",
  shortName: "Aashika.",
  handle: "Aashikapandey22",
  role: "IT Student · Creative Developer · Builder",
  institution: "ITM Skills University, Kharghar",
  stagePhoto: "/images/aashika-speaking.webp",
  stagePhotoAlt:
    "Aashika Pandey speaking on stage into a microphone under blue and purple stage lighting",
  email: "aashikapandey3366@gmail.com",
  githubUrl: "https://github.com/Aashikapandey22",
  linkedinUrl: "https://www.linkedin.com/in/aashika-pandey-90b909370/",
  youtubeUrl: "https://www.youtube.com/@Aashika_pandey",
  xUrl: "https://x.com/AashikaPandey11",
  instagramUrl: "https://www.instagram.com/aashika3366/",
  leetcodeUrl: "https://leetcode.com/u/Aashikapandey/",
  aboutParagraphs: [
    "I'm a second-year IT student at ITM Skills University, Kharghar, who loves figuring out how systems work, trying things I haven't built before, and turning rough curiosity into real software.",
    "Across hackathons—including finishing in the top 2% at the Idea 2.0 Hackathon—and independent builds, I gravitate toward projects where engineering depth meets expressive visual interfaces: from 3D hardware storytelling in React Three Fiber to cybersecurity dashboards and quantitative AI agents.",
    "Outside of writing code and solving DSA problems, you'll usually find me active in my college sports club, attending tech events, filming college vlogs, or planning the next build.",
  ],
  highlights: [
    {
      label: "01 / Education",
      title: "Second-year IT student",
      detail: "ITM Skills University, Kharghar",
    },
    {
      label: "02 / Hackathon",
      title: "Idea 2.0 Hackathon",
      detail: "Top-2% result",
    },
    {
      label: "03 / Campus",
      title: "Sports Club & Tech Events",
      detail: "Speaking, organizing, and competing",
    },
    {
      label: "04 / Creative",
      title: "Building & Documenting",
      detail: "Sharing the coding & college journey on YouTube",
    },
  ],
}

export const PROJECTS: ProjectRecord[] = [
  {
    id: "electrolarynxx",
    index: "01",
    title: "GrapheneLabs Smart Electrolarynx",
    subtitle: "Scroll-driven 3D assistive medical device experience",
    category: "3D Web & Product Storytelling",
    repoName: "Electrolarynxx",
    githubUrl: "https://github.com/Aashikapandey22/Electrolarynxx",
    previewImage: "/projects/electrolarynxx.webp",
    previewKind: "architecture-preview",
    previewNote: "Interface & 3D scene preview derived from SceneCanvas.jsx & ElectrolarynxModel.jsx",
    shortSummary:
      "A scroll-choreographed React Three Fiber showcase for an assistive electrolarynx device—featuring an explodable 3D model, component hotspots, live anodized finishes, and full checkout.",
    whatItIs:
      "An interactive product storytelling and e-commerce web application for the GrapheneLabs Smart Electrolarynx, an assistive speech device designed to give voice back to users.",
    idea:
      "Instead of showing static hardware photos for a medical device, the goal was to let visitors inspect internal acoustics, motor assembly, and battery architecture in 3D space as they scroll.",
    contribution:
      "Built the React + Vite frontend with Three.js / React Three Fiber camera choreography, explodable multi-part device geometry, interactive hotspot inspection, finish switcher, and Base44-backed checkout & authentication.",
    implementationDetails: [
      "Custom RoomEnvironment PMREM studio lighting in SceneCanvas.jsx without requiring external HDR files.",
      "Keyframe-interpolated CameraRig that transitions smoothly between scroll progress and inspected component hotspots.",
      "Explodable ElectrolarynxModel separating top/bottom shells, speaker, motor, and battery layers with animated glowing electrical pulses.",
      "Live PBR material switching across four anodized finishes: Arctic White, Graphite Black, Titanium Silver, and Medical Blue.",
    ],
    challenges: [
      {
        problem: "Metallic PBR materials look flat without an environment map, while remote HDR files add network latency and failure points.",
        resolution: "Generated a procedural studio environment locally using Three.js RoomEnvironment and PMREMGenerator inside SceneCanvas.jsx with proper disposal on unmount.",
      },
      {
        problem: "Scroll-driven camera keyframes needed to yield cleanly when a user clicked a specific component hotspot.",
        resolution: "Built a unified CameraRig lerping between keyframed scroll state and activeHotspot coordinates, while also honoring prefers-reduced-motion.",
      },
    ],
    techStack: [
      "React 18",
      "Three.js",
      "React Three Fiber",
      "Drei",
      "GSAP",
      "Framer Motion",
      "Tailwind CSS",
      "shadcn/ui",
      "Base44 SDK",
    ],
    featured: true,
    sceneType: "electrolarynx",
    accentColor: "#3B5F8A",
  },
  {
    id: "zombie-api",
    index: "02",
    title: "ZADDP — Zombie API Detector",
    subtitle: "Full-stack API security platform & 3D network visualization",
    category: "Cybersecurity & 3D Visualization",
    repoName: "Zombie-API-Detector-",
    githubUrl: "https://github.com/Aashikapandey22/Zombie-API-Detector-",
    previewImage: "/projects/zombie-api.webp",
    previewKind: "architecture-preview",
    previewNote: "Platform & 3D globe preview combining Zombie-API-Detector- and zombie-UI",
    shortSummary:
      "A hackathon cybersecurity platform and companion 3D Earth UI built to help financial teams discover, classify, monitor, and decommission forgotten 'zombie' and 'shadow' APIs.",
    whatItIs:
      "ZADDP (Zombie API Discovery & Defence Platform) paired with the zombie-UI 3D network experience—combining an operational security dashboard with an interactive 3D Earth signal layer.",
    idea:
      "Forgotten, undocumented, and unmonitored API endpoints quietly expand an organization's attack surface. We wanted both the visceral awareness of a 3D connected globe and a practical analyst console.",
    contribution:
      "Developed the Next.js + TypeScript frontend experience, animated 3D Earth & network arc scenes (Three.js, Cobe, GSAP), interactive security command center views, and FastAPI/Docker integration.",
    implementationDetails: [
      "Companion zombie-UI built with Next.js, TypeScript, Three.js, Cobe, and GSAP for textured 3D globe rendering and great-circle network arcs.",
      "Full-stack architecture pairing Next.js 14 App Router, TanStack React Query, Zustand, Recharts, ReactFlow, and Socket.io with a Python FastAPI backend.",
      "PostgreSQL + TimescaleDB schema for time-series traffic telemetry behind an NGINX reverse proxy via Docker Compose.",
      "Includes API scanner, zombie graveyard decommissioning workflow, NextAuth (Azure AD + demo credentials), and jsPDF report exports.",
    ],
    challenges: [
      {
        problem: "Coordinating Next.js SSR/SPA routes, FastAPI REST endpoints, and TimescaleDB time-series telemetry cleanly in one deployable stack.",
        resolution: "Containerized frontend, FastAPI backend, and PostgreSQL + TimescaleDB behind an NGINX reverse proxy via docker-compose.yml.",
      },
      {
        problem: "WebGL globe textures and renderer initialization can fail on constrained browsers or headless environments.",
        resolution: "Added defensive WebGL renderer creation checks, texture disposal cleanup, and a data-webgl-fallback attribute in earth-globe.tsx.",
      },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Three.js",
      "GSAP",
      "FastAPI",
      "PostgreSQL",
      "TimescaleDB",
      "Recharts",
      "ReactFlow",
      "Docker",
    ],
    featured: true,
    sceneType: "zombie-lattice",
    accentColor: "#8C5551",
  },
  {
    id: "quantex",
    index: "03",
    title: "QUANTEX Trading Terminal",
    subtitle: "Quantitative analytics, chronological ML & autonomous Gemini AI agent",
    category: "AI Systems & Financial Engineering",
    repoName: "QUANTEX",
    githubUrl: "https://github.com/Aashikapandey22/QUANTEX",
    previewImage: "/projects/quantex.webp",
    previewKind: "architecture-preview",
    previewNote: "Terminal architecture preview derived from QUANTEX/frontend & backend/agents",
    shortSummary:
      "An NSE/BSE stock analysis, quantitative forecasting, strategy backtesting, and paper-trading terminal powered by a zero-look-ahead ML pipeline and a 9-stage tool-orchestrating Gemini agent.",
    whatItIs:
      "A high-density financial intelligence terminal built with Flask 3.1, Pandas/NumPy analytics, an HTML5 Canvas charting frontend, and an allowlisted autonomous AI analyst.",
    idea:
      "Many retail AI finance demos leak future data during training or hallucinate numbers. QUANTEX enforces strict chronological ML splits and grounds every AI answer in verified backend tool outputs.",
    contribution:
      "Engineered the modular Flask backend, SQLite TTL market data caching with Geometric Brownian Motion offline fallback, technical indicator engine, paper-trading simulator, and 9-stage tool agent.",
    implementationDetails: [
      "9-stage cognitive loop (Intent Classification → Entity Extraction → Symbol Validation → Plan → Tool Selection → Act → Observe → Respond) using an allowlisted tool registry.",
      "Zero look-ahead bias ML pipeline using strict chronological 80/20 train/test splits and pure Pandas/NumPy indicators (SMA, EMA, RSI, MACD, Bollinger Bands, ATR).",
      "Resilient Yahoo Finance adapter with SQLite 300s TTL caching and deterministic Geometric Brownian Motion fallback when feeds are unreachable.",
      "HTML5 Canvas candlestick/volume charting, Web Speech API voice queries, and automated pytest test coverage.",
    ],
    challenges: [
      {
        problem: "Live market feeds from Yahoo Finance can rate-limit or fail offline, and LLM agents risk executing unvalidated expressions or fabricating figures.",
        resolution: "Added SQLite 300s TTL caching with a deterministic Geometric Brownian Motion fallback, and restricted the agent to an allowlisted tool registry with an explicit OBSERVE verification stage.",
      },
      {
        problem: "Random train/test shuffling leaks future price patterns into financial forecasting models.",
        resolution: "Enforced strict chronological 80/20 splits across the ML pipeline so training data never sees future bars.",
      },
    ],
    techStack: [
      "Python",
      "Flask 3.1",
      "Gemini AI",
      "Pandas",
      "NumPy",
      "SQLite",
      "yfinance",
      "HTML5 Canvas",
      "Pytest",
    ],
    featured: true,
    sceneType: "quantex-surface",
    accentColor: "#27264D",
  },
  {
    id: "career-hub",
    index: "04",
    title: "Career Hub",
    subtitle: "Full-featured recruitment & application tracking web app",
    category: "Frontend Web App",
    repoName: "Career-hub",
    githubUrl: "https://github.com/Aashikapandey22/Career-hub",
    liveUrl: "https://careerhub-self.vercel.app",
    previewImage: "/projects/career-hub.png",
    previewKind: "live-screenshot",
    previewNote: "Live deployment screenshot captured from careerhub-self.vercel.app",
    shortSummary:
      "A React + Tailwind CSS recruitment platform bridging job seekers and employers with multi-filter search, application status pipelines, saved wishlists, and a recruiter posting dashboard.",
    whatItIs:
      "A client-side React recruitment platform featuring job search filters, company reviews, profile management, and recruiter listing tools.",
    idea:
      "Give students and job seekers a fast, clean hiring workspace that mirrors real-world job boards without visual clutter.",
    contribution:
      "Designed and implemented all React Router views, dynamic filter sidebars, application pipeline states, and responsive Tailwind components.",
    implementationDetails: [
      "Dynamic multi-criteria filtering across skills, roles, job types, and locations.",
      "Visual application pipeline tracking Applied, Interview, Offer, and Rejected states alongside a Recruiter Dashboard.",
    ],
    techStack: ["React", "Vite", "Tailwind CSS", "React Router", "Lucide React"],
    featured: false,
    accentColor: "#8C5551",
  },
  {
    id: "smart-canteen",
    index: "05",
    title: "Smart Canteen System",
    subtitle: "Spring Boot 3 + AngularJS campus ordering & kitchen workflow",
    category: "Full-Stack Enterprise Java",
    repoName: "SmartCanteen",
    githubUrl: "https://github.com/Aashikapandey22/SmartCanteen",
    liveUrl: "https://smart-canteen12.netlify.app",
    previewImage: "/projects/smart-canteen.png",
    previewKind: "live-screenshot",
    previewNote: "Live frontend screenshot captured from smart-canteen12.netlify.app",
    shortSummary:
      "A role-based campus canteen ordering and kitchen management platform built with Java 17, Spring Boot 3, MySQL, JWT security, and an AngularJS SPA frontend.",
    whatItIs:
      "A complete student, canteen staff, and admin platform supporting veg/non-veg dietary filtering, pickup slots, 5-step order tracking, and live kitchen ticket management.",
    idea:
      "Streamline busy campus canteen queues by letting students pre-order with dietary clarity while giving kitchen staff real-time prep queues.",
    contribution:
      "Built the Spring Boot REST controllers, JWT authentication filter, Swagger/OpenAPI config, and AngularJS SPA with seamless mock/live API toggling.",
    implementationDetails: [
      "Java 17 + Spring Boot 3 REST API with Spring Data JPA, MySQL, JWT auth, and Swagger OpenAPI docs.",
      "Dedicated Student, Staff Kitchen, and Admin CRUD views with strict Veg / Non-Veg filtering.",
    ],
    techStack: ["Java 17", "Spring Boot 3", "MySQL", "JWT", "AngularJS", "Docker"],
    featured: false,
    accentColor: "#C9BBA9",
  },
  {
    id: "netsentry",
    index: "06",
    title: "NetSentry NIDS",
    subtitle: "Random Forest network intrusion detection on CICIDS2017",
    category: "Machine Learning & Security",
    repoName: "NetSentry",
    githubUrl: "https://github.com/Aashikapandey22/NetSentry",
    previewImage: "/projects/netsentry.webp",
    previewKind: "architecture-preview",
    previewNote: "Dashboard preview derived from NetSentry Streamlit pages & model_utils.py",
    shortSummary:
      "An ML-powered Network Intrusion Detection dashboard built with Streamlit and scikit-learn, classifying 78-feature network traffic across 14 attack vectors using a trained Random Forest model.",
    whatItIs:
      "A multi-page Streamlit security analytics app wired directly to a serialized Random Forest Classifier trained on the CICIDS2017 benchmark corpus.",
    idea:
      "Make batch packet-flow classification, confusion matrices, and Gini feature importance transparent and exportable for analysts.",
    contribution:
      "Built the CSV feature validation pipeline, inference wrapper preserving exact 78-feature ordering, interactive Plotly/Matplotlib diagnostics, and confidence report exports.",
    implementationDetails: [
      "Validates BOM/whitespace headers, isolates optional ground-truth labels, and guards against NaN/infinite flow values.",
      "Visualizes flow duration distributions, correlation heatmaps, confusion matrices, and top-15 Gini feature importances.",
    ],
    techStack: ["Python", "Streamlit", "scikit-learn", "Random Forest", "Pandas", "Jupyter"],
    featured: false,
    accentColor: "#27264D",
  },
  {
    id: "brain-garden",
    index: "07",
    title: "BrainGarden",
    subtitle: "Graph-connected personal knowledge garden",
    category: "Creative Tools & PKM",
    repoName: "BrainGarden",
    githubUrl: "https://github.com/Aashikapandey22/BrainGarden",
    previewImage: "/projects/brain-garden.webp",
    previewKind: "architecture-preview",
    previewNote: "Interface preview derived from BrainGarden/src/App.jsx & wiki.js",
    shortSummary:
      "An Obsidian-inspired personal knowledge management workspace with bidirectional wiki backlinks, markdown editing, and a live 2D force-directed idea graph.",
    whatItIs:
      "A React + Vite digital garden for capturing notes, tagging concepts, and visually navigating backlink clusters.",
    idea:
      "Treat studying and project research as an interconnected graph rather than isolated folders.",
    contribution:
      "Implemented wiki-link parsing (`wiki.js`), custom note persistence hooks, markdown rendering, and interactive `react-force-graph-2d` visualization.",
    implementationDetails: [
      "Custom wiki-link parser extracts `[[backlinks]]` dynamically to build live graph edges.",
      "Powered by `react-force-graph-2d`, `react-markdown`, `remark-gfm`, and `framer-motion`.",
    ],
    techStack: ["React", "Vite", "Force Graph 2D", "Markdown", "Framer Motion"],
    featured: false,
    accentColor: "#8C5551",
  },
  {
    id: "taskflow",
    index: "08",
    title: "TaskFlow API",
    subtitle: "RBAC project backend with Socket.io, OpenAPI & Jest tests",
    category: "Backend Engineering",
    repoName: "TASKFLOW",
    githubUrl: "https://github.com/Aashikapandey22/TASKFLOW",
    previewImage: "/projects/taskflow.webp",
    previewKind: "architecture-preview",
    previewNote: "API & Swagger architecture preview derived from TASKFLOW/src",
    shortSummary:
      "A production-style Node.js, Express, and MongoDB backend supporting task dependencies, threaded `@mention` comments, role-based ownership checks, Socket.io rooms, and FCM push alerts.",
    whatItIs:
      "A thoroughly documented REST + WebSocket team task management backend tested end-to-end with Jest and Supertest.",
    idea:
      "Go beyond basic CRUD by enforcing real ownership/RBAC rules, task dependency graphs, and interactive Swagger docs anyone can test in one click.",
    contribution:
      "Built Express controllers, Joi validation, Mongoose models, Socket.io room broadcasts, Firebase push integration, custom OpenAPI docs, and Jest test suites.",
    implementationDetails: [
      "Interactive Swagger UI with prefilled request payloads and development one-click role sign-in.",
      "Rate limiting, Helmet headers, JWT auth, and automated integration tests with Jest + Supertest.",
    ],
    techStack: ["Node.js", "Express", "MongoDB", "Socket.io", "Firebase Admin", "OpenAPI", "Jest"],
    featured: false,
    accentColor: "#282522",
  },
  {
    id: "badgesync",
    index: "09",
    title: "BadgeSync",
    subtitle: "Corporate digital identity ledger in C++ data structures",
    category: "Data Structures & Algorithms",
    repoName: "BadgeSync",
    githubUrl: "https://github.com/Aashikapandey22/BadgeSync",
    previewImage: "/projects/badgesync.webp",
    previewKind: "architecture-preview",
    previewNote: "System architecture plate derived from BadgeSync/README.md & main.cpp",
    shortSummary:
      "A C++ systems project mapping 8 core Data Structures & Algorithms—B-Tree, Stack, Queue, Hash Table, Merge Sort, Graph, Tree + BFS, and Min Heap—to real identity and access workflows.",
    whatItIs:
      "An interactive C++ corporate identity and access ledger demonstrating purposeful data-structure selection per subsystem.",
    idea:
      "Show how foundational algorithms directly power employee lookups, rollback permissions, approval hierarchies, and load balancing.",
    contribution:
      "Designed and implemented all 8 data structures in C++ from scratch inside a unified access-control simulation.",
    implementationDetails: [
      "B-Tree for O(log n) employee records, Hash Table for verification, and Min Heap for traffic load balancing.",
      "Graph & Tree + BFS models for department connectivity and approval routing.",
    ],
    techStack: ["C++", "B-Tree", "Hash Table", "Graph / BFS", "Min Heap", "Merge Sort"],
    featured: false,
    accentColor: "#635C54",
  },
]

export type ToolkitItem = {
  name: string
  group: "Frontend & 3D" | "Backend & Systems" | "ML, Data & DSA"
  projects: ProjectId[]
  note: string
}

export const TOOLKIT: ToolkitItem[] = [
  {
    name: "TypeScript & Next.js",
    group: "Frontend & 3D",
    projects: ["zombie-api"],
    note: "App Router, typed state, and server/client boundaries",
  },
  {
    name: "React & Vite",
    group: "Frontend & 3D",
    projects: ["electrolarynxx", "career-hub", "brain-garden"],
    note: "Component architecture, custom hooks, and interactive SPAs",
  },
  {
    name: "Three.js & React Three Fiber",
    group: "Frontend & 3D",
    projects: ["electrolarynxx", "zombie-api"],
    note: "PBR materials, RoomEnvironment lighting, camera rigs & globe arcs",
  },
  {
    name: "GSAP & Framer Motion",
    group: "Frontend & 3D",
    projects: ["electrolarynxx", "zombie-api", "brain-garden"],
    note: "Scroll-driven choreography, tickers, and tactile transitions",
  },
  {
    name: "Tailwind CSS & shadcn/ui",
    group: "Frontend & 3D",
    projects: ["electrolarynxx", "zombie-api", "career-hub"],
    note: "Design-token systems and accessible Radix primitives",
  },
  {
    name: "Python, Flask & FastAPI",
    group: "Backend & Systems",
    projects: ["quantex", "zombie-api", "netsentry"],
    note: "Async REST APIs, ML inference servers, and tool-calling agents",
  },
  {
    name: "Node.js, Express & Socket.io",
    group: "Backend & Systems",
    projects: ["taskflow", "zombie-api"],
    note: "RBAC middleware, OpenAPI docs, real-time room events",
  },
  {
    name: "Java 17 & Spring Boot 3",
    group: "Backend & Systems",
    projects: ["smart-canteen"],
    note: "JPA entities, JWT filters, Swagger, and multi-role workflows",
  },
  {
    name: "PostgreSQL, MySQL & MongoDB",
    group: "Backend & Systems",
    projects: ["zombie-api", "smart-canteen", "taskflow", "quantex"],
    note: "TimescaleDB telemetry, relational schemas, SQLite TTL caching",
  },
  {
    name: "scikit-learn, Pandas & Gemini AI",
    group: "ML, Data & DSA",
    projects: ["quantex", "netsentry"],
    note: "Random Forest NIDS, chronological ML splits, and grounded agents",
  },
  {
    name: "C++ & Core DSA",
    group: "ML, Data & DSA",
    projects: ["badgesync"],
    note: "B-Trees, graphs, heaps, hash tables, and algorithmic problem solving",
  },
  {
    name: "Docker, Git & Pytest / Jest",
    group: "ML, Data & DSA",
    projects: ["zombie-api", "quantex", "taskflow", "smart-canteen"],
    note: "Containerized multi-service stacks and automated test suites",
  },
]

export function getProjectById(id: string): ProjectRecord | undefined {
  return PROJECTS.find((p) => p.id === id)
}
