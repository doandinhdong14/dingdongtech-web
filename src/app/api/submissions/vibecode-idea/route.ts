import { NextRequest, NextResponse } from "next/server";
import { saveVibecodeIdea } from "@/lib/db";
import { getClientIp, getCurrentUserFromRequest } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const [body, currentUser] = await Promise.all([
      req.json(),
      getCurrentUserFromRequest(req),
    ]);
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
      userId: currentUser?.id ?? null,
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
