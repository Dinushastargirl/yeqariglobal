"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";

export function YeqariLogo({ dark = false }: { dark?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7046E8] rounded-md"
      aria-label="YEQARI GLOBAL Home"
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="yeq-logo-grad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#BCA4FF" />
            <stop offset="50%" stopColor="#7046E8" />
            <stop offset="100%" stopColor="#4B27A8" />
          </linearGradient>
        </defs>
        <path
          d="M8 8L17.5 19.5V29L21.5 25V19.5L28 8H23.2L19.5 14.8L15.8 8H8Z"
          fill="url(#yeq-logo-grad)"
        />
        <ellipse
          cx="18"
          cy="18"
          rx="15"
          ry="6"
          transform="rotate(-28 18 18)"
          stroke="url(#yeq-logo-grad)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="29" cy="24" r="1.8" fill="#BCA4FF" />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-base font-bold tracking-[0.14em] ${
            dark ? "text-white" : "text-[#15131C]"
          }`}
        >
          YEQARI
        </span>
        <span className="text-[10px] font-semibold tracking-[0.34em] text-[#7046E8]">
          GLOBAL
        </span>
      </div>
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 lg:px-8 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl px-4 sm:px-6 transition-all duration-300 ${
          scrolled
            ? "bg-white/92 backdrop-blur-xl border border-[#15131C]/10 shadow-[0_12px_36px_-12px_rgba(21,19,28,0.14)]"
            : "bg-white/80 backdrop-blur-md border border-[#15131C]/8 shadow-[0_4px_20px_-10px_rgba(21,19,28,0.08)]"
        }`}
      >
        <YeqariLogo />

        {/* Desktop Nav */}
        <nav
          className="hidden items-center gap-1 rounded-full bg-[#F8F7FC] p-1 border border-[#15131C]/6 lg:flex"
          aria-label="Primary Navigation"
        >
          {siteConfig.navLinks.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-1.5 text-sm font-medium transition-colors rounded-full ${
                  isActive
                    ? "text-[#4B27A8]"
                    : "text-[#15131C]/75 hover:text-[#15131C]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-white shadow-xs border border-[#15131C]/6"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#15131C] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#7046E8] hover:shadow-[0_8px_24px_-6px_rgba(112,70,232,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7046E8] focus-visible:ring-offset-2"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl p-2 text-[#15131C] hover:bg-[#F8F7FC] lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7046E8]"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-[#15131C]/10 bg-white/95 backdrop-blur-xl shadow-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile Navigation">
              {siteConfig.navLinks.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-[#EEE8FF] text-[#4B27A8]"
                        : "text-[#15131C] hover:bg-[#F8F7FC]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-2 pt-3 border-t border-[#15131C]/8">
                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#7046E8] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#4B27A8]"
                >
                  Start a Project
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
