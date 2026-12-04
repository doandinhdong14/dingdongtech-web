"use client";

import React, { useState } from "react";
import { Check, Copy, Sparkles, Terminal } from "lucide-react";
import { LAB_PRESETS, LabPreset, Language } from "@/data/content";

interface VibecodeLabProps {
  lang: Language;
  onShowToast: (message: string) => void;
}

function slugifyIdea(input: string): string {
  const normalized = input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return normalized.slice(0, 32) || "du_an_vibecoding";
}

function buildCustomBlueprint(idea: string): LabPreset {
  const cleanIdea = idea.trim();
  const slug = slugifyIdea(cleanIdea);

  return {
    id: `custom-${slug}`,
    label: cleanIdea,
    promptIdea: cleanIdea,
    slug,
    specCommand: `vibecode init --target="${cleanIdea.replace(/"/g, "'")}" --arch="next-gemini-supabase" --deploy="vercel"`,
    architectureSummary: `Hệ thống web ứng dụng AI thực hiện bài toán "${cleanIdea}" với giao diện tối giản tốc độ cao, luồng tương tác rõ ràng và tích hợp mô hình ngôn ngữ Gemini có kiểm soát ngữ cảnh.`,
    stack: [
      "Next.js App Router",
      "Tailwind CSS",
      "Gemini 2.5 Flash API",
      "Supabase DB",
      "Vercel Production",
    ],
    roadmap: [
      {
        step: "Bước 01 • Đặc tả PRD",
        detail: `Xác định chân dung người dùng và 3 tính năng lõi cho "${cleanIdea}".`,
      },
      {
        step: "Bước 02 • Dựng UI & Luồng",
        detail: "Tạo giao diện đáp ứng Mobile/Desktop với bộ token sạch chuẩn DingDongTech.",
      },
      {
        step: "Bước 03 • Kết nối AI & Dữ liệu",
        detail: "Thiết kế System Prompt chuyên biệt, xử lý trạng thái loading và lưu kết quả.",
      },
      {
        step: "Bước 04 • Kiểm thử & Demo",
        detail: "Đo hiệu năng thực tế, sửa lỗi biên và phát hành URL công khai.",
      },
    ],
  };
}

