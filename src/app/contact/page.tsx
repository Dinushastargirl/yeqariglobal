import type { Metadata } from "next";
import { Mail, Globe } from "lucide-react";
import { FadeIn } from "@/components/MotionPrimitives";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell YEQARI GLOBAL about your idea, business challenge or technical requirements. We'll review your enquiry and get back to you within 24 business hours.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#15131C] text-white py-20 lg:py-28 bg-grid-dark">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#BCA4FF]">
              START A PROJECT
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Let&apos;s discuss what you&apos;re building.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              Tell us about your idea, business challenge or technical
              requirements. We&apos;ll review your enquiry and get back to you
              within 24 business hours.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-8">
            <FadeIn>
              <div>
                <h2 className="font-display text-2xl font-bold text-[#15131C]">
                  Direct Contact
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#777381]">
                  Prefer to reach out directly? Email our engineering team and
                  we&apos;ll respond within 24 business hours.
                </p>
              </div>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-[#15131C]/10 bg-[#F8F7FC] p-4 text-sm font-medium text-[#15131C] transition-colors hover:border-[#7046E8]"
                >
                  <Mail className="h-4 w-4 text-[#7046E8] shrink-0" />
                  <span className="break-all">{siteConfig.email}</span>
                </a>

                <a
                  href={siteConfig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-[#15131C]/10 bg-[#F8F7FC] p-4 text-sm font-medium text-[#15131C] transition-colors hover:border-[#7046E8]"
                >
                  <Globe className="h-4 w-4 text-[#7046E8] shrink-0" />
                  <span>yeqariglobal.world</span>
                </a>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-8">
            <FadeIn delay={0.1}>
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
