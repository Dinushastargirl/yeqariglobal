import { NextResponse } from "next/server";

interface ContactPayload {
  fullName?: string;
  businessEmail?: string;
  companyName?: string;
  country?: string;
  projectType?: string;
  estimatedBudget?: string;
  projectDescription?: string;
  expectedTimeline?: string;
  website?: string; // honeypot
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const fullName = body.fullName?.trim() ?? "";
    const businessEmail = body.businessEmail?.trim() ?? "";
    const projectType = body.projectType?.trim() ?? "";
    const estimatedBudget = body.estimatedBudget?.trim() ?? "";
    const projectDescription = body.projectDescription?.trim() ?? "";

    if (!fullName || !businessEmail || !projectType || !estimatedBudget || !projectDescription) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(businessEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid business email address." },
        { status: 400 }
      );
    }

    if (projectDescription.length < 15) {
      return NextResponse.json(
        { error: "Please provide a brief project overview (at least 15 characters)." },
        { status: 400 }
      );
    }

    console.info("[YEQARI_PROPOSAL_REQUEST]", {
      fullName,
      businessEmail,
      companyName: body.companyName?.trim() || "N/A",
      country: body.country?.trim() || "N/A",
      projectType,
      estimatedBudget,
      expectedTimeline: body.expectedTimeline?.trim() || "Exploring / Not sure yet",
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        message: "Thank you. We've received your enquiry and will respond within 24 business hours.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process your enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
