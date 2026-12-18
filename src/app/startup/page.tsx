import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { FadeIn } from "@/components/MotionPrimitives";
import { StartupHubClient } from "@/components/StartupHubClient";

export const metadata: Metadata = {
  title: "YEQARI STARTUP — Not Another Startup Program",
  description:
    "A high-conviction incubator for students, young entrepreneurs, and first-time builders moving from idea to real software.",
  alternates: { canonical: "/startup" },
};

const audiences = [
  "Students With Ideas",
  "Young Entrepreneurs",
  "Aspiring Founders",
  "First-Time Builders",
  "Early-Stage Builders",
  "Makers Starting From Zero",
];

export default function StartupPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#15131C] text-white py-20 lg:py-28 bg-grid-dark relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#7046E8]/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 relative z-10 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <FadeIn>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#BCA4FF]">
                YEQARI / STARTUP HUB &mdash; NOT ANOTHER STARTUP PROGRAM
              </p>
              <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Your idea does not need to stay an idea.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
                We help students, young entrepreneurs and early-stage founders
                move from an idea to something real. No academic lectures, no
                generic slide decks. Just real engineering, design, and execution.
              </p>
              <p className="mt-6 font-display text-xs font-bold uppercase tracking-[0.25em] text-[#BCA4FF]">
                IDEA &rarr; BUILD &rarr; TEST &rarr; LEARN &rarr; GROW
              </p>
              <div className="mt-8">
                <a
                  href="#apply"
                  className="inline-flex items-center gap-2 rounded-full bg-[#7046E8] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#4B27A8]"
                >
                  Apply to YEQARI STARTUP
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </FadeIn>
          </div>
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <FadeIn delay={0.12}>
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#15131C] p-3 shadow-[0_24px_60px_-16px_rgba(112,70,232,0.45)]">
                <Image
                  src="/images/nas-logo.jpg"
                  alt="NAS — Not Another Startup logo"
                  width={320}
                  height={320}
                  className="rounded-2xl object-cover"
                  priority
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Official Program Identity & Who This Is For */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <FadeIn>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
                OFFICIAL PROGRAM IDENTITY
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl">
                YEQARI STARTUP &mdash; NOT ANOTHER STARTUP PROGRAM
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#777381] sm:text-lg">
                A high-conviction incubator for students, young entrepreneurs,
                and first-time builders moving from idea to real software.
              </p>
            </FadeIn>
          </div>
          <div className="lg:col-span-6">
            <FadeIn delay={0.1}>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
                WHO THIS IS FOR
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {audiences.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-[#15131C]/10 bg-[#F8F7FC] px-4 py-3.5 text-sm font-medium text-[#15131C]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <StartupHubClient />

      {/* Take the First Step */}
      <section className="bg-[#15131C] py-20 text-white">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#BCA4FF]">
            TAKE THE FIRST STEP
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
            Tell us about what you want to build.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/70">
            You don&apos;t need a 30-page business plan. You just need an idea,
            curiosity, and the commitment to turn it into something real.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#apply"
              className="inline-flex items-center gap-2 rounded-full bg-[#7046E8] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#4B27A8] transition-colors"
            >
              Apply to YEQARI STARTUP
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="mailto:hello@yeqari.global?subject=YEQARI%20STARTUP%20Inquiry"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <Mail className="h-4 w-4" />
              Email hello@yeqari.global
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
