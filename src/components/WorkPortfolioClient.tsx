"use client";

import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { projects, type CaseStudy } from "@/data/projects";

function CaseStudyCard({ project }: { project: CaseStudy }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[#15131C]/10 bg-white p-7 transition-all duration-300 hover:border-[#7046E8]/45 hover:shadow-[0_20px_48px_-16px_rgba(112,70,232,0.16)]">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7046E8]">
            {project.category}
          </span>
          <span className="rounded-full bg-[#EEE8FF] px-3 py-1 text-[11px] font-medium text-[#4B27A8]">
            {project.type}
          </span>
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold text-[#15131C]">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#777381]">
          {project.overview}
        </p>
        {project.technologyStack.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologyStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg bg-[#F8F7FC] border border-[#15131C]/8 px-2.5 py-1 text-xs font-medium text-[#15131C]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
      {project.demoUrl && (
        <div className="mt-6 pt-4 border-t border-[#15131C]/8">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7046E8] hover:text-[#4B27A8]"
          >
            View Project
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </article>
  );
}

export function WorkPortfolioClient() {
  const published = projects.filter((p) => p.status === "Published");

  if (published.length === 0) {
    return (
      <div className="rounded-3xl border border-[#15131C]/10 bg-[#F8F7FC] p-10 sm:p-14 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEE8FF] text-[#7046E8]">
          <Layers className="h-6 w-6" />
        </div>
        <h3 className="mt-6 font-display text-2xl font-bold text-[#15131C]">
          Selected work is being prepared for publication
        </h3>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#777381] sm:text-base">
          We are documenting recent software, web application and AI
          engineering builds into structured case studies. In the meantime,
          reach out to discuss your project requirements.
        </p>
        <div className="mt-8">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#7046E8] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#4B27A8]"
          >
            Discuss Your Project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-7 md:grid-cols-2">
      {published.map((project) => (
        <CaseStudyCard key={project.id} project={project} />
      ))}
    </div>
  );
}
