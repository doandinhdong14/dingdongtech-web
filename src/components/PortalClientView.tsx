"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Database,
  KeyRound,
  LogOut,
  Shield,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import type { RegistrationRecord, SafeUser, VibecodeIdeaRecord } from "@/lib/db";
import {
  PERMISSION_DESCRIPTIONS,
  Permission,
  ROLE_LABELS,
} from "@/lib/rbac";
import { SiteShell } from "@/components/SiteShell";
import { useAuth } from "@/components/AuthProvider";

interface PortalClientViewProps {
  initialUser: SafeUser;
  permissions: Permission[];
  storage: "postgres" | "local";
  registrations: RegistrationRecord[];
  vibecodeIdeas: VibecodeIdeaRecord[];
}

const STATUS_BADGES: Record<string, { label: string; cls: string }> = {
  new: { label: "Mới tiếp nhận", cls: "bg-[#D4F638]/40 text-[#0B0F19]" },
  contacted: { label: "Đã liên hệ", cls: "bg-blue-50 text-blue-700 border border-blue-200" },
  enrolled: { label: "Đã nhập học", cls: "bg-emerald-50 text-emerald-700 border border-emerald-200" },
  archived: { label: "Lưu trữ", cls: "bg-[#F5F6F8] text-[#5E6675]" },
};

function formatTime(iso: string | null): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString("vi-VN", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour12: false,
    });
  } catch {
    return iso;
  }
}

