import { NextRequest, NextResponse } from "next/server";
import {
  countAdmins,
  createUser,
  findUserByEmail,
  touchUserLastLogin,
  updateUserById,
  writeAuditLog,
} from "@/lib/db";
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
    const adminCount = await countAdmins();
    if (adminCount > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Hệ thống đã có tài khoản Quản trị viên. Không thể khởi tạo lại.",
        },
        { status: 403 }
      );
    }

    const body = await req.json();
    const expectedKey = (process.env.ADMIN_ACCESS_KEY || "").trim();
    const setupKey = String(body.setupKey || "").trim();
    if (expectedKey && setupKey !== expectedKey) {
      return NextResponse.json(
        { ok: false, error: "Mã thiết lập quản trị (ADMIN_ACCESS_KEY) chưa chính xác." },
        { status: 403 }
      );
    }

    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const password = String(body.password || "");

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Vui lòng nhập họ và tên quản trị viên." },
        { status: 400 }
      );
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Email không hợp lệ." },
        { status: 400 }
      );
    }
    if (password.length < 8) {
      return NextResponse.json(
        { ok: false, error: "Mật khẩu quản trị viên phải có ít nhất 8 ký tự." },
        { status: 400 }
      );
    }

    const existing = await findUserByEmail(email);
    let adminUser;
    if (existing) {
      adminUser = await updateUserById(existing.id, {
        fullName,
        phone,
        passwordHash: hashPassword(password),
        role: "admin",
        isActive: true,
      });
    } else {
      adminUser = await createUser({
        email,
        fullName,
        phone,
        passwordHash: hashPassword(password),
        role: "admin",
        isActive: true,
      });
    }

    if (!adminUser) {
      throw new Error("Could not create admin user");
    }

    await touchUserLastLogin(adminUser.id);
    const { rawToken, expiresAt } = await issueSessionForUser(adminUser.id, req);

    await writeAuditLog({
      actorUserId: adminUser.id,
      actorEmail: adminUser.email,
      action: "auth.setup_admin",
      target: `user:${adminUser.id}`,
      detail: "Khởi tạo tài khoản Quản trị viên đầu tiên",
    });

    const res = NextResponse.json(
      {
        ok: true,
        user: adminUser,
        permissions: getPermissionsForRole(adminUser.role),
      },
      { status: 201 }
    );
    attachSessionCookie(res, rawToken, req, expiresAt);
    return res;
  } catch (error) {
    console.error("Setup admin error:", error);
    return NextResponse.json(
      { ok: false, error: "Không thể khởi tạo tài khoản quản trị." },
      { status: 500 }
    );
  }
}
