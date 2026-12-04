"use client";

import React, { useState } from "react";
import { ArrowUpRight, Globe, Sparkles, Star } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { NEWS_ARTICLES, NewsSectionFilter } from "@/data/content";

export default function NewsPage() {
  const [filter, setFilter] = useState<NewsSectionFilter>("all");

  const worldAiArticles = NEWS_ARTICLES.filter(
    (a) => a.sectionType === "world-ai"
  );
  const ddtArticles = NEWS_ARTICLES.filter(
    (a) => a.sectionType === "dingdongtech"
  );

  const showWorldAi = filter === "all" || filter === "world-ai";
  const showDdt = filter === "all" || filter === "dingdongtech";

  return (
    <SiteShell>
      {({ lang, openInfoModal }) => (
        <div className="pt-28 sm:pt-32 pb-20 bg-white">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
            {/* Editorial Header */}
            <div className="reveal-up max-w-3xl">
              <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-3">
                {lang === "VIE"
                  ? "Trung tâm Tin tức & Góc nhìn"
                  : "News & Insights Hub"}
              </p>
              <h1 className="text-[36px] sm:text-[50px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#0B0F19]">
                {lang === "VIE"
                  ? "Tin tức AI trên thế giới & hoạt động DingDongTech"
                  : "Global AI Updates & DingDongTech News"}
              </h1>
              <p className="mt-4 text-[16px] leading-relaxed text-[#5E6675]">
                {lang === "VIE"
                  ? "Cập nhật hai dòng thông tin chọn lọc: xu hướng công nghệ trí tuệ nhân tạo toàn cầu và những bước tiến, sự kiện Demo Day cùng sản phẩm mới từ DingDongTech."
                  : "Curated updates across two dedicated tracks: worldwide AI breakthroughs and DingDongTech milestones."}
              </p>

              {/* Quick Section Switcher */}
              <div className="mt-8 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setFilter("all")}
                  className={`px-4 py-2 rounded-full text-[13.5px] font-medium border transition-colors cursor-pointer ${
                    filter === "all"
                      ? "bg-[#0B0F19] text-white border-[#0B0F19]"
                      : "bg-[#F5F6F8] text-[#5E6675] border-[#E6E8EE] hover:text-[#0B0F19]"
                  }`}
                >
                  Cả 2 chuyên mục
                </button>
                <button
                  type="button"
                  onClick={() => setFilter("world-ai")}
                  className={`px-4 py-2 rounded-full text-[13.5px] font-medium border transition-colors cursor-pointer ${
                    filter === "world-ai"
                      ? "bg-[#0B0F19] text-white border-[#0B0F19]"
                      : "bg-[#F5F6F8] text-[#5E6675] border-[#E6E8EE] hover:text-[#0B0F19]"
                  }`}
                >
                  01 • Tin tức về AI trên thế giới
                </button>
                <button
                  type="button"
                  onClick={() => setFilter("dingdongtech")}
                  className={`px-4 py-2 rounded-full text-[13.5px] font-medium border transition-colors cursor-pointer ${
                    filter === "dingdongtech"
                      ? "bg-[#0B0F19] text-white border-[#0B0F19]"
                      : "bg-[#F5F6F8] text-[#5E6675] border-[#E6E8EE] hover:text-[#0B0F19]"
                  }`}
                >
                  02 • Tin tức về DingDongTech
                </button>
              </div>
            </div>

            {/* Part 1: Tin tức về AI trên thế giới */}
            {showWorldAi && (
              <section className="mt-14">
                <div className="reveal-up flex items-center justify-between gap-4 pb-5 border-b border-[#E6E8EE] mb-7">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-[#070B14] text-[#D4F638] inline-flex items-center justify-center">
                      <Globe className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[11.5px] font-mono uppercase tracking-[0.12em] text-[#5E6675]">
                        Phần 01
                      </p>
                      <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-tight text-[#0B0F19]">
                        Tin tức về AI trên thế giới
                      </h2>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {worldAiArticles.map((article, idx) => (
                    <button
                      key={article.id}
                      type="button"
                      onClick={() => openInfoModal({ type: "article", article })}
                      className={`reveal-up ${
                        idx === 0
                          ? "reveal-delay-1"
                          : idx === 1
                          ? "reveal-delay-2"
                          : "reveal-delay-3"
                      } group text-left bg-[#F5F6F8] hover:bg-[#ECEFF4] border border-[#E6E8EE] rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-colors cursor-pointer`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <span className="text-[11.5px] font-mono uppercase tracking-[0.12em] text-[#5E6675]">
                            {article.category}
                          </span>
                          {article.featured ? (
                            <span className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[#5E6675]">
                              <Star className="w-3.5 h-3.5 fill-[#FF6B00] text-[#FF6B00]" />
                              {article.date}
                            </span>
                          ) : (
                            <span className="font-mono text-[11.5px] text-[#5E6675]">
                              {article.date}
                            </span>
                          )}
                        </div>

                        <h3 className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.02em] leading-snug text-[#0B0F19]">
                          {article.title}
                        </h3>
                        <p className="mt-3 text-[14.5px] leading-relaxed text-[#5E6675]">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="mt-7 pt-4 border-t border-[#E6E8EE] flex items-center justify-between text-[13.5px] font-semibold text-[#0B0F19]">
                        <span>Đọc chi tiết</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Part 2: Tin tức về DingDongTech */}
            {showDdt && (
              <section className="mt-16">
                <div className="reveal-up flex items-center justify-between gap-4 pb-5 border-b border-[#E6E8EE] mb-7">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-[#D4F638] text-[#0B0F19] inline-flex items-center justify-center">
                      <Sparkles className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[11.5px] font-mono uppercase tracking-[0.12em] text-[#5E6675]">
                        Phần 02
                      </p>
                      <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-tight text-[#0B0F19]">
                        Tin tức về DingDongTech
                      </h2>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {ddtArticles.map((article, idx) => (
                    <button
                      key={article.id}
                      type="button"
                      onClick={() => openInfoModal({ type: "article", article })}
                      className={`reveal-up ${
                        idx === 0
                          ? "reveal-delay-1"
                          : idx === 1
                          ? "reveal-delay-2"
                          : "reveal-delay-3"
                      } group text-left bg-[#F5F6F8] hover:bg-[#ECEFF4] border border-[#E6E8EE] rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-colors cursor-pointer`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <span className="text-[11.5px] font-mono uppercase tracking-[0.12em] text-[#5E6675]">
                            {article.category}
                          </span>
                          {article.featured ? (
                            <span className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[#5E6675]">
                              <Star className="w-3.5 h-3.5 fill-[#FF6B00] text-[#FF6B00]" />
                              {article.date}
                            </span>
                          ) : (
                            <span className="font-mono text-[11.5px] text-[#5E6675]">
                              {article.date}
                            </span>
                          )}
                        </div>

                        <h3 className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.02em] leading-snug text-[#0B0F19]">
                          {article.title}
                        </h3>
                        <p className="mt-3 text-[14.5px] leading-relaxed text-[#5E6675]">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="mt-7 pt-4 border-t border-[#E6E8EE] flex items-center justify-between text-[13.5px] font-semibold text-[#0B0F19]">
                        <span>Đọc chi tiết</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      )}
    </SiteShell>
  );
}

