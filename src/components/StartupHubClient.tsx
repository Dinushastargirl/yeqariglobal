"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  XCircle,
  Loader2,
  AlertCircle,
  MessageCircle,
} from "lucide-react";

const pathways = [
  {
    id: "IDEA → MVP",
    code: "PATHWAY 01",
    title: "IDEA → MVP",
    quote: "“I have an idea. Help me build the first real version.”",
    duration: "WORKING SOFTWARE • 4 to 8 Weeks",
    summary:
      "For founders with a concrete concept who need a working, testable product in users' hands fast.",
    focus: [
      "Idea validation & scope sharpening",
      "Product definition & feature prioritization",
      "MVP architecture & database planning",
      "User experience (UX) & wireframing",
      "Production UI design system",
      "Rapid full-stack development",
      "End-to-end testing & bug triage",
      "Launch preparation & deployment to production",
    ],
    outcome:
      "A fully working Minimum Viable Product (web or mobile app) deployed on your domain with live users, database, and analytics.",
    cta: "Build My MVP With YEQARI",
    whatsapp:
      "https://wa.me/94722346167?text=Hi%20YEQARI,%20I%27m%20interested%20in%20YEQARI%20STARTUP%20pathway:%20IDEA%20%E2%86%92%20MVP",
  },
  {
    id: "IDEA → ROADMAP",
    code: "PATHWAY 02",
    title: "IDEA → ROADMAP",
    quote: "“I have an idea, but I don't know what comes next.”",
    duration: "ARCHITECTURE & CLARITY • 1 to 2 Weeks",
    summary:
      "For early-stage builders who need technical clarity, scope definition, and an actionable engineering blueprint before writing code.",
    focus: [
      "Problem & user journey mapping",
      "Technical feasibility & stack selection",
      "System architecture & database schema",
      "Core feature scoping & MVP milestones",
      "UI/UX wireframe direction",
      "Realistic timeline & budget estimation",
    ],
    outcome:
      "A complete technical & product roadmap with architecture specs, prioritized scope, and clear next steps.",
    cta: "Build My Roadmap With YEQARI",
    whatsapp:
      "https://wa.me/94722346167?text=Hi%20YEQARI,%20I%27m%20interested%20in%20YEQARI%20STARTUP%20pathway:%20IDEA%20%E2%86%92%20ROADMAP",
  },
  {
    id: "IDEA → STARTUP",
    code: "PATHWAY 03",
    title: "IDEA → STARTUP",
    quote: "“I want to turn my idea into a real startup.”",
    duration: "FULL PRODUCT & LAUNCH • 6 to 12 Weeks",
    summary:
      "For founders ready to go from zero to a launched, revenue-ready software product with ongoing engineering support.",
    focus: [
      "Product strategy & MVP scoping",
      "Full-stack SaaS or mobile engineering",
      "Payment & authentication integrations",
      "Production cloud deployment & analytics",
      "Post-launch iteration & scaling support",
    ],
    outcome:
      "A launched, production-grade startup product on your own domain, 100% owned by you.",
    cta: "Launch My Startup With YEQARI",
    whatsapp:
      "https://wa.me/94722346167?text=Hi%20YEQARI,%20I%27m%20interested%20in%20YEQARI%20STARTUP%20pathway:%20IDEA%20%E2%86%92%20STARTUP",
  },
];

const stages = [
  "Just an Idea (Zero to One)",
  "Wireframes or Figma ready",
  "Half-built prototype / code exists",
  "Launched but need overhaul / pivot",
];

