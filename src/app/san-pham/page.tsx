"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, ExternalLink, Layers } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
import { BrandLogo } from "@/components/BrandLogo";
import {
  ECOSYSTEM_PRODUCTS,
  ProductCategory,
} from "@/data/content";

const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Tất cả",
  "Ngoại ngữ AI",
  "Học tập & Năng suất",
  "Đời sống & Hệ sinh thái",
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("Tất cả");

  const filteredProducts =
    selectedCategory === "Tất cả"
      ? ECOSYSTEM_PRODUCTS
      : ECOSYSTEM_PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <SiteShell>
      {({ lang, openRegister, openInfoModal }) => (
        <div className="bg-white">
          <PageHero
            badge={
              lang === "VIE"
                ? "Hệ sinh thái Sản phẩm DingDongTech"
                : "DingDongTech Product Ecosystem"
            }
            title={
              lang === "VIE"
                ? "Một tài khoản. Trọn bộ công cụ AI cho học sinh"
                : "One Account. Complete AI Suite for Students"
            }
            subtitle={
              lang === "VIE"
                ? "Kết nối đồng bộ DingDong Speak, Bee IELTS, DingDong HSK, DingDong Note, DingDong Healthcare, DingDong Gift, DingDong LMS và Vibecode Studio trong một nền tảng thống nhất."
                : "Uniting DingDong Speak, Bee IELTS, DingDong HSK, DingDong Note, DingDong Healthcare, DingDong Gift, DingDong LMS, and Vibecode Studio."
            }
            image="/images/lms-modules.webp"
            imageAlt="Mô hình hệ sinh thái sản phẩm DingDongTech"
            primaryCtaLabel={
              lang === "VIE" ? "ĐĂNG KÝ TRẢI NGHIỆM" : "REQUEST ACCESS"
            }
            onPrimaryCta={() =>
              openRegister("Trang Sản phẩm — Trải nghiệm hệ sinh thái")
            }
            secondaryCtaLabel={
              lang === "VIE" ? "Xem lộ trình khóa học" : "Explore courses"
            }
            secondaryCtaHref="/khoa-hoc"
            stats={[
              { label: "Sản phẩm kết nối", value: "08+ Apps" },
              { label: "Ngoại ngữ AI", value: "Anh • Trung" },
              { label: "Quản trị học tập", value: "LMS Portal" },
              { label: "Trải nghiệm", value: "Web & Mobile" },
            ]}
          />

          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
            {/* Category Filter Pills */}
            <div className="reveal-up flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
              <div>
                <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-1">
                  01 • Danh mục ứng dụng
                </p>
                <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-tight text-[#0B0F19]">
                  Toàn bộ Hệ sinh thái Sản phẩm
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {PRODUCT_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-full text-[13.5px] font-medium border transition-colors cursor-pointer ${
                        active
                          ? "bg-[#0B0F19] text-white border-[#0B0F19]"
                          : "bg-[#F5F6F8] text-[#5E6675] border-[#E6E8EE] hover:text-[#0B0F19] hover:bg-[#ECEFF4]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Products Grid with Synchronized 16:10 Images */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, idx) => (
                <article
                  key={product.id}
                  className={`reveal-up ${
                    idx % 3 === 0
                      ? "reveal-delay-1"
                      : idx % 3 === 1
                      ? "reveal-delay-2"
                      : "reveal-delay-3"
                  } group flex flex-col justify-between bg-[#F5F6F8] hover:bg-[#ECEFF4]/85 border border-[#E6E8EE] rounded-2xl overflow-hidden transition-colors`}
                >
                  <div>
                    {/* 16:10 Synchronized Cover Image */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#070B14] border-b border-[#E6E8EE]">
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        className="w-full h-full object-cover card-image-zoom"
                      />
                      <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-[#E6E8EE] text-[11.5px] font-mono font-semibold text-[#0B0F19]">
                        {product.badge}
                      </span>
                      <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-[#070B14]/85 backdrop-blur-sm text-[11px] font-mono text-[#D4F638]">
                        {product.status}
                      </span>
                    </div>

                    <div className="p-6 sm:p-7">
                      <h3 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[#0B0F19]">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-[13.5px] font-medium text-[#FF6B00]">
                        {product.tagline}
                      </p>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-[#5E6675]">
                        {product.description}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-[#E6E8EE] pt-4">
                        {product.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-[13.5px] text-[#0B0F19]/85"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#9BC110] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2 border-t border-[#E6E8EE]/70 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => openInfoModal({ type: "product", product })}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0B0F19] hover:text-[#FF6B00] transition-colors cursor-pointer"
                    >
                      <span>Xem chi tiết</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    {product.externalUrl ? (
                      <a
                        href={product.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[12.5px] font-mono text-[#5E6675] hover:text-[#0B0F19] underline underline-offset-4"
                      >
                        <span>dingdongspeak.com</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openRegister(`Sản phẩm ${product.name}`)}
                        className="text-[12.5px] font-semibold text-[#5E6675] hover:text-[#0B0F19] cursor-pointer"
                      >
                        Trải nghiệm →
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Unified Ecosystem Flow */}
            <section className="reveal-up mt-20">
              <div className="max-w-2xl mb-8">
                <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-2">
                  02 • Kiến trúc đồng bộ
                </p>
                <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-tight text-[#0B0F19]">
                  Cách hệ sinh thái vận hành cho một học sinh THPT
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-6 rounded-2xl bg-[#F5F6F8] border border-[#E6E8EE]">
                  <span className="font-mono text-[12px] font-bold text-[#9BC110]">
                    01 • HỌC &amp; GHI CHÚ
                  </span>
                  <h3 className="mt-2 text-[18px] font-semibold text-[#0B0F19]">
                    DingDong Note + LMS + Vibecode Studio
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#5E6675]">
                    Tóm tắt kiến thức trên lớp, thực hành xây dựng sản phẩm AI và
                    lưu vết toàn bộ tiến độ bài tập tại một nơi duy nhất.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#F5F6F8] border border-[#E6E8EE]">
                  <span className="font-mono text-[12px] font-bold text-[#9BC110]">
                    02 • BỨT PHÁ NGOẠI NGỮ
                  </span>
                  <h3 className="mt-2 text-[18px] font-semibold text-[#0B0F19]">
                    DingDong Speak + Bee IELTS + DingDong HSK
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#5E6675]">
                    Luyện phản xạ nói tiếng Anh, nâng band IELTS và chinh phục HSK
                    phục vụ xét tuyển đại học và thuyết trình quốc tế.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#F5F6F8] border border-[#E6E8EE]">
                  <span className="font-mono text-[12px] font-bold text-[#9BC110]">
                    03 • CÂN BẰNG &amp; ĐỘNG LỰC
                  </span>
                  <h3 className="mt-2 text-[18px] font-semibold text-[#0B0F19]">
                    DingDong Healthcare + DingDong Gift
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#5E6675]">
                    Giữ nhịp sinh hoạt khoa học mùa thi và ghi nhận thành tích học
                    tập qua phần thưởng số minh bạch cùng phụ huynh.
                  </p>
                </div>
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
                  Kích hoạt trọn bộ hệ sinh thái sản phẩm cho học viên THPT
                </h2>
                <p className="mt-3 text-[15px] text-white/75 leading-relaxed">
                  Học viên đăng ký khóa Đào tạo AI &amp; Vibecoding được ưu tiên mở
                  quyền trải nghiệm đồng bộ DingDong LMS, DingDong Speak, Bee IELTS,
                  DingDong HSK và DingDong Note.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => openInfoModal({ type: "lms" })}
                  className="inline-flex items-center gap-2 px-5 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
                >
                  <Layers className="w-4 h-4 text-[#D4F638]" />
                  <span>Xem thử LMS</span>
                </button>
                <button
                  type="button"
                  onClick={() => openRegister("Trang Sản phẩm — Combo Hệ sinh thái")}
                  className="group inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[14px] font-bold tracking-wide transition-colors cursor-pointer"
                >
                  <span>ĐĂNG KÝ TRẢI NGHIỆM</span>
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
