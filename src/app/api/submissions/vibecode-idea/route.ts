import { NextRequest, NextResponse } from "next/server";
import { saveVibecodeIdea } from "@/lib/db";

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
    const idea = String(body.idea || "").trim();
    const lang = String(body.lang || "VIE").trim();
    const pagePath = String(body.pagePath || "").trim();

    if (!idea) {
      return NextResponse.json(
        { ok: false, error: "Ý tưởng không được để trống." },
        { status: 400 }
      );
    }

    const record = await saveVibecodeIdea({
      idea,
      lang,
      pagePath,
      userAgent: req.headers.get("user-agent") || "",
      ipAddress: getClientIp(req),
    });

    return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
  } catch (error) {
    console.error("Failed to save vibecode idea:", error);
    return NextResponse.json(
      { ok: false, error: "Không thể lưu ý tưởng lúc này." },
      { status: 500 }
    );
  }
}
