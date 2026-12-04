import { NextRequest, NextResponse } from "next/server";
import { saveNewsletter } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "";
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const pagePath = String(body.pagePath || "").trim();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { ok: false, error: "Email không hợp lệ." },
        { status: 400 }
      );
    }

    const record = await saveNewsletter({
      email,
      pagePath,
      userAgent: req.headers.get("user-agent") || "",
      ipAddress: getClientIp(req),
    });

    return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
  } catch (error) {
    console.error("Failed to save newsletter subscription:", error);
    return NextResponse.json(
      { ok: false, error: "Không thể lưu email lúc này. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}
