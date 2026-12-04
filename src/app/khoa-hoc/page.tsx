"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Mic,
  Plus,
} from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
import { BrandLogo } from "@/components/BrandLogo";
import { CurriculumSessions } from "@/components/CurriculumSessions";
import {
  COURSE_FORMATS,
  CURRICULUM_TRACKS,
  FAQS,
} from "@/data/content";

const STUDENT_PROJECT_MILESTONES = [
  {
    code: "Giai đoạn 1",
    title: "4 Mini-App Nền tảng",
    description:
      "Portfolio, Pomodoro LocalStorage, Game Từ vựng & Flashcard AI.",
    image: "/images/illus-vibecoding-flow.jpg",
    imageAlt: "Minh họa quy trình 4 giai đoạn xây dựng sản phẩm Vibecoding",
  },
  {
    code: "Giai đoạn 2",
    title: "Sản phẩm lõi Full-stack & RAG",
    description:
      "Đăng nhập Supabase RLS, đọc tài liệu riêng (RAG) & Guardrails.",
    image: "/images/illus-ai-architecture.jpg",
    imageAlt: "Minh họa kiến trúc AI Agent, RAG và Guardrails",
  },
  {
    code: "Giai đoạn 3–4",
    title: "Sản phẩm v2.0 & Demo Day",
    description:
      "AI Agent, Evals, tối ưu chi phí token & bảo vệ trực tiếp tại Demo Day.",
    image: "/images/student-demoday.webp",
    imageAlt: "Học viên thuyết trình sản phẩm AI tại Demo Day",
  },
];

