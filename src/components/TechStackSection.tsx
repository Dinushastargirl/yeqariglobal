"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Server, BrainCircuit, Database, Cloud } from "lucide-react";
import { techStack } from "@/data/techStack";
import { FadeIn } from "./MotionPrimitives";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  frontend: Code2,
  backend: Server,
  "ai-ml": BrainCircuit,
  databases: Database,
  cloud: Cloud,
};

export function TechStackSection() {
  const [activeId, setActiveId] = useState<string>(techStack[0].id);

  return (
    <section className="bg-[#15131C] text-white py-24 lg:py-32 bg-grid-dark relative overflow-hidden">
      <div
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#7046E8]/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 relative z-10">
        <FadeIn>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#BCA4FF]">
              OUR TECHNOLOGY STACK
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Built with the right technology for the right problem.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
              We select technologies based on the requirements of each project,
              focusing on performance, scalability, security and long-term
              maintainability.
            </p>
          </div>
        </FadeIn>

        {/* Interactive Category Selector */}
        <div className="mt-12 flex flex-wrap gap-2.5" role="tablist" aria-label="Technology Categories">
          {techStack.map((cat) => {
            const Icon = categoryIcons[cat.id] ?? Code2;
            const isActive = activeId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(cat.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#7046E8] text-white shadow-[0_8px_24px_-6px_rgba(112,70,232,0.6)]"
                    : "bg-white/6 text-white/70 hover:bg-white/12 hover:text-white border border-white/10"
                }`}
              >
                <Icon className="h-4 w-4" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Grid of Categories */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {techStack.map((cat) => {
            const Icon = categoryIcons[cat.id] ?? Code2;
            const isHighlighted = activeId === cat.id;
            return (
              <motion.div
                key={cat.id}
                onMouseEnter={() => setActiveId(cat.id)}
                className={`rounded-2xl border p-6 transition-all duration-300 ${
                  isHighlighted
                    ? "border-[#BCA4FF]/60 bg-[#1E1B28] shadow-[0_12px_36px_-12px_rgba(112,70,232,0.35)]"
                    : "border-white/10 bg-white/[0.03] hover:border-white/20"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                      isHighlighted
                        ? "bg-[#7046E8] text-white"
                        : "bg-white/8 text-[#BCA4FF]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {cat.label}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-white/60 leading-relaxed">
                  {cat.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        isHighlighted
                          ? "bg-[#7046E8]/20 text-[#EEE8FF] border border-[#BCA4FF]/25"
                          : "bg-white/6 text-white/80 border border-white/8"
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
