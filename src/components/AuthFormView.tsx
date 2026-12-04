"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { useAuth } from "@/components/AuthProvider";

interface AuthFormViewProps {
  mode: "login" | "register";
  nextPath?: string;
}

export function AuthFormView({ mode, nextPath }: AuthFormViewProps) {
  const router = useRouter();
  const {
    user,
    needsAdminSetup,
    requiresSetupKey,
    storage,
    setAuthSession,
    logout,
  } = useAuth();

  const [tab, setTab] = useState<"login" | "register" | "setup">(mode);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [setupKey, setSetupKey] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const navigateAfterAuth = (role: string) => {
    if (nextPath && nextPath.startsWith("/")) {
      router.push(nextPath);
      router.refresh();
      return;
    }
    if (role === "admin" || role === "staff") {
      router.push("/admin/submissions");
    } else {
      router.push("/portal");
    }
    router.refresh();
  };

  const handleSubmit = async (e: React.FormEvent, showToast: (msg: string) => void) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    if (tab === "register" && password !== confirmPassword) {
      setError("Mật khẩu xác nhận không khớp.");
      return;
    }

    setSubmitting(true);
    try {
      const endpoint =
        tab === "setup"
          ? "/api/auth/setup-admin"
          : tab === "register"
            ? "/api/auth/register"
            : "/api/auth/login";

      const payload =
        tab === "login"
          ? { email, password }
          : tab === "register"
            ? { fullName, email, phone, password }
            : { fullName, email, phone, password, setupKey };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setError(data.error || "Có lỗi xảy ra. Vui lòng thử lại.");
        return;
      }

      setAuthSession(data.user, data.permissions || []);
      showToast(
        tab === "setup"
          ? "Đã khởi tạo tài khoản Quản trị viên và đăng nhập thành công."
          : tab === "register"
            ? `Chào mừng ${data.user.full_name} đến với DingDongTech!`
            : `Đăng nhập thành công. Xin chào ${data.user.full_name}!`
      );
      navigateAfterAuth(data.user.role);
    } catch {
      setError("Không thể kết nối tới máy chủ. Vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteShell>
      {({ showToast }) => (
        <section className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-[#F5F6F8] min-h-[calc(100vh-140px)]">
          <div className="max-w-[1060px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 bg-[#070B14] text-white rounded-3xl p-7 sm:p-9 space-y-6 border border-white/10">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4F638] text-[#0B0F19] text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                DingDongTech Account &amp; RBAC
              </span>

              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug">
                Hệ thống tài khoản &amp; phân quyền đồng bộ
              </h1>

              <p className="text-sm text-white/70 leading-relaxed">
                Đăng nhập để quản lý hồ sơ học viên, theo dõi lịch sử đăng ký tư vấn,
                ý tưởng Vibecode Lab hoặc truy cập bảng điều khiển quản trị theo vai trò.
              </p>

              <div className="space-y-3 pt-2 border-t border-white/10 text-sm">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4F638] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Học viên / Phụ huynh</p>
                    <p className="text-xs text-white/65">
                      Theo dõi trạng thái đăng ký tư vấn, ý tưởng Lab &amp; cập nhật hồ sơ.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4F638] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Cố vấn / Giảng viên (Staff)</p>
                    <p className="text-xs text-white/65">
                      Xem dữ liệu form, cập nhật trạng thái liên hệ &amp; xuất báo cáo CSV.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4F638] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Quản trị viên (Admin)</p>
                    <p className="text-xs text-white/65">
                      Toàn quyền phân vai trò tài khoản, khóa/mở user, xóa dữ liệu &amp; xem audit log.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-xs text-white/70 flex items-center justify-between">
                <span>Cơ sở dữ liệu phiên &amp; người dùng:</span>
                <span className="font-mono text-[#D4F638] font-semibold">
                  {storage === "postgres" ? "PostgreSQL (Railway)" : "Local JSON"}
                </span>
              </div>
            </div>

            {/* Right Auth Card */}
            <div className="lg:col-span-7 bg-white border border-[#E6E8EE] rounded-3xl p-6 sm:p-9 shadow-sm">
              {user ? (
                <div className="space-y-5">
                  <div className="p-4 rounded-2xl bg-[#F5F6F8] border border-[#E6E8EE]">
                    <p className="text-xs font-mono uppercase text-[#5E6675]">
                      Phiên đăng nhập hiện tại
                    </p>
                    <p className="text-lg font-bold text-[#0B0F19] mt-1">
                      {user.full_name}
                    </p>
                    <p className="text-sm text-[#5E6675]">
                      {user.email} • Vai trò:{" "}
                      <span className="font-semibold text-[#0B0F19] uppercase">
                        {user.role}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/portal"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-sm font-bold"
                    >
                      <span>Mở Cổng tài khoản</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    {(user.role === "admin" || user.role === "staff") && (
                      <Link
                        href="/admin/submissions"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B0F19] text-white text-sm font-semibold"
                      >
                        <span>Trang Quản trị</span>
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={async () => {
                        await logout();
                        showToast("Đã đăng xuất khỏi tài khoản.");
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F5F6F8] hover:bg-[#E6E8EE] text-[#0B0F19] text-sm font-semibold cursor-pointer"
                    >
                      Đăng xuất để đổi tài khoản
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Tabs */}
                  <div className="flex flex-wrap items-center gap-2 border-b border-[#E6E8EE] pb-4 mb-6">
                    <button
                      type="button"
                      onClick={() => {
                        setTab("login");
                        setError(null);
                      }}
                      className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                        tab === "login"
                          ? "bg-[#0B0F19] text-white"
                          : "bg-[#F5F6F8] text-[#5E6675] hover:text-[#0B0F19]"
                      }`}
                    >
                      Đăng nhập
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTab("register");
                        setError(null);
                      }}
                      className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                        tab === "register"
                          ? "bg-[#0B0F19] text-white"
                          : "bg-[#F5F6F8] text-[#5E6675] hover:text-[#0B0F19]"
                      }`}
                    >
                      Đăng ký tài khoản
                    </button>
                    {needsAdminSetup && (
                      <button
                        type="button"
                        onClick={() => {
                          setTab("setup");
                          setError(null);
                        }}
                        className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                          tab === "setup"
                            ? "bg-[#D4F638] text-[#0B0F19]"
                            : "bg-[#D4F638]/35 text-[#0B0F19] hover:bg-[#D4F638]/60"
                        }`}
                      >
                        Khởi tạo Admin đầu tiên
                      </button>
                    )}
                  </div>

                  {needsAdminSetup && tab !== "setup" && (
                    <div className="mb-5 p-4 rounded-2xl bg-[#D4F638]/25 border border-[#9BC110]/40 text-sm text-[#0B0F19] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <p className="font-bold">Chưa có Quản trị viên trên hệ thống</p>
                        <p className="text-xs text-[#5E6675] mt-0.5">
                          Nếu bạn là chủ hệ thống, hãy khởi tạo tài khoản Admin đầu tiên ngay.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setTab("setup")}
                        className="shrink-0 px-3.5 py-2 rounded-xl bg-[#0B0F19] text-white text-xs font-bold cursor-pointer"
                      >
                        Thiết lập Admin
                      </button>
                    </div>
                  )}

                  <h2 className="text-2xl font-bold text-[#0B0F19]">
                    {tab === "login"
                      ? "Đăng nhập DingDongTech"
                      : tab === "register"
                        ? "Tạo tài khoản Học viên"
                        : "Khởi tạo Quản trị viên (Admin)"}
                  </h2>
                  <p className="text-sm text-[#5E6675] mt-1">
                    {tab === "login"
                      ? "Sử dụng email và mật khẩu đã đăng ký để truy cập hệ thống."
                      : tab === "register"
                        ? "Tài khoản mặc định có vai trò Học viên / Phụ huynh."
                        : "Chỉ khả dụng một lần duy nhất khi database chưa có Quản trị viên."}
                  </p>

                  {error && (
                    <div className="mt-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                      {error}
                    </div>
                  )}

                  <form
                    onSubmit={(e) => handleSubmit(e, showToast)}
                    className="mt-6 space-y-4"
                  >
                    {(tab === "register" || tab === "setup") && (
                      <div>
                        <label
                          htmlFor="authFullName"
                          className="block text-xs font-semibold text-[#0B0F19] mb-1.5"
                        >
                          Họ và tên <span className="text-[#FF6B00]">*</span>
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-[#5E6675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            id="authFullName"
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Nguyễn Minh Anh"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-sm text-[#0B0F19] focus:outline-none focus:bg-white focus:border-[#0B0F19]"
                          />
                        </div>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="authEmail"
                        className="block text-xs font-semibold text-[#0B0F19] mb-1.5"
                      >
                        Email <span className="text-[#FF6B00]">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#5E6675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="authEmail"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-sm text-[#0B0F19] focus:outline-none focus:bg-white focus:border-[#0B0F19]"
                        />
                      </div>
                    </div>

                    {(tab === "register" || tab === "setup") && (
                      <div>
                        <label
                          htmlFor="authPhone"
                          className="block text-xs font-semibold text-[#0B0F19] mb-1.5"
                        >
                          Số điện thoại / Zalo
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-[#5E6675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            id="authPhone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="09xx xxx xxx"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-sm text-[#0B0F19] focus:outline-none focus:bg-white focus:border-[#0B0F19]"
                          />
                        </div>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="authPassword"
                        className="block text-xs font-semibold text-[#0B0F19] mb-1.5"
                      >
                        Mật khẩu <span className="text-[#FF6B00]">*</span>
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#5E6675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="authPassword"
                          type={showPassword ? "text" : "password"}
                          required
                          minLength={tab === "setup" ? 8 : 6}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder={
                            tab === "setup"
                              ? "Tối thiểu 8 ký tự"
                              : "Tối thiểu 6 ký tự"
                          }
                          className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-sm text-[#0B0F19] focus:outline-none focus:bg-white focus:border-[#0B0F19]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((p) => !p)}
                          aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5E6675] hover:text-[#0B0F19] cursor-pointer"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {tab === "register" && (
                      <div>
                        <label
                          htmlFor="authConfirmPassword"
                          className="block text-xs font-semibold text-[#0B0F19] mb-1.5"
                        >
                          Xác nhận mật khẩu <span className="text-[#FF6B00]">*</span>
                        </label>
                        <div className="relative">
                          <Lock className="w-4 h-4 text-[#5E6675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            id="authConfirmPassword"
                            type={showPassword ? "text" : "password"}
                            required
                            minLength={6}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Nhập lại mật khẩu"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-sm text-[#0B0F19] focus:outline-none focus:bg-white focus:border-[#0B0F19]"
                          />
                        </div>
                      </div>
                    )}

                    {tab === "setup" && requiresSetupKey && (
                      <div>
                        <label
                          htmlFor="authSetupKey"
                          className="block text-xs font-semibold text-[#0B0F19] mb-1.5"
                        >
                          Mã thiết lập (ADMIN_ACCESS_KEY){" "}
                          <span className="text-[#FF6B00]">*</span>
                        </label>
                        <div className="relative">
                          <KeyRound className="w-4 h-4 text-[#5E6675] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            id="authSetupKey"
                            type="password"
                            required
                            value={setupKey}
                            onChange={(e) => setSetupKey(e.target.value)}
                            placeholder="Nhập ADMIN_ACCESS_KEY trên Railway"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-sm text-[#0B0F19] focus:outline-none focus:bg-white focus:border-[#0B0F19]"
                          />
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] disabled:opacity-60 text-[#0B0F19] text-sm font-bold tracking-wide transition-colors cursor-pointer"
                    >
                      <span>
                        {submitting
                          ? "Đang xử lý..."
                          : tab === "login"
                            ? "ĐĂNG NHẬP"
                            : tab === "register"
                              ? "TẠO TÀI KHOẢN"
                              : "KHỞI TẠO QUẢN TRỊ VIÊN"}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  );
}
