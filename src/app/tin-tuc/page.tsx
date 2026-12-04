"use client";

import React, { useState } from "react";
import { ArrowUpRight, Globe, Mail, Sparkles, Star } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
import { NEWS_ARTICLES, NewsArticle, NewsSectionFilter } from "@/data/content";

function NewsArticleCard({
  article,
  idx,
  onSelect,
}: {
  article: NewsArticle;
  idx: number;
  onSelect: (article: NewsArticle) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(article)}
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
        <span>Đọc chi tiết</span>
        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </button>
  );
}

export default function NewsPage() {
  const [filter, setFilter] = useState<NewsSectionFilter>("all");
  const [email, setEmail] = useState("");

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
      {({ lang, openInfoModal, showToast }) => (
        <div className="bg-white">
          <PageHero
            badge={
              lang === "VIE"
                ? "Trung tâm Tin tức & Góc nhìn Chuyên môn"
                : "News & Insights Hub"
            }
            title={
              lang === "VIE"
                ? "Tin tức AI Thế giới & Hoạt động DingDongTech"
                : "Global AI Updates & DingDongTech News"
            }
            subtitle={
              lang === "VIE"
                ? "Cập nhật hai dòng thông tin chọn lọc: xu hướng công nghệ trí tuệ nhân tạo toàn cầu và những bước tiến, sự kiện Demo Day cùng sản phẩm mới từ DingDongTech."
                : "Curated updates across two dedicated tracks: worldwide AI breakthroughs and DingDongTech milestones."
            }
            image="/images/news-world-ai.webp"
            imageAlt="Chuyên mục Tin tức AI Thế giới và DingDongTech"
            stats={[
              { label: "Chuyên mục 01", value: "AI Thế giới" },
              { label: "Chuyên mục 02", value: "DingDongTech" },
              { label: "Tần suất", value: "Hàng tuần" },
              { label: "Định dạng", value: "Phân tích sâu" },
            ]}
          />

          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
            {/* Quick Section Switcher */}
            <div className="reveal-up flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#E6E8EE]">
              <div className="flex flex-wrap gap-2">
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
              <span className="text-[12.5px] font-mono text-[#5E6675]">
                Bấm vào từng bài viết để đọc toàn văn
              </span>
            </div>

            {/* Part 1: Tin tức về AI trên thế giới */}
            {showWorldAi && (
              <section className="mt-12">
                <div className="reveal-up flex items-center gap-3 mb-8">
                  <span className="w-10 h-10 rounded-xl bg-[#070B14] text-[#D4F638] inline-flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-[11.5px] font-mono uppercase tracking-[0.12em] text-[#5E6675]">
                      Phần 01
                    </p>
                    <h2 className="text-[24px] sm:text-[30px] font-semibold tracking-tight text-[#0B0F19]">
                      Tin tức về AI trên thế giới
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {worldAiArticles.map((article, idx) => (
                    <NewsArticleCard
                      key={article.id}
                      article={article}
                      idx={idx}
                      onSelect={(a) => openInfoModal({ type: "article", article: a })}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Part 2: Tin tức về DingDongTech */}
            {showDdt && (
              <section className="mt-16">
                <div className="reveal-up flex items-center gap-3 mb-8">
                  <span className="w-10 h-10 rounded-xl bg-[#D4F638] text-[#0B0F19] inline-flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-[11.5px] font-mono uppercase tracking-[0.12em] text-[#5E6675]">
                      Phần 02
                    </p>
                    <h2 className="text-[24px] sm:text-[30px] font-semibold tracking-tight text-[#0B0F19]">
                      Tin tức về DingDongTech
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {ddtArticles.map((article, idx) => (
                    <NewsArticleCard
                      key={article.id}
                      article={article}
                      idx={idx}
                      onSelect={(a) => openInfoModal({ type: "article", article: a })}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Newsletter Subscription Bar */}
            <section className="reveal-up mt-16 bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 text-[12px] font-mono uppercase tracking-wider text-[#FF6B00] mb-2">
                  <Mail className="w-4 h-4" />
                  <span>Bản tin AI THPT Hàng tuần</span>
                </div>
                <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-tight text-[#0B0F19]">
                  Nhận tổng hợp tin AI thế giới &amp; lịch khai giảng mới nhất
                </h3>
                <p className="mt-2 text-[14.5px] text-[#5E6675]">
                  Dành cho phụ huynh và học sinh quan tâm xu hướng công nghệ giáo
                  dục, cuộc thi KHKT và cập nhật sản phẩm từ DingDongTech.
                </p>
              </div>

              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const submittedEmail = email.trim();
                  if (!submittedEmail) return;
                  try {
                    await fetch("/api/submissions/newsletter", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        email: submittedEmail,
                        pagePath:
                          typeof window !== "undefined" ? window.location.pathname : "/tin-tuc",
                      }),
                    });
                  } catch {
                    // ignore transient error
                  }
                  showToast(
                    `Đã đăng ký nhận bản tin AI hàng tuần tới email ${submittedEmail}.`
                  );
                  setEmail("");
                }}
                className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto lg:min-w-[400px]"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Nhập email của bạn..."
                  className="flex-1 px-4 py-3 rounded-xl bg-white border border-[#E6E8EE] text-[14px] text-[#0B0F19] focus:outline-none focus:border-[#0B0F19]"
                />
                <button
                  type="submit"
                  className="shrink-0 px-5 py-3 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[13.5px] font-bold tracking-wide transition-colors cursor-pointer"
                >
                  ĐĂNG KÝ TIN
                </button>
              </form>
            </section>
          </div>
        </div>
      )}
    </SiteShell>
  );
}
