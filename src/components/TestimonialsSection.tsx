"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, Quote, Star } from "lucide-react";

type Testimonial = {
  name: string;
  business: string;
  initials: string;
  service: string;
  quote: string;
  accent: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Yoyin",
    business: "Sewa Skincare Co.",
    initials: "YS",
    service: "Social Media",
    quote:
      "Working with AdSolve Media has been a dream! I love how responsive and flexible they are with my ideas for social media. They've made my grid and content cleaner and more engaging.",
    accent: "bg-[#E113FC]",
  },
  {
    name: "Gukie",
    business: "ONTHEGO",
    initials: "GO",
    service: "Brand Growth",
    quote:
      "It's been really wonderful working with the AdSolve Media team. I can reach out and be transparent about my ideas or challenges, and they turn that into clear next steps and actions for my brand.",
    accent: "bg-[#503EDF]",
  },
  {
    name: "Charles Nguyen",
    business: "O Detail",
    initials: "CN",
    service: "Web & Campaigns",
    quote:
      "I've had many issues with previous media agencies. AdSolve is the only agency that tended to my needs—comfortably and professionally. The website quality and campaign management went beyond my expectations.",
    accent: "bg-[#1B8CFC]",
  },
  {
    name: "Wael",
    business: "Aladdin Donair & Kabab",
    initials: "WA",
    service: "Local SEO",
    quote:
      "When construction severely impacted my business, Amelia recommended social media marketing, local SEO, and practical store updates. Within one month, we saw a 40% increase in customers—many who didn't even know we were still open!",
    accent: "bg-[#A638FC]",
  },
  {
    name: "Gilles",
    business: "ElevateX",
    initials: "GE",
    service: "Brand & Web",
    quote:
      "Thank you to Amelia and her team for their extremely professional service. The quick responses and patience while creating my logo and website exactly how I wanted it were greatly appreciated.",
    accent: "bg-[#1B8CFC]",
  },
  {
    name: "Chelsea",
    business: "Dancing Through Fire",
    initials: "CD",
    service: "Content Strategy",
    quote:
      "Amelia helped me create a social media strategy with engaging content I could duplicate across platforms. She gave me ideas, a posting schedule, and reduced so much of my stress and anxiety around getting it all done.",
    accent: "bg-[#E113FC]",
  },
  {
    name: "Mirali",
    business: "Enchanted Cosmetics",
    initials: "ME",
    service: "Paid Media",
    quote:
      "Working with AdSolve has been a game-changer. They took the time to understand my business and made me feel comfortable and valued. Every detail was handled with professionalism, and our campaigns have never been more effective.",
    accent: "bg-[#503EDF]",
  },
  {
    name: "Maureen",
    business: "Junnine Media",
    initials: "MJ",
    service: "Social & Ads",
    quote:
      "I reached out to Amelia for social media management, Facebook ads, and digital strategy. Her expertise was evident from day one—within two months we saw 2x engagement and 50% more leads.",
    accent: "bg-[#A638FC]",
  },
  {
    name: "Anahi",
    business: "EcoChic",
    initials: "AE",
    service: "Client Care",
    quote:
      "Working with AdSolve Media has been an absolute pleasure. They take the time to listen to my ideas, collaborate with me, and refine them for an even better outcome. Truly exceptional, supportive professionals.",
    accent: "bg-[#1B8CFC]",
  },
  {
    name: "Adrian",
    business: "ShutterSymphoni",
    initials: "AS",
    service: "Client Growth",
    quote:
      "Amelia and her team delivered exceptional results. I was hesitant about investing without seeing tangible outcomes, but they guided me through the process seamlessly—and I acquired numerous new clients.",
    accent: "bg-[#E113FC]",
  },
  {
    name: "Eddy",
    business: "Eddytime Mechanical",
    initials: "EM",
    service: "SEO & Traffic",
    quote:
      "AdSolve transformed our online presence from invisible to thriving in 10 months. Our search ranking went from below position 50 to an average map rank of 2.6, and traffic grew from 10 monthly visits to over 1,600.",
    accent: "bg-[#503EDF]",
  },
];

