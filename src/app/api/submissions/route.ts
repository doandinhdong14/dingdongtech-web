import { NextRequest, NextResponse } from "next/server";
import { getAllSubmissions } from "@/lib/db";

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
  const expectedKey = process.env.ADMIN_ACCESS_KEY;
  if (expectedKey) {
    const providedKey =
      req.headers.get("x-admin-key") || req.nextUrl.searchParams.get("key") || "";
    if (providedKey !== expectedKey) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }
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
          ["ID", "Họ và tên", "SĐT / Zalo", "Khối lớp", "Mục tiêu", "Nguồn quan tâm", "Trang", "IP", "Thời gian"],
          data.registrations.map((r) => [
            r.id,
            r.full_name,
            r.phone,
            r.grade,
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
