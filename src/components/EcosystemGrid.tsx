"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ECOSYSTEM_PILLARS, Language } from "@/data/content";

interface EcosystemGridProps {
  lang: Language;
  onOpenDingDongSpeak: () => void;
  onOpenLms: () => void;
}

export function EcosystemGrid({
  lang,
  onOpenDingDongSpeak,
  onOpenLms,
}: EcosystemGridProps) {
  const heading =
    lang === "VIE"
      ? "Ba trụ cột. Một hệ sinh thái"
      : "Three Pillars. One Unified Ecosystem";
  const subtitle =
    lang === "VIE"
      ? "DingDongTech kết hợp đào tạo công nghệ thực chiến với hệ sinh thái sản phẩm AI (DingDong Speak, Bee IELTS, DingDong HSK, DingDong Note, DingDong Healthcare, DingDong Gift) và DingDong LMS."
      : "DingDongTech unites hands-on AI & Vibecoding education with AI learning products and a transparent learning operating system.";

  return (
    <section id="ecosystem" className="py-20 sm:py-24 bg-white">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="reveal-up max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-3">
            {lang === "VIE" ? "Kiến trúc Hệ sinh thái" : "Ecosystem Architecture"}
          </p>
          <h2 className="text-[32px] sm:text-[42px] font-semibold tracking-[-0.025em] leading-[1.15] text-[#0B0F19]">
            {heading}
          </h2>
          <p className="mt-4 text-[15px] sm:text-[16px] leading-relaxed text-[#5E6675]">
            {subtitle}
          </p>
        </div>

        {/* 3 Equal Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ECOSYSTEM_PILLARS.map((pillar, idx) => {
            const delayClass =
              idx === 0 ? "reveal-delay-1" : idx === 1 ? "reveal-delay-2" : "reveal-delay-3";

            return (
              <article
                key={pillar.id}
                className={`reveal-up ${delayClass} group flex flex-col justify-between bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl overflow-hidden transition-colors hover:border-[#D0D5E0]`}
              >
                <div>
                  {/* 16:10 Image with top-left badge */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#070B14]">
                    <img
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      className="w-full h-full object-cover card-image-zoom"
                    />
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-[#E6E8EE] text-[12px] font-semibold text-[#0B0F19]">
                      {pillar.badge[lang]}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7">
                    <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-[#0B0F19]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-[#5E6675]">
                      {pillar.description[lang]}
                    </p>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-1 flex flex-wrap items-center justify-between gap-3">
                  {pillar.actionType === "scroll" && (
                    <a
                      href="#vibecode"
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0B0F19] hover:text-[#FF6B00] transition-colors"
                    >
                      <span>{pillar.ctaLabel[lang]}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}

                  {pillar.actionType === "dingdongspeak" && (
                    <div className="flex flex-wrap items-center gap-4 w-full justify-between">
                      <button
                        type="button"
                        onClick={onOpenDingDongSpeak}
                        className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0B0F19] hover:text-[#FF6B00] transition-colors cursor-pointer"
                      >
                        <span>{pillar.ctaLabel[lang]}</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                      {pillar.externalUrl && (
                        <a
                          href={pillar.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[12.5px] font-mono text-[#5E6675] hover:text-[#0B0F19] underline underline-offset-4"
                        >
                          dingdongspeak.com
                        </a>
                      )}
                    </div>
                  )}

                  {pillar.actionType === "lms" && (
                    <button
                      type="button"
                      onClick={onOpenLms}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0B0F19] hover:text-[#FF6B00] transition-colors cursor-pointer"
                    >
                      <span>{pillar.ctaLabel[lang]}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Link to full Products directory */}
        <div className="reveal-up mt-10 text-center">
          <Link
            href="/san-pham"
            className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F5F6F8] hover:bg-[#ECEFF4] border border-[#E6E8EE] text-[14px] font-semibold text-[#0B0F19] transition-colors"
          >
            <span>
              {lang === "VIE"
                ? "Khám phá toàn bộ 8+ Sản phẩm trong hệ sinh thái (Bee IELTS, DingDong HSK, Note, Healthcare, Gift...)"
                : "Explore all 8+ Products in the ecosystem"}
            </span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