const topRow = testimonials.slice(0, 6);
const bottomRow = testimonials.slice(6);

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="group flex w-[19rem] shrink-0 flex-col rounded-2xl border border-white/10 bg-white/[0.045] p-5 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.07] sm:w-[22rem] sm:p-6">
      <div className="flex items-center gap-3.5">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${testimonial.accent} font-display text-sm font-bold text-white ring-1 ring-white/20`}
        >
          {testimonial.initials}
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-[0.98rem] font-semibold leading-tight text-white">
            {testimonial.name}
          </p>
          <p className="truncate text-[0.8rem] leading-tight text-white/55">
            {testimonial.business}
          </p>
        </div>
        <Quote
          aria-hidden="true"
          className="ml-auto h-5 w-5 shrink-0 text-[#1B8CFC]/45"
        />
      </div>

      <blockquote className="mt-4 line-clamp-6 text-[0.9rem] leading-[1.65] text-white/70">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4">
        <span className="truncate rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-white/55">
          {testimonial.service}
        </span>
        <div className="flex shrink-0 items-center gap-0.5 text-[#FFD166]">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3 w-3 fill-current" />
          ))}
        </div>
      </div>
    </article>
  );
}

function MarqueeRow({
  items,
  direction,
  duration,
}: {
  items: Testimonial[];
  direction: "left" | "right";
  duration: number;
}) {
  const trackClass =
    direction === "left"
      ? "testimonial-track-left"
      : "testimonial-track-right";

  return (
    <div className="testimonial-marquee testimonial-fade relative overflow-hidden">
      <div
        className={`testimonial-track ${trackClass} flex w-max`}
        style={{ animationDuration: `${duration}s` }}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5"
          >
            {items.map((testimonial) => (
              <TestimonialCard
                key={`${copy}-${testimonial.name}`}
                testimonial={testimonial}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden border-y border-white/5 bg-[#120324] py-20 text-white sm:py-28"
    >
      {/* Texture + ambient light */}
      <div
        aria-hidden="true"
        className="hero-noise pointer-events-none absolute inset-0"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-[#E113FC]/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#503EDF]/15 blur-[110px]"
      />

      {/* Scattered light points */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[7%] top-[11%] h-1 w-1 rounded-full bg-white/60 shadow-[0_0_8px_2px_rgba(255,255,255,0.35)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[9%] top-[16%] h-1.5 w-1.5 rounded-full bg-white/45 shadow-[0_0_10px_3px_rgba(255,255,255,0.25)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[15%] top-[42%] h-1 w-1 rounded-full bg-white/35"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[18%] top-[47%] h-1 w-1 rounded-full bg-white/35"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[4%] bottom-[18%] h-1.5 w-1.5 rounded-full bg-[#1B8CFC]/40 shadow-[0_0_10px_3px_rgba(27,140,252,0.25)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] bottom-[24%] h-1 w-1 rounded-full bg-[#E113FC]/45"
      />

      <div className="relative">
        {/* Centered editorial header */}
        <div className="site-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="mx-auto mb-12 max-w-4xl text-center sm:mb-16"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-display text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-white/80">
              <Heart className="h-3.5 w-3.5 fill-[#E113FC] text-[#E113FC]" />
              Client Stories
            </span>

            <h2 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
              Real owners.{" "}
              <span className="text-accent">Real results.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg lg:text-xl">
              No scripts. No stock quotes. Just the people behind the brands
              we&apos;ve helped grow.
            </p>
          </motion.div>
        </div>

        {/* Luminous arc + moving testimonial rows */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-24 z-0 flex justify-center"
          >
            <div className="h-[24rem] w-[85%] rounded-[50%] bg-[#1B8CFC]/20 blur-[100px] sm:h-[30rem]" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-20 z-0 flex justify-center"
          >
            <div className="h-[24rem] w-[120%] rounded-[50%] border-t border-[#4DA9FF]/40 shadow-[0_-30px_100px_15px_rgba(27,140,252,0.22)] sm:h-[30rem]" />
          </div>

          <div className="relative z-10 flex flex-col gap-4 sm:gap-5">
            <MarqueeRow items={topRow} direction="right" duration={72} />
            <MarqueeRow items={bottomRow} direction="left" duration={58} />
          </div>
        </div>

        <div className="site-container mt-10 sm:mt-12">
          <p className="flex items-center justify-center gap-2 text-center text-sm text-white/45">
            <span className="h-px w-7 bg-white/20" />
            Every story is from a real AdSolve client.
            <span className="h-px w-7 bg-white/20" />
          </p>
        </div>
      </div>
    </section>
  );
}
