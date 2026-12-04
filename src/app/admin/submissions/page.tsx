import React from "react";
import { getAllSubmissions } from "@/lib/db";
import { AdminSubmissionsView } from "@/components/AdminSubmissionsView";

export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: Promise<{ key?: string }>;
}

export default async function AdminSubmissionsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const providedKey = (params.key || "").trim();
  const expectedKey = (process.env.ADMIN_ACCESS_KEY || "").trim();
  const authorized = !expectedKey || providedKey === expectedKey;

  if (!authorized) {
    return (
      <div className="min-h-screen bg-[#F5F6F8] text-[#0B0F19] flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white border border-[#E6E8EE] rounded-2xl p-7 shadow-sm">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#D4F638] text-[#0B0F19] text-xs font-bold uppercase tracking-wider">
            DingDongTech Admin
          </span>
          <h1 className="text-xl font-bold mt-3">Xem danh sách dữ liệu form</h1>
          <p className="text-sm text-[#5E6675] mt-1">
            Nhập mã truy cập để mở toàn bộ danh sách đăng ký tư vấn, email bản tin và ý tưởng Vibecode Lab.
          </p>

          {providedKey && (
            <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              Mã truy cập chưa chính xác. Vui lòng kiểm tra lại.
            </div>
          )}

          <form method="GET" action="/admin/submissions" className="mt-5 space-y-3">
            <input
              type="password"
              name="key"
              required
              placeholder="Nhập mã truy cập..."
              className="w-full px-4 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-sm text-[#0B0F19] focus:outline-none focus:bg-white focus:border-[#0B0F19]"
            />
            <button
              type="submit"
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0F19] hover:bg-[#0B0F19]/90 text-white text-sm font-semibold cursor-pointer"
            >
              Mở danh sách dữ liệu
            </button>
          </form>
        </div>
      </div>
    );
  }

  const data = await getAllSubmissions();

  return (
    <AdminSubmissionsView
      accessKey={providedKey}
      storage={data.storage}
      registrations={data.registrations}
      newsletterSubscriptions={data.newsletter_subscriptions}
      vibecodeIdeas={data.vibecode_ideas}
    />
  );
}
