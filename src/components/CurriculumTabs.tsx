"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Plus } from "lucide-react";
import { CURRICULUM_TRACKS, Language } from "@/data/content";

interface CurriculumTabsProps {
  lang: Language;
  onOpenRegister: (source?: string) => void;
}

export function CurriculumTabs({ lang, onOpenRegister }: CurriculumTabsProps) {
  const [activeId, setActiveId] = useState(CURRICULUM_TRACKS[0].id);
  const [openModuleKeys, setOpenModuleKeys] = useState<Record<string, boolean>>({});
  const track =
    CURRICULUM_TRACKS.find((item) => item.id === activeId) ?? CURRICULUM_TRACKS[0];

  const toggleModule = (key: string) => {
    setOpenModuleKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id="vibecode"
      className="py-20 sm:py-24 bg-[#F5F6F8]/70 border-y border-[#E6E8EE]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-3">
              {lang === "VIE"
                ? "Chương trình Đào tạo Flagship"
                : "Flagship Training Tracks"}
            </p>
            <h2 className="text-[32px] sm:text-[42px] font-semibold tracking-[-0.025em] leading-[1.15] text-[#0B0F19]">
              {lang === "VIE"
                ? "Lộ trình Đào tạo AI & Vibecoding"
                : "AI & Vibecoding Training Tracks"}
            </h2>
            <Link
              href="/khoa-hoc#giao-trinh-16-buoi"
              className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0B0F19] hover:text-[#FF6B00] transition-colors"
            >
              <span>
                {lang === "VIE"
                  ? "Xem chi tiết giáo trình 16 buổi"
                  : "View full 16-session syllabus"}
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 3-Tab Switcher */}
          <div
            className="inline-flex flex-wrap gap-2 p-1.5 bg-white border border-[#E6E8EE] rounded-2xl"
            role="tablist"
            aria-label="Chọn lộ trình đào tạo"
          >
            {CURRICULUM_TRACKS.map((item) => {
              const isSelected = item.id === track.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(item.id)}
                  className={`px-4 py-2.5 rounded-xl text-left transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#0B0F19] text-white shadow-sm"
                      : "text-[#5E6675] hover:text-[#0B0F19] hover:bg-[#F5F6F8]"
                  }`}
                >
                  <span className="block text-[13.5px] font-semibold leading-tight">
                    {item.tabLabel}
                  </span>
                  <span
                    className={`block text-[11px] font-mono mt-0.5 ${
                      isSelected ? "text-[#D4F638]" : "text-[#5E6675]"
                    }`}
                  >
                    {item.tabMeta}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Grid 8/4 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Card (8/12): Collapsible Modules + Tools */}
          <div className="reveal-up lg:col-span-8 bg-white border border-[#E6E8EE] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F5F6F8] border border-[#E6E8EE] text-[12px] font-semibold text-[#0B0F19]">
                  {track.levelBadge}
                </span>
                <span className="text-[12.5px] font-mono text-[#5E6675]">
                  {track.duration}
                </span>
              </div>

              <h3 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-[#0B0F19]">
                {track.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#5E6675]">
                {track.description}
              </p>

              {/* 4 Compact Click-to-Expand Modules */}
              <div className="mt-6 rounded-xl border border-[#E6E8EE] bg-[#F5F6F8] divide-y divide-[#E6E8EE] overflow-hidden">
                {track.modules.map((mod) => {
                  const key = `${track.id}-${mod.code}`;
                  const isOpen = !!openModuleKeys[key];
                  return (
                    <div key={mod.code} className="bg-white">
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
                          <span className="text-[15px] font-semibold text-[#0B0F19] truncate sm:whitespace-normal">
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

            {/* Tools + Action */}
            <div className="mt-7 pt-6 border-t border-[#E6E8EE] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[12px] font-mono uppercase tracking-wider text-[#5E6675] mr-1">
                  Stack:
                </span>
                {track.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-lg bg-[#F5F6F8] border border-[#E6E8EE] text-[12px] font-mono text-[#0B0F19]"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onOpenRegister(track.tabLabel)}
                className="group shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[13px] font-bold tracking-wide transition-colors cursor-pointer"
              >
                <span>
                  {lang === "VIE"
                    ? "NHẬN TƯ VẤN LỘ TRÌNH NÀY"
                    : "REQUEST THIS TRACK"}
                </span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Right Card (4/12): Dark Outcomes Card */}
          <div className="reveal-up reveal-delay-1 lg:col-span-4 bg-[#070B14] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11.5px] font-mono uppercase tracking-wider text-[#D4F638] mb-5">
                <span>{lang === "VIE" ? "Chuẩn đầu ra" : "Track Outcomes"}</span>
              </div>

              <h3 className="text-[22px] font-semibold tracking-tight text-white">
                {lang === "VIE"
                  ? "Năng lực học viên đạt được"
                  : "What Students Graduate With"}
              </h3>

              <ul className="mt-6 space-y-4">
                {track.outcomes.map((outcome, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#D4F638] shrink-0 mt-0.5" />
                    <span className="text-[14.5px] leading-relaxed text-white/85">
                      {outcome}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex items-center justify-between text-[12.5px] font-mono text-white/65">
              <span>DingDong LMS Tracking</span>
              <span className="text-[#D4F638]">
                {track.id === "zero-to-one" ? "04 Phases • 16 Sessions" : "04 Milestones"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
