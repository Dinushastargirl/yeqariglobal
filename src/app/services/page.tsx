import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { divisionLists, servicesData } from "@/data/servicesData";

export const metadata: Metadata = {
  title: "AI Digital Transformation, Automation & Digital Services — YEQARI GLOBAL",
  description:
    "Explore YEQARI GLOBAL's services: AI Agents & Multilingual Chatbots, Intelligent Document & ERP Automation, AI-Driven Digital Transformation, Smart Web Platforms, GEO/SEO, and Corporate Academy.",
};

const targetAudienceTracks = [
  {
    code: "TRACK 01",
    segment: "Growth SMEs & Digital Brands",
    region: "Sri Lanka • UK • Global",
    accent: "text-[#7C3AED]",
    badgeBg: "bg-purple-50 text-[#7C3AED] border-purple-200",
    headline: "AI Agents, Multilingual Bots & Smart Growth Systems",
    summary:
      "For ambitious businesses replacing manual lead handling and disconnected tools with 24/7 AI sales assistants, workflow automation, and high-converting Next.js web flagships.",
    deliverables: [
      "AI Sales SDRs & inbound/outbound Voice Assistants",
      "Multilingual Web, WhatsApp & Messenger chatbots (EN / SI / TA)",
      "n8n, Make & CRM/POS/Back-Office workflow automation",
      "Smart Next.js websites with active lead capture & GEO/SEO",
    ],
    ctaSlug: "/services/ai-engineering",
    ctaLabel: "Explore AI Agents & Web Systems",
  },
  {
    code: "TRACK 02",
    segment: "Mid-Market & Legacy Enterprises",
    region: "APAC • UK • Middle East",
    accent: "text-[#D946EF]",
    badgeBg: "bg-fuchsia-50 text-[#D946EF] border-fuchsia-200",
    headline: "AI-Driven Digital Transformation & Legacy Modernization",
    summary:
      "For organizations moving past isolated AI experiments to redesign core workflows—intake, classification, knowledge retrieval, and approvals—safely integrated with legacy software.",
    deliverables: [
      "AI Readiness & Use-Case Assessment with ROI baselines",
      "2–4 week scoped Paid AI Pilots before full-scale rollout",
      "Legacy ERP/database wrapping via secure REST/GraphQL APIs",
      "Predictive ML, NLP, Computer Vision & Data Governance",
    ],
    ctaSlug: "/services/software-integration",
    ctaLabel: "Explore Transformation & Integration",
  },
  {
    code: "TRACK 03",
    segment: "Finance, Trade & Manufacturing Ops",
    region: "High-Volume Operations",
    accent: "text-emerald-700",
    badgeBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
    headline: "Intelligent Document Execution & ERP Automation",
    summary:
      "For operations-heavy teams eliminating manual paperwork bottlenecks across finance, supply chain, export shipping, and compliance without changing core ERP habits.",
    deliverables: [
      "AP Invoice Automation: line-item extraction & duplicate detection",
      "Automated PO / GRN 3-way matching & rule validation",
      "VAT reconciliation & tax compliance evidence tracking",
      "Export shipping, customs & broker document pipelines with ERP sync",
    ],
    ctaSlug: "/services/automation",
    ctaLabel: "Explore Document & ERP Automation",
  },
];

const transformationPhases = [
  {
    step: "01",
    title: "AI Readiness & Workflow Audit",
    timeline: "Week 1",
    detail:
      "We map manual bottlenecks across documents, CRM/ERP touchpoints, and support channels—ranking use cases by measurable ROI and integration complexity.",
  },
  {
    step: "02",
    title: "Scoped Paid AI Pilot",
    timeline: "Weeks 2–4",
    detail:
      "Before committing to massive multi-quarter builds, we deploy a working pilot—an AP/VAT document flow, multilingual WhatsApp agent, or RAG copilot—against strict baselines.",
  },
  {
    step: "03",
    title: "Legacy API & ERP Rollout",
    timeline: "Weeks 5–8+",
    detail:
      "Once pilot KPIs clear, we wrap legacy systems safely, wire exception-routing governance, and scale across departments with full observability and team training.",
  },
];

