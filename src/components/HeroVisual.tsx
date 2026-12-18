"use client";

import { motion, useReducedMotion } from "framer-motion";

export function HeroVisual() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto flex h-[340px] w-full max-w-[480px] items-center justify-center sm:h-[420px] lg:h-[480px]">
      {/* Soft ambient purple glow */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#7046E8]/20 via-[#BCA4FF]/25 to-[#4B27A8]/15 blur-3xl"
        aria-hidden="true"
      />

      {/* Architectural SVG 3D-inspired Orbital Core */}
      <svg
        viewBox="0 0 440 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-full w-full drop-shadow-[0_24px_48px_rgba(112,70,232,0.18)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hero-core-grad" x1="120" y1="100" x2="320" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#BCA4FF" />
            <stop offset="48%" stopColor="#7046E8" />
            <stop offset="100%" stopColor="#4B27A8" />
          </linearGradient>
          <linearGradient id="hero-facet-light" x1="160" y1="120" x2="280" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#BCA4FF" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="hero-ring-grad" x1="40" y1="220" x2="400" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7046E8" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#7046E8" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#BCA4FF" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Outer orbital ring */}
        <motion.g
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
          style={{ originX: "220px", originY: "220px" }}
        >
          <ellipse
            cx="220"
            cy="220"
            rx="178"
            ry="76"
            transform="rotate(-24 220 220)"
            stroke="url(#hero-ring-grad)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <circle cx="380" cy="148" r="5" fill="#7046E8" />
          <circle cx="62" cy="292" r="4" fill="#BCA4FF" />
        </motion.g>

        {/* Secondary counter-rotating ring */}
        <motion.g
          animate={shouldReduceMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          style={{ originX: "220px", originY: "220px" }}
        >
          <ellipse
            cx="220"
            cy="220"
            rx="142"
            ry="58"
            transform="rotate(32 220 220)"
            stroke="#7046E8"
            strokeOpacity="0.35"
            strokeWidth="1.25"
          />
          <circle cx="340" cy="298" r="4.5" fill="#4B27A8" />
        </motion.g>

        {/* Central 3D-inspired Geometric Polyhedron */}
        <motion.g
          animate={shouldReduceMotion ? undefined : { y: [-6, 6, -6] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Back shadow facet */}
          <polygon
            points="220,96 314,164 282,298 158,298 126,164"
            fill="#4B27A8"
            fillOpacity="0.16"
          />
          {/* Main isometric core */}
          <polygon
            points="220,108 302,168 272,286 168,286 138,168"
            fill="url(#hero-core-grad)"
          />
          {/* Top-left highlight facet */}
          <polygon
            points="220,108 138,168 220,204"
            fill="url(#hero-facet-light)"
          />
          {/* Top-right facet */}
          <polygon
            points="220,108 302,168 220,204"
            fill="#BCA4FF"
            fillOpacity="0.45"
          />
          {/* Inner precision wireframe */}
          <path
            d="M220 108V204M220 204L168 286M220 204L272 286M138 168L220 204L302 168"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          {/* Center intelligence node */}
          <circle cx="220" cy="204" r="7" fill="#FFFFFF" />
          <circle cx="220" cy="204" r="13" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.2" />
        </motion.g>

        {/* Subtle floating technical nodes */}
        <g>
          <rect x="76" y="102" width="44" height="22" rx="11" fill="#FFFFFF" stroke="#7046E8" strokeOpacity="0.25" />
          <circle cx="90" cy="113" r="3" fill="#7046E8" />
          <rect x="98" y="111" width="14" height="4" rx="2" fill="#BCA4FF" />

          <rect x="316" y="314" width="52" height="22" rx="11" fill="#FFFFFF" stroke="#7046E8" strokeOpacity="0.25" />
          <circle cx="330" cy="325" r="3" fill="#4B27A8" />
          <rect x="338" y="323" width="20" height="4" rx="2" fill="#7046E8" fillOpacity="0.4" />
        </g>
      </svg>
    </div>
  );
}
