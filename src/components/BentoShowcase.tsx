"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { BENTO_GALLERY, Language } from "@/data/content";

interface BentoShowcaseProps {
  lang: Language;
  onOpenRegister: (source?: string) => void;
}

export function BentoShowcase({ lang, onOpenRegister }: BentoShowcaseProps) {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered 2-line Heading */}
        <div className="reveal-up text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <h2 className="text-[32px] sm:text-[44px] font-semibold tracking-[-0.028em] leading-[1.14] text-[#0B0F19]">
            <span className="block">
              {lang === "VIE" ? "Chuẩn mực từ thực chiến" : "Built on Applied Rigor"}
            </span>
            <span className="block text-[#5E6675]">
              {lang === "VIE" ? "Dẫn lối đến tương lai" : "Built for Tomorrow"}
            </span>
          </h2>
        </div>

        {/* Asymmetric 12-col Grid: 3-col Stats Card + 9-col 3x2 Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Column (3/12): Tall Stats Card */}
          <div className="reveal-up lg:col-span-3 bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            {/* Block 1 */}
            <div className="pb-6 border-b border-[#E6E8EE]">
              <p className="text-[13px] font-medium text-[#5E6675]">
                {lang === "VIE" ? "Thời lượng khóa học" : "Program duration"}
              </p>
              <p className="mt-1.5 text-[32px] sm:text-[36px] font-bold tracking-tight leading-none text-[#9BC110]">
                {lang === "VIE" ? "08 tuần" : "08 weeks"}
              </p>
              <div className="mt-4 pt-3 border-t border-[#E6E8EE]/80 flex items-baseline justify-between gap-2">
                <span className="text-[13px] text-[#5E6675]">
                  {lang === "VIE" ? "trong đó Thực hành dự án" : "Project studio"}
                </span>
                <span className="text-[18px] font-bold text-[#9BC110]">
                  {lang === "VIE" ? "12 buổi" : "12 labs"}
                </span>
              </div>
            </div>

            {/* Block 2 */}
            <div className="py-6 border-b border-[#E6E8EE]">
              <p className="text-[13px] font-medium text-[#5E6675]">
                {lang === "VIE" ? "Sản phẩm đầu ra" : "Shipped outcomes"}
              </p>
              <p className="mt-1.5 text-[28px] sm:text-[32px] font-bold tracking-tight leading-tight text-[#9BC110]">
                {lang === "VIE" ? "từ 03+ dự án" : "03+ live apps"}
              </p>
              <p className="mt-1.5 text-[13px] text-[#5E6675]">
                {lang === "VIE" ? "triển khai thực tế / khóa" : "deployed to production / cohort"}
              </p>
            </div>

            {/* Block 3 */}
            <div className="pt-6">
              <p className="text-[13px] font-medium text-[#5E6675]">
                {lang === "VIE" ? "Hình thức & Địa điểm" : "Format & Campus"}
              </p>
              <p className="mt-1.5 text-[24px] sm:text-[26px] font-bold tracking-tight leading-snug text-[#9BC110]">
                {lang === "VIE" ? "Hà Nội & Online" : "Hanoi & Online"}
              </p>
            </div>
          </div>

          {/* Right Column (9/12): 3x2 Image Grid */}
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BENTO_GALLERY.map((item, idx) => (
              <div
                key={item.id}
                className={`reveal-up ${
                  idx % 3 === 0
                    ? "reveal-delay-1"
                    : idx % 3 === 1
                    ? "reveal-delay-2"
                    : "reveal-delay-3"
                } group relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#F5F6F8] border border-[#E6E8EE]`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover card-image-zoom"
                />
                {/* Clean by default; smooth hover caption strip */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#070B14]/90 via-[#070B14]/65 to-transparent opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#D4F638] mb-1">
                    {item.tag[lang]}
                  </span>
                  <p className="text-[13px] leading-snug text-white">
                    {item.caption[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Centered CTA */}
        <div className="reveal-up mt-12 text-center">
          <button
            type="button"
            onClick={() => onOpenRegister("Section Chuẩn mực từ thực chiến — Khám phá")}
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[14px] font-bold tracking-wide transition-colors cursor-pointer"
          >
            <span>{lang === "VIE" ? "KHÁM PHÁ" : "EXPLORE"}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}

