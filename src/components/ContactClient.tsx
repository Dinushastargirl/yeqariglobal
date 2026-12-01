"use client";

import React, { useState } from "react";
import Link from "next/link";

const DIVISIONS = [
  "AI Agents & Automation",
  "AI Digital Transformation",
  "Document & ERP Automation",
  "Web, Mobile & Cloud",
  "Design, Brand & GEO/SEO",
  "Not Another Startup",
  "YEQARI Academy",
];

const AUDIENCE_PROFILES = [
  "Growth SME / Brand",
  "Enterprise / Legacy Modernization",
  "Finance, Trade or Manufacturing Ops",
  "Startup / Founder",
];

const ENGAGEMENT_MODES = [
  "Discovery Call (30 min)",
  "AI Readiness & Use-Case Audit",
  "2–4 Week Paid AI Pilot",
  "Document / ERP Automation Demo",
  "Full Project Proposal",
];

const NEXT_STEPS = [
  {
    step: "01",
    title: "24-Hour Technical Review",
    detail:
      "A senior solutions architect reviews your workflow bottlenecks, current stack, and commercial objectives within one business day.",
  },
  {
    step: "02",
    title: "30-Min Discovery & Baseline Call",
    detail:
      "We map intake, classification, approval paths, or customer touchpoints—identifying where an AI agent, IDE pipeline, or modern web stack yields fastest ROI.",
  },
  {
    step: "03",
    title: "Scoped Pilot or Fixed Roadmap",
    detail:
      "Receive a transparent milestone plan: either a 2–4 week paid AI pilot against measurable KPIs or a full production delivery blueprint.",
  },
];

const CONTACT_FAQS = [
  {
    q: "Can you integrate AI and automation with our existing ERP or legacy database?",
    a: "Yes. Rather than forcing risky rip-and-replace migrations, we wrap existing ERPs, POS, CRMs, and SQL/legacy databases behind secure APIs for AP/VAT matching, RAG search, and automated approvals.",
  },
  {
    q: "Do your AI agents and chatbots support Sri Lankan and international languages?",
    a: "Yes. Our conversational agents and WhatsApp/Web/Messenger assistants operate in English, Sinhala, and Tamil as well as international market languages with instant human escalation.",
  },
  {
    q: "Can we start with a small pilot before committing to a full transformation?",
    a: "Yes. Most enterprise and operations clients begin with a 1-week AI Readiness Audit followed by a scoped 2–4 week Paid AI Pilot with defined accuracy and latency benchmarks.",
  },
  {
    q: "Which regions and timezones do you support?",
    a: "Our engineering HQ is in Colombo, Sri Lanka, with active delivery across the UK, Singapore, Middle East, and global remote teams.",
  },
];

