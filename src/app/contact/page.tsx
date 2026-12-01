import React from "react";
import type { Metadata } from "next";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact & Technical Scoping — YEQARI GLOBAL",
  description:
    "Book a discovery call, request an AI Readiness Audit or Paid AI Pilot, or scope AI agents, document/ERP automation, and Next.js digital platforms with YEQARI GLOBAL in Colombo & worldwide.",
};

export default function ContactPage() {
  return <ContactClient />;
}
