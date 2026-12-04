import { NextRequest, NextResponse } from "next/server";
import { findUserById, updateUserById, writeAuditLog } from "@/lib/db";
import { hashPassword, requireApiPermission, verifyPassword } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(req: NextRequest) {
  const auth = await requireApiPermission(req, "portal:access");
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const fullName =
      body.fullName !== undefined ? String(body.fullName).trim() : undefined;
    const phone = body.phone !== undefined ? String(body.phone).trim() : undefined;
    const currentPassword = String(body.currentPassword || "");
    const newPassword = String(body.newPassword || "");

    if (fullName !== undefined && fullName.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Họ và tên phải có ít nhất 2 ký tự." },
        { status: 400 }
      );
    }

    let nextPasswordHash: string | undefined;
    if (newPassword) {
      if (newPassword.length < 6) {
        return NextResponse.json(
          { ok: false, error: "Mật khẩu mới phải có ít nhất 6 ký tự." },
          { status: 400 }
        );
      }
      const currentRecord = await findUserById(auth.user.id);
      if (!currentRecord || !verifyPassword(currentPassword, currentRecord.password_hash)) {
        return NextResponse.json(
          { ok: false, error: "Mật khẩu hiện tại chưa chính xác." },
          { status: 400 }
        );
      }
      nextPasswordHash = hashPassword(newPassword);
    }

    const updated = await updateUserById(auth.user.id, {
      fullName,
      phone,
      passwordHash: nextPasswordHash,
    });

    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy tài khoản." },
        { status: 404 }
      );
    }

    await writeAuditLog({
      actorUserId: updated.id,
      actorEmail: updated.email,
      action: nextPasswordHash ? "profile.password_changed" : "profile.updated",
      target: `user:${updated.id}`,
      detail: nextPasswordHash ? "Đổi mật khẩu tài khoản" : "Cập nhật thông tin cá nhân",
    });

    return NextResponse.json({ ok: true, user: updated }, { status: 200 });
  } catch (error) {
    console.error("Update profile error:", error);
    return NextResponse.json(
      { ok: false, error: "Không thể cập nhật hồ sơ lúc này." },
      { status: 500 }
    );
  }
}