export function PortalClientView({
  initialUser,
  permissions,
  storage,
  registrations,
  vibecodeIdeas,
}: PortalClientViewProps) {
  const router = useRouter();
  const { setAuthSession, logout } = useAuth();

  const [user, setUser] = useState<SafeUser>(initialUser);
  const [fullName, setFullName] = useState(initialUser.full_name);
  const [phone, setPhone] = useState(initialUser.phone);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  const canReadSubmissions = permissions.includes("submissions:read");
  const canManageUsers = permissions.includes("users:manage");

  const handleSaveProfile = async (
    e: React.FormEvent,
    showToast: (msg: string) => void
  ) => {
    e.preventDefault();
    if (savingProfile) return;
    setSavingProfile(true);
    try {
      const res = await fetch("/api/auth/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          currentPassword: newPassword ? currentPassword : "",
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showToast(data.error || "Không thể cập nhật hồ sơ.");
        return;
      }
      setUser(data.user);
      setAuthSession(data.user, permissions);
      setCurrentPassword("");
      setNewPassword("");
      showToast("Đã cập nhật thông tin tài khoản.");
      router.refresh();
    } catch {
      showToast("Lỗi kết nối khi cập nhật hồ sơ.");
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <SiteShell>
      {({ showToast, openRegister }) => (
        <section className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-[#F5F6F8] min-h-screen">
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Top Banner */}
            <div className="bg-[#070B14] text-white rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4F638] text-[#0B0F19] text-xs font-bold uppercase tracking-wider">
                    <UserCheck className="w-3.5 h-3.5" />
                    {ROLE_LABELS[user.role]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white/85 text-xs font-mono">
                    <Database className="w-3.5 h-3.5 text-[#D4F638]" />
                    {storage === "postgres" ? "PostgreSQL (Railway)" : "Local JSON"}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold">
                  Xin chào, {user.full_name}
                </h1>
                <p className="text-sm text-white/70">
                  {user.email} • Đăng nhập gần nhất:{" "}
                  <span className="font-mono text-white/90">
                    {formatTime(user.last_login_at)}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {canReadSubmissions && (
                  <Link
                    href="/admin/submissions"
                    className="px-4 py-2.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-sm font-bold transition-colors"
                  >
                    Quản trị Dữ liệu Form
                  </Link>
                )}
                {canManageUsers && (
                  <Link
                    href="/admin/users"
                    className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-semibold transition-colors"
                  >
                    Phân quyền &amp; Tài khoản
                  </Link>
                )}
                <button
                  type="button"
                  onClick={async () => {
                    await logout(false);
                    showToast("Đã đăng xuất khỏi phiên hiện tại.");
                    router.push("/dang-nhap");
                    router.refresh();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-red-500/80 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Đăng xuất</span>
                </button>
              </div>
            </div>

            {/* Grid: Permissions + Profile */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Role & Permissions Card */}
              <div className="lg:col-span-5 bg-white border border-[#E6E8EE] rounded-2xl p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-mono uppercase text-[#5E6675]">
                      Phân quyền hệ thống (RBAC)
                    </p>
                    <h2 className="text-lg font-bold mt-0.5">
                      Quyền của vai trò {ROLE_LABELS[user.role]}
                    </h2>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#F5F6F8] flex items-center justify-center text-[#0B0F19]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {(Object.keys(PERMISSION_DESCRIPTIONS) as Permission[]).map((perm) => {
                    const granted = permissions.includes(perm);
                    return (
                      <li
                        key={perm}
                        className={`p-3 rounded-xl border text-sm flex items-start gap-2.5 ${
                          granted
                            ? "bg-[#F5F6F8] border-[#E6E8EE] text-[#0B0F19]"
                            : "bg-white border-[#E6E8EE]/60 text-[#5E6675]/60"
                        }`}
                      >
                        {granted ? (
                          <CheckCircle2 className="w-4 h-4 text-[#9BC110] shrink-0 mt-0.5" />
                        ) : (
                          <Shield className="w-4 h-4 text-[#5E6675]/40 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p className="font-medium leading-snug">
                            {PERMISSION_DESCRIPTIONS[perm]}
                          </p>
                          <p className="text-[11px] font-mono opacity-75 mt-0.5">
                            {perm} • {granted ? "Được phép" : "Không có quyền"}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="pt-3 border-t border-[#E6E8EE]">
                  <button
                    type="button"
                    onClick={async () => {
                      await logout(true);
                      showToast("Đã đăng xuất khỏi tất cả thiết bị.");
                      router.push("/dang-nhap");
                      router.refresh();
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#E6E8EE] hover:bg-red-50 hover:text-red-700 hover:border-red-200 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>Đăng xuất khỏi tất cả thiết bị</span>
                  </button>
                </div>
              </div>

              {/* Profile & Password Card */}
              <div className="lg:col-span-7 bg-white border border-[#E6E8EE] rounded-2xl p-6">
                <h2 className="text-lg font-bold">Thông tin tài khoản &amp; Bảo mật</h2>
                <p className="text-sm text-[#5E6675] mt-1">
                  Cập nhật họ tên, số điện thoại Zalo hoặc thay đổi mật khẩu đăng nhập.
                </p>

                <form
                  onSubmit={(e) => handleSaveProfile(e, showToast)}
                  className="mt-5 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">
                        Họ và tên
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-sm focus:outline-none focus:bg-white focus:border-[#0B0F19]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">
                        Số điện thoại / Zalo
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="09xx xxx xxx"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-sm focus:outline-none focus:bg-white focus:border-[#0B0F19]"
                      />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E6E8EE]">
                    <p className="text-xs font-mono uppercase text-[#5E6675] mb-3">
                      Đổi mật khẩu (bỏ trống nếu không đổi)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1.5">
                          Mật khẩu hiện tại
                        </label>
                        <input
                          type="password"
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-sm focus:outline-none focus:bg-white focus:border-[#0B0F19]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1.5">
                          Mật khẩu mới
                        </label>
                        <input
                          type="password"
                          minLength={newPassword ? 6 : undefined}
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Tối thiểu 6 ký tự"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-sm focus:outline-none focus:bg-white focus:border-[#0B0F19]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={savingProfile}
                      className="px-5 py-2.5 rounded-xl bg-[#0B0F19] hover:bg-[#0B0F19]/90 disabled:opacity-60 text-white text-sm font-semibold cursor-pointer"
                    >
                      {savingProfile ? "Đang lưu..." : "Lưu thay đổi"}
                    </button>
                    <button
                      type="button"
                      onClick={() => openRegister("Cổng tài khoản — Đăng ký lộ trình")}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-xs font-bold cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Đăng ký tư vấn khóa mới</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* User's Registrations & Vibecode Ideas */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-[#E6E8EE] rounded-2xl p-6">
                <h2 className="text-lg font-bold mb-1">
                  Hồ sơ đăng ký tư vấn của bạn ({registrations.length})
                </h2>
                <p className="text-xs text-[#5E6675] mb-4">
                  Hiển thị các lượt đăng ký gắn với tài khoản hoặc SĐT của bạn.
                </p>

                {registrations.length === 0 ? (
                  <p className="text-sm text-[#5E6675] py-6 text-center bg-[#F5F6F8] rounded-xl">
                    Bạn chưa gửi yêu cầu tư vấn nào khi đăng nhập.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {registrations.map((r) => {
                      const badge = STATUS_BADGES[r.status] || STATUS_BADGES.new;
                      return (
                        <div
                          key={r.id}
                          className="p-4 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-sm">
                              {r.source_label || "Tư vấn lộ trình"}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${badge.cls}`}
                            >
                              {badge.label}
                            </span>
                          </div>
                          <p className="text-xs text-[#5E6675]">
                            {r.grade} • {r.phone} • {formatTime(r.created_at)}
                          </p>
                          {r.goal && (
                            <p className="text-xs text-[#0B0F19]/80">{r.goal}</p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="bg-white border border-[#E6E8EE] rounded-2xl p-6">
                <h2 className="text-lg font-bold mb-1">
                  Ý tưởng Vibecode Lab của bạn ({vibecodeIdeas.length})
                </h2>
                <p className="text-xs text-[#5E6675] mb-4">
                  Các đề tài AI bạn đã khởi tạo đặc tả khi đang đăng nhập.
                </p>

                {vibecodeIdeas.length === 0 ? (
                  <p className="text-sm text-[#5E6675] py-6 text-center bg-[#F5F6F8] rounded-xl">
                    Chưa có ý tưởng Vibecode nào được lưu cho tài khoản này.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {vibecodeIdeas.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE]"
                      >
                        <p className="font-semibold text-sm">{item.idea}</p>
                        <p className="text-xs text-[#5E6675] mt-1">
                          {item.lang} • {formatTime(item.created_at)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  );
}
