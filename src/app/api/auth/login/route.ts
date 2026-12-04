import { NextRequest, NextResponse } from "next/server";
import { findUserByEmail, toSafeUser, touchUserLastLogin, writeAuditLog } from "@/lib/db";
import {
  attachSessionCookie,
  getPermissionsForRole,
  issueSessionForUser,
  verifyPassword,
} from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { ok: false, error: "Vui lòng nhập đầy đủ email và mật khẩu." },
        { status: 400 }
      );
    }

    const userRecord = await findUserByEmail(email);
    if (!userRecord || !verifyPassword(password, userRecord.password_hash)) {
      await writeAuditLog({
        actorEmail: email,
        action: "auth.login_failed",
        target: email,
        detail: "Sai email hoặc mật khẩu",
      });
      return NextResponse.json(
        { ok: false, error: "Email hoặc mật khẩu chưa chính xác." },
        { status: 401 }
      );
    }

    if (!userRecord.is_active) {
      await writeAuditLog({
        actorUserId: userRecord.id,
        actorEmail: userRecord.email,
        action: "auth.login_blocked",
        target: `user:${userRecord.id}`,
        detail: "Tài khoản đang bị khóa",
      });
      return NextResponse.json(
        {
          ok: false,
          error: "Tài khoản này đang bị tạm khóa. Vui lòng liên hệ Quản trị viên.",
        },
        { status: 403 }
      );
    }

    await touchUserLastLogin(userRecord.id);
    const { rawToken, expiresAt } = await issueSessionForUser(userRecord.id, req);
    const safeUser = toSafeUser({
      ...userRecord,
      last_login_at: new Date().toISOString(),
    });

    await writeAuditLog({
      actorUserId: safeUser.id,
      actorEmail: safeUser.email,
      action: "auth.login",
      target: `user:${safeUser.id}`,
      detail: `Đăng nhập thành công (${safeUser.role})`,
    });

    const res = NextResponse.json(
      {
        ok: true,
        user: safeUser,
        permissions: getPermissionsForRole(safeUser.role),
      },
      { status: 200 }
    );
    attachSessionCookie(res, rawToken, req, expiresAt);
    return res;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { ok: false, error: "Không thể đăng nhập lúc này. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}
