export interface TechCategory {
  id: string;
  label: string;
  description: string;
  items: string[];
}

export const techStack: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    description: "Fast, accessible interfaces built for modern web and mobile.",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Flutter"],
  },
  {
    id: "backend",
    label: "Backend",
    description: "Resilient APIs and server architectures engineered for scale.",
    items: ["Java", "Spring Boot", "Node.js", "Python", "REST APIs"],
  },
  {
    id: "ai-ml",
    label: "AI & Machine Learning",
    description: "Production intelligence, retrieval systems, and agentic workflows.",
    items: [
      "Python",
      "LLM integrations",
      "RAG architectures",
      "AI agents",
      "Machine learning frameworks",
    ],
  },
  {
    id: "databases",
    label: "Databases",
    description: "Reliable data storage, indexing, and low-latency caching.",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    id: "cloud",
    label: "Cloud & Infrastructure",
    description: "Automated deployment, containerisation, and cloud operations.",
    items: ["AWS", "Cloud deployment", "Docker", "CI/CD", "Git"],
  },
];
