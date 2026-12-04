"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

interface DarkFooterProps {
  onOpenRegister: (source?: string) => void;
  onOpenLms: () => void;
  onOpenDingDongSpeak: () => void;
  onOpenLegal: (doc: "terms" | "privacy" | "cookies") => void;
  onShowToast: (message: string) => void;
}

export function DarkFooter({
  onOpenRegister,
  onOpenLms,
  onOpenDingDongSpeak,
  onOpenLegal,
  onShowToast,
}: DarkFooterProps) {
  const handleSocialClick = (platform: string) => {
    onShowToast(`Kênh chính thức ${platform} của DingDongTech đang được kết nối.`);
  };

  return (
    <footer className="bg-white px-3 sm:px-6 lg:px-8 pb-6">
      <div className="bg-[#070B14] text-white rounded-[28px] sm:rounded-[34px] max-w-[1440px] mx-auto px-8 sm:px-14 lg:px-20 pt-16 sm:pt-20 pb-10 sm:pb-12">
        {/* Top 5 Column Groups (lg:grid-cols-12) with generous bottom breathing space */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-20 sm:pb-28">
          {/* Col 1: Dark-bg Logo (Logo 1 on dark #070B14) */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block" aria-label="DingDongTech">
              <BrandLogo variant="dark" layout="stacked" className="h-24 w-auto" />
            </Link>
            <p className="max-w-xs text-[14px] leading-relaxed text-white/65">
              Hệ sinh thái đào tạo AI &amp; Vibecoding thực chiến dành cho học sinh
              THCS, THPT và sinh viên đại học.
            </p>
          </div>

          {/* Col 2: Menu */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-mono uppercase tracking-[0.14em] text-white/50 mb-4">
              Menu
            </h3>
            <ul className="space-y-3 text-[14px] text-white/85">
              <li>
                <Link href="/khoa-hoc" className="hover:text-[#D4F638] transition-colors">
                  Khóa học
                </Link>
              </li>
              <li>
                <Link href="/san-pham" className="hover:text-[#D4F638] transition-colors">
                  Sản phẩm
                </Link>
              </li>
              <li>
                <Link href="/tin-tuc" className="hover:text-[#D4F638] transition-colors">
                  Tin tức
                </Link>
              </li>
              <li>
                <Link href="/ve-chung-toi" className="hover:text-[#D4F638] transition-colors">
                  Về chúng tôi
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Hỗ trợ */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-mono uppercase tracking-[0.14em] text-white/50 mb-4">
              Hệ sinh thái
            </h3>
            <ul className="space-y-3 text-[14px] text-white/85">
              <li>
                <Link href="/#faq" className="hover:text-[#D4F638] transition-colors">
                  Câu hỏi thường gặp
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenLms}
                  className="hover:text-[#D4F638] transition-colors cursor-pointer text-left"
                >
                  DingDong LMS
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenDingDongSpeak}
                  className="hover:text-[#D4F638] transition-colors cursor-pointer text-left"
                >
                  DingDong Speak
                </button>
              </li>
              <li>
                <Link href="/#playground" className="hover:text-[#D4F638] transition-colors">
                  Vibecode Lab
                </Link>
              </li>
              <li>
                <Link href="/portal" className="hover:text-[#D4F638] transition-colors">
                  Cổng tài khoản
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Cơ sở & Liên hệ */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-mono uppercase tracking-[0.14em] text-white/50 mb-4">
              Cơ sở &amp; Liên hệ
            </h3>
            <ul className="space-y-3 text-[13.5px] leading-relaxed text-white/85">
              <li>
                <span className="block text-[11px] font-mono uppercase text-[#D4F638]">
                  Cơ sở 1 • Cầu Giấy
                </span>
                Số 10, Ngõ 10 Nguyễn Văn Huyên, P. Nghĩa Đô, Q. Cầu Giấy, Hà Nội
              </li>
              <li>
                <span className="block text-[11px] font-mono uppercase text-[#D4F638]">
                  Cơ sở 2 • Thanh Xuân
                </span>
                Ngõ 68 Ngụy Như Kon Tum, P. Nhân Chính, Q. Thanh Xuân, Hà Nội
              </li>
              <li>
                <a
                  href="mailto:hello@dingdongtech.vn"
                  className="hover:text-[#D4F638] transition-colors break-all"
                >
                  hello@dingdongtech.vn
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Đăng ký */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-mono uppercase tracking-[0.14em] text-white/50 mb-4">
              Đăng ký
            </h3>
            <p className="text-[13.5px] leading-relaxed text-white/70 mb-4">
              Đặt lịch đánh giá năng lực &amp; tư vấn lộ trình 08 tuần miễn phí.
            </p>
            <button
              type="button"
              onClick={() => onOpenRegister("Footer — Khám phá thêm")}
              className="group inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[12.5px] font-bold tracking-wide transition-colors cursor-pointer"
            >
              <span>KHÁM PHÁ THÊM</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Copyright Row directly above divider */}
        <div className="pb-5 text-[13px] text-white/55">
          DingDongTech. Bảo lưu mọi quyền. &copy; 2026
        </div>

        {/* Bottom Divider & Legal / Social Row */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          {/* Left: Legal Links */}
          <div className="flex flex-wrap items-center gap-5 text-[13px] text-white/70">
            <button
              type="button"
              onClick={() => onOpenLegal("terms")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Điều khoản và Điều kiện
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal("privacy")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Chính sách bảo mật
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal("cookies")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Cài đặt cookie
            </button>
          </div>

          {/* Right: 5 Rounded-Square Social Buttons */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleSocialClick("YouTube")}
              aria-label="YouTube"
              className="w-9 h-9 rounded-lg bg-white/15 hover:bg-[#D4F638] text-white hover:text-[#0B0F19] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => handleSocialClick("Facebook")}
              aria-label="Facebook"
              className="w-9 h-9 rounded-lg bg-white/15 hover:bg-[#D4F638] text-white hover:text-[#0B0F19] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2Z" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => handleSocialClick("Instagram")}
              aria-label="Instagram"
              className="w-9 h-9 rounded-lg bg-white/15 hover:bg-[#D4F638] text-white hover:text-[#0B0F19] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => handleSocialClick("GitHub")}
              aria-label="GitHub"
              className="w-9 h-9 rounded-lg bg-white/15 hover:bg-[#D4F638] text-white hover:text-[#0B0F19] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.38 9.38 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => handleSocialClick("LinkedIn")}
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-lg bg-white/15 hover:bg-[#D4F638] text-white hover:text-[#0B0F19] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.4 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.4 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
