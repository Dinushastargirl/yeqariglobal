"use client";

import { useState } from "react";
import { projects, projectFilters, type ProjectFilterCategory } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function WorkPortfolioClient() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.filterCategory === activeFilter);

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Filter projects by category">
        {projectFilters.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                isActive
                  ? "bg-[#7046E8] text-white shadow-sm"
                  : "bg-[#F8F7FC] text-[#777381] hover:bg-[#EEE8FF] hover:text-[#4B27A8] border border-[#15131C]/8"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      {filteredProjects.length > 0 ? (
        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-[#15131C]/10 bg-[#F8F7FC] p-12 text-center">
          <p className="text-base font-medium text-[#15131C]">
            No public concepts listed under {activeFilter} yet.
          </p>
          <p className="mt-2 text-sm text-[#777381]">
            Contact us to discuss custom {activeFilter.toLowerCase()} capabilities.
          </p>
        </div>
      )}
    </div>
  );
}
