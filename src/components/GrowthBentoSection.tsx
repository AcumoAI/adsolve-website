"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChartNoAxesCombined,
  CheckCircle2,
  Globe,
  ShieldCheck,
} from "lucide-react";

interface GrowthBentoSectionProps {
  onOpenAudit: (service?: string) => void;
}

const advantageCards = [
  {
    id: "global-expertise",
    icon: Globe,
    title: "Global Expertise. Personal Attention.",
    description:
      "The experience of working with leading global brands, combined with direct access to senior-level marketing expertise.",
    points: [
      "Founder-led strategy",
      "Over a decade of experience",
      "Personalized marketing solutions",
    ],
    cardClass:
      "bg-white border border-[#1B0536]/10 text-[#1B0536] shadow-[0_2px_12px_rgba(27,5,54,0.04)]",
    iconClass: "text-[#503EDF]",
    descClass: "text-[#1B0536]/68",
    dividerClass: "border-[#1B0536]/10",
    checkClass: "text-[#503EDF]",
    pointClass: "text-[#1B0536]/78",
  },
  {
    id: "business-growth",
    icon: ChartNoAxesCombined,
    title: "Business Growth. Not Just Marketing.",
    description:
      "We connect marketing decisions to business objectives, focusing on the numbers that matter to your bottom line.",
    points: [
      "Revenue-focused strategies",
      "Data-backed decisions",
      "Transparent reporting",
    ],
    cardClass: "bg-[#17042E] text-white",
    iconClass: "text-[#C82BFF]",
    descClass: "text-white/75",
    dividerClass: "border-white/14",
    checkClass: "text-[#C82BFF]",
    pointClass: "text-white/88",
  },
  {
    id: "partnership",
    icon: ShieldCheck,
    title: "A Partnership. Not Just a Service.",
    description:
      "We approach your business with the care, commitment and accountability we would expect for our own.",
    points: [
      "Honest recommendations",
      "Open communication",
      "Quality over quantity",
    ],
    cardClass: "surface-indigo text-white",
    iconClass: "text-white",
    descClass: "text-white/84",
    dividerClass: "border-white/22",
    checkClass: "text-white/90",
    pointClass: "text-white/92",
  },
];

export function GrowthBentoSection({ onOpenAudit }: GrowthBentoSectionProps) {
  return (
    <section
      id="growth"
      className="relative py-20 sm:py-28 bg-[#FAF8FF] text-[#1B0536] overflow-hidden"
    >
      <div className="site-container">
        {/* Centered Bold Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-5xl mx-auto mb-12 sm:mb-14"
        >
          <span className="inline-flex items-center gap-2 text-[#1B8CFC] font-display font-semibold text-sm tracking-[0.14em] uppercase mb-4">
            The AdSolve Advantage
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[1.08] text-[#1B0536] mb-5">
            Big-agency expertise.{" "}
            <span className="text-accent">Boutique-agency attention.</span>
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-[#1B0536]/72 leading-relaxed max-w-4xl mx-auto">
            We combine years of global brand experience with the personal
            attention of a boutique agency. Your business goals shape our
            strategy, your success drives our decisions, and your trust matters
            more than a contract.
          </p>
        </motion.div>

        {/* Wide Editorial Agency Team Photo Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl overflow-hidden border border-[#1B0536]/8 mb-6 aspect-[16/8.5] sm:aspect-[16/7.4] bg-[#1B0536]"
        >
          <img
            src="/images/growth-team.jpg"
            alt="AdSolve Media strategists collaborating on client brand growth in a sunlit studio"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* 3-Column AdSolve Advantage Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {advantageCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className={`rounded-2xl p-7 sm:p-8 lg:p-10 min-h-[25rem] md:min-h-[28rem] lg:min-h-[30rem] flex flex-col justify-between ${card.cardClass}`}
              >
                <div>
                  <Icon
                    className={`w-7 h-7 sm:w-8 sm:h-8 mb-6 ${card.iconClass}`}
                    strokeWidth={1.75}
                  />

                  <h3 className="font-display font-bold text-2xl sm:text-[1.7rem] lg:text-[1.95rem] tracking-[-0.025em] leading-[1.18] mb-4">
                    {card.title}
                  </h3>

                  <p className={`text-base sm:text-[1.05rem] lg:text-[1.125rem] leading-[1.65] max-w-[34ch] ${card.descClass}`}>
                    {card.description}
                  </p>
                </div>

                <ul
                  className={`mt-10 pt-6 border-t space-y-4 ${card.dividerClass}`}
                >
                  {card.points.map((point) => (
                    <li
                      key={point}
                      className={`flex items-center gap-3 text-base sm:text-[1.05rem] font-medium ${card.pointClass}`}
                    >
                      <CheckCircle2
                        className={`w-5 h-5 shrink-0 ${card.checkClass}`}
                        strokeWidth={1.75}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Centered CTA */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => onOpenAudit("Custom Growth Plan")}
            className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-lg bg-[#1B0536] text-white font-display font-semibold text-base sm:text-lg hover:bg-[#503EDF] transition-colors cursor-pointer"
          >
            <span>Get Your Custom Growth Plan</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-md btn-accent text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
