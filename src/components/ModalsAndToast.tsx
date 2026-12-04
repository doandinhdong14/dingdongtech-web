"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Layers,
  Mic,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { EcosystemProduct, LEGAL_DOCS, NewsArticle } from "@/data/content";

export type InfoModalState =
  | { type: "article"; article: NewsArticle }
  | { type: "product"; product: EcosystemProduct }
  | { type: "lms" }
  | { type: "dingdongspeak" }
  | { type: "legal"; docKey: "terms" | "privacy" | "cookies" }
  | null;

interface RegistrationModalProps {
  isOpen: boolean;
  sourceLabel: string;
  onClose: () => void;
  onSuccess: (studentName: string, program: string) => void;
}

export function RegistrationModal({
  isOpen,
  sourceLabel,
  onClose,
  onSuccess,
}: RegistrationModalProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [grade, setGrade] = useState("Lớp 10");
  const [goal, setGoal] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const submittedName = fullName.trim();
    const submittedPhone = phone.trim();
    const submittedGrade = grade;
    const submittedGoal = goal.trim();
    const selectedProgram = sourceLabel || "Đào tạo AI & Vibecoding THPT";

    setSubmitting(true);
    try {
      await fetch("/api/submissions/registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: submittedName,
          phone: submittedPhone,
          grade: submittedGrade,
          goal: submittedGoal,
          sourceLabel: selectedProgram,
          pagePath: typeof window !== "undefined" ? window.location.pathname : "",
        }),
      });
    } catch {
      // Keep UX smooth even if a transient network glitch happens
    } finally {
      setSubmitting(false);
    }

    setFullName("");
    setPhone("");
    setGrade("Lớp 10");
    setGoal("");
    onClose();
    onSuccess(submittedName, selectedProgram);
  };

  return (
    <div
      id="registerModal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070B14]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="registerModalTitle"
      onClick={onClose}
    >
      <div
        className="modal-panel relative w-full max-w-lg bg-white border border-[#E6E8EE] rounded-2xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng hộp thoại đăng ký"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F5F6F8] hover:bg-[#E6E8EE] inline-flex items-center justify-center text-[#0B0F19] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#D4F638] text-[#0B0F19] text-[11.5px] font-bold uppercase tracking-wider">
          Tư vấn lộ trình &amp; Hệ sinh thái
        </span>

        <h3
          id="registerModalTitle"
          className="mt-3 text-[24px] font-semibold tracking-tight text-[#0B0F19]"
        >
          Đăng ký trải nghiệm &amp; tư vấn
        </h3>
        <p className="mt-1.5 text-[14px] text-[#5E6675]">
          Nguồn quan tâm:{" "}
          <span className="font-semibold text-[#0B0F19]">{sourceLabel}</span>
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="regFullName"
              className="block text-[13px] font-semibold text-[#0B0F19] mb-1.5"
            >
              Họ và tên học sinh / phụ huynh <span className="text-[#FF6B00]">*</span>
            </label>
            <input
              id="regFullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Ví dụ: Nguyễn Minh Anh"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-[14px] text-[#0B0F19] focus:outline-none focus:bg-white focus:border-[#0B0F19]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="regPhone"
                className="block text-[13px] font-semibold text-[#0B0F19] mb-1.5"
              >
                Số điện thoại / Zalo <span className="text-[#FF6B00]">*</span>
              </label>
              <input
                id="regPhone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09xx xxx xxx"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-[14px] text-[#0B0F19] focus:outline-none focus:bg-white focus:border-[#0B0F19]"
              />
            </div>

            <div>
              <label
                htmlFor="regGrade"
                className="block text-[13px] font-semibold text-[#0B0F19] mb-1.5"
              >
                Khối lớp hiện tại
              </label>
              <select
                id="regGrade"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-[14px] text-[#0B0F19] focus:outline-none focus:bg-white focus:border-[#0B0F19]"
              >
                <option value="Lớp 10">Lớp 10</option>
                <option value="Lớp 11">Lớp 11</option>
                <option value="Lớp 12">Lớp 12</option>
                <option value="THCS">THCS</option>
                <option value="Sinh viên / Khác">Sinh viên / Khác</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="regGoal"
              className="block text-[13px] font-semibold text-[#0B0F19] mb-1.5"
            >
              Mục tiêu mong muốn
            </label>
            <textarea
              id="regGoal"
              rows={3}
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="VD: Học Vibecoding làm 03 dự án AI, trải nghiệm Bee IELTS / DingDong HSK / DingDong Speak..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-[14px] text-[#0B0F19] focus:outline-none focus:bg-white focus:border-[#0B0F19] resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full group inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[14px] font-bold tracking-wide transition-colors cursor-pointer"
          >
            <span>GỬI ĐĂNG KÝ TƯ VẤN</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </form>
      </div>
    </div>
  );
}

interface InfoModalProps {
  state: InfoModalState;
  onClose: () => void;
  onOpenRegister: (source?: string) => void;
}

export function InfoModal({ state, onClose, onOpenRegister }: InfoModalProps) {
  useEffect(() => {
    if (!state) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [state, onClose]);

  if (!state) return null;

  return (
    <div
      id="infoModal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070B14]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="modal-panel relative w-full max-w-2xl bg-white border border-[#E6E8EE] rounded-2xl p-6 sm:p-8 shadow-2xl max-h-[88vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng hộp thoại thông tin"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F5F6F8] hover:bg-[#E6E8EE] inline-flex items-center justify-center text-[#0B0F19] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* 1. Article Reader */}
        {state.type === "article" && (
          <div>
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#070B14] mb-5 border border-[#E6E8EE]">
              <img
                src={state.article.image}
                alt={state.article.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center gap-3 pr-10">
              <span className="px-3 py-1 rounded-full bg-[#F5F6F8] border border-[#E6E8EE] text-[11.5px] font-mono uppercase tracking-wider text-[#0B0F19]">
                {state.article.category}
              </span>
              <span className="text-[12.5px] font-mono text-[#5E6675]">
                {state.article.date} • {state.article.readTime}
              </span>
            </div>

            <h3 className="mt-4 text-[24px] sm:text-[28px] font-semibold tracking-tight leading-snug text-[#0B0F19]">
              {state.article.title}
            </h3>
            <p className="mt-2 text-[13px] font-medium text-[#5E6675]">
              Tác giả: {state.article.author}
            </p>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#0B0F19]/90">
              {state.article.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-6 p-5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE]">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#0B0F19] mb-3">
                <BookOpen className="w-4 h-4 text-[#FF6B00]" />
                <span>Điểm cốt lõi cần nhớ</span>
              </div>
              <ul className="space-y-2.5">
                {state.article.takeaways.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[14px] text-[#5E6675]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#9BC110] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* 2. Product Detail Modal */}
        {state.type === "product" && (
          <div>
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#F5F6F8] mb-5 border border-[#E6E8EE]">
              <img
                src={state.product.image}
                alt={state.product.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4F638] text-[#0B0F19] text-[11.5px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{state.product.badge}</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-[#F5F6F8] border border-[#E6E8EE] text-[11.5px] font-mono text-[#5E6675]">
                {state.product.status}
              </span>
            </div>

            <h3 className="mt-4 text-[26px] sm:text-[30px] font-semibold tracking-tight text-[#0B0F19]">
              {state.product.name}
            </h3>
            <p className="mt-1 text-[14.5px] font-medium text-[#FF6B00]">
              {state.product.tagline}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5E6675]">
              {state.product.description}
            </p>

            <div className="mt-6 p-5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE]">
              <p className="text-[12px] font-mono uppercase tracking-wider text-[#5E6675] mb-3">
                Tính năng trọng tâm
              </p>
              <ul className="space-y-2.5">
                {state.product.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[14.5px] text-[#0B0F19]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#9BC110] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E6E8EE] flex flex-wrap items-center justify-between gap-3">
              {state.product.externalUrl ? (
                <a
                  href={state.product.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0B0F19] text-white text-[13px] font-semibold hover:bg-[#0B0F19]/90 transition-colors"
                >
                  <span>Mở trang sản phẩm</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <span className="text-[13px] font-mono text-[#5E6675]">
                  Thuộc hệ sinh thái DingDongTech
                </span>
              )}

              <button
                type="button"
                onClick={() => {
                  const name = state.product.name;
                  onClose();
                  onOpenRegister(`Sản phẩm ${name}`);
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[13px] font-bold cursor-pointer"
              >
                <span>Đăng ký trải nghiệm</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* 3. DingDong LMS Portal Preview */}
        {state.type === "lms" && (
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4F638] text-[#0B0F19] text-[11.5px] font-bold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>Learning OS • Preview</span>
            </span>

            <h3 className="mt-4 text-[24px] sm:text-[28px] font-semibold tracking-tight text-[#0B0F19]">
              DingDong LMS Portal
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#5E6675]">
              Cổng quản trị học tập đồng bộ giữa Học viên – Cố vấn – Phụ huynh,
              giúp minh bạch hóa toàn bộ tiến độ dự án trong 08 tuần.
            </p>

            <div className="mt-6 rounded-xl bg-[#070B14] text-white p-5 space-y-4">
              <div className="flex items-center justify-between text-[12px] font-mono text-white/65 border-b border-white/10 pb-3">
                <span>PORTAL: COHORT_THPT_K12</span>
                <span className="text-[#D4F638]">SYNC: ACTIVE</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-lg bg-white/5 border border-white/10">
                  <p className="text-[11px] font-mono text-white/60">TIẾN ĐỘ TUẦN</p>
                  <p className="mt-1 text-[20px] font-bold text-[#D4F638]">06 / 08</p>
                  <p className="text-[12px] text-white/75">Đúng lộ trình</p>
                </div>
                <div className="p-3.5 rounded-lg bg-white/5 border border-white/10">
                  <p className="text-[11px] font-mono text-white/60">DỰ ÁN LIVE</p>
                  <p className="mt-1 text-[20px] font-bold text-white">03 Apps</p>
                  <p className="text-[12px] text-white/75">Đã deploy Vercel</p>
                </div>
                <div className="p-3.5 rounded-lg bg-white/5 border border-white/10">
                  <p className="text-[11px] font-mono text-white/60">MENTOR REVIEW</p>
                  <p className="mt-1 text-[20px] font-bold text-[#FF6B00]">9.4 / 10</p>
                  <p className="text-[12px] text-white/75">Kiến trúc &amp; UX</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[13.5px] text-[#5E6675]">
                Học viên chính thức được cấp tài khoản LMS ngay khi nhập học.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenRegister("DingDong LMS Portal Preview");
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[13px] font-bold cursor-pointer"
              >
                <span>Trải nghiệm lớp học</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* 4. DingDongSpeak Details */}
        {state.type === "dingdongspeak" && (
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F6F8] border border-[#E6E8EE] text-[#0B0F19] text-[11.5px] font-bold uppercase tracking-wider">
              <Mic className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>AI Speaking Ecosystem</span>
            </span>

            <h3 className="mt-4 text-[24px] sm:text-[28px] font-semibold tracking-tight text-[#0B0F19]">
              DingDongSpeak — Luyện giao tiếp &amp; phát âm tiếng Anh AI
            </h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#5E6675]">
              Nền tảng chuyên sâu hỗ trợ học sinh THPT luyện phản xạ hội thoại,
              chuẩn hóa âm vị thời gian thực và thực hành thuyết trình sản phẩm
              công nghệ bằng tiếng Anh.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE]">
                <p className="text-[14px] font-semibold text-[#0B0F19]">
                  Phân tích ngữ âm thời gian thực
                </p>
                <p className="mt-1 text-[13.5px] text-[#5E6675]">
                  Chỉ rõ âm tiết cần chỉnh sửa cùng độ trôi chảy và ngữ điệu câu.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE]">
                <p className="text-[14px] font-semibold text-[#0B0F19]">
                  Kịch bản Demo Day &amp; Phỏng vấn
                </p>
                <p className="mt-1 text-[13.5px] text-[#5E6675]">
                  Nhập vai hội đồng giám khảo KHKT hoặc phỏng vấn học bổng quốc tế.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E6E8EE] flex flex-wrap items-center justify-between gap-3">
              <a
                href="https://dingdongspeak.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0B0F19] text-white text-[13px] font-semibold hover:bg-[#0B0F19]/90 transition-colors"
              >
                <span>Truy cập dingdongspeak.com</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenRegister("Combo AI Vibecoding + DingDongSpeak");
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] text-[#0B0F19] text-[13px] font-bold cursor-pointer"
              >
                <span>Đăng ký gói kết hợp</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* 5. Legal & Cookie Docs */}
        {state.type === "legal" && (
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F6F8] border border-[#E6E8EE] text-[#0B0F19] text-[11.5px] font-mono uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-[#9BC110]" />
              <span>{LEGAL_DOCS[state.docKey].badge}</span>
            </span>

            <h3 className="mt-4 text-[24px] font-semibold tracking-tight text-[#0B0F19]">
              {LEGAL_DOCS[state.docKey].title}
            </h3>
            <p className="mt-1.5 text-[14.5px] text-[#5E6675]">
              {LEGAL_DOCS[state.docKey].subtitle}
            </p>

            <div className="mt-6 space-y-4">
              {LEGAL_DOCS[state.docKey].sections.map((sec) => (
                <div
                  key={sec.heading}
                  className="p-4 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE]"
                >
                  <h4 className="text-[14.5px] font-semibold text-[#0B0F19]">
                    {sec.heading}
                  </h4>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#5E6675]">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="toast-enter fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] max-w-md w-[calc(100%-2rem)] bg-[#070B14] text-white border border-white/15 rounded-2xl px-4 py-3.5 shadow-2xl flex items-center gap-3"
    >
      <span className="w-2.5 h-2.5 rounded-full bg-[#D4F638] shrink-0" />
      <p className="text-[13.5px] font-medium leading-snug">{message}</p>
    </div>
  );
}
