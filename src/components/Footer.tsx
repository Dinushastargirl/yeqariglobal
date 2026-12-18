import Link from "next/link";
import { Mail, Globe, ArrowUpRight } from "lucide-react";
import { YeqariLogo } from "./Navbar";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-[#15131C] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <YeqariLogo dark />
            <p className="text-sm font-medium text-[#BCA4FF]">
              {siteConfig.tagline}
            </p>
            <p className="text-sm leading-relaxed text-white/65 max-w-sm">
              We design, develop and engineer custom software, SaaS products and
              intelligent AI solutions for businesses ready to think beyond the
              ordinary.
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#BCA4FF]">
                Company
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/work" className="hover:text-white transition-colors">
                    Our Work
                  </Link>
                </li>
                <li>
                  <Link href="/solutions" className="hover:text-white transition-colors">
                    Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/startup" className="hover:text-white transition-colors">
                    Startup Hub
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#BCA4FF]">
                Services
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li>
                  <Link href="/services#saas-software" className="hover:text-white transition-colors">
                    SaaS &amp; Software Development
                  </Link>
                </li>
                <li>
                  <Link href="/services#web-development" className="hover:text-white transition-colors">
                    Website &amp; Web Application Development
                  </Link>
                </li>
                <li>
                  <Link href="/services#ai-engineering" className="hover:text-white transition-colors">
                    AI Engineering Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/services#ai-automation" className="hover:text-white transition-colors">
                    AI Automation &amp; Integrations
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#BCA4FF]">
                Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                {siteConfig.emails.map((email) => (
                  <li key={email}>
                    <a
                      href={`mailto:${email}`}
                      className="inline-flex items-center gap-2 hover:text-white transition-colors break-all"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#BCA4FF] shrink-0" />
                      {email}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={siteConfig.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Globe className="h-3.5 w-3.5 text-[#BCA4FF] shrink-0" />
                    yeqariglobal.world
                  </a>
                </li>
                <li className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#BCA4FF] hover:text-white transition-colors"
                  >
                    Start a Project
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-white/50">
            &copy; 2026 YEQARI GLOBAL. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            Software Engineering &middot; SaaS Platforms &middot; AI Solutions
          </p>
        </div>
      </div>
    </footer>
  );
}
