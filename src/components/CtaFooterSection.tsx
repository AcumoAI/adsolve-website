"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Instagram, Linkedin, Mail } from "lucide-react";

interface CtaFooterSectionProps {
  onOpenAudit: (service?: string) => void;
}

const footerNavItems = [
  { label: "Capabilities", href: "#services" },
  { label: "SEO & Search", href: "#services", auditTopic: "Search Engine Optimization (SEO)" },
  { label: "Social & Content", href: "#services", auditTopic: "Social Media & Content Engines" },
  { label: "Case Studies", href: "#work" },
  { label: "Client Stories", href: "#reviews" },
  { label: "Growth Data", href: "#growth" },
  { label: "Contact", action: "audit" as const },
];

export function CtaFooterSection({ onOpenAudit }: CtaFooterSectionProps) {
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  return (
    <>
      {/* Vibrant Pre-Footer CTA Band */}
      <section className="relative py-16 sm:py-22 adsolve-indigo-section overflow-hidden">
        <div className="site-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-[1.875rem] bg-[#1B0536] border border-white/15 p-6 sm:p-10 lg:p-12 overflow-hidden shadow-[0_30px_70px_rgba(18,3,36,0.45)]"
          >
            {/* Subtle luminous corner accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#E113FC]/24 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-1/3 w-72 h-72 rounded-full bg-[#1B8CFC]/22 blur-3xl"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-7 text-left">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-sm font-display font-semibold uppercase tracking-[0.14em] text-white/90 mb-5">
                  Complimentary 15-Min Teardown
                </span>
                <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.08] text-white mb-4">
                  Ready to light up your{" "}
                  <span className="adsolve-gradient-text">brand&apos;s growth?</span>
                </h2>
                <p className="text-lg sm:text-xl lg:text-2xl text-white/75 leading-relaxed max-w-xl mb-8">
                  Book a no-pressure strategy audit. We&apos;ll review your SEO,
                  social channels, and ad funnels and hand you 3 immediate wins
                  you can act on this week.
                </p>

                <button
                  type="button"
                  onClick={() => onOpenAudit("Complimentary 15-Min Marketing Audit")}
                  className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-white text-[#1B0536] font-display font-semibold text-base sm:text-lg shadow-[0_14px_34px_rgba(0,0,0,0.3)] hover:scale-[1.02] transition-all cursor-pointer"
                >
                  <span>Claim Your Free Audit</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full adsolve-gradient-bar text-white transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>
              </div>

              {/* Right Warm Strategist Portrait */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-white/18 shadow-2xl aspect-[4/3] bg-[#120324]">
                  <img
                    src="/images/cta-strategist.jpg"
                    alt="AdSolve Media lead marketing strategist smiling at her desk"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B0536]/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between rounded-xl bg-[#1B0536]/80 backdrop-blur-md border border-white/15 px-3.5 py-2.5 text-white">
                    <div>
                      <p className="font-display font-semibold text-sm sm:text-base">
                        Direct Strategist Review
                      </p>
                      <p className="text-[0.8125rem] text-white/70">
                        Response within 1 business day
                      </p>
                    </div>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#1B8CFC] shadow-[0_0_10px_#1B8CFC]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Full-Bleed White Editorial Footer */}
      <footer className="relative w-full bg-white text-[#1B0536] px-[clamp(1.25rem,3vw,4.5rem)] pt-9 sm:pt-11 lg:pt-12 pb-7 sm:pb-8 overflow-hidden">
        <div className="site-container !px-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Column: Intro Copy + Compact CTA Button (and Giant ADSOLVE on Desktop) */}
            <div className="lg:col-span-6 min-w-0 flex flex-col justify-between">
              <div className="max-w-sm">
                <p className="font-sans text-xl sm:text-2xl leading-[1.38] text-[#1B0536] font-normal mb-6">
                  Marketing can feel complicated. Reaching us isn&apos;t.
                  <br />
                  Contact the AdSolve team anytime.
                </p>

                <button
                  type="button"
                  onClick={() => onOpenAudit("General Inquiry")}
                  className="inline-flex items-center justify-center rounded-lg bg-[#1B0536] hover:bg-[#503EDF] px-6 py-3 text-sm sm:text-base font-display font-semibold tracking-wide text-white transition-colors shadow-[0_10px_24px_rgba(27,5,54,0.16)] cursor-pointer"
                >
                  Get in touch
                </button>
              </div>

              {/* Desktop Bottom-Left Monumental ADSOLVE Wordmark (scales to 100% of left column cleanly) */}
              <div className="hidden lg:block pt-6 select-none w-full">
                <a href="#" aria-label="AdSolve Media — Back to top" className="block w-full group focus:outline-none">
                  <svg
                    viewBox="0 0 650 132"
                    className="w-full h-auto block transition-opacity group-hover:opacity-90"
                    role="img"
                    aria-label="ADSOLVE"
                  >
                    <defs>
                      <linearGradient id="footer-adsolve-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#E113FC" />
                        <stop offset="48%" stopColor="#A638FC" />
                        <stop offset="100%" stopColor="#1B8CFC" />
                      </linearGradient>
                    </defs>
                    <text
                      x="0"
                      y="112"
                      textLength="644"
                      lengthAdjust="spacingAndGlyphs"
                      fill="url(#footer-adsolve-grad)"
                      style={{
                        fontFamily: "var(--font-outfit), ui-sans-serif, system-ui, sans-serif",
                        fontWeight: 900,
                        fontSize: "136px",
                        letterSpacing: "-0.03em",
                      }}
                    >
                      ADSOLVE
                    </text>
                  </svg>
                </a>
              </div>
            </div>

            {/* Right Column: Hairline-Divided Nav List + Socials + Legal Row */}
            <div className="lg:col-span-6 min-w-0 flex flex-col justify-between">
              <div>
                <nav
                  aria-label="Footer navigation"
                  onMouseLeave={() => setHoveredNav(null)}
                  className="flex flex-col"
                >
                  {footerNavItems.map((item, idx) => {
                    const isDimmed =
                      hoveredNav !== null && hoveredNav !== item.label;
                    const rowClass = `group flex items-center justify-between py-2 sm:py-2.5 border-b border-[#1B0536]/16 font-sans text-xl sm:text-[1.45rem] leading-[1.2] tracking-[-0.015em] transition-colors cursor-pointer ${
                      isDimmed
                        ? "text-[#1B0536]/35"
                        : "text-[#1B0536] hover:text-[#503EDF]"
                    }`;

                    if (item.action === "audit") {
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onMouseEnter={() => setHoveredNav(item.label)}
                          onClick={() => onOpenAudit("Contact Request")}
                          className={`${rowClass} text-left w-full`}
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#503EDF] transition-all" />
                        </button>
                      );
                    }

                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        onMouseEnter={() => setHoveredNav(item.label)}
                        className={rowClass}
                      >
                        <span>{item.label}</span>
                        {idx === 0 ? (
                          <span className="flex items-center gap-0.5 text-[#503EDF] opacity-75 group-hover:opacity-100 transition-opacity">
                            <span className="h-1 w-1 rounded-full bg-current" />
                            <span className="h-1 w-1 rounded-full bg-current translate-y-1" />
                            <span className="h-1 w-1 rounded-full bg-current" />
                          </span>
                        ) : (
                          <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#503EDF] transition-all" />
                        )}
                      </a>
                    );
                  })}
                </nav>

                {/* Social Icons + Mobile Inline Legal Links */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="AdSolve Media on LinkedIn"
                      className="flex h-8 w-8 items-center justify-center rounded-md bg-[#1B0536] hover:bg-[#503EDF] text-white transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href="https://instagram.com/adsolvemedia"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="AdSolve Media on Instagram"
                      className="flex h-8 w-8 items-center justify-center rounded-md bg-[#1B0536] hover:bg-[#E113FC] text-white transition-colors"
                    >
                      <Instagram className="w-4 h-4" />
                    </a>
                    <a
                      href="mailto:hello@adsolvemedia.com"
                      aria-label="Email AdSolve Media"
                      className="flex h-8 w-8 items-center justify-center rounded-md bg-[#1B0536] hover:bg-[#1B8CFC] text-white transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Mobile-only compact legal links beside socials (matching mobile reference) */}
                  <div className="flex lg:hidden items-center gap-2 text-sm text-[#1B0536]/65">
                    <span>Edmonton, AB</span>
                    <span>•</span>
                    <a href="#services" className="hover:text-[#503EDF]">
                      Privacy Policy
                    </a>
                    <span>•</span>
                    <a href="#growth" className="hover:text-[#503EDF]">
                      Terms of Use
                    </a>
                  </div>
                </div>
              </div>

              {/* Desktop Bottom-Right Copyright & Legal Row */}
              <div className="hidden lg:flex items-center justify-between gap-6 pt-8 text-sm text-[#1B0536]/65">
                <p>
                  © {new Date().getFullYear()} All rights reserved, AdSolve
                  Media.
                </p>
                <div className="flex items-center gap-2.5">
                  <span>Edmonton, AB</span>
                  <span>•</span>
                  <a
                    href="#services"
                    className="hover:text-[#503EDF] transition-colors"
                  >
                    Privacy Policy
                  </a>
                  <span>•</span>
                  <a
                    href="#growth"
                    className="hover:text-[#503EDF] transition-colors"
                  >
                    Terms of Use
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Bottom Monumental ADSOLVE + Centered Copyright (matching mobile reference) */}
          <div className="lg:hidden mt-8 text-center select-none">
            <a href="#" className="inline-block">
              <span className="block font-display font-black uppercase tracking-[-0.045em] leading-[0.86] text-[clamp(3.6rem,17.5vw,6rem)] adsolve-gradient-text">
                ADSOLVE
              </span>
            </a>
            <p className="mt-3 text-sm text-[#1B0536]/65">
              © {new Date().getFullYear()} All rights reserved, AdSolve Media.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
