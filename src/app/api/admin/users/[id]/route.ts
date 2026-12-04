import { NextRequest, NextResponse } from "next/server";
import {
  countAdmins,
  deleteAllSessionsForUser,
  deleteUserById,
  findUserById,
  updateUserById,
  writeAuditLog,
} from "@/lib/db";
import { hashPassword, isValidRole, requireApiPermission } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(req: NextRequest, context: RouteContext) {
  const auth = await requireApiPermission(req, "users:manage");
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { id } = await context.params;
    const userId = Number(id);
    if (!Number.isInteger(userId) || userId <= 0) {
      return NextResponse.json({ ok: false, error: "ID không hợp lệ." }, { status: 400 });
    }

    const target = await findUserById(userId);
    if (!target) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy người dùng." },
        { status: 404 }
      );
    }

    const body = await req.json();
    const nextRole = body.role !== undefined ? String(body.role).trim() : undefined;
    const nextIsActive =
      body.isActive !== undefined ? Boolean(body.isActive) : undefined;
    const nextFullName =
      body.fullName !== undefined ? String(body.fullName).trim() : undefined;
    const nextPhone =
      body.phone !== undefined ? String(body.phone).trim() : undefined;
    const nextPassword =
      body.newPassword !== undefined ? String(body.newPassword) : undefined;

    if (nextRole !== undefined && !isValidRole(nextRole)) {
      return NextResponse.json(
        { ok: false, error: "Vai trò phân quyền không hợp lệ." },
        { status: 400 }
      );
    }

    if (nextPassword !== undefined && nextPassword.length > 0 && nextPassword.length < 6) {
      return NextResponse.json(
        { ok: false, error: "Mật khẩu mới phải có ít nhất 6 ký tự." },
        { status: 400 }
      );
    }

    // Prevent locking out or demoting self / last admin
    if (userId === auth.user.id) {
      if (nextIsActive === false) {
        return NextResponse.json(
          { ok: false, error: "Bạn không thể tự khóa chính tài khoản của mình." },
          { status: 400 }
        );
      }
      if (nextRole && nextRole !== "admin") {
        return NextResponse.json(
          { ok: false, error: "Bạn không thể tự hạ quyền Quản trị viên của chính mình." },
          { status: 400 }
        );
      }
    }

    if (target.role === "admin" && ((nextRole && nextRole !== "admin") || nextIsActive === false)) {
      const adminCount = await countAdmins();
      if (adminCount <= 1) {
        return NextResponse.json(
          {
            ok: false,
            error: "Hệ thống phải có ít nhất một Quản trị viên đang hoạt động.",
          },
          { status: 400 }
        );
      }
    }

    const updated = await updateUserById(userId, {
      fullName: nextFullName,
      phone: nextPhone,
      role: nextRole,
      isActive: nextIsActive,
      passwordHash:
        nextPassword && nextPassword.length >= 6
          ? hashPassword(nextPassword)
          : undefined,
    });

    if (nextIsActive === false) {
      await deleteAllSessionsForUser(userId);
    }

    await writeAuditLog({
      actorUserId: auth.user.id,
      actorEmail: auth.user.email,
      action: "admin.user_updated",
      target: `user:${userId} (${target.email})`,
      detail: [
        nextRole ? `role=${nextRole}` : null,
        nextIsActive !== undefined ? `active=${nextIsActive}` : null,
        nextPassword ? "password_reset" : null,
      ]
        .filter(Boolean)
        .join(", "),
    });

    return NextResponse.json({ ok: true, user: updated }, { status: 200 });
  } catch (error) {
    console.error("Admin update user error:", error);
    return NextResponse.json(
      { ok: false, error: "Không thể cập nhật tài khoản." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  const auth = await requireApiPermission(req, "users:manage");
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { id } = await context.params;
    const userId = Number(id);
    if (!Number.isInteger(userId) || userId <= 0) {
      return NextResponse.json({ ok: false, error: "ID không hợp lệ." }, { status: 400 });
    }

    if (userId === auth.user.id) {
      return NextResponse.json(
        { ok: false, error: "Bạn không thể tự xóa chính tài khoản đang đăng nhập." },
        { status: 400 }
      );
    }

    const target = await findUserById(userId);
    if (!target) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy người dùng." },
        { status: 404 }
      );
    }

    if (target.role === "admin") {
      const adminCount = await countAdmins();
      if (adminCount <= 1) {
        return NextResponse.json(
          { ok: false, error: "Không thể xóa Quản trị viên duy nhất còn lại." },
          { status: 400 }
        );
      }
    }

    await deleteUserById(userId);

    await writeAuditLog({
      actorUserId: auth.user.id,
      actorEmail: auth.user.email,
      action: "admin.user_deleted",
      target: `user:${userId}`,
      detail: `Đã xóa tài khoản ${target.email}`,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("Admin delete user error:", error);
    return NextResponse.json(
      { ok: false, error: "Không thể xóa người dùng." },
      { status: 500 }
    );
  }
}
