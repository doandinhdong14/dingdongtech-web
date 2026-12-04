"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw, Search, Trash2 } from "lucide-react";
import type {
  NewsletterRecord,
  RegistrationRecord,
  RegistrationStatus,
  SafeUser,
  VibecodeIdeaRecord,
} from "@/lib/db";
import { AdminHeaderBar } from "@/components/AdminHeaderBar";

interface AdminSubmissionsViewProps {
  currentUser: SafeUser | null;
  accessKey?: string;
  storage: string;
  registrations: RegistrationRecord[];
  newsletterSubscriptions: NewsletterRecord[];
  vibecodeIdeas: VibecodeIdeaRecord[];
}

const STATUS_OPTIONS: { value: RegistrationStatus; label: string; cls: string }[] = [
  { value: "new", label: "Mới", cls: "bg-[#D4F638]/40 text-[#0B0F19]" },
  { value: "contacted", label: "Đã liên hệ", cls: "bg-blue-50 text-blue-700" },
  { value: "enrolled", label: "Đã nhập học", cls: "bg-emerald-50 text-emerald-700" },
  { value: "archived", label: "Lưu trữ", cls: "bg-[#F5F6F8] text-[#5E6675]" },
];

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
  currentUser,
  accessKey,
  storage,
  registrations: initialRegs,
  newsletterSubscriptions: initialNews,
  vibecodeIdeas: initialIdeas,
}: AdminSubmissionsViewProps) {
  const router = useRouter();
  const [registrations, setRegistrations] = useState(initialRegs);
  const [newsletterSubscriptions, setNewsletterSubscriptions] = useState(initialNews);
  const [vibecodeIdeas, setVibecodeIdeas] = useState(initialIdeas);

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | RegistrationStatus>("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<number, string>>(() => {
    const map: Record<number, string> = {};
    initialRegs.forEach((r) => {
      map[r.id] = r.assigned_note || "";
    });
    return map;
  });
  const [notice, setNotice] = useState<string | null>(null);

  const canDelete = currentUser?.role === "admin";
  const canUpdate = currentUser?.role === "admin" || currentUser?.role === "staff";
  const keySuffix = accessKey ? `&key=${encodeURIComponent(accessKey)}` : "";

  const filteredRegistrations = useMemo(() => {
    const q = query.trim().toLowerCase();
    return registrations.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.full_name.toLowerCase().includes(q) ||
        r.phone.toLowerCase().includes(q) ||
        r.grade.toLowerCase().includes(q) ||
        r.source_label.toLowerCase().includes(q) ||
        r.goal.toLowerCase().includes(q)
      );
    });
  }, [registrations, query, statusFilter]);

  const totalCount =
    registrations.length + newsletterSubscriptions.length + vibecodeIdeas.length;

  const handleUpdateRegistration = async (
    id: number,
    patch: { status?: RegistrationStatus; assignedNote?: string }
  ) => {
    setBusyId(`reg-${id}`);
    setNotice(null);
    try {
      const res = await fetch(`/api/submissions/registration/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setNotice(data.error || "Không thể cập nhật.");
        return;
      }
      setRegistrations((prev) =>
        prev.map((r) => (r.id === id ? data.registration : r))
      );
      setNotice(`Đã cập nhật hồ sơ #${id}.`);
    } catch {
      setNotice("Lỗi kết nối khi cập nhật hồ sơ.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (
    type: "registrations" | "newsletter" | "vibecode",
    id: number
  ) => {
    if (!canDelete) return;
    setBusyId(`del-${type}-${id}`);
    setNotice(null);
    try {
      const res = await fetch("/api/submissions", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, id }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setNotice(data.error || "Không thể xóa bản ghi.");
        return;
      }
      if (type === "registrations") {
        setRegistrations((prev) => prev.filter((r) => r.id !== id));
      } else if (type === "newsletter") {
        setNewsletterSubscriptions((prev) => prev.filter((r) => r.id !== id));
      } else {
        setVibecodeIdeas((prev) => prev.filter((r) => r.id !== id));
      }
      setNotice(`Đã xóa bản ghi #${id}.`);
    } catch {
      setNotice("Lỗi kết nối khi xóa.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#0B0F19] p-5 sm:p-10">
      <div className="max-w-6xl mx-auto space-y-6">
        <AdminHeaderBar
          currentUser={currentUser}
          storage={storage}
          activeTab="submissions"
          accessKey={accessKey}
          title={`Danh sách toàn bộ thông tin đã điền (${totalCount})`}
          subtitle="Lưu trữ vĩnh viễn trên PostgreSQL (Railway) • Phân quyền cập nhật & xóa theo vai trò."
        />

        {notice && (
          <div className="px-4 py-3 rounded-2xl bg-[#070B14] text-white text-sm flex items-center justify-between">
            <span>{notice}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="text-xs text-[#D4F638] font-bold cursor-pointer"
            >
              Đóng
            </button>
          </div>
        )}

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
              href={`/api/submissions?format=csv&type=registrations${keySuffix}`}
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
              href={`/api/submissions?format=csv&type=newsletter${keySuffix}`}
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
              href={`/api/submissions?format=csv&type=vibecode${keySuffix}`}
              className="mt-4 inline-flex items-center justify-center px-3.5 py-2 rounded-xl bg-[#F5F6F8] hover:bg-[#E6E8EE] text-xs font-bold text-[#0B0F19] transition-colors"
            >
              Tải Excel / CSV
            </a>
          </div>
        </div>

        {/* Table 1: Registrations */}
        <section className="bg-white border border-[#E6E8EE] rounded-2xl p-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">
              1. Danh sách đăng ký tư vấn ({filteredRegistrations.length})
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-4 h-4 text-[#5E6675] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm tên, SĐT, lớp..."
                  className="pl-9 pr-3 py-2 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-xs focus:outline-none focus:bg-white focus:border-[#0B0F19]"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as "all" | RegistrationStatus)
                }
                className="px-3 py-2 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-xs font-semibold"
              >
                <option value="all">Tất cả trạng thái</option>
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => router.refresh()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-xs font-bold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Làm mới</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E6E8EE] text-[#5E6675]">
                  <th className="py-2.5 pr-4">#</th>
                  <th className="py-2.5 pr-4">Thời gian</th>
                  <th className="py-2.5 pr-4">Họ và tên</th>
                  <th className="py-2.5 pr-4">SĐT / Zalo</th>
                  <th className="py-2.5 pr-4">Khối lớp</th>
                  <th className="py-2.5 pr-4">Nguồn quan tâm</th>
                  <th className="py-2.5 pr-4">Mục tiêu</th>
                  <th className="py-2.5 pr-4">Trạng thái &amp; Ghi chú</th>
                  {canDelete && <th className="py-2.5 text-right">Xóa</th>}
                </tr>
              </thead>
              <tbody>
                {filteredRegistrations.map((r) => (
                  <tr key={r.id} className="border-b border-[#E6E8EE]/60 align-top">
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
                    <td className="py-3 pr-4 text-xs">{r.source_label}</td>
                    <td className="py-3 pr-4 text-xs max-w-[200px]">
                      {r.goal || "—"}
                    </td>
                    <td className="py-3 pr-4 min-w-[210px]">
                      {canUpdate ? (
                        <div className="space-y-1.5">
                          <select
                            value={r.status || "new"}
                            disabled={busyId === `reg-${r.id}`}
                            onChange={(e) =>
                              handleUpdateRegistration(r.id, {
                                status: e.target.value as RegistrationStatus,
                              })
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg bg-[#F5F6F8] border border-[#E6E8EE] text-xs font-semibold"
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <div className="flex gap-1">
                            <input
                              type="text"
                              value={noteDrafts[r.id] ?? ""}
                              onChange={(e) =>
                                setNoteDrafts((prev) => ({
                                  ...prev,
                                  [r.id]: e.target.value,
                                }))
                              }
                              placeholder="Ghi chú..."
                              className="flex-1 min-w-0 px-2 py-1 rounded-lg bg-[#F5F6F8] border border-[#E6E8EE] text-xs"
                            />
                            <button
                              type="button"
                              disabled={busyId === `reg-${r.id}`}
                              onClick={() =>
                                handleUpdateRegistration(r.id, {
                                  assignedNote: noteDrafts[r.id] ?? "",
                                })
                              }
                              className="px-2 py-1 rounded-lg bg-[#0B0F19] text-white text-[11px] font-semibold cursor-pointer"
                            >
                              Lưu
                            </button>
                          </div>
                        </div>
                      ) : (
                        <span className="text-xs font-medium">{r.status}</span>
                      )}
                    </td>
                    {canDelete && (
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          disabled={busyId === `del-registrations-${r.id}`}
                          onClick={() => handleDelete("registrations", r.id)}
                          aria-label={`Xóa đăng ký #${r.id}`}
                          className="p-2 rounded-lg text-[#5E6675] hover:text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
                {filteredRegistrations.length === 0 && (
                  <tr>
                    <td
                      colSpan={canDelete ? 9 : 8}
                      className="py-6 text-center text-[#5E6675]"
                    >
                      Chưa có lượt đăng ký tư vấn nào phù hợp bộ lọc.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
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
                <th className="py-2.5 pr-4">Trang</th>
                {canDelete && <th className="py-2.5 text-right">Xóa</th>}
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
                  <td className="py-3 pr-4 text-[#5E6675]">
                    {r.page_path || "/tin-tuc"}
                  </td>
                  {canDelete && (
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        disabled={busyId === `del-newsletter-${r.id}`}
                        onClick={() => handleDelete("newsletter", r.id)}
                        aria-label={`Xóa email #${r.id}`}
                        className="p-2 rounded-lg text-[#5E6675] hover:text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
              {newsletterSubscriptions.length === 0 && (
                <tr>
                  <td
                    colSpan={canDelete ? 5 : 4}
                    className="py-6 text-center text-[#5E6675]"
                  >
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
                <th className="py-2.5 pr-4">Ngôn ngữ</th>
                {canDelete && <th className="py-2.5 text-right">Xóa</th>}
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
                  <td className="py-3 pr-4 text-[#5E6675]">{r.lang}</td>
                  {canDelete && (
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        disabled={busyId === `del-vibecode-${r.id}`}
                        onClick={() => handleDelete("vibecode", r.id)}
                        aria-label={`Xóa ý tưởng #${r.id}`}
                        className="p-2 rounded-lg text-[#5E6675] hover:text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
              {vibecodeIdeas.length === 0 && (
                <tr>
                  <td
                    colSpan={canDelete ? 5 : 4}
                    className="py-6 text-center text-[#5E6675]"
                  >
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
