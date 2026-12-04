import React from "react";

interface MarkProps {
  className?: string;
}

/**
 * Vector recreation of AdSolve Media's signature lightbulb mark
 * (crescent bulb + inner glint + 3 stacked base bars)
 */
export function LightbulbMark({ className = "w-7 h-7" }: MarkProps) {
  return (
    <svg
      viewBox="0 0 64 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Crescent bulb */}
      <path
        d="M27.5 11.5C39.2 9.4 50.6 17.5 52.3 29.7C54 41.9 45.4 53.2 33.2 54.8C27.2 55.6 21.4 53.7 17.1 50.1C21.8 51.8 27.1 52.1 32.3 50.6C41.8 47.9 47.4 38 44.8 28.4C42.6 20.1 35.4 14.3 27.5 11.5Z"
        fill="currentColor"
      />
      {/* Inner highlight glint */}
      <path
        d="M36.5 19.6C40.4 21.3 43.2 25.1 43.5 29.6C43.6 30.8 42.1 31.1 41.6 30C40.6 26.8 38.7 24.2 35.9 22.1C34.9 21.3 35.4 19.1 36.5 19.6Z"
        fill="currentColor"
      />
      {/* Top screw bar */}
      <rect x="24" y="59.5" width="16" height="5" rx="2.5" fill="currentColor" />
      {/* Middle screw bar */}
      <rect x="24.5" y="67" width="15" height="5" rx="2.5" fill="currentColor" />
      {/* Bottom tip */}
      <path
        d="M27.5 74.5H36.5C36.5 77.6 34.4 79.8 32 79.8C29.6 79.8 27.5 77.6 27.5 74.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Gradient version of the LightbulbMark for light backgrounds
 */
export function LightbulbMarkGradient({ className = "w-8 h-8" }: MarkProps) {
  return (
    <svg
      viewBox="0 0 64 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="adsolve-bulb-grad" x1="8" y1="8" x2="54" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B8CFC" />
          <stop offset="52%" stopColor="#A638FC" />
          <stop offset="100%" stopColor="#E113FC" />
        </linearGradient>
      </defs>
      <path
        d="M27.5 11.5C39.2 9.4 50.6 17.5 52.3 29.7C54 41.9 45.4 53.2 33.2 54.8C27.2 55.6 21.4 53.7 17.1 50.1C21.8 51.8 27.1 52.1 32.3 50.6C41.8 47.9 47.4 38 44.8 28.4C42.6 20.1 35.4 14.3 27.5 11.5Z"
        fill="url(#adsolve-bulb-grad)"
      />
      <path
        d="M36.5 19.6C40.4 21.3 43.2 25.1 43.5 29.6C43.6 30.8 42.1 31.1 41.6 30C40.6 26.8 38.7 24.2 35.9 22.1C34.9 21.3 35.4 19.1 36.5 19.6Z"
        fill="url(#adsolve-bulb-grad)"
      />
      <rect x="24" y="59.5" width="16" height="5" rx="2.5" fill="url(#adsolve-bulb-grad)" />
      <rect x="24.5" y="67" width="15" height="5" rx="2.5" fill="url(#adsolve-bulb-grad)" />
      <path
        d="M27.5 74.5H36.5C36.5 77.6 34.4 79.8 32 79.8C29.6 79.8 27.5 77.6 27.5 74.5Z"
        fill="url(#adsolve-bulb-grad)"
      />
    </svg>
  );
}

/**
 * Sweeping upward arch motif echoing AdSolve Media's logo arch
 */
export function SweepingArch({ className = "w-full h-12" }: MarkProps) {
  return (
    <svg
      viewBox="0 0 600 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14 86C138 -18 462 -18 586 86C468 4 132 4 14 86Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Monumental all-white AdSolve Media Hero Wordmark
 * Honors page 12 of the Visual Identity Guidelines (all-white on signature gradient)
 * while capturing the bold edge-to-edge editorial display presence.
 */
export function HeroMonumentalWordmark() {
  return (
    <div className="relative w-full select-none flex flex-col items-center">
      {/* Sweeping upward arch above ADSOLVE */}
      <div className="w-[54%] sm:w-[46%] md:w-[40%] max-w-[28.75rem] mb-1 sm:mb-0 md:-mb-2 text-white/95 pointer-events-none">
        <SweepingArch className="w-full h-auto drop-shadow-[0_4px_24px_rgba(255,255,255,0.28)]" />
      </div>

      {/* Edge-to-edge monumental ADSOLVE display type with integrated lightbulb O */}
      <h1
        aria-label="AdSolve Media"
        className="w-full flex items-center justify-center font-display font-black uppercase text-white tracking-[-0.03em] leading-[0.9] text-[clamp(3.4rem,14.2vw,11.2rem)] drop-shadow-[0_12px_36px_rgba(27,5,54,0.22)]"
      >
        <span>ADS</span>
        <span className="relative inline-flex items-center justify-center mx-[0.01em] translate-y-[0.13em]">
          {/* Custom crescent lightbulb replacing the O, matching the brand logo */}
          <svg
            viewBox="0 0 112 134"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-[1.02em] w-auto overflow-visible"
            aria-hidden="true"
          >
            {/* Subtle luminous halo behind the bulb */}
            <circle cx="56" cy="54" r="46" fill="url(#hero-bulb-glow)" />
            <defs>
              <radialGradient id="hero-bulb-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Main crescent bulb */}
            <path
              d="M46 14C69.5 10.2 91.5 26 95.2 49.4C98.9 72.8 82.6 94.6 59.2 98C47.5 99.6 36.2 96 27.6 89C37 92.4 47.4 93 57.6 90C76.2 84.5 87.1 65.2 81.9 46.6C77.4 30.6 62.6 19.4 46 14Z"
              fill="#FFFFFF"
            />
            {/* Inner bulb reflection arc */}
            <path
              d="M64.5 29.8C72.2 33.1 77.6 40.5 78.2 49.4C78.4 51.8 75.5 52.4 74.5 50.1C72.6 43.9 68.8 38.8 63.3 34.8C61.3 33.3 62.3 28.9 64.5 29.8Z"
              fill="#FFFFFF"
            />
            {/* Screw base bars sitting neatly beneath the O */}
            <rect x="42" y="103" width="28" height="6.8" rx="3.4" fill="#FFFFFF" />
            <rect x="43" y="112.5" width="26" height="6.8" rx="3.4" fill="#FFFFFF" />
            <path
              d="M48 122H64C64 126.4 60.4 129.5 56 129.5C51.6 129.5 48 126.4 48 122Z"
              fill="#FFFFFF"
            />
          </svg>
        </span>
        <span>LVE</span>
      </h1>

      {/* Refined Futura-inspired MEDIA subtitle framed cleanly below the bulb base */}
      <div className="mt-6 sm:mt-9 md:mt-11 flex items-center gap-4 sm:gap-6 text-white/90">
        <span className="hidden sm:block h-[0.0625rem] w-12 bg-white/35" />
        <div className="flex items-center gap-4 sm:gap-7 font-sans font-medium tracking-[0.58em] text-sm sm:text-base md:text-lg uppercase pl-[0.58em]">
          <span>M</span>
          <span>E</span>
          <span>D</span>
          <span>I</span>
          <span>A</span>
        </div>
        <span className="hidden sm:block h-[0.0625rem] w-12 bg-white/35" />
      </div>
    </div>
  );
}
