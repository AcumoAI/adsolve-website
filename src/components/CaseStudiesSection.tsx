"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";

interface CaseStudiesSectionProps {
  onOpenAudit: (service?: string) => void;
}

interface CaseStudy {
  id: string;
  client: string;
  tags: string[];
  headline: string;
  summary: string;
  stats: { value: string; label: string }[];
  image: string;
  cardBg: string;
  tagStyle: string;
  highlightBadge: string;
}

const filterChannels = [
  "All",
  "SEO",
  "Paid Social",
  "Brand Strategy",
  "Content",
  "Google Ads",
];

const caseStudies: CaseStudy[] = [
  {
    id: "northside-coffee",
    client: "Northside Specialty Coffee",
    tags: ["Paid Social", "Content", "SEO"],
    headline: "+340% Online Subscriptions & 4.8x Meta ROAS in 90 Days",
    summary:
      "We rebuilt Northside's social content engine around authentic origin storytelling and paired it with hyper-targeted local Meta funnels—turning an Edmonton neighbourhood roaster into a province-wide favorite.",
    stats: [
      { value: "+340%", label: "Bean Subscriptions" },
      { value: "4.8x", label: "Blended ROAS" },
      { value: "1.2M", label: "Reel Views" },
    ],
    image: "/images/case-coffee.jpg",
    cardBg:
      "bg-gradient-to-br from-[#FFFFFF] via-[#FFF7F3] to-[#F4EEFF]",
    tagStyle: "bg-[#1B0536]/7 text-[#1B0536]/80 border-[#1B0536]/12",
    highlightBadge: "+340% Online Subscriptions",
  },
  {
    id: "lumina-skincare",
    client: "Lumina Botanical Clinic",
    tags: ["Brand Strategy", "Paid Social", "Content"],
    headline: "+218% Direct-to-Consumer Revenue & 62% Lower CPA",
    summary:
      "Through a sharper premium brand narrative, scroll-stopping UGC creative sprints, and conversion-first landing pages, Lumina scaled bookings and serum sales without increasing ad waste.",
    stats: [
      { value: "+218%", label: "Monthly Revenue" },
      { value: "-62%", label: "Cost Per Acquisition" },
      { value: "3.9x", label: "Landing CVR" },
    ],
    image: "/images/case-skincare.jpg",
    cardBg:
      "bg-gradient-to-br from-[#FFFFFF] via-[#F7F1FF] to-[#EDF6FF]",
    tagStyle: "bg-[#503EDF]/8 text-[#503EDF] border-[#503EDF]/15",
    highlightBadge: "-62% Cost Per Acquisition",
  },
  {
    id: "verve-interiors",
    client: "Verve Architectural Interiors",
    tags: ["SEO", "Google Ads", "Brand Strategy"],
    headline: "47 High-Ticket Consultation Leads/Month & #1 Local Rankings",
    summary:
      "We engineered a high-intent Google Search and Local SEO moat targeting luxury renovations across Alberta—replacing inconsistent word-of-mouth with a predictable monthly consultation pipeline.",
    stats: [
      { value: "47/mo", label: "Qualified Leads" },
      { value: "#1", label: "18 Local Keywords" },
      { value: "$420k+", label: "Attributed Pipeline" },
    ],
    image: "/images/case-interiors.jpg",
    cardBg:
      "bg-gradient-to-br from-[#FFFFFF] via-[#EFF7FF] to-[#F9EEFF]",
    tagStyle: "bg-[#1B8CFC]/10 text-[#146CC9] border-[#1B8CFC]/20",
    highlightBadge: "$420k+ Attributed Pipeline",
  },
];

interface StickyCaseCardProps {
  study: CaseStudy;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onOpenAudit: (service?: string) => void;
}

