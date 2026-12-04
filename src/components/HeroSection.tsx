"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, Sparkles, TrendingUp, X } from "lucide-react";
import { HeroMonumentalWordmark, LightbulbMark } from "./BrandMarks";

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

export function HeroSection({ onOpenAudit }: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section className="relative adsolve-hero-bg text-white overflow-hidden">
      {/* Subtle geometric arch & ambient light accents in backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-36 left-1/2 -translate-x-1/2 w-[68.75rem] h-[33.75rem] rounded-full border border-white/15" />
        <div className="absolute top-[22%] -left-32 w-[30rem] h-[30rem] rounded-full bg-[#E113FC]/20 blur-3xl" />
        <div className="absolute bottom-[12%] -right-24 w-[32.5rem] h-[32.5rem] rounded-full bg-[#1B8CFC]/25 blur-3xl" />
      </div>

      {/* Film-grain noise for a premium feel */}
      <div aria-hidden="true" className="hero-noise pointer-events-none absolute inset-0" />

      {/* Top Navigation */}
      <header className="relative z-20 site-container pt-5 pb-3">
        <div className="flex items-center justify-between">
          {/* Brand Compact Nav Lockup */}
          <a
            href="#"
            className="inline-flex items-center gap-2.5 group focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white transition-transform duration-300 group-hover:scale-105">
              <LightbulbMark className="w-4 h-5" />
            </span>
            <span className="font-display font-bold tracking-tight text-lg text-white">
              AdSolve<span className="font-normal text-white/80 ml-1">Media</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 text-base font-medium text-white/85"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-[0.125rem] after:w-0 after:bg-white after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Pill */}
          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenAudit()}
              className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full bg-white/14 hover:bg-white/22 backdrop-blur-md border border-white/30 text-base font-medium text-white transition-all cursor-pointer"
            >
              <span>Free Audit</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1B0536] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 border border-white/25 text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 rounded-2xl bg-[#1B0536]/92 backdrop-blur-xl border border-white/15 p-5 flex flex-col gap-4">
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
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-base font-semibold text-[#1B0536]"
            >
              <span>Book Your Free Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </header>

      {/* Main Hero Body */}
      <div className="relative z-10 site-container pt-6 sm:pt-8 pb-10 sm:pb-14">
        {/* Monumental Brand Wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 sm:mb-14"
        >
          <HeroMonumentalWordmark />
        </motion.div>

        {/* Signature 2-Column Editorial Split Underneath */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-start text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/14 backdrop-blur-md border border-white/25 text-sm font-medium tracking-wide uppercase text-white/95 mb-5">
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>Edmonton Digital Marketing Agency</span>
            </div>

            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.08] tracking-[-0.025em] text-white mb-5">
              Fortune 500 Strategies.{" "}
              <span className="text-white/90 block sm:inline">
                Small Business Soul.
              </span>
            </h2>

            <p className="text-lg sm:text-xl lg:text-2xl text-white/85 leading-relaxed max-w-md mb-8">
              We light the way for ambitious local businesses to shine brighter
              and reach higher—turning hidden gems into household names with
              SEO, social media, and high-ROI paid campaigns.
            </p>

            {/* Primary Pill CTA + Secondary Link */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenAudit()}
                className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-white text-[#1B0536] font-display font-semibold text-base sm:text-lg shadow-[0_14px_34px_rgba(27,5,54,0.28)] hover:shadow-[0_18px_40px_rgba(27,5,54,0.36)] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>Book a Free Audit</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1B0536] text-white transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>

              <a
                href="#work"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-base font-medium text-white/90 hover:text-white hover:bg-white/10 transition-colors"
              >
                <span>See Client Wins</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Editorial Photography Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative"
          >
            {/* Outer subtle luminous frame */}
            <div className="relative rounded-[1.75rem] p-2 bg-white/14 backdrop-blur-md border border-white/25 shadow-[0_28px_70px_rgba(27,5,54,0.34)]">
              <div className="relative overflow-hidden rounded-[1.375rem] aspect-[16/10] bg-[#1B0536]">
                <img
                  src="/images/hero-team.jpg"
                  alt="AdSolve Media digital marketing strategists collaborating on client growth campaigns"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                {/* Soft subtle bottom gradient for badge legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B0536]/60 via-transparent to-transparent" />

                {/* Floating Glass Growth Proof Pill */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs flex items-center gap-3.5 rounded-2xl bg-[#1B0536]/78 backdrop-blur-xl border border-white/20 px-4 py-3 text-white shadow-xl">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl adsolve-gradient-bar text-white">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-base leading-tight">
                      +312% Avg. Growth
                    </p>
                    <p className="text-sm text-white/75">
                      Organic &amp; paid pipeline in 6 months
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle decorative floating sparkle dot echoing brand guidelines */}
            <svg
              aria-hidden="true"
              viewBox="0 0 64 64"
              className="hidden sm:block pointer-events-none absolute -top-6 -right-5 w-12 h-12 text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.65)]"
            >
              <path
                d="M32 4C34 21 43 30 60 32C43 34 34 43 32 60C30 43 21 34 4 32C21 30 30 21 32 4Z"
                fill="currentColor"
              />
            </svg>
          </motion.div>
        </div>
      </div>

      {/* Blended Partner & Platform Ticker (Part of the Hero Backdrop) */}
      <div
        className="relative z-10 pt-2 pb-9 sm:pb-12 overflow-hidden"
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
              <span className="font-display font-bold tracking-[-0.01em] text-2xl sm:text-3xl md:text-[1.7rem] text-white/75 hover:text-white transition-colors whitespace-nowrap select-none">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-white/35 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
