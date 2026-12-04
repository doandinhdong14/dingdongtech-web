import { NextRequest, NextResponse } from "next/server";
import {
  createUser,
  findUserByEmail,
  isPostgresConfigured,
  listAllUsers,
  listAuditLogs,
  writeAuditLog,
} from "@/lib/db";
import { hashPassword, isValidRole, requireApiPermission } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function GET(req: NextRequest) {
  const auth = await requireApiPermission(req, "users:read");
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const [users, auditLogs] = await Promise.all([listAllUsers(), listAuditLogs(50)]);
    return NextResponse.json(
      {
        ok: true,
        storage: isPostgresConfigured() ? "postgres" : "local",
        users,
        auditLogs,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Admin list users error:", error);
    return NextResponse.json(
      { ok: false, error: "Không thể tải danh sách người dùng." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireApiPermission(req, "users:manage");
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const password = String(body.password || "");
    const role = String(body.role || "student").trim();

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Vui lòng nhập họ và tên hợp lệ." },
        { status: 400 }
      );
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Email không hợp lệ." },
        { status: 400 }
      );
    }
    if (password.length < 6) {
      return NextResponse.json(
        { ok: false, error: "Mật khẩu phải có ít nhất 6 ký tự." },
        { status: 400 }
      );
    }
    if (!isValidRole(role)) {
      return NextResponse.json(
        { ok: false, error: "Vai trò không hợp lệ." },
        { status: 400 }
      );
    }

    const existing = await findUserByEmail(email);
    if (existing) {
      return NextResponse.json(
        { ok: false, error: "Email này đã tồn tại trong hệ thống." },
        { status: 409 }
      );
    }

    const created = await createUser({
      email,
      fullName,
      phone,
      passwordHash: hashPassword(password),
      role,
      isActive: true,
    });

    await writeAuditLog({
      actorUserId: auth.user.id,
      actorEmail: auth.user.email,
      action: "admin.user_created",
      target: `user:${created.id}`,
      detail: `Tạo tài khoản ${created.email} với vai trò ${created.role}`,
    });

    return NextResponse.json({ ok: true, user: created }, { status: 201 });
  } catch (error) {
    console.error("Admin create user error:", error);
    return NextResponse.json(
      { ok: false, error: "Không thể tạo tài khoản lúc này." },
      { status: 500 }
    );
  }
}
