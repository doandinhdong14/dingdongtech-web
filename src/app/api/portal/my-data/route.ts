import { NextRequest, NextResponse } from "next/server";
import { getUserSubmissions } from "@/lib/db";
import { requireApiPermission } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const auth = await requireApiPermission(req, "portal:access");
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const data = await getUserSubmissions(auth.user);
    return NextResponse.json({ ok: true, ...data }, { status: 200 });
  } catch (error) {
    console.error("Portal my-data error:", error);
    return NextResponse.json(
      { ok: false, error: "Không thể tải dữ liệu cá nhân." },
      { status: 500 }
    );
  }
}
