"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  FileSpreadsheet,
  Globe,
  LogIn,
  LogOut,
  Menu,
  ShieldCheck,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { Language, NAV_LABELS } from "@/data/content";
import { ROLE_LABELS } from "@/lib/rbac";
import { BrandLogo } from "./BrandLogo";
import { useAuth } from "./AuthProvider";

interface FloatingNavbarProps {
  lang: Language;
  onToggleLang: () => void;
  onOpenRegister: (source?: string) => void;
  onShowToast?: (message: string) => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "DD";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function FloatingNavbar({
  lang,
  onToggleLang,
  onOpenRegister,
  onShowToast,
}: FloatingNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const t = NAV_LABELS[lang];
  const { user, loading, logout, hasPermission } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!accountMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [accountMenuOpen]);

  const navItems = [
    { href: "/khoa-hoc", label: t.courses, matchPath: "/khoa-hoc" },
    { href: "/san-pham", label: t.products, matchPath: "/san-pham" },
    { href: "/tin-tuc", label: t.news, matchPath: "/tin-tuc" },
    { href: "/ve-chung-toi", label: t.about, matchPath: "/ve-chung-toi" },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
    setAccountMenuOpen(false);
  };

  const handleLogout = async () => {
    setAccountMenuOpen(false);
    setMobileOpen(false);
    await logout(false);
    onShowToast?.(
      lang === "ENG" ? "Signed out successfully." : "Đã đăng xuất khỏi tài khoản."
    );
    if (pathname.startsWith("/portal") || pathname.startsWith("/admin")) {
      router.push("/dang-nhap");
    }
    router.refresh();
  };

  const canReadSubmissions = hasPermission("submissions:read");
  const canManageUsers = hasPermission("users:manage");

