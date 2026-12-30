const profile = {
  name: "Sohan Dhanki",
  role: "Full-Stack & AI Software Engineer",
  location: "Hyderabad, India",
  email: "sohandhanki7730@gmail.com",
  resumeUrl: "/Sohan_Dhanki_Resume.pdf",
};

const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Education",
    link: "#education",
  },
  {
    name: "Skills",
    link: "#skills",
  },
];

// Listed twice so the hero's word slider can loop
const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 9.05, decimals: 2, suffix: "", label: "CGPA (B.Tech CSE)" },
  { value: 257, suffix: "+", label: "LeetCode Problems" },
  { value: 132, suffix: "+", label: "GeeksforGeeks Problems" },
  { value: 3, suffix: "", label: "Industry Certifications" },
];

const focusAreas = [
  {
    title: "Full-Stack Platforms",
    desc: "Web apps with React, Next.js, FastAPI and Express, backed by PostgreSQL or Cloud Firestore.",
  },
  {
    title: "Multi-Agent LLM Systems",
    desc: "Gemini and Groq pipelines with versioned prompts, automated retries and rule-based fallbacks.",
  },
  {
    title: "ML Microservices",
    desc: "Dockerized FastAPI services that put TensorFlow models behind real product features.",
  },
];

// Shown as 3D models, with `icon` as the flat fallback. `inkColored` ones are a
// single color that follows the theme's text color.
const technologies = [
  {
    name: "React",
    icon: "/images/logos/react.png",
    modelPath: "/models/react_logo-transformed.glb",
    rotation: [0, 0, 0],
  },
  {
    name: "Python",
    icon: "/images/logos/python.svg",
    modelPath: "/models/python-transformed.glb",
    rotation: [0, 0, 0],
  },
  {
    name: "Java",
    icon: "/images/logos/java.svg",
    modelPath: "/models/java-transformed.glb",
    rotation: [0, 0, 0],
  },
  {
    name: "Node.js",
    icon: "/images/logos/node.png",
    modelPath: "/models/node-transformed.glb",
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Three.js",
    icon: "/images/logos/three.png",
    modelPath: "/models/three.js-transformed.glb",
    rotation: [0, 0, 0],
    inkColored: true,
  },
  {
    name: "Git",
    icon: "/images/logos/git.svg",
    modelPath: "/models/git-svg-transformed.glb",
    rotation: [0, -Math.PI / 4, 0],
  },
];

// The full skill list from the resume, shown under the 3D cards
const skillGroups = [
  { name: "Languages", skills: ["Java", "Python", "TypeScript", "JavaScript"] },
  {
    name: "Web & APIs",
    skills: ["Next.js", "FastAPI", "Express.js", "WebSockets", "Vite", "Tailwind CSS"],
  },
  {
    name: "AI / ML",
    skills: [
      "TensorFlow",
      "Keras",
      "LLM Orchestration (Gemini, Groq)",
      "Prompt Engineering",
      "Zero-Shot NLP",
      "spaCy NER",
    ],
  },
  {
    name: "Databases",
    skills: ["PostgreSQL", "Prisma ORM", "MySQL", "Firebase (Auth, Cloud Firestore)"],
  },
  { name: "DevOps & Tools", skills: ["Docker", "GitHub", "Caddy", "Vitest"] },
  {
    name: "Core CS",
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
    ],
  },
];

const education = [
  {
    school: "Institute of Aeronautical Engineering (IARE), Hyderabad",
    degree: "B.Tech in Computer Science and Engineering",
    date: "Expected June 2027",
    score: "9.05/10.0",
    scoreLabel: "CGPA (up to Semester VI)",
    highlights: [
      "Awarded 2nd highest academic rank in Semester II with 9.55 SGPA (Apr 2025)",
      "Core focus in DSA, OOP, DBMS, full-stack systems, and AI/ML",
    ],
  },
  {
    school: "Narayana Junior College, Hyderabad",
    degree: "Intermediate (MPC)",
    date: "June 2022",
    score: "98.00%",
    scoreLabel: "Percentage",
  },
  {
    school: "Dwaraka High School, Hyderabad",
    degree: "Secondary Schooling",
    date: "June 2020",
    score: "10.0/10.0",
    scoreLabel: "GPA",
    highlights: ["Best Student of the Year Award (Feb 2020)"],
  },
];

