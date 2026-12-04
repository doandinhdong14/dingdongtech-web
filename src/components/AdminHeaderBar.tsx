"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Database, LogOut, ShieldCheck, Users, FileSpreadsheet } from "lucide-react";
import { ROLE_LABELS } from "@/lib/rbac";
import type { SafeUser } from "@/lib/db";
import { useAuth } from "@/components/AuthProvider";

interface AdminHeaderBarProps {
  currentUser: SafeUser | null;
  storage: string;
  activeTab: "submissions" | "users";
  title: string;
  subtitle: string;
  accessKey?: string;
}

export function AdminHeaderBar({
  currentUser,
  storage,
  activeTab,
  title,
  subtitle,
  accessKey,
}: AdminHeaderBarProps) {
  const router = useRouter();
  const { logout } = useAuth();
  const canManageUsers = currentUser?.role === "admin";

  return (
    <div className="bg-[#070B14] text-white rounded-3xl p-6 sm:p-8 space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4F638] text-[#0B0F19] text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              DingDongTech Admin
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white/85 text-xs font-mono">
              <Database className="w-3.5 h-3.5 text-[#D4F638]" />
              {storage === "postgres" ? "PostgreSQL (Railway)" : "Local JSON"}
            </span>
            {currentUser && (
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-white text-xs font-medium">
                {currentUser.full_name} ({ROLE_LABELS[currentUser.role]})
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold">{title}</h1>
          <p className="text-sm text-white/70">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {currentUser && (
            <Link
              href="/portal"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
            >
              Cổng tài khoản
            </Link>
          )}
          <Link
            href="/"
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
          >
            Trang chủ
          </Link>
          {currentUser && (
            <button
              type="button"
              onClick={async () => {
                await logout(false);
                router.push("/dang-nhap");
                router.refresh();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500/80 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Đăng xuất</span>
            </button>
          )}
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
        <Link
          href={accessKey ? `/quan-tri/${encodeURIComponent(accessKey)}` : "/admin/submissions"}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
            activeTab === "submissions"
              ? "bg-[#D4F638] text-[#0B0F19]"
              : "bg-white/10 text-white/80 hover:bg-white/15 hover:text-white"
          }`}
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Dữ liệu Form &amp; Tư vấn</span>
        </Link>

        {canManageUsers && (
          <Link
            href="/admin/users"
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
              activeTab === "users"
                ? "bg-[#D4F638] text-[#0B0F19]"
                : "bg-white/10 text-white/80 hover:bg-white/15 hover:text-white"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Tài khoản &amp; Phân quyền (RBAC)</span>
          </Link>
        )}
      </div>
    </div>
  );
}
