"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { FAQS, Language } from "@/data/content";

interface FaqBarProps {
  lang: Language;
}

export function FaqBar({ lang }: FaqBarProps) {
  const [sectionOpen, setSectionOpen] = useState(false);
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({
    "faq-1": true,
  });

  const toggleSubFaq = (id: string) => {
    setOpenFaqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="faq" className="pb-20 sm:pb-24 pt-4 bg-white">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="reveal-up bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl overflow-hidden">
          {/* Signature AVES-style full-width horizontal trigger bar */}
          <button
            type="button"
            onClick={() => setSectionOpen((prev) => !prev)}
            aria-expanded={sectionOpen}
            className="w-full px-6 sm:px-9 py-6 sm:py-7 flex items-center justify-between gap-4 text-left hover:bg-[#ECEFF4] transition-colors cursor-pointer"
          >
            <div>
              <span className="block text-[20px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[#0B0F19]">
                {lang === "VIE" ? "Câu hỏi thường gặp" : "Frequently Asked Questions"}
              </span>
              <span className="block mt-1 text-[13.5px] text-[#5E6675]">
                {lang === "VIE"
                  ? "Giải đáp dành cho học sinh THPT & phụ huynh trước khi nhập học"
                  : "Answers for high school students and parents before enrollment"}
              </span>
            </div>

            <span
              className={`w-10 h-10 rounded-full bg-white border border-[#E6E8EE] inline-flex items-center justify-center shrink-0 transition-transform duration-300 ${
                sectionOpen ? "rotate-45" : "rotate-0"
              }`}
              aria-hidden="true"
            >
              <Plus className="w-5 h-5 text-[#0B0F19]" />
            </span>
          </button>

          {/* Outer CSS Grid Accordion for all 4 FAQs */}
          <div className="accordion-grid" data-open={sectionOpen}>
            <div className="accordion-inner">
              <div className="px-6 sm:px-9 pb-7 pt-2 space-y-3 border-t border-[#E6E8EE]">
                {FAQS.map((faq) => {
                  const isOpen = !!openFaqIds[faq.id];
                  return (
                    <div
                      key={faq.id}
                      className="bg-white border border-[#E6E8EE] rounded-xl overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => toggleSubFaq(faq.id)}
                        aria-expanded={isOpen}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F5F6F8]/60 transition-colors cursor-pointer"
                      >
                        <span className="text-[15px] sm:text-[16px] font-semibold text-[#0B0F19]">
                          {faq.question}
                        </span>
                        <span
                          className={`w-7 h-7 rounded-full bg-[#F5F6F8] inline-flex items-center justify-center shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-45" : "rotate-0"
                          }`}
                          aria-hidden="true"
                        >
                          <Plus className="w-4 h-4 text-[#0B0F19]" />
                        </span>
                      </button>

                      <div className="accordion-grid" data-open={isOpen}>
                        <div className="accordion-inner">
                          <p className="px-5 pb-4 text-[14.5px] leading-relaxed text-[#5E6675]">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

