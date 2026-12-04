import { NextRequest, NextResponse } from "next/server";
import { createUser, findUserByEmail, touchUserLastLogin, writeAuditLog } from "@/lib/db";
import {
  attachSessionCookie,
  getPermissionsForRole,
  hashPassword,
  issueSessionForUser,
} from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const password = String(body.password || "");

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Vui lòng nhập họ và tên hợp lệ." },
        { status: 400 }
      );
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Địa chỉ email không hợp lệ." },
        { status: 400 }
      );
    }
    if (password.length < 6) {
      return NextResponse.json(
        { ok: false, error: "Mật khẩu phải có ít nhất 6 ký tự." },
        { status: 400 }
      );
    }

    const existing = await findUserByEmail(email);
    if (existing) {
      return NextResponse.json(
        { ok: false, error: "Email này đã được đăng ký. Vui lòng đăng nhập." },
        { status: 409 }
      );
    }

    const user = await createUser({
      email,
      fullName,
      phone,
      passwordHash: hashPassword(password),
      role: "student",
      isActive: true,
    });

    await touchUserLastLogin(user.id);
    const { rawToken, expiresAt } = await issueSessionForUser(user.id, req);

    await writeAuditLog({
      actorUserId: user.id,
      actorEmail: user.email,
      action: "auth.register",
      target: `user:${user.id}`,
      detail: `Đăng ký tài khoản mới (role=${user.role})`,
    });

    const res = NextResponse.json(
      { ok: true, user, permissions: getPermissionsForRole(user.role) },
      { status: 201 }
    );
    attachSessionCookie(res, rawToken, req, expiresAt);
    return res;
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { ok: false, error: "Không thể đăng ký lúc này. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}
