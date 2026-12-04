import { NextRequest, NextResponse } from "next/server";
import {
  deleteSubmissionRecord,
  getAllSubmissions,
  writeAuditLog,
} from "@/lib/db";
import {
  getCurrentUserFromRequest,
  hasPermission,
  requireApiPermission,
} from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function csvEscape(val: unknown): string {
  const s = String(val ?? "");
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function toCsv(headers: string[], rows: unknown[][]): string {
  const lines = [
    headers.map(csvEscape).join(","),
    ...rows.map((r) => r.map(csvEscape).join(",")),
  ];
  return "\uFEFF" + lines.join("\r\n");
}

export async function GET(req: NextRequest) {
  const user = await getCurrentUserFromRequest(req);
  const expectedKey = (process.env.ADMIN_ACCESS_KEY || "").trim();
  const providedKey = (
    req.headers.get("x-admin-key") ||
    req.nextUrl.searchParams.get("key") ||
    ""
  ).trim();
  const hasValidKey = Boolean(expectedKey && providedKey && providedKey === expectedKey);

  if (!user && !hasValidKey) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng đăng nhập để truy cập dữ liệu." },
      { status: 401 }
    );
  }

  if (user && !hasPermission(user.role, "submissions:read") && !hasValidKey) {
    return NextResponse.json(
      { ok: false, error: "Bạn không có quyền xem dữ liệu quản trị." },
      { status: 403 }
    );
  }

  try {
    const data = await getAllSubmissions();
    const format = req.nextUrl.searchParams.get("format");
    const type = req.nextUrl.searchParams.get("type") || "registrations";

    if (format === "csv") {
      let csv = "";
      let filename = "submissions.csv";

      if (type === "newsletter") {
        filename = "dingdongtech-newsletter.csv";
        csv = toCsv(
          ["ID", "Email", "Trang", "IP", "Thời gian"],
          data.newsletter_subscriptions.map((r) => [
            r.id,
            r.email,
            r.page_path,
            r.ip_address,
            r.created_at,
          ])
        );
      } else if (type === "vibecode") {
        filename = "dingdongtech-vibecode-ideas.csv";
        csv = toCsv(
          ["ID", "Ý tưởng", "Ngôn ngữ", "Trang", "IP", "Thời gian"],
          data.vibecode_ideas.map((r) => [
            r.id,
            r.idea,
            r.lang,
            r.page_path,
            r.ip_address,
            r.created_at,
          ])
        );
      } else {
        filename = "dingdongtech-registrations.csv";
        csv = toCsv(
          [
            "ID",
            "Họ và tên",
            "SĐT / Zalo",
            "Khối lớp",
            "Trạng thái",
            "Ghi chú cố vấn",
            "Mục tiêu",
            "Nguồn quan tâm",
            "Trang",
            "IP",
            "Thời gian",
          ],
          data.registrations.map((r) => [
            r.id,
            r.full_name,
            r.phone,
            r.grade,
            r.status,
            r.assigned_note,
            r.goal,
            r.source_label,
            r.page_path,
            r.ip_address,
            r.created_at,
          ])
        );
      }

      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="${filename}"`,
        },
      });
    }

    return NextResponse.json({ ok: true, ...data }, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch submissions:", error);
    return NextResponse.json(
      { ok: false, error: "Không thể tải danh sách dữ liệu." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await requireApiPermission(req, "submissions:delete");
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const type = String(body.type || "") as "registrations" | "newsletter" | "vibecode";
    const id = Number(body.id);

    if (
      (type !== "registrations" && type !== "newsletter" && type !== "vibecode") ||
      !Number.isInteger(id) ||
      id <= 0
    ) {
      return NextResponse.json(
        { ok: false, error: "Dữ liệu cần xóa không hợp lệ." },
        { status: 400 }
      );
    }

    const deleted = await deleteSubmissionRecord(type, id);
    if (!deleted) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy bản ghi." },
        { status: 404 }
      );
    }

    await writeAuditLog({
      actorUserId: auth.user.id,
      actorEmail: auth.user.email,
      action: "submissions.deleted",
      target: `${type}:${id}`,
      detail: `Xóa bản ghi ${type} #${id}`,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("Delete submission error:", error);
    return NextResponse.json(
      { ok: false, error: "Không thể xóa bản ghi lúc này." },
      { status: 500 }
    );
  }
}
