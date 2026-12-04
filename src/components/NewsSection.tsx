"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import {
  Language,
  NEWS_ARTICLES,
  NewsArticle,
  NewsSectionFilter,
} from "@/data/content";

interface NewsSectionProps {
  lang: Language;
  onSelectArticle: (article: NewsArticle) => void;
}

const FILTER_TABS: { id: NewsSectionFilter; label: string; labelEn: string }[] = [
  { id: "all", label: "Tất cả", labelEn: "All" },
  { id: "world-ai", label: "Tin tức AI trên thế giới", labelEn: "Global AI News" },
  { id: "dingdongtech", label: "Tin tức về DingDongTech", labelEn: "DingDongTech News" },
];

export function NewsSection({ lang, onSelectArticle }: NewsSectionProps) {
  const [selectedSection, setSelectedSection] = useState<NewsSectionFilter>("all");

  const filtered =
    selectedSection === "all"
      ? [
          NEWS_ARTICLES.find((a) => a.id === "world-ai-1")!,
          NEWS_ARTICLES.find((a) => a.id === "ddt-news-1")!,
          NEWS_ARTICLES.find((a) => a.id === "ddt-news-2")!,
        ]
      : NEWS_ARTICLES.filter((article) => article.sectionType === selectedSection);

  return (
    <section id="ai-hub" className="py-20 sm:py-24 bg-white">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header + 2-Part Filter Pills */}
        <div className="reveal-up text-center max-w-2xl mx-auto mb-12">
          <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-3">
            {lang === "VIE" ? "Trung tâm Tri thức" : "Knowledge Hub"}
          </p>
          <h2 className="text-[32px] sm:text-[42px] font-semibold tracking-[-0.025em] leading-[1.15] text-[#0B0F19]">
            {lang === "VIE"
              ? "Tin tức AI Thế giới & DingDongTech"
              : "Global AI & DingDongTech News"}
          </h2>

          {/* Filter Pills */}
          <div
            className="mt-7 inline-flex flex-wrap items-center justify-center gap-2"
            role="group"
            aria-label="Lọc tin tức"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = selectedSection === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedSection(tab.id)}
                  className={`px-4 py-2 rounded-full text-[13px] font-medium border transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#0B0F19] text-white border-[#0B0F19]"
                      : "bg-[#F5F6F8] text-[#5E6675] border-[#E6E8EE] hover:text-[#0B0F19] hover:bg-[#ECEFF4]"
                  }`}
                >
                  {lang === "VIE" ? tab.label : tab.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Grid synchronized with /tin-tuc */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filtered.map((article, idx) => (
            <button
              key={article.id}
              type="button"
              onClick={() => onSelectArticle(article)}
              className={`reveal-up ${
                idx === 0
                  ? "reveal-delay-1"
                  : idx === 1
                  ? "reveal-delay-2"
                  : "reveal-delay-3"
              } group text-left bg-[#F5F6F8] hover:bg-[#ECEFF4] border border-[#E6E8EE] rounded-2xl overflow-hidden flex flex-col justify-between transition-colors cursor-pointer`}
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#070B14] border-b border-[#E6E8EE]">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    className="w-full h-full object-cover card-image-zoom"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-[#E6E8EE] text-[11px] font-mono uppercase tracking-[0.1em] text-[#0B0F19]">
                    {article.category}
                  </span>
                  {article.featured && (
                    <span
                      className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#070B14]/85 inline-flex items-center justify-center"
                      title="Bài viết nổi bật"
                    >
                      <Star className="w-3.5 h-3.5 fill-[#D4F638] text-[#D4F638]" />
                    </span>
                  )}
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3 text-[11.5px] font-mono text-[#5E6675] mb-3">
                    <span>{article.date}</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.02em] leading-snug text-[#0B0F19]">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#5E6675]">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[#E6E8EE] flex items-center justify-between text-[13.5px] font-semibold text-[#0B0F19]">
                <span>{lang === "VIE" ? "Đọc chi tiết" : "Read article"}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </button>
          ))}
        </div>

        {/* Link to full News Page */}
        <div className="reveal-up mt-10 text-center">
          <Link
            href="/tin-tuc"
            className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F5F6F8] hover:bg-[#ECEFF4] border border-[#E6E8EE] text-[14px] font-semibold text-[#0B0F19] transition-colors"
          >
            <span>
              {lang === "VIE"
                ? "Xem trang Tin tức đầy đủ (AI Thế giới & DingDongTech)"
                : "View full News Hub"}
            </span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
