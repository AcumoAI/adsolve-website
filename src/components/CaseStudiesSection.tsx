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
    id: "natural-skincare",
    client: "More Sales. Less Ad Spend.",
    tags: ["Paid Social", "Content"],
    headline: "+50% Online Purchases & 46% Lower Cost Per Purchase in 7 Days",
    summary:
      "A natural skincare brand was struggling with high customer acquisition costs. We restructured its Meta Ads campaigns, refreshed ad creatives and refined audience targeting to increase online purchases while reducing advertising costs — all in just seven days.",
    stats: [
      { value: "+50%", label: "Online Purchases" },
      { value: "−46%", label: "Cost Per Purchase" },
      { value: "−19%", label: "Ad Spend" },
    ],
    image: "/images/case-skincare-natural.jpg",
    cardBg: "bg-white",
    tagStyle: "bg-[#1B0536]/7 text-[#1B0536]/80 border-[#1B0536]/12",
    highlightBadge: "+50% Online Purchases",
  },
  {
    id: "automotive-detailing",
    client: "Double the Customers. More Than Double the Revenue.",
    tags: ["Paid Social", "SEO", "Google Ads"],
    headline: "2x Customer Base & 2.3x Sales Revenue in 30 Days",
    summary:
      "An Alberta-based automotive detailing business struggled to reach new customers despite offering exceptional services. We combined targeted digital advertising, local search optimization and reputation management to increase customer acquisition and drive revenue growth in just 30 days.",
    stats: [
      { value: "2x", label: "Customer Base" },
      { value: "2.3x", label: "Sales Revenue" },
      { value: "+73%", label: "Online Actions" },
    ],
    image: "/images/case-automotive.jpg",
    cardBg: "bg-[#F1ECFF]",
    tagStyle: "bg-[#503EDF]/8 text-[#503EDF] border-[#503EDF]/15",
    highlightBadge: "2.3x Sales Revenue",
  },
  {
    id: "mechanical-services",
    client: "From Hidden Online to Highly Visible Locally.",
    tags: ["SEO", "Brand Strategy", "Google Ads"],
    headline: "1,677 Website Sessions, 543 Phone Calls & +428% Review Growth",
    summary:
      "An established mechanical services company had over a decade of industry experience but minimal online visibility. We redesigned its website, strengthened its local search presence and built a cohesive digital strategy to increase visibility, customer inquiries and brand credibility.",
    stats: [
      { value: "1,677", label: "Website Sessions" },
      { value: "543", label: "Phone Calls" },
      { value: "+428%", label: "Review Growth" },
    ],
    image: "/images/case-mechanical.jpg",
    cardBg: "bg-[#E6F2FF]",
    tagStyle: "bg-[#1B8CFC]/10 text-[#146CC9] border-[#1B8CFC]/20",
    highlightBadge: "+428% Review Growth",
  },
  {
    id: "vocal-coach-seo",
    client: "From Global Recognition to Global Search Authority.",
    tags: ["SEO", "Content", "Brand Strategy"],
    headline: "+41% Organic Traffic Growth & 100+ #1 Search Rankings",
    summary:
      "An internationally recognized vocal coach with an established digital course business relied heavily on branded searches to attract website visitors. We developed a comprehensive SEO and content strategy to reach new audiences, increase organic discoverability and secure visibility across traditional and AI-powered search results.",
    stats: [
      { value: "+41%", label: "Organic Traffic Growth in 3 Months" },
      { value: "100+", label: "#1 Search Rankings by September" },
      { value: "9.5K", label: "Ranking Keywords by September" },
    ],
    image: "/images/case-vocal-coach.jpg",
    cardBg: "bg-[#F7F1FF]",
    tagStyle: "bg-[#A638FC]/10 text-[#A638FC] border-[#A638FC]/20",
    highlightBadge: "100+ #1 Search Rankings",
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

  // Subtle top peek offset for each stacked card (tighter so all 4 cards fit laptop heights)
  const stickyTopPx = 56 + index * 16;

  return (
    <div
      className="lg:sticky"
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
        className={`relative rounded-xl overflow-hidden text-[#1B0536] transition-shadow ${study.cardBg}`}
      >
        <motion.div
          style={{ opacity: contentOpacity }}
          className="grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[min(36rem,calc(100vh-8rem))]"
        >
          {/* Left Column: Bold Title, Copy, Clean Metrics, Dual CTAs */}
          <div className="lg:col-span-6 p-7 sm:p-9 lg:p-8 xl:p-11 flex flex-col justify-between gap-6 lg:gap-5 xl:gap-6">
            <div className="space-y-4 lg:space-y-3.5 xl:space-y-4">
              <h3 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[clamp(1.85rem,3vw,3.15rem)] tracking-[-0.03em] leading-[1.08] text-[#1B0536]">
                {study.client}
              </h3>

              <p className="text-base sm:text-lg lg:text-[clamp(0.95rem,1.25vw,1.25rem)] text-[#1B0536]/78 leading-[1.52]">
                {study.summary}
              </p>
            </div>

            {/* Clean Metric Trio — No Divider Lines */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5">
              {study.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[clamp(1.6rem,2.4vw,2.6rem)] text-[#1B0536] tracking-tight leading-none mb-1.5">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm lg:text-[0.9rem] text-[#1B0536]/65 font-medium leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom: Dual Action Buttons */}
            <div className="flex flex-wrap items-center gap-5 pt-1">
              <button
                type="button"
                onClick={() => onOpenAudit(`Case Study: ${study.client}`)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#1B0536] text-white font-display font-semibold text-sm sm:text-base hover:bg-[#503EDF] transition-colors cursor-pointer"
              >
                <span>View Case Study</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenAudit(`Similar Results to ${study.client}`)}
                className="group/link inline-flex items-center gap-1.5 py-2 text-sm sm:text-base font-display font-semibold text-[#1B0536] hover:text-[#503EDF] transition-colors cursor-pointer"
              >
                <span>Let&apos;s Talk Growth</span>
                <ChevronRight className="w-5 h-5 transition-transform group-hover/link:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Column: Full-Bleed Edge-to-Edge Showcase Photo (Zero Strokes/Outlines) */}
          <div className="lg:col-span-6 relative min-h-[16.25rem] sm:min-h-[21.25rem] lg:min-h-0 overflow-hidden">
            <img
              src={study.image}
              alt={`${study.client} digital marketing campaign showcase`}
              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03] lg:absolute lg:inset-0"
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
      </div>

      <div className="relative site-container">
        {/* Clean Centered Section Heading (matching the reference framing) */}
        <div className="text-center max-w-5xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 text-sm font-display font-semibold uppercase tracking-[0.16em] text-white/85 mb-4">
            Featured Case Studies
          </span>

          <h2 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[1.08] text-white mb-4">
            Campaigns that turned{" "}
            <span className="text-accent">
              hidden gems into leaders
            </span>
          </h2>

          <p className="text-base sm:text-lg text-white/70 leading-relaxed mb-7">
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
                  className={`px-4 py-2 rounded-lg text-sm sm:text-base font-medium transition-all cursor-pointer border ${
                    active
                      ? "btn-accent border-transparent text-white"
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
            className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-lg bg-white hover:bg-[#FAF8FF] text-[#1B0536] font-display font-semibold text-base sm:text-lg transition-colors cursor-pointer"
          >
            <span>Request Full Case Study Deck</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-md btn-accent text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
