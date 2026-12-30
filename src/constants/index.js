const profile = {
  name: "Sohan Dhanki",
  role: "Full-Stack & AI Software Engineer",
  location: "Hyderabad, India",
  email: "sohandhanki7730@gmail.com",
};

const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Credentials",
    link: "#credentials",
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

const skillGroups = [
  { name: "Languages", skills: ["Java", "Python", "TypeScript", "JavaScript"] },
  {
    name: "Web & APIs",
    skills: ["React", "Next.js", "FastAPI", "Express.js", "Vite", "Tailwind CSS", "WebSockets"],
  },
  {
    name: "AI / ML",
    skills: [
      "LLM Orchestration (Gemini, Groq)",
      "Prompt Engineering",
      "TensorFlow",
      "Keras",
      "Zero-Shot NLP",
      "spaCy NER",
    ],
  },
  {
    name: "Databases",
    skills: ["PostgreSQL", "Prisma ORM", "MySQL", "Firebase (Auth, Cloud Firestore)"],
  },
  { name: "DevOps & Tools", skills: ["Docker", "Git", "GitHub", "Caddy", "Vitest"] },
  {
    name: "Core CS",
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
    ],
  },
];

const credentialGroups = [
  {
    name: "Education",
    items: [
      {
        title: "B.Tech in Computer Science & Engineering",
        detail: "Institute of Aeronautical Engineering (IARE), Hyderabad. CGPA: 9.05/10.0 (up to Semester VI)",
        date: "Expected June 2027",
      },
    ],
  },
  {
    name: "Certifications",
    items: [
      {
        title: "SAP Certified – Joule Studio Developer",
        detail: "SAP",
        date: "Dec 2026",
        url: "https://www.credly.com/badges/d3a9c001-0976-49e1-84e3-dc3bb2ff0ba3",
      },
      {
        title: "OCI 2025 Certified AI Foundations Associate",
        detail: "Oracle Cloud Infrastructure",
        date: "Oct 2025",
        url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=45244C21D1D9A788081A0A3BAE2FBF736E06E1C1CD5E9C2C2BDA34E3C7E91A99",
      },
      {
        title: "Database Management Systems",
        detail: "NPTEL",
        date: "Apr 2025",
        url: "https://drive.google.com/file/d/1y_qa6WLtYE1NJ7IkgCAQ6IVoAF6mpaly/view?usp=sharing",
      },
    ],
  },
  {
    name: "Achievements",
    items: [
      {
        title: "2nd Highest Academic Rank, Semester II",
        detail: "SGPA 9.55 at IARE",
        date: "Apr 2025",
      },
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
    flow: ["Next.js App Router", "FastAPI + TensorFlow", "Prisma + PostgreSQL", "Recharts dashboards"],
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
    flow: ["Resume & JD parsing", "Profile review", "Adaptive MCQs", "Live coding", "Voice interview", "Analytics"],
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
    flow: ["Public news streams", "Zero-shot classification", "spaCy NER", "Express risk scoring", "React dashboard"],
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
  skillGroups,
  credentialGroups,
  projects,
  socialLinks,
  navLinks,
};
