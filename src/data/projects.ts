export type ProjectFilterCategory =
  | "All"
  | "Software & SaaS"
  | "Web Development"
  | "AI Engineering"
  | "Automation"
  | "Mobile Applications";

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  filterCategory: Exclude<ProjectFilterCategory, "All">;
  statusLabel: string;
  description: string;
  highlights: string[];
  link?: string;
  linkLabel?: string;
  accentColor: string;
  visualType: "web" | "saas" | "ai" | "mobile";
}

export const projectFilters: ProjectFilterCategory[] = [
  "All",
  "Software & SaaS",
  "Web Development",
  "AI Engineering",
  "Automation",
  "Mobile Applications",
];

export const projects: ProjectItem[] = [
  {
    id: "ramani-fernando-salons",
    number: "01",
    title: "RAMANI FERNANDO SALONS",
    category: "Website Design & Development",
    filterCategory: "Web Development",
    statusLabel: "Independent Website Concept & Recreation",
    description:
      "A premium website recreation concept for a leading salon brand, exploring a more modern digital experience through refined presentation, responsive layouts and improved customer journeys.",
    highlights: [
      "Editorial brand presentation and visual hierarchy",
      "Responsive mobile-first layout architecture",
      "Streamlined service discovery and customer journey",
    ],
    link: "https://ramani-fernando-salons.vercel.app/",
    linkLabel: "View Concept",
    accentColor: "#7046E8",
    visualType: "web",
  },
  {
    id: "akarsha",
    number: "02",
    title: "AKARSHA",
    category: "SaaS & Business Management Software",
    filterCategory: "Software & SaaS",
    statusLabel: "Platform Concept",
    description:
      "A salon management software concept designed to bring essential business operations together through an integrated digital platform.",
    highlights: [
      "Unified operational dashboard concept",
      "Structured appointment and service workflow design",
      "Modular SaaS architecture",
    ],
    accentColor: "#4B27A8",
    visualType: "saas",
  },
  {
    id: "nutrigpt",
    number: "03",
    title: "NUTRIGPT",
    category: "AI-Powered Application",
    filterCategory: "AI Engineering",
    statusLabel: "AI Application Concept",
    description:
      "An AI application concept exploring how intelligent systems can support personalised digital experiences.",
    highlights: [
      "Conversational AI interface exploration",
      "Structured prompt and response workflow",
      "Clean, focused user experience",
    ],
    accentColor: "#7046E8",
    visualType: "ai",
  },
  {
    id: "pickher",
    number: "04",
    title: "PICKHER",
    category: "Mobile Application Development",
    filterCategory: "Mobile Applications",
    statusLabel: "Platform Concept",
    description:
      "A mobility platform concept exploring passenger and driver experiences supported by connected applications and administrative tools.",
    highlights: [
      "Passenger and driver experience architecture",
      "Connected mobile and administrative interface concepts",
      "Safety-focused mobility workflow exploration",
    ],
    accentColor: "#4B27A8",
    visualType: "mobile",
  },
];
