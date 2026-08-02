import { NextResponse } from "next/server";
import { saveInquiry } from "@/lib/db";

export const runtime = "nodejs";

function clean(v: unknown): string | undefined {
  if (typeof v !== "string") return undefined;
  const trimmed = v.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const name = clean(body.name);
    const mobile = clean(body.mobile);
    const product = clean(body.product) || "Not specified";

    if (!name) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }
    if (!mobile || !/^[+\d][\d\s-]{7,15}$/.test(mobile)) {
      return NextResponse.json(
        { error: "Please enter a valid mobile number." },
        { status: 400 }
      );
    }
    if (name.length > 120) {
      return NextResponse.json({ error: "Name is too long." }, { status: 400 });
    }

    const inquiry = saveInquiry({
      name,
      mobile,
      email: clean(body.email),
      product,
      size: clean(body.size),
      micron: clean(body.micron),
      quantity: clean(body.quantity),
      industry: clean(body.industry),
      message: clean(body.message),
      samplePhoto: body.samplePhoto === true,
      source: clean(body.source) || "website"
    });

    return NextResponse.json(
      { success: true, id: inquiry.id, message: "Inquiry received. We'll respond soon." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again or WhatsApp us directly." },
      { status: 500 }
    );
  }
}
