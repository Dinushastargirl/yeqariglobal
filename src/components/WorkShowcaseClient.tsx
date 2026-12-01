"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

type FilterCategory =
  | "All"
  | "AI Agents & Voice"
  | "Document & ERP Automation"
  | "Digital Transformation"
  | "Web, Mobile & Brand";

interface CaseStudy {
  id: string;
  filterGroup: Exclude<FilterCategory, "All">;
  badge: string;
  name: string;
  clientLabel: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { val: string; lbl: string }[];
  stack: string[];
  image?: string;
  liveUrl?: string;
  serviceHref: string;
  blueprintStages?: string[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "speechxyz",
    filterGroup: "AI Agents & Voice",
    badge: "Voice AI & Multilingual Agents",
    name: "SPEECHXYZ",
    clientLabel: "SpeechXYZ Labs • Voice Intelligence",
    summary:
      "Sub-50ms conversational voice intelligence and neural speech pipeline engineered for real-time inbound/outbound dialogue, ambient noise rejection, and enterprise SDK integration.",
    challenge:
      "Standard voice bots suffered 1.5s+ response lag and failed on natural conversational turn-taking and regional accents.",
    solution:
      "Architected a bidirectional WebSocket audio streaming pipeline with custom Audio Worklets, neural STT/TTS, and low-latency intent routing.",
    metrics: [
      { val: "35–42ms", lbl: "Stream Latency" },
      { val: "99.7%", lbl: "Recognition Accuracy" },
    ],
    stack: ["Neural STT/TTS", "WebSockets", "FastAPI", "Audio Worklets"],
    image: "/assets/case-speechxyz.jpg",
    serviceHref: "/services/ai-engineering",
  },
  {
    id: "pickher",
    filterGroup: "Web, Mobile & Brand",
    badge: "Mobility Platform & Safety AI",
    name: "PICKHER",
    clientLabel: "PickHer Global • Consumer Mobility",
    summary:
      "Women-to-women mobility and safety network engineered from zero—spanning native mobile rider/driver apps, biometric identity verification, geo-fencing, and high-concurrency dispatch.",
    challenge:
      "Needed institutional-grade safety verification and real-time geospatial dispatch across unreliable mobile network zones.",
    solution:
      "Built a React Native platform backed by WebRTC, Redis geospatial clustering, automated biometric KYC, and live trip telemetry.",
    metrics: [
      { val: "25,000+", lbl: "Active Riders Q1" },
      { val: "99.98%", lbl: "Safety Verification Score" },
    ],
    stack: ["React Native", "Geo-Clustering", "WebSockets", "Safety AI"],
    image: "/assets/case-pickher.jpg",
    liveUrl: "https://merry-phoenix-e0c270.netlify.app/",
    serviceHref: "/services/mobile-app-development",
  },
  {
    id: "samaranna",
    filterGroup: "Web, Mobile & Brand",
    badge: "Smart Commerce & Interactive 3D",
    name: "SAMARANNA",
    clientLabel: "Samaranna • Digital Commerce",
    summary:
      "High-conversion luxury digital experience and personalized storytelling marketplace featuring a 3D keepsake visualizer, sub-3s media synthesis, and custom Stripe checkout.",
    challenge:
      "Generic e-commerce templates diluted brand prestige and caused checkout abandonment during personalized product configuration.",
    solution:
      "Engineered a Next.js + Three.js WebGL interactive storefront with edge-cached assets, cloud media transcoding, and streamlined checkout.",
    metrics: [
      { val: "+42%", lbl: "Conversion Lift" },
      { val: "< 3.2s", lbl: "Media Synthesis" },
    ],
    stack: ["Next.js", "WebGL Three.js", "Cloud Media", "Stripe Custom"],
    image: "/assets/case-samaranna.jpg",
    serviceHref: "/services/website-development",
  },
  {
    id: "nutrigpt",
    filterGroup: "Digital Transformation",
    badge: "AI Diagnostic Funnel & GEO/SEO",
    name: "NUTRIGPT",
    clientLabel: "HealthScale Bio • AI Product & Growth",
    summary:
      "Conversion-engineered AI diagnostic web application analyzing user dietary profiles to synthesize personalized macro regimens in seconds with top-percentile Core Web Vitals.",
    challenge:
      "High paid-acquisition costs demanded an interactive AI lead magnet capable of converting cold traffic immediately on mobile.",
    solution:
      "Combined a Next.js smart landing system, structured AI reasoning pipeline, and Framer Motion onboarding flow scoring 99 on Lighthouse.",
    metrics: [
      { val: "18,500+", lbl: "Verified Signups" },
      { val: "99 / 100", lbl: "Lighthouse Score" },
    ],
    stack: ["Next.js", "AI Reasoning", "Growth Loops", "Technical SEO"],
    liveUrl: "https://nutrigpt-h37z.vercel.app/",
    serviceHref: "/services/digital-marketing",
    blueprintStages: [
      "Smart Landing Intake",
      "AI Profile Analysis",
      "Personalized Plan Output",
      "CRM Funnel Sync",
    ],
  },
  {
    id: "little-heart-bakes",
    filterGroup: "Web, Mobile & Brand",
    badge: "E-Commerce & WhatsApp Sync",
    name: "LITTLE HEART BAKES",
    clientLabel: "Little Heart Bakes • Artisan Retail",
    summary:
      "Interactive retail storefront with visual 3D cake customization, live delivery-date slot scheduling, and frictionless WhatsApp order synchronization for fast SME fulfillment.",
    challenge:
      "Manual WhatsApp back-and-forth over custom cake specs and delivery dates created staff bottlenecks and missed orders.",
    solution:
      "Created an interactive customizer feeding structured order payloads directly into WhatsApp and back-office scheduling.",
    metrics: [
      { val: "+42%", lbl: "Conversion Lift" },
      { val: "3x Faster", lbl: "Order Confirmation" },
    ],
    stack: ["Interactive 3D", "WhatsApp Sync", "Cart Optimization", "Brand System"],
    liveUrl: "https://little-heart-bakes.base44.app/",
    serviceHref: "/services/web-app-development",
    blueprintStages: [
      "3D Visual Configurator",
      "Live Date Validation",
      "Instant Checkout",
      "WhatsApp Ops Dispatch",
    ],
  },
  {
    id: "yeqari-ecosystem",
    filterGroup: "Web, Mobile & Brand",
    badge: "Brand Architecture & Design System",
    name: "YEQARI GLOBAL",
    clientLabel: "Internal Flagship • Design & Engineering",
    summary:
      "Our own master digital ecosystem combining sculptural 3D kinetic identity, precision Swiss typography, custom canvas lattices, and 20+ modular service architectures.",
    challenge:
      "Unifying three distinct operating divisions—IT Infrastructure, Digital, and Academy—into one coherent high-velocity web platform.",
    solution:
      "Built a bespoke Next.js App Router architecture with custom design tokens, interactive WebGL/canvas components, and sub-second static delivery.",
    metrics: [
      { val: "60 FPS", lbl: "Canvas Lattice Engine" },
      { val: "20+", lbl: "Service Architectures" },
    ],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "Design Tokens"],
    image: "/assets/case-yeqari.jpg",
    serviceHref: "/services/branding-identity",
  },
  {
    id: "ide-blueprint",
    filterGroup: "Document & ERP Automation",
    badge: "Solution Blueprint • Finance & Trade",
    name: "INTELLIGENT DOCUMENT & ERP LAYER",
    clientLabel: "Target Architecture • Finance, Trade & Manufacturing",
    summary:
      "Production-ready Intelligent Document Execution (IDE) architecture designed for operations-heavy teams processing AP invoices, VAT schedules, and export shipping packets into ERPs.",
    challenge:
      "Finance and trade teams lose thousands of hours matching supplier invoices against POs/GRNs, catching duplicate bills, and reconciling customs paperwork.",
    solution:
      "Unified intake pipeline extracting line-item context, enforcing 3-way validation rules, routing anomalies for one-click approval, and syncing cleanly with IFS, SAP, or accounting ERPs.",
    metrics: [
      { val: "3-Way", lbl: "PO / GRN / Invoice Match" },
      { val: "Zero", lbl: "Manual ERP Re-Keying" },
    ],
    stack: ["OCR + LLM Extraction", "VAT & Customs Rules", "Exception Routing", "ERP / IFS API Sync"],
    serviceHref: "/services/automation",
    blueprintStages: [
      "Unified PDF / Email Intake",
      "Line-Item & Tax Extraction",
      "PO / GRN & VAT Validation",
      "Exception Queue & ERP Sync",
    ],
  },
  {
    id: "omnichannel-sdr-blueprint",
    filterGroup: "AI Agents & Voice",
    badge: "Solution Blueprint • SME & Growth",
    name: "MULTILINGUAL AI SDR & N8N ENGINE",
    clientLabel: "Target Architecture • Colombo, UK & Global SMEs",
    summary:
      "24/7 omnichannel AI agent and workflow automation blueprint connecting Website, WhatsApp, and Messenger in English, Sinhala, and Tamil directly to CRM, POS, and calendars.",
    challenge:
      "Growing businesses lose high-intent leads when inquiries sit unanswered after hours or require staff to copy-paste between WhatsApp, spreadsheets, and CRMs.",
    solution:
      "Multi-language conversational agents qualify leads, answer catalog/policy questions from verified knowledge, book discovery calls, and trigger n8n/Make CRM & invoice workflows.",
    metrics: [
      { val: "EN / SI / TA", lbl: "Tri-Lingual Support" },
      { val: "< 15s", lbl: "Lead-to-CRM Routing" },
    ],
    stack: ["WhatsApp Business API", "n8n / Make", "RAG Knowledge Base", "CRM & POS Sync"],
    serviceHref: "/services/ai-engineering",
    blueprintStages: [
      "Web / WhatsApp / Messenger",
      "Tri-Lingual AI Qualification",
      "n8n Workflow Orchestration",
      "CRM, Calendar & Invoice Sync",
    ],
  },
  {
    id: "legacy-transformation-blueprint",
    filterGroup: "Digital Transformation",
    badge: "Solution Blueprint • Enterprise AI",
    name: "LEGACY MODERNIZATION & AI PILOT",
    clientLabel: "Target Architecture • Mid-Market & Enterprise",
    summary:
      "Low-risk AI Digital Transformation blueprint moving enterprises from AI Readiness Audits and 2–4 week paid pilots to wrapped legacy APIs, predictive analytics, and GEO/AEO search dominance.",
    challenge:
      "Enterprises cannot rip-and-replace core legacy systems overnight, yet isolated AI chat tools fail to transform intake, classification, retrieval, and approval cycles.",
    solution:
      "Wrap legacy databases with secure REST/GraphQL gateways, prove ROI on one high-friction workflow via a scoped pilot, and govern rollout with role-based access and PII redaction.",
    metrics: [
      { val: "2–4 Wks", lbl: "Scoped Paid Pilot" },
      { val: "100%", lbl: "PII & Role Governance" },
    ],
    stack: ["AI Readiness Audit", "Legacy API Wrapping", "Enterprise RAG", "GEO / AEO Visibility"],
    serviceHref: "/services/software-integration",
    blueprintStages: [
      "Baseline & AI Readiness Audit",
      "2–4 Week Paid AI Pilot",
      "Legacy API Wrapper Layer",
      "Department-Wide Rollout",
    ],
  },
];

