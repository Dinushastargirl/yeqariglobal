import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { coreServices } from "@/data/services";
import { FadeIn } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore YEQARI GLOBAL's four core engineering disciplines: SaaS & Software Development, Website & Web Application Development, AI Engineering Solutions, and AI Automation & Integrations.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-[#15131C] text-white py-20 lg:py-28 bg-grid-dark">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#BCA4FF]">
              OUR SERVICES
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Four disciplines. One engineering mindset.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              From custom SaaS platforms and high-performance web applications to
              production AI systems and intelligent workflow automation, we
              engineer technology built around your business.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Detailed Service Divisions */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-20">
          {coreServices.map((service, idx) => (
            <FadeIn key={service.id} delay={idx * 0.04}>
              <div
                id={service.id}
                className="scroll-mt-24 rounded-3xl border border-[#15131C]/10 bg-[#F8F7FC] p-8 sm:p-10 lg:p-12"
              >
                <div className="grid gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-5 space-y-5">
                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#7046E8]">
                      SERVICE {service.number} &mdash; {service.category}
                    </span>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl">
                      {service.headline}
                    </h2>
                    <p className="text-base leading-relaxed text-[#777381]">
                      {service.whatItIs}
                    </p>
                    <div className="pt-2">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 rounded-full bg-[#7046E8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4B27A8]"
                      >
                        Discuss a Project
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid gap-8 sm:grid-cols-2">
                    <div className="rounded-2xl bg-white p-6 border border-[#15131C]/8">
                      <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#15131C]">
                        Problems It Solves
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {service.problemsSolved.map((problem) => (
                          <li
                            key={problem}
                            className="flex items-start gap-2.5 text-sm text-[#777381]"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7046E8]" />
                            <span>{problem}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-white p-6 border border-[#15131C]/8">
                      <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#15131C]">
                        What We Can Build
                      </h3>
                      <ul className="mt-4 space-y-2">
                        {service.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2 text-sm text-[#15131C]/80"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7046E8]" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-white p-6 border border-[#15131C]/8">
                      <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#15131C]">
                        Example Use Cases
                      </h3>
                      <ul className="mt-4 space-y-2.5">
                        {service.useCases.map((uc) => (
                          <li
                            key={uc}
                            className="flex items-start gap-2.5 text-sm text-[#777381]"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#BCA4FF]" />
                            <span>{uc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-white p-6 border border-[#15131C]/8">
                      <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#15131C]">
                        Relevant Technologies
                      </h3>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg bg-[#EEE8FF] px-3 py-1.5 text-xs font-medium text-[#4B27A8]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