export default function ContactClient() {
  const [selectedDivision, setSelectedDivision] = useState(DIVISIONS[0]);
  const [audienceProfile, setAudienceProfile] = useState(AUDIENCE_PROFILES[0]);
  const [engagementMode, setEngagementMode] = useState(ENGAGEMENT_MODES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [stack, setStack] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const formattedBriefText = [
    `Hello YEQARI GLOBAL,`,
    `Track: ${selectedDivision}`,
    `Profile: ${audienceProfile}`,
    `Engagement: ${engagementMode}`,
    `Name: ${name}`,
    company ? `Company: ${company}` : "",
    `Email: ${email}`,
    phone ? `Phone/WhatsApp: ${phone}` : "",
    stack ? `Current Stack/Systems: ${stack}` : "",
    `Brief: ${message}`,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `https://wa.me/94722346167?text=${encodeURIComponent(formattedBriefText)}`;
  const mailtoUrl = `mailto:hello@yeqari.global?subject=${encodeURIComponent(
    `[${selectedDivision}] ${engagementMode} — ${company || name || "Project Brief"}`
  )}&body=${encodeURIComponent(formattedBriefText)}`;

  return (
    <div className="min-h-screen bg-[#FDFDFC] text-slate-900 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <section className="border-b border-slate-200 pb-14 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase mb-6 bg-purple-50 text-[#7C3AED] border border-purple-200">
            <span className="w-2 h-2 rounded-full bg-[#7C3AED]" />
            DISPATCH &amp; TECHNICAL SCOPING
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-['Outfit'] tracking-tight text-slate-900 mb-6 leading-[1.06]">
            Scope Your AI Pilot, Automation Pipeline, or{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] via-[#C084FC] to-[#D946EF]">
              Digital Flagship.
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl leading-relaxed">
            Whether you want 24/7 multilingual WhatsApp &amp; web AI agents, Intelligent Document Execution synced to your ERP, an AI Readiness Audit, or a high-converting Next.js platform—reach our Colombo and international delivery leads directly.
          </p>
        </section>

        {/* Main 2-Column Layout */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          {/* Left Column: Direct Channels, Offices & Socials */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Primary Direct Desk */}
            <div className="bg-white border border-slate-200 rounded-3xl p-7 shadow-sm">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#7C3AED] block mb-2 font-bold">
                DIRECT ENGINEERING &amp; TRANSFORMATION DESK
              </span>
              <a
                href="mailto:hello@yeqari.global"
                className="text-2xl font-extrabold font-['Outfit'] text-slate-900 hover:text-[#7C3AED] transition-colors break-all"
              >
                hello@yeqari.global
              </a>
              <p className="text-xs text-slate-500 mt-1.5 font-mono">
                General Inquiries: yeqariglobal.info@gmail.com &bull; SLA: &lt; 24 business hours
              </p>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 block mb-2 font-bold">
                  TELEPHONE &amp; WHATSAPP BUSINESS
                </span>
                <a
                  href="tel:+94722346167"
                  className="text-2xl font-extrabold font-['Outfit'] text-slate-900 hover:text-[#7C3AED] transition-colors"
                >
                  +94 72 234 6167
                </a>
                <p className="text-xs text-slate-500 mt-1 mb-4 font-mono">
                  Colombo Direct &bull; International Client WhatsApp Line
                </p>

                <a
                  href="https://wa.me/94722346167?text=Hello%20YEQARI%20GLOBAL%2C%20I%20would%20like%20to%20book%20a%20discovery%20call%20or%20request%20a%20quote."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-[#0D0422] hover:bg-[#7C3AED] text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  <span>Chat Directly on WhatsApp</span>
                  <span>↗</span>
                </a>
              </div>
            </div>

            {/* Delivery Hubs */}
            <div className="bg-[#0D0422] text-white rounded-3xl p-7 border border-purple-900/40">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#C084FC] font-bold mb-4">
                DELIVERY FOOTPRINT &amp; TIMEZONES
              </div>
              <div className="space-y-4 text-xs">
                <div className="pb-4 border-b border-white/10">
                  <div className="font-bold text-white text-sm mb-1">Colombo, Sri Lanka — Engineering HQ</div>
                  <p className="text-slate-300 leading-relaxed">
                    Core AI, automation, software integration, design, and Venture Studio operations supporting local enterprises and SMEs.
                  </p>
                </div>
                <div>
                  <div className="font-bold text-white text-sm mb-1">Global Remote Delivery — UK, APAC &amp; Middle East</div>
                  <p className="text-slate-300 leading-relaxed">
                    Dedicated overlapping sprint hours for international accounts across London (GMT/BST), Singapore (SGT), Dubai (GST), and North America.
                  </p>
                </div>
              </div>
            </div>

            {/* Official Channels */}
            <div className="bg-white border border-slate-200 rounded-3xl p-7">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 block mb-3 font-bold">
                OFFICIAL CHANNELS (@YEQARIGLOBAL)
              </span>
              <div className="flex flex-col gap-2.5">
                <a
                  href="https://instagram.com/yeqariglobal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#7C3AED] text-xs font-semibold text-slate-800 transition-colors"
                >
                  <span>Instagram &bull; @yeqariglobal</span>
                  <span className="text-[#7C3AED]">↗</span>
                </a>
                <a
                  href="https://facebook.com/yeqariglobal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#7C3AED] text-xs font-semibold text-slate-800 transition-colors"
                >
                  <span>Facebook &bull; @yeqariglobal</span>
                  <span className="text-[#7C3AED]">↗</span>
                </a>
                <a
                  href="https://tiktok.com/@yeqariglobal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#7C3AED] text-xs font-semibold text-slate-800 transition-colors"
                >
                  <span>TikTok &bull; @yeqariglobal</span>
                  <span className="text-[#7C3AED]">↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Target-Audience Scoping Form */}
          <div className="lg:col-span-7 bg-white p-7 sm:p-10 rounded-3xl border border-slate-200 shadow-lg">
            {submitted ? (
              <div className="p-4 sm:p-6 flex flex-col items-center text-center gap-5">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#D946EF] text-white flex items-center justify-center text-2xl font-bold shadow-lg">
                  ✓
                </div>
                <div>
                  <h2 className="text-3xl font-extrabold font-['Outfit'] text-slate-900 mb-2">
                    Scoping Brief Prepared.
                  </h2>
                  <p className="text-sm text-slate-600 max-w-lg leading-relaxed">
                    Your structured project parameters are ready. Send them directly via WhatsApp or Email below for fastest routing to our solutions team, or submit another brief.
                  </p>
                </div>

                <div className="w-full text-left bg-slate-50 border border-slate-200 rounded-2xl p-5 font-mono text-xs text-slate-700 whitespace-pre-wrap">
                  {formattedBriefText}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 w-full">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#D946EF] text-white text-xs font-mono font-bold uppercase tracking-wider shadow-md hover:opacity-95 transition-all"
                  >
                    Dispatch via WhatsApp Now ↗
                  </a>
                  <a
                    href={mailtoUrl}
                    className="px-6 py-3.5 rounded-full bg-[#0D0422] text-white text-xs font-mono font-bold uppercase tracking-wider hover:bg-slate-800 transition-all"
                  >
                    Open in Email Client ↗
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-xs font-mono font-bold text-[#7C3AED] hover:underline cursor-pointer"
                >
                  Edit or Submit Another Brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <h2 className="text-2xl font-extrabold font-['Outfit'] text-slate-900 mb-1">
                    Project &amp; Transformation Scoping Brief
                  </h2>
                  <p className="text-xs text-slate-500">
                    Select your capability focus, organization type, and preferred engagement model.
                  </p>
                </div>

                {/* Capability Track */}
                <div>
                  <label className="font-mono text-[11px] uppercase tracking-wider text-slate-500 block mb-2.5 font-bold">
                    01 / SOLUTION OR CAPABILITY TRACK
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {DIVISIONS.map((div) => (
                      <button
                        type="button"
                        key={div}
                        onClick={() => setSelectedDivision(div)}
                        className={`px-3.5 py-2 rounded-full font-mono text-xs font-semibold transition-all cursor-pointer ${
                          selectedDivision === div
                            ? "bg-[#0D0422] text-white shadow-sm"
                            : "bg-slate-50 border border-slate-200 text-slate-700 hover:border-[#7C3AED]"
                        }`}
                      >
                        {div}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Organization Profile */}
                <div>
                  <label className="font-mono text-[11px] uppercase tracking-wider text-slate-500 block mb-2.5 font-bold">
                    02 / YOUR ORGANIZATION PROFILE
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {AUDIENCE_PROFILES.map((prof) => (
                      <button
                        type="button"
                        key={prof}
                        onClick={() => setAudienceProfile(prof)}
                        className={`px-3.5 py-2 rounded-full font-mono text-xs font-semibold transition-all cursor-pointer ${
                          audienceProfile === prof
                            ? "bg-[#7C3AED] text-white shadow-sm"
                            : "bg-slate-50 border border-slate-200 text-slate-700 hover:border-[#7C3AED]"
                        }`}
                      >
                        {prof}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Engagement Format */}
                <div>
                  <label className="font-mono text-[11px] uppercase tracking-wider text-slate-500 block mb-2.5 font-bold">
                    03 / PREFERRED NEXT STEP
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ENGAGEMENT_MODES.map((mode) => (
                      <button
                        type="button"
                        key={mode}
                        onClick={() => setEngagementMode(mode)}
                        className={`px-3.5 py-2 rounded-full font-mono text-xs font-semibold transition-all cursor-pointer ${
                          engagementMode === mode
                            ? "bg-purple-100 text-[#7C3AED] border border-[#7C3AED]"
                            : "bg-slate-50 border border-slate-200 text-slate-700 hover:border-[#7C3AED]"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="font-mono text-[11px] uppercase tracking-wider text-slate-500 block mb-1.5 font-bold">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Amaya Perera"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-[#7C3AED] transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="font-mono text-[11px] uppercase tracking-wider text-slate-500 block mb-1.5 font-bold">
                      WORK EMAIL *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="amaya@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-[#7C3AED] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="company" className="font-mono text-[11px] uppercase tracking-wider text-slate-500 block mb-1.5 font-bold">
                      COMPANY &amp; ROLE (OPTIONAL)
                    </label>
                    <input
                      type="text"
                      id="company"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Ceylon Logistics / Head of Ops"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-[#7C3AED] transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="font-mono text-[11px] uppercase tracking-wider text-slate-500 block mb-1.5 font-bold">
                      PHONE / WHATSAPP NUMBER
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+94 72 234 6167"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-[#7C3AED] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="stack" className="font-mono text-[11px] uppercase tracking-wider text-slate-500 block mb-1.5 font-bold">
                    EXISTING SYSTEMS / STACK TO INTEGRATE (OPTIONAL)
                  </label>
                  <input
                    type="text"
                    id="stack"
                    value={stack}
                    onChange={(e) => setStack(e.target.value)}
                    placeholder="e.g., WhatsApp Business, IFS / SAP / QuickBooks, HubSpot, Next.js, n8n"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-[#7C3AED] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="font-mono text-[11px] uppercase tracking-wider text-slate-500 block mb-1.5 font-bold">
                    WORKFLOW BOTTLENECK OR PROJECT BRIEF *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your manual bottleneck (e.g., AP invoices, WhatsApp inquiries, legacy ERP integration) or platform goals..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-[#7C3AED] transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#C084FC] to-[#D946EF] text-white text-sm font-bold tracking-wide shadow-lg hover:opacity-95 transition-all cursor-pointer"
                >
                  Generate &amp; Dispatch Brief →
                </button>
              </form>
            )}
          </div>
        </section>

        {/* What Happens Next */}
        <section className="mb-20">
          <div className="mb-8">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#7C3AED] mb-2">
              RESPONSE SLA &amp; DISCOVERY FLOW
            </div>
            <h2 className="text-3xl font-extrabold font-['Outfit'] tracking-tight text-slate-900">
              What Happens After You Reach Out
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NEXT_STEPS.map((item) => (
              <div key={item.step} className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="font-['Outfit'] text-2xl font-black text-[#7C3AED] mb-3">{item.step}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Frequently Asked Scoping Questions */}
        <section className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#7C3AED] mb-2">
                SCOPING FAQ
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] tracking-tight text-slate-900">
                Common Questions from Technical &amp; Ops Buyers
              </h2>
            </div>
            <Link
              href="/services"
              className="text-xs font-mono font-bold uppercase tracking-wider text-[#7C3AED] hover:underline"
            >
              Explore All 20+ Capabilities →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CONTACT_FAQS.map((faq) => (
              <div key={faq.q} className="bg-white border border-slate-200 rounded-2xl p-6">
                <h3 className="text-base font-bold text-slate-900 mb-2">{faq.q}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
