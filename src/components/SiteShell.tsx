"use client";

import React, { useEffect, useRef, useState } from "react";
import { Language } from "@/data/content";
import { FloatingNavbar } from "@/components/FloatingNavbar";
import { DarkFooter } from "@/components/DarkFooter";
import {
  InfoModal,
  InfoModalState,
  RegistrationModal,
  Toast,
} from "@/components/ModalsAndToast";

interface SiteShellProps {
  children: (ctx: {
    lang: Language;
    openRegister: (source?: string) => void;
    openInfoModal: (state: InfoModalState) => void;
    showToast: (message: string) => void;
  }) => React.ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  const [lang, setLang] = useState<Language>("VIE");
  const [registerOpen, setRegisterOpen] = useState(false);
  const [registerSource, setRegisterSource] = useState(
    "Chương trình Đào tạo AI & Vibecoding THPT"
  );
  const [infoModal, setInfoModal] = useState<InfoModalState>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3600);
  };

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(".reveal-up"));
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const openRegister = (source?: string) => {
    setRegisterSource(source || "Chương trình Đào tạo AI & Vibecoding THPT");
    setRegisterOpen(true);
  };

  const handleToggleLang = () => {
    setLang((prev) => {
      const next: Language = prev === "VIE" ? "ENG" : "VIE";
      showToast(
        next === "ENG"
          ? "Switched navigation & hero display to English (ENG)."
          : "Đã chuyển giao diện điều hướng & banner về Tiếng Việt (VIE)."
      );
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#0B0F19]">
      <FloatingNavbar
        lang={lang}
        onToggleLang={handleToggleLang}
        onOpenRegister={openRegister}
        onShowToast={showToast}
      />

      <main>
        {children({
          lang,
          openRegister,
          openInfoModal: setInfoModal,
          showToast,
        })}
      </main>

      <DarkFooter
        onOpenRegister={openRegister}
        onOpenLms={() => setInfoModal({ type: "lms" })}
        onOpenDingDongSpeak={() => setInfoModal({ type: "dingdongspeak" })}
        onOpenLegal={(docKey) => setInfoModal({ type: "legal", docKey })}
        onShowToast={showToast}
      />

      <RegistrationModal
        isOpen={registerOpen}
        sourceLabel={registerSource}
        onClose={() => setRegisterOpen(false)}
        onSuccess={(studentName, program) =>
          showToast(
            `Đã tiếp nhận đăng ký của ${studentName} cho "${program}". Cố vấn sẽ liên hệ qua Zalo trong 24h.`
          )
        }
      />

      <InfoModal
        state={infoModal}
        onClose={() => setInfoModal(null)}
        onOpenRegister={openRegister}
      />

      <Toast message={toastMessage} />
    </div>
  );
}

