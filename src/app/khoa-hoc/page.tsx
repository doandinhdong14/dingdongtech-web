"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  Layers,
  MapPin,
  Mic,
  Sparkles,
  Users,
} from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { BrandLogo } from "@/components/BrandLogo";
import {
  COURSE_FORMATS,
  CURRICULUM_TRACKS,
  FAQS,
  WEEKLY_SYLLABUS,
} from "@/data/content";

export default function CoursesPage() {
  const [selectedTrackId, setSelectedTrackId] = useState(
    CURRICULUM_TRACKS[0].id
  );
  const [selectedWeekIndex, setSelectedWeekIndex] = useState(0);

  const activeTrack =
    CURRICULUM_TRACKS.find((t) => t.id === selectedTrackId) ??
    CURRICULUM_TRACKS[0];
  const activeWeek = WEEKLY_SYLLABUS[selectedWeekIndex] ?? WEEKLY_SYLLABUS[0];

  return (
    <SiteShell>
      {({ lang, openRegister, openInfoModal }) => (
        <div className="pt-28 sm:pt-32 pb-20 bg-white">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
            {/* Hero Intro */}
            <div className="reveal-up grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F6F8] border border-[#E6E8EE] text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-4">
                  <GraduationCap className="w-3.5 h-3.5 text-[#FF6B00]" />
                  <span>
                    {lang === "VIE"
                      ? "Chương trình Đào tạo Flagship • Lớp 10–12"
                      : "Flagship Training • Grades 10–12"}
                  </span>
                </div>

                <h1 className="text-[36px] sm:text-[50px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#0B0F19]">
                  {lang === "VIE"
                    ? "Đào tạo AI & Vibecoding THPT trong 08 tuần"
                    : "High School AI & Vibecoding in 08 Weeks"}
                </h1>

                <p className="mt-5 text-[16px] sm:text-[17px] leading-relaxed text-[#5E6675]">
                  Từ con số 0 về lập trình, học sinh lớp 10–12 làm chủ tư duy thiết kế
                  hệ thống, điều phối mô hình AI chuyên sâu và tự tay xuất bản tối
                  thiểu <strong>03+ sản phẩm web &amp; AI chạy thật</strong> phục vụ
                  học tập, cuộc thi KHKT và hồ sơ xét tuyển đại học.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      openRegister("Trang Khóa học — Đăng ký đánh giá năng lực")
                    }
                    className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[14px] font-bold tracking-wide transition-colors cursor-pointer"
                  >
                    <span>ĐĂNG KÝ TƯ VẤN &amp; TEST ĐẦU VÀO</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <a
                    href="#syllabus-8-weeks"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F5F6F8] hover:bg-[#ECEFF4] border border-[#E6E8EE] text-[#0B0F19] text-[14px] font-semibold transition-colors"
                  >
                    <span>Xem giáo trình 08 tuần</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#E6E8EE] bg-[#070B14]">
                  <img
                    src="/images/students-collab.webp"
                    alt="Học sinh THPT thực hành Vibecoding theo nhóm tại DingDongTech"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#070B14]/85 backdrop-blur-md border border-white/15 text-white flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[#D4F638]">
                        Không cần biết code trước
                      </p>
                      <p className="text-[14px] font-semibold">
                        12 buổi thực hành dự án + Demo Day
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-[#D4F638] text-[#0B0F19] text-[12px] font-bold shrink-0">
                      08 tuần
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats Strip */}
            <div className="reveal-up mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl p-6">
                <div className="flex items-center gap-2 text-[13px] text-[#5E6675]">
                  <Clock className="w-4 h-4 text-[#FF6B00]" />
                  <span>Thời lượng chuẩn</span>
                </div>
                <p className="mt-2 text-[30px] font-bold text-[#9BC110]">08 tuần</p>
                <p className="mt-1 text-[12.5px] text-[#5E6675]">
                  16 buổi (12 buổi thực hành lab)
                </p>
              </div>

              <div className="bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl p-6">
                <div className="flex items-center gap-2 text-[13px] text-[#5E6675]">
                  <Sparkles className="w-4 h-4 text-[#FF6B00]" />
                  <span>Sản phẩm đầu ra</span>
                </div>
                <p className="mt-2 text-[30px] font-bold text-[#9BC110]">03+ dự án</p>
                <p className="mt-1 text-[12.5px] text-[#5E6675]">
                  Có Live URL &amp; GitHub cá nhân
                </p>
              </div>

              <div className="bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl p-6">
                <div className="flex items-center gap-2 text-[13px] text-[#5E6675]">
                  <Users className="w-4 h-4 text-[#FF6B00]" />
                  <span>Sĩ số lớp</span>
                </div>
                <p className="mt-2 text-[30px] font-bold text-[#9BC110]">08 – 10 bạn</p>
                <p className="mt-1 text-[12.5px] text-[#5E6675]">
                  Mentor kèm sát từng sản phẩm
                </p>
              </div>

              <div className="bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl p-6">
                <div className="flex items-center gap-2 text-[13px] text-[#5E6675]">
                  <MapPin className="w-4 h-4 text-[#FF6B00]" />
                  <span>Hình thức học</span>
                </div>
                <p className="mt-2 text-[26px] sm:text-[28px] font-bold text-[#9BC110]">
                  Hà Nội &amp; Online
                </p>
                <p className="mt-1 text-[12.5px] text-[#5E6675]">
                  Đồng bộ 100% qua DingDong LMS
                </p>
              </div>
            </div>

            {/* Section: 3 Training Tracks Detailed */}
            <section className="mt-20">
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

                    <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeTrack.modules.map((mod) => (
                        <div
                          key={mod.code}
                          className="p-4 rounded-xl bg-white border border-[#E6E8EE]"
                        >
                          <span className="inline-block font-mono text-[12px] font-bold text-[#9BC110] mb-1">
                            MODULE {mod.code}
                          </span>
                          <h4 className="text-[15.5px] font-semibold text-[#0B0F19]">
                            {mod.title}
                          </h4>
                          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5E6675]">
                            {mod.detail}
                          </p>
                        </div>
                      ))}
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

            {/* Section: Detailed 8-Week Interactive Syllabus */}
            <section id="syllabus-8-weeks" className="mt-20 pt-4">
              <div className="reveal-up max-w-2xl mb-10">
                <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-2">
                  02 • Giáo trình chi tiết từng tuần
                </p>
                <h2 className="text-[30px] sm:text-[40px] font-semibold tracking-tight text-[#0B0F19]">
                  Chi tiết lộ trình 08 Tuần Vibecode Zero-to-One
                </h2>
                <p className="mt-3 text-[15px] text-[#5E6675] leading-relaxed">
                  Bấm chọn từng tuần để xem nội dung bài học, số buổi thực hành và sản
                  phẩm bàn giao cụ thể học viên hoàn thành sau mỗi giai đoạn.
                </p>
              </div>

              <div className="reveal-up grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left: 8 Weeks Selector List */}
                <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5">
                  {WEEKLY_SYLLABUS.map((w, idx) => {
                    const isSelected = idx === selectedWeekIndex;
                    return (
                      <button
                        key={w.week}
                        type="button"
                        onClick={() => setSelectedWeekIndex(idx)}
                        className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#070B14] text-white border-[#070B14]"
                            : "bg-[#F5F6F8] text-[#0B0F19] border-[#E6E8EE] hover:bg-[#ECEFF4]"
                        }`}
                      >
                        <span
                          className={`block font-mono text-[11.5px] font-bold ${
                            isSelected ? "text-[#D4F638]" : "text-[#9BC110]"
                          }`}
                        >
                          {w.week}
                        </span>
                        <span className="block mt-1 text-[13.5px] font-semibold leading-snug line-clamp-2">
                          {w.phase}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Right: Active Week Detail */}
                <div className="lg:col-span-7 bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full bg-[#D4F638] text-[#0B0F19] text-[12px] font-bold">
                        {activeWeek.week} • {activeWeek.phase}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[12.5px] font-mono text-[#5E6675]">
                        <Calendar className="w-3.5 h-3.5" />
                        {activeWeek.sessions}
                      </span>
                    </div>

                    <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-tight text-[#0B0F19]">
                      {activeWeek.title}
                    </h3>

                    <ul className="mt-6 space-y-3">
                      {activeWeek.topics.map((topic, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-[#E6E8EE]"
                        >
                          <span className="w-6 h-6 rounded-md bg-[#F5F6F8] border border-[#E6E8EE] font-mono text-[12px] font-bold text-[#0B0F19] inline-flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <span className="text-[14.5px] leading-relaxed text-[#0B0F19]">
                            {topic}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E6E8EE] flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-[11.5px] font-mono uppercase tracking-wider text-[#5E6675]">
                        Sản phẩm đầu ra của tuần
                      </p>
                      <p className="text-[15px] font-semibold text-[#0B0F19]">
                        {activeWeek.deliverable}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openRegister(`Tư vấn giáo trình ${activeWeek.week}`)
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B0F19] hover:bg-[#0B0F19]/90 text-white text-[13px] font-semibold cursor-pointer"
                    >
                      <span>Nhận đề cương PDF</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Section: Class Formats & Ecosystem Perks */}
            <section className="mt-20">
              <div className="reveal-up max-w-2xl mb-10">
                <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-2">
                  03 • Hình thức học &amp; Đặc quyền hệ sinh thái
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

            {/* Quick Course FAQ Summary */}
            <section className="mt-20">
              <div className="reveal-up flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-2">
                    04 • Giải đáp nhanh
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FAQS.map((faq) => (
                  <div
                    key={faq.id}
                    className="reveal-up p-6 rounded-2xl bg-[#F5F6F8] border border-[#E6E8EE]"
                  >
                    <h3 className="text-[16px] font-semibold text-[#0B0F19]">
                      {faq.question}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#5E6675]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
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
                  Sẵn sàng xây dựng 03+ sản phẩm AI đầu tay trong 08 tuần?
                </h2>
                <p className="mt-3 text-[15px] text-white/75 leading-relaxed">
                  Đăng ký buổi tư vấn 1-1 miễn phí để cố vấn đánh giá định hướng, xếp
                  lớp phù hợp khối lớp 10–12 và gửi lịch khai giảng gần nhất.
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
