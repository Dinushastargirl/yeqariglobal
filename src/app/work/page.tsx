import type { Metadata } from "next";
import { FadeIn } from "@/components/MotionPrimitives";
import { WorkPortfolioClient } from "@/components/WorkPortfolioClient";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Selected Engineering Work — a growing collection of software products, digital experiences and engineering solutions by YEQARI GLOBAL.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#15131C] text-white py-20 lg:py-28 bg-grid-dark">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#BCA4FF]">
              SELECTED WORK
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Ideas are only the beginning.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              Explore selected digital products, platforms and independent
              engineering concepts developed through creative thinking and
              technical execution.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <WorkPortfolioClient />
        </div>
      </section>
    </div>
  );
}
