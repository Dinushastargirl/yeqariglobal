import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, User } from "lucide-react";
import { FadeIn } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About",
  description:
    "YEQARI GLOBAL is a technology and AI engineering company focused on building practical digital products, intelligent systems and custom software for ambitious businesses.",
  alternates: { canonical: "/about" },
};

const internationalPoints = [
  "Remote-first collaboration across time zones",
  "Direct access to the engineering team",
  "Clear project milestones and structured scope",
  "Regular progress demonstrations",
  "Transparent communication and documented technical handover",
  "Client ownership of agreed deliverables",
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#15131C] text-white py-20 lg:py-28 bg-grid-dark">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#BCA4FF]">
              ABOUT YEQARI GLOBAL
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Built beyond the brief.
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5 text-lg leading-relaxed text-[#777381]">
            <FadeIn>
              <p className="text-[#15131C] font-medium text-xl">
                YEQARI GLOBAL is a technology and AI engineering company focused
                on building practical digital products, intelligent systems and
                custom software for ambitious businesses.
              </p>
              <p className="mt-5">
                We combine engineering, thoughtful product development and
                creative problem-solving to turn complex requirements into
                technology that creates value.
              </p>
            </FadeIn>
          </div>
          <div className="lg:col-span-5">
            <FadeIn delay={0.1}>
              <div className="rounded-3xl border border-[#15131C]/10 bg-[#F8F7FC] p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7046E8]">
                  HOW WE DELIVER
                </p>
                <ul className="mt-5 space-y-3">
                  {internationalPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[#15131C]/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7046E8]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Founder Profile Section */}
      <section className="bg-[#F8F7FC] py-20 lg:py-28 border-t border-[#15131C]/6">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
              LEADERSHIP
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl">
              Founder Profile
            </h2>
          </FadeIn>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 items-center rounded-3xl border border-[#15131C]/10 bg-white p-8 sm:p-10 lg:p-12">
            {/* Replace with the actual founder photograph when supplied. */}
            <div className="lg:col-span-4">
              <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-[#7046E8]/35 bg-[#F8F7FC] p-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EEE8FF] text-[#7046E8]">
                  <User className="h-7 w-7" />
                </div>
                <p className="mt-4 font-display text-sm font-semibold text-[#15131C]">
                  Founder Profile Photo
                </p>
                <p className="mt-1 text-xs text-[#777381]">
                  Portrait placeholder (4:5)
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#15131C]">
                  Founder Name
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#7046E8]">
                  Founder &amp; Lead Engineer &mdash; YEQARI GLOBAL
                </p>
              </div>
              <p className="text-base leading-relaxed text-[#777381]">
                Short professional biography will be placed here once supplied,
                covering engineering leadership, product architecture, and
                working directly with international clients.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#7046E8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4B27A8]"
                >
                  Start a Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
