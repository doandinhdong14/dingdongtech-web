"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Compass, Cpu, Layers, Users } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { BrandLogo } from "@/components/BrandLogo";

export default function AboutPage() {
  return (
    <SiteShell>
      {({ lang, openRegister, openInfoModal }) => (
        <div className="pt-28 sm:pt-32 pb-20 bg-white">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
            {/* Editorial Intro */}
            <div className="reveal-up grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-3">
                  {lang === "VIE" ? "Về DingDongTech" : "About DingDongTech"}
                </p>
                <h1 className="text-[36px] sm:text-[50px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#0B0F19]">
                  {lang === "VIE"
                    ? "Chuẩn hóa năng lực AI & Vibecoding cho thế hệ THPT Việt Nam"
                    : "Standardizing Applied AI & Vibecoding for High Schoolers"}
                </h1>
                <p className="mt-5 text-[16px] sm:text-[17px] leading-relaxed text-[#5E6675]">
                  DingDongTech được xây dựng với sứ mệnh giúp học sinh lớp 10–12 bước
                  qua rào cản học thuật khô khan, trực tiếp kiến tạo các ứng dụng web,
                  trợ lý AI và hồ sơ dự án có tác động thực tế chỉ trong 08 tuần — ngay
                  cả khi chưa từng viết dòng code nào trước đó.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openRegister("Trang Về chúng tôi — Đăng ký tư vấn")}
                    className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[14px] font-bold tracking-wide transition-colors cursor-pointer"
                  >
                    <span>ĐĂNG KÝ TƯ VẤN LỘ TRÌNH</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <Link
                    href="/san-pham"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F5F6F8] hover:bg-[#ECEFF4] border border-[#E6E8EE] text-[#0B0F19] text-[14px] font-semibold transition-colors"
                  >
                    <span>Khám phá hệ sinh thái sản phẩm</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#E6E8EE] bg-[#F5F6F8]">
                  <img
                    src="/images/hero-studio.webp"
                    alt="Không gian Studio Lab của DingDongTech tại Hà Nội"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Key Metrics Strip */}
            <div className="reveal-up mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl p-6">
                <p className="text-[13px] text-[#5E6675]">Thời lượng khóa chuẩn</p>
                <p className="mt-1.5 text-[32px] font-bold text-[#9BC110]">08 tuần</p>
                <p className="mt-1 text-[12.5px] text-[#5E6675]">16 buổi (12 buổi lab)</p>
              </div>
              <div className="bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl p-6">
                <p className="text-[13px] text-[#5E6675]">Sản phẩm thực tế</p>
                <p className="mt-1.5 text-[32px] font-bold text-[#9BC110]">03+ dự án</p>
                <p className="mt-1 text-[12.5px] text-[#5E6675]">Live URL công khai</p>
              </div>
              <div className="bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl p-6">
                <p className="text-[13px] text-[#5E6675]">Hệ sinh thái kết nối</p>
                <p className="mt-1.5 text-[32px] font-bold text-[#9BC110]">08+ Apps</p>
                <p className="mt-1 text-[12.5px] text-[#5E6675]">Speak, IELTS, HSK, Note...</p>
              </div>
              <div className="bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl p-6">
                <p className="text-[13px] text-[#5E6675]">Mô hình triển khai</p>
                <p className="mt-1.5 text-[28px] font-bold text-[#9BC110]">
                  Hà Nội &amp; Online
                </p>
                <p className="mt-1 text-[12.5px] text-[#5E6675]">Giới hạn sĩ số kèm cặp</p>
              </div>
            </div>

            {/* Philosophy Cards */}
            <div className="reveal-up mt-16">
              <h2 className="text-[28px] sm:text-[36px] font-semibold tracking-tight text-[#0B0F19] mb-8">
                Triết lý đào tạo tại DingDongTech
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="p-6 rounded-2xl bg-[#F5F6F8] border border-[#E6E8EE]">
                  <Compass className="w-6 h-6 text-[#FF6B00] mb-4" />
                  <h3 className="text-[18px] font-semibold text-[#0B0F19]">
                    Tư duy Hệ thống trước Cú pháp
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#5E6675]">
                    Học sinh học cách phân tích vấn đề, thiết kế luồng trải nghiệm và
                    đọc hiểu kiến trúc thay vì học vẹt câu lệnh.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#F5F6F8] border border-[#E6E8EE]">
                  <Cpu className="w-6 h-6 text-[#9BC110] mb-4" />
                  <h3 className="text-[18px] font-semibold text-[#0B0F19]">
                    Vibecoding có Kiểm chứng
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#5E6675]">
                    Điều phối Cursor AI &amp; Gemini đúng chuẩn kỹ thuật, kiểm thử trực
                    quan và đảm bảo sản phẩm chạy ổn định.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#F5F6F8] border border-[#E6E8EE]">
                  <Layers className="w-6 h-6 text-[#0B0F19] mb-4" />
                  <h3 className="text-[18px] font-semibold text-[#0B0F19]">
                    Hệ sinh thái Toàn diện
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#5E6675]">
                    Gắn kết kỹ năng AI với ngoại ngữ (DingDong Speak, Bee IELTS,
                    DingDong HSK) và sức khỏe học đường.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#F5F6F8] border border-[#E6E8EE]">
                  <Users className="w-6 h-6 text-[#FF6B00] mb-4" />
                  <h3 className="text-[18px] font-semibold text-[#0B0F19]">
                    Minh bạch cùng Phụ huynh
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#5E6675]">
                    DingDong LMS Portal cập nhật tiến độ từng tuần, nhận xét của cố
                    vấn và đường dẫn sản phẩm con đã làm.
                  </p>
                </div>
              </div>
            </div>

            {/* Dark Brand Showcase Banner using Logo 1 */}
            <div className="reveal-up mt-16 rounded-[24px] bg-[#070B14] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-4 max-w-2xl">
                <BrandLogo
                  variant="dark"
                  layout="horizontal"
                  className="h-9 sm:h-10 w-auto"
                />
                <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-tight">
                  Đồng hành cùng học sinh từ ý tưởng đầu tiên đến Demo Day
                </h2>
                <p className="text-[15px] text-white/75 leading-relaxed">
                  Đội ngũ cố vấn kỹ thuật và chuyên gia giáo dục của DingDongTech luôn
                  sẵn sàng đánh giá năng lực đầu vào miễn phí và tư vấn lộ trình phù
                  hợp nhất cho từng khối lớp 10, 11, 12.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => openInfoModal({ type: "lms" })}
                  className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
                >
                  Xem thử DingDong LMS
                </button>
                <button
                  type="button"
                  onClick={() => openRegister("Trang Về chúng tôi — Đặt lịch tư vấn")}
                  className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[13.5px] font-bold tracking-wide transition-colors cursor-pointer"
                >
                  <span>ĐẶT LỊCH TƯ VẤN</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </SiteShell>
  );
}

