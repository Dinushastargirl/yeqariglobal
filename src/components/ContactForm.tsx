"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const projectTypes = [
  "SaaS & Custom Software",
  "Website & Web Application",
  "AI Engineering",
  "AI Automation & Integrations",
  "Other",
];

const budgetOptions = [
  "Under $1,000",
  "$1,000–$3,000",
  "$3,000–$5,000",
  "$5,000+",
];

const timelineOptions = [
  "Immediately",
  "Within 2–4 weeks",
  "Within 1–3 months",
  "Exploring / Not sure yet",
];

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [country, setCountry] = useState("");
  const [projectType, setProjectType] = useState(projectTypes[0]);
  const [estimatedBudget, setEstimatedBudget] = useState(budgetOptions[1]);
  const [expectedTimeline, setExpectedTimeline] = useState(timelineOptions[1]);
  const [projectDescription, setProjectDescription] = useState("");
  const [website, setWebsite] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          businessEmail,
          companyName,
          country,
          projectType,
          estimatedBudget,
          expectedTimeline,
          projectDescription,
          website,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Something went wrong. Please check your details.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ??
          "Thank you. We've received your enquiry and will respond within 24 business hours."
      );
      setFullName("");
      setBusinessEmail("");
      setCompanyName("");
      setCountry("");
      setProjectDescription("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again or email us directly.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#15131C]/10 bg-[#F8F7FC] p-7 sm:p-10 space-y-6"
      noValidate
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-[#15131C]">
            Full Name <span className="text-[#7046E8]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="mt-2 w-full rounded-xl border border-[#15131C]/15 bg-white px-4 py-3 text-sm text-[#15131C] placeholder:text-[#777381]/60 focus:border-[#7046E8] focus:outline-none focus:ring-2 focus:ring-[#7046E8]/20"
          />
        </div>

        <div>
          <label htmlFor="businessEmail" className="block text-sm font-medium text-[#15131C]">
            Business Email <span className="text-[#7046E8]">*</span>
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            required
            value={businessEmail}
            onChange={(e) => setBusinessEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-2 w-full rounded-xl border border-[#15131C]/15 bg-white px-4 py-3 text-sm text-[#15131C] placeholder:text-[#777381]/60 focus:border-[#7046E8] focus:outline-none focus:ring-2 focus:ring-[#7046E8]/20"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="companyName" className="block text-sm font-medium text-[#15131C]">
            Company / Organisation
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Your company or organisation"
            className="mt-2 w-full rounded-xl border border-[#15131C]/15 bg-white px-4 py-3 text-sm text-[#15131C] placeholder:text-[#777381]/60 focus:border-[#7046E8] focus:outline-none focus:ring-2 focus:ring-[#7046E8]/20"
          />
        </div>

        <div>
          <label htmlFor="country" className="block text-sm font-medium text-[#15131C]">
            Country
          </label>
          <input
            id="country"
            name="country"
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="e.g. United Kingdom, UAE, Singapore"
            className="mt-2 w-full rounded-xl border border-[#15131C]/15 bg-white px-4 py-3 text-sm text-[#15131C] placeholder:text-[#777381]/60 focus:border-[#7046E8] focus:outline-none focus:ring-2 focus:ring-[#7046E8]/20"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <div>
          <label htmlFor="projectType" className="block text-sm font-medium text-[#15131C]">
            Project Type <span className="text-[#7046E8]">*</span>
          </label>
          <select
            id="projectType"
            name="projectType"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#15131C]/15 bg-white px-4 py-3 text-sm text-[#15131C] focus:border-[#7046E8] focus:outline-none focus:ring-2 focus:ring-[#7046E8]/20"
          >
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="estimatedBudget" className="block text-sm font-medium text-[#15131C]">
            Estimated Budget <span className="text-[#7046E8]">*</span>
          </label>
          <select
            id="estimatedBudget"
            name="estimatedBudget"
            value={estimatedBudget}
            onChange={(e) => setEstimatedBudget(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#15131C]/15 bg-white px-4 py-3 text-sm text-[#15131C] focus:border-[#7046E8] focus:outline-none focus:ring-2 focus:ring-[#7046E8]/20"
          >
            {budgetOptions.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="expectedTimeline" className="block text-sm font-medium text-[#15131C]">
            Desired Timeline
          </label>
          <select
            id="expectedTimeline"
            name="expectedTimeline"
            value={expectedTimeline}
            onChange={(e) => setExpectedTimeline(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#15131C]/15 bg-white px-4 py-3 text-sm text-[#15131C] focus:border-[#7046E8] focus:outline-none focus:ring-2 focus:ring-[#7046E8]/20"
          >
            {timelineOptions.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="projectDescription" className="block text-sm font-medium text-[#15131C]">
          Project Overview <span className="text-[#7046E8]">*</span>
        </label>
        <textarea
          id="projectDescription"
          name="projectDescription"
          rows={5}
          required
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          placeholder="Tell us about your idea, business challenge, or technical requirements."
          className="mt-2 w-full rounded-xl border border-[#15131C]/15 bg-white px-4 py-3 text-sm text-[#15131C] placeholder:text-[#777381]/60 focus:border-[#7046E8] focus:outline-none focus:ring-2 focus:ring-[#7046E8]/20"
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#7046E8] px-8 py-4 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(112,70,232,0.5)] transition-all hover:bg-[#4B27A8] disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending Proposal Request...
          </>
        ) : (
          <>
            Request a Proposal
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
