"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Compass,
  Mail,
  Megaphone,
  Search,
  Sparkles,
} from "lucide-react";

interface ServicesSectionProps {
  onOpenAudit: (service?: string) => void;
}

/*
 * Ordered row-by-row for the 2-column grid:
 *   row 1: SEO            | Analytics
 *   row 2: Social         | Brand        (taller row)
 *   row 3: Paid Media     | Email & CRM
 */
const services = [
  {
    id: "seo",
    title: "Search Engine Optimization (SEO)",
    shortTag: "Organic Growth",
    description:
      "Own Page 1 across Edmonton and beyond. We combine technical audits, local Google Business Profile authority, and high-intent content that drives compounding inbound leads.",
    deliverables: ["Local & National SEO", "Technical Site Audits", "Authority Content"],
    icon: Search,
    overlay: "bg-[#1B8CFC]",
  },
  {
    id: "analytics",
    title: "Analytics & Growth Reporting",
    shortTag: "Clear Numbers",
    description:
      "No vanity metrics. We build live dashboards and monthly insights that tie every dollar and every post back to leads, bookings and revenue, so you always know what is working.",
    deliverables: ["Live Dashboards", "Attribution Tracking", "Monthly Insights"],
    icon: BarChart3,
    overlay: "bg-[#1B0536]",
  },
  {
    id: "social",
    title: "Social Media & Content Engines",
    shortTag: "Brand Presence",
    description:
      "Turn passive scrollers into raving fans. From short-form vertical video and visual storytelling to active community management, we build feeds people actually look forward to.",
    deliverables: ["Reels & Short-Form Video", "Feed Direction", "Community Growth"],
    icon: Megaphone,
    overlay: "bg-[#E113FC]",
  },
  {
    id: "brand",
    title: "Brand Positioning & Conversion Design",
    shortTag: "Premium Elevation",
    description:
      "Look like the obvious choice in your market. We craft distinctive messaging, high-converting landing pages, and cohesive brand ecosystems that command higher prices.",
    deliverables: ["Messaging & Positioning", "Landing Page CRO", "Visual Identity"],
    icon: Sparkles,
    overlay: "bg-[#A638FC]",
  },
  {
    id: "paid",
    title: "Paid Media & Performance Ads",
    shortTag: "Predictable ROI",
    description:
      "Stop burning budget on boosted posts. We architect full-funnel Meta, Google, and TikTok ad campaigns with rapid creative testing focused strictly on revenue and ROAS.",
    deliverables: ["Meta & TikTok Ads", "Google Search & Shopping", "Retargeting Funnels"],
    icon: Compass,
    overlay: "bg-[#503EDF]",
  },
  {
    id: "email",
    title: "Email & CRM Automation",
    shortTag: "Repeat Revenue",
    description:
      "Turn one-time buyers into loyal regulars. We set up automated email and SMS flows, lead nurturing and win-back campaigns that quietly grow revenue while you sleep.",
    deliverables: ["Email & SMS Flows", "Lead Nurturing", "Win-Back Campaigns"],
    icon: Mail,
    overlay: "bg-[#1B0536]",
  },
];

// Row heights: three equal rows on desktop
const rowHeights =
  "md:grid-rows-[repeat(3,minmax(24rem,1fr))]";

export function ServicesSection({ onOpenAudit }: ServicesSectionProps) {
  // Tap-to-reveal on touch devices (hover handles desktop through CSS)
  const [tappedId, setTappedId] = useState<string | null>(null);

  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 bg-[#FAF8FF] text-[#1B0536] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[27.5rem] h-[27.5rem] rounded-full bg-[#A638FC]/6 blur-3xl"
      />

      <div className="relative site-container">
        {/* Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-5xl mx-auto mb-14 sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#503EDF]/8 text-[#503EDF] font-display font-semibold text-sm tracking-[0.14em] uppercase mb-4">
            Our Capabilities
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[1.08] text-[#1B0536]">
            High-impact marketing built to{" "}
            <span className="adsolve-gradient-text">outthink big budgets</span>
          </h2>
        </motion.div>

        {/* Bordered 2-column service grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${rowHeights} border-t border-l border-[#1B0536]/15`}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            const isTapped = tappedId === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
                onClick={() => setTappedId(isTapped ? null : service.id)}
                className="group relative min-h-[26rem] md:min-h-0 overflow-hidden border-r border-b border-[#1B0536]/15 cursor-pointer"
              >
                {/* Default state: number, tag, icon + big title */}
                <div className="relative z-0 flex h-full flex-col justify-between p-6 sm:p-8 lg:p-10">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display font-semibold text-base tracking-widest text-[#1B0536]/45">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.8125rem] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#1B0536]/6 text-[#1B0536]/70">
                      {service.shortTag}
                    </span>
                  </div>

                  <div className="mt-8 flex items-end justify-between gap-6">
                    <h3 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.025em] leading-[1.05] text-[#1B0536] max-w-[85%]">
                      {service.title}
                    </h3>
                    <Icon className="hidden sm:block w-10 h-10 lg:w-12 lg:h-12 shrink-0 text-[#503EDF]" />
                  </div>
                </div>

                {/* Hover state: brand-colour overlay with the description */}
                <div
                  className={`absolute inset-0 z-10 flex flex-col justify-between gap-5 p-6 sm:p-7 lg:p-9 text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${service.overlay} ${
                    isTapped ? "translate-y-0" : "translate-y-full"
                  } group-hover:translate-y-0`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl tracking-[-0.02em] leading-[1.1]">
                      {service.title}
                    </h3>
                    <Icon className="w-8 h-8 lg:w-10 lg:h-10 shrink-0 text-white/90" />
                  </div>

                  <div>
                    <p className="text-base sm:text-lg lg:text-xl leading-[1.45] text-white/95 max-w-3xl">
                      {service.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {service.deliverables.map((item) => (
                          <span
                            key={item}
                            className="text-sm font-medium px-3 py-1 rounded-full bg-white/18 border border-white/30 text-white"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenAudit(service.title);
                        }}
                        className="inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full bg-white text-[#1B0536] text-base font-semibold hover:scale-[1.03] transition-transform cursor-pointer"
                      >
                        Get a free audit
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1B0536] text-white">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
