import { NextResponse } from "next/server";
import { listInquiries, listNewsletter } from "@/lib/db";

export const runtime = "nodejs";

const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "amtreol-admin-change-me";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token");

  if (!token || token !== ADMIN_TOKEN) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const type = searchParams.get("type") || "inquiries";
  if (type === "newsletter") {
    return NextResponse.json({ success: true, data: listNewsletter() });
  }

  return NextResponse.json({ success: true, data: listInquiries() });
}