export default function CoursesPage() {
  const [selectedTrackId, setSelectedTrackId] = useState(
    CURRICULUM_TRACKS[0].id
  );
  const [openModuleKeys, setOpenModuleKeys] = useState<Record<string, boolean>>({});
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});

  const activeTrack =
    CURRICULUM_TRACKS.find((t) => t.id === selectedTrackId) ??
    CURRICULUM_TRACKS[0];

  const toggleModule = (key: string) => {
    setOpenModuleKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <SiteShell>
      {({ lang, openRegister, openInfoModal }) => (
        <div className="bg-white">
          <PageHero
            badge={
              lang === "VIE"
                ? "Chương trình Đào tạo Flagship • THCS, THPT & Sinh viên"
                : "Flagship Training • Middle School, High School & University"
            }
            title={
              lang === "VIE"
                ? "Đào tạo AI & Vibecoding thực chiến trong 08 tuần"
                : "Applied AI & Vibecoding in 08 Weeks"
            }
            subtitle={
              lang === "VIE"
                ? "Dành cho học sinh THCS, THPT và sinh viên đại học: làm chủ Vibecoding và tự tay xuất bản sản phẩm AI chạy thật sau 16 buổi."
                : "For middle school, high school, and university learners: master Vibecoding and ship real AI apps in 16 sessions."
            }
            image="/images/students-collab.webp"
            imageAlt="Học viên thực hành Vibecoding tại DingDongTech"
            primaryCtaLabel={
              lang === "VIE"
                ? "ĐĂNG KÝ TƯ VẤN & TEST ĐẦU VÀO"
                : "BOOK FREE ASSESSMENT"
            }
            onPrimaryCta={() =>
              openRegister("Trang Khóa học — Đăng ký đánh giá năng lực")
            }
            secondaryCtaLabel={
              lang === "VIE" ? "Xem giáo trình 16 buổi" : "View 16-session syllabus"
            }
            secondaryCtaHref="#giao-trinh-16-buoi"
            stats={[
              { label: "Thời lượng chuẩn", value: "08 tuần" },
              { label: "Sản phẩm đầu ra", value: "03+ dự án" },
              { label: "Sĩ số tối đa", value: "08 – 10 bạn" },
              { label: "Hình thức học", value: "HN & Online" },
            ]}
          />

          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
            {/* Section 1: 3 Training Tracks Detailed */}
            <section>
              <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div className="max-w-2xl">
                  <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-2">
                    01 • Lựa chọn lộ trình phù hợp
                  </p>
                  <h2 className="text-[30px] sm:text-[40px] font-semibold tracking-tight text-[#0B0F19]">
                    03 Lộ trình Đào tạo Chuyên biệt
                  </h2>
                </div>

                {/* Track Tabs */}
                <div className="inline-flex flex-wrap gap-2 p-1.5 bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl">
                  {CURRICULUM_TRACKS.map((track) => {
                    const isSelected = track.id === activeTrack.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => setSelectedTrackId(track.id)}
                        className={`px-4 py-2.5 rounded-xl text-left transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#0B0F19] text-white shadow-sm"
                            : "text-[#5E6675] hover:text-[#0B0F19] hover:bg-white"
                        }`}
                      >
                        <span className="block text-[13.5px] font-semibold">
                          {track.tabLabel}
                        </span>
                        <span
                          className={`block text-[11px] font-mono mt-0.5 ${
                            isSelected ? "text-[#D4F638]" : "text-[#5E6675]"
                          }`}
                        >
                          {track.tabMeta}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Track Detail Card 8/4 */}
              <div className="reveal-up grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-8 bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full bg-white border border-[#E6E8EE] text-[12px] font-semibold text-[#0B0F19]">
                        {activeTrack.levelBadge}
                      </span>
                      <span className="text-[12.5px] font-mono text-[#5E6675]">
                        {activeTrack.duration}
                      </span>
                    </div>

                    <h3 className="text-[24px] sm:text-[28px] font-semibold tracking-tight text-[#0B0F19]">
                      {activeTrack.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#5E6675]">
                      {activeTrack.description}
                    </p>

                    <div className="mt-6 rounded-xl border border-[#E6E8EE] bg-white divide-y divide-[#E6E8EE] overflow-hidden">
                      {activeTrack.modules.map((mod) => {
                        const key = `${activeTrack.id}-${mod.code}`;
                        const isOpen = !!openModuleKeys[key];
                        return (
                          <div key={mod.code}>
                            <button
                              type="button"
                              onClick={() => toggleModule(key)}
                              aria-expanded={isOpen}
                              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F5F6F8]/70 transition-colors cursor-pointer"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="font-mono text-[12px] font-bold text-[#9BC110] shrink-0">
                                  {mod.code}
                                </span>
                                <span className="text-[15px] font-semibold text-[#0B0F19]">
                                  {mod.title}
                                </span>
                              </div>
                              <span
                                className={`w-6 h-6 rounded-full bg-[#F5F6F8] border border-[#E6E8EE] inline-flex items-center justify-center shrink-0 transition-transform duration-300 ${
                                  isOpen ? "rotate-45" : "rotate-0"
                                }`}
                                aria-hidden="true"
                              >
                                <Plus className="w-3.5 h-3.5 text-[#0B0F19]" />
                              </span>
                            </button>
                            <div className="accordion-grid" data-open={isOpen}>
                              <div className="accordion-inner">
                                <p className="px-4 pb-3.5 pt-0.5 text-[13.5px] leading-relaxed text-[#5E6675]">
                                  {mod.detail}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-7 pt-6 border-t border-[#E6E8EE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[12px] font-mono uppercase tracking-wider text-[#5E6675] mr-1">
                        Công cụ:
                      </span>
                      {activeTrack.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2.5 py-1 rounded-lg bg-white border border-[#E6E8EE] text-[12px] font-mono text-[#0B0F19]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => openRegister(`Khóa học: ${activeTrack.tabLabel}`)}
                      className="group shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[13px] font-bold tracking-wide transition-colors cursor-pointer"
                    >
                      <span>ĐĂNG KÝ LỘ TRÌNH NÀY</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>

                {/* Outcomes Dark Card */}
                <div className="lg:col-span-4 bg-[#070B14] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11.5px] font-mono uppercase tracking-wider text-[#D4F638] mb-5">
                      Chuẩn đầu ra
                    </span>
                    <h3 className="text-[22px] font-semibold tracking-tight">
                      Học viên đạt được gì?
                    </h3>
                    <ul className="mt-6 space-y-4">
                      {activeTrack.outcomes.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#D4F638] shrink-0 mt-0.5" />
                          <span className="text-[14.5px] leading-relaxed text-white/85">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/15 flex items-center justify-between text-[12px] font-mono text-white/65">
                    <span>Demo Day Showcase</span>
                    <span className="text-[#D4F638]">100% Live Product</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: 3 Student Project Milestones with Synchronized Images */}
            <section className="mt-20">
              <div className="reveal-up max-w-2xl mb-10">
                <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-2">
                  02 • Sản phẩm học viên hoàn thành
                </p>
                <h2 className="text-[30px] sm:text-[40px] font-semibold tracking-tight text-[#0B0F19]">
                  03+ Dự án Thực chiến Triển khai Công khai
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {STUDENT_PROJECT_MILESTONES.map((proj, idx) => (
                  <article
                    key={proj.code}
                    className={`reveal-up ${
                      idx === 0
                        ? "reveal-delay-1"
                        : idx === 1
                        ? "reveal-delay-2"
                        : "reveal-delay-3"
                    } group bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl overflow-hidden flex flex-col`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#070B14]">
                      <img
                        src={proj.image}
                        alt={proj.imageAlt}
                        className="w-full h-full object-cover card-image-zoom"
                      />
                      <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 border border-[#E6E8EE] text-[11.5px] font-mono font-semibold text-[#0B0F19]">
                        {proj.code}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-[19px] font-semibold text-[#0B0F19]">
                        {proj.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#5E6675]">
                        {proj.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Section 3: Detailed 16-Session Curriculum */}
            <CurriculumSessions />

            {/* Section 4: Class Formats & Ecosystem Perks */}
            <section className="mt-20">
              <div className="reveal-up max-w-2xl mb-10">
                <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-2">
                  04 • Hình thức học &amp; Đặc quyền hệ sinh thái
                </p>
                <h2 className="text-[30px] sm:text-[40px] font-semibold tracking-tight text-[#0B0F19]">
                  Linh hoạt Hà Nội &amp; Online, đồng bộ hệ sinh thái
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {COURSE_FORMATS.map((fmt) => (
                  <div
                    key={fmt.id}
                    className="reveal-up bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-white border border-[#E6E8EE] text-[11.5px] font-mono font-semibold text-[#0B0F19] mb-4">
                        {fmt.badge}
                      </span>
                      <h3 className="text-[20px] font-semibold text-[#0B0F19]">
                        {fmt.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] font-medium text-[#FF6B00]">
                        {fmt.schedule}
                      </p>
                      <p className="mt-1 text-[13px] font-mono text-[#5E6675]">
                        {fmt.classSize}
                      </p>

                      <ul className="mt-5 space-y-2.5 pt-4 border-t border-[#E6E8EE]">
                        {fmt.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[14px] text-[#5E6675]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#9BC110] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}

                {/* Ecosystem Perks Card */}
                <div className="reveal-up bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#D4F638] text-[11.5px] font-mono font-bold text-[#0B0F19] mb-4">
                      Đặc quyền học viên
                    </span>
                    <h3 className="text-[20px] font-semibold text-[#0B0F19]">
                      Kết nối toàn hệ sinh thái DingDongTech
                    </h3>
                    <div className="mt-5 space-y-3.5">
                      <button
                        type="button"
                        onClick={() => openInfoModal({ type: "lms" })}
                        className="w-full text-left p-3.5 rounded-xl bg-white border border-[#E6E8EE] hover:border-[#0B0F19]/40 transition-colors cursor-pointer flex items-start gap-3"
                      >
                        <Layers className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[14px] font-semibold text-[#0B0F19]">
                            DingDong LMS Portal
                          </p>
                          <p className="text-[12.5px] text-[#5E6675]">
                            Theo dõi tiến độ tuần &amp; báo cáo phụ huynh
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => openInfoModal({ type: "dingdongspeak" })}
                        className="w-full text-left p-3.5 rounded-xl bg-white border border-[#E6E8EE] hover:border-[#0B0F19]/40 transition-colors cursor-pointer flex items-start gap-3"
                      >
                        <Mic className="w-4 h-4 text-[#9BC110] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[14px] font-semibold text-[#0B0F19]">
                            DingDong Speak &amp; Sản phẩm AI
                          </p>
                          <p className="text-[12.5px] text-[#5E6675]">
                            Luyện thuyết trình Demo Day &amp; học tập thông minh
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>

                  <Link
                    href="/san-pham"
                    className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0B0F19] hover:text-[#FF6B00]"
                  >
                    <span>Xem toàn bộ 8+ sản phẩm</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>

            {/* Section 5: Quick Course FAQ Summary */}
            <section className="mt-20">
              <div className="reveal-up flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-2">
                    05 • Giải đáp nhanh
                  </p>
                  <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-tight text-[#0B0F19]">
                    Câu hỏi thường gặp về khóa học
                  </h2>
                </div>
                <Link
                  href="/#playground"
                  className="text-[14px] font-semibold text-[#0B0F19] hover:text-[#FF6B00] inline-flex items-center gap-1"
                >
                  <span>Thử Vibecode Lab ngay</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="rounded-2xl border border-[#E6E8EE] bg-white divide-y divide-[#E6E8EE] overflow-hidden">
                {FAQS.map((faq) => {
                  const isOpen = !!openFaqIds[faq.id];
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        onClick={() => toggleFaq(faq.id)}
                        aria-expanded={isOpen}
                        className="w-full px-5 sm:px-7 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F5F6F8]/70 transition-colors cursor-pointer"
                      >
                        <span className="text-[15.5px] font-semibold text-[#0B0F19]">
                          {faq.question}
                        </span>
                        <span
                          className={`w-7 h-7 rounded-full bg-[#F5F6F8] border border-[#E6E8EE] inline-flex items-center justify-center shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-45" : "rotate-0"
                          }`}
                          aria-hidden="true"
                        >
                          <Plus className="w-4 h-4 text-[#0B0F19]" />
                        </span>
                      </button>
                      <div className="accordion-grid" data-open={isOpen}>
                        <div className="accordion-inner">
                          <p className="px-5 sm:px-7 pb-5 pt-0.5 text-[14px] leading-relaxed text-[#5E6675]">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Dark Banner CTA with Logo 1 */}
            <div className="reveal-up mt-16 rounded-[24px] bg-[#070B14] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <BrandLogo
                  variant="dark"
                  layout="horizontal"
                  className="h-9 sm:h-10 w-auto mb-5"
                />
                <h2 className="text-[26px] sm:text-[34px] font-semibold tracking-tight leading-tight">
                  Sẵn sàng xây dựng sản phẩm AI đầu tay trong 16 buổi?
                </h2>
                <p className="mt-3 text-[15px] text-white/75 leading-relaxed">
                  Đăng ký tư vấn 1-1 miễn phí để chọn lộ trình phù hợp (THCS, THPT hoặc
                  Sinh viên Đại học) tại Hà Nội hoặc Online.
                </p>
              </div>

              <button
                type="button"
                onClick={() => openRegister("Trang Khóa học — CTA cuối trang")}
                className="group shrink-0 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[14px] font-bold tracking-wide transition-colors cursor-pointer"
              >
                <span>ĐĂNG KÝ KHÓA HỌC NGAY</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </SiteShell>
  );
}
