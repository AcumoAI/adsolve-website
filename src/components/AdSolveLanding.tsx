"use client";

import React, { useState } from "react";
import { HeroSection } from "./HeroSection";
import { ServicesSection } from "./ServicesSection";
import { CaseStudiesSection } from "./CaseStudiesSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { GrowthBentoSection } from "./GrowthBentoSection";
import { CtaFooterSection } from "./CtaFooterSection";
import { AuditModal } from "./AuditModal";

export function AdSolveLanding() {
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState<string | undefined>(
    undefined
  );

  const handleOpenAudit = (service?: string) => {
    setSelectedInterest(service);
    setAuditModalOpen(true);
  };

  return (
    <main className="min-h-screen w-full overflow-x-clip">
      <HeroSection onOpenAudit={handleOpenAudit} />
      <ServicesSection onOpenAudit={handleOpenAudit} />
      <CaseStudiesSection onOpenAudit={handleOpenAudit} />
      <TestimonialsSection />
      <GrowthBentoSection onOpenAudit={handleOpenAudit} />
      <CtaFooterSection onOpenAudit={handleOpenAudit} />

      <AuditModal
        isOpen={auditModalOpen}
        initialInterest={selectedInterest}
        onClose={() => setAuditModalOpen(false)}
      />
    </main>
  );
}
