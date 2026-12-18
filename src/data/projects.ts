export type ProjectFilterCategory =
  | "All"
  | "Software & SaaS"
  | "Web Development"
  | "AI Engineering"
  | "Automation";

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  type: Exclude<ProjectFilterCategory, "All">;
  overview: string;
  businessProblem: string;
  solution: string;
  keyFeatures: string[];
  technologyStack: string[];
  screenshots: string[];
  demoUrl?: string;
  videoWalkthroughUrl?: string;
  verifiedOutcomes: string[];
  status: "Published" | "In Preparation";
}

export const projectFilters: ProjectFilterCategory[] = [
  "All",
  "Software & SaaS",
  "Web Development",
  "AI Engineering",
  "Automation",
];

// Add approved, populated case studies here when ready for publication.
export const projects: CaseStudy[] = [];
