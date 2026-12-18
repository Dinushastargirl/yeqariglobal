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
  ShieldCheck,
} from "lucide-react";
import { FadeIn } from "@/components/MotionPrimitives";
import { WorkPortfolioClient } from "@/components/WorkPortfolioClient";
import { LoomShowcase } from "@/components/LoomShowcase";
import { ApproachTimeline } from "@/components/ApproachTimeline";
import { coreServices } from "@/data/services";

const serviceIcons = [Layers, Globe, Cpu, Workflow];

const technicalCapabilities = [
  "Frontend engineering",
  "Backend engineering",
  "API architecture",
  "Database design",
  "Cloud infrastructure",
  "DevOps and deployment",
  "AI integration",
  "Application security",
  "Product design and UI/UX",
];

const deliveryHighlights = [
  "Remote-first collaboration",
  "Direct communication with the engineering team",
  "Clear milestones and project scope",
  "Regular progress demonstrations",
  "Documented handover",
  "International project coordination",
];

const engagementTiers = [
  {
    title: "Automation Sprint",
    price: "Starting at $1,000",
    description:
      "A focused automation project designed to improve one important business workflow.",
  },
  {
    title: "Web Application / MVP",
    price: "Starting at $2,500",
    description:
      "A custom application or product MVP built around defined requirements.",
  },
  {
    title: "Custom AI Engineering",
    price: "Starting at $3,500",
    description:
      "An AI-powered application, integration or intelligent workflow solution.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO SECTION */}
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
                  SOFTWARE &amp; AI ENGINEERING STUDIO
                </div>
              </FadeIn>

              <FadeIn delay={0.12}>
                <h1 className="mt-7 font-display text-4xl font-bold tracking-tight text-[#15131C] sm:text-5xl lg:text-[4rem] lg:leading-[1.05]">
                  Built beyond{" "}
                  <span className="bg-gradient-to-r from-[#7046E8] to-[#4B27A8] bg-clip-text text-transparent">
                    the brief.
                  </span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.18}>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#777381] sm:text-xl">
                  We design, engineer and deliver custom software, web
                  applications and AI-powered systems that help ambitious
                  businesses turn complex ideas into practical technology.
                </p>
              </FadeIn>

              <FadeIn delay={0.26}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#7046E8] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(112,70,232,0.55)] transition-all hover:bg-[#4B27A8] hover:-translate-y-0.5"
                  >
                    Start a Project
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 rounded-full border border-[#15131C]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#15131C] transition-all hover:border-[#7046E8] hover:text-[#7046E8]"
                  >
                    Explore Our Capabilities
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-5">
              <FadeIn delay={0.2} direction="none">
                <div className="relative rounded-3xl bg-gradient-to-br from-[#EEE8FF] via-white to-[#BCA4FF]/30 p-2 shadow-[0_24px_64px_-18px_rgba(112,70,232,0.28)] border border-[#7046E8]/15">
                  <div className="overflow-hidden rounded-2xl bg-white">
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
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#F8F7FC] py-24 lg:py-28 border-y border-[#15131C]/6">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <FadeIn>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
                  WHO WE ARE
                </p>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                  More than development. Engineering what comes next.
                </h2>
              </FadeIn>
            </div>
            <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#777381] sm:text-lg">
              <FadeIn delay={0.1}>
                <p>
                  From the first architecture decision to the final deployment,
                  we bring together software engineering, AI and thoughtful
                  product design to build technology that works in the real
                  world.
                </p>
                <div className="mt-8">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#7046E8] hover:text-[#4B27A8] transition-colors"
                  >
                    About YEQARI GLOBAL
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* FOUR ENGINEERING DIVISIONS */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
                ENGINEERING DIVISIONS
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl lg:text-5xl">
                Four disciplines. One engineering mindset.
              </h2>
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
                          {service.number}. {service.category}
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

      {/* TECHNICAL CAPABILITIES */}
      <section className="bg-[#15131C] text-white py-24 lg:py-28 bg-grid-dark">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#BCA4FF]">
                TECHNICAL CAPABILITIES
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Engineered from the inside out.
              </h2>
            </div>
          </FadeIn>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {technicalCapabilities.map((cap, idx) => (
              <FadeIn key={cap} delay={idx * 0.03}>
                <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-colors hover:border-[#BCA4FF]/40">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-[#BCA4FF]" />
                  <span className="font-display text-base font-semibold text-white">
                    {cap}
                  </span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED ENGINEERING WORK */}
      <section className="bg-white py-24 lg:py-28 border-b border-[#15131C]/6">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeIn>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
                  PORTFOLIO
                </p>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl lg:text-5xl">
                  Selected Engineering Work
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#777381] sm:text-lg">
                  A growing collection of software products, digital experiences
                  and engineering solutions.
                </p>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#7046E8] hover:text-[#4B27A8] shrink-0"
              >
                Explore Our Work
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeIn>

          <WorkPortfolioClient />
        </div>
      </section>

      {/* SEE HOW WE BUILD (LOOM PLACEHOLDER) */}
      <LoomShowcase />

      {/* HOW WE WORK */}
      <ApproachTimeline />

      {/* INTERNATIONAL DELIVERY */}
      <section className="bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <FadeIn>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
                INTERNATIONAL DELIVERY
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl">
                Built here. Delivered everywhere.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#777381]">
                We work remotely with businesses and teams across borders,
                bringing clear communication, structured delivery and
                engineering collaboration to every project.
              </p>
            </FadeIn>
          </div>
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {deliveryHighlights.map((item, idx) => (
              <FadeIn key={item} delay={idx * 0.04}>
                <div className="flex items-start gap-3 rounded-2xl border border-[#15131C]/10 bg-[#F8F7FC] p-5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#7046E8]" />
                  <span className="text-sm font-medium text-[#15131C]">
                    {item}
                  </span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ENGAGEMENT & PRICING */}
      <section className="bg-[#F8F7FC] py-24 lg:py-28 border-t border-[#15131C]/6">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
                ENGAGEMENT MODELS
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl lg:text-5xl">
                Clear scope. Thoughtful investment.
              </h2>
            </div>
          </FadeIn>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {engagementTiers.map((tier, idx) => (
              <FadeIn key={tier.title} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#15131C]/10 bg-white p-8">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#15131C]">
                      {tier.title}
                    </h3>
                    <p className="mt-3 font-display text-2xl font-bold text-[#7046E8]">
                      {tier.price}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#777381]">
                      {tier.description}
                    </p>
                  </div>
                  <div className="mt-8 pt-5 border-t border-[#15131C]/8">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#7046E8] hover:text-[#4B27A8]"
                    >
                      Discuss Your Project
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <p className="mt-8 text-sm text-[#777381]">
            Every project is scoped individually. Final investment and timeline
            depend on requirements, integrations and technical complexity.
          </p>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#15131C] via-[#1E1B28] to-[#4B27A8] py-24 lg:py-28 text-white">
        <div
          className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#7046E8]/30 blur-3xl"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8 relative z-10">
          <FadeIn>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Have an idea worth building?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              Let&apos;s turn your next opportunity into something real.
            </p>
            <div className="mt-9">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#7046E8] px-8 py-4 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(112,70,232,0.65)] transition-all hover:bg-white hover:text-[#15131C]"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
