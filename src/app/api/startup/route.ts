import { NextResponse } from "next/server";

interface StartupPayload {
  pathway?: string;
  name?: string;
  email?: string;
  phone?: string;
  stage?: string;
  projectName?: string;
  description?: string;
  website?: string; // honeypot
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as StartupPayload;

    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const pathway = body.pathway?.trim() ?? "";
    const description = body.description?.trim() ?? "";

    if (!name || !email || !pathway || !description) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    console.info("[YEQARI_STARTUP_APPLICATION]", {
      pathway,
      name,
      email,
      phone: body.phone?.trim() || "N/A",
      stage: body.stage?.trim() || "Not specified",
      projectName: body.projectName?.trim() || "Untitled",
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Application received. We review every application personally and reply within 24 hours.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to submit application right now. Please try again." },
      { status: 500 }
    );
  }
}