export function VibecodeLab({ lang, onShowToast }: VibecodeLabProps) {
  const [activePreset, setActivePreset] = useState<LabPreset>(LAB_PRESETS[0]);
  const [customInput, setCustomInput] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSelectPreset = (preset: LabPreset) => {
    setActivePreset(preset);
    setCustomInput(preset.label);
  };

  const handleGenerateCustom = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed) {
      onShowToast("Vui lòng nhập tên đề tài hoặc chọn một đề tài mẫu.");
      return;
    }
    const matchedPreset = LAB_PRESETS.find(
      (p) => p.label.toLowerCase() === trimmed.toLowerCase()
    );
    if (matchedPreset) {
      setActivePreset(matchedPreset);
    } else {
      setActivePreset(buildCustomBlueprint(trimmed));
    }
    fetch("/api/submissions/vibecode-idea", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        idea: trimmed,
        lang,
        pagePath: typeof window !== "undefined" ? window.location.pathname : "/",
      }),
    }).catch(() => {});
    onShowToast(`Đã khởi tạo đặc tả kiến trúc cho "${trimmed}".`);
  };

  const fullPromptText = `# Vibecoding Blueprint: ${activePreset.promptIdea}
# File: blueprint_${activePreset.slug}.md

## 1. Initialization Spec
${activePreset.specCommand}

## 2. Product Architecture
${activePreset.architectureSummary}

## 3. AI & Tech Stack
- ${activePreset.stack.join("\n- ")}

## 4. 4-Step Implementation Roadmap
${activePreset.roadmap.map((r) => `- ${r.step}: ${r.detail}`).join("\n")}
`;

  const handleCopyPrompt = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(fullPromptText);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = fullPromptText;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    onShowToast("Đã sao chép Prompt đặc tả Vibecoding vào bộ nhớ tạm!");
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="playground" className="py-20 sm:py-24 bg-white">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="reveal-up max-w-2xl mb-10 sm:mb-12">
          <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-3">
            Vibecode Lab • Interactive Blueprint
          </p>
          <h2 className="text-[32px] sm:text-[42px] font-semibold tracking-[-0.025em] leading-[1.15] text-[#0B0F19]">
            {lang === "VIE"
              ? "Mô phỏng kiến trúc sản phẩm Vibecoding"
              : "Vibecoding Architecture Simulator"}
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] text-[#5E6675] leading-relaxed">
            {lang === "VIE"
              ? "Chọn nhanh một đề tài hoặc tự nhập ý tưởng dự án THPT của riêng bạn để xem cách DingDongTech chuyển hóa ý tưởng thành bản đặc tả kỹ thuật chuẩn."
              : "Pick a preset or enter your own high school project idea to see how DingDongTech turns concepts into an engineering-ready specification."}
          </p>
        </div>

        {/* 2-Column 5/7 Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Panel (5/12) */}
          <div className="reveal-up lg:col-span-5 bg-[#F5F6F8] border border-[#E6E8EE] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#0B0F19] mb-4">
                <Sparkles className="w-4 h-4 text-[#FF6B00]" />
                <span>
                  {lang === "VIE" ? "Đề tài dự án mẫu (THPT)" : "Preset Student Ideas"}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {LAB_PRESETS.map((preset) => {
                  const isActive = activePreset.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-[14px] font-medium transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#0B0F19] text-white border-[#0B0F19]"
                          : "bg-white text-[#0B0F19] border-[#E6E8EE] hover:border-[#0B0F19]/40"
                      }`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span>{preset.label}</span>
                        <span
                          className={`text-[11px] font-mono ${
                            isActive ? "text-[#D4F638]" : "text-[#5E6675]"
                          }`}
                        >
                          .{preset.slug.slice(0, 12)}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Idea Input */}
            <form onSubmit={handleGenerateCustom} className="mt-7 pt-6 border-t border-[#E6E8EE]">
              <label
                htmlFor="vibecodeIdeaInput"
                className="block text-[13px] font-semibold text-[#0B0F19] mb-2"
              >
                {lang === "VIE"
                  ? "Hoặc nhập ý tưởng dự án của riêng bạn:"
                  : "Or enter your own project idea:"}
              </label>
              <div className="flex gap-2">
                <input
                  id="vibecodeIdeaInput"
                  type="text"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="VD: Web quản lý CLB Robotics trường..."
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-white border border-[#E6E8EE] text-[14px] text-[#0B0F19] placeholder:text-[#5E6675]/70 focus:outline-none focus:border-[#0B0F19]"
                />
                <button
                  type="submit"
                  className="shrink-0 px-5 py-2.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[13px] font-bold tracking-wide transition-colors cursor-pointer"
                >
                  {lang === "VIE" ? "TẠO" : "BUILD"}
                </button>
              </div>
            </form>
          </div>

          {/* Right Panel (7/12): Dark Terminal */}
          <div className="reveal-up reveal-delay-1 lg:col-span-7 bg-[#070B14] text-white rounded-2xl border border-white/10 overflow-hidden flex flex-col">
            {/* Terminal Title Bar */}
            <div className="px-5 py-3.5 bg-white/[0.04] border-b border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D4F638]" />
                </div>
                <div className="flex items-center gap-1.5 min-w-0 font-mono text-[12.5px] text-white/80 truncate">
                  <Terminal className="w-3.5 h-3.5 text-[#D4F638] shrink-0" />
                  <span className="truncate">{`blueprint_${activePreset.slug}.md`}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyPrompt}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#D4F638] hover:text-[#0B0F19] text-[12px] font-mono text-white transition-colors cursor-pointer shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Prompt</span>
                  </>
                )}
              </button>
            </div>

            {/* Terminal Body */}
            <div className="p-6 sm:p-7 space-y-6 flex-1">
              {/* Init Command */}
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/50 mb-2">
                  // Đặc tả khởi tạo chuẩn Vibecoding
                </p>
                <pre className="p-4 rounded-xl bg-black/50 border border-white/10 font-mono text-[12.5px] sm:text-[13px] leading-relaxed text-[#D4F638] whitespace-pre-wrap break-words">
                  {`$ ${activePreset.specCommand}`}
                </pre>
              </div>

              {/* Summary + Stack */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                <div className="md:col-span-7">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-white/50 mb-2">
                    // Tóm tắt kiến trúc
                  </p>
                  <p className="text-[14px] leading-relaxed text-white/85">
                    {activePreset.architectureSummary}
                  </p>
                </div>

                <div className="md:col-span-5">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-white/50 mb-2">
                    // AI &amp; Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activePreset.stack.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-md bg-white/10 border border-white/10 font-mono text-[11.5px] text-white/90"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 4-Step Implementation Roadmap */}
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/50 mb-2.5">
                  // Lộ trình triển khai 4 bước
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activePreset.roadmap.map((item) => (
                    <div
                      key={item.step}
                      className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10"
                    >
                      <p className="font-mono text-[12px] font-semibold text-[#D4F638]">
                        {item.step}
                      </p>
                      <p className="mt-1 text-[13px] leading-snug text-white/80">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

