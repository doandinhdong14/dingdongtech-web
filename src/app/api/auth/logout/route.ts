import { NextRequest, NextResponse } from "next/server";
import { deleteAllSessionsForUser, writeAuditLog } from "@/lib/db";
import {
  clearSessionCookie,
  getCurrentUserFromRequest,
  revokeSessionFromRequest,
} from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    let allDevices = false;
    try {
      const body = await req.json();
      allDevices = Boolean(body?.allDevices);
    } catch {
      // Empty body is valid for standard logout
    }

    const user = await getCurrentUserFromRequest(req);
    if (allDevices && user) {
      await deleteAllSessionsForUser(user.id);
    } else {
      await revokeSessionFromRequest(req);
    }

    if (user) {
      await writeAuditLog({
        actorUserId: user.id,
        actorEmail: user.email,
        action: allDevices ? "auth.logout_all" : "auth.logout",
        target: `user:${user.id}`,
        detail: allDevices
          ? "Đăng xuất khỏi tất cả thiết bị"
          : "Đăng xuất phiên hiện tại",
      });
    }

    const res = NextResponse.json({ ok: true }, { status: 200 });
    clearSessionCookie(res, req);
    return res;
  } catch (error) {
    console.error("Logout error:", error);
    const res = NextResponse.json({ ok: true }, { status: 200 });
    clearSessionCookie(res, req);
    return res;
  }
}
