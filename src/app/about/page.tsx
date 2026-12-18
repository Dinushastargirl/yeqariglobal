import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About",
  description:
    "YEQARI GLOBAL exists to bring ambitious ideas to life through thoughtful technology and engineering.",
  alternates: { canonical: "/about" },
};

const philosophy = [
  "Think critically.",
  "Design intentionally.",
  "Engineer responsibly.",
  "Build beyond the brief.",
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
              Built on curiosity. Driven by engineering.
            </h1>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6 text-lg leading-relaxed text-[#777381]">
            <FadeIn>
              <p className="text-[#15131C] font-medium text-xl">
                YEQARI GLOBAL exists to bring ambitious ideas to life through
                thoughtful technology and engineering.
              </p>
              <p className="mt-5">
                We believe great digital solutions are created through a
                combination of creativity, technical expertise and a genuine
                understanding of the problems they are designed to solve.
              </p>
              <p className="mt-5">
                Our work spans software development, SaaS platforms, artificial
                intelligence and intelligent automation.
              </p>
              <p className="mt-5">
                We focus on building technology that is purposeful, practical
                and designed to evolve.
              </p>
            </FadeIn>
          </div>

          <div className="lg:col-span-5">
            <FadeIn delay={0.1}>
              <div className="rounded-3xl border border-[#15131C]/10 bg-[#F8F7FC] p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7046E8]">
                  OUR PHILOSOPHY
                </p>
                <ul className="mt-6 space-y-4">
                  {philosophy.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-center gap-4 border-b border-[#15131C]/8 pb-4 last:border-b-0 last:pb-0"
                    >
                      <span className="font-display text-sm font-bold text-[#7046E8]">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-xl font-bold text-[#15131C]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-[#15131C]/10">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#7046E8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4B27A8]"
                  >
                    Start a Project
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
