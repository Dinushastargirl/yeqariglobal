import React from "react";
import type { Metadata } from "next";
import WorkShowcaseClient from "@/components/WorkShowcaseClient";

export const metadata: Metadata = {
  title: "Portfolio & AI Solution Blueprints — YEQARI GLOBAL",
  description:
    "Explore selected work and production AI blueprints from YEQARI GLOBAL: Voice AI, mobility platforms, smart commerce, Intelligent Document Execution, and legacy modernization.",
};

export default function WorkPage() {
  return <WorkShowcaseClient />;
}
