export interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  featured?: boolean;
  subtitle?: string;
  tags: string[];
  highlights: string[];
  links?: {
    live?: string;
    github?: string;
  };
  metrics?: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  stack: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  shortName: string;
  accent: "cyan" | "emerald";
  skills: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  period: string;
  badgeCode: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export const PROFILE = {
  name: "Kratik Jain",
  roleTitle: "AI Engineer & Data Engineer",
  headline:
    "AI Engineer & Data Engineer — Building Guardrailed Agentic Systems, MCP Servers & Fault-Tolerant Data Pipelines.",
  bio: "Architecting production LLM tool-calling agents with code-level safety guardrails alongside Medallion-style Python & SQL data pipelines on AWS.",
  location: "Jaipur, Rajasthan, India",
  email: "kratikjain121@gmail.com",
  phone: "+91 7410990404",
  linkedin: "https://linkedin.com/in/kratik-jain12",
  github: "https://github.com/Its-Kratik",
  resumePath: "/Kratik_Jain_Resume.pdf",
  availability: "Available for AI / Data Engineer Roles",
  coreFocus: "AI Agents · MCP · Medallion ETL · AWS",
} as const;

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: "96% (24/25)",
    label: "LLM Eval Task Success",
    detail: "Reproducible 25-intent Twiggy Genie eval suite",
  },
  {
    value: "60+",
    label: "Legacy Metrics Rebuilt in Python ETL",
    detail: "Parquet-cached Gold layer with zero SQL mismatches",
  },
  {
    value: "95%+",
    label: "Structured LLM Extraction Accuracy",
    detail: "JSON-schema-conformant Playwright + GPT pipeline",
  },
  {
    value: "8.92",
    label: "B.Tech CGPA (Data Science)",
    detail: "SKIT Jaipur (RTU) · Class of 2026",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "twiggy-genie",
    title: "Twiggy Genie — AI Food Concierge & Remote MCP Server",
    year: "2026",
    featured: true,
    subtitle: "Flagship Production System",
    tags: [
      "FastAPI",
      "MCP",
      "Amazon Bedrock",
      "Next.js",
      "Docker",
      "Caddy",
      "AWS EC2",
      "CI/CD",
    ],
    highlights: [
      "Full-stack AI ordering system sharing one guardrails + commerce layer across REST APIs, a remote Streamable HTTP MCP server (/mcp, 8 tools, per-user Bearer auth), and an Amazon Bedrock tool-calling agent with SSE streaming.",
      "Code-level safety: allergen blocking, prompt-injection sanitization, single-use checkout confirmation (> ₹2,000 re-confirm), and tool-loop deduplication.",
      "Achieved 96% (24/25) task success on a reproducible 25-intent eval suite.",
      "Deployed via Docker Compose + Caddy (HTTPS) on AWS EC2 with GitHub Actions CI/CD (pytest + auto-deploy).",
    ],
    links: {
      live: "https://twiggy-genie-kratik.duckdns.org",
      github: "https://github.com/Its-Kratik/twiggy-genie",
    },
    metrics: [
      { label: "Eval Pass Rate", value: "96% (24/25)" },
      { label: "MCP Tools", value: "8 Tools · /mcp" },
      { label: "Guardrails", value: "Allergen + > ₹2,000 Confirm" },
      { label: "Runtime", value: "EC2 · Docker · Caddy" },
    ],
  },
  {
    id: "llm-extraction-pipeline",
    title: "LLM-Powered Data Extraction Pipeline",
    year: "2026",
    tags: [
      "Python",
      "Playwright",
      "GPT API",
      "Structured Outputs",
      "Prompt Engineering",
    ],
    highlights: [
      "Combined Playwright scraping with GPT API calls and structured prompt templates to parse unstructured web content into clean records, achieving 95%+ extraction accuracy with JSON-schema-conformant outputs and reduced hallucinations.",
    ],
    metrics: [{ label: "Extraction Accuracy", value: "95%+" }],
  },
  {
    id: "ai-sql-agent",
    title: "AI SQL Agent — Attendance Analysis",
    year: "2026",
    tags: ["Python", "LangChain", "SQLite", "AWS RDS (MySQL)"],
    highlights: [
      "Built a LangChain SQL agent converting natural-language attendance queries into SQL, executing autonomously with full output logging across a local SQLite mirror and live AWS RDS MySQL.",
    ],
    metrics: [{ label: "Targets", value: "SQLite + AWS RDS" }],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "axestrack",
    role: "Data Engineer Intern",
    company: "Axestrack Telematics & Fleet Intelligence",
    period: "Nov 2025 – May 2026",
    location: "Jaipur, India",
    bullets: [
      "Built a Medallion-style ETL (Bronze/Silver/Gold) ingesting PostgreSQL, API, and CSV sources; rebuilt 60+ legacy metrics in Python with Parquet-cached Gold-layer batches, cron scheduling, and retry/logging; validated against SQL baseline with zero mismatches.",
      "Designed a pre-execution schema validation layer (column presence, type checks) blocking bad data early.",
      "Unified deal, employee, and attendance CSVs via fuzzy string matching; automated idempotent monthly appends via Google Sheets API with zero duplicates.",
      "Authored SQL CTEs and window functions for behavioral analytics separating active work from idle presence.",
    ],
    stack: [
      "Python",
      "Medallion ETL",
      "PostgreSQL",
      "Parquet",
      "SQL CTEs & Window Functions",
      "Google Sheets API",
    ],
  },
  {
    id: "celebal",
    role: "Data Science Intern",
    company: "Celebal Technologies",
    period: "May 2025 – July 2025",
    location: "Jaipur, India",
    bullets: [
      "Built an end-to-end ML pipeline for plant disease detection (image ingestion, OpenCV preprocessing, SVM, Random Forest, Ensemble models) achieving 83% test accuracy.",
    ],
    stack: ["Python", "OpenCV", "Scikit-learn", "SVM", "Random Forest", "Ensemble Models"],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "genai",
    name: "Generative AI & LLMs",
    shortName: "GenAI & LLMs",
    accent: "cyan",
    skills: [
      "LangChain",
      "MCP",
      "Tool Calling",
      "Guardrails",
      "LLM Evaluation",
      "Amazon Bedrock",
      "OpenAI & Gemini APIs",
      "Prompt Engineering",
      "Structured Outputs",
      "Agentic AI",
    ],
  },
  {
    id: "data-engineering",
    name: "Data Engineering",
    shortName: "Data Engineering",
    accent: "emerald",
    skills: [
      "PySpark",
      "Medallion ETL",
      "Star Schema Design",
      "Data Validation",
      "Batch Processing",
      "Cron Scheduling",
      "Parquet",
    ],
  },
  {
    id: "languages-db",
    name: "Languages & Databases",
    shortName: "Languages & DBs",
    accent: "cyan",
    skills: [
      "Python (OOP)",
      "SQL",
      "DSA",
      "PostgreSQL",
      "SQLite",
      "MySQL",
      "MongoDB",
      "DBMS",
    ],
  },
  {
    id: "ml",
    name: "Machine Learning",
    shortName: "Machine Learning",
    accent: "emerald",
    skills: [
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "SVM",
      "Random Forest",
      "Ensemble Methods",
      "OpenCV",
    ],
  },
  {
    id: "cloud-devops",
    name: "Cloud & DevOps",
    shortName: "Cloud & DevOps",
    accent: "cyan",
    skills: [
      "AWS (EC2, RDS, CloudWatch, SNS)",
      "Docker",
      "Docker Compose",
      "GitHub Actions (CI/CD)",
      "Nginx",
      "Caddy",
      "Linux",
      "Git",
    ],
  },
  {
    id: "frameworks",
    name: "Frameworks & Tools",
    shortName: "Frameworks & Tools",
    accent: "emerald",
    skills: [
      "FastAPI",
      "SQLModel",
      "Next.js",
      "TypeScript",
      "Pytest",
      "SSE",
      "REST APIs",
      "OAuth 2.0",
      "Streamlit",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: "Microsoft Certified: Fabric Data Engineer Associate",
    issuer: "Microsoft",
    period: "Sep 2026 – Sep 2027",
    badgeCode: "MS-FABRIC",
  },
  {
    name: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle",
    period: "Jul 2026 – Jun 2028",
    badgeCode: "OCI-AGENTIC",
  },
  {
    name: "Oracle Certified Professional: OCI Data Science & Autonomous Database Cloud 2025",
    issuer: "Oracle",
    period: "Aug 2025 – Aug 2027",
    badgeCode: "OCI-PRO",
  },
  {
    name: "Salesforce Certified Agentforce Specialist",
    issuer: "Salesforce",
    period: "Apr 2025",
    badgeCode: "SF-AGENT",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech Computer Science (Data Science)",
    institution:
      "Swami Keshvanand Institute of Technology (SKIT), Jaipur (RTU)",
    period: "Nov 2022 – May 2026",
    score: "CGPA: 8.92 / 10.0",
  },
  {
    degree: "Higher Secondary (Class XII)",
    institution: "St. Teresa Vidya Deep, Udaipur",
    period: "2020 – 2022",
    score: "77.20%",
  },
];
