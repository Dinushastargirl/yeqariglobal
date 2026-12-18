"use client";

import { Play } from "lucide-react";
import { FadeIn } from "./MotionPrimitives";

// Replace with the actual Loom embed URL when supplied (e.g. "https://www.loom.com/embed/...")
const LOOM_EMBED_URL: string | null = null;

export function LoomShowcase() {
  return (
    <section className="bg-white py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeIn>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7046E8]">
              ENGINEERING WALKTHROUGH
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#15131C] sm:text-4xl lg:text-5xl">
              See how we build.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#777381] sm:text-lg">
              A closer look at our engineering process, product thinking and the
              technology behind our work.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-[#15131C]/10 bg-[#15131C] shadow-[0_24px_60px_-18px_rgba(21,19,28,0.22)]">
            {LOOM_EMBED_URL ? (
              <div className="relative aspect-video w-full">
                <iframe
                  src={LOOM_EMBED_URL}
                  title="YEQARI GLOBAL Engineering Walkthrough"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            ) : (
              <div className="relative flex aspect-video w-full flex-col items-center justify-center bg-gradient-to-br from-[#15131C] via-[#1E1B28] to-[#2A1D4D] p-8 text-center">
                <div
                  className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60"
                  aria-hidden="true"
                />
                <div className="relative z-10 flex flex-col items-center">
                  <div className="flex h-18 w-18 items-center justify-center rounded-full border border-[#BCA4FF]/40 bg-[#7046E8]/90 text-white shadow-[0_12px_36px_-6px_rgba(112,70,232,0.7)]">
                    <Play className="h-7 w-7 translate-x-0.5 fill-white" />
                  </div>
                  <p className="mt-6 font-display text-lg font-semibold text-white sm:text-xl">
                    Engineering Walkthrough Video
                  </p>
                  <p className="mt-2 max-w-md text-sm text-white/65">
                    Loom walkthrough placeholder &mdash; ready for video embed.
                  </p>
                </div>
              </div>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