const credentialGroups = [
  {
    name: "Certifications",
    items: [
      {
        title: "SAP Certified – Joule Studio Developer",
        detail: "Dec 2026",
        url: "https://www.credly.com/badges/d3a9c001-0976-49e1-84e3-dc3bb2ff0ba3",
      },
      {
        title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
        detail: "Oct 2025",
        url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=45244C21D1D9A788081A0A3BAE2FBF736E06E1C1CD5E9C2C2BDA34E3C7E91A99",
      },
      {
        title: "Database Management Systems — NPTEL",
        detail: "Apr 2025",
        url: "https://drive.google.com/file/d/1y_qa6WLtYE1NJ7IkgCAQ6IVoAF6mpaly/view?usp=sharing",
      },
    ],
  },
  {
    name: "Coding Profiles",
    items: [
      {
        title: "LeetCode",
        detail: "257 problems solved, 100 Days Badge 2025",
        url: "https://leetcode.com/u/loneXvoyager",
      },
      {
        title: "GeeksforGeeks",
        detail: "132 problems solved, score 436",
        url: "https://geeksforgeeks.org/user/lonexvoyager",
      },
    ],
  },
];

// `id` also names the screenshot: src/assets/projects/<id>.png (or jpg, webp)
const projects = [
  {
    id: "ecohaul",
    featured: true,
    title: "EcoHaul",
    tagline: "AI Waste Segregation & Recycling Platform",
    period: "Aug – Nov 2026",
    liveUrl: "https://eco-haul-waste-management-qf7u.vercel.app/",
    githubUrl: "https://github.com/rookieXvoyager/v0-eco-haul-waste-management",
    summary:
      "A full-stack platform pairing Next.js and PostgreSQL with a FastAPI + TensorFlow microservice for real-time waste classification, role-based analytics, and gamified recycling rewards.",
    overview:
      "EcoHaul is a full-stack sustainable waste management platform that classifies uploaded waste images into Biodegradable, Recyclable, or Hazardous categories in real time. It connects a Next.js App Router frontend and Prisma/PostgreSQL data layer to a standalone Dockerized FastAPI and TensorFlow (MobileNetV2) inference service. Each classification runs inside an atomic database transaction to log history, calculate points and badges, and trigger asynchronous simulated transaction verification with automatic retry queues—all secured by 3-role RBAC (user, recycler, admin) and visualized through interactive analytics dashboards.",
    pipeline: [
      {
        label: "Next.js App Router & 3-Role RBAC",
        role: "Serves the interface and API routes. Global middleware checks each request before it reaches a user, recycler or admin view.",
        stack: "Next.js, TypeScript, HS256 JWT in HttpOnly cookies, bcrypt",
        tradeoff: "One central check is harder to bypass than guards on each page, but all the role rules then depend on that single layer.",
      },
      {
        label: "FastAPI + TensorFlow (MobileNetV2)",
        role: "Resizes each upload to 224×224 RGB and classifies it as Biodegradable, Recyclable or Hazardous.",
        stack: "FastAPI, TensorFlow, MobileNetV2, Docker",
        tradeoff: "A separate service keeps the model's dependencies out of the web app, at the cost of a network hop. MobileNetV2 favors light, fast inference over the accuracy a larger model could reach.",
      },
      {
        label: "Prisma + PostgreSQL (Atomic Txns & Retry Queue)",
        role: "Saves each classification with its points and badges in one transaction, then tracks simulated verification through a retry queue.",
        stack: "PostgreSQL, Prisma ORM, Neon pooling, exponential backoff",
        tradeoff: "Atomic writes stop history and rewards from disagreeing. Queued verification keeps uploads quick, but its status arrives a little later.",
      },
      {
        label: "Recharts Analytics",
        role: "Turns stored classifications into dashboards for each role and moderation views for admins.",
        stack: "Recharts, Next.js",
        tradeoff: "Charting the app's own data avoids a separate analytics store, but large reports would share the same database.",
      },
    ],
    highlights: [
      {
        title: "AI Image Classification",
        text: "Dockerized FastAPI + TensorFlow (MobileNetV2) microservice handling 224×224 RGB preprocessing and 3-class waste inference.",
      },
      {
        title: "Transactional Persistence & Verification",
        text: "8-table PostgreSQL schema (Prisma ORM + Neon pooling) with atomic classification/reward writes, simulated verification tracking, exponential-backoff retries, and failure alerting.",
      },
      {
        title: "Security & RBAC",
        text: "Global Next.js middleware with HS256 JWT HttpOnly cookies and bcrypt hashing governing user, recycler, and admin access across Recharts analytics and admin moderation views.",
      },
      {
        title: "Tested & Deployed",
        text: "Dual-adapter persistence layer (PostgreSQL + in-memory mode) with 19 passing Vitest integration tests, deployed live across Vercel, Render, and Neon.",
      },
    ],
    tags: ["Next.js", "TypeScript", "FastAPI", "TensorFlow", "Prisma", "PostgreSQL", "Docker", "Tailwind CSS", "Vitest"],
  },
  {
    id: "candaidate",
    title: "candAIdate",
    tagline: "AI Technical Interview Platform",
    period: "May – Nov 2026",
    liveUrl: "https://candaidate.app",
    githubUrl: "https://github.com/rookieXvoyager/candAIdate-AI_Interview_agent",
    summary:
      "candAIdate simulates a complete technical hiring loop—from resume parsing and MCQs to live coding, voice interviewing, and weighted performance analytics. Built with React, FastAPI, and Cloud Firestore, it pairs a 5-agent LLM pipeline and resilient provider fallbacks with a self-hosted Dockerized Judge0 CE sandbox to deliver verifiable, resumable mock interviews.",
    overview:
      "Most interview prep tools isolate algorithms, quizzes, and conversational practice into disconnected silos. candAIdate (candaidate.app) unifies the full engineering interview lifecycle into a single, 6-stage resumable platform backed by Cloud Firestore, Firebase JWT authentication, and multi-provider OAuth. Instead of relying on a monolithic prompt, the backend orchestrates a 5-agent LLM pipeline—parser, JD generator, assessor, live interviewer, and coach—driven by versioned YAML prompts separated from application code. Probabilistic AI reasoning is strictly bounded by deterministic controls: automated retries across a Gemini → Groq → rule-based fallback chain, server-enforced turn limits over WebSockets, sandboxed code grading against hidden test cases, and weighted multi-round scoring.",
    pipeline: [
      {
        label: "React + WebSocket Voice UI",
        role: "Guides the candidate through six stages and keeps a WebSocket open for the voice round, using the browser's own speech-to-text and text-to-speech.",
        stack: "React, WebSockets, browser STT/TTS",
        tradeoff: "Browser speech needs no separate audio service, but its quality varies by browser. The server enforces progression, so the client can't skip ahead.",
      },
      {
        label: "5-Agent YAML Orchestrator",
        role: "Splits the work between a parser, JD generator, assessor, live interviewer and coach, each driven by its own versioned prompt.",
        stack: "FastAPI, Python, versioned YAML prompts",
        tradeoff: "Narrow agents are easier to test and change than one large prompt, but each hand-off between them needs a well-defined format.",
      },
      {
        label: "Gemini → Groq → Rule-Based Fallback",
        role: "Retries a failed model call, then moves from Gemini to Groq and finally to rule-based logic.",
        stack: "Gemini, Groq, rule-based logic",
        tradeoff: "An interview can continue through a provider outage, but rule-based answers are less nuanced than a model's.",
      },
      {
        label: "Dockerized Judge0 CE Sandbox",
        role: "Runs submitted code in 5 languages against hidden test suites, isolated from the main backend.",
        stack: "Judge0 CE, Docker",
        tradeoff: "Self-hosting gives full control over isolation and limits, but adds a service to patch and monitor.",
      },
      {
        label: "Firestore & Weighted Scoring (25/35/40)",
        role: "Saves progress so a session can resume, then combines 25% MCQ, 35% coding and 40% voice into the final score.",
        stack: "Cloud Firestore, Firebase Auth, Recharts",
        tradeoff: "Fixed weights make scores repeatable and easy to explain, but less flexible than letting a model judge the whole interview.",
      },
    ],
    highlights: [
      {
        title: "6-Stage Resumable Pipeline",
        text: "Resume & JD parsing, profile review, adaptive MCQs, live coding, WebSocket voice interview, and Recharts analytics persisted in Firestore.",
      },
      {
        title: "Resilient Multi-Agent Architecture",
        text: "Five specialized agents configured via versioned YAML prompts with automatic provider failover (Gemini → Groq → rule-based).",
      },
      {
        title: "Real-Time Voice Interviewer",
        text: "Persistent WebSocket session pairing browser STT/TTS with server-enforced interview progression.",
      },
      {
        title: "Isolated Code Execution",
        text: "Self-hosted, Dockerized Judge0 CE sandbox running untrusted submissions across 5 languages against hidden test suites.",
      },
      {
        title: "Deterministic Scoring Engine",
        text: "Transparent weighted grading (25% MCQ, 35% Coding, 40% Voice Interview) separated cleanly from LLM text generation.",
      },
    ],
    tags: ["React", "FastAPI", "Python", "Cloud Firestore", "Firebase Auth", "WebSockets", "Gemini", "Groq", "Docker", "Judge0 CE", "Caddy", "Recharts"],
  },
  {
    id: "nazariq",
    title: "NazarIQ",
    tagline: "Real-Time Civic Hazard Detection Platform",
    period: "Mar 2026",
    githubUrl: "https://github.com/AMD-SMP/NazarIQ",
    summary:
      "NazarIQ automates urban safety monitoring by ingesting public news streams through a Python zero-shot NLP and spaCy NER pipeline. Extracted hazard signals feed a deterministic risk-scoring algorithm behind a TypeScript Express API, powering a responsive React and Vite dashboard for geographical monitoring, trend analytics, and incident auditing.",
    overview:
      "Urban hazards—from localized flooding and infrastructure failures to traffic disruptions and public safety events—break across fragmented news feeds long before they are consolidated for civic monitoring. NazarIQ automates end-to-end hazard intelligence by converting raw, unstructured news streams into prioritized, actionable incident records. An automated Python ingestion pipeline processes 1,000+ public news streams daily, applying zero-shot text classification to identify hazard categories without static pre-labeled datasets and spaCy NER to extract geographic locations and entities, feeding a TypeScript Express deterministic risk-scoring engine and React + Vite monitoring dashboard.",
    pipeline: [
      {
        label: "Python News Ingestion (1,000+ streams/day)",
        role: "Collects public news streams and passes their raw text to the NLP stage.",
        stack: "Python",
        tradeoff: "Public news covers many kinds of hazard without dedicated sensors, but reports can be late, repeated or vague.",
      },
      {
        label: "Zero-Shot NLP + spaCy NER",
        role: "Tags each story with a hazard category and extracts the places and entities it mentions.",
        stack: "Zero-shot classification, spaCy NER, Python",
        tradeoff: "Zero-shot tagging needs no labeled dataset and accepts new categories easily, but a model trained on known hazards could be more accurate.",
      },
      {
        label: "TypeScript Express Deterministic Risk Engine",
        role: "Turns the extracted signals into repeatable severity scores and triggers alerts.",
        stack: "TypeScript, Express.js",
        tradeoff: "Fixed rules can be audited and explained, but have to be tuned by hand as hazards change.",
      },
      {
        label: "React + Vite Auditing Dashboard",
        role: "Shows incidents, regional tracking and emerging trends for review.",
        stack: "React, Vite",
        tradeoff: "A client-side dashboard responds quickly to the user, but relies on the API for fresh data.",
      },
    ],
    highlights: [
      {
        title: "Automated News Ingestion & NLP Pipeline",
        text: "Processes 1,000+ daily public news streams using zero-shot classification for flexible hazard tagging and spaCy NER for location and entity extraction.",
      },
      {
        title: "Deterministic Risk-Scoring Engine",
        text: "Separates probabilistic NLP extraction from auditable business logic via a TypeScript Express API that calculates repeatable severity scores and triggers dynamic alerts.",
      },
      {
        title: "Geographical & Trend Auditing Dashboard",
        text: "Developed a responsive React and Vite dashboard for real-time incident auditing, regional tracking, and emerging hazard trend analysis.",
      },
    ],
    tags: ["Python", "TypeScript", "Express.js", "React", "Vite", "Zero-Shot NLP", "spaCy NER"],
  },
];

const socialLinks = [
  {
    name: "github",
    label: "GitHub profile",
    text: "github.com/rookieXvoyager",
    url: "https://github.com/rookieXvoyager",
  },
  {
    name: "linkedin",
    label: "LinkedIn profile",
    text: "linkedin.com/in/sohandhanki",
    url: "https://linkedin.com/in/sohandhanki",
  },
  {
    name: "email",
    label: "Send an email",
    text: profile.email,
    url: `mailto:${profile.email}`,
  },
];

export {
  profile,
  words,
  focusAreas,
  counterItems,
  technologies,
  skillGroups,
  education,
  credentialGroups,
  projects,
  socialLinks,
  navLinks,
};
