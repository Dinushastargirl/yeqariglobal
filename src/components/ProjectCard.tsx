import Link from "next/link";
import { ArrowUpRight, Layers, Globe, Sparkles, Smartphone } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

function ProjectMockup({ type }: { type: ProjectItem["visualType"] }) {
  if (type === "web") {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#EEE8FF] via-[#F8F7FC] to-white border border-[#7046E8]/15 p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#7046E8]/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#BCA4FF]/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#15131C]/15" />
          </div>
          <Globe className="h-4 w-4 text-[#7046E8]" />
        </div>
        <div className="space-y-2.5 my-auto">
          <div className="h-3 w-24 rounded-full bg-[#7046E8]/25" />
          <div className="h-6 w-3/4 rounded-lg bg-[#15131C]/85" />
          <div className="h-3 w-2/3 rounded-full bg-[#777381]/30" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="h-10 rounded-lg bg-white border border-[#15131C]/8 shadow-xs" />
          <div className="h-10 rounded-lg bg-[#7046E8]/12 border border-[#7046E8]/20" />
          <div className="h-10 rounded-lg bg-white border border-[#15131C]/8 shadow-xs" />
        </div>
      </div>
    );
  }

  if (type === "saas") {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-xl bg-[#15131C] border border-white/10 p-5 flex flex-col justify-between text-white">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium tracking-wider text-[#BCA4FF] uppercase">
            Platform UI
          </span>
          <Layers className="h-4 w-4 text-[#BCA4FF]" />
        </div>
        <div className="grid grid-cols-12 gap-2.5 my-auto">
          <div className="col-span-4 space-y-2 rounded-lg bg-white/6 p-2.5">
            <div className="h-2 w-10 rounded bg-[#BCA4FF]/50" />
            <div className="h-2 w-14 rounded bg-white/20" />
            <div className="h-2 w-12 rounded bg-white/20" />
          </div>
          <div className="col-span-8 space-y-2 rounded-lg bg-white/6 p-2.5">
            <div className="flex justify-between">
              <div className="h-2.5 w-16 rounded bg-white/40" />
              <div className="h-2.5 w-8 rounded bg-[#7046E8]" />
            </div>
            <div className="h-12 w-full rounded bg-gradient-to-r from-[#7046E8]/40 to-[#4B27A8]/40 border border-[#BCA4FF]/20" />
          </div>
        </div>
        <div className="flex gap-2">
          <div className="h-2 w-16 rounded-full bg-[#7046E8]" />
          <div className="h-2 w-10 rounded-full bg-white/20" />
        </div>
      </div>
    );
  }

  if (type === "ai") {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#1E1B28] to-[#15131C] border border-[#7046E8]/30 p-5 flex flex-col justify-between text-white">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium tracking-wider text-[#BCA4FF] uppercase">
            AI Engine
          </span>
          <Sparkles className="h-4 w-4 text-[#BCA4FF]" />
        </div>
        <div className="space-y-2.5 my-auto">
          <div className="ml-auto w-3/4 rounded-xl rounded-tr-sm bg-[#7046E8]/30 border border-[#BCA4FF]/25 p-2.5">
            <div className="h-2 w-2/3 rounded bg-white/70" />
          </div>
          <div className="w-4/5 rounded-xl rounded-tl-sm bg-white/8 border border-white/10 p-2.5 space-y-1.5">
            <div className="h-2 w-full rounded bg-[#BCA4FF]/60" />
            <div className="h-2 w-4/5 rounded bg-white/30" />
          </div>
        </div>
        <div className="h-7 w-full rounded-full bg-white/6 border border-white/10 flex items-center px-3 justify-between">
          <div className="h-2 w-24 rounded bg-white/25" />
          <div className="h-3.5 w-3.5 rounded-full bg-[#7046E8]" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-52 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#F8F7FC] to-[#EEE8FF] border border-[#7046E8]/15 p-5 flex items-center justify-center gap-4">
      <div className="h-36 w-24 rounded-2xl bg-[#15131C] p-2.5 shadow-lg flex flex-col justify-between border border-white/10">
        <div className="mx-auto h-1 w-6 rounded-full bg-white/25" />
        <div className="space-y-1.5">
          <div className="h-8 rounded-lg bg-[#7046E8]/40 border border-[#BCA4FF]/30" />
          <div className="h-2 w-12 rounded bg-white/30" />
          <div className="h-2 w-10 rounded bg-white/20" />
        </div>
        <div className="h-4 w-full rounded-full bg-[#7046E8]" />
      </div>
      <div className="space-y-2">
        <Smartphone className="h-5 w-5 text-[#7046E8]" />
        <div className="h-2.5 w-20 rounded bg-[#15131C]/80" />
        <div className="h-2 w-16 rounded bg-[#777381]/40" />
        <div className="h-2 w-12 rounded bg-[#7046E8]/40" />
      </div>
    </div>
  );
}

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[#15131C]/10 bg-white p-6 transition-all duration-300 hover:border-[#7046E8]/45 hover:shadow-[0_20px_48px_-16px_rgba(112,70,232,0.18)]">
      <div>
        <ProjectMockup type={project.visualType} />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7046E8]">
            {project.category}
          </span>
          <span className="rounded-full bg-[#EEE8FF] px-3 py-1 text-[11px] font-medium text-[#4B27A8]">
            {project.statusLabel}
          </span>
        </div>

        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#15131C]">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#777381]">
          {project.description}
        </p>

        <ul className="mt-4 space-y-1.5 border-t border-[#15131C]/8 pt-4">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs text-[#15131C]/75"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7046E8]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-4 border-t border-[#15131C]/8 flex items-center justify-between">
        <span className="font-display text-xs font-semibold text-[#777381]">
          PROJECT {project.number}
        </span>
        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7046E8] hover:text-[#4B27A8] transition-colors"
          >
            {project.linkLabel ?? "View Project"}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        ) : (
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15131C]/70 hover:text-[#7046E8] transition-colors"
          >
            Request Walkthrough
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </article>
  );
}
