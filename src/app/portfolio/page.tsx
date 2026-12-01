import React from "react";
import type { Metadata } from "next";
import WorkShowcaseClient from "@/components/WorkShowcaseClient";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies — YEQARI GLOBAL",
  description:
    "Explore YEQARI GLOBAL's portfolio across AI & Voice Agents, Intelligent Document & ERP Automation, AI Digital Transformation, and Next.js Web/Mobile Platforms.",
};

export default function PortfolioPage() {
  return <WorkShowcaseClient />;
}