const FILTERS: FilterCategory[] = [
  "All",
  "AI Agents & Voice",
  "Document & ERP Automation",
  "Digital Transformation",
  "Web, Mobile & Brand",
];

const INDUSTRIES_SERVED = [
  {
    sector: "Finance, Accounting & Audit",
    focus: "AP invoice automation, PO/GRN 3-way matching, VAT reconciliation, and ledger sync.",
  },
  {
    sector: "Export, Trade & Manufacturing",
    focus: "Customs & broker summaries, shipping compliance workflows, and IFS/SAP ERP integration.",
  },
  {
    sector: "Retail, Hospitality & E-Commerce",
    focus: "Multilingual WhatsApp sales bots, smart Next.js storefronts, POS/inventory sync, and 3D UX.",
  },
  {
    sector: "Mobility, Logistics & Field Ops",
    focus: "High-concurrency dispatch engines, biometric safety verification, and offline mobile apps.",
  },
  {
    sector: "Healthcare, Legal & Advisory",
    focus: "Cited private RAG contract/policy copilots, PII redaction, and patient/client portals.",
  },
  {
    sector: "B2B SaaS & Venture Founders",
    focus: "Zero-to-one MVPs, GEO/AEO search growth, voice AI SDKs, and cloud DevOps scaling.",
  },
];

