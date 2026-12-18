"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FadeIn } from "./MotionPrimitives";

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the business, problem, users and objectives.",
    detail: "Discovery calls, requirements mapping, and clear milestones.",
  },
  {
    number: "02",
    title: "Architect",
    description:
      "Define the technical approach, system architecture and project scope.",
    detail: "System design, data modelling, and structured delivery plan.",
  },
  {
    number: "03",
    title: "Engineer",
    description:
      "Design, develop, integrate and test the solution.",
    detail: "Regular progress demonstrations and review checkpoints.",
  },
  {
    number: "04",
    title: "Launch & Evolve",
    description:
      "Deploy, document, hand over and support the next stage.",
    detail: "Production deployment, technical handover, and ongoing support.",
  },
];

export function ApproachTimeline() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="bg-[#F8F7FC] py-24 lg:py-32 border-y border-[#15131C]/6">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeIn>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
              HOW WE WORK
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl lg:text-5xl">
              From possibility to production.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#777381] sm:text-lg">
              Structured engineering delivery with regular updates, review
              points and clear milestones at every stage.
            </p>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const isActive = activeStep === index;
            return (
              <motion.button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(index)}
                onMouseEnter={() => setActiveStep(index)}
                className={`group relative flex flex-col justify-between rounded-2xl border p-7 text-left transition-all duration-300 ${
                  isActive
                    ? "border-[#7046E8] bg-white shadow-[0_16px_40px_-14px_rgba(112,70,232,0.22)]"
                    : "border-[#15131C]/10 bg-white/70 hover:bg-white hover:border-[#7046E8]/40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-display text-sm font-bold tracking-widest ${
                        isActive ? "text-[#7046E8]" : "text-[#777381]"
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-colors ${
                        isActive ? "bg-[#7046E8]" : "bg-[#BCA4FF]/50"
                      }`}
                    />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#15131C]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#777381]">
                    {step.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#15131C]/8">
                  <p className="text-xs font-medium text-[#4B27A8]">
                    {step.detail}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
