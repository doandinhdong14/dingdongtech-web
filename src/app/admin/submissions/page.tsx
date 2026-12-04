"use client";

import React, { useEffect, useState } from "react";

interface RegistrationRow {
  id: number;
  full_name: string;
  phone: string;
  grade: string;
  goal: string;
  source_label: string;
  page_path: string;
  created_at: string;
}

interface NewsletterRow {
  id: number;
  email: string;
  page_path: string;
  created_at: string;
}

interface VibecodeRow {
  id: number;
  idea: string;
  lang: string;
  page_path: string;
  created_at: string;
}

interface Payload {
  storage: string;
  registrations: RegistrationRow[];
  newsletter_subscriptions: NewsletterRow[];
  vibecode_ideas: VibecodeRow[];
}

export default function AdminSubmissionsPage() {
  const [key, setKey] = useState("");
  const [data, setData] = useState<Payload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const loadData = async (accessKey: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/submissions", {
        headers: { "x-admin-key": accessKey.trim() },
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Sai khóa truy cập.");
        setData(null);
      } else {
        setData(json);
      }
    } catch {
      setError("Lỗi kết nối máy chủ.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlKey = params.get("key");
    if (urlKey) {
      setKey(urlKey);
      loadData(urlKey);
    }
  }, []);

  const fmt = (iso: string) => {
    try {
      return new Date(iso).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
    } catch {
      return iso;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#0B0F19] p-6 sm:p-10">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="bg-white border border-[#E6E8EE] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">DingDongTech — Dữ liệu người dùng đã điền</h1>
            <p className="text-sm text-[#5E6675] mt-1">
              Lưu trữ vĩnh viễn toàn bộ đăng ký tư vấn, email bản tin và ý tưởng Vibecode Lab.
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              loadData(key);
            }}
            className="flex gap-2"
          >
            <input
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="Nhập mã truy cập..."
              className="px-3.5 py-2 rounded-xl border border-[#E6E8EE] text-sm bg-[#F5F6F8]"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-[#0B0F19] text-white text-sm font-semibold cursor-pointer"
            >
              {loading ? "Đang tải..." : "Xem dữ liệu"}
            </button>
          </form>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        {data && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white border border-[#E6E8EE] rounded-2xl p-5">
                <p className="text-xs font-mono uppercase text-[#5E6675]">Đăng ký tư vấn</p>
                <p className="text-3xl font-bold mt-1">{data.registrations.length}</p>
                <a
                  href={`/api/submissions?format=csv&type=registrations&key=${encodeURIComponent(key)}`}
                  className="inline-block mt-3 text-xs font-semibold text-[#0B0F19] underline"
                >
                  Tải CSV (Excel)
                </a>
              </div>
              <div className="bg-white border border-[#E6E8EE] rounded-2xl p-5">
                <p className="text-xs font-mono uppercase text-[#5E6675]">Đăng ký bản tin (Email)</p>
                <p className="text-3xl font-bold mt-1">{data.newsletter_subscriptions.length}</p>
                <a
                  href={`/api/submissions?format=csv&type=newsletter&key=${encodeURIComponent(key)}`}
                  className="inline-block mt-3 text-xs font-semibold text-[#0B0F19] underline"
                >
                  Tải CSV (Excel)
                </a>
              </div>
              <div className="bg-white border border-[#E6E8EE] rounded-2xl p-5">
                <p className="text-xs font-mono uppercase text-[#5E6675]">Ý tưởng Vibecode Lab</p>
                <p className="text-3xl font-bold mt-1">{data.vibecode_ideas.length}</p>
                <a
                  href={`/api/submissions?format=csv&type=vibecode&key=${encodeURIComponent(key)}`}
                  className="inline-block mt-3 text-xs font-semibold text-[#0B0F19] underline"
                >
                  Tải CSV (Excel)
                </a>
              </div>
            </div>

            <section className="bg-white border border-[#E6E8EE] rounded-2xl p-6 overflow-x-auto">
              <h2 className="text-lg font-semibold mb-4">1. Danh sách đăng ký tư vấn ({data.registrations.length})</h2>
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E6E8EE] text-[#5E6675]">
                    <th className="py-2 pr-4">Thời gian</th>
                    <th className="py-2 pr-4">Họ và tên</th>
                    <th className="py-2 pr-4">SĐT / Zalo</th>
                    <th className="py-2 pr-4">Khối lớp</th>
                    <th className="py-2 pr-4">Nguồn quan tâm</th>
                    <th className="py-2">Mục tiêu</th>
                  </tr>
                </thead>
                <tbody>
                  {data.registrations.map((r) => (
                    <tr key={r.id} className="border-b border-[#E6E8EE]/60">
                      <td className="py-2.5 pr-4 whitespace-nowrap text-xs text-[#5E6675]">{fmt(r.created_at)}</td>
                      <td className="py-2.5 pr-4 font-semibold">{r.full_name}</td>
                      <td className="py-2.5 pr-4 font-mono">{r.phone}</td>
                      <td className="py-2.5 pr-4">{r.grade}</td>
                      <td className="py-2.5 pr-4">{r.source_label}</td>
                      <td className="py-2.5">{r.goal}</td>
                    </tr>
                  ))}
                  {data.registrations.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-4 text-[#5E6675]">Chưa có dữ liệu.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </section>

            <section className="bg-white border border-[#E6E8EE] rounded-2xl p-6 overflow-x-auto">
              <h2 className="text-lg font-semibold mb-4">2. Email đăng ký bản tin ({data.newsletter_subscriptions.length})</h2>
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E6E8EE] text-[#5E6675]">
                    <th className="py-2 pr-4">Thời gian</th>
                    <th className="py-2 pr-4">Email</th>
                    <th className="py-2">Trang</th>
                  </tr>
                </thead>
                <tbody>
                  {data.newsletter_subscriptions.map((r) => (
                    <tr key={r.id} className="border-b border-[#E6E8EE]/60">
                      <td className="py-2.5 pr-4 whitespace-nowrap text-xs text-[#5E6675]">{fmt(r.created_at)}</td>
                      <td className="py-2.5 pr-4 font-medium">{r.email}</td>
                      <td className="py-2.5 text-[#5E6675]">{r.page_path}</td>
                    </tr>
                  ))}
                  {data.newsletter_subscriptions.length === 0 && (
                    <tr>
                      <td colSpan={3} className="py-4 text-[#5E6675]">Chưa có dữ liệu.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </section>

            <section className="bg-white border border-[#E6E8EE] rounded-2xl p-6 overflow-x-auto">
              <h2 className="text-lg font-semibold mb-4">3. Ý tưởng nhập vào Vibecode Lab ({data.vibecode_ideas.length})</h2>
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E6E8EE] text-[#5E6675]">
                    <th className="py-2 pr-4">Thời gian</th>
                    <th className="py-2 pr-4">Ý tưởng</th>
                    <th className="py-2">Ngôn ngữ</th>
                  </tr>
                </thead>
                <tbody>
                  {data.vibecode_ideas.map((r) => (
                    <tr key={r.id} className="border-b border-[#E6E8EE]/60">
                      <td className="py-2.5 pr-4 whitespace-nowrap text-xs text-[#5E6675]">{fmt(r.created_at)}</td>
                      <td className="py-2.5 pr-4">{r.idea}</td>
                      <td className="py-2.5 text-[#5E6675]">{r.lang}</td>
                    </tr>
                  ))}
                  {data.vibecode_ideas.length === 0 && (
                    <tr>
                      <td colSpan={3} className="py-4 text-[#5E6675]">Chưa có dữ liệu.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
