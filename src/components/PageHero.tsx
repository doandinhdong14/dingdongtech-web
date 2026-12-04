"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface PageHeroProps {
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  primaryCtaLabel?: string;
  onPrimaryCta?: () => void;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  stats?: { label: string; value: string }[];
}

export function PageHero({
  badge,
  title,
  subtitle,
  image,
  imageAlt,
  primaryCtaLabel,
  onPrimaryCta,
  secondaryCtaLabel,
  secondaryCtaHref,
  stats,
}: PageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden bg-[#070B14] pt-28 sm:pt-36 pb-16 sm:pb-20">
      {/* Background Image */}
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#070B14]/95 via-[#070B14]/82 to-[#070B14]/60 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-[#070B14]/40 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-[12px] font-mono uppercase tracking-wider mb-5">
              <span className="w-2 h-2 rounded-full bg-[#D4F638]" />
              <span>{badge}</span>
            </div>

            <h1 className="text-[36px] sm:text-[48px] lg:text-[56px] font-semibold text-white tracking-[-0.03em] leading-[1.09]">
              {title}
            </h1>

            <p className="mt-5 max-w-2xl text-[15.5px] sm:text-[17px] leading-relaxed text-white/80">
              {subtitle}
            </p>

            {(primaryCtaLabel || secondaryCtaLabel) && (
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {primaryCtaLabel && onPrimaryCta && (
                  <button
                    type="button"
                    onClick={onPrimaryCta}
                    className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[14px] font-bold tracking-wide transition-colors cursor-pointer"
                  >
                    <span>{primaryCtaLabel}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                )}

                {secondaryCtaLabel && secondaryCtaHref && (
                  <Link
                    href={secondaryCtaHref}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-[14px] font-semibold transition-colors backdrop-blur-sm"
                  >
                    <span>{secondaryCtaLabel}</span>
                  </Link>
                )}
              </div>
            )}
          </div>

          {stats && stats.length > 0 && (
            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/15"
                >
                  <p className="text-[11.5px] font-mono uppercase tracking-wider text-white/60">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-[22px] sm:text-[24px] font-bold text-[#D4F638] tracking-tight">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