export default function WorkShowcaseClient() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");

  const visibleStudies =
    activeFilter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.filterGroup === activeFilter);

  return (
    <div className="min-h-screen bg-[#FDFDFC] text-slate-900 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <section className="border-b border-slate-200 pb-14 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase mb-6 bg-purple-50 text-[#7C3AED] border border-purple-200">
            <span className="w-2 h-2 rounded-full bg-[#7C3AED]" />
            PORTFOLIO &amp; SOLUTION BLUEPRINTS
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-['Outfit'] tracking-tight text-slate-900 mb-6 leading-[1.06]">
            Proven Platforms &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] via-[#C084FC] to-[#D946EF]">
              AI Transformation Architectures.
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl leading-relaxed">
            A curated archive of live digital products engineered by YEQARI GLOBAL alongside our deployment-ready AI agent, intelligent document execution, and legacy modernization blueprints.
          </p>
        </section>

        {/* Filter Bar */}
        <section className="mb-14">
          <div className="flex flex-wrap items-center gap-2.5">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === cat
                    ? "bg-[#0D0422] text-white shadow-md"
                    : "bg-white border border-slate-200 text-slate-700 hover:border-[#7C3AED] hover:text-[#7C3AED]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Case Studies & Blueprints Grid */}
        <section className="flex flex-col gap-14 mb-24">
          {visibleStudies.map((item, idx) => (
            <article
              key={item.id}
              className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm hover:shadow-xl hover:border-purple-300/80 transition-all grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Visual / Architecture Panel */}
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                {item.image ? (
                  <div className="rounded-2xl overflow-hidden border border-slate-200 bg-[#0D0422] aspect-[16/10] relative">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0D0422]/85 backdrop-blur-md text-[11px] font-mono font-bold text-[#C084FC] border border-white/10">
                      {item.badge}
                    </span>
                  </div>
                ) : (
                  <div className="rounded-2xl bg-gradient-to-br from-[#0D0422] via-[#1A0736] to-[#2B075C] text-white p-7 sm:p-8 border border-purple-900/40 relative overflow-hidden">
                    <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#D946EF]/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-2 mb-6">
                        <span className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-mono font-bold text-[#C084FC] border border-white/10">
                          {item.badge}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">ARCHITECTURE FLOW</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                        {(item.blueprintStages || []).map((stage, sIdx) => (
                          <div
                            key={stage}
                            className="bg-white/5 border border-white/10 rounded-xl p-3.5 flex items-center gap-3"
                          >
                            <span className="w-6 h-6 rounded-lg bg-[#7C3AED]/40 text-[#C084FC] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                              0{sIdx + 1}
                            </span>
                            <span className="text-xs font-semibold text-slate-100">{stage}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-[11px] font-mono text-purple-200/80 pt-3 border-t border-white/10">
                        <span>Ready for Scoped Pilot Deployment</span>
                        <span>2–4 Weeks</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Details Column */}
              <div className={`lg:col-span-6 flex flex-col gap-4 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="text-xs font-mono uppercase tracking-wider text-[#7C3AED] font-bold">
                  {item.clientLabel}
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight text-slate-900">
                  {item.name}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-xs">
                  <div>
                    <strong className="text-slate-900 block mb-1 font-mono uppercase tracking-wider text-[10px]">
                      Challenge
                    </strong>
                    <p className="text-slate-600 leading-relaxed">{item.challenge}</p>
                  </div>
                  <div>
                    <strong className="text-slate-900 block mb-1 font-mono uppercase tracking-wider text-[10px]">
                      YEQARI Engineering
                    </strong>
                    <p className="text-slate-600 leading-relaxed">{item.solution}</p>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-200 my-1">
                  {item.metrics.map((m) => (
                    <div key={m.lbl}>
                      <div className="text-2xl font-extrabold font-mono text-slate-900">{m.val}</div>
                      <div className="text-[11px] uppercase text-slate-500 font-mono font-semibold">{m.lbl}</div>
                    </div>
                  ))}
                </div>

                {/* Stack Pills */}
                <div className="flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-mono text-[11px] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href={item.serviceHref}
                    className="text-xs font-mono font-bold uppercase tracking-wider text-[#7C3AED] hover:underline"
                  >
                    Explore Related Capability →
                  </Link>
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700 hover:text-slate-950 hover:underline"
                    >
                      Launch Live Preview ↗
                    </a>
                  )}
                  <Link
                    href="/contact"
                    className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 hover:text-[#7C3AED]"
                  >
                    Scope Similar Build →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Industries & Operational Domains */}
        <section className="mb-24">
          <div className="mb-10">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#7C3AED] mb-2">
              TARGET INDUSTRIES &amp; VERTICALS
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight text-slate-900">
              Built for Operations-Heavy &amp; High-Growth Sectors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES_SERVED.map((ind) => (
              <div
                key={ind.sector}
                className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-[#7C3AED]/40 transition-colors"
              >
                <h3 className="text-lg font-bold text-slate-900 mb-2">{ind.sector}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{ind.focus}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="bg-[#0D0422] rounded-3xl p-10 sm:p-14 text-white text-center border border-purple-900/30">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] mb-4">
            Want to deploy an AI agent, document pipeline, or flagship platform?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 font-light">
            Share your workflow bottlenecks or product vision. Our Colombo and global engineering leads will propose a scoped pilot or architecture plan within 24 hours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#C084FC] to-[#D946EF] font-semibold text-sm shadow-lg hover:opacity-95 transition-all text-white"
            >
              Book a Discovery Call
            </Link>
            <a
              href="https://wa.me/94722346167?text=Hello%20YEQARI%20GLOBAL%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 font-semibold text-sm transition-all text-white"
            >
              WhatsApp Project Desk ↗
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
