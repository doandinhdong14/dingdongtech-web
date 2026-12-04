import { NextRequest, NextResponse } from "next/server";
import {
  RegistrationStatus,
  updateRegistrationStatus,
  writeAuditLog,
} from "@/lib/db";
import { requireApiPermission } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const VALID_STATUSES: RegistrationStatus[] = [
  "new",
  "contacted",
  "enrolled",
  "archived",
];

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(req: NextRequest, context: RouteContext) {
  const auth = await requireApiPermission(req, "submissions:update");
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { id } = await context.params;
    const regId = Number(id);
    if (!Number.isInteger(regId) || regId <= 0) {
      return NextResponse.json({ ok: false, error: "ID không hợp lệ." }, { status: 400 });
    }

    const body = await req.json();
    const status =
      body.status !== undefined ? (String(body.status) as RegistrationStatus) : undefined;
    const assignedNote =
      body.assignedNote !== undefined ? String(body.assignedNote) : undefined;

    if (status !== undefined && !VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { ok: false, error: "Trạng thái không hợp lệ." },
        { status: 400 }
      );
    }

    const updated = await updateRegistrationStatus(regId, { status, assignedNote });
    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy hồ sơ đăng ký." },
        { status: 404 }
      );
    }

    await writeAuditLog({
      actorUserId: auth.user.id,
      actorEmail: auth.user.email,
      action: "registration.updated",
      target: `registration:${regId}`,
      detail: `status=${updated.status}`,
    });

    return NextResponse.json({ ok: true, registration: updated }, { status: 200 });
  } catch (error) {
    console.error("Update registration error:", error);
    return NextResponse.json(
      { ok: false, error: "Không thể cập nhật trạng thái hồ sơ." },
      { status: 500 }
    );
  }
}
