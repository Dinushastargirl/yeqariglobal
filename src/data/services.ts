export interface ServiceItem {
  id: string;
  number: string;
  category: string;
  headline: string;
  description: string;
  capabilities: string[];
  ctaLabel: string;
  href: string;
  whatItIs: string;
  problemsSolved: string[];
  technologies: string[];
  useCases: string[];
}

export const coreServices: ServiceItem[] = [
  {
    id: "saas-software",
    number: "01",
    category: "SAAS & SOFTWARE DEVELOPMENT",
    headline: "Software built around your business.",
    description:
      "We design and develop custom software products and SaaS platforms that solve real problems, simplify operations and support business growth.",
    capabilities: [
      "Custom SaaS platform development",
      "Business management systems",
      "CRM and ERP solutions",
      "Custom software applications",
      "MVP development for startups",
      "Software architecture and backend engineering",
      "API development and integrations",
      "Database design and development",
    ],
    ctaLabel: "Explore Software Development",
    href: "/services#saas-software",
    whatItIs:
      "End-to-end engineering of multi-tenant SaaS products, internal business platforms, and scalable backend systems tailored to your exact operational model.",
    problemsSolved: [
      "Fragmented spreadsheets and manual processes slowing down teams",
      "Off-the-shelf software that forces your business into rigid workflows",
      "Legacy systems that cannot scale or integrate with modern tools",
      "Startups needing a reliable, production-ready MVP without technical debt",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "Java", "Spring Boot", "PostgreSQL", "Docker"],
    useCases: [
      "Multi-tenant SaaS platforms with subscription billing and role-based access",
      "Custom CRM, ERP, and operations dashboards",
      "Startup MVPs engineered for rapid iteration and scale",
      "Secure REST APIs and third-party system integrations",
    ],
  },
  {
    id: "web-development",
    number: "02",
    category: "WEBSITE & WEB APPLICATION DEVELOPMENT",
    headline: "Digital experiences engineered to perform.",
    description:
      "We create modern, high-performance websites and web applications that combine thoughtful design, powerful functionality and reliable engineering.",
    capabilities: [
      "Corporate and business websites",
      "Custom web applications",
      "E-commerce development",
      "Landing page development",
      "Website redesign and modernisation",
      "Booking and customer portals",
      "CMS development",
      "Responsive UI/UX development",
    ],
    ctaLabel: "Explore Web Development",
    href: "/services#web-development",
    whatItIs:
      "High-speed, accessible, and conversion-focused websites and interactive web applications built with modern frontend architecture.",
    problemsSolved: [
      "Outdated websites that fail to communicate brand credibility",
      "Slow page loads, poor mobile responsiveness, and weak SEO structure",
      "Disconnected customer journeys without self-service portals or booking",
      "Rigid templates that limit product storytelling and growth",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "AWS"],
    useCases: [
      "Brand-led corporate websites and product launch platforms",
      "Interactive client portals and appointment booking systems",
      "Modern e-commerce storefronts with custom checkout flows",
      "Complete website redesigns and performance modernisation",
    ],
  },
  {
    id: "ai-engineering",
    number: "03",
    category: "AI ENGINEERING SOLUTIONS",
    headline: "Intelligence designed for real-world impact.",
    description:
      "We develop AI-powered applications and intelligent systems that help businesses unlock new capabilities through modern artificial intelligence.",
    capabilities: [
      "Custom AI application development",
      "Large Language Model (LLM) applications",
      "Retrieval-Augmented Generation (RAG) systems",
      "AI agents and multi-agent systems",
      "Machine learning solutions",
      "Computer vision applications",
      "AI model integration and deployment",
      "Intelligent data processing",
    ],
    ctaLabel: "Explore AI Engineering",
    href: "/services#ai-engineering",
    whatItIs:
      "Production-grade artificial intelligence systems—from RAG knowledge engines and LLM-powered products to autonomous agents and ML pipelines.",
    problemsSolved: [
      "Unstructured company knowledge trapped in documents and silos",
      "Generic AI wrappers that lack accuracy, context, or reliability",
      "Manual data analysis and document review bottlenecks",
      "Difficulty integrating AI models securely into existing software",
    ],
    technologies: ["Python", "LLM Integrations", "RAG Architectures", "AI Agents", "PostgreSQL", "Redis", "Docker"],
    useCases: [
      "Enterprise knowledge assistants powered by Retrieval-Augmented Generation",
      "Domain-specific AI agents for research, triage, and synthesis",
      "Intelligent document extraction and structured data pipelines",
      "Custom AI-native SaaS features and APIs",
    ],
  },
  {
    id: "ai-automation",
    number: "04",
    category: "AI AUTOMATION & INTEGRATIONS",
    headline: "Make complex workflows work smarter.",
    description:
      "We connect intelligent automation with everyday business processes to reduce repetitive work, improve efficiency and create better customer experiences.",
    capabilities: [
      "AI-powered customer support",
      "WhatsApp AI assistants",
      "Business workflow automation",
      "Appointment and booking automation",
      "Intelligent lead management",
      "Document processing automation",
      "Third-party API integrations",
      "AI-powered business process automation",
    ],
    ctaLabel: "Explore AI Automation",
    href: "/services#ai-automation",
    whatItIs:
      "Connected automation pipelines that link your messaging channels, CRMs, calendars, and internal tools with intelligent decision-making.",
    problemsSolved: [
      "Teams spending hours on repetitive data entry and manual follow-ups",
      "Slow response times to customer enquiries across WhatsApp and web",
      "Missed appointments and uncoordinated booking workflows",
      "Disconnected tools that require manual copy-pasting between systems",
    ],
    technologies: ["Python", "Node.js", "REST APIs", "LLM Integrations", "AI Agents", "Webhooks", "PostgreSQL"],
    useCases: [
      "24/7 WhatsApp AI assistants for enquiries and appointment scheduling",
      "Automated lead qualification and CRM routing",
      "End-to-end document processing and invoice/form extraction",
      "Cross-platform API orchestration and workflow automation",
    ],
  },
];
