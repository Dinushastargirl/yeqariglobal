import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Industry-focused software, SaaS, and AI automation solutions shaped around Beauty & Wellness, Healthcare & Professional Services, Startups, and Retail & E-commerce.",
  alternates: { canonical: "/solutions" },
};

const solutionAreas = [
  {
    industry: "Beauty & Wellness",
    problem:
      "Salons and wellness brands often rely on fragmented booking tools, manual WhatsApp replies, and disconnected customer records.",
    solution:
      "Unified booking portals, custom salon management platforms, and AI customer assistants that handle scheduling and enquiries automatically.",
    capabilities: [
      "Booking systems",
      "Salon management platforms",
      "AI customer assistants",
      "Business automation",
    ],
  },
  {
    industry: "Healthcare & Professional Services",
    problem:
      "Service practices lose valuable time to manual appointment coordination, repetitive client intake, and scattered documentation.",
    solution:
      "Secure digital client portals, automated appointment workflows, and intelligent enquiry systems that streamline operations.",
    capabilities: [
      "Digital platforms",
      "Appointment workflows",
      "Intelligent enquiry systems",
      "Operational automation",
    ],
  },
  {
    industry: "Startups & Technology Companies",
    problem:
      "Founders need to validate ideas quickly without accumulating brittle technical debt that blocks future scale.",
    solution:
      "Production-grade MVP development, scalable SaaS architectures, and AI-native product engineering built to evolve.",
    capabilities: [
      "MVP development",
      "SaaS platforms",
      "AI product engineering",
      "Custom software",
    ],
  },
  {
    industry: "Retail & E-commerce",
    problem:
      "Growing brands outgrow generic storefronts and struggle with manual order support, inventory sync, and disconnected tools.",
    solution:
      "High-performance e-commerce platforms, self-service customer portals, intelligent support, and custom API integrations.",
    capabilities: [
      "E-commerce platforms",
      "Customer portals",
      "Intelligent support",
      "Business integrations",
    ],
  },
];

export default function SolutionsPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#15131C] text-white py-20 lg:py-28 bg-grid-dark">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#BCA4FF]">
              SOLUTIONS FOR BUSINESS
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Technology shaped around the way you work.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              Every business has different challenges. We engineer digital
              solutions around the people, processes and opportunities that make
              each business unique.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 grid gap-8 md:grid-cols-2">
          {solutionAreas.map((area, idx) => (
            <FadeIn key={area.industry} delay={idx * 0.06}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-[#15131C]/10 bg-[#F8F7FC] p-8 sm:p-10">
                <div>
                  <span className="inline-block h-2 w-10 rounded-full bg-[#7046E8]" />
                  <h2 className="mt-5 font-display text-2xl font-bold text-[#15131C] sm:text-3xl">
                    {area.industry}
                  </h2>

                  <div className="mt-6 space-y-4">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7046E8]">
                        The Challenge
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#777381]">
                        {area.problem}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7046E8]">
                        Technical Approach
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#15131C]/85">
                        {area.solution}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {area.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-lg bg-white border border-[#15131C]/8 px-3 py-1.5 text-xs font-medium text-[#15131C]"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#15131C]/8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#7046E8] hover:text-[#4B27A8]"
                  >
                    Discuss a Solution
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