export default function ServicesIndexPage() {
  return (
    <div className="min-h-screen bg-[#FDFDFC] text-slate-900 pt-28 pb-24">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase mb-6 bg-purple-50 text-[#7C3AED] border border-purple-200">
            <span className="w-2 h-2 rounded-full bg-[#7C3AED]" />
            SOLUTIONS ARCHITECTURE &bull; AI &amp; DIGITAL TRANSFORMATION
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-['Outfit'] tracking-tight text-slate-900 mb-6 leading-[1.08]">
            Practical AI, Intelligent Automation &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] via-[#C084FC] to-[#D946EF]">
              Digital Platforms Built for Impact.
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-3xl">
            Whether you are an SME scaling with AI agents and smart Next.js systems, an enterprise modernizing legacy operations through AI pilots, or a finance and trade team automating document execution into your ERP—YEQARI delivers end-to-end engineering, brand authority, and workforce enablement.
          </p>
        </div>
      </section>

      {/* Division & Track Navigation Jump Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 pb-6">
          <a
            href="#target-audience"
            className="px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors"
          >
            Target Solutions
          </a>
          <a
            href="#it-infrastructure"
            className="px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-slate-900 text-white hover:bg-slate-800 transition-colors"
          >
            01 — IT, AI &amp; Automation (9)
          </a>
          <a
            href="#digital"
            className="px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-purple-100 text-[#7C3AED] hover:bg-purple-200 transition-colors"
          >
            02 — Design, GEO &amp; Growth (6)
          </a>
          <a
            href="#academy"
            className="px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition-colors"
          >
            03 — YEQARI Academy (5)
          </a>
        </div>
      </section>

      {/* ====================================================================
          TARGET AUDIENCE & SOLUTION TRACKS
          ==================================================================== */}
      <section id="target-audience" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 scroll-mt-28">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#7C3AED] mb-2">
              BUILT FOR YOUR OPERATING MODEL
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight text-slate-900">
              Who We Engineer Solutions For
            </h2>
          </div>
          <Link
            href="/contact"
            className="text-xs font-mono font-bold uppercase tracking-wider text-[#7C3AED] hover:underline"
          >
            Book a Free AI &amp; Architecture Scoping Call →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {targetAudienceTracks.map((track) => (
            <div
              key={track.code}
              className="bg-white border border-slate-200 rounded-3xl p-8 flex flex-col justify-between shadow-sm hover:border-[#7C3AED]/50 hover:shadow-lg transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold border ${track.badgeBg}`}>
                    {track.code} &bull; {track.segment}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">{track.region}</span>
                </div>

                <h3 className="text-xl font-extrabold font-['Outfit'] text-slate-900 mb-3">
                  {track.headline}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {track.summary}
                </p>

                <ul className="space-y-2.5 mb-8">
                  {track.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs font-medium text-slate-700">
                      <svg className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <polyline points="20 6 9 17 4 12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={track.ctaSlug}
                className={`inline-flex items-center justify-between pt-4 border-t border-slate-100 text-xs font-mono font-bold ${track.accent} hover:underline`}
              >
                <span>{track.ctaLabel}</span>
                <span>→</span>
              </Link>
            </div>
          ))}
        </div>

        {/* Pilot-to-Production Transformation Strip */}
        <div id="ai-transformation" className="bg-[#0D0422] text-white rounded-3xl p-8 sm:p-12 border border-purple-900/40 shadow-xl scroll-mt-28">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 border-b border-white/10 pb-8">
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#C084FC] mb-2">
                LOW-RISK EXECUTION MODEL
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight">
                From AI Readiness Assessment to Live ERP &amp; Workflow Impact
              </h2>
            </div>
            <Link
              href="/contact?intent=ai-pilot"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#D946EF] text-white text-xs font-mono font-bold uppercase tracking-wider hover:opacity-95 transition-all shrink-0 text-center"
            >
              Request AI Readiness Audit →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {transformationPhases.map((phase) => (
              <div key={phase.step} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-['Outfit'] text-2xl font-black text-[#C084FC]">{phase.step}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[11px] font-mono text-purple-200">
                    {phase.timeline}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{phase.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{phase.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          DIVISION 01 — YEQARI IT INFRASTRUCTURE (Navbar #technology target)
          ==================================================================== */}
      <section id="it-infrastructure" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-28 scroll-mt-28">
        <span id="technology" className="scroll-mt-28 block" />
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#7C3AED] mb-2">
              DIVISION 01 &bull; TECHNOLOGY, AI &amp; AUTOMATION
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight text-slate-900">
              YEQARI IT INFRASTRUCTURE
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mt-2">
              Autonomous AI &amp; voice agents, multilingual WhatsApp bots, Intelligent Document Execution (AP/VAT/Customs), legacy ERP/CRM wrapping, cloud DevOps, and sub-second Next.js web engineering.
            </p>
          </div>
          <div className="text-xs font-mono text-slate-500 font-bold uppercase tracking-wider">
            9 Dedicated Services
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {divisionLists.itInfrastructure.map((item, idx) => {
            const data = servicesData[item.slug];
            return (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="bg-white border border-slate-200 rounded-3xl p-8 hover:border-[#7C3AED] hover:shadow-xl transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-slate-400 group-hover:text-[#7C3AED] transition-colors">
                      0{idx + 1}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-purple-100 group-hover:text-[#7C3AED] flex items-center justify-center text-slate-600 transition-all text-sm font-bold">
                      →
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-[#7C3AED] transition-colors mb-3">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-6">
                    {data?.tagline || data?.heroSummary.slice(0, 110) + "..."}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>Full Capability Scope</span>
                  <span className="font-semibold text-[#7C3AED] group-hover:translate-x-1 transition-transform">Explore →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          DIVISION 02 — YEQARI DIGITAL (Navbar #design & #marketing targets)
          ==================================================================== */}
      <section id="digital" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-28 scroll-mt-28">
        <span id="design" className="scroll-mt-28 block" />
        <span id="marketing" className="scroll-mt-28 block" />
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#D946EF] mb-2">
              DIVISION 02 &bull; DESIGN, BRAND &amp; GEO/SEO GROWTH
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight text-slate-900">
              YEQARI DIGITAL
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mt-2">
              Brand authority, smart conversion funnels, technical SEO &amp; GEO/AEO (AI search visibility), paid acquisition, and motion collateral engineered for modern technology and growth brands.
            </p>
          </div>
          <div className="text-xs font-mono text-slate-500 font-bold uppercase tracking-wider">
            6 Dedicated Services
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {divisionLists.digital.map((item, idx) => {
            const data = servicesData[item.slug];
            return (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="bg-white border border-slate-200 rounded-3xl p-8 hover:border-[#D946EF] hover:shadow-xl transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-slate-400 group-hover:text-[#D946EF] transition-colors">
                      0{idx + 1}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-pink-100 group-hover:text-[#D946EF] flex items-center justify-center text-slate-600 transition-all text-sm font-bold">
                      →
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-[#D946EF] transition-colors mb-3">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-6">
                    {data?.tagline || data?.heroSummary.slice(0, 110) + "..."}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>Full Capability Scope</span>
                  <span className="font-semibold text-[#D946EF] group-hover:translate-x-1 transition-transform">Explore →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          DIVISION 03 — YEQARI ACADEMY
          ==================================================================== */}
      <section id="academy" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 scroll-mt-28">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-600 mb-2">
              DIVISION 03 &bull; WORKFORCE &amp; AI ENABLEMENT
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight text-slate-900">
              YEQARI ACADEMY
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mt-2">
              Equipping corporate engineering teams, leadership, SMEs, and emerging innovators with practical AI fluency, cloud readiness, and modern software delivery skills.
            </p>
          </div>
          <Link
            href="/academy"
            className="text-xs font-mono text-emerald-700 font-bold uppercase tracking-wider hover:underline"
          >
            Visit Full Academy Hub →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {divisionLists.academy.map((item, idx) => {
            const data = servicesData[item.slug];
            return (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="bg-white border border-slate-200 rounded-3xl p-8 hover:border-emerald-500 hover:shadow-xl transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-slate-400 group-hover:text-emerald-600 transition-colors">
                      0{idx + 1}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-emerald-100 group-hover:text-emerald-700 flex items-center justify-center text-slate-600 transition-all text-sm font-bold">
                      →
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors mb-3">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-6">
                    {data?.tagline || data?.heroSummary.slice(0, 110) + "..."}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>Dedicated Program</span>
                  <span className="font-semibold text-emerald-600 group-hover:translate-x-1 transition-transform">Explore →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Call to action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0D0422] rounded-3xl p-10 sm:p-14 text-white text-center border border-purple-900/30">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] mb-4">
            Ready to scope an AI Pilot, Automation Workflow, or Digital Platform?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 font-light">
            Speak directly with our Colombo technology and transformation leads. We review your current stack, quantify ROI, and return a concrete roadmap within 24 business hours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#C084FC] to-[#D946EF] font-semibold text-sm shadow-lg hover:opacity-95 transition-all text-white"
            >
              Request Technical Scoping Call
            </Link>
            <a
              href="https://wa.me/94722346167?text=Hello%20YEQARI%20GLOBAL%2C%20I%20would%20like%20to%20scope%20an%20AI%20or%20digital%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 font-semibold text-sm transition-all text-white"
            >
              Chat on WhatsApp (+94 72 234 6167)
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
