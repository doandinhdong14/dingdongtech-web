"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, LogOut, ShieldAlert } from "lucide-react";
import { ROLE_LABELS } from "@/lib/rbac";
import type { SafeUser } from "@/lib/db";
import { useAuth } from "@/components/AuthProvider";

interface AccessDeniedViewProps {
  user: SafeUser;
  requiredDescription: string;
}

export function AccessDeniedView({
  user,
  requiredDescription,
}: AccessDeniedViewProps) {
  const router = useRouter();
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#0B0F19] flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white border border-[#E6E8EE] rounded-3xl p-8 shadow-sm space-y-5">
        <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center">
          <ShieldAlert className="w-6 h-6" />
        </div>

        <div>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#070B14] text-white text-xs font-mono uppercase tracking-wider">
            403 • Không đủ quyền truy cập
          </span>
          <h1 className="text-2xl font-bold mt-3">
            Tài khoản hiện tại không có quyền truy cập khu vực này
          </h1>
          <p className="text-sm text-[#5E6675] mt-2 leading-relaxed">
            Bạn đang đăng nhập bằng tài khoản{" "}
            <span className="font-semibold text-[#0B0F19]">{user.email}</span> với vai trò{" "}
            <span className="font-semibold text-[#0B0F19]">
              {ROLE_LABELS[user.role]} ({user.role})
            </span>
            . Khu vực này yêu cầu quyền: <strong className="text-[#0B0F19]">{requiredDescription}</strong>.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 pt-2">
          <Link
            href="/portal"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Về Cổng tài khoản</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F6F8] hover:bg-[#E6E8EE] text-[#0B0F19] text-sm font-semibold"
          >
            Trang chủ
          </Link>
          <button
            type="button"
            onClick={async () => {
              await logout();
              router.push("/dang-nhap");
              router.refresh();
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E6E8EE] hover:bg-red-50 hover:text-red-700 text-sm font-semibold cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Đăng xuất &amp; đổi tài khoản</span>
          </button>
        </div>
      </div>
    </div>
  );
}
