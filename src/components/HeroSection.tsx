"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, Menu, X } from "lucide-react";
import { LightbulbMark } from "./BrandMarks";

interface HeroSectionProps {
  onOpenAudit: (service?: string) => void;
}

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Case Studies", href: "#work" },
  { label: "Reviews", href: "#reviews" },
  { label: "Results", href: "#growth" },
];

const marqueeItems = [
  "Google Partner",
  "Meta Business",
  "TikTok Ads",
  "Shopify Plus",
  "Klaviyo",
  "HubSpot",
  "Semrush",
  "GA4 Analytics",
];

function HeroHandBulbArtwork() {
  return (
    <div className="relative w-full">
      {/* Subtle ambient light spill behind the glowing bulb */}
      <span
        aria-hidden="true"
        className="bulb-ambient-glow pointer-events-none absolute z-0 w-[56%] aspect-square rounded-full"
        style={{ left: "64.26%", top: "14.79%" }}
      />

      {/* Dark-native hand + lightbulb illustration */}
      <img
        src="/images/hero-hand-bulb.png"
        alt="Illustrated hand holding a glowing AdSolve lightbulb"
        className="bulb-artwork-ignite relative z-10 w-full h-auto block"
      />

      {/* Soft inner filament illumination (screen-blended over bulb core) */}
      <span
        aria-hidden="true"
        className="bulb-core-glow pointer-events-none absolute z-20 w-[27%] aspect-square rounded-full"
        style={{ left: "64.26%", top: "14.79%" }}
      />
    </div>
  );
}

export function HeroSection({ onOpenAudit }: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section className="relative min-h-[88svh] lg:min-h-[100svh] flex flex-col justify-between adsolve-horizon-hero text-[#FAF8FF] overflow-hidden">
      {/* Subtle film grain for smooth perceptual gradient depth */}
      <div
        aria-hidden="true"
        className="hero-noise pointer-events-none absolute inset-0 opacity-15"
      />

      {/* Top Navigation */}
      <header className="relative z-30 site-container pt-4 pb-2 sm:pt-6 sm:pb-4">
        <div className="flex items-center justify-between">
          {/* All-white Brand Lockup (AdSolve guidelines for dark brand backgrounds) */}
          <a
            href="#"
            className="inline-flex items-center gap-2.5 group focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 border border-white/15 text-white transition-transform duration-300 group-hover:scale-105">
              <LightbulbMark className="w-4 h-5" />
            </span>
            <span className="font-display font-extrabold tracking-tight text-xl text-[#FAF8FF]">
              AdSolve
              <span className="font-normal text-[#C8BFE6] ml-1">Media</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-9 text-base font-medium text-[#E4DDF8]/80"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#1B8CFC] after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenAudit()}
              className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-lg bg-white hover:bg-[#FAF8FF] text-base font-display font-semibold text-[#1B0536] transition-colors cursor-pointer"
            >
              <span>Free Audit</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#503EDF] text-white transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 rounded-xl bg-[#120324] border border-white/12 p-5 flex flex-col gap-4 text-white">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-white/90 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAudit();
              }}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#E113FC] px-5 py-3 text-base font-semibold text-white cursor-pointer"
            >
              <span>Book Your Free Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </header>

      {/* Main Editorial Stage */}
      <div className="relative z-20 flex-1 flex items-center py-10 sm:py-14 lg:py-14">
        <div className="relative w-full">
          <div className="site-container relative z-10">
            {/* Left-Aligned Editorial Typography Block (poster-scale on mobile, paired with hand on lg+) */}
            <div className="lg:pl-[31%] xl:pl-[32%] flex flex-col items-start text-left">
              {/* Brand Eyebrow Kicker */}
              <motion.a
                href="https://bestofbestreview.com/awards/adsolve-media-inc-best-digital-marketing-agency-in-edmonton"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="group inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 sm:gap-x-3 text-xs sm:text-sm font-display font-bold tracking-[0.11em] sm:tracking-[0.15em] uppercase text-[#66B6FF] hover:text-white transition-colors mb-5 sm:mb-6"
              >
                <span className="h-[2px] w-6 sm:w-9 shrink-0 bg-[#1B8CFC]" />
                <Award className="w-4 h-4 shrink-0 text-[#E113FC]" />
                <span>Best Digital Marketing Agency in Edmonton</span>
                <span className="hidden sm:inline font-medium text-[#EAE4FA]/60 tracking-[0.1em] group-hover:text-[#EAE4FA]/85 transition-colors">
                  · Best Of Best Review
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[#66B6FF] group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>

              {/* Properly Aligned Headline + Paragraph Inline In Front of "Soul." */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full"
              >
                <h1 className="font-display font-black leading-[0.95] lg:leading-[0.98] text-[clamp(3rem,12.2vw,5.4rem)] lg:text-[clamp(3rem,6.8vw,7.4rem)] text-[#FAF8FF]">
                  <span className="block tracking-[0.02em] lg:tracking-[0.025em]">
                    Fortune 500
                  </span>
                  <span className="block tracking-[0.02em] lg:tracking-[0.025em]">
                    Strategies<span className="text-[#E113FC]">.</span>
                  </span>
                  <span className="block tracking-[-0.025em] text-[#6EB8FF] mt-1.5 lg:mt-1">
                    Small Business
                  </span>
                </h1>

                {/* "Soul." paired directly in front of the supporting paragraph */}
                <div className="flex flex-col lg:flex-row lg:items-center gap-5 sm:gap-6 lg:gap-10 xl:gap-12 mt-1">
                  <span
                    aria-hidden="false"
                    className="font-display font-black leading-[0.95] lg:leading-[0.98] tracking-[-0.025em] text-[clamp(3rem,12.2vw,5.4rem)] lg:text-[clamp(3rem,6.8vw,7.4rem)] text-[#6EB8FF] shrink-0"
                  >
                    Soul<span className="text-[#FAF8FF]">.</span>
                  </span>

                  <p className="text-lg sm:text-xl lg:text-xl text-[#EAE4FA]/85 leading-[1.55] max-w-xl lg:pt-1">
                    We light the way for ambitious local businesses to shine
                    brighter and reach higher—turning hidden gems into household
                    names with SEO, social media, and high-ROI paid campaigns.
                  </p>
                </div>
              </motion.div>

              {/* Reverted Clean Inline "See Client Wins" Link */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-6 sm:mt-8"
              >
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-4 py-2.5 -ml-4 rounded-lg text-lg sm:text-xl lg:text-base font-display font-semibold text-[#FAF8FF]/90 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <span>See Client Wins</span>
                  <ArrowUpRight className="w-5 h-5 lg:w-4 lg:h-4" />
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Hand + Bulb Artwork Flush to Bottom-Left Edge (clean clearance at 1024px & xl+) */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none select-none hidden lg:block absolute bottom-0 -left-3 xl:-left-4 z-10 lg:w-[clamp(17.5rem,26vw,25rem)] xl:w-[clamp(22rem,30vw,34rem)]"
      >
        <HeroHandBulbArtwork />
      </motion.div>

      {/* Scrolling 3rd-Party Partner & Platform Ticker Anchored Over the AdSolve Horizon */}
      <div
        className="relative z-20 pt-2 sm:pt-4 pb-5 sm:pb-10 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        <div className="animate-marquee flex items-center gap-12 sm:gap-16">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-12 sm:gap-16 shrink-0"
            >
              <span className="font-display font-bold tracking-[-0.01em] text-2xl sm:text-3xl md:text-[1.7rem] text-white/92 hover:text-white transition-colors whitespace-nowrap select-none">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-white/55 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
