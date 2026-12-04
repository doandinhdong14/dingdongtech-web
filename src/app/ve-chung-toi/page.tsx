"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
  Users,
} from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
import { BrandLogo } from "@/components/BrandLogo";

const STUDIO_GALLERY = [
  {
    image: "/images/hero-studio.webp",
    alt: "Không gian Studio Lab kính hiện đại của DingDongTech tại Hà Nội",
    badge: "Studio Lab Hà Nội",
    caption:
      "Không gian học tập thiết kế theo chuẩn studio công nghệ với trạm thực hành nhóm và khu vực trình diễn sản phẩm.",
  },
  {
    image: "/images/students-collab.webp",
    alt: "Học sinh THPT hợp tác xây dựng ứng dụng AI theo nhóm",
    badge: "Học tập Thực chiến",
    caption:
      "Học viên lớp 10–12 trao đổi kiến trúc tính năng và kiểm thử sản phẩm trực tiếp cùng cố vấn kỹ thuật.",
  },
  {
    image: "/images/student-demoday.webp",
    alt: "Học sinh THPT thuyết trình sản phẩm AI tại Demo Day",
    badge: "Ngày hội Demo Day",
    caption:
      "Cột mốc tổng kết 08 tuần nơi học sinh tự tin bảo vệ ứng dụng vận hành thực tế trước hội đồng và phụ huynh.",
  },
];

const MENTOR_PILLARS = [
  {
    role: "Cố vấn Kỹ thuật AI & Full-Stack",
    detail:
      "Các kỹ sư phần mềm thực chiến trực tiếp hướng dẫn đọc cấu trúc mã nguồn, tối ưu API và đảm bảo tính ổn định sản phẩm.",
  },
  {
    role: "Chuyên gia Sư phạm THPT & KHKT",
    detail:
      "Đồng hành chuyển hóa ý tưởng học đường thành đề tài có cấu trúc khoa học, số liệu thử nghiệm thuyết phục cho xét tuyển.",
  },
  {
    role: "Cố vấn Ngoại ngữ & Thuyết trình",
    detail:
      "Kết hợp nền tảng DingDong Speak & Bee IELTS giúp học sinh tự tin trình bày sản phẩm công nghệ bằng cả tiếng Việt và tiếng Anh.",
  },
];

export default function AboutPage() {
  return (
    <SiteShell>
      {({ lang, openRegister, openInfoModal }) => (
        <div className="bg-white">
          <PageHero
            badge={lang === "VIE" ? "Về DingDongTech" : "About DingDongTech"}
            title={
              lang === "VIE"
                ? "Chuẩn hóa năng lực AI & Vibecoding cho thế hệ THPT Việt Nam"
                : "Standardizing Applied AI & Vibecoding for High Schoolers"
            }
            subtitle={
              lang === "VIE"
                ? "DingDongTech kết nối đào tạo Vibecoding thực chiến, hệ sinh thái sản phẩm AI học đường và cổng quản trị DingDong LMS để giúp học sinh lớp 10–12 làm chủ công nghệ từ sớm."
                : "DingDongTech unites hands-on Vibecoding education, an AI student product suite, and DingDong LMS."
            }
            image="/images/hero-studio.webp"
            imageAlt="Không gian Studio Lab của DingDongTech tại Hà Nội"
            primaryCtaLabel={
              lang === "VIE"
                ? "ĐĂNG KÝ TƯ VẤN LỘ TRÌNH"
                : "BOOK CONSULTATION"
            }
            onPrimaryCta={() =>
              openRegister("Trang Về chúng tôi — Đăng ký tư vấn")
            }
            secondaryCtaLabel={
              lang === "VIE"
                ? "Khám phá hệ sinh thái sản phẩm"
                : "Explore products"
            }
            secondaryCtaHref="/san-pham"
            stats={[
              { label: "Thời lượng chuẩn", value: "08 tuần" },
              { label: "Sản phẩm đầu ra", value: "03+ dự án" },
              { label: "Hệ sinh thái", value: "08+ Apps" },
              { label: "Hình thức", value: "HN & Online" },
            ]}
          />

          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
            {/* Section 1: Philosophy 4 Pillars */}
            <section className="reveal-up">
              <div className="max-w-2xl mb-10">
                <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-2">
                  01 • Triết lý giáo dục công nghệ
                </p>
                <h2 className="text-[30px] sm:text-[38px] font-semibold tracking-tight text-[#0B0F19]">
                  Bốn trụ cột trong phương pháp đào tạo DingDongTech
                </h2>
              </div>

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
            </section>

            {/* Section 2: Synchronized Editorial Visual Gallery */}
            <section className="mt-20">
              <div className="reveal-up max-w-2xl mb-10">
                <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-2">
                  02 • Không gian &amp; Trải nghiệm thực tế
                </p>
                <h2 className="text-[30px] sm:text-[38px] font-semibold tracking-tight text-[#0B0F19]">
                  Từ phòng Studio Lab đến sân khấu Demo Day
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {STUDIO_GALLERY.map((item, idx) => (
                  <article
                    key={item.badge}
                    className={`reveal-up ${
                      idx === 0
                        ? "reveal-delay-1"
                        : idx === 1
                        ? "reveal-delay-2"
                        : "reveal-delay-3"
                    } group bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl overflow-hidden`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#070B14] border-b border-[#E6E8EE]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover card-image-zoom"
                      />
                      <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 border border-[#E6E8EE] text-[11.5px] font-semibold text-[#0B0F19]">
                        {item.badge}
                      </span>
                    </div>
                    <p className="p-6 text-[14.5px] leading-relaxed text-[#5E6675]">
                      {item.caption}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* Section 3: Mentor Team & Parent Assurance */}
            <section className="mt-20">
              <div className="reveal-up grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-5 bg-[#070B14] text-white rounded-2xl p-7 sm:p-9 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11.5px] font-mono uppercase tracking-wider text-[#D4F638] mb-5">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Đội ngũ Cố vấn</span>
                    </span>
                    <h2 className="text-[26px] sm:text-[32px] font-semibold tracking-tight leading-snug">
                      Ba nhóm chuyên gia đồng hành sát sao từng học viên
                    </h2>
                    <p className="mt-4 text-[14.5px] leading-relaxed text-white/75">
                      Mỗi lớp học giới hạn sĩ số 08–10 bạn để đảm bảo mọi học viên đều
                      được sửa lỗi kiến trúc sản phẩm và luyện phản biện trực tiếp.
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/15 flex items-center justify-between text-[13px]">
                    <span className="text-white/65">Liên hệ hợp tác trường THPT:</span>
                    <a
                      href="mailto:hello@dingdongtech.vn"
                      className="font-mono text-[#D4F638] hover:underline"
                    >
                      hello@dingdongtech.vn
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  {MENTOR_PILLARS.map((m, idx) => (
                    <div
                      key={m.role}
                      className="p-6 rounded-2xl bg-[#F5F6F8] border border-[#E6E8EE] flex items-start gap-4"
                    >
                      <span className="w-9 h-9 rounded-xl bg-white border border-[#E6E8EE] font-mono text-[13px] font-bold text-[#9BC110] inline-flex items-center justify-center shrink-0">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="text-[18px] font-semibold text-[#0B0F19]">
                          {m.role}
                        </h3>
                        <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#5E6675]">
                          {m.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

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
                <Link
                  href="/khoa-hoc"
                  className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-[13.5px] font-semibold transition-colors"
                >
                  Xem khóa học
                </Link>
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
