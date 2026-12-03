"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  Megaphone,
  Search,
  Sparkles,
} from "lucide-react";

interface ServicesSectionProps {
  onOpenAudit: (service?: string) => void;
}

const services = [
  {
    id: "seo",
    title: "Search Engine Optimization (SEO)",
    shortTag: "Organic Growth",
    description:
      "Own Page 1 across Edmonton and beyond. We combine technical audits, local Google Business Profile authority, and high-intent content that drives compounding inbound leads.",
    deliverables: ["Local & National SEO", "Technical Site Audits", "Authority Content"],
    image: "/images/case-interiors.jpg",
    metric: "#1 Local Pack",
    icon: Search,
    tint: "bg-[#1B8CFC]/12 text-[#1B8CFC]",
  },
  {
    id: "social",
    title: "Social Media & Content Engines",
    shortTag: "Brand Presence",
    description:
      "Turn passive scrollers into raving fans. From short-form vertical video and visual storytelling to active community management, we build feeds people actually look forward to.",
    deliverables: ["Reels & Short-Form Video", "Feed Direction", "Community Growth"],
    image: "/images/case-coffee.jpg",
    metric: "4.6x Engagement",
    icon: Megaphone,
    tint: "bg-[#E113FC]/12 text-[#E113FC]",
  },
  {
    id: "paid",
    title: "Paid Media & Performance Ads",
    shortTag: "Predictable ROI",
    description:
      "Stop burning budget on boosted posts. We architect full-funnel Meta, Google, and TikTok ad campaigns with rapid creative testing focused strictly on revenue and ROAS.",
    deliverables: ["Meta & TikTok Ads", "Google Search & Shopping", "Retargeting Funnels"],
    image: "/images/growth-team.jpg",
    metric: "4.8x Avg. ROAS",
    icon: Compass,
    tint: "bg-[#503EDF]/12 text-[#503EDF]",
  },
  {
    id: "brand",
    title: "Brand Positioning & Conversion Design",
    shortTag: "Premium Elevation",
    description:
      "Look like the obvious choice in your market. We craft distinctive messaging, high-converting landing pages, and cohesive brand ecosystems that command higher prices.",
    deliverables: ["Messaging & Positioning", "Landing Page CRO", "Visual Identity"],
    image: "/images/case-skincare.jpg",
    metric: "+68% Conversion",
    icon: Sparkles,
    tint: "bg-[#A638FC]/12 text-[#A638FC]",
  },
];

export function ServicesSection({ onOpenAudit }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<string>("seo");

  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 bg-[#FAF8FF] text-[#1B0536] overflow-hidden"
    >
      {/* Subtle ambient light wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[440px] h-[440px] rounded-full bg-[#A638FC]/6 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        {/* Centered Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#503EDF]/8 text-[#503EDF] font-display font-semibold text-xs tracking-[0.14em] uppercase mb-4">
            Our Capabilities
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08] text-[#1B0536]">
            High-impact marketing built to{" "}
            <span className="adsolve-gradient-text">outthink big budgets</span>
          </h2>
        </motion.div>

        {/* Horizontal Editorial Service Rows */}
        <div className="border-t border-[#1B0536]/12">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isActive = activeId === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                onMouseEnter={() => setActiveId(service.id)}
                onClick={() => setActiveId(service.id)}
                className={`group border-b border-[#1B0536]/12 transition-all duration-300 cursor-pointer rounded-2xl px-4 sm:px-6 ${
                  isActive
                    ? "bg-white shadow-[0_14px_40px_rgba(80,62,223,0.08)] my-2 py-7 sm:py-8 border-transparent"
                    : "py-6 sm:py-7 hover:bg-white/60"
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  {/* Left: Icon + Title + Copy */}
                  <div className="md:col-span-8 flex items-start gap-4 sm:gap-6">
                    <div
                      className={`flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${service.tint}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                        <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] text-[#1B0536]">
                          {service.title}
                        </h3>
                        <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#1B0536]/6 text-[#1B0536]/70">
                          {service.shortTag}
                        </span>
                      </div>

                      <p className="text-sm sm:text-base text-[#1B0536]/72 leading-relaxed max-w-xl">
                        {service.description}
                      </p>

                      {/* Deliverables tags visible when active */}
                      <div
                        className={`flex flex-wrap gap-2 overflow-hidden transition-all duration-300 ${
                          isActive ? "mt-4 opacity-100 max-h-24" : "mt-0 opacity-0 max-h-0 md:hidden"
                        }`}
                      >
                        {service.deliverables.map((item) => (
                          <span
                            key={item}
                            className="text-xs font-medium px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#503EDF]/15 text-[#503EDF]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Preview Thumbnail when active, or Clean Pill CTA */}
                  <div className="md:col-span-4 flex items-center md:justify-end gap-4">
                    {isActive ? (
                      <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                        <div className="relative w-36 sm:w-44 h-24 rounded-xl overflow-hidden shadow-md border border-[#1B0536]/10 shrink-0">
                          <img
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-md bg-[#1B0536]/82 backdrop-blur-sm text-[11px] font-display font-semibold text-white">
                            {service.metric}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenAudit(service.title);
                          }}
                          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full adsolve-gradient-bar text-white shadow-md hover:scale-105 transition-transform cursor-pointer"
                          aria-label={`Inquire about ${service.title}`}
                        >
                          <ArrowUpRight className="w-5 h-5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenAudit(service.title);
                        }}
                        className="group/btn inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full border border-[#1B0536]/18 bg-white text-sm font-medium text-[#1B0536] hover:border-[#503EDF] transition-colors cursor-pointer"
                      >
                        <span>Explore</span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1B0536] text-white transition-transform duration-300 group-hover/btn:rotate-45">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    )}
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
