"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { COURSE_PHASES, COURSE_SESSIONS } from "@/data/content";

export function CurriculumSessions() {
  const [openPhases, setOpenPhases] = useState<Record<string, boolean>>({});
  const [openSessions, setOpenSessions] = useState<Record<number, boolean>>({});

  const togglePhase = (phaseId: string) => {
    setOpenPhases((prev) => ({
      ...prev,
      [phaseId]: !prev[phaseId],
    }));
  };

  const toggleSession = (sessionNumber: number) => {
    setOpenSessions((prev) => ({
      ...prev,
      [sessionNumber]: !prev[sessionNumber],
    }));
  };

  return (
    <section
      id="giao-trinh-16-buoi"
      className="mt-20 pt-4 scroll-mt-24"
      aria-labelledby="curriculum-16-heading"
    >
      <span
        id="syllabus-8-weeks"
        className="block -mt-24 pt-24"
        aria-hidden="true"
      />

      <div className="reveal-up max-w-2xl mb-8">
        <p className="text-[12px] font-mono uppercase tracking-[0.14em] text-[#5E6675] mb-2">
          03 • Giáo trình chi tiết
        </p>
        <h2
          id="curriculum-16-heading"
          className="text-[30px] sm:text-[40px] font-semibold tracking-tight text-[#0B0F19]"
        >
          Lộ trình 16 Buổi học
        </h2>
        <p className="mt-2.5 text-[15px] text-[#5E6675]">
          Bấm vào từng giai đoạn và từng buổi để xem chi tiết nội dung học.
        </p>
      </div>

      {/* Single Clean Two-Level Accordion List */}
      <div className="reveal-up rounded-2xl border border-[#E6E8EE] bg-white overflow-hidden divide-y divide-[#E6E8EE]">
        {COURSE_PHASES.map((phase) => {
          const isPhaseOpen = !!openPhases[phase.id];
          const sessions = COURSE_SESSIONS.filter(
            (s) => s.phaseId === phase.id
          );

          return (
            <div key={phase.id}>
              {/* Collapsible Phase Header */}
              <button
                type="button"
                onClick={() => togglePhase(phase.id)}
                aria-expanded={isPhaseOpen}
                className="w-full px-5 sm:px-7 py-4 sm:py-5 bg-[#F5F6F8]/70 hover:bg-[#F5F6F8] flex items-center justify-between gap-4 text-left transition-colors cursor-pointer"
              >
                <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                  <span className="shrink-0 px-3 py-1 rounded-full bg-[#D4F638] text-[#0B0F19] text-[12px] font-bold">
                    {phase.phaseLabel} • {phase.sessionRange}
                  </span>
                  {phase.title && (
                    <span className="text-[15.5px] sm:text-[17px] font-semibold text-[#0B0F19]">
                      {phase.title}
                    </span>
                  )}
                </div>

                <span
                  className={`w-8 h-8 rounded-full bg-white border border-[#E6E8EE] inline-flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isPhaseOpen ? "rotate-45" : "rotate-0"
                  }`}
                  aria-hidden="true"
                >
                  <Plus className="w-4 h-4 text-[#0B0F19]" />
                </span>
              </button>

              {/* Expandable Phase Body: Goal + 4 Collapsible Sessions */}
              <div className="accordion-grid" data-open={isPhaseOpen}>
                <div className="accordion-inner">
                  <div className="border-t border-[#E6E8EE] bg-white">
                    {phase.goal && (
                      <div className="px-5 sm:px-7 py-3.5 bg-[#F5F6F8]/40 border-b border-[#E6E8EE] text-[13.5px] text-[#5E6675]">
                        <span className="font-semibold text-[#0B0F19]">
                          Mục tiêu:{" "}
                        </span>
                        {phase.goal}
                      </div>
                    )}

                    <div className="divide-y divide-[#E6E8EE]">
                      {sessions.map((session) => {
                        const isOpen = !!openSessions[session.sessionNumber];
                        return (
                          <div key={session.sessionNumber}>
                            <button
                              type="button"
                              onClick={() => toggleSession(session.sessionNumber)}
                              aria-expanded={isOpen}
                              className="w-full px-5 sm:px-7 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F5F6F8]/70 transition-colors cursor-pointer"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-[#0B0F19] text-[#D4F638] text-[12px] font-mono font-semibold">
                                  {session.code}
                                </span>
                                <span className="text-[15px] sm:text-[16px] font-semibold text-[#0B0F19] truncate sm:whitespace-normal">
                                  {session.title}
                                </span>
                              </div>

                              <span
                                className={`w-7 h-7 rounded-full bg-[#F5F6F8] border border-[#E6E8EE] inline-flex items-center justify-center shrink-0 transition-transform duration-300 ${
                                  isOpen ? "rotate-45" : "rotate-0"
                                }`}
                                aria-hidden="true"
                              >
                                <Plus className="w-4 h-4 text-[#0B0F19]" />
                              </span>
                            </button>

                            {/* Expandable Session Details */}
                            <div className="accordion-grid" data-open={isOpen}>
                              <div className="accordion-inner">
                                <div className="px-5 sm:px-7 pb-5 pt-1 space-y-3 text-[14px] leading-relaxed text-[#5E6675]">
                                  <p>
                                    <span className="font-semibold text-[#0B0F19]">
                                      Lý thuyết ngắn gọn:{" "}
                                    </span>
                                    {session.theory}
                                  </p>

                                  <div>
                                    <p className="font-semibold text-[#0B0F19] mb-1.5">
                                      Các node thực hành:
                                    </p>
                                    <ol className="space-y-1 pl-1">
                                      {session.nodes.map((node, idx) => (
                                        <li
                                          key={node.label}
                                          className="flex gap-2"
                                        >
                                          <span className="font-mono text-[12.5px] font-semibold text-[#9BC110] shrink-0">
                                            {idx + 1}.
                                          </span>
                                          <span>
                                            <strong className="font-semibold text-[#0B0F19]">
                                              {node.label}:
                                            </strong>{" "}
                                            {node.detail}
                                          </span>
                                        </li>
                                      ))}
                                    </ol>
                                  </div>

                                  <div className="p-3 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-[#0B0F19]">
                                    <span className="font-semibold">
                                      Đầu ra yêu cầu:{" "}
                                    </span>
                                    <span>{session.deliverable}</span>
                                  </div>
                                </div>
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
          );
        })}
      </div>
    </section>
  );
}
