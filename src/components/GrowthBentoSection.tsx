"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, LineChart, ShieldCheck } from "lucide-react";
import { LightbulbMark } from "./BrandMarks";

interface GrowthBentoSectionProps {
  onOpenAudit: (service?: string) => void;
}

const whyUsList = [
  "Zero lock-in retainers—we earn your trust monthly",
  "Dedicated Edmonton-based senior strategist",
  "Live 24/7 ROI & attribution dashboard",
  "Weekly creative testing & optimization sprints",
];

const chartBars = [
  { month: "M1", height: 26, label: "1.4x" },
  { month: "M2", height: 42, label: "2.1x" },
  { month: "M3", height: 55, label: "2.8x" },
  { month: "M4", height: 70, label: "3.5x" },
  { month: "M5", height: 84, label: "4.2x" },
  { month: "M6", height: 100, label: "4.8x" },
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
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1B8CFC]/10 text-[#1B8CFC] font-display font-semibold text-sm tracking-[0.14em] uppercase mb-4">
            Transparent Performance
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[1.08] text-[#1B0536] mb-4">
            Data-driven growth that{" "}
            <span className="adsolve-gradient-text">beats big budgets</span>
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-[#1B0536]/72 leading-relaxed">
            Every dollar tracked, every ad angle tested, and clear monthly
            reporting built around real revenue—not vanity impressions.
          </p>
        </motion.div>

        {/* Wide Editorial Agency Team Photo Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[1.75rem] overflow-hidden shadow-[0_20px_50px_rgba(27,5,54,0.12)] border border-[#1B0536]/8 mb-6 aspect-[16/8.5] sm:aspect-[16/7.4] bg-[#1B0536]"
        >
          <img
            src="/images/growth-team.jpg"
            alt="AdSolve Media strategists analyzing marketing campaign data in a sunlit studio"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B0536]/65 via-transparent to-transparent" />

          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/92 backdrop-blur-md text-[#1B0536] font-display font-semibold text-sm sm:text-base shadow-lg">
              <ShieldCheck className="w-4 h-4 text-[#503EDF]" />
              <span>Strategy + Creative + Analytics — Under One Roof</span>
            </span>
          </div>
        </motion.div>

        {/* 3-Column Bento Proof Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: Why Brands Stay Checklist */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-4 rounded-[1.5rem] bg-white border border-[#1B0536]/10 p-6 sm:p-7 shadow-[0_12px_34px_rgba(80,62,223,0.05)] flex flex-col justify-between"
          >
            <div>
              <p className="font-display font-bold text-xl sm:text-2xl text-[#1B0536] mb-1.5">
                Why brands stay with AdSolve
              </p>
              <p className="text-base text-[#1B0536]/65 mb-5">
                Purpose fuels strategy. Passion fuels purpose.
              </p>
              <ul className="space-y-3.5">
                {whyUsList.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-base text-[#1B0536]/85">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#503EDF] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Card 2: Deep Midnight Purple Animated Growth Chart */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="md:col-span-5 rounded-[1.5rem] bg-[#1B0536] text-white p-6 sm:p-7 shadow-[0_18px_44px_rgba(27,5,54,0.2)] flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-sm uppercase tracking-[0.16em] text-white/60 mb-1">
                  6-Month Client Benchmark
                </p>
                <p className="font-display font-bold text-2xl sm:text-3xl text-white">
                  +285% Blended Pipeline Lift
                </p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#1B8CFC]">
                <LineChart className="w-5 h-5" />
              </span>
            </div>

            {/* Custom Animated Gradient Bar Chart */}
            <div className="h-40 flex items-end justify-between gap-2.5 sm:gap-3 pt-4 pb-1 px-1">
              {chartBars.map((bar, i) => (
                <div
                  key={bar.month}
                  className="flex-1 flex flex-col items-center justify-end h-full gap-2"
                >
                  <span className="text-[0.8125rem] font-display font-semibold text-white/80">
                    {bar.label}
                  </span>
                  <div className="w-full h-28 bg-white/8 rounded-t-xl flex items-end overflow-hidden p-0.5">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${bar.height}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.1 + i * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="w-full rounded-t-lg"
                      style={{
                        background:
                          "linear-gradient(180deg, #E113FC 0%, #A638FC 50%, #1B8CFC 100%)",
                      }}
                    />
                  </div>
                  <span className="text-[0.8125rem] font-medium text-white/55">
                    {bar.month}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-4 text-sm text-white/65 leading-relaxed">
              Average return progression across active SEO + Paid Social
              retainers from month 1 audit to month 6 scale.
            </p>
          </motion.div>

          {/* Card 3: Signature Gradient Retention Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="md:col-span-3 relative overflow-hidden rounded-[1.5rem] adsolve-hero-bg text-white p-6 sm:p-7 shadow-[0_18px_44px_rgba(80,62,223,0.26)] flex flex-col justify-between"
          >
            <LightbulbMark className="pointer-events-none absolute -bottom-6 -right-4 w-32 h-36 text-white/14" />

            <div className="relative z-10">
              <span className="inline-block px-3 py-1 rounded-full bg-white/18 text-[0.8125rem] font-display font-semibold uppercase tracking-wider mb-5">
                Client Retention
              </span>
              <p className="font-display font-black text-6xl sm:text-7xl tracking-tight leading-none mb-3">
                94%
              </p>
              <p className="font-display font-semibold text-lg sm:text-xl lg:text-2xl leading-snug text-white/95">
                Partners stay with us past 12 months
              </p>
            </div>

            <p className="relative z-10 mt-6 text-sm sm:text-base text-white/80 leading-relaxed">
              Small-business agility backed by senior media buyers and
              strategists who treat your budget like their own.
            </p>
          </motion.div>
        </div>

        {/* Bottom Centered CTA */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => onOpenAudit("Custom Growth Plan")}
            className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#1B0536] text-white font-display font-semibold text-base sm:text-lg shadow-[0_14px_34px_rgba(27,5,54,0.2)] hover:bg-[#503EDF] hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>Get Your Custom Growth Plan</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full adsolve-gradient-bar text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