  return (
    <header
      id="siteHeader"
      className="fixed top-3 sm:top-4 inset-x-3 sm:inset-x-6 lg:inset-x-8 z-40 pointer-events-none"
    >
      <div
        className={`pointer-events-auto max-w-[1440px] mx-auto bg-white rounded-2xl border border-[#E6E8EE]/90 transition-shadow duration-300 ${
          scrolled
            ? "shadow-[0_12px_36px_rgba(11,15,25,0.14)]"
            : "shadow-[0_8px_28px_rgba(0,0,0,0.12)]"
        }`}
      >
        <div className="px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Left: Light-bg Logo */}
          <Link
            href="/"
            onClick={handleLinkClick}
            className="shrink-0 inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0F19] rounded-lg py-1"
            aria-label="DingDongTech — Trang chủ"
          >
            <BrandLogo variant="light" layout="horizontal" className="h-8 sm:h-9 w-auto" />
          </Link>

          {/* Right: Desktop Navigation */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {navItems.map((item) => {
              const isActive = pathname === item.matchPath;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[14.5px] font-medium transition-colors whitespace-nowrap py-1 ${
                    isActive
                      ? "text-[#0B0F19] font-semibold"
                      : "text-[#0B0F19]/80 hover:text-[#0B0F19]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#FF6B00]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}

            <div className="h-5 w-px bg-[#E6E8EE]" aria-hidden="true" />

            {/* Language Switcher Pill */}
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E6E8EE] bg-[#F5F6F8] hover:bg-[#ECEFF4] text-[12px] font-semibold tracking-wide text-[#0B0F19] transition-colors cursor-pointer"
              aria-label="Chuyển đổi ngôn ngữ VIE / ENG"
            >
              <Globe className="w-3.5 h-3.5 text-[#5E6675]" />
              <span>{lang}</span>
            </button>

            {/* Auth Account Control */}
            {!loading && user ? (
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-xl border border-[#E6E8EE] bg-[#F5F6F8] hover:bg-[#ECEFF4] text-[#0B0F19] text-[13px] font-semibold transition-colors cursor-pointer"
                  aria-expanded={accountMenuOpen}
                >
                  <span className="w-7 h-7 rounded-lg bg-[#070B14] text-[#D4F638] text-[11px] font-bold inline-flex items-center justify-center">
                    {getInitials(user.full_name)}
                  </span>
                  <span className="max-w-[120px] truncate">{user.full_name}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5E6675]" />
                </button>

                {accountMenuOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white border border-[#E6E8EE] rounded-2xl shadow-[0_14px_36px_rgba(11,15,25,0.16)] p-2 z-50">
                    <div className="px-3 py-2.5 border-b border-[#E6E8EE] mb-1">
                      <p className="text-sm font-bold text-[#0B0F19] truncate">
                        {user.full_name}
                      </p>
                      <p className="text-xs text-[#5E6675] truncate">{user.email}</p>
                      <span className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#D4F638] text-[#0B0F19] text-[10.5px] font-bold uppercase">
                        <ShieldCheck className="w-3 h-3" />
                        {ROLE_LABELS[user.role]}
                      </span>
                    </div>

                    <Link
                      href="/portal"
                      onClick={handleLinkClick}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#0B0F19] hover:bg-[#F5F6F8]"
                    >
                      <UserCheck className="w-4 h-4 text-[#5E6675]" />
                      <span>Cổng tài khoản</span>
                    </Link>

                    {canReadSubmissions && (
                      <Link
                        href="/admin/submissions"
                        onClick={handleLinkClick}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#0B0F19] hover:bg-[#F5F6F8]"
                      >
                        <FileSpreadsheet className="w-4 h-4 text-[#5E6675]" />
                        <span>Quản trị dữ liệu form</span>
                      </Link>
                    )}

                    {canManageUsers && (
                      <Link
                        href="/admin/users"
                        onClick={handleLinkClick}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#0B0F19] hover:bg-[#F5F6F8]"
                      >
                        <Users className="w-4 h-4 text-[#5E6675]" />
                        <span>Phân quyền &amp; Tài khoản</span>
                      </Link>
                    )}

                    <div className="pt-1 mt-1 border-t border-[#E6E8EE]">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>{lang === "ENG" ? "Sign out" : "Đăng xuất"}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/dang-nhap"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6E8EE] bg-white hover:bg-[#F5F6F8] text-[#0B0F19] text-[13px] font-semibold transition-colors whitespace-nowrap"
              >
                <LogIn className="w-3.5 h-3.5 text-[#5E6675]" />
                <span>{lang === "ENG" ? "Sign in" : "Đăng nhập"}</span>
              </Link>
            )}

            {/* Primary CTA */}
            <button
              type="button"
              onClick={() => onOpenRegister("Thanh điều hướng — Đăng ký tư vấn")}
              className="group inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[13px] font-bold tracking-wide transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t.register}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </nav>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-[#E6E8EE] bg-[#F5F6F8] text-[12px] font-semibold text-[#0B0F19] cursor-pointer"
              aria-label="Chuyển đổi ngôn ngữ"
            >
              <Globe className="w-3.5 h-3.5 text-[#5E6675]" />
              <span>{lang}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="w-10 h-10 rounded-xl border border-[#E6E8EE] bg-[#F5F6F8] inline-flex items-center justify-center text-[#0B0F19] cursor-pointer"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Floating Rounded Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden mt-2.5 max-w-[1440px] mx-auto bg-white rounded-2xl border border-[#E6E8EE] shadow-[0_14px_36px_rgba(11,15,25,0.16)] p-4">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.matchPath;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`px-3 py-2.5 rounded-xl text-[15px] font-medium ${
                    isActive
                      ? "bg-[#F5F6F8] text-[#0B0F19] font-semibold"
                      : "text-[#0B0F19] hover:bg-[#F5F6F8]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-2 mt-1 border-t border-[#E6E8EE] space-y-2">
              {user ? (
                <>
                  <div className="px-3 py-2 rounded-xl bg-[#F5F6F8] text-xs">
                    <p className="font-bold text-[#0B0F19]">{user.full_name}</p>
                    <p className="text-[#5E6675]">
                      {user.email} • {ROLE_LABELS[user.role]}
                    </p>
                  </div>
                  <Link
                    href="/portal"
                    onClick={handleLinkClick}
                    className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#0B0F19] hover:bg-[#F5F6F8]"
                  >
                    Cổng tài khoản
                  </Link>
                  {canReadSubmissions && (
                    <Link
                      href="/admin/submissions"
                      onClick={handleLinkClick}
                      className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#0B0F19] hover:bg-[#F5F6F8]"
                    >
                      Quản trị dữ liệu form
                    </Link>
                  )}
                  {canManageUsers && (
                    <Link
                      href="/admin/users"
                      onClick={handleLinkClick}
                      className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#0B0F19] hover:bg-[#F5F6F8]"
                    >
                      Phân quyền &amp; Tài khoản
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    {lang === "ENG" ? "Sign out" : "Đăng xuất"}
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/dang-nhap"
                    onClick={handleLinkClick}
                    className="inline-flex items-center justify-center px-3 py-2.5 rounded-xl border border-[#E6E8EE] text-sm font-semibold text-[#0B0F19]"
                  >
                    Đăng nhập
                  </Link>
                  <Link
                    href="/dang-ky"
                    onClick={handleLinkClick}
                    className="inline-flex items-center justify-center px-3 py-2.5 rounded-xl bg-[#0B0F19] text-white text-sm font-semibold"
                  >
                    Tạo tài khoản
                  </Link>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenRegister("Menu Mobile — Đăng ký tư vấn");
                }}
                className="w-full group inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[14px] font-bold tracking-wide cursor-pointer"
              >
                <span>{t.register}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
