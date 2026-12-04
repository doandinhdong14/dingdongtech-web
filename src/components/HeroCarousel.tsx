"use client";

import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HERO_SLIDES, HERO_UI, Language } from "@/data/content";

interface HeroCarouselProps {
  lang: Language;
  onOpenRegister: (source?: string) => void;
}

export function HeroCarousel({ lang, onOpenRegister }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const ui = HERO_UI[lang];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="hero"
      className="relative w-full h-[92vh] min-h-[600px] max-h-[880px] overflow-hidden bg-[#070B14]"
    >
      {/* Background Slides (Crossfade + Ken Burns Zoom) */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            className="absolute inset-0 transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ opacity: isActive ? 1 : 0, zIndex: isActive ? 1 : 0 }}
            aria-hidden={!isActive}
          >
            <img
              key={isActive ? `${slide.id}-active` : slide.id}
              src={slide.image}
              alt={slide.alt}
              className={`w-full h-full object-cover ${
                isActive ? "hero-slide-active-img" : ""
              }`}
            />
          </div>
        );
      })}

      {/* Contrast Gradients */}
      <div
        className="absolute inset-0 z-10 bg-gradient-to-r from-black/75 via-black/45 to-black/25 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-10 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none"
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <div className="relative z-20 h-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 pt-28 pb-10 sm:pb-14 flex flex-col justify-between">
        {/* Main Title + Primary CTA */}
        <div className="my-auto max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-[12px] font-mono uppercase tracking-wider mb-5">
            <span className="w-2 h-2 rounded-full bg-[#D4F638]" />
            <span>DingDongTech • AI &amp; Vibecoding Ecosystem</span>
          </div>

          <h1 className="text-[36px] sm:text-[52px] lg:text-[64px] font-semibold text-white tracking-[-0.03em] leading-[1.08]">
            <span className="block">{currentSlide.titleLines[lang][0]}</span>
            <span className="block text-white/95">{currentSlide.titleLines[lang][1]}</span>
          </h1>

          <div className="mt-7 sm:mt-9">
            <button
              type="button"
              onClick={() => onOpenRegister(`Hero Slide ${activeIndex + 1} — Khám phá ngay`)}
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[14px] font-bold tracking-wide transition-colors cursor-pointer shadow-[0_10px_30px_rgba(212,246,56,0.22)]"
            >
              <span>{ui.ctaPrimary}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Right Middle Edge Anchor Link */}
        <a
          href="#ecosystem"
          className="hidden md:inline-flex items-center gap-2 absolute right-8 lg:right-10 top-1/2 -translate-y-1/2 text-[12px] font-mono uppercase tracking-[0.14em] text-white/85 hover:text-[#D4F638] transition-colors"
        >
          <span>{ui.exploreMore}</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </a>

        {/* Bottom Row: Left Description + Right Slide Progress Indicators */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <p className="max-w-xl text-[14px] sm:text-[15.5px] leading-relaxed text-white/85">
            {currentSlide.description[lang]}
          </p>

          {/* 3 Progress Indicators */}
          <div className="flex items-center gap-2.5 shrink-0" role="tablist" aria-label="Chọn slide Hero">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className="group py-2 cursor-pointer focus:outline-none"
                >
                  <span className="block w-14 sm:w-16 h-[3px] rounded-full bg-white/30 overflow-hidden">
                    {isActive && (
                      <span
                        key={`progress-${activeIndex}`}
                        className="block h-full bg-[#D4F638] hero-progress-fill"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

