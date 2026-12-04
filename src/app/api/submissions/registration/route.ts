import { NextRequest, NextResponse } from "next/server";
import { saveRegistration } from "@/lib/db";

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
    const fullName = String(body.fullName || "").trim();
    const phone = String(body.phone || "").trim();
    const grade = String(body.grade || "").trim();
    const goal = String(body.goal || "").trim();
    const sourceLabel = String(body.sourceLabel || "").trim();
    const pagePath = String(body.pagePath || "").trim();

    if (!fullName || !phone) {
      return NextResponse.json(
        { ok: false, error: "Vui lòng nhập đầy đủ họ tên và số điện thoại." },
        { status: 400 }
      );
    }

    const record = await saveRegistration({
      fullName,
      phone,
      grade,
      goal,
      sourceLabel,
      pagePath,
      userAgent: req.headers.get("user-agent") || "",
      ipAddress: getClientIp(req),
    });

    return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
  } catch (error) {
    console.error("Failed to save registration:", error);
    return NextResponse.json(
      { ok: false, error: "Không thể lưu thông tin lúc này. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}
