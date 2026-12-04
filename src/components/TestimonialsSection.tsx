"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Rachelle Tremblay",
    role: "Founder, Northside Specialty Coffee · Edmonton, AB",
    initials: "RT",
    result: "+340% Subscriptions",
    quote:
      "AdSolve didn't hand us a cookie-cutter playbook. They came into our roastery, understood our story, and built a paid social and SEO engine that tripled our online orders in one quarter. Truly Fortune 500 firepower with small-business care.",
  },
  {
    name: "Dr. Priya Nair",
    role: "Medical Director, Lumina Botanical Clinic",
    initials: "PN",
    result: "62% Lower CPA",
    quote:
      "Before AdSolve Media, we spent thousands on ads that brought clicks but zero bookings. Within 60 days they overhauled our brand positioning, landing page, and Reels strategy—our calendar is now booked four weeks out.",
  },
  {
    name: "Marcus Lindholm",
    role: "Principal, Verve Architectural Interiors",
    initials: "ML",
    result: "47 Leads / Month",
    quote:
      "What sets them apart is radical clarity. Every month we see exact pipeline revenue, search rankings, and what's being tested next. They turned our studio from a local word-of-mouth secret into Edmonton's top-ranked design firm.",
  },
];

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="reviews"
      className="relative py-20 sm:py-28 adsolve-indigo-section text-white overflow-hidden"
    >
      {/* Subtle decorative arch backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-44 left-1/2 -translate-x-1/2 w-[56.25rem] h-[26.25rem] rounded-full border border-white/15"
      />

      <div className="relative site-container">
        {/* Split Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <span className="inline-block text-sm font-semibold uppercase tracking-[0.18em] text-white/75 mb-4">
              Client Stories
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] tracking-[-0.035em] leading-[1.02] text-white max-w-6xl">
              Real growth. Unfiltered client feedback.
            </h2>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-3 self-start sm:self-end">
            <span className="font-display font-semibold text-sm tracking-widest text-white/80 mr-2">
              0{index + 1} / 0{testimonials.length}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/14 hover:bg-white/24 border border-white/25 text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1B0536] hover:scale-105 transition-transform cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Frosted Editorial Quote Card */}
        <div className="relative rounded-[1.75rem] bg-white/12 backdrop-blur-xl border border-white/22 p-7 sm:p-12 lg:p-14 shadow-[0_24px_60px_rgba(27,5,54,0.24)]">
          <Quote
            aria-hidden="true"
            className="absolute top-7 right-8 w-12 h-12 sm:w-16 sm:h-16 text-white/12"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.35 }}
            >
              {/* Client Meta Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#503EDF] font-display font-extrabold text-lg shadow-md">
                    {current.initials}
                  </div>
                  <div>
                    <p className="font-display font-bold text-xl sm:text-2xl text-white">
                      {current.name}
                    </p>
                    <p className="text-base text-white/75">{current.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-[#FFD166]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="px-3.5 py-1 rounded-full bg-[#1B0536]/45 border border-white/20 text-xs font-display font-semibold text-white">
                    {current.result}
                  </span>
                </div>
              </div>

              {/* Expressive Pull Quote */}
              <blockquote className="font-display font-medium text-2xl sm:text-3xl lg:text-[2.5rem] leading-[1.3] tracking-[-0.02em] text-white/95 max-w-6xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>
            </motion.div>
          </AnimatePresence>

          {/* Dot Indicators */}
          <div className="mt-8 flex items-center gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`View testimonial from ${t.name}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === index ? "w-8 bg-white" : "w-2 bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
