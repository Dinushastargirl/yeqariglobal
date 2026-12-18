import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  Workflow,
} from "lucide-react";
import { FadeIn } from "@/components/MotionPrimitives";
import { TechStackSection } from "@/components/TechStackSection";
import { ProjectCard } from "@/components/ProjectCard";
import { ApproachTimeline } from "@/components/ApproachTimeline";
import { coreServices } from "@/data/services";
import { projects } from "@/data/projects";

const serviceIcons = [Layers, Globe, Cpu, Workflow];

const industries = [
  {
    title: "Beauty & Wellness",
    items: [
      "Booking systems",
      "Salon management platforms",
      "AI customer assistants",
      "Business automation",
    ],
  },
  {
    title: "Healthcare & Professional Services",
    items: [
      "Digital platforms",
      "Appointment workflows",
      "Intelligent enquiry systems",
      "Operational automation",
    ],
  },
  {
    title: "Startups & Technology Companies",
    items: [
      "MVP development",
      "SaaS platforms",
      "AI product engineering",
      "Custom software",
    ],
  },
  {
    title: "Retail & E-commerce",
    items: [
      "E-commerce platforms",
      "Customer portals",
      "Intelligent support",
      "Business integrations",
    ],
  },
];

const whyYeqari = [
  {
    number: "01",
    title: "Engineering-first thinking",
    description:
      "We approach projects with technical depth, practical thinking and a focus on building solutions that work.",
  },
  {
    number: "02",
    title: "Built around your needs",
    description:
      "Every business is different. We develop solutions based on real requirements rather than forcing businesses into generic templates.",
  },
  {
    number: "03",
    title: "Technology with purpose",
    description:
      "We use modern technologies and AI where they create genuine value, not simply because they are trending.",
  },
  {
    number: "04",
    title: "Designed to evolve",
    description:
      "We consider scalability, maintainability and future development from the beginning.",
  },
  {
    number: "05",
    title: "One team, connected expertise",
    description:
      "Software, product design, AI engineering and automation brought together through one development partner.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* SECTION 01 — HERO */}
      <section className="relative overflow-hidden bg-white bg-grid-light pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#EEE8FF]/70 to-transparent blur-3xl"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <FadeIn delay={0.05}>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#7046E8]/20 bg-[#EEE8FF]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#4B27A8]">
                  <Sparkles className="h-3.5 w-3.5 text-[#7046E8]" />
                  YEQARI GLOBAL | SOFTWARE &amp; AI ENGINEERING
                </div>
              </FadeIn>

              <FadeIn delay={0.12}>
                <h1 className="mt-7 font-display text-4xl font-bold tracking-tight text-[#15131C] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
                  The technology team that{" "}
                  <span className="bg-gradient-to-r from-[#7046E8] to-[#4B27A8] bg-clip-text text-transparent">
                    builds beyond the brief.
                  </span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.18}>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#777381] sm:text-xl">
                  We design, engineer and deliver custom software, SaaS products
                  and intelligent AI solutions that take your ideas further.
                </p>
              </FadeIn>

              <FadeIn delay={0.22}>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#15131C]/70 sm:text-sm">
                  SaaS Development &middot; Software Engineering &middot; AI
                  Solutions &middot; Intelligent Automation
                </p>
              </FadeIn>

              <FadeIn delay={0.28}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#7046E8] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(112,70,232,0.55)] transition-all hover:bg-[#4B27A8] hover:-translate-y-0.5"
                  >
                    Start a Project
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-2 rounded-full border border-[#15131C]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#15131C] transition-all hover:border-[#7046E8] hover:text-[#7046E8]"
                  >
                    Explore Our Work
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-5">
              <FadeIn delay={0.2} direction="none">
                <div className="relative overflow-hidden rounded-3xl border border-[#7046E8]/20 bg-[#15131C] shadow-[0_24px_60px_-16px_rgba(112,70,232,0.35)]">
                  <video
                    src="/intro%20video/yeqari%20global%20hero%20reel.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="aspect-video w-full object-cover"
                  />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — INTRODUCTION */}
      <section className="bg-[#F8F7FC] py-24 lg:py-28 border-y border-[#15131C]/6">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <FadeIn>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
                  WHAT WE DO
                </p>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                  Technology should move your business forward.
                </h2>
              </FadeIn>
            </div>
            <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#777381] sm:text-lg">
              <FadeIn delay={0.1}>
                <p className="text-[#15131C] font-medium">
                  The right technology does more than solve today&apos;s
                  problems. It creates new possibilities.
                </p>
                <p className="mt-4">
                  At YEQARI GLOBAL, we bring software engineering, product
                  thinking and artificial intelligence together to create
                  digital solutions that make a meaningful difference.
                </p>
                <p className="mt-4">
                  From building a new software product to transforming existing
                  business operations, we turn complex challenges into
                  practical, scalable solutions.
                </p>
                <div className="mt-8">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#7046E8] hover:text-[#4B27A8] transition-colors"
                  >
                    Discover Our Capabilities
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — OUR CORE SERVICES */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
                WHAT WE BUILD
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl lg:text-5xl">
                Four disciplines. One engineering mindset.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#777381] sm:text-lg">
                From the first idea to the final deployment, we develop the
                technology that helps businesses innovate, operate and grow.
              </p>
            </div>
          </FadeIn>

          <div className="mt-14 grid gap-7 md:grid-cols-2">
            {coreServices.map((service, idx) => {
              const Icon = serviceIcons[idx] ?? Layers;
              return (
                <FadeIn key={service.id} delay={idx * 0.06}>
                  <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#15131C]/10 bg-[#F8F7FC]/60 p-8 transition-all duration-300 hover:bg-white hover:border-[#7046E8]/45 hover:shadow-[0_20px_48px_-16px_rgba(112,70,232,0.16)]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7046E8]">
                          SERVICE {service.number} &mdash; {service.category}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEE8FF] text-[#7046E8] transition-colors group-hover:bg-[#7046E8] group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#15131C]">
                        {service.headline}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#777381] sm:text-base">
                        {service.description}
                      </p>

                      <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {service.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2 text-xs text-[#15131C]/80 sm:text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7046E8]" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-5 border-t border-[#15131C]/8">
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#7046E8] hover:text-[#4B27A8] transition-colors"
                      >
                        {service.ctaLabel}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 04 — TECHNOLOGY CAPABILITIES */}
      <TechStackSection />

      {/* SECTION 05 — OUR WORK */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeIn>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
                  SELECTED WORK
                </p>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl lg:text-5xl">
                  Ideas are only the beginning.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#777381] sm:text-lg">
                  Explore selected digital products, platforms and engineering
                  projects developed through creative thinking and technical
                  execution.
                </p>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#7046E8] hover:text-[#4B27A8] transition-colors shrink-0"
              >
                View All Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeIn>

          <div className="mt-14 grid gap-7 md:grid-cols-2">
            {projects.map((project, idx) => (
              <FadeIn key={project.id} delay={idx * 0.06}>
                <ProjectCard project={project} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — INDUSTRIES & SOLUTIONS */}
      <section className="bg-[#F8F7FC] py-24 lg:py-28 border-t border-[#15131C]/6">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
                SOLUTIONS FOR BUSINESS
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl lg:text-5xl">
                Technology shaped around the way you work.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#777381] sm:text-lg">
                Every business has different challenges. We engineer digital
                solutions around the people, processes and opportunities that
                make each business unique.
              </p>
            </div>
          </FadeIn>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, idx) => (
              <FadeIn key={industry.title} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#15131C]/10 bg-white p-6 transition-all duration-300 hover:border-[#7046E8]/45 hover:shadow-[0_14px_36px_-14px_rgba(112,70,232,0.16)]">
                  <div>
                    <span className="inline-block h-2 w-8 rounded-full bg-[#7046E8]" />
                    <h3 className="mt-4 font-display text-xl font-bold text-[#15131C]">
                      {industry.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {industry.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-sm text-[#777381]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#BCA4FF]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#15131C]/8">
                    <Link
                      href="/solutions"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#7046E8] hover:text-[#4B27A8]"
                    >
                      Explore Solutions
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 — OUR APPROACH */}
      <ApproachTimeline />

      {/* SECTION 08 — WHY YEQARI */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <FadeIn>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
                  WHY WORK WITH US
                </p>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                  Beyond delivering a project. Building something that matters.
                </h2>
              </FadeIn>
            </div>
            <div className="lg:col-span-7 divide-y divide-[#15131C]/10">
              {whyYeqari.map((item, idx) => (
                <FadeIn key={item.number} delay={idx * 0.05}>
                  <div className="py-6 first:pt-0 last:pb-0 flex gap-5">
                    <span className="font-display text-sm font-bold text-[#7046E8] pt-1">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#15131C]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#777381] sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — FINAL CALL TO ACTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#15131C] via-[#1E1B28] to-[#4B27A8] py-24 lg:py-28 text-white">
        <div
          className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#7046E8]/30 blur-3xl"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8 relative z-10">
          <FadeIn>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Have something worth building?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              Let&apos;s turn your next idea into something real. Tell us what
              you&apos;re working on and let&apos;s explore what we can build
              together.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#7046E8] px-8 py-4 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(112,70,232,0.65)] transition-all hover:bg-white hover:text-[#15131C]"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-white/15"
              >
                Contact YEQARI
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
