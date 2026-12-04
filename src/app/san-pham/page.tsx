"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, ExternalLink, Sparkles } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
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
        <div className="pt-28 sm:pt-32 pb-20 bg-white">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
            {/* Editorial Page Header */}
            <div className="reveal-up max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F6F8] border border-[#E6E8EE] text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#FF6B00]" />
                <span>
                  {lang === "VIE"
                    ? "Hệ sinh thái Sản phẩm DingDongTech"
                    : "DingDongTech Product Ecosystem"}
                </span>
              </div>

              <h1 className="text-[36px] sm:text-[50px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#0B0F19]">
                {lang === "VIE"
                  ? "Một tài khoản. Trọn bộ công cụ AI cho học sinh"
                  : "One Account. Complete AI Suite for Students"}
              </h1>

              <p className="mt-4 text-[16px] sm:text-[17px] leading-relaxed text-[#5E6675]">
                {lang === "VIE"
                  ? "Từ luyện giao tiếp và thi chứng chỉ (DingDong Speak, Bee IELTS, DingDong HSK), ghi chú thông minh (DingDong Note), chăm sóc sức khỏe học đường (DingDong Healthcare) đến quà tặng tri thức (DingDong Gift) và DingDong LMS."
                  : "Uniting DingDong Speak, Bee IELTS, DingDong HSK, DingDong Note, DingDong Healthcare, DingDong Gift, DingDong LMS, and Vibecode Studio."}
              </p>

              {/* Category Filter Pills */}
              <div className="mt-8 flex flex-wrap gap-2">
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

            {/* Products Grid */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, idx) => (
                <article
                  key={product.id}
                  className={`reveal-up ${
                    idx % 3 === 0
                      ? "reveal-delay-1"
                      : idx % 3 === 1
                      ? "reveal-delay-2"
                      : "reveal-delay-3"
                  } group flex flex-col justify-between bg-[#F5F6F8] hover:bg-[#ECEFF4]/85 border border-[#E6E8EE] rounded-2xl p-6 sm:p-7 transition-colors`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full bg-white border border-[#E6E8EE] text-[11.5px] font-mono font-semibold text-[#0B0F19]">
                        {product.badge}
                      </span>
                      <span className="text-[11.5px] font-mono text-[#9BC110] font-semibold">
                        {product.status}
                      </span>
                    </div>

                    <h2 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[#0B0F19]">
                      {product.name}
                    </h2>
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

                  <div className="mt-6 pt-4 border-t border-[#E6E8EE] flex flex-wrap items-center justify-between gap-3">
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

            {/* Dark Banner CTA with Logo 1 (dark bg) */}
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

              <button
                type="button"
                onClick={() => openRegister("Trang Sản phẩm — Combo Hệ sinh thái")}
                className="group shrink-0 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[14px] font-bold tracking-wide transition-colors cursor-pointer"
              >
                <span>ĐĂNG KÝ TRẢI NGHIỆM</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </SiteShell>
  );
}