export function StartupHubClient() {
  const [selectedPathway, setSelectedPathway] = useState(pathways[0].id);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [stage, setStage] = useState(stages[0]);
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const active = pathways.find((p) => p.id === selectedPathway) ?? pathways[0];

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/startup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pathway: selectedPathway,
          name,
          email,
          phone,
          stage,
          projectName,
          description,
          website,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Please check your details and try again.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ??
          "Application received. We review every application personally and reply within 24 hours."
      );
      setName("");
      setEmail("");
      setPhone("");
      setProjectName("");
      setDescription("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  }

  return (
    <>
      {/* Three Pathways */}
      <section className="bg-[#F8F7FC] py-20 lg:py-28 border-y border-[#15131C]/6">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
              CHOOSE YOUR STARTING POINT
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl lg:text-5xl">
              Three Pathways to Something Real
            </h2>
            <p className="mt-4 text-base text-[#777381] sm:text-lg">
              Every founder starts from a different place. Pick the pathway that
              fits where you are right now.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {pathways.map((p) => {
              const isSelected = p.id === selectedPathway;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPathway(p.id)}
                  className={`rounded-2xl border p-7 text-left transition-all ${
                    isSelected
                      ? "border-[#7046E8] bg-white shadow-[0_16px_40px_-14px_rgba(112,70,232,0.22)]"
                      : "border-[#15131C]/10 bg-white/70 hover:bg-white hover:border-[#7046E8]/40"
                  }`}
                >
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#7046E8]">
                    {p.code}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#15131C]">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#777381] leading-relaxed">
                    {p.quote}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Pathway Detail */}
          <div className="mt-10 rounded-3xl border border-[#15131C]/10 bg-white p-8 sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-block rounded-full bg-[#EEE8FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#4B27A8]">
                  {active.duration}
                </span>
                <h3 className="font-display text-3xl font-bold text-[#15131C]">
                  {active.title}
                </h3>
                <p className="text-base font-medium text-[#15131C]/80">
                  {active.quote}
                </p>
                <p className="text-sm leading-relaxed text-[#777381] sm:text-base">
                  {active.summary}
                </p>

                <div className="rounded-2xl bg-[#F8F7FC] p-6 border border-[#15131C]/8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7046E8]">
                    THE CONCRETE OUTCOME
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#15131C]">
                    {active.outcome}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="#apply"
                    className="inline-flex items-center gap-2 rounded-full bg-[#7046E8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4B27A8]"
                  >
                    {active.cta}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={active.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#15131C]/15 bg-white px-6 py-3 text-sm font-semibold text-[#15131C] transition-colors hover:border-[#7046E8] hover:text-[#7046E8]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#7046E8]" />
                    Chat with Founder on WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="rounded-2xl border border-[#15131C]/10 bg-[#F8F7FC] p-6 sm:p-8">
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#15131C]">
                    What we focus on together
                  </h4>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {active.focus.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-[#15131C]/80"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7046E8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-[#15131C]/10 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777381]">
                      Program Duration
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-[#15131C]">
                      4 to 8 Weeks
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#15131C]/10 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777381]">
                      Technical Support
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-[#15131C]">
                      Direct Lead Engineers
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#15131C]/10 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777381]">
                      Code &amp; IP Ownership
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-[#7046E8]">
                      100% You Own It
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why This Exists */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
              WHY THIS EXISTS
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl">
              How We Differ From Generic Programs
            </h2>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            <div className="rounded-3xl border border-[#15131C]/10 bg-[#F8F7FC] p-8">
              <h3 className="font-display text-xl font-bold text-[#15131C]">
                Generic Incubators &amp; Government Schemes
              </h3>
              <ul className="mt-6 space-y-4 text-sm text-[#777381]">
                <li className="flex items-start gap-3">
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                  <span>
                    Endless theoretical lectures from people who haven&apos;t
                    coded or shipped software in 10 years.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                  <span>
                    Obsession with pitch decks, business model canvases, and
                    jargon while nothing is built.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                  <span>
                    You leave with a certificate of completion and zero working
                    software or live users.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-[#7046E8]/40 bg-[#15131C] p-8 text-white">
              <h3 className="font-display text-xl font-bold text-white">
                YEQARI STARTUP &mdash; NOT ANOTHER STARTUP PROGRAM
              </h3>
              <ul className="mt-6 space-y-4 text-sm text-white/80">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#BCA4FF]" />
                  <span>
                    Direct collaboration with active software engineers, product
                    designers, and technical builders.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#BCA4FF]" />
                  <span>
                    We write actual code, build real UI systems, and deploy to
                    real domains that accept payments.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#BCA4FF]" />
                  <span>
                    You walk away with an actual working product or real roadmap
                    that is 100% owned by you.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Cohort Intake Form */}
      <section id="apply" className="scroll-mt-20 bg-[#F8F7FC] py-20 lg:py-28 border-t border-[#15131C]/6">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
              COHORT INTAKE
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl">
              Apply to YEQARI STARTUP
            </h2>
            <p className="mt-3 text-base text-[#777381]">
              Submit your idea below. We review every application personally and
              reply within 24 hours.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-10 rounded-3xl border border-[#15131C]/10 bg-white p-7 sm:p-10 space-y-6"
            noValidate
          >
            <div className="hidden" aria-hidden="true">
              <label htmlFor="startup-website">Website</label>
              <input
                id="startup-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#15131C]">
                Select Your Program Pathway <span className="text-[#7046E8]">*</span>
              </label>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {pathways.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPathway(p.id)}
                    className={`rounded-xl border p-3.5 text-left transition-all ${
                      selectedPathway === p.id
                        ? "border-[#7046E8] bg-[#EEE8FF]/60"
                        : "border-[#15131C]/12 bg-white hover:border-[#7046E8]/40"
                    }`}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#7046E8]">
                      {p.code}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-[#15131C]">
                      {p.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="s-name" className="block text-sm font-medium text-[#15131C]">
                  Your Name <span className="text-[#7046E8]">*</span>
                </label>
                <input
                  id="s-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#15131C]/15 px-4 py-3 text-sm focus:border-[#7046E8] focus:outline-none focus:ring-2 focus:ring-[#7046E8]/20"
                />
              </div>
              <div>
                <label htmlFor="s-email" className="block text-sm font-medium text-[#15131C]">
                  Email Address <span className="text-[#7046E8]">*</span>
                </label>
                <input
                  id="s-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#15131C]/15 px-4 py-3 text-sm focus:border-[#7046E8] focus:outline-none focus:ring-2 focus:ring-[#7046E8]/20"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="s-phone" className="block text-sm font-medium text-[#15131C]">
                  WhatsApp / Phone Number
                </label>
                <input
                  id="s-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#15131C]/15 px-4 py-3 text-sm focus:border-[#7046E8] focus:outline-none focus:ring-2 focus:ring-[#7046E8]/20"
                />
              </div>
              <div>
                <label htmlFor="s-stage" className="block text-sm font-medium text-[#15131C]">
                  Current Stage of Idea
                </label>
                <select
                  id="s-stage"
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#15131C]/15 bg-white px-4 py-3 text-sm focus:border-[#7046E8] focus:outline-none focus:ring-2 focus:ring-[#7046E8]/20"
                >
                  {stages.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="s-project" className="block text-sm font-medium text-[#15131C]">
                Idea / Project Name
              </label>
              <input
                id="s-project"
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#15131C]/15 px-4 py-3 text-sm focus:border-[#7046E8] focus:outline-none focus:ring-2 focus:ring-[#7046E8]/20"
              />
            </div>

            <div>
              <label htmlFor="s-desc" className="block text-sm font-medium text-[#15131C]">
                What does it do and who is it for? <span className="text-[#7046E8]">*</span>
              </label>
              <textarea
                id="s-desc"
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#15131C]/15 px-4 py-3 text-sm focus:border-[#7046E8] focus:outline-none focus:ring-2 focus:ring-[#7046E8]/20"
              />
            </div>

            {status === "error" && (
              <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
                <span>{feedback}</span>
              </div>
            )}

            {status === "success" && (
              <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                <span>{feedback}</span>
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7046E8] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#4B27A8] disabled:opacity-60"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Application for Review
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
              <p className="text-xs text-[#777381]">
                100% IP ownership guaranteed &bull; Non-disclosure protected
              </p>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
