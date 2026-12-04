"use client";

import React from "react";
import { SiteShell } from "@/components/SiteShell";
import { HeroCarousel } from "@/components/HeroCarousel";
import { EcosystemGrid } from "@/components/EcosystemGrid";
import { BentoShowcase } from "@/components/BentoShowcase";
import { CurriculumTabs } from "@/components/CurriculumTabs";
import { VibecodeLab } from "@/components/VibecodeLab";
import { NewsSection } from "@/components/NewsSection";
import { FaqBar } from "@/components/FaqBar";

export default function HomePage() {
  return (
    <SiteShell>
      {({ lang, openRegister, openInfoModal, showToast }) => (
        <>
          <HeroCarousel lang={lang} onOpenRegister={openRegister} />

          <EcosystemGrid
            lang={lang}
            onOpenDingDongSpeak={() => openInfoModal({ type: "dingdongspeak" })}
            onOpenLms={() => openInfoModal({ type: "lms" })}
          />

          <BentoShowcase lang={lang} onOpenRegister={openRegister} />

          <CurriculumTabs lang={lang} onOpenRegister={openRegister} />

          <VibecodeLab lang={lang} onShowToast={showToast} />

          <NewsSection
            lang={lang}
            onSelectArticle={(article) =>
              openInfoModal({ type: "article", article })
            }
          />

          <FaqBar lang={lang} />
        </>
      )}
    </SiteShell>
  );
}
