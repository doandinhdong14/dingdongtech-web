import React from "react";
import {
  NewsletterRecord,
  RegistrationRecord,
  VibecodeIdeaRecord,
} from "@/lib/db";

interface AdminSubmissionsViewProps {
  accessKey: string;
  storage: string;
  registrations: RegistrationRecord[];
  newsletterSubscriptions: NewsletterRecord[];
  vibecodeIdeas: VibecodeIdeaRecord[];
}

function formatTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString("vi-VN", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour12: false,
    });
  } catch {
    return iso;
  }
}

export function AdminSubmissionsView({
  accessKey,
  storage,
  registrations,
  newsletterSubscriptions,
  vibecodeIdeas,
}: AdminSubmissionsViewProps) {
  const encodedKey = encodeURIComponent(accessKey);
  const totalCount =
    registrations.length + newsletterSubscriptions.length + vibecodeIdeas.length;

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#0B0F19] p-5 sm:p-10">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-[#070B14] text-white rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4F638] text-[#0B0F19] text-xs font-bold uppercase tracking-wider">
              DingDongTech • Quản lý dữ liệu form
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold mt-3">
              Danh sách toàn bộ thông tin đã điền ({totalCount})
            </h1>
            <p className="text-sm text-white/70 mt-1">
              Lưu trữ vĩnh viễn trên{" "}
              <span className="font-mono text-[#D4F638]">
                {storage === "postgres" ? "PostgreSQL (Railway)" : "Local JSON"}
              </span>{" "}
              • Cập nhật tức thì theo thời gian thực.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`/quan-tri/${encodedKey}`}
              className="px-4 py-2.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-sm font-bold transition-colors"
            >
              Làm mới dữ liệu
            </a>
            <a
              href="/"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
            >
              Về trang chủ
            </a>
          </div>
        </div>

        {/* Summary Cards + CSV Export */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-[#E6E8EE] rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono uppercase text-[#5E6675]">
                1. Đăng ký tư vấn
              </p>
              <p className="text-3xl font-bold mt-1">{registrations.length}</p>
            </div>
            <a
              href={`/api/submissions?format=csv&type=registrations&key=${encodedKey}`}
              className="mt-4 inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-[#F5F6F8] hover:bg-[#E6E8EE] text-xs font-bold text-[#0B0F19] transition-colors"
            >
              Tải Excel / CSV
            </a>
          </div>

          <div className="bg-white border border-[#E6E8EE] rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono uppercase text-[#5E6675]">
                2. Email đăng ký bản tin
              </p>
              <p className="text-3xl font-bold mt-1">
                {newsletterSubscriptions.length}
              </p>
            </div>
            <a
              href={`/api/submissions?format=csv&type=newsletter&key=${encodedKey}`}
              className="mt-4 inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-[#F5F6F8] hover:bg-[#E6E8EE] text-xs font-bold text-[#0B0F19] transition-colors"
            >
              Tải Excel / CSV
            </a>
          </div>

          <div className="bg-white border border-[#E6E8EE] rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono uppercase text-[#5E6675]">
                3. Ý tưởng Vibecode Lab
              </p>
              <p className="text-3xl font-bold mt-1">{vibecodeIdeas.length}</p>
            </div>
            <a
              href={`/api/submissions?format=csv&type=vibecode&key=${encodedKey}`}
              className="mt-4 inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-[#F5F6F8] hover:bg-[#E6E8EE] text-xs font-bold text-[#0B0F19] transition-colors"
            >
              Tải Excel / CSV
            </a>
          </div>
        </div>

        {/* Table 1: Registrations */}
        <section className="bg-white border border-[#E6E8EE] rounded-2xl p-6 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">
            1. Danh sách đăng ký tư vấn ({registrations.length})
          </h2>
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E6E8EE] text-[#5E6675]">
                <th className="py-2.5 pr-4">#</th>
                <th className="py-2.5 pr-4">Thời gian</th>
                <th className="py-2.5 pr-4">Họ và tên</th>
                <th className="py-2.5 pr-4">SĐT / Zalo</th>
                <th className="py-2.5 pr-4">Khối lớp</th>
                <th className="py-2.5 pr-4">Nguồn quan tâm</th>
                <th className="py-2.5">Mục tiêu</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((r) => (
                <tr key={r.id} className="border-b border-[#E6E8EE]/60">
                  <td className="py-3 pr-4 font-mono text-xs text-[#5E6675]">
                    {r.id}
                  </td>
                  <td className="py-3 pr-4 whitespace-nowrap text-xs text-[#5E6675]">
                    {formatTime(r.created_at)}
                  </td>
                  <td className="py-3 pr-4 font-semibold">{r.full_name}</td>
                  <td className="py-3 pr-4 font-mono font-semibold text-[#0B0F19]">
                    {r.phone}
                  </td>
                  <td className="py-3 pr-4">{r.grade}</td>
                  <td className="py-3 pr-4">{r.source_label}</td>
                  <td className="py-3">{r.goal || "—"}</td>
                </tr>
              ))}
              {registrations.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-[#5E6675]">
                    Chưa có lượt đăng ký tư vấn nào. Khi có người điền form trên
                    website, thông tin sẽ tự động xuất hiện ngay tại đây.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>

        {/* Table 2: Newsletter */}
        <section className="bg-white border border-[#E6E8EE] rounded-2xl p-6 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">
            2. Email đăng ký bản tin ({newsletterSubscriptions.length})
          </h2>
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E6E8EE] text-[#5E6675]">
                <th className="py-2.5 pr-4">#</th>
                <th className="py-2.5 pr-4">Thời gian</th>
                <th className="py-2.5 pr-4">Email</th>
                <th className="py-2.5">Trang</th>
              </tr>
            </thead>
            <tbody>
              {newsletterSubscriptions.map((r) => (
                <tr key={r.id} className="border-b border-[#E6E8EE]/60">
                  <td className="py-3 pr-4 font-mono text-xs text-[#5E6675]">
                    {r.id}
                  </td>
                  <td className="py-3 pr-4 whitespace-nowrap text-xs text-[#5E6675]">
                    {formatTime(r.created_at)}
                  </td>
                  <td className="py-3 pr-4 font-medium">{r.email}</td>
                  <td className="py-3 text-[#5E6675]">{r.page_path || "/tin-tuc"}</td>
                </tr>
              ))}
              {newsletterSubscriptions.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-[#5E6675]">
                    Chưa có email đăng ký bản tin nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>

        {/* Table 3: Vibecode Ideas */}
        <section className="bg-white border border-[#E6E8EE] rounded-2xl p-6 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">
            3. Ý tưởng nhập vào Vibecode Lab ({vibecodeIdeas.length})
          </h2>
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E6E8EE] text-[#5E6675]">
                <th className="py-2.5 pr-4">#</th>
                <th className="py-2.5 pr-4">Thời gian</th>
                <th className="py-2.5 pr-4">Ý tưởng</th>
                <th className="py-2.5">Ngôn ngữ</th>
              </tr>
            </thead>
            <tbody>
              {vibecodeIdeas.map((r) => (
                <tr key={r.id} className="border-b border-[#E6E8EE]/60">
                  <td className="py-3 pr-4 font-mono text-xs text-[#5E6675]">
                    {r.id}
                  </td>
                  <td className="py-3 pr-4 whitespace-nowrap text-xs text-[#5E6675]">
                    {formatTime(r.created_at)}
                  </td>
                  <td className="py-3 pr-4">{r.idea}</td>
                  <td className="py-3 text-[#5E6675]">{r.lang}</td>
                </tr>
              ))}
              {vibecodeIdeas.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-[#5E6675]">
                    Chưa có ý tưởng nào được nhập.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