function StickyCaseCard({
  study,
  index,
  total,
  progress,
  onOpenAudit,
}: StickyCaseCardProps) {
  // Exact scroll-linked transitions:
  // Each card stays 100% crisp until it's pinned and the NEXT card begins stacking over it.
  const isLast = index === total - 1;
  const steps = Math.max(total - 1, 1);
  const rangeStart = index / steps;
  const rangeEnd = Math.min((index + 1) / steps, 1);
  const targetScale = isLast ? 1 : 1 - (total - 1 - index) * 0.045;
  const targetOpacity = isLast ? 1 : 0.38;

  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);
  const contentOpacity = useTransform(
    progress,
    [rangeStart, rangeEnd],
    [1, targetOpacity]
  );

  // Subtle top peek offset for each stacked card (just like the reference motion)
  const stickyTopPx = 88 + index * 22;

  return (
    <div
      className="sticky"
      style={{
        top: `${stickyTopPx}px`,
        zIndex: index + 1,
      }}
    >
      <motion.article
        style={{
          scale,
          transformOrigin: "top center",
        }}
        className={`relative rounded-[28px] overflow-hidden text-[#1B0536] shadow-[0_28px_70px_rgba(8,2,18,0.45)] transition-shadow ${study.cardBg}`}
      >
        <motion.div
          style={{ opacity: contentOpacity }}
          className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* Left Column: Bold Title, Larger Copy, Clean Metrics, Larger CTAs */}
          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-7 sm:gap-8">
            <div className="space-y-5">
              <h3 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] tracking-[-0.03em] leading-[1.06] text-[#1B0536]">
                {study.client}
              </h3>

              <p className="text-base sm:text-lg lg:text-[1.2rem] text-[#1B0536]/78 leading-[1.58]">
                {study.summary}
              </p>
            </div>

            {/* Clean Metric Trio — No Divider Lines */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6">
              {study.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[2.1rem] text-[#1B0536] tracking-tight leading-none mb-1.5">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm text-[#1B0536]/65 font-medium leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom: Larger Dual Action Buttons */}
            <div className="flex flex-wrap items-center gap-5 pt-1">
              <button
                type="button"
                onClick={() => onOpenAudit(`Case Study: ${study.client}`)}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1B0536] text-white font-display font-semibold text-base hover:bg-[#503EDF] transition-colors shadow-[0_10px_24px_rgba(27,5,54,0.18)] cursor-pointer"
              >
                <span>View Breakdown</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenAudit(`Similar Results to ${study.client}`)}
                className="group/link inline-flex items-center gap-1.5 py-2 text-base font-display font-semibold text-[#1B0536] hover:text-[#503EDF] transition-colors cursor-pointer"
              >
                <span>Get Similar Results</span>
                <ChevronRight className="w-5 h-5 transition-transform group-hover/link:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Column: Full-Bleed Edge-to-Edge Showcase Photo (Zero Strokes/Outlines) */}
          <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[480px] overflow-hidden">
            <img
              src={study.image}
              alt={`${study.client} digital marketing campaign showcase`}
              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </motion.div>
      </motion.article>
    </div>
  );
}

export function CaseStudiesSection({ onOpenAudit }: CaseStudiesSectionProps) {
  const [selectedChannel, setSelectedChannel] = useState("All");
  const stackRef = useRef<HTMLDivElement>(null);

  const filtered =
    selectedChannel === "All"
      ? caseStudies
      : caseStudies.filter((c) => c.tags.includes(selectedChannel));

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="work"
      className="relative py-22 sm:py-28 bg-[#1B0536] text-white"
    >
      {/* Dedicated clipped background layer so position: sticky never breaks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-[#E113FC]/12 blur-3xl" />
        <div className="absolute bottom-12 right-0 w-[540px] h-[540px] rounded-full bg-[#1B8CFC]/12 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        {/* Clean Centered Section Heading (matching the reference framing) */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-display font-semibold uppercase tracking-[0.16em] text-white/85 mb-4">
            Featured Case Studies
          </span>

          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-white mb-4">
            Campaigns that turned{" "}
            <span className="adsolve-gradient-text">
              hidden gems into leaders
            </span>
          </h2>

          <p className="text-sm sm:text-base text-white/70 leading-relaxed mb-7">
            Scroll through how we pair Fortune 500 strategy with bold creative
            to build predictable revenue for ambitious brands.
          </p>

          {/* Compact Centered Channel Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {filterChannels.map((channel) => {
              const active = selectedChannel === channel;
              return (
                <button
                  key={channel}
                  type="button"
                  onClick={() => setSelectedChannel(channel)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                    active
                      ? "adsolve-gradient-bar border-transparent text-white shadow-[0_6px_20px_rgba(225,19,252,0.35)]"
                      : "bg-white/6 border-white/15 text-white/75 hover:bg-white/12 hover:text-white"
                  }`}
                >
                  {channel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky Stacking Card Track */}
        <div
          ref={stackRef}
          className="relative flex flex-col gap-16 sm:gap-24 pb-12 sm:pb-20"
        >
          {filtered.map((study, index) => (
            <StickyCaseCard
              key={study.id}
              study={study}
              index={index}
              total={filtered.length}
              progress={scrollYProgress}
              onOpenAudit={onOpenAudit}
            />
          ))}
        </div>

        {/* Centered Bottom CTA */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onOpenAudit("Full Case Study Deck")}
            className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full adsolve-gradient-bar text-white font-display font-semibold text-sm sm:text-base shadow-[0_14px_34px_rgba(225,19,252,0.3)] hover:shadow-[0_18px_40px_rgba(27,140,252,0.38)] hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>Request Full Case Study Deck</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1B0536] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
